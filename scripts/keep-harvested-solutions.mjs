/**
 * Keep the reference answers of the harvested exercises.
 *
 * The harvest is re-run to repair the rules it produced, and a re-run
 * drops every harvested exercise before writing it again. The answers
 * that were worked out for those exercises have to survive that, so
 * they are put aside before the harvest and put back after it.
 *
 * Run: node scripts/keep-harvested-solutions.mjs save|restore
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(here, '..', 'docs', 'data');
const store = path.join(here, '.harvested-solutions.json');
const mode = process.argv[2] || 'save';

const HARVESTED = 'imon-labs#';

function eachExercise(fn) {
  for (const name of fs.readdirSync(dataDir).filter(n => n.startsWith('lab-track-') && n.endsWith('.json'))) {
    const file = path.join(dataDir, name);
    const payload = JSON.parse(fs.readFileSync(file, 'utf8'));
    let changed = false;
    for (const entry of payload.exercises || []) {
      if (!String(entry.source || '').startsWith(HARVESTED)) continue;
      if (fn(entry, payload, file)) changed = true;
    }
    if (changed) fs.writeFileSync(file, JSON.stringify(payload, null, 2) + '\n');
  }
}

if (mode === 'save') {
  const kept = {};
  eachExercise((entry) => {
    if (!entry.solution && !(entry.commands || []).length) return false;
    kept[entry.id] = entry.solution || '';
    return false;
  });
  fs.writeFileSync(store, JSON.stringify(kept, null, 2));
  console.log('kept ' + Object.keys(kept).length + ' reference answers');
} else if (mode === 'restore') {
  const kept = JSON.parse(fs.readFileSync(store, 'utf8'));
  let restored = 0;
  eachExercise((entry) => {
    if (!Object.prototype.hasOwnProperty.call(kept, entry.id)) return false;
    if (entry.solution === kept[entry.id]) return false;
    entry.solution = kept[entry.id];
    restored += 1;
    return true;
  });
  console.log('restored ' + restored + ' reference answers');
} else {
  console.log('usage: node scripts/keep-harvested-solutions.mjs save|restore');
}
