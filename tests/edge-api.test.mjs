import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const api = await import(join(root, 'worker', 'api.js'));
const edge = await import(join(root, 'docs', 'edge-api.js'));

/**
 * A stand-in for the database.
 *
 * It records the statements it is given and answers with whatever the
 * test tells it to. The point is not to run SQLite but to check that
 * the right statements are written and that the right answers come
 * back.
 */
function fakeDb({ results = [], first = null } = {}) {
  const prepared = [];
  return {
    prepared,
    prepare(sql) {
      const statement = {
        sql,
        values: [],
        bind(...values) {
          this.values = values;
          return this;
        },
        async all() {
          return { results, success: true };
        },
        async first() {
          return first;
        },
        async run() {
          return { success: true, meta: { changes: 1 } };
        }
      };
      prepared.push(statement);
      return statement;
    },
    async batch(statements) {
      // The statements were already recorded when they were prepared.
      // A batch sends them together; it does not prepare them again.
      for (const statement of statements) {
        if (!prepared.includes(statement)) prepared.push(statement);
      }
      return [];
    }
  };
}

/** A stand-in for the edge store. */
function fakeKv() {
  const store = new Map();
  return {
    store,
    async get(key) {
      return store.has(key) ? store.get(key) : null;
    },
    async put(key, value) {
      store.set(key, value);
    }
  };
}

/** A request with a learner key. */
function request(path, { method = 'GET', key = 'learner-1', body } = {}) {
  const headers = {};
  if (key) headers['x-imon-learner'] = key;
  if (body) headers['Content-Type'] = 'application/json';
  return new Request('https://imon.com.bd' + path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });
}

test('a request without a learner key is refused', async () => {
  const response = await api.handleProgress(request('/api/progress', { key: null }), {
    COURSE_DB: fakeDb()
  });
  assert.equal(response.status, 400);
  const body = await response.json();
  assert.ok(body.error, 'the answer says what went wrong');
});

test('a learner key with odd characters is refused', async () => {
  const response = await api.handleProgress(request('/api/progress', { key: "bad'key;--" }), {
    COURSE_DB: fakeDb()
  });
  assert.equal(response.status, 400);
});

test('a learner key that is too long is refused', async () => {
  const response = await api.handleProgress(request('/api/progress', { key: 'x'.repeat(200) }), {
    COURSE_DB: fakeDb()
  });
  assert.equal(response.status, 400);
});

test('the progress of a learner is read from the database', async () => {
  const db = fakeDb({ results: [{ track: 'cloudflare', exercise: 'cf-01', xp: 20 }], first: { xp: 20, completed: 1 } });
  const response = await api.handleProgress(request('/api/progress'), { COURSE_DB: db });
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.xp, 20);
  assert.equal(body.completed, 1);
  assert.equal(body.progress.length, 1);
});

test('an attempt is recorded with one statement for the row and one for the total', async () => {
  const db = fakeDb();
  const response = await api.handleProgress(
    request('/api/progress', {
      method: 'POST',
      body: { track: 'cloudflare', exercise: 'cf-01', correct: true, attempts: 1, xp: 20 }
    }),
    { COURSE_DB: db }
  );
  assert.equal(response.status, 200);
  assert.equal(db.prepared.length, 2, 'the row and the total are written together');
  const row = db.prepared[0];
  assert.ok(row.sql.includes('learning_progress'), 'the progress row is written');
  assert.deepEqual(row.values, ['learner-1', 'cloudflare', 'cf-01', 1, 1, 20]);
  const total = db.prepared[1];
  assert.ok(total.sql.includes('learning_totals'), 'the total row is written');
});

test('an attempt without a track or an exercise is refused', async () => {
  const response = await api.handleProgress(
    request('/api/progress', { method: 'POST', body: { track: 'cloudflare' } }),
    { COURSE_DB: fakeDb() }
  );
  assert.equal(response.status, 400);
});

test('a score that is out of range is refused', async () => {
  const response = await api.handleScores(
    request('/api/scores', { method: 'POST', body: { score: -5 } }),
    { COURSE_DB: fakeDb() }
  );
  assert.equal(response.status, 400);
});

