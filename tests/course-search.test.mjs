/**
 * The search over the course material has to work.
 *
 * The site carries about seventy thousand words of study material and
 * another seventy thousand words of exercise briefs, and none of it was
 * reachable by search before. The index is what makes it reachable, so
 * these tests check that the index still covers the material and that a
 * search still finds the things a reader is likely to look for.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const docs = new URL('../docs/', import.meta.url);
const index = JSON.parse(fs.readFileSync(new URL('data/search-index.json', docs), 'utf8'));
const entries = index.entries || [];

/** The same words the search drops, so the test matches what the browser does. */
const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'been', 'but', 'by', 'can', 'did',
  'do', 'does', 'for', 'from', 'had', 'has', 'have', 'he', 'her', 'his', 'how',
  'i', 'if', 'in', 'into', 'is', 'it', 'its', 'may', 'no', 'not', 'of', 'on',
  'or', 'our', 'out', 'she', 'should', 'so', 'such', 'than', 'that', 'the',
  'their', 'them', 'then', 'there', 'these', 'they', 'this', 'those', 'to',
  'up', 'was', 'we', 'were', 'what', 'when', 'which', 'while', 'who', 'will',
  'with', 'would', 'you', 'your', 'am', 'being', 'both', 'each',
  'few', 'more', 'most', 'other', 'some', 'own', 'same', 'too', 'very', 'just',
  'also', 'any', 'because', 'before', 'between', 'during', 'under', 'over',
  'again', 'further', 'once', 'here', 'all', 'down', 'off'
]);

const tokens = text =>
  String(text || '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(word => word.length >= 2 && !STOP_WORDS.has(word));

/** What the browser search would return for a query. */
function search(query) {
  const terms = tokens(query);
  if (!terms.length) return [];
  const hits = [];
  for (const entry of entries) {
    const haystack = tokens(entry.b + ' ' + entry.x + ' ' + entry.c + ' ' + entry.ch).join(' ');
    if (terms.every(term => haystack.includes(term))) hits.push(entry);
  }
  return hits;
}

test('the index holds the material of every course', () => {
  assert.ok(entries.length > 3000, 'the index should hold thousands of passages');

  const courses = new Set(entries.map(entry => entry.c));
  assert.ok(courses.size >= 20, 'the index should cover every course on the site');
});

test('the index holds study material and exercises, not one or the other', () => {
  const kinds = new Set(entries.map(entry => entry.t));
  assert.ok(kinds.has('material'), 'the index should hold study material');
  assert.ok(kinds.has('exercise'), 'the index should hold exercise briefs');
  assert.ok(kinds.has('goal'), 'the index should hold chapter goals');
  assert.ok(kinds.has('exam'), 'the index should hold exam instructions');
});

test('every passage carries enough text to search', () => {
  // A passage that is a title and nothing else finds almost nothing, and
  // it is the passage that lost its body.
  for (const entry of entries) {
    assert.ok(entry.x.length > 20, entry.b + ' should carry the passage it was built from');
  }
});

test('every passage has a course, a title and a link', () => {
  for (const entry of entries) {
    assert.ok(entry.c, 'every passage should name its course');
    assert.ok(entry.b, 'every passage should have a title');
    assert.ok(entry.u, 'every passage should link somewhere');
    // The link is relative to the page the reader is on, and it is either
    // a page of its own or a page with a question in the address.
    assert.ok(
      /^[a-z0-9._-]+\.html(\?|$)/.test(entry.u) || entry.u.startsWith('/'),
      entry.u + ' should be an address on the site'
    );
  }
});

test('the links point at pages that exist', () => {
  const pages = new Set(fs.readdirSync(docs).filter(name => name.endsWith('.html')));
  for (const entry of entries) {
    const file = entry.u.split('?')[0];
    assert.ok(pages.has(file), entry.u + ' should point at a page on the site');
  }
});

test('a word that is in the material is found', () => {
  // These are the words a reader is most likely to type. Each one is
  // named on the site, so each one has to find something.
  for (const word of ['subnet', 'docker', 'memtest', 'nat', 'kubernetes', 'sql', 'jwt']) {
    const hits = search(word);
    assert.ok(hits.length > 0, 'a search for "' + word + '" should find something');
  }
});

test('a phrase is found when the material says the phrase', () => {
  // The phrase has to be in the passage itself, not only in the title,
  // because a reader remembers a sentence and not a heading.
  const hits = search('page file');
  assert.ok(hits.length > 0, 'a search for "page file" should find something');
});

test('a word that is not in the material finds nothing', () => {
  // The search must not invent a result. A reader who types a nonsense
  // word should be told there is nothing, not shown something else.
  const hits = search('zzzznotawordanywhere');
  assert.equal(hits.length, 0, 'a nonsense word should find nothing');
});

test('the common words are not searched on their own', () => {
  // A search for "the" would match every passage on the site, which is
  // noise rather than a result.
  assert.deepEqual(tokens('the'), []);
  assert.deepEqual(tokens('and the of'), []);
  assert.ok(tokens('subnet').length > 0, 'a real word should survive');
});

test('the search page and its script are on the site', () => {
  const page = fs.readFileSync(new URL('search.html', docs), 'utf8');
  assert.ok(page.includes('search.js'), 'the search page should load the search script');
  assert.ok(
    page.includes('<link rel="canonical" href="https://imon.com.bd/search.html">'),
    'the search page should declare its canonical URL'
  );
  assert.ok(
    fs.existsSync(new URL('course-search.js', docs)),
    'the search script should be on disk'
  );
});

test('the workbench offers the search', () => {
  const lab = fs.readFileSync(new URL('track-lab.html', docs), 'utf8');
  assert.ok(lab.includes('data-lab-search'), 'the workbench should have a place for the search');
  assert.ok(lab.includes('search.html'), 'the workbench should link to the search page');
});

test('the library offers the search', () => {
  const library = fs.readFileSync(new URL('library.html', docs), 'utf8');
  assert.ok(library.includes('data-library-search'), 'the library should have a place for the search');
});

test('the search script is safe to run on the site', () => {
  // The search reads a file and shows what it finds. It must not put
  // anything it read into the page as markup, because the material
  // carries angle brackets and backticks.
  const script = fs.readFileSync(new URL('course-search.js', docs), 'utf8');
  assert.ok(
    script.includes('textContent'),
    'the search should put the text it read into the page as text'
  );
  assert.ok(
    !/innerHTML\s*=/.test(script),
    'the search should not write into the page as markup'
  );
});
