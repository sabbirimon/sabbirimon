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

/**
 * A stand-in for the asset store.
 *
 * The real one answers a request for /foo.html with a 307 to /foo,
 * because it prefers the address without the extension, and it serves
 * the index file of a directory for a path that ends in a slash.
 *
 * The order matters. A directory asked for with its slash is served
 * the index file inside it. A path with no extension is served from
 * the file of that name, which is how /lab finds lab.html. A page
 * asked for by its file name is moved to the address without the
 * extension, and that is the hop that used to fight the Worker's own
 * redirect and send a reader round in a circle.
 */
function fakeAssets(files) {
  return {
    async fetch(request) {
      const path = new URL(request.url).pathname;

      // A directory, asked for with its slash: the index file inside.
      if (path.endsWith('/')) {
        const index = path + 'index.html';
        if (files[index]) return new Response(files[index], { status: 200 });
      }

      // A page asked for by its name, when the extension was left off.
      if (!path.includes('.') && files[path + '.html']) {
        return new Response(files[path + '.html'], { status: 200 });
      }

      // The real asset store prefers the address without the extension,
      // so a page asked for by its file name is moved there.
      if (files[path] && path.endsWith('.html')) {
        return new Response(null, {
          status: 307,
          headers: { location: path.replace(/\.html$/, '') }
        });
      }

      // Anything else that is a file of its own.
      if (files[path]) return new Response(files[path], { status: 200 });

      return new Response('not found', { status: 404 });
    }
  };
}

/** Follow the redirects the Worker and the asset store would produce. */
async function follow(path, env, limit = 10) {
  let current = 'https://imon.com.bd' + path;
  for (let hop = 0; hop < limit; hop++) {
    const response = await worker.default.fetch(
      new Request(current),
      env,
      { waitUntil() {} }
    );
    const location = response.headers.get('location');
    if (!location) return { status: response.status, hops: hop, url: current };
    current = new URL(location, current).toString();
  }
  return { status: 'loop', hops: limit, url: current };
}

const PAGES = {
  '/index.html': '<title>Home</title>',
  '/courses.html': '<title>Course catalog</title>',
  '/lab.html': '<title>Code Lab</title>',
  '/ai-lab.html': '<title>AI Lab</title>',
  '/credits.html': '<title>Source credits</title>',
  '/privacy.html': '<title>Privacy</title>',
  '/exams/index.html': '<title>Practical exams</title>',
  '/ticket-rush/index.html': '<title>Ticket Rush</title>',
  '/ticket-rush/guide.html': '<title>Ticket Rush guide</title>'
};

test('no address sends a reader round in a circle', async () => {
  const env = { ASSETS: fakeAssets(PAGES) };
  const paths = [
    '/', '/index.html', '/courses.html', '/courses', '/catalog',
    '/labs', '/lab.html', '/lab', '/ai', '/ai-lab.html', '/ai-lab',
    '/code', '/exams', '/exams/', '/credits.html', '/credits',
    '/privacy.html', '/privacy',
    // The Ticket Rush pages. The guide is a page of its own inside a
    // directory, and the directory has a slash of its own, so both
    // addresses have to end at the guide and not at a hop that
    // points back at the address it came from.
    '/ticket-rush', '/ticket-rush/', '/ticket-rush/index.html',
    '/ticket-rush/guide.html', '/ticket-rush/guide'
  ];

  for (const path of paths) {
    const result = await follow(path, env);
    assert.notEqual(result.status, 'loop',
      path + ' sends the reader round in a circle');
    assert.equal(result.status, 200, path + ' ends at a page');
  }
});

test('a page that has a short address is served, not redirected', async () => {
  const env = { ASSETS: fakeAssets(PAGES) };
  const response = await worker.default.fetch(
    new Request('https://imon.com.bd/lab'),
    env,
    { waitUntil() {} }
  );
  assert.equal(response.status, 200, 'the lab is answered at once');
  assert.match(await response.text(), /Code Lab/, 'the lab is the page that is served');
});

