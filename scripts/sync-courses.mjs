#!/usr/bin/env node
/**
 * Push the curriculum on disk into Supabase.
 *
 * The admin panel edits courses through the course_* tables, but the
 * lessons the learners actually take are written on disk, in
 * docs/data/lab-track-<id>.json and the quiz and exam modules. This
 * script copies the disk content into the tables, so that an editor can
 * work on the same material the site serves.
 *
 * The tables are created by scripts/course-content.sql. Until that
 * script has been run in the Supabase SQL editor there is nothing to
 * write to, and this script says so and stops.
 *
 * The key is read from the environment:
 *
 *   SUPABASE_SERVICE_KEY   the service role key, from the API settings
 *   SUPABASE_URL           the project url, if it is not the one below
 *
 * --missing-only adds missing tracks, chapters and exercises as drafts.
 * Add --dry-run to report counts without writing to the database.
 *
 * The service role key is needed because the tables are only open to
 * the editors, and a script runs as no one in particular.
 */

import fs from 'node:fs';
import path from 'node:path';

import { allExercises, addImportedExercises } from '../docs/lab.js';
import { firstSentence, toExercises, TRACK_CURRICULUM } from '../docs/lab-curriculum.js';
import { scenarios } from '../docs/systems-models.js';
import { TRACKS } from '../docs/lab-tracks.js';
import { loadEnv } from './load-env.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const DOCS = path.join(ROOT, 'docs');
const DATA = path.join(DOCS, 'data');

// The secret key lives in the local .env file, so it never has to be
// typed on the command line and never reaches the repository.
loadEnv();

const DEFAULT_URL = 'https://zscjhwxeshnbslvqmpui.supabase.co';
const url = (process.env.SUPABASE_URL || DEFAULT_URL).replace(/\/+$/, '');
const key = process.env.SUPABASE_SERVICE_KEY || '';

if (!key) {
  console.error('Set SUPABASE_SERVICE_KEY to the service role key of the project.');
  console.error('The publishable key cannot write to the curriculum tables.');
  process.exit(1);
}

const headers = {
  apikey: key,
  Authorization: 'Bearer ' + key,
  'Content-Type': 'application/json',
  Prefer: 'resolution=merge-duplicates,return=minimal'
};

/** A request against the REST API. */
async function rest(path, options = {}) {
  const response = await fetch(url + '/rest/v1/' + path, { ...options, headers: { ...headers, ...options.headers } });
  const text = await response.text();
  if (!response.ok) {
    throw Error(path + ' -> ' + response.status + ': ' + text.slice(0, 300));
  }
  return text ? JSON.parse(text) : null;
}

/** Whether the curriculum tables are there. */
async function schemaReady() {
  try {
    await rest('course_tracks?select=id&limit=1');
    return true;
  } catch (error) {
    if (/schema cache|does not exist|PGRST/i.test(error.message)) return false;
    throw error;
  }
}

/** The tracks the site knows about, limited to columns the editor stores. */
function readTracks() {
  return TRACKS.map(({ id, title, subject, summary, lab, chapters, quiz, exam, editor, accent }) => ({
    id, title, subject, summary: summary || '', lab, chapters, quiz, exam,
    editor: editor || '', accent: accent || 'mint'
  }));
}

/**
 * The exercises of every track.
 *
 * The four original tracks keep their exercises in their own modules
 * rather than in a per-track file, so they are read the same way the
 * catalog reads them.
 */
