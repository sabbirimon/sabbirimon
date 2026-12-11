/**
 * Check the hand-written answers against their own exercises.
 *
 * Every answer in the answer families is checked by the checker of the
 * exercise it belongs to. An answer that does not hold up is reported
 * with the reason, so it can be fixed rather than shipped.
 *
 * Run: node scripts/check-hand-written.mjs [--verbose]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { toExercise } from '../docs/lab-curriculum.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(here, '..', 'docs', 'data');
const verbose = process.argv.includes('--verbose');

/**
 * Every hand-written answer, whatever file it came from.
 *
 * The family list lives in `exercise-answers-all.mjs`, so that there is
 * one place that knows which families exist and in what order of
 * preference. A family that has not been written yet has no file, so the
 * file is read when it is there and skipped when it is not. That way the
 * check runs at every stage of the work.
 */
const { ALL_ANSWERS } = await import('./exercise-answers-all.mjs');

/**
 * Every exercise of every track, by id.
 */
function allExercises() {
  const out = new Map();
  for (const name of fs.readdirSync(dataDir).filter(n => n.startsWith('lab-track-') && n.endsWith('.json'))) {
    const payload = JSON.parse(fs.readFileSync(path.join(dataDir, name), 'utf8'));
    for (const entry of payload.exercises || []) {
      out.set(entry.id, { entry, track: name });
    }
  }
  return out;
}

const exercises = allExercises();
let ok = 0;
const failed = [];
const unknown = [];

for (const [id, answer] of Object.entries(ALL_ANSWERS)) {
  if (!answer || !answer.trim()) {
    failed.push({ id, why: 'the answer is empty' });
    continue;
  }
  const found = exercises.get(id);
  if (!found) {
    unknown.push(id);
    continue;
  }
  const exercise = toExercise(found.entry);
  if (!exercise) {
    failed.push({ id, why: 'the exercise could not be read' });
    continue;
  }
  // The exercise knows which editor buffer its answer belongs in. A
  // bash exercise has no editor of its own, so its answer goes in the
  // JavaScript buffer and the checker still reads it with the bash
  // rules.
  const buffer = exercise.buffer || 'js';
  const result = exercise.check({ [buffer]: answer });
  if (result.ok) ok += 1;
  else failed.push({ id, why: result.message });
}

console.log(Object.keys(ALL_ANSWERS).length + ' hand-written answers');
console.log(ok + ' pass their own checker');
console.log(failed.length + ' fail');
for (const row of failed) {
  console.log('  ' + row.id + ': ' + row.why);
  if (verbose) console.log('    ---');
}
if (unknown.length) {
  console.log('');
  console.log(unknown.length + ' answers name an exercise that is not in the tracks:');
  for (const id of unknown) console.log('  ' + id);
}
