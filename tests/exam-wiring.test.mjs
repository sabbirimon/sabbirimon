import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { exams } from '../docs/exams/cases.js';
import { TRACKS } from '../docs/lab-tracks.js';

const root = path.resolve(import.meta.dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

/**
 * Every track has one exam paper, and the paper is filed under the key
 * the registry names. A paper whose key drifts from the registry leaves
 * the track silently falling back to the code exam, so the two are
 * checked against each other here.
 */
test('every track names an exam paper that exists', () => {
  for (const track of TRACKS) {
    assert.ok(track.exam, track.id + ' needs an exam key');
    assert.ok(
      Object.hasOwn(exams, track.exam),
      track.id + ' points at the exam "' + track.exam + '", which does not exist'
    );
  }
});

test('every exam paper belongs to a track', () => {
  const keys = new Set(TRACKS.map(track => track.exam));
  for (const key of Object.keys(exams)) {
    assert.ok(keys.has(key), 'the exam "' + key + '" is not used by any track');
  }
});

test('the exam index offers a card for every paper', () => {
  const html = read('docs/exams/index.html');
  const offered = new Set([...html.matchAll(/data-track="([^"]+)"/g)].map(match => match[1]));
  for (const key of Object.keys(exams)) {
    assert.ok(offered.has(key), 'the exam index has no card for "' + key + '"');
  }
});

test('the exam index card links point at that paper', () => {
  const html = read('docs/exams/index.html');
  for (const [, href, key] of html.matchAll(/href="\?track=([^"#]+)#exam-paper" data-track="([^"]+)"/g).map(m => [m[0], m[1], m[2]])) {
    assert.equal(href, key, 'the card for "' + key + '" links to "' + href + '"');
  }
});

/**
 * A link to an exam that does not exist falls back to the code exam, so
 * the learner is handed the wrong paper without being told. Every exam
 * link on the site is checked against the papers that exist.
 */
test('every exam link on the site names a paper that exists', () => {
  const pages = [];
  const walk = dir => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.html')) pages.push(full);
    }
  };
  walk(path.join(root, 'docs'));
  for (const page of pages) {
    const html = fs.readFileSync(page, 'utf8');
    for (const [, key] of html.matchAll(/exams\/\?track=([a-z0-9-]+)/g)) {
      assert.ok(
        Object.hasOwn(exams, key),
        path.relative(root, page) + ' links to the exam "' + key + '", which does not exist'
      );
    }
  }
});

test('the catalog sends every course to its own exam paper', () => {
  const html = read('docs/courses.html');
  const links = [...html.matchAll(/exams\/\?track=([a-z0-9-]+)/g)].map(match => match[1]);
  assert.equal(new Set(links).size, TRACKS.length, 'the catalog must link to one paper per track');
  for (const track of TRACKS) {
    assert.ok(links.includes(track.exam), 'the catalog does not link to the ' + track.exam + ' exam');
  }
});
