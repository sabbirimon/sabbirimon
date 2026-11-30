/**
 * The IMON World edge Worker.
 *
 * The site is static. Every course page, every exercise file and every
 * piece of art is committed under docs/ and served from the asset
 * store.
 *
 * What the Worker does add is the part a static host cannot do on its
 * own:
 *
 *   - the cache policy, which is different per kind of file and is
 *     applied by the edge rather than left to each file's own header,
 *   - the security headers, which are applied to every response,
 *   - the redirects, so the old address of a course still lands on
 *     the new one,
 *   - a small API surface under /api/, which keeps the learner's
 *     progress and the daily scores.
 *
 * The Worker runs on the free tier without cost.
 *
 * The assets themselves are free and unlimited — Cloudflare does not
 * count a request to a static asset against the request quota. But
 * `run_worker_first` is set to true, so the Worker runs before the
 * asset store is asked, and every request it handles does count
 * against the hundred thousand a day the free plan gives.
 *
 * That is the trade: the security headers and the per-path cache
 * policy are worth more than the requests they cost, and the site's
 * traffic is far below the limit. If it ever were not, the fix is to
 * set `run_worker_first` to a list of the paths that need the Worker
 * — `/api/*` and the redirects — and let the rest be served straight
 * from the asset store for free.
 */

import {
  handleFiles,
  handleHealth,
  handleProgress,
  handleScores,
  json,
  rateLimit
} from './api.js';

/** The security headers applied to every response. */
const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  'Cross-Origin-Opener-Policy': 'same-origin'
};

/**
 * The old addresses of the site.
 *
 * The site was reorganised once and the old addresses are still in
 * bookmarks and in search results. The status is 301 because these are
 * permanent: the new address is where the page lives now and always
 * will.
 *
 * The target is the name of the file, with its extension. The asset
 * store answers /courses.html with a 307 to /courses, because it
 * prefers the address without the extension, so a reader who follows
 * this redirect ends up at /courses and then at the page. That is one
 * hop, and it is the hop the asset store makes anyway.
 *
 * What must not happen is the Worker sending a reader back to the name
 * with the extension. It used to: /courses.html went to /courses by
 * the asset store's rule and /courses went back to /courses.html by
 * the rule below, and the two ping-ponged until the browser gave up.
 * So the rule below is only for addresses that have no file of their
 * own. An address that does have one is served, not redirected.
 */
const REDIRECTS = {
  '/labs': '/lab.html',
  '/ai': '/ai-lab.html',
  '/code': '/lab.html',
  '/catalog': '/courses.html'
};

/**
 * The pages that have a shorter address as well as their own.
 *
 * /courses and /courses.html are the same page. The asset store
 * prefers the short one and serves it, and the file name is what the
 * canonical link inside the page says, so both work and neither is
 * wrong.
 *
 * These are here because the Worker has to know which addresses have a
 * file behind them. A path that is not in either table and does not
 * match a file falls back to the site index, and for a path like /lab
 * that would be the wrong page: the lab is not the home page.
 */
const PAGE_FILES = {
  '/courses': '/courses.html',
  '/lab': '/lab.html',
  '/ai-lab': '/ai-lab.html',
  '/credits': '/credits.html',
  '/privacy': '/privacy.html',
  '/sitemap': '/sitemap.html',
  '/leaderboard': '/leaderboard.html',
  '/progress': '/progress.html',
  '/quests': '/quests.html'
};

/**
 * The directory pages, which are addressed with a slash.
 *
 * The exams live in docs/exams/index.html. A request for /exams is
 * answered with a 301 to /exams/ so that the relative links inside
 * the page keep working: they are written relative to the directory,
 * and without the slash they would be looked for one level too high.
 *
 * The address the page is known by is /exams/, and that is the
 * canonical link inside the page too.
 */
const DIRECTORY_PAGES = {
  '/exams': '/exams/'
};

/**
 * The rules that decide how long a file is kept, and by whom.
 *
 * `edge` is how long the edge keeps the copy. `browser` is how long
 * the visitor's own browser keeps it. They are different on purpose:
 * a course page should stay in the browser so the site opens without
 * a network, while the edge keeps it only briefly so a change to the
 * site reaches visitors quickly.
 *
 * `immutable` is for files whose name carries a version. The site
 * rewrites the version into the file name when it changes, so a
 * visitor who has one can keep it for a year.
 */