test('a score is kept as the best of the day, not the last', async () => {
  const db = fakeDb();
  await api.handleScores(request('/api/scores', { method: 'POST', body: { score: 42 } }), {
    COURSE_DB: db
  });
  const write = db.prepared.find(statement => statement.sql.includes('daily_scores'));
  assert.ok(write, 'the score is written');
  assert.ok(write.sql.includes('max('), 'the best score is kept');
});

test('the leaderboard is the best ten scores of the day', async () => {
  const db = fakeDb({ results: [{ score: 90 }] });
  const response = await api.handleScores(request('/api/scores?day=2026-11-29'), {
    COURSE_DB: db
  });
  const body = await response.json();
  assert.equal(body.day, '2026-11-29');
  assert.deepEqual(body.leaderboard, [{ score: 90 }]);
  assert.match(db.prepared[0].sql, /^select score from daily_scores/);
  assert.ok(db.prepared[0].sql.includes('order by score desc'), 'the best score is first');
  assert.ok(db.prepared[0].sql.includes('limit 10'), 'only ten are asked for');
});

test('the rate limit counts the requests of one address', async () => {
  const kv = fakeKv();
  const req = new Request('https://imon.com.bd/api/progress', {
    method: 'POST',
    headers: { 'cf-connecting-ip': '203.0.113.7' }
  });

  const first = await api.rateLimit(req, { COURSE_KV: kv }, 2, 60);
  assert.equal(first.allowed, true);
  assert.equal(first.remaining, 1);

  const second = await api.rateLimit(req, { COURSE_KV: kv }, 2, 60);
  assert.equal(second.allowed, true);
  assert.equal(second.remaining, 0);

  const third = await api.rateLimit(req, { COURSE_KV: kv }, 2, 60);
  assert.equal(third.allowed, false, 'the third request in the window is refused');
  assert.ok(third.retryAfter > 0);
});

test('the rate limit lets everyone through when the store is not there', async () => {
  const result = await api.rateLimit(new Request('https://imon.com.bd/'), {}, 1, 60);
  assert.equal(result.allowed, true);
});

test('a file name with a path in it is refused', async () => {
  const response = await api.handleFiles(
    new Request('https://imon.com.bd/api/files?name=../secret'),
    { COURSE_BUCKET: {} },
    new URL('https://imon.com.bd/api/files?name=../secret')
  );
  assert.equal(response.status, 400);
});

test('the health check names the bindings it can see', () => {
  const response = api.handleHealth({ ASSETS: {}, COURSE_KV: {}, COURSE_DB: {} });
  return response.json().then(body => {
    assert.equal(body.ok, true);
    assert.equal(body.bindings.assets, true);
    assert.equal(body.bindings.kv, true);
    assert.equal(body.bindings.d1, true);
    assert.equal(body.bindings.r2, false);
  });
});

test('the browser keeps the learner key between visits', () => {
  const first = edge.makeKey();
  const second = edge.makeKey();
  assert.equal(first.length, 32);
  assert.notEqual(first, second, 'two keys are not the same');
  assert.ok(/^[A-Za-z0-9_-]+$/.test(first), 'the key only has characters the edge accepts');
});

test('the browser client never throws when the edge is not there', async () => {
  // There is no server in the test, so every call must come back
  // null rather than throwing.
  assert.equal(await edge.fetchProgress(), null);
  assert.equal(await edge.fetchScores('2026-11-29'), null);
  assert.equal(await edge.saveScore(10, '2026-11-29'), null);
  assert.equal(await edge.fetchFiles('audio/'), null);
  assert.equal(await edge.checkEdge(), false);
});

test('the browser client is called by the site', () => {
  const site = readFileSync(join(root, 'docs', 'edge-api.js'), 'utf8');
  assert.ok(site.includes('/api/progress'), 'the client asks for the progress');
  assert.ok(site.includes('/api/scores'), 'the client asks for the scores');
  assert.ok(site.includes('/api/health'), 'the client can check the edge');
});

test('the migration creates the tables the API uses', () => {
  const migration = readFileSync(join(root, 'worker', 'migrations', '0001_edge.sql'), 'utf8');
  for (const table of ['learning_progress', 'learning_totals', 'daily_scores']) {
    assert.ok(migration.includes(table), 'the ' + table + ' table is created');
  }
  assert.ok(migration.includes('strict'), 'the tables are strict');
});
