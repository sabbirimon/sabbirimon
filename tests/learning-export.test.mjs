import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const docs = new URL('../docs/', import.meta.url).pathname;

const store = await import(new URL('../docs/progress-store.js', import.meta.url));
const { buildResults, resultsCsv, buildConfig, exportName } = await import(new URL('../docs/learning-export.js', import.meta.url));
const { TRACKS } = await import(new URL('../docs/lab-tracks.js', import.meta.url));

/* ── Where a course's progress lives ───────────────────────────────────── */

test('the four original workbenches keep the keys they have always used', () => {
  assert.equal(store.progressKey('code'), 'imon-lab-progress-v1');
  assert.equal(store.progressKey('ai'), 'imon-ai-lab-v1');
  assert.equal(store.progressKey('circuits'), 'imon-circuits-v1');
  assert.equal(store.progressKey('systems'), 'imon-systems-v1');
});

test('every other track keeps its progress under the shared track key', () => {
  for (const track of TRACKS) {
    if (['code', 'ai', 'circuits', 'systems'].includes(track.id)) continue;
    assert.equal(store.progressKey(track.id), 'imon-track-progress-v1-' + track.id, track.id);
  }
});

test('every course in the registry can be given a progress key', () => {
  for (const track of TRACKS) {
    assert.ok(store.progressKey(track.id).length > 0, track.id);
    assert.ok(store.quizKey(track.id).length > 0, track.id);
    assert.ok(store.examKey(track.id).length > 0, track.id);
  }
});

test('the quiz and exam keys follow the registry rather than the course id', () => {
  // The C course is registered as `systems-c` but its bank is called `c`.
  assert.equal(store.quizKey('systems-c'), 'imon-course-quiz-c');
  assert.equal(store.examKey('systems-c'), 'imon-practice-exam-v1-c');
  assert.equal(store.quizKey('code'), 'imon-course-quiz-code');
});

test('the progress keys cover every registered track exactly once', () => {
  const keys = store.progressKeys();
  assert.equal(new Set(keys).size, keys.length);
  assert.equal(keys.length, TRACKS.length);
});

/* ── The two shapes of solved ──────────────────────────────────────────── */

test('solved ids are read from the array the old workbenches write', () => {
  assert.deepEqual([...store.solvedIds({ solved: ['a', 'b'] })].sort(), ['a', 'b']);
});

test('solved ids are read from the object the track workbench writes', () => {
  assert.deepEqual([...store.solvedIds({ solved: { a: 1, b: 2 } })].sort(), ['a', 'b']);
});

test('solved ids survive a progress blob that is empty or broken', () => {
  assert.equal(store.solvedIds(undefined).size, 0);
  assert.equal(store.solvedIds(null).size, 0);
  assert.equal(store.solvedIds({}).size, 0);
  assert.equal(store.solvedIds({ solved: 'nope' }).size, 0);
});

test('a course reads the progress of its own key and no other', () => {
  const blob = {
    'imon-track-progress-v1-devops': { solved: { 'devops-001': 5 }, xp: 40 },
    'imon-track-progress-v1-linux': { solved: { 'linux-001': 5 }, xp: 20 }
  };
  const devops = store.courseProgress(blob, 'devops');
  assert.equal(devops.key, 'imon-track-progress-v1-devops');
  assert.equal(devops.solved.size, 1);
  assert.equal(devops.xp, 40);
  assert.equal(store.courseProgress(blob, 'linux').xp, 20);
  assert.equal(store.courseProgress(blob, 'sql').solved.size, 0);
});

/* ── Building the results ──────────────────────────────────────────────── */

const COURSES = [
  {
    id: 'devops',
    title: 'DevOps Lab',
    exercises: [
      { id: 'd1', title: 'One', chapter: 'Containers' },
      { id: 'd2', title: 'Two', chapter: 'Containers' },
      { id: 'd3', title: 'Three', chapter: 'CI' }
    ]
  },
  {
    id: 'code',
    title: 'Code Lab',
    exercises: [
      { id: 'c1', title: 'Alpha', chapter: 'HTML' },
      { id: 'c2', title: 'Beta', chapter: 'CSS' }
    ]
  }
];

test('the results count what the learner has solved in each course', () => {
  const blob = {
    'imon-track-progress-v1-devops': { solved: { d1: 1 }, xp: 25 },
    'imon-lab-progress-v1': { solved: ['c1'], xp: 30 }
  };
  const results = buildResults(COURSES, blob);
  assert.equal(results.format, 'imon-results-v1');
  assert.equal(results.totals.courses, 2);
  assert.equal(results.totals.exercises, 5);
  assert.equal(results.totals.completed, 2);
  assert.equal(results.totals.percent, 40);
  assert.equal(results.totals.xp, 55);

  const devops = results.courses.find(course => course.course === 'devops');
  assert.equal(devops.completed, 1);
  assert.equal(devops.exercises, 3);
  assert.equal(devops.percent, 33);
  assert.equal(devops.xp, 25);

  const code = results.courses.find(course => course.course === 'code');
  assert.equal(code.completed, 1);
  assert.equal(code.percent, 50);
});