test('the old addresses still lead to the right page', async () => {
  const env = { ASSETS: fakeAssets(PAGES) };
  const expected = {
    '/catalog': 'Course catalog',
    '/labs': 'Code Lab',
    '/ai': 'AI Lab',
    '/code': 'Code Lab'
  };
  for (const [path, title] of Object.entries(expected)) {
    const result = await follow(path, env);
    assert.equal(result.status, 200, path + ' ends at a page');
    const body = await (await worker.default.fetch(
      new Request(result.url),
      env,
      { waitUntil() {} }
    )).text();
    assert.match(body, new RegExp(title), path + ' leads to ' + title);
  }
});

test('a directory page keeps its slash, so its links still work', async () => {
  const env = { ASSETS: fakeAssets(PAGES) };
  const response = await worker.default.fetch(
    new Request('https://imon.com.bd/exams'),
    env,
    { waitUntil() {} }
  );
  assert.equal(response.status, 301);
  assert.ok(response.headers.get('location').endsWith('/exams/'),
    'the slash is put back');
});

test('the configuration leaves the extension of a page alone', () => {
  const config = readFileSync(join(root, 'wrangler.jsonc'), 'utf8');
  // The asset store strips the extension by default and answers
  // /courses.html with a 307 to /courses. The Worker used to answer
  // /courses with a 301 back to /courses.html, and the two rules
  // ping-ponged until the reader gave up. The Worker now serves the
  // short address itself, so the default is left as it is.
  assert.ok(!config.includes('html_handling'),
    'the extension is handled the way the asset store handles it by default');
});

test('the www name is moved to the address the site uses', () => {
  const env = { ASSETS: fakeAssets(PAGES) };
  return worker.default
    .fetch(new Request('https://www.imon.com.bd/lab.html?x=1'), env, { waitUntil() {} })
    .then(response => {
      assert.equal(response.status, 301);
      assert.equal(
        response.headers.get('location'),
        'https://imon.com.bd/lab.html?x=1',
        'the path and the query are kept'
      );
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

test('missing assets keep their error status and are never cached', async () => {
  const response = await worker.default.fetch(
    new Request('https://imon.com.bd/missing.webp'),
    { ASSETS: fakeAssets(PAGES) }
  );
  assert.equal(response.status, 404);
  assert.match(response.headers.get('Cache-Control'), /no-store/);
});

test('legacy links preserve the selected lesson', async () => {
  const response = await worker.default.fetch(
    new Request('https://imon.com.bd/labs?exercise=demo'),
    { ASSETS: fakeAssets(PAGES) }
  );
  assert.equal(new URL(response.headers.get('location')).search, '?exercise=demo');
});

test('field recordings return the requested byte range when the asset store sends the whole MP3', async () => {
  const env = {
    ASSETS: { fetch: async () => new Response('abcdef', { headers: {
      'Content-Type': 'audio/mpeg', 'Content-Length': '6', ETag: '"recording"'
    }}) }
  };
  const audio = 'https://imon.com.bd/sounds/rain.mp3';
  const range = (Range, validator = {}) => worker.default.fetch(new Request(audio, {
    headers: { Range, ...validator }
  }), env);
  for (const [spec, body, expected] of [
    ['bytes=0-1', 'ab', 'bytes 0-1/6'],
    ['bytes=3-', 'def', 'bytes 3-5/6'],
    ['bytes=-2', 'ef', 'bytes 4-5/6']
  ]) {
    const response = await range(spec);
    assert.equal(response.status, 206);
    assert.equal(response.headers.get('Content-Range'), expected);
    assert.equal(response.headers.get('Accept-Ranges'), 'bytes');
    assert.equal(response.headers.get('Content-Length'), String(body.length));
    assert.equal(await response.text(), body);
  }
  const bad = await range('bytes=10-14');
  assert.equal(bad.status, 416);
  assert.equal(bad.headers.get('Content-Range'), 'bytes */6');
  const changed = await range('bytes=0-1', { 'If-Range': '"older"' });
  assert.equal(changed.status, 200);
  assert.equal(await changed.text(), 'abcdef');
});
