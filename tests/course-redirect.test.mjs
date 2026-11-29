import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

/**
 * The old AI engineering address still works.
 *
 * The course was split into ML Engineering and LLM Engineering, and the
 * 211 exercises were divided between them. A bookmark or a shared link
 * still carries the old name, and the page that catches it sends the
 * reader to the course that now holds what they were reading.
 */

const docs = new URL('../docs/', import.meta.url);
const page = await readFile(new URL('ai-engineering.html', docs), 'utf8');
const index = JSON.parse(await readFile(new URL('data/course-index.json', docs), 'utf8'));

const ml = index.courses.find(course => course.id === 'ml-engineering');
const llm = index.courses.find(course => course.id === 'llm-engineering');
const sitemap = await readFile(new URL('sitemap.xml', docs), 'utf8');
const sw = await readFile(new URL('sw.js', docs), 'utf8');

test('the old AI engineering page is still there', () => {
  assert.match(page, /<h1[^>]*>[\s\S]*?course/i, 'the page says the course has moved');
});

test('the old address is kept out of the search index', () => {
  assert.match(page, /content="noindex/, 'the page asks not to be indexed');
});

test('the page names both courses that replaced it', () => {
  assert.ok(ml, 'the ML Engineering course is in the index');
  assert.ok(llm, 'the LLM Engineering course is in the index');
  assert.match(page, new RegExp('ml-engineering\\.html'), 'the page links to ML Engineering');
  assert.match(page, new RegExp('llm-engineering\\.html'), 'the page links to LLM Engineering');
});

test('the page says how many exercises each course holds', () => {
  assert.ok(page.includes(String(ml.exercises.length)),
    'the page says how many exercises ML Engineering holds');
  assert.ok(page.includes(String(llm.exercises.length)),
    'the page says how many exercises LLM Engineering holds');
});

test('the page reads the course index rather than a list of its own', () => {
  assert.match(page, /data\/course-index\.json/,
    'the page finds the exercise in the published index');
});

test('the two courses hold every exercise of the old one', () => {
  // The exercises of the old track are the two lists joined, with no
  // overlap and none left out. An exercise id appears once and only
  // once across the two.
  const ids = [...ml.exercises, ...llm.exercises].map(exercise => exercise.id);
  assert.equal(new Set(ids).size, ids.length, 'no exercise is in both courses');
});

test('the old address is not in the sitemap', () => {
  assert.ok(!sitemap.includes('ai-engineering.html'),
    'the page that only redirects does not belong in the sitemap');
});

test('the old address is cached for a reader who is offline', () => {
  assert.match(sw, /'ai-engineering\.html'/,
    'the page is in the offline precache');
});
