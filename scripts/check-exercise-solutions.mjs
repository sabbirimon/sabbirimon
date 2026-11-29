/**
 * Check that every exercise's own answer passes its own checker.
 *
 * An exercise carries a `solution`, which is the reference answer. If
 * the reference answer does not pass the rules, the rules are wrong:
 * the learner would be told they are missing something they already
 * wrote. This runs the checker against the solution for every exercise
 * in the given track data files, or against all of them.
 *
 * Run: node scripts/check-exercise-solutions.mjs [file ...]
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
  const named = process.argv.slice(2);
  if (named.length) return named.map(name => path.join(dataDir, name));
  return fs.readdirSync(dataDir)
    .filter(name => name.startsWith('lab-track-') && name.endsWith('.json'))
    .map(name => path.join(dataDir, name));
}

let checked = 0;
let failed = 0;
const problems = [];

for (const file of files()) {
  if (!fs.existsSync(file)) {
    console.error(`no such file: ${file}`);
    failed += 1;
    continue;
  }
  const payload = JSON.parse(fs.readFileSync(file, 'utf8'));
  const label = path.basename(file);

  for (const entry of payload.exercises || []) {
    const exercise = toExercise(entry);
    if (!exercise) {
      problems.push(`${label} :: ${entry.id} could not be read`);
      failed += 1;
      continue;
    }
    const solution = typeof entry.solution === 'string' ? entry.solution : '';
    if (!solution.trim()) continue;

    checked += 1;
    const result = exercise.check({ html: '', css: '', js: solution });
    if (!result || !result.ok) {
      failed += 1;
      problems.push(`${label} :: ${entry.id}\n     ${result?.message || 'the checker said nothing'}`);
    }
  }
}

for (const problem of problems) console.log(`bad  ${problem}`);
console.log(`\n${checked - failed} of ${checked} reference answers pass their own checker`);
if (failed) process.exitCode = 1;
