#!/usr/bin/env node
/**
 * Build the SQL that syncs the curriculum on disk into Supabase.
 *
 * The admin panel edits the curriculum through the manage_course function,
 * but the lessons the learners actually take are written on disk, in
 * docs/data/lab-track-<id>.json and the chapter, quiz and exam modules.
 * This script turns that disk content into one SQL statement per table,
 * so it can be run in the Supabase SQL editor.
 *
 * The statements are idempotent: every row is an upsert on its id, so
 * running the file twice leaves the same result.
 *
 * Run: node scripts/build-sync-sql.mjs > /tmp/curriculum-sync.sql
 */

import fs from 'node:fs';
import path from 'node:path';

import { allExercises, addImportedExercises } from '../docs/lab.js';
import { toExercises, TRACK_CURRICULUM } from '../docs/lab-curriculum.js';
import { scenarios } from '../docs/systems-models.js';

const ROOT = path.resolve(import.meta.dirname, '..');
const DOCS = path.join(ROOT, 'docs');
const DATA = path.join(DOCS, 'data');

/** A data file in docs/data, read and parsed. */
function read(name) {
  return JSON.parse(fs.readFileSync(path.join(DATA, name + '.json'), 'utf8'));
}

// The four original tracks keep their exercises in their own modules
// rather than in a per-track file, so they are read the same way the
// catalog reads them.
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

