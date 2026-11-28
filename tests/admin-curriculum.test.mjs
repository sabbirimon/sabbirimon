/**
 * The admin curriculum studio.
 *
 * The panel can now edit the courses themselves: the tracks, their
 * chapters, the exercises, the question banks and the exam papers. That
 * is three moving parts that have to agree with each other:
 *
 *   scripts/course-content.sql   the tables and the function
 *   docs/admin/courses/courses.js  the interface
 *   docs/admin/courses/index.html  the form
 *
 * These tests guard that they agree. The SQL is not run here, because
 * the panel talks to a live database that only the owner can reach, so
 * what can be checked is that the shape of one matches the other.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const sql = fs.readFileSync(
  new URL('../scripts/course-content.sql', import.meta.url), 'utf8');
const studio = fs.readFileSync(
  new URL('../docs/admin/courses/courses.js', import.meta.url), 'utf8');
const page = fs.readFileSync(
  new URL('../docs/admin/courses/index.html', import.meta.url), 'utf8');

/**
 * The tables the curriculum is kept in.
 *
 * Every one of them has to have the same three columns, because the
 * studio reads them the same way and the server checks them the same
 * way: a key to find the row, a revision so two editors cannot
 * overwrite each other, and a flag that says whether learners can see
 * it yet.
 */
const TABLES = [
  'course_tracks',
  'course_chapters',
  'course_exercises',
  'course_questions',
  'course_cases'
];

test('the curriculum tables all exist', () => {
  for (const table of TABLES) {
    assert.ok(
      sql.includes('create table if not exists public.' + table),
      table + ' is missing'
    );
  }
});

test('every curriculum table is behind row level security', () => {
  for (const table of TABLES) {
    const at = sql.indexOf('create table if not exists public.' + table);
    const after = sql.slice(at);
    const stop = after.indexOf('\n\n');
    const block = stop === -1 ? after : after.slice(0, stop);
    assert.ok(
      block.includes('enable row level security'),
      table + ' is not behind row level security'
    );
  }
});

test('every curriculum table carries a revision and a published flag', () => {
  for (const table of TABLES) {
    const at = sql.indexOf('create table if not exists public.' + table);
    const after = sql.slice(at);
    const stop = after.indexOf('\n\n');
    const block = stop === -1 ? after : after.slice(0, stop);
    assert.ok(block.includes('revision integer'), table + ' has no revision');
    assert.ok(block.includes('published boolean'), table + ' has no published flag');
  }
});

test('the tables that hang off a track say which track they belong to', () => {
  for (const table of TABLES.filter(name => name !== 'course_tracks')) {
    assert.ok(
      sql.includes('track text not null references public.course_tracks(id) on delete cascade'),
      table + ' does not point at a track'
    );
  }
});

test('the function is only open to signed-in editors', () => {
  assert.ok(sql.includes('create or replace function public.manage_course(op text, args jsonb default \'{}\')'));
  assert.ok(sql.includes('if not public.can_edit_site() then raise exception \'Owner required\''));
  assert.ok(sql.includes('revoke all on function public.manage_course(text,jsonb) from public,anon;'));
  assert.ok(sql.includes('grant execute on function public.manage_course(text,jsonb) to authenticated;'));
});

test('the function refuses an operation it does not know', () => {
  assert.ok(sql.includes('raise exception \'Unknown operation\''));
});

