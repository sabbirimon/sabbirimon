import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { TRACKS } from '../docs/lab-tracks.js';

const root = path.resolve(import.meta.dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

/**
 * The switcher is the row of links that lets a learner move between
 * courses. It used to list four courses by hand and quietly fell behind
 * the registry as courses were added, so every page is checked against
 * the registry here.
 */
test('every course page carries a switcher for the whole registry', () => {
  for (const track of TRACKS) {
    const html = read('docs/' + track.lab);
    const match = html.match(/<nav class="track-switch"[^>]*data-track-switch="([^"]+)"[^>]*>([\s\S]*?)<\/nav>/);
    assert.ok(match, track.lab + ' has no track switcher');
    assert.equal(match[1], track.id, track.lab + ' has the switcher for the wrong course');

    const links = [...match[2].matchAll(/<a href="([^"]+)"/g)].map(link => link[1]);
    for (const other of TRACKS) {
      assert.ok(
        links.includes(other.lab),
        track.lab + ' does not link to ' + other.lab + ' in the switcher'
      );
    }
    assert.ok(
      links.includes('exams/?track=' + track.exam),
      track.lab + ' does not link to its own exam from the switcher'
    );
  }
});

test('the switcher marks the course the learner is on', () => {
  for (const track of TRACKS) {
    const html = read('docs/' + track.lab);
    const match = html.match(/<nav class="track-switch"[^>]*data-track-switch="[^"]+"[^>]*>([\s\S]*?)<\/nav>/);
    const current = [...match[1].matchAll(/<a href="([^"]+)" aria-current="page"/g)].map(link => link[1]);
    assert.deepEqual(current, [track.lab], track.lab + ' marks the wrong course as current');
  }
});

test('every switcher link points at a page that exists', () => {
  for (const track of TRACKS) {
    const html = read('docs/' + track.lab);
    const match = html.match(/<nav class="track-switch"[^>]*>([\s\S]*?)<\/nav>/);
    for (const [, href] of match[1].matchAll(/<a href="([^"]+)"/g)) {
      if (href.startsWith('exams/')) continue;
      assert.ok(
        fs.existsSync(path.join(root, 'docs', href)),
        track.lab + ' links to ' + href + ', which is not there'
      );
    }
  }
});