function readExercises() {
  const read = name => JSON.parse(fs.readFileSync(path.join(DATA, name + '.json'), 'utf8'));
  addImportedExercises([
    ...toExercises(read('lab-curriculum')),
    ...toExercises(read('lab-course-w3'))
  ]);
  const exercisesFor = track => {
    if (track.id === 'code') return allExercises();
    if (track.id === 'ai') return read('ai-course').exercises;
    if (track.id === 'circuits') return read('circuits-course').exercises;
    if (track.id === 'systems') return scenarios;
    const file = TRACK_CURRICULUM[track.id];
    if (!file) return [];
    const name = file.replace('./data/', '').replace('.json', '');
    if (!fs.existsSync(path.join(DATA, name + '.json'))) return [];
    return read(name).exercises;
  };

  const rows = [];
  for (const track of readTracks()) {
    for (const exercise of exercisesFor(track)) {
      rows.push({
        // The id is the primary key of the table, and two tracks can
        // use the same exercise id. The track is put in front of it so
        // that one track cannot overwrite the other.
        id: track.id + '--' + exercise.id,
        exercise_id: exercise.id,
        track: track.id,
        chapter: exercise.chapter || 'Unfiled',
        title: exercise.title || firstSentence(exercise.brief || '') || exercise.id,
        brief: exercise.brief || '',
        language: exercise.language || 'bash',
        xp: exercise.xp || 0,
        starter: exercise.starter || {},
        must_contain: exercise.mustContain || [],
        must_match: exercise.mustMatch || [],
        origin: exercise.origin || ''
      });
    }
  }
  return rows;
}

/**
 * The chapters of every track, read from the chapter modules.
 *
 * A chapter module exports a map whose keys are the chapter titles and
 * whose values carry the goal, the material blocks, the exam and the
 * outcome. The chapter modules are plain JavaScript, so they are
 * imported rather than parsed.
 */
async function readChapters() {
  const rows = [];
  const tracks = readTracks();
  for (const track of tracks) {
    if (!track.chapters) continue;
    const file = path.join(DOCS, track.chapters);
    if (!fs.existsSync(file)) continue;
    const module = await import('file://' + file);
    // A module names its chapter map after the track, but the exact
    // export name differs from module to module, so the one export
    // whose value is a map of chapters is used.
    for (const [name, value] of Object.entries(module)) {
      if (!value || typeof value !== 'object' || Array.isArray(value)) continue;
      const keys = Object.keys(value);
      if (!keys.length) continue;
      const looksLikeChapters = keys.every(key =>
        value[key] && typeof value[key] === 'object' && !Array.isArray(value[key]) &&
        ('material' in value[key] || 'goal' in value[key] || 'outcome' in value[key]));
      if (!looksLikeChapters) continue;
      for (const title of keys) {
        const chapter = value[title];
        rows.push({
          id: track.id + '--' + slug(title),
          track: track.id,
          title,
          goal: chapter.goal || '',
          outcome: chapter.outcome || '',
          material: chapter.material || [],
          exam: chapter.exam || ''
        });
      }
      // Two chapters of the same track can carry the same title, and
      // the id has to be unique. A repeat gets a number on the end.
      const seen = new Map();
      for (const row of rows) {
        if (row.track !== track.id) continue;
        const count = (seen.get(row.id) || 0) + 1;
        seen.set(row.id, count);
        if (count > 1) row.id = row.id + '-' + count;
      }
      break;
    }
  }
  return rows;
}

/** A chapter title as an id: lowercase, dashes, nothing else. */
function slug(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 90);
}

/** The quiz banks, read from the quiz module. */
async function readQuestions() {
  const rows = [];
  const file = path.join(DOCS, 'course-quiz.js');
  const source = fs.readFileSync(file, 'utf8');
  // The banks are a plain object literal in the module. The module
  // also imports the progress sync, so the block is cut out by line
  // and evaluated on its own.
  const lines = source.split('\n');
  const start = lines.findIndex(line => line.startsWith('const banks='));
  let end = -1;
  for (let i = start + 1; i < lines.length; i += 1) {
    if (lines[i].trim() === '};') {
      end = i;
      break;
    }
  }
  if (start < 0 || end < 0) throw new Error('the quiz banks were not found in course-quiz.js');
  const body = lines.slice(start, end + 1).join('\n').replace('const banks=', 'var banks =') + '\nreturn banks;';
  const banks = new Function(body)();
  for (const [track, rowsForTrack] of Object.entries(banks)) {
    if (!Array.isArray(rowsForTrack)) continue;
    rowsForTrack.forEach((row, index) => {
      if (!Array.isArray(row)) return;
      const [prompt, options, answer, explanation] = row;
      if (typeof prompt !== 'string' || !Array.isArray(options)) return;
      rows.push({
        track,
        position: index,
        prompt,
        options,
        answer,
        explanation: explanation || ''
      });
    });
  }
  return rows;
}

