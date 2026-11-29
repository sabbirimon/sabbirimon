/**
 * Write the deeper SQL Lab chapter module.
 *
 * The chapter material lives in `chapters-sql-deep.mjs` and the shared
 * writer turns it into `docs/sql-chapters.js`. Before anything is
 * written, the chapters are checked against the exercises in the track
 * data: every exercise chapter needs material, and every chapter needs
 * an exercise.
 *
 * Run: node scripts/build-sql-deep.mjs
 */

import { writeChapterModule } from './chapter-bank-lib.mjs';
import { sqlDeep } from './chapters-sql-deep.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const docs = path.join(here, '..', 'docs');

/**
 * The chapter names the exercises of the track use.
 */
function chapterNames() {
  const payload = JSON.parse(fs.readFileSync(path.join(docs, 'data', 'lab-track-sql.json'), 'utf8'));
  return [...new Set(payload.exercises.map(exercise => exercise.chapter))];
}

/**
 * Check that a chapter entry has everything the study panel reads.
 */
function checkEntry(name, entry) {
  const problems = [];
  if (!entry || typeof entry !== 'object') return [`${name} is not an object`];
  if (typeof entry.goal !== 'string' || !entry.goal.trim()) problems.push(`${name} has no goal`);
  if (!Array.isArray(entry.material) || !entry.material.length) {
    problems.push(`${name} has no material`);
  } else {
    entry.material.forEach((block, index) => {
      if (!block || typeof block !== 'object') {
        problems.push(`${name} material ${index} is not an object`);
        return;
      }
      for (const key of ['title', 'body', 'code']) {
        if (typeof block[key] !== 'string' || !block[key].trim()) {
          problems.push(`${name} material ${index} has no ${key}`);
        }
      }
    });
  }
  if (typeof entry.exam !== 'string' || !entry.exam.trim()) problems.push(`${name} has no exam`);
  if (typeof entry.outcome !== 'string' || !entry.outcome.trim()) problems.push(`${name} has no outcome`);
  return problems;
}

const wanted = chapterNames();
const have = Object.keys(sqlDeep.chapters);

const missing = wanted.filter(name => !have.includes(name));
const extra = have.filter(name => !wanted.includes(name));
const problems = have.flatMap(name => checkEntry(name, sqlDeep.chapters[name]));

if (missing.length) {
  console.error(`these exercise chapters have no material: ${missing.join(', ')}`);
}
if (extra.length) {
  console.error(`these chapters have no exercise: ${extra.join(', ')}`);
}
if (problems.length) {
  console.error(problems.join('; '));
}
if (missing.length || extra.length || problems.length) {
  console.error('\nNothing was written.');
  process.exit(1);
}

const result = writeChapterModule({
  file: sqlDeep.file,
  title: sqlDeep.prefix === 'SQL' ? 'SQL Lab' : sqlDeep.prefix,
  summary: sqlDeep.header.join('\n * '),
  course: sqlDeep.course,
  chapters: sqlDeep.chapters
});

const blocks = have.reduce((total, name) => total + sqlDeep.chapters[name].material.length, 0);
console.log(
  `sql -> docs/${result.file}  ${result.chapters} chapters, ${blocks} material blocks, ` +
  `${wanted.length} exercise chapters, all covered`
);
