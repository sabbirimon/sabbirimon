/**
 * The API the site's features call.
 *
 * Each handler here is a plain function that takes the request and the
 * bindings and returns a Response. Keeping them out of the Worker
 * itself means they can be tested without a running edge, which is
 * what tests/edge-worker.test.mjs does.
 *
 * The four products each do one thing they are good at:
 *
 *   D1   holds the learner's progress and the scores
 *   KV   holds the things that are read often and change rarely
 *   R2   holds the large files, with no charge for sending them out
 *   the asset store holds the site itself
 */

/** The security headers applied to every answer. */
const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  'Cross-Origin-Opener-Policy': 'same-origin'
};

/**
 * Answer with JSON.
 *
 * The body is the data and the headers say what it is. The cache is
 * off by default, because an answer that depends on who asked for it
 * must never be kept by a shared cache.
 */
export function json(data, extra = {}) {
  return new Response(JSON.stringify(data), {
    status: extra.status ?? 200,
    headers: {
      ...SECURITY_HEADERS,
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': extra.cacheControl ?? 'no-store',
      ...extra.headers
    }
  });
}

/** The answer to a request that asked for something that is not there. */
export function notFound(what) {
  return json({ error: what + ' was not found' }, { status: 404 });
}

/** The answer to a request that was not understood. */
export function badRequest(what) {
  return json({ error: what }, { status: 400 });
}

/**
 * The learner's key.
 *
 * The key comes in a header the browser sets. It is not an account
 * and not a name: it is an opaque string the browser made and keeps.
 * There is no password and nothing to sign in to.
 */
export function learnerKey(request) {
  const key = request.headers.get('x-imon-learner');
  if (!key) return null;
  // A key that is too long or has odd characters in it is not one we
  // made, so it is refused before it reaches the database.
  if (key.length > 128) return null;
  if (!/^[A-Za-z0-9_-]+$/.test(key)) return null;
  return key;
}

/**
 * The progress of one learner.
 *
 * The GET returns every exercise the learner has touched. The POST
 * records one attempt. The workbench keeps its own copy in the
 * browser, so this is a second copy that survives a cleared cache and
 * follows the learner to another device.
 */
export async function handleProgress(request, env) {
  const db = env.COURSE_DB;
  if (!db) {
    return json({ error: 'the progress store is not set up' }, { status: 503 });
  }

  const learner = learnerKey(request);
  if (!learner) {
    return badRequest('the request needs a learner key');
  }

  if (request.method === 'GET') {
    const rows = await db
      .prepare(
        'select track, exercise, correct, attempts, xp, updated_at from learning_progress where learner = ?'
      )
      .bind(learner)
      .all();

    const totals = await db
      .prepare('select xp, completed from learning_totals where learner = ?')
      .bind(learner)
      .first();

    return json({
      learner,
      xp: totals?.xp ?? 0,
      completed: totals?.completed ?? 0,
      progress: rows.results ?? []
    });
  }

  if (request.method === 'POST') {
    let body;
    try {
      body = await request.json();
    } catch {
      return badRequest('the body is not JSON');
    }

    const track = typeof body.track === 'string' ? body.track : '';
    const exercise = typeof body.exercise === 'string' ? body.exercise : '';
    if (!track || !exercise) {
      return badRequest('the body needs a track and an exercise');
    }
    if (track.length > 64 || exercise.length > 128) {
      return badRequest('the track or the exercise name is too long');
    }

    const correct = body.correct ? 1 : 0;
    const attempts = Number.isInteger(body.attempts) ? body.attempts : 1;
    const xp = Number.isInteger(body.xp) ? body.xp : 0;

    // One statement, so the two rows are always in step. A write that
    // half-succeeds would leave the total wrong, and the total is
    // what the workbench shows.
    const statements = [
      db
        .prepare(
          `insert into learning_progress (learner, track, exercise, correct, attempts, xp, updated_at)
           values (?, ?, ?, ?, ?, ?, datetime('now'))
           on conflict (learner, track, exercise) do update set
             correct = learning_progress.correct + excluded.correct,
             attempts = learning_progress.attempts + excluded.attempts,
             xp = max(learning_progress.xp, excluded.xp),
             updated_at = excluded.updated_at`
        )
        .bind(learner, track, exercise, correct, attempts, xp),
      db
        .prepare(
          `insert into learning_totals (learner, xp, completed, updated_at)
           values (?, ?, ?, datetime('now'))
           on conflict (learner) do update set
             xp = learning_totals.xp + excluded.xp,
             completed = learning_totals.completed + excluded.completed,
             updated_at = excluded.updated_at`
        )
        .bind(learner, xp, correct)
    ];

    await db.batch(statements);
    return json({ saved: true, learner, track, exercise, correct: Boolean(correct) });
  }

  return json({ error: 'that method is not allowed here' }, { status: 405 });
}