/** The exam papers, read from the cases module. */
async function readCases() {
  const rows = [];
  const file = path.join(DOCS, 'exams', 'cases.js');
  const module = await import('file://' + file);
  const exams = module.exams || {};
  for (const [track, exam] of Object.entries(exams)) {
    const cases = exam.cases || [];
    cases.forEach((examCase, index) => {
      rows.push({
        track,
        position: index,
        title: examCase.title || 'Case ' + (index + 1),
        brief: examCase.brief || '',
        tasks: examCase.tasks || []
      });
    });
  }
  return rows;
}

/** A row with an id, for the tables that key on one. */
function withId(row) {
  return { ...row, published: true, revision: 1 };
}

/**
 * The questions and the cases are keyed on a generated id, with a
 * unique pair of track and position. A second run would therefore
 * collide, so those two tables are emptied first and written whole.
 */
async function writeAll(table, rows, label, replace = false) {
  if (replace) {
    await rest(table + '?track=neq.__none__', { method: 'DELETE' });
  }
  for (let i = 0; i < rows.length; i += 200) {
    const chunk = rows.slice(i, i + 200);
    await rest(table, {
      method: 'POST',
      body: JSON.stringify(chunk.map(withId))
    });
    console.log('wrote ' + Math.min(i + 200, rows.length) + ' of ' + rows.length + ' ' + label);
  }
}

/** Add catalog rows absent from the editor without overwriting existing work. */
async function insertMissing(table, rows, dryRun) {
  const existing = new Set();
  const pageSize = 500;
  for (let offset = 0; ; offset += pageSize) {
    const page = await rest(table + '?select=id&order=id&limit=' + pageSize + '&offset=' + offset);
    for (const row of page) existing.add(row.id);
    if (page.length < pageSize) break;
  }

  const missing = rows.filter(row => !existing.has(row.id));
  console.log(table + ': ' + missing.length + ' missing of ' + rows.length + ' catalog rows');
  if (dryRun) return;
  for (let offset = 0; offset < missing.length; offset += 100) {
    await rest(table + '?on_conflict=id', {
      method: 'POST',
      headers: { Prefer: 'resolution=ignore-duplicates,return=minimal' },
      body: JSON.stringify(missing.slice(offset, offset + 100))
    });
  }
}

if (!await schemaReady()) {
  console.error('The curriculum tables are not set up yet.');
  console.error('Run scripts/course-content.sql in the Supabase SQL editor, then run this again.');
  process.exit(1);
}

const tracks = readTracks();
const exercises = readExercises();
const chapters = await readChapters();
if (process.argv.includes('--missing-only')) {
  const dryRun = process.argv.includes('--dry-run');
  await insertMissing('course_tracks', tracks, dryRun);
  await insertMissing('course_chapters', chapters, dryRun);
  await insertMissing('course_exercises', exercises, dryRun);
  process.exit(0);
}

if (process.argv.includes('--dry-run')) {
  throw Error('--dry-run requires --missing-only');
}

const questions = await readQuestions();
const cases = await readCases();

console.log(
  'tracks: ' + tracks.length +
  ', chapters: ' + chapters.length +
  ', exercises: ' + exercises.length +
  ', questions: ' + questions.length +
  ', cases: ' + cases.length
);

// The tracks are written first, because everything else points at them.
await rest('course_tracks', {
  method: 'POST',
  body: JSON.stringify(tracks.map(withId))
});
console.log('wrote the tracks');

await writeAll('course_chapters', chapters, 'chapters');
await writeAll('course_exercises', exercises, 'exercises');
await writeAll('course_questions', questions, 'questions', true);
await writeAll('course_cases', cases, 'cases', true);

console.log('done');