test('the results name the quiz and exam bests, and leave them empty when never taken', () => {
  const blob = {
    'imon-track-progress-v1-devops': { solved: {}, xp: 0 },
    'imon-course-quiz-devops': 4,
    'imon-practice-exam-v1-devops': 82
  };
  const results = buildResults(COURSES, blob);
  const devops = results.courses.find(course => course.course === 'devops');
  assert.equal(devops.quizBest, 4);
  assert.equal(devops.examBest, 82);
  const code = results.courses.find(course => course.course === 'code');
  assert.equal(code.quizBest, null);
  assert.equal(code.examBest, null);
});

test('a chapter badge is only counted when every exercise in it is solved', () => {
  const blob = { 'imon-track-progress-v1-devops': { solved: { d1: 1 }, xp: 0 } };
  const results = buildResults(COURSES, blob);
  const devops = results.courses.find(course => course.course === 'devops');
  // Containers has two exercises and only one is done, so no badge.
  assert.equal(devops.level, 0);
  assert.deepEqual(devops.chapters.map(chapter => chapter.chapter), ['Containers']);
});

test('the results survive an empty progress blob', () => {
  const results = buildResults(COURSES, {});
  assert.equal(results.totals.completed, 0);
  assert.equal(results.totals.xp, 0);
  assert.equal(results.totals.percent, 0);
});

/* ── The spreadsheet ────────────────────────────────────────────────────── */

test('the spreadsheet has a heading row and one row per course', () => {
  const csv = resultsCsv(buildResults(COURSES, {}));
  const lines = csv.split('\n');
  assert.equal(lines.length, 3);
  assert.match(lines[0], /^Course,Title,Exercises,Completed/);
  assert.match(lines[1], /^devops,DevOps Lab,3,0,/);
  assert.match(lines[2], /^code,Code Lab,2,0,/);
});

test('a cell with a comma or a quote is escaped', () => {
  const csv = resultsCsv(buildResults([{
    id: 'x',
    title: 'A "quoted", title',
    exercises: [{ id: 'a', title: 'A', chapter: 'One, two' }]
  }], {}));
  assert.match(csv, /"A ""quoted"", title"/);
});

/* ── The work backup ───────────────────────────────────────────────────── */

test('the work backup holds the code the learner has written', () => {
  const track = TRACKS.find(entry => entry.id === 'devops');
  const exercises = [
    { id: 'd1', title: 'One', chapter: 'Containers' },
    { id: 'd2', title: 'Two', chapter: 'CI' }
  ];
  const blob = { 'imon-track-progress-v1-devops': { solved: { d1: 1 }, xp: 25 } };
  const drafts = new Map([['imon-draft-v1-devops-d1', 'FROM node:20']]);
  const storage = {
    getItem: key => (drafts.has(key) ? drafts.get(key) : null),
    setItem: () => {}
  };
  const config = buildConfig(track, exercises, blob, storage);
  assert.equal(config.format, 'imon-config-v1');
  assert.equal(config.track, 'devops');
  assert.equal(config.editor, track.editor);
  assert.equal(config.completed, 1);
  assert.equal(config.total, 2);
  assert.equal(config.work.length, 1);
  assert.equal(config.work[0].id, 'd1');
  assert.equal(config.work[0].code, 'FROM node:20');
  assert.equal(config.work[0].solved, true);
});

test('the work backup leaves out an exercise the learner never touched', () => {
  const track = TRACKS.find(entry => entry.id === 'devops');
  const exercises = [
    { id: 'd1', title: 'One', chapter: 'Containers' },
    { id: 'd2', title: 'Two', chapter: 'CI' }
  ];
  const config = buildConfig(track, exercises, {}, { getItem: () => null, setItem: () => {} });
  assert.deepEqual(config.work, []);
});

/* ── The file name ─────────────────────────────────────────────────────── */

test('a download is named after the day it was made', () => {
  assert.match(exportName('imon-results', 'json'), /^imon-results-\d{4}-\d{2}-\d{2}\.json$/);
  assert.match(exportName('imon-results', 'csv'), /^imon-results-\d{4}-\d{2}-\d{2}\.csv$/);
});

/* ── The pages that offer the export ───────────────────────────────────── */

test('the progress page offers both a JSON and a spreadsheet download', () => {
  const html = readFileSync(join(docs, 'progress.html'), 'utf8');
  assert.match(html, /data-export-json/);
  assert.match(html, /data-export-csv/);
});

test('the export module is loaded by the progress page', () => {
  const source = readFileSync(join(docs, 'learning-results.js'), 'utf8');
  assert.match(source, /from '\.\/learning-export\.js'/);
});

test('every track page offers an export of the learner\'s work', () => {
  for (const track of TRACKS) {
    const page = join(docs, track.lab);
    const html = readFileSync(page, 'utf8');
    if (!html.includes('track-lab.js')) continue;
    assert.match(html, /data-lab-export/, track.id);
  }
});
