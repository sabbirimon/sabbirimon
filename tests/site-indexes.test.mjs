/**
 * The site's indexes have to stay in step with the courses.
 *
 * A track that is not in the sitemap, the agent guide or the agent
 * description is a track a reader or a language model cannot find, and
 * nothing on the site tells anyone it is missing. So the indexes are
 * generated from the course index and the track registry, and these
 * tests check that the generated files really do hold every track.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const docs = new URL('../docs/', import.meta.url);
const { TRACKS } = await import('../docs/lab-tracks.js');

const catalog = JSON.parse(fs.readFileSync(new URL('data/course-index.json', docs), 'utf8'));
const sitemap = fs.readFileSync(new URL('sitemap.xml', docs), 'utf8');
const siteMap = fs.readFileSync(new URL('sitemap.html', docs), 'utf8');
const guide = fs.readFileSync(new URL('llms.txt', docs), 'utf8');
const agents = JSON.parse(fs.readFileSync(new URL('.well-known/agents.json', docs), 'utf8'));

test('every track has a page in the xml sitemap', () => {
  for (const track of TRACKS) {
    assert.ok(
      sitemap.includes('<loc>https://imon.com.bd/' + track.lab + '</loc>'),
      'the sitemap should list ' + track.lab);
  }
});

test('the sitemap lists the shared workbench', () => {
  // A learner can arrive at the workbench with a track in the query
  // string, so it is a page of its own.
  assert.ok(sitemap.includes('<loc>https://imon.com.bd/track-lab.html</loc>'));
});

test('every track has a link in the html site map', () => {
  for (const track of TRACKS) {
    assert.ok(
      siteMap.includes('href="' + track.lab + '"'),
      'the site map should link to ' + track.lab);
  }
});

test('the site map names every track', () => {
  // A reader cannot choose a course they cannot see the name of. The
  // name is escaped on the page, because an ampersand is an ampersand
  // and not the start of an entity.
  const escape = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  for (const track of TRACKS) {
    assert.ok(siteMap.includes(escape(track.title)),
      'the site map should name ' + track.title);
  }
});

test('every track is described in the agent guide', () => {
  for (const course of catalog.courses) {
    assert.ok(
      guide.includes('### [' + course.title + '](' + course.url + ')'),
      'the agent guide should describe ' + course.title);
  }
});

test('the agent guide names every track page', () => {
  for (const track of TRACKS) {
    assert.ok(
      guide.includes('https://imon.com.bd/' + track.lab),
      'the agent guide should link to ' + track.lab);
  }
});

test('the agent description names every track', () => {
  const paths = agents.entryPoints.map(entry => entry.path);
  for (const track of TRACKS) {
    assert.ok(paths.includes('/' + track.lab), 'the agent description should list /' + track.lab);
  }
});

test('the agent description counts the courses and exercises', () => {
  // A number that is wrong is worse than no number at all.
  assert.equal(agents.site.courseCount, catalog.courses.length);
  assert.equal(agents.site.exerciseCount, catalog.exerciseCount);
});

test('the agent description names every course data file', () => {
  // Every track that keeps a file of its own says so, so a reader can
  // fetch the exercises without reading the page.
  const paths = agents.machineReadable.map(entry => entry.path);
  const named = paths.filter(path => path.startsWith('/data/'));
  assert.ok(named.length >= catalog.courses.length - 1,
    'the agent description should name a data file for most tracks');
  for (const path of named) {
    assert.ok(fs.existsSync(new URL(path.slice(1), docs)),
      path + ' should exist on disk');
  }
});

test('the plain-text guide is not in the page sitemap', () => {
  // A text file has no canonical URL and no meta description, so the
  // page sitemap — which is checked against those two — leaves it out.
  assert.ok(!sitemap.includes('llms.txt'));
  // It is still linked from the human map, because that is where a
  // reader looks for it.
  assert.ok(siteMap.includes('href="llms.txt"'));
});

test('a page in the sitemap declares itself canonical', () => {
  // The sitemap says which addresses exist; the canonical tag says
  // which one is real. When they disagree the same page can be
  // indexed under two addresses.
  const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  for (const url of listed) {
    const path = url.replace('https://imon.com.bd/', '');
    // The apex is the home page itself; every other directory is
    // served by the index file inside it.
    const name = path === '' ? 'index.html' : path.endsWith('/') ? path + 'index.html' : path;
    const file = new URL(name, docs);
    const text = fs.readFileSync(file, 'utf8');
    const canonical = text.match(/<link rel="canonical" href="([^"]+)"/);
    assert.ok(canonical, name + ' should declare a canonical URL');
    assert.equal(canonical[1], url, name + ' canonical should match its sitemap entry');
  }
});

test('a page that opts out of the index is not in the sitemap', () => {
  // A page that says `noindex` and a sitemap that lists it contradict
  // each other. The sign-in page, the private progress page and the
  // admin panel all ask to be left out.
  const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  for (const url of listed) {
    const path = url.replace('https://imon.com.bd/', '');
    const name = path === '' ? 'index.html' : path.endsWith('/') ? path + 'index.html' : path;
    const text = fs.readFileSync(new URL(name, docs), 'utf8');
    const robots = text.match(/<meta\s+name=["']robots["']\s+content=["']([^"']*)["']/i);
    assert.ok(!robots || !/noindex/i.test(robots[1]),
      name + ' asks not to be indexed, so it should not be in the sitemap');
  }
});

test('the pages that opt out are still on the human site map', () => {
  // They are not indexed, but a reader who wants them can still get
  // there: the sign-in page, the private progress page and the admin
  // panel are all linked.
  for (const path of ['login.html', 'progress.html', 'admin/']) {
    assert.ok(siteMap.includes('href="' + path + '"'),
      'the site map should link to ' + path);
  }
});

test('no track is left out of the catalog', () => {
  // The catalog is what a learner browses and what the workbench
  // reads, so a track that is missing from it is a broken course.
  const ids = catalog.courses.map(course => course.id);
  for (const track of TRACKS) {
    assert.ok(ids.includes(track.id), 'the catalog should hold ' + track.id);
  }
});