const CACHE_RULES = [
  {
    // The service worker names the files it caches. It is not cached
    // by the edge, because a stale worker keeps serving stale files.
    test: path => path.endsWith('/sw.js') || path === '/sw.js',
    edge: 0,
    browser: 0,
    note: 'the service worker must never be cached'
  },
  {
    // The pages and the scripts that run them. The version is in the
    // file name of the scripts, so those can be kept for long.
    test: path => /\.(?:js|mjs)$/.test(path) && !path.includes('/sw.js'),
    edge: 3600,
    browser: 86400
  },
  {
    test: path => /\.(?:html?)$/.test(path),
    edge: 600,
    browser: 600
  },
  {
    test: path => /\.(?:css)$/.test(path),
    edge: 3600,
    browser: 86400
  },
  {
    // The images. The art is drawn once and does not change often,
    // so a long stay at the edge costs nothing and saves the origin.
    test: path => /\.(?:webp|png|jpg|jpeg|gif|svg|ico|avif)$/.test(path),
    edge: 86400,
    browser: 604800,
    immutable: true
  },
  {
    // The audio and the video. They are large and rarely change.
    test: path => /\.(?:mp3|ogg|wav|m4a|mp4|webm)$/.test(path),
    edge: 86400,
    browser: 604800,
    immutable: true
  },
  {
    // The generated data: the course index and the search index.
    // They change when the material changes, so they are kept at the
    // edge for an hour and in the browser for no longer than that.
    test: path => path.endsWith('/data/') || path.includes('/data/'),
    edge: 3600,
    browser: 3600
  },
  {
    // Everything else: the fonts and the plain text.
    test: path => /\.(?:woff2?|ttf|otf|txt|xml|json)$/.test(path),
    edge: 3600,
    browser: 86400
  }
];

/**
 * Work out the cache policy for a path.
 *
 * The first rule that matches wins. A path that matches nothing gets
 * a short stay at the edge, which is the safe answer: it is better to
 * ask again than to keep something that has changed.
 */
export function cachePolicy(path) {
  for (const rule of CACHE_RULES) {
    if (rule.test(path)) return rule;
  }
  return { edge: 300, browser: 300 };
}

/**
 * Build the Cache-Control header for a policy.
 *
 * `s-maxage` is the edge TTL and `max-age` is the browser TTL.
 * `immutable` tells the browser it may keep the file without asking,
 * which is safe when the version is in the name.
 */
export function cacheControl(policy) {
  if (policy.edge === 0) return 'no-store';
  const parts = [
    'public',
    `max-age=${policy.browser}`,
    `s-maxage=${policy.edge}`
  ];
  if (policy.immutable) parts.push('immutable');
  else parts.push('stale-while-revalidate=60');
  return parts.join(', ');
}

/**
 * The API surface.
 *
 * Each route answers with JSON. The paths here are the only ones that
 * reach the Worker on every request, so there are few of them and
 * they are all cheap.
 */
async function handleApi(request, env, url) {
  const path = url.pathname.replace(/^\/api\/?/, '');

  // A check that the deployment is alive and can see its bindings.
  if (path === 'health') {
    return handleHealth(env);
  }

  // The progress of a learner, kept in the database.
  if (path === 'progress') {
    return handleProgress(request, env);
  }

  // The daily score and the leaderboard.
  if (path === 'scores') {
    return handleScores(request, env);
  }

  // The large files, kept in the bucket.
  if (path === 'files') {
    return handleFiles(request, env, url);
  }

  // The catalog of the courses, read from the edge cache so that the
  // origin is not asked for the same list on every visit.
  if (path === 'courses') {
    const cached = await readKv(env, 'catalog:json');
    if (cached) {
      return json(JSON.parse(cached), { headers: { 'X-Cache': 'HIT' } });
    }
    const body = await env.ASSETS?.fetch(new Request(new URL('/data/course-index.json', url)));
    if (body && body.ok) {
      const text = await body.text();
      await writeKv(env, 'catalog:json', text);
      return json(JSON.parse(text), { headers: { 'X-Cache': 'MISS' } });
    }
    return json({ error: 'the catalog is not available' }, { status: 503 });
  }

  return json({ error: 'no such endpoint', path: url.pathname }, { status: 404 });
}