/**
 * The daily score and the leaderboard.
 *
 * The best scores of the day are kept, so the leaderboard is a single
 * ordered read rather than a search over every score ever recorded.
 */
export async function handleScores(request, env) {
  const db = env.COURSE_DB;
  if (!db) {
    return json({ error: 'the score store is not set up' }, { status: 503 });
  }

  const url = new URL(request.url);
  const day = url.searchParams.get('day') || new Date().toISOString().slice(0, 10);

  if (request.method === 'GET') {
    const rows = await db
      .prepare('select score from daily_scores where day = ? order by score desc limit 10')
      .bind(day)
      .all();
    return json({ day, leaderboard: rows.results ?? [] });
  }

  if (request.method === 'POST') {
    const learner = learnerKey(request);
    if (!learner) return badRequest('the request needs a learner key');

    let body;
    try {
      body = await request.json();
    } catch {
      return badRequest('the body is not JSON');
    }

    const score = Number.isInteger(body.score) ? body.score : 0;
    if (score < 0 || score > 1000000) {
      return badRequest('the score is out of range');
    }

    // A learner keeps their best score of the day, not their last
    // one. The leaderboard is a contest, and going down is not a
    // thing a leaderboard should do.
    await db
      .prepare(
        `insert into daily_scores (day, learner, score, updated_at)
         values (?, ?, ?, datetime('now'))
         on conflict (day, learner) do update set
           score = max(daily_scores.score, excluded.score),
           updated_at = excluded.updated_at`
      )
      .bind(day, learner, score)
      .run();

    const rows = await db
      .prepare('select score from daily_scores where day = ? order by score desc limit 10')
      .bind(day)
      .all();

    return json({ day, score, leaderboard: rows.results ?? [] });
  }

  return json({ error: 'that method is not allowed here' }, { status: 405 });
}

/**
 * The "tell me when the next update opens" list.
 *
 * Ticket Rush has a small signup box that asks for an email address.
 * The port had no back end for it, so the form answered itself with a
 * hard-coded success. This is the real thing: the address goes into the
 * database and the site says it is on the list because it is.
 *
 * A GET returns only the size of the list. It never returns an address,
 * because an address is personal data and a public counter is enough to
 * prove the endpoint works.
 */
export async function handleNotify(request, env) {
  const db = env.COURSE_DB;
  if (!db) {
    return json({ error: 'the signup list is not set up' }, { status: 503 });
  }

  if (request.method === 'GET') {
    const row = await db.prepare('select count(*) as n from notify_signups').first();
    return json({ ok: true, count: row?.n ?? 0 });
  }

  if (request.method === 'POST') {
    let body;
    try {
      body = await request.json();
    } catch {
      return badRequest('the body is not JSON');
    }

    const email = String(body?.email ?? '').trim().toLowerCase();
    // A honeypot field: a real person never fills in a field they
    // cannot see, so a filled one is a bot and is quietly accepted.
    if (body?.hp) return json({ ok: true });

    if (email.length < 3 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return badRequest('that email address does not look right');
    }

    const source = String(body?.source ?? '').slice(0, 40);

    // Signing up twice is not an error and must not lose the first
    // signup date, so the row is updated rather than replaced.
    await db
      .prepare(
        `insert into notify_signups (email, source, created_at)
         values (?, ?, datetime('now'))
         on conflict (email) do update set source = excluded.source`
      )
      .bind(email, source)
      .run();

    return json({ ok: true });
  }

  return json({ error: 'that method is not allowed here' }, { status: 405 });
}

/**
 * The "get in touch" form on the Ticket Rush pages.
 *
 * The form used to fake its own success - it resolved a made-up {ok:true}
 * without ever sending anything - so a visitor who asked about a classroom
 * got a thank-you for a message that was never delivered. This really stores
 * the message, and the client really posts it.
 *
 * `GET` returns a count only, never a message and never an address: the
 * names and emails in here are personal data.
 */
