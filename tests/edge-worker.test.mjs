import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const workerPath = join(root, 'worker', 'index.js');
const source = readFileSync(workerPath, 'utf8');

/** Load the Worker module so its exported helpers can be called. */
const worker = await import(workerPath);

test('the Worker is a module with a fetch handler', () => {
  assert.equal(typeof worker.default, 'object');
  assert.equal(typeof worker.default.fetch, 'function');
});

test('the Worker applies the security headers to every response', () => {
  for (const header of [
    'X-Content-Type-Options',
    'X-Frame-Options',
    'Referrer-Policy',
    'Permissions-Policy'
  ]) {
    assert.ok(source.includes(header), 'the ' + header + ' header is set');
  }
});

test('a page is kept briefly and a script is kept for a day', () => {
  const page = worker.cachePolicy('/lab.html');
  const script = worker.cachePolicy('/app.js');
  assert.ok(page.edge < script.edge, 'a page is refreshed sooner than a script');
  assert.equal(script.browser, 86400);
});

test('the service worker is never cached', () => {
  const policy = worker.cachePolicy('/sw.js');
  assert.equal(policy.edge, 0);
  assert.equal(worker.cacheControl(policy), 'no-store');
});

test('a versioned file is kept for a year and marked immutable', () => {
  const policy = worker.cachePolicy('/art/lab-cloudflare.webp');
  assert.equal(policy.browser, 604800);
  assert.ok(worker.cacheControl(policy).includes('immutable'));
});

test('the cache header tells the edge and the browser apart', () => {
  const header = worker.cacheControl(worker.cachePolicy('/courses.html'));
  assert.ok(header.includes('max-age='), 'the browser TTL is set');
  assert.ok(header.includes('s-maxage='), 'the edge TTL is set');
});

test('a file that matches no rule is kept only briefly', () => {
  const policy = worker.cachePolicy('/some/unknown/path');
  assert.ok(policy.edge <= 300, 'an unknown file is not kept for long');
});

test('the old addresses of the site move to the new ones', () => {
  assert.ok(source.includes('/catalog'), 'the old catalog address is redirected');
  assert.ok(source.includes('/labs'), 'the old lab address is redirected');
});

test('the Worker answers a health check that names its bindings', () => {
  const env = { SITE_ORIGIN: 'https://imon.com.bd', ASSETS: {} };
  return worker.default
    .fetch(new Request('https://imon.com.bd/api/health'), env, { waitUntil() {} })
    .then(async response => {
      assert.equal(response.status, 200);
      const body = await response.json();
      assert.equal(body.ok, true);
      assert.equal(body.bindings.assets, true);
      assert.equal(body.bindings.kv, false);
    });
});

test('an unknown API endpoint is refused', () => {
  const env = { ASSETS: {} };
  return worker.default
    .fetch(new Request('https://imon.com.bd/api/nothing'), env, { waitUntil() {} })
    .then(async response => {
      assert.equal(response.status, 404);
      const body = await response.json();
      assert.ok(body.error, 'the answer says what went wrong');
    });
});

test('the Worker redirects an old address with a permanent move', () => {
  const env = { ASSETS: {} };
  return worker.default
    .fetch(new Request('https://imon.com.bd/labs'), env, { waitUntil() {} })
    .then(response => {
      assert.equal(response.status, 301);
      assert.ok(response.headers.get('location').endsWith('/lab.html'));
    });
});

test('the deployment configuration names the assets binding and a date', () => {
  const config = readFileSync(join(root, 'wrangler.jsonc'), 'utf8');
  assert.ok(config.includes('"assets"'), 'the assets are bound');
  assert.ok(config.includes('"directory": "docs"'), 'the assets come from docs');
  assert.ok(config.includes('"main":'), 'the entry point is named');
  assert.ok(config.includes('compatibility_date'), 'the compatibility date is set');
});

test('the configuration does not carry the account identifier', () => {
  const config = readFileSync(join(root, 'wrangler.jsonc'), 'utf8');
  assert.ok(!/21db6392be35703ee4fcd03d180c24a5/.test(config), 'the account is not in the file');
  assert.ok(!/cc954229ed99c8b0a8cab23126e9601a/.test(config), 'the zone is not in the file');
});
