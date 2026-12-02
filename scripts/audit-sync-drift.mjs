#!/usr/bin/env node
/**
 * Compare the curriculum on disk with the curriculum in Supabase.
 *
 * The sync is an upsert, so a row that used to be on disk but has since
 * been renamed or removed stays in the database. This script finds those
 * leftovers and deletes them, so the database holds exactly what the site
 * serves.
 *
 * Run: node scripts/audit-sync-drift.mjs            (report only)
 *      node scripts/audit-sync-drift.mjs --delete   (delete the leftovers)
 */

import fs from 'node:fs';
import path from 'node:path';

import { allExercises, addImportedExercises } from '../docs/lab.js';
import { toExercises, TRACK_CURRICULUM, firstSentence } from '../docs/lab-curriculum.js';
import { scenarios } from '../docs/systems-models.js';
import { loadEnv } from './load-env.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const DOCS = path.join(ROOT, 'docs');
const DATA = path.join(DOCS, 'data');

loadEnv();

const DEFAULT_URL = 'https://zscjhwxeshnbslvqmpui.supabase.co';
const url = (process.env.SUPABASE_URL || DEFAULT_URL).replace(/\/+$/, '');
const key = process.env.SUPABASE_SERVICE_KEY || '';
const remove = process.argv.includes('--delete');
const compare = process.argv.includes('--compare');

if (!key) {
  console.error('Set SUPABASE_SERVICE_KEY to the secret key of the project.');
  process.exit(1);
}

const headers = {
  apikey: key,
  Authorization: 'Bearer ' + key,
  'Content-Type': 'application/json'
};

/** A request against the REST API. */
async function rest(path, options = {}) {
  const response = await fetch(url + '/rest/v1/' + path, { ...options, headers: { ...headers, ...options.headers } });
  const text = await response.text();
  if (!response.ok) throw Error(path + ' -> ' + response.status + ': ' + text.slice(0, 300));
  return text ? JSON.parse(text) : null;
}

/** Every row of a table, read a page at a time. */
async function readAll(table, columns) {
  const rows = [];
  for (let offset = 0; ; offset += 1000) {
    const page = await rest(table + '?select=' + columns + '&order=id&limit=1000&offset=' + offset);
    rows.push(...page);
    if (page.length < 1000) break;
  }
  return rows;
}

/** A data file in docs/data, read and parsed. */
function read(name) {
  return JSON.parse(fs.readFileSync(path.join(DATA, name + '.json'), 'utf8'));
}

addImportedExercises([
  ...toExercises(read('lab-curriculum')),
  ...toExercises(read('lab-course-w3'))
]);

/** The exercises of one track. */
function exercisesFor(track) {
  if (track.id === 'code') return allExercises();
  if (track.id === 'ai') return read('ai-course').exercises;
  if (track.id === 'circuits') return read('circuits-course').exercises;
  if (track.id === 'systems') return scenarios;
  const file = TRACK_CURRICULUM[track.id];
  if (!file) return [];
  const name = file.replace('./data/', '').replace('.json', '');
  if (!fs.existsSync(path.join(DATA, name + '.json'))) return [];
  return read(name).exercises;
}

/** The track registry, read out of the module. */
async function readTracks() {
  const module = await import('file://' + path.join(DOCS, 'lab-tracks.js'));
  return module.TRACKS;
}

const tracks = await readTracks();

/* The exercises the site serves, keyed by the id the database uses. */
const onDisk = new Map();
for (const track of tracks) {
  for (const exercise of exercisesFor(track)) {
    onDisk.set(track.id + '--' + exercise.id, { title: exercise.title || firstSentence(exercise.brief || '') || exercise.id, brief: exercise.brief || '', track: track.id, exercise_id: exercise.id });
  }
}

/* The exercises the database holds. */
const inDb = await readAll('course_exercises', compare ? 'id,track,exercise_id,title,brief,revision' : 'id,track,exercise_id');
const stale = inDb.filter(row => !onDisk.has(row.id));

console.log('on disk: ' + onDisk.size + ', in the database: ' + inDb.length + ', leftovers: ' + stale.length);

if (compare) {
  const shared = inDb.filter(row => onDisk.has(row.id));
  const changed = shared.filter(row => ['title','brief'].some(field => row[field] !== onDisk.get(row.id)[field]));
  console.log('shared exercise IDs: '+shared.length+', title or brief differs: '+changed.length);
  console.log('differing rows with revision above 1: '+changed.filter(row => row.revision > 1).length);
}

if (!stale.length) {
  console.log('no database-only exercise IDs');
  process.exit(0);
}

const byTrack = new Map();
for (const row of stale) {
  const list = byTrack.get(row.track) || [];
  list.push(row.exercise_id);
  byTrack.set(row.track, list);
}
for (const [track, ids] of [...byTrack].sort()) {
  console.log('  ' + track + ': ' + ids.length + ' leftover(s)');
  for (const id of ids.slice(0, 6)) console.log('    ' + id);
  if (ids.length > 6) console.log('    … and ' + (ids.length - 6) + ' more');
}

if (!remove) {
  console.log('\nNothing was deleted. Run again with --delete to remove them.');
  process.exit(0);
}

for (let i = 0; i < stale.length; i += 200) {
  const chunk = stale.slice(i, i + 200);
  await rest('course_exercises?id=in.(' + chunk.map(row => '"' + row.id + '"').join(',') + ')', { method: 'DELETE' });
  console.log('deleted ' + Math.min(i + 200, stale.length) + ' of ' + stale.length);
}

const after = await readAll('course_exercises', 'id');
console.log('the database now holds ' + after.length + ' exercises');
