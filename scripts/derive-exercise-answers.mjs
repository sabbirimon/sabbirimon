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
import { structuralAnswers } from './exercise-shapes.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(here, '..', 'docs', 'data');

const write = process.argv.includes('--write');
const showIndex = process.argv.indexOf('--show');
const show = showIndex === -1 ? '' : String(process.argv[showIndex + 1] || '');
// The word after `--show` names an exercise, not a file.
const named = process.argv.slice(2).filter(arg => !arg.startsWith('--') && arg !== show);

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
 *
 * A pattern that ends in a continuation is one line of a longer command.
 * The continuation is kept, because the next pattern continues the same
 * command and the checker looks for the joined text.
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
      if (next === '\\') {
        // A line continuation. The command carries on at the next line,
        // so the text is a backslash and then a real newline.
        out += '\\\n';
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
 * Fill a placeholder with the word the rule named.
 *
 * A pattern sometimes writes the shape of the answer with a placeholder
 * in it - `kubectl create configmap <config-name>` - and the rule's
 * `mustContain` list names the real value. The placeholder is filled
 * with the word that names it: `config-name` fills `<config-name>`.
 *
 * A placeholder whose name no word matches is left alone. A command
 * with a placeholder in it still reads as the shape the rule described,
 * and inventing a value for it would be a guess.
 */
function fillPlaceholders(literal, entry) {
  const words = Array.isArray(entry.mustContain) ? entry.mustContain : [];
  return literal.replace(/<([a-zA-Z][\w-]*)>/g, (match, name) => {
    const wanted = name.toLowerCase();
    for (const word of words) {
      const value = String(word);
      if (!value || /[<>()]/.test(value)) continue;
      if (value.toLowerCase() === wanted) return value;
    }
    return match;
  });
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
 * The candidate answers for an exercise, best first.
 *
 * Every `mustMatch` pattern gives a line. The lines are put in the order
 * the patterns are listed, because the checker looks for all of them and
 * the usual shape of an answer is the order of the steps.
 *
 * The patterns describe one step. The words in `mustContain` describe the
 * steps around it - the install before the tool runs, the metadata every
 * Kubernetes object needs. Those steps are added from the scaffold table.
 *
 * Some exercises are shaped rather than stepped: the rule is a Python
 * signature, or a manifest head, and the words around it are as much a
 * part of the answer as the shape is. The shape table builds those. Both
 * answers are offered and the exercise's own checker picks the one that
 * holds up.
 */
function candidates(entry) {
  const out = [];
  const patterns = Array.isArray(entry.mustMatch) ? entry.mustMatch : [];
  if (!patterns.length) return out;

  const lines = [];
  for (const pattern of patterns) {
    const raw = literalFromPattern(pattern);
    if (!raw.trim()) continue;
    // A fragment that ends in a continuation keeps it, and keeps the
    // newline that follows, because the next fragment continues the same
    // command on the next line.
    const continues = raw.endsWith('\\\n');
    const literal = (continues ? raw.replace(/\n$/, '') : raw.trim());
    const filled = fillPlaceholders(literal, entry);
    if (!lines.includes(filled)) lines.push(filled);
  }

  const words = Array.isArray(entry.mustContain) ? entry.mustContain : [];
  const missing = words.filter(word => !hasWord(lines.join('\n'), word));

  // The answer is the code the rules describe, plus the surrounding steps
  // the scaffold table holds. The structural lines go in first, because
  // a definition belongs above the code that uses it.
  const structural = structuralAnswers(entry);
  for (const item of structural) {
    if (!missing.length) break;
    for (const line of item.text.split('\n')) {
      if (!line.trim()) continue;
      if (!lines.includes(line)) lines.unshift(line);
    }
  }

  let text = lines.join('\n');
  if (missing.length) {
    for (const line of scaffold(entry, missing)) {
      if (!lines.includes(line)) lines.push(line);
    }
    text = lines.join('\n');
  }
  if (text.trim()) out.push(text);

  // The structural answer on its own. A rule that names one function is
  // satisfied by the function alone, and the code the patterns describe
  // would be a stray line around it.
  for (const item of structural) {
    if (item.text.trim() && !out.includes(item.text)) out.push(item.text);
  }
  return out;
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

    const texts = candidates(entry);
    if (show && entry.id.includes(show)) {
      console.log('### ' + entry.id);
      console.log('  rules: ' + JSON.stringify(entry.mustMatch));
      console.log('  words: ' + JSON.stringify(entry.mustContain));
      texts.forEach((text, i) => {
        console.log('  --- candidate ' + (i + 1) + ' ---');
        console.log(text.split('\n').map(line => '  | ' + line).join('\n'));
      });
    }
    if (!texts.length) { failed.push({ label, id: entry.id, why: 'no pattern produced text' }); track.failed += 1; continue; }
    derived += 1;

    const exercise = toExercise(entry);
    if (!exercise) { failed.push({ label, id: entry.id, why: 'the exercise could not be read' }); track.failed += 1; continue; }
    // The checker knows which editor holds the answer. The exercise says
    // so, and guessing it wrong means the answer is judged against an
    // empty editor.
    const buffer = entry.buffer || (exercise.language === 'css' ? 'css' : exercise.language === 'html' ? 'html' : 'js');

    let passed = null;
    let why = '';
    for (const text of texts) {
      const result = exercise.check({ [buffer]: text });
      if (result.ok) { passed = text; break; }
      if (!why) why = result.message;
    }
    if (passed === null) {
      failed.push({ label, id: entry.id, why });
      track.failed += 1;
      continue;
    }
    verified += 1;
    track.verified += 1;
    if (write) {
      entry.solution = passed;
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