export async function handleContact(request, env) {
  const db = env.COURSE_DB;
  if (!db) {
    return json({ error: 'the contact list is not set up' }, { status: 503 });
  }

  if (request.method === 'GET') {
    const row = await db.prepare('select count(*) as n from contact_messages').first();
    return json({ ok: true, count: row?.n ?? 0 });
  }

  if (request.method === 'POST') {
    let body;
    try {
      body = await request.json();
    } catch {
      return badRequest('the body is not JSON');
    }

    // A honeypot field: a real person never fills in a field they cannot
    // see, so a filled one is a bot and is quietly accepted without being
    // stored.
    if (body?.website) return json({ ok: true });

    const email = String(body?.email ?? '').trim().toLowerCase();
    if (email.length < 3 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return badRequest('that email address does not look right');
    }

    const name = String(body?.name ?? '').trim().slice(0, 80);
    if (name.length < 1) {
      return badRequest('a name is needed');
    }

    // Everything is length-capped before it is stored, so a long paste
    // cannot bloat the table.
    const text = (v, max) => String(v ?? '').trim().slice(0, max);

    await db
      .prepare(
        `insert into contact_messages
           (name, email, org, role, size, msg, call, times, created_at)
         values (?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))`
      )
      .bind(
        name,
        email,
        text(body?.org, 120),
        text(body?.role, 40),
        text(body?.size, 40),
        text(body?.msg, 2000),
        body?.call ? 1 : 0,
        text(body?.times, 200)
      )
      .run();

    return json({ ok: true });
  }

  return json({ error: 'that method is not allowed here' }, { status: 405 });
}

/**
 * The rate limit.
 *
 * The count is kept in the edge store, which is fast and eventually
 * consistent. That is enough for a rate limit: a count that is a few
 * seconds old still keeps the site from being hammered.
 *
 * The limit is on the address of the caller, not on their identity,
 * so a shared network counts as one caller.
 */
export async function rateLimit(request, env, limit = 60, windowSeconds = 60) {
  if (!env.COURSE_KV) return { allowed: true, remaining: limit };

  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  const key = 'rate:' + ip;

  const current = await env.COURSE_KV.get(key);
  const count = current ? Number.parseInt(current, 10) || 0 : 0;

  if (count >= limit) {
    return { allowed: false, remaining: 0, retryAfter: windowSeconds };
  }

  await env.COURSE_KV.put(key, String(count + 1), { expirationTtl: windowSeconds });
  return { allowed: true, remaining: limit - count - 1 };
}

/**
 * The files in the bucket.
 *
 * The bucket holds the large generated files: the recorded audio and
 * the exercise archives. Sending them out costs nothing, which is the
 * reason they are here rather than in the site's own files.
 */
export async function handleFiles(request, env, url) {
  const bucket = env.COURSE_BUCKET;
  if (!bucket) {
    return json({ error: 'the file store is not set up' }, { status: 503 });
  }

  const name = url.searchParams.get('name') || '';
  // A file name may not climb out of the bucket. The characters are
  // allowed, but a name that holds a `..` segment or a leading slash
  // is refused, so a name can only ever name something inside it.
  if (name && (!/^[A-Za-z0-9._/-]+$/.test(name) || name.includes('..') || name.startsWith('/'))) {
    return badRequest('the file name is not allowed');
  }

  if (request.method === 'GET') {
    if (!name) {
      const listed = await bucket.list({ prefix: url.searchParams.get('prefix') || '' });
      return json({
        files: listed.objects.map(object => ({
          name: object.key,
          size: object.size,
          uploaded: object.uploaded
        }))
      });
    }

    const object = await bucket.get(name);
    if (!object) return notFound('the file');

    const headers = new Headers();
    object.writeHttpMetadata(headers);
    headers.set('Cache-Control', 'public, max-age=3600, s-maxage=86400');
    headers.set('ETag', object.httpEtag);

    return new Response(object.body, { headers });
  }

  return json({ error: 'that method is not allowed here' }, { status: 405 });
}

/**
 * The health check.
 *
 * It says whether the deployment is alive and which of the bindings it
 * can see. The deployment workflow uses it to know the edge is up.
 */
export function handleHealth(env) {
  return json({
    ok: true,
    site: env.SITE_ORIGIN ?? null,
    edge: 'cloudflare-worker',
    bindings: {
      assets: Boolean(env.ASSETS),
      kv: Boolean(env.COURSE_KV),
      d1: Boolean(env.COURSE_DB),
      r2: Boolean(env.COURSE_BUCKET)
    }
  });
}
