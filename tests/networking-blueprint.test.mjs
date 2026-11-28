/**
 * The CCNA track is tagged with both live blueprints for the 200-301.
 *
 * The v1.1 blueprint is the one you can sit until February 2, 2027 and
 * the v2.0 blueprint is the one you can sit from February 3, 2027. Every
 * chapter and every exercise in the track carries the objective it
 * belongs to in both, so the course keeps working after the cutover.
 *
 * These tests guard that mapping. A lesson added to the track without a
 * blueprint line fails here rather than quietly losing its label.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

import {
  BLUEPRINT_TIMELINE,
  V11_DOMAINS,
  V20_DOMAINS,
  CHAPTER_BLUEPRINT,
  EXERCISE_BLUEPRINT,
  BLUEPRINT_DELTA,
  blueprintFor,
  chapterBlueprintFor,
  blueprintLabel
} from '../docs/networking-blueprint.js';

const track = JSON.parse(
  fs.readFileSync(new URL('../docs/data/lab-track-networking.json', import.meta.url), 'utf8')
);
// The track carries the CCNA exercises and the web-security labs that
// came with it, so every exercise in the file is part of the track.
const exercises = track.exercises;
const chapters = [...new Set(exercises.map((exercise) => exercise.chapter))];

test('the networking track has CCNA exercises', () => {
  const ccna = exercises.filter((exercise) => exercise.id.startsWith('ccna-'));
  assert.ok(ccna.length > 100, 'the track should carry the CCNA exercises');
});

test('every exercise in the track carries an objective in both blueprints', () => {
  const missing = exercises
    .filter((exercise) => !EXERCISE_BLUEPRINT[exercise.id])
    .map((exercise) => exercise.id);
  assert.deepEqual(missing, [], 'these exercises have no blueprint line');
});

test('the blueprint names no exercise that is not in the track', () => {
  const ids = new Set(exercises.map((exercise) => exercise.id));
  const extra = Object.keys(EXERCISE_BLUEPRINT).filter((id) => !ids.has(id));
  assert.deepEqual(extra, [], 'the blueprint names exercises that are not in the track');
});

test('every chapter of the track carries objectives in both blueprints', () => {
  const missing = chapters.filter((chapter) => !CHAPTER_BLUEPRINT[chapter]);
  assert.deepEqual(missing, [], 'these chapters have no blueprint line');
});

test('the blueprint names no chapter that is not in the track', () => {
  const extra = Object.keys(CHAPTER_BLUEPRINT).filter((chapter) => !chapters.includes(chapter));
  assert.deepEqual(extra, [], 'the blueprint names chapters that are not in the track');
});

test('a blueprint line names an objective in both versions', () => {
  for (const [id, line] of Object.entries(EXERCISE_BLUEPRINT)) {
    assert.ok(line.v11, id + ' needs a v1.1 objective');
    assert.ok(line.v20, id + ' needs a v2.0 objective');
  }
  for (const [chapter, line] of Object.entries(CHAPTER_BLUEPRINT)) {
    assert.ok(line.v11, chapter + ' needs a v1.1 objective');
    assert.ok(line.v20, chapter + ' needs a v2.0 objective');
  }
});

test('the cutover dates run one after the other', () => {
  assert.equal(BLUEPRINT_TIMELINE.lastV11, 'February 2, 2027');
  assert.equal(BLUEPRINT_TIMELINE.firstV20, 'February 3, 2027');
  assert.ok(BLUEPRINT_TIMELINE.notice, 'the notice has to say what changed');
});

test('the domain weights add up to the whole exam', () => {
  const sum = (domains) => Object.values(domains).reduce((total, domain) => total + domain.weight, 0);
  assert.equal(sum(V11_DOMAINS), 100, 'the v1.1 domains must add up to 100 percent');
  assert.equal(sum(V20_DOMAINS), 100, 'the v2.0 domains must add up to 100 percent');
});

test('v1.1 has six domains and v2.0 has five', () => {
  assert.equal(Object.keys(V11_DOMAINS).length, 6);
  assert.equal(Object.keys(V20_DOMAINS).length, 5);
});

test('the delta lists what v2.0 adds and what it drops', () => {
  assert.ok(BLUEPRINT_DELTA.added.length >= 10, 'the added list is too short');
  assert.ok(BLUEPRINT_DELTA.dropped.length >= 5, 'the dropped list is too short');
  for (const item of BLUEPRINT_DELTA.added) {
    assert.ok(item.v20, 'an added objective needs a v2.0 number');
    assert.ok(item.what, 'an added objective needs a description');
  }
  for (const item of BLUEPRINT_DELTA.dropped) {
    assert.ok(item.v11, 'a dropped objective needs a v1.1 number');
    assert.ok(item.what, 'a dropped objective needs a description');
  }
});

test('the label shows one number when the two agree and both when they do not', () => {
  assert.equal(blueprintLabel('ccna-layers-01-osi'), '1.1.a');
  assert.equal(blueprintLabel('ccna-ip-01-classful'), '1.2.a / 1.3.a');
  assert.equal(blueprintLabel('ccna-blueprint-01-two-blueprints'), 'both blueprints');
  assert.equal(blueprintLabel('nothing-at-all'), '');
});

test('the lookups return the line or nothing', () => {
  assert.ok(blueprintFor('ccna-layers-01-osi'));
  assert.equal(blueprintFor('nothing-at-all'), null);
  assert.ok(chapterBlueprintFor('Networking · The protocol stack'));
  assert.equal(chapterBlueprintFor('Networking · Nothing'), null);
});
