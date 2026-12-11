/**
 * Try a candidate answer against the checker of one exercise.
 *
 * Run: node scripts/try-answer.mjs <id> <<'EOF'
 * ...the answer...
 * EOF
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { toExercise } from '../docs/lab-curriculum.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(here, '..', 'docs', 'data');

const id = process.argv[2];
const answer = fs.readFileSync(0, 'utf8');

for (const name of fs.readdirSync(dataDir).filter(n => n.startsWith('lab-track-') && n.endsWith('.json'))) {
  const payload = JSON.parse(fs.readFileSync(path.join(dataDir, name), 'utf8'));
  for (const entry of payload.exercises || []) {
    if (entry.id !== id) continue;
    const exercise = toExercise(entry);
    const buffer = entry.buffer
      || (exercise.language === 'css' ? 'css' : exercise.language === 'html' ? 'html' : 'js');
    const result = exercise.check({ [buffer]: answer });
    console.log(result.ok ? 'PASS' : 'FAIL: ' + result.message);
    process.exit(0);
  }
}
console.log('no exercise with the id ' + id);
process.exit(1);
