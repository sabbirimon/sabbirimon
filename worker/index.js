/**
 * The IMON World edge Worker.
 *
 * The site is static. Every course page, every exercise file and every
 * piece of art is committed under docs/ and served from the asset
 * store. This Worker does not serve those files: by default an asset
 * match is served without the Worker running at all, which is what
 * makes the site fast.
 *
 * What the Worker does add is the part a static host cannot do on its
 * own:
 *
 *   - the cache policy, which is different per kind of file and is
 *     applied by the edge rather than left to each file's own header,
 *   - the security headers, which are applied to every response,
 *     including the ones the asset store serves,
 *   - the redirects, so the old address of a course still lands on
 *     the new one,
 *   - a small API surface under /api/, which is the only path that
 *     wakes the Worker up for every request.
 *
 * The Worker runs on the free tier without cost: the site gets about
 * the same number of requests a month as it has visitors, which is
 * far below the hundred thousand a day the plan allows.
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
 * The paths that move somewhere else. The site was reorganised once
 * and the old addresses are still in bookmarks and in search results.
 *
 * The status is 301 because these are permanent: the new address is
 * where the page lives now and always will.
 */
const REDIRECTS = {
  '/labs': '/lab.html',
  '/ai': '/ai-lab.html',
  '/code': '/lab.html',
  '/exams': '/exams/',
  '/catalog': '/courses.html',
  '/courses': '/courses.html'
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

    // The old addresses of the site.
    const target = REDIRECTS[url.pathname.replace(/\/$/, '') || '/'];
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
