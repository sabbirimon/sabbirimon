import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import worker from '../worker/index.js';

const root = new URL('../', import.meta.url);
const read = rel => fs.readFileSync(new URL(rel, root), 'utf8');

const html = read('docs/ticket-rush/index.html');
const css = read('docs/ticket-rush/ticket-rush.css');
const js = read('docs/ticket-rush/ticket-rush.js');

test('ticket-rush page carries IMON canonical metadata and core containers', () => {
  assert.match(html, /<link rel="canonical" href="https:\/\/imon\.com\.bd\/ticket-rush\/">/);
  assert.match(html, /href="ticket-rush\.css"/);
  assert.match(html, /src="ticket-rush\.js"/);
  for (const id of ['screen', 'game', 'pc', 'modal', 'notepad', 'toasts']) {
    assert.ok(html.includes(`id="${id}"`), `missing #${id} container`);
  }
});

test('all 6 days and all 132 tickets are ported', () => {
  const expectedCounts = { 1: 26, 2: 25, 3: 25, 4: 23, 5: 24, 6: 9 };
  let total = 0;
  for (const [day, count] of Object.entries(expectedCounts)) {
    const matches = js.match(new RegExp(`\\{id:${day}\\d{3}\\b`, 'g')) || [];
    assert.equal(matches.length, count, `Day ${day} should have ${count} tickets`);
    total += matches.length;
  }
  assert.equal(total, 132);
  for (let d = 1; d <= 6; d++) {
    assert.ok(js.includes(`Day ${d}`) || js.includes(`DAYS[${d}]`), `Day ${d} missing`);
  }
});

test('all 5 mini games are included', () => {
  assert.ok(js.includes('const PP_LEVELS=['), 'Prompt Panic missing');
  for (const game of ['phish:{name:"Phish or Trust"', 'tv:{name:"Trust or Verify"', 'port:{name:"Port Authority"', 'plug:{name:"Plug It In"']) {
    assert.ok(js.includes(game), `mini game missing: ${game}`);
  }
});

test('all referenced audio and image assets exist on disk', () => {
  const audio = ['title.mp3', 'intro.mp3', 'office.mp3', 'tense.mp3'];
  for (const file of audio) {
    assert.ok(js.includes(`./audio/${file}`), `JS should reference ./audio/${file}`);
    assert.ok(fs.existsSync(new URL(`docs/ticket-rush/audio/${file}`, root)), `missing audio/${file}`);
  }
  const imgs = ['directory.jpg', 'fixflow.jpg', 'phone-pc.jpg', 'phone.jpg', 'tablet.jpg', 'teach.jpg', 'troubleshoot.jpg', 'workbench.jpg', 'favicon.png', 'apple-touch-icon.png'];
  for (const file of imgs) {
    assert.ok(fs.existsSync(new URL(`docs/ticket-rush/img/${file}`, root)), `missing img/${file}`);
  }
});

test('routing is scoped to /ticket-rush/ and only the real notify endpoint is called', () => {
  assert.equal((js.match(/history\.(replaceState|pushState)/g) || []).length, 0);
  // The only API the game may call is /api/notify, which the Worker really
  // serves. Every other /api/ path in the old port pointed at nothing.
  const apiCalls = js.match(/["'`]\/api\/[a-z]+["'`]/g) || [];
  assert.deepEqual([...new Set(apiCalls)], ['"/api/notify"'],
    'the game may only call the notify endpoint the Worker actually serves');
  // The signup form must not fake success any more.
  assert.ok(!js.includes('const r={ok:true,status:200}'),
    'the notify form still fakes a success instead of posting');
  assert.ok(css.includes('.tr-imonbar'));
});

test('Worker redirects /ticket-rush to /ticket-rush/ cleanly', async () => {
  const res = await worker.fetch(
    new Request('https://imon.com.bd/ticket-rush'),
    { ASSETS: { fetch: async () => new Response('ok') } },
    { waitUntil() {} }
  );
  assert.equal(res.status, 301);
  assert.equal(res.headers.get('location'), 'https://imon.com.bd/ticket-rush/');
});

test('imon.com.bd homepage, arcade, support lab, and sitemap integrate ticket-rush', () => {
  assert.ok(read('docs/index.html').includes('ticket-rush/'));
  assert.ok(read('docs/arcade/index.html').includes('../ticket-rush/'));
  assert.ok(read('docs/support.html').includes('ticket-rush/'));
  assert.ok(read('docs/sitemap.xml').includes('https://imon.com.bd/ticket-rush/'));
  assert.ok(read('docs/sitemap.html').includes('href="ticket-rush/"'));
  assert.ok(read('docs/sw.js').includes("'ticket-rush/ticket-rush.js'"));
});