/** A value as a SQL literal. */
function literal(value) {
  if (value === null || value === undefined) return 'null';
  if (typeof value === 'number') return Number.isFinite(value) ? String(value) : 'null';
  if (typeof value === 'boolean') return value ? 'true' : 'false';
  return "'" + String(value).replace(/'/g, "''") + "'";
}

/** A JSON value as a SQL literal. */
function json(value) {
  return literal(JSON.stringify(value ?? null));
}

/** The tracks the site knows about. */
function readTracks() {
  const source = fs.readFileSync(path.join(DOCS, 'lab-tracks.js'), 'utf8');
  const tracks = [];
  const field = (block, name) => {
    const match = block.match(new RegExp("\\b" + name + "\\s*:\\s*'([^']*)'"));
    return match ? match[1].replace(/\\'/g, "'") : '';
  };
  const blocks = source.split(/\n\s*\{\s*id\s*:/).slice(1);
  for (const block of blocks) {
    const id = block.match(/^\s*'([^']+)'/);
    if (!id) continue;
    tracks.push({
      id: id[1],
      title: field(block, 'title') || id[1],
      subject: field(block, 'subject'),
      summary: field(block, 'summary'),
      lab: field(block, 'lab'),
      chapters: field(block, 'chapters'),
      quiz: field(block, 'quiz'),
      exam: field(block, 'exam'),
      editor: field(block, 'editor'),
      accent: field(block, 'accent') || 'mint'
    });
  }
  return tracks;
}

/** The exercises of every track, read the way the catalog reads them. */
function readExercises() {
  const rows = [];
  for (const track of readTracks()) {
    for (const exercise of exercisesFor(track)) {
      rows.push({
        id: track.id + '--' + exercise.id,
        exercise_id: exercise.id,
        track: track.id,
        chapter: exercise.chapter || 'Unfiled',
        title: exercise.title || exercise.id,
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

/** A chapter title as an id: lowercase, dashes, nothing else. */
function slug(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 90);
}

/** The chapters of every track, read from the chapter modules. */
async function readChapters() {
  const rows = [];
  const tracks = readTracks();
  for (const track of tracks) {
    if (!track.chapters) continue;
    const file = path.join(DOCS, track.chapters);
    if (!fs.existsSync(file)) continue;
    const module = await import('file://' + file);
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
      break;
    }
  }
  // Two chapters of the same track can carry the same title, so a repeat
  // gets a number on the end.
  const seen = new Map();
  for (const row of rows) {
    const count = (seen.get(row.id) || 0) + 1;
    seen.set(row.id, count);
    if (count > 1) row.id = row.id + '-' + count;
  }
  return rows;
}

/** The quiz banks, read from the quiz module. */
function readQuestions() {
  const rows = [];
  const source = fs.readFileSync(path.join(DOCS, 'course-quiz.js'), 'utf8');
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
  const module = await import('file://' + path.join(DOCS, 'exams', 'cases.js'));
  const exams = module.exams || {};
  for (const [track, exam] of Object.entries(exams)) {
    (exam.cases || []).forEach((examCase, index) => {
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

const tracks = readTracks();
const exercises = readExercises();
const chapters = await readChapters();
const questions = readQuestions();
const cases = await readCases();

const out = [];
out.push('-- Curriculum sync, generated by scripts/build-sync-sql.mjs.');
out.push('-- Every statement is an upsert, so running this twice changes nothing.');
out.push('-- tracks: ' + tracks.length +
  ', chapters: ' + chapters.length +
  ', exercises: ' + exercises.length +
  ', questions: ' + questions.length +
  ', cases: ' + cases.length);
out.push('begin;');
out.push('');

out.push('-- The tracks.');
out.push('insert into public.course_tracks (id,title,subject,summary,lab,chapters,quiz,exam,editor,accent,published)');
out.push('values');
out.push(tracks.map(t =>
  '(' + [
    literal(t.id), literal(t.title), literal(t.subject), literal(t.summary), literal(t.lab),
    literal(t.chapters), literal(t.quiz), literal(t.exam), literal(t.editor), literal(t.accent), 'true'
  ].join(',') + ')'
).join(',\n'));
out.push('on conflict (id) do update set');
out.push('  title=excluded.title, subject=excluded.subject, summary=excluded.summary,');
out.push('  lab=excluded.lab, chapters=excluded.chapters, quiz=excluded.quiz, exam=excluded.exam,');
out.push('  editor=excluded.editor, accent=excluded.accent, published=excluded.published,');
out.push('  revision=public.course_tracks.revision+1;');
out.push('');

out.push('-- The chapters.');
out.push('insert into public.course_chapters (id,track,title,goal,outcome,material,exam,published)');
out.push('values');
out.push(chapters.map(c =>
  '(' + [
    literal(c.id), literal(c.track), literal(c.title), literal(c.goal), literal(c.outcome),
    json(c.material), literal(c.exam), 'true'
  ].join(',') + ')'
).join(',\n'));
out.push('on conflict (id) do update set');
out.push('  track=excluded.track, title=excluded.title, goal=excluded.goal, outcome=excluded.outcome,');
out.push('  material=excluded.material, exam=excluded.exam, published=excluded.published,');
out.push('  revision=public.course_chapters.revision+1;');
out.push('');

out.push('-- The exercises.');
out.push('insert into public.course_exercises (id,exercise_id,track,chapter,title,brief,language,xp,starter,must_contain,must_match,origin,published)');
out.push('values');
out.push(exercises.map(e =>
  '(' + [
    literal(e.id), literal(e.exercise_id), literal(e.track), literal(e.chapter), literal(e.title),
    literal(e.brief), literal(e.language), String(e.xp || 0), json(e.starter),
    json(e.must_contain), json(e.must_match), literal(e.origin), 'true'
  ].join(',') + ')'
).join(',\n'));
out.push('on conflict (id) do update set');
out.push('  exercise_id=excluded.exercise_id, track=excluded.track, chapter=excluded.chapter,');
out.push('  title=excluded.title, brief=excluded.brief, language=excluded.language, xp=excluded.xp,');
out.push('  starter=excluded.starter, must_contain=excluded.must_contain, must_match=excluded.must_match,');
out.push('  origin=excluded.origin, published=excluded.published,');
out.push('  revision=public.course_exercises.revision+1;');
out.push('');

out.push('-- The quiz questions. The id is made from the track and the position.');
out.push('insert into public.course_questions (track,position,prompt,options,answer,explanation,published)');
out.push('values');
out.push(questions.map(q =>
  '(' + [
    literal(q.track), String(q.position), literal(q.prompt), json(q.options),
    String(q.answer), literal(q.explanation), 'true'
  ].join(',') + ')'
).join(',\n'));
out.push('on conflict (track,position) do update set');
out.push('  prompt=excluded.prompt, options=excluded.options, answer=excluded.answer,');
out.push('  explanation=excluded.explanation, published=excluded.published,');
out.push('  revision=public.course_questions.revision+1;');
out.push('');

out.push('-- The exam cases.');
out.push('insert into public.course_cases (track,position,title,brief,tasks,published)');
out.push('values');
out.push(cases.map(c =>
  '(' + [
    literal(c.track), String(c.position), literal(c.title), literal(c.brief), json(c.tasks), 'true'
  ].join(',') + ')'
).join(',\n'));
out.push('on conflict (track,position) do update set');
out.push('  title=excluded.title, brief=excluded.brief, tasks=excluded.tasks,');
out.push('  published=excluded.published, revision=public.course_cases.revision+1;');
out.push('');

out.push('commit;');

console.log(out.join('\n'));
