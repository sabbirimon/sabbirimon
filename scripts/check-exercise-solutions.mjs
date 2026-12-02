/**
 * Check that every exercise's own answer passes its own checker.
 *
 * An exercise carries a `solution`, which is the reference answer. If
 * the reference answer does not pass the rules, the rules are wrong:
 * the learner would be told they are missing something they already
 * wrote. This runs the checker against the solution for every exercise
 * in the given track data files, or against all of them.
 *
 * Run: node scripts/check-exercise-solutions.mjs [--report-missing] [file ...]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { toExercise } from '../docs/lab-curriculum.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const docs = path.join(here, '..', 'docs');
const dataDir = path.join(docs, 'data');

/**
 * Every track data file, or the ones named on the command line.
 */
function files() {
  const named = process.argv.slice(2).filter(arg => arg !== '--report-missing');
  if (named.length) return named.map(name => path.join(dataDir, name));
  return fs.readdirSync(dataDir)
    .filter(name => name.startsWith('lab-track-') && name.endsWith('.json'))
    .map(name => path.join(dataDir, name));
}

let exercisesChecked = 0;
let answersChecked = 0;
let answersPassed = 0;
const problems = [];
const missingByFile = new Map();

for (const file of files()) {
  if (!fs.existsSync(file)) {
    problems.push(`no such file: ${file}`);
    continue;
  }
  const payload = JSON.parse(fs.readFileSync(file, 'utf8'));
  const label = path.basename(file);

  for (const entry of payload.exercises || []) {
    const exercise = toExercise(entry);
    if (!exercise) {
      problems.push(`${label} :: ${entry.id} could not be read`);
      continue;
    }
    const name = label + ' :: ' + entry.id;
    exercisesChecked += 1;
    for (const field of ['mustMatch', 'mustNotMatch']) {
      for (const pattern of entry[field] || []) {
        try {
          new RegExp(pattern, 'i');
        } catch {
          problems.push(name + ' has an invalid ' + field + ' pattern: ' + pattern);
        }
      }
    }
    if (exercise.check({ html: '', css: '', js: '' }).ok) problems.push(name + ' accepts an empty answer');
    if (exercise.check(exercise.starter).ok) problems.push(name + ' accepts its starter');

    const solution = entry.solution || entry.commands?.join('\n');
    if (!solution?.trim()) {
      missingByFile.set(label, (missingByFile.get(label) || 0) + 1);
      continue;
    }
    const buffer = entry.buffer || (['html', 'css'].includes(exercise.language) ? exercise.language : 'js');
    answersChecked += 1;
    const result = exercise.check({ [buffer]: solution });
    if (result.ok) answersPassed += 1;
    else problems.push(name + ' rejects its reference answer: ' + result.message);
  }
}

for (const problem of problems) console.error(problem);
console.log('Checked ' + exercisesChecked + ' exercises for invalid rules and passing starters');
console.log(answersPassed + ' of ' + answersChecked + ' reference answers passed');
const missing = [...missingByFile.values()].reduce((count, total) => count + total, 0);
console.log(missing + ' exercises still lack a reference answer');
if (process.argv.includes('--report-missing')) {
  for (const [file,count] of [...missingByFile].sort((a,b) => b[1] - a[1])) console.log(count + '\t' + file);
}
if (problems.length) process.exitCode = 1;