/** Read a value from the edge store, if the binding is there. */
async function readKv(env, key) {
  if (!env.COURSE_KV) return null;
  try {
    return await env.COURSE_KV.get(key);
  } catch {
    return null;
  }
}

/** Write a value to the edge store, if the binding is there. */
async function writeKv(env, key, value) {
  if (!env.COURSE_KV) return;
  try {
    await env.COURSE_KV.put(key, value, { expirationTtl: 3600 });
  } catch {
    // A failed cache write is not a failed request. The visitor gets
    // the same answer either way.
  }
}

/**
 * The entry point.
 *
 * `env` holds the bindings: the assets, the edge store, the database
 * and the bucket. `ctx.waitUntil` keeps work going after the
 * response has been sent, which is what the cache writes use.
 */
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // The site has one address. The www name is a second name for the
    // same pages, and a page that can be reached at two addresses is
    // two pages as far as a search engine is concerned: it has to
    // choose one, and the wrong choice splits the credit for the
    // material between them.
    //
    // So www is moved to the address the site actually uses. The
    // path and the query are kept, so a link to a specific exercise
    // still lands on that exercise.
    if (url.hostname === 'www.imon.com.bd') {
      const canonical = new URL(url);
      canonical.hostname = 'imon.com.bd';
      canonical.protocol = 'https:';
      return Response.redirect(canonical.toString(), 301);
    }

    // The old addresses of the site. The lookup is on the path without
    // its trailing slash, so /exams and /exams/ are the same address
    // and only one of them can be the answer. The exams page is a
    // directory, so its answer keeps the slash.
    const bare = url.pathname.replace(/\/$/, '') || '/';

    // A directory page asked for without its slash. The slash is put
    // back, because the links inside the page are written relative to
    // the directory and without it they would be looked for one level
    // too high.
    const directory = DIRECTORY_PAGES[bare];
    if (directory && !url.pathname.endsWith('/')) {
      return Response.redirect(new URL(directory, url), 301);
    }

    const target = REDIRECTS[bare];
    if (target) {
      return Response.redirect(new URL(target, url), 301);
    }

    // The API. This is the only path that always runs here.
    if (url.pathname.startsWith('/api/')) {
      // The writes are rate limited so that one visitor cannot fill
      // the database by holding the button down.
      if (request.method === 'POST' && url.pathname !== '/api/health') {
        const limit = await rateLimit(request, env);
        if (!limit.allowed) {
          return json(
            { error: 'too many requests, please wait a moment' },
            { status: 429, headers: { 'Retry-After': String(limit.retryAfter) } }
          );
        }
      }
      return handleApi(request, env, url);
    }

    // A page that has a shorter address as well as its own. The short
    // address is answered with the page itself, so the reader is not
    // sent through a second request for a page they could have had on
    // the first one. The canonical link inside the page still names
    // the file, which is the address the search engines are told
    // about.
    const short = PAGE_FILES[bare];
    if (short) {
      const page = await env.ASSETS.fetch(new Request(new URL(short, url)));
      if (page.ok) {
        return withHeaders(page, url, request);
      }
    }

    // Everything else is served from the asset store. The Worker only
    // runs for the paths named in run_worker_first, so this branch is
    // reached when the asset was not found and the Worker was woken
    // up anyway, or when a future rule sends more paths here.
    const asset = await env.ASSETS.fetch(request);
    if (asset.status === 404 && env.ASSETS) {
      const fallback = await env.ASSETS.fetch(new Request(new URL('/index.html', url)));
      if (fallback.ok) {
        return withHeaders(fallback, url, new Request(request.url));
      }
    }
    return withHeaders(asset, url, request);
  }
};

/**
 * Add the security headers and the cache policy to a response.
 *
 * The asset store sets its own Cache-Control, so the value it set is
 * replaced with the one this Worker computes. That is the point of
 * the Worker: one place decides how long each kind of file is kept.
 */
function withHeaders(response, url, request) {
  const policy = cachePolicy(url.pathname);
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    headers.set(name, value);
  }
  headers.set('Cache-Control', cacheControl(policy));

  // The content of a page that is under a login must never be kept by
  // a shared cache, and neither must a response that depends on who
  // asked for it.
  if (request && request.headers.get('Authorization')) {
    headers.set('Cache-Control', 'private, no-store');
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}
