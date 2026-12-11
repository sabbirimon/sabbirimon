/**
 * Derive a reference answer for an exercise from its own grading rules.
 *
 * An exercise carries `mustMatch` — the patterns the checker looks for —
 * and `says`, the human phrase for each of those patterns. Together they
 * usually spell out the answer: the pattern is the command, and the
 * phrase says what it is for.
 *
 * The derived answer is only a candidate. It is written to the data file
 * and then checked by `scripts/check-exercise-solutions.mjs`, which runs
 * the real checker against it. An exercise whose candidate fails is
 * reported and left without an answer, because a wrong reference answer
 * is worse than none: the learner is told they are missing something
 * they already wrote.
 *
 * Run: node scripts/derive-exercise-answers.mjs [--write] [file ...]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { toExercise } from '../docs/lab-curriculum.js';
import { scaffold } from './exercise-scaffolds.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(here, '..', 'docs', 'data');

const write = process.argv.includes('--write');
const named = process.argv.slice(2).filter(arg => !arg.startsWith('--'));

function files() {
  if (named.length) return named.map(name => path.join(dataDir, name));
  return fs.readdirSync(dataDir)
    .filter(name => name.startsWith('lab-track-') && name.endsWith('.json'))
    .map(name => path.join(dataDir, name));
}

/**
 * Turn one `mustMatch` pattern into the text that would satisfy it.
 *
 * The patterns are regular expressions, so the text that matches one is
 * not simply the pattern with its backslashes removed. What the pattern
 * describes is usually visible in the escaped source itself: a command
 * with `\\s+` between the words, `\\s*\\\\` for a line continuation, and
 * `\\.` for a literal dot.
 */
function literalFromPattern(pattern) {
  let out = '';
  let i = 0;
  while (i < pattern.length) {
    const ch = pattern[i];
    if (ch === '\\') {
      const next = pattern[i + 1];
      if (next === 's') { out += ' '; i += 2; continue; }
      if (next === 'S') { out += ' '; i += 2; continue; }
      if (next === 'd' || next === 'D' || next === 'w' || next === 'W') {
        // A digit class or a word class. A single digit fits most of
        // them, so that is what is written.
        out += '0';
        i += 2;
        continue;
      }
      if (next === 'b' || next === 'B' || next === 'n' || next === 'r' || next === 't' || next === 'f' || next === 'v' || next === '0') {
        i += 2;
        continue;
      }
      // An escaped literal character.
      out += next;
      i += 2;
      continue;
    }
    if (ch === '[') {
      // A character class. The first character is the one that is meant,
      // unless the class starts with a caret.
      const end = pattern.indexOf(']', i);
      if (end === -1) { out += ch; i += 1; continue; }
      let body = pattern.slice(i + 1, end);
      if (body.startsWith('^')) body = body.slice(1);
      out += body.length ? body[0] : '';
      i = end + 1;
      continue;
    }
    if (ch === '(' || ch === ')' || ch === '{' || ch === '}' ||
        ch === '|' || ch === '^' || ch === '$' || ch === '?') {
      // A group, an alternation or an anchor has no literal text.
      i += 1;
      continue;
    }
    if (ch === '*' || ch === '+') {
      i += 1;
      continue;
    }
    out += ch;
    i += 1;
  }
  return out;
}

/**
 * Does the text already contain the word?
 *
 * The checker looks for the word on its own, or on the last part of a
 * dotted name, so the search here is the same. A word the answer already
 * has does not need a scaffold line for it.
 */
function hasWord(text, word) {
  if (!text || !word) return false;
  const tail = String(word).includes('.') ? String(word).split('.').pop() : String(word);
  const escaped = String(tail).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp('(^|[^\\w$])' + escaped + '(?![\\w$])', 'i').test(text);
}

/**
 * The candidate answer for an exercise.
 *
 * Every `mustMatch` pattern gives a line. The lines are put in the order
 * the patterns are listed, because the checker looks for all of them and
 * the usual shape of an answer is the order of the steps.
 *
 * The patterns describe one step. The words in `mustContain` describe the
 * steps around it - the install before the tool runs, the metadata every
 * Kubernetes object needs. Those steps are added from the scaffold table.
 */
function candidate(entry) {
  const patterns = Array.isArray(entry.mustMatch) ? entry.mustMatch : [];
  if (!patterns.length) return '';
  const lines = [];
  for (const pattern of patterns) {
    const literal = literalFromPattern(pattern).trim();
    if (!literal) continue;
    if (!lines.includes(literal)) lines.push(literal);
  }
  let text = lines.join('\n');

  const words = Array.isArray(entry.mustContain) ? entry.mustContain : [];
  const missing = words.filter(word => !hasWord(text, word));
  if (missing.length) {
    for (const line of scaffold(entry, missing)) {
      if (!lines.includes(line)) lines.push(line);
    }
    text = lines.join('\n');
  }
  return text;
}

let total = 0;
let derived = 0;
let verified = 0;
const failed = [];
const byTrack = new Map();

for (const file of files()) {
  if (!fs.existsSync(file)) continue;
  const label = path.basename(file);
  const payload = JSON.parse(fs.readFileSync(file, 'utf8'));
  const exercises = payload.exercises || [];
  let changed = 0;
  const track = { missing: 0, verified: 0, failed: 0 };

  for (const entry of exercises) {
    if (entry.solution || (entry.commands || []).length) continue;
    total += 1;
    track.missing += 1;

    const text = candidate(entry);
    if (!text) { failed.push({ label, id: entry.id, why: 'no pattern produced text' }); track.failed += 1; continue; }
    derived += 1;

    const exercise = toExercise(entry);
    if (!exercise) { failed.push({ label, id: entry.id, why: 'the exercise could not be read' }); track.failed += 1; continue; }
    const buffer = entry.buffer || (['html', 'css'].includes(exercise.language) ? exercise.language : 'js');
    const result = exercise.check({ [buffer]: text });
    if (!result.ok) {
      failed.push({ label, id: entry.id, why: result.message });
      track.failed += 1;
      continue;
    }
    verified += 1;
    track.verified += 1;
    if (write) {
      entry.solution = text;
      changed += 1;
    }
  }

  byTrack.set(label, track);

  if (write && changed) {
    fs.writeFileSync(file, JSON.stringify(payload, null, 2) + '\n');
    console.log(label + ': wrote ' + changed + ' reference answers');
  }
}

console.log(total + ' exercises without a reference answer');
console.log(derived + ' had a pattern that produced text');
console.log(verified + ' passed their own checker');
console.log(failed.length + ' could not be derived');
console.log('');
console.log('track                              missing  derived  left');
for (const [label, track] of [...byTrack].sort((a, b) => b[1].missing - a[1].missing)) {
  console.log(
    label.padEnd(34) +
    String(track.missing).padStart(7) +
    String(track.verified).padStart(9) +
    String(track.failed).padStart(6)
  );
}
if (failed.length && process.argv.includes('--why')) {
  console.log('');
  for (const item of failed) {
    console.log('  ' + item.label + ' :: ' + item.id + ' - ' + item.why);
  }
}