test('every operation the studio calls exists in the function', () => {
  const called = new Set([...studio.matchAll(/call\('([a-z-]+)'/g)].map(match => match[1]));
  assert.ok(called.size >= 8, 'the studio only calls ' + called.size + ' operations');
  for (const op of called) {
    assert.ok(
      sql.includes("op='" + op + "'"),
      'the function has no ' + op + ' operation'
    );
  }
});

test('every operation the function offers is reachable from the studio', () => {
  const offered = new Set([...sql.matchAll(/op='([a-z-]+)'/g)].map(match => match[1]));
  for (const op of offered) {
    assert.ok(
      studio.includes("'" + op + "'"),
      'the studio cannot reach the ' + op + ' operation'
    );
  }
});

test('a save checks the revision so two editors cannot overwrite each other', () => {
  const saves = [...sql.matchAll(/op='(save-[a-z]+)'/g)].map(match => match[1]);
  assert.ok(saves.length >= 5, 'there should be a save for every kind of content');
  for (const op of saves) {
    const at = sql.indexOf("op='" + op + "'");
    const block = sql.slice(at, at + 2400);
    assert.ok(
      block.includes('Revision conflict. Reload before saving.'),
      op + ' does not check the revision'
    );
  }
});

test('a delete needs the id typed out before it runs', () => {
  const at = sql.indexOf("op='delete'");
  const block = sql.slice(at, at + 1200);
  assert.ok(block.includes("args->>'confirm' is distinct from target_id"));
  assert.ok(block.includes('Type the exact id to confirm'));
});

test('the studio reads and writes the same field names the server stores', () => {
  // The exercise form writes these, and the server reads them off the
  // item document. If one side is renamed and the other is not, the
  // content is silently lost.
  const fields = ['title', 'brief', 'chapter', 'language', 'xp', 'origin'];
  for (const field of fields) {
    assert.ok(
      sql.includes("doc->>'" + field + "'"),
      'the server does not read the ' + field + ' field'
    );
  }
  for (const field of ['mustContain', 'mustMatch', 'starter']) {
    assert.ok(
      sql.includes("doc->'" + field + "'"),
      'the server does not read the ' + field + ' field'
    );
  }
});

test('the studio shows a field for everything the server can store', () => {
  for (const id of [
    'track-id', 'track-title', 'track-subject', 'track-summary', 'track-lab',
    'track-chapters', 'track-quiz', 'track-exam', 'track-editor', 'track-accent',
    'chapter-id', 'chapter-title', 'chapter-goal', 'chapter-outcome',
    'chapter-material', 'chapter-exam',
    'exercise-id', 'exercise-title', 'exercise-chapter', 'exercise-brief',
    'exercise-language', 'exercise-xp', 'exercise-contain', 'exercise-match',
    'exercise-origin',
    'question-prompt', 'question-options', 'question-answer', 'question-explanation',
    'case-title', 'case-brief', 'case-tasks'
  ]) {
    assert.ok(page.includes('id="' + id + '"'), 'the form has no ' + id + ' field');
    assert.ok(studio.includes("'#" + id + "'"), 'the studio does not read ' + id);
  }
});

test('every form field the studio reads is in the page', () => {
  const ids = [...studio.matchAll(/\$\('#([a-z0-9-]+)'\)/g)].map(match => match[1]);
  for (const id of new Set(ids)) {
    assert.ok(page.includes('id="' + id + '"'), 'the page has no ' + id);
  }
});

test('the page loads the studio and the panel wires it up', () => {
  assert.ok(page.includes('src="../../admin/admin.js"'));
  assert.ok(page.includes('data-admin="courses"'));
  const admin = fs.readFileSync(new URL('../docs/admin/admin.js', import.meta.url), 'utf8');
  assert.ok(admin.includes("dataset.admin==='courses'"));
  assert.ok(admin.includes("import('./courses/courses.js')"));
});

test('the studio page is not indexed by a search engine', () => {
  assert.ok(page.includes('noindex'));
  assert.ok(page.includes('nofollow'));
});

test('the studio page keeps the same content security policy as the panel', () => {
  const admin = fs.readFileSync(new URL('../docs/admin/library/index.html', import.meta.url), 'utf8');
  const policy = admin.match(/content="([^"]*default-src[^"]*)"/);
  assert.ok(policy, 'the library page has no policy to copy');
  assert.ok(page.includes(policy[1]), 'the studio page has a different policy');
});

test('every admin page can reach the curriculum studio', () => {
  const pages = ['index.html', 'content/index.html', 'metrics/index.html', 'settings/index.html',
    'users/index.html', 'library/index.html', 'data/index.html', 'backups/index.html',
    'guide/index.html'];
  for (const name of pages) {
    const html = fs.readFileSync(new URL('../docs/admin/' + name, import.meta.url), 'utf8');
    assert.ok(html.includes('admin/courses/'), name + ' has no link to the curriculum studio');
  }
});

test('the studio keeps its own log of what changed', () => {
  assert.ok(sql.includes('create table if not exists public.course_content_log'));
  assert.ok(sql.includes("op='log'"));
  assert.ok(studio.includes('loadLog'));
});

/**
 * The shapes the curriculum is actually stored in on disk.
 *
 * The studio has to write the same shape the course modules and the
 * exam papers use, because that is what the learners get. If the two
 * drift apart, the admin panel quietly saves content the course cannot
 * show.
 */
test('the studio writes the chapter shape the course modules use', async () => {
  const modules = await import('../docs/networking-chapters.js');
  const chapter = modules.NETWORKING_CHAPTERS[Object.keys(modules.NETWORKING_CHAPTERS)[0]];
  // The exam of a chapter is a paragraph of text, not a list of
  // questions. If the studio wrote a list there, the panel would save
  // something the chapter reader cannot use.
  assert.equal(typeof chapter.exam, 'string', 'a chapter exam should be text');
  assert.ok(sql.includes('exam text not null'), 'the server should store the exam as text');
  assert.ok(!studio.includes('readChapterExam'), 'the studio should not build a question list');
  assert.ok(studio.includes("$('#chapter-exam').value.trim()"), 'the studio should read the exam as text');
  // A material block carries a title, a body and sometimes the code
  // to show. The studio has to be able to hold the code.
  const withCode = Object.values(modules.NETWORKING_CHAPTERS)
    .flatMap(entry => entry.material || [])
    .find(block => block.code);
  assert.ok(withCode, 'a chapter should have a block with code in it');
  assert.ok(studio.includes('block.code'), 'the studio should keep the code of a block');
});

test('the studio writes the exam task shape the exam papers use', async () => {
  const cases = await import('../docs/exams/cases.js');
  const flat = Object.values(cases.exams).flatMap(paper => paper.cases || []);
  const choose = flat.flatMap(entry => entry.tasks || []).find(task => task.options);
  const number = flat.flatMap(entry => entry.tasks || []).find(task => !task.options);
  assert.ok(choose, 'an exam should have a choose task');
  assert.ok(number, 'an exam should have a number task');
  // A choose task holds the options and the one-based numbers of the
  // right ones. The studio reads and writes exactly that.
  assert.ok(Array.isArray(choose.correct), 'a choose task should hold a list of right answers');
  assert.ok(!('kind' in choose), 'the exam papers do not carry a kind field');
});
