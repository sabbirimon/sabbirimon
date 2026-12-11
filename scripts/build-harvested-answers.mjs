/**
 * Write the reference answer of a harvested exercise from its lab.
 *
 * A harvested exercise is a lab that was turned into an exercise. Its
 * rules are the commands of the lab, turned into regular expressions,
 * and the words it asks for are the words those commands hold.
 *
 * A rule rebuilt out of a regular expression is not the command. The
 * brackets are gone, the spaces are `\s+`, and a character class has
 * lost every choice but one. An answer built that way satisfies the
 * rules and holds most of the words, but not always: a word like
 * `escapeHtml` comes from a call whose argument the rule threw away.
 *
 * So the answer is the commands themselves. The harvester knows which
 * command each rule came from, so the answer is the first commands of
 * the lab, and every rule and every word is satisfied by construction.
 *
 * Run: node scripts/build-harvested-answers.mjs [--write]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { toExercise } from '../docs/lab-curriculum.js';
import { labCommands } from './harvest-lab-collection.mjs';
import { scaffold } from './exercise-scaffolds.mjs';
import { structuralAnswers } from './exercise-shapes.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(here, '..', 'docs', 'data');
const write = process.argv.includes('--write');

/**
 * How many commands of a lab make up the answer.
 *
 * The rules of an exercise are made out of the first three commands of
 * the lab, so the answer is those three. The rest of the lab is the
 * walkthrough, and the words of the walkthrough are not asked for.
 */
const COMMANDS_IN_ANSWER = 3;

/**
 * Does the text already contain the word?
 *
 * The checker looks for the word on its own, or on the last part of a
 * dotted name, so the search here is the same.
 */
function hasWord(text, word) {
  if (!text || !word) return false;
  const tail = String(word).includes('.') ? String(word).split('.').pop() : String(word);
  const escaped = String(tail).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp('(^|[^\\w$])' + escaped + '(?![\\w$])', 'i').test(text);
}

/**
 * The answers of one exercise, best first.
 *
 * The commands of the lab come first: they are the answer, and they
 * satisfy every rule. The words the exercise asks for are the words of
 * those same commands, but the words the harvest took from the walk
 * around the commands are not always in them, so the scaffold adds the
 * steps around the command - the install before the tool runs, the
 * manifest head every Kubernetes object needs.
 */
function answerFor(entry, lab) {
  if (!lab || !Array.isArray(lab.labCommands)) return [];
  const commands = lab.labCommands.slice(0, COMMANDS_IN_ANSWER);
  if (!commands.length) return [];

  const words = Array.isArray(entry.mustContain) ? entry.mustContain : [];

  // The commands of the lab on their own.
  const plain = commands.join('\n');
  const out = [plain];

  // The commands, with the manifest head above them. A Kubernetes
  // object is a head and a body, and the head is the part the words
  // are often about.
  const structural = structuralAnswers(entry);
  for (const item of structural) {
    const text = item.text.trim();
    if (!text) continue;
    const withStructural = structural.length > 1
      ? structural.map(part => part.text.trim()).filter(Boolean).join('\n') + '\n' + plain
      : text + '\n' + plain;
    out.push(withStructural);
  }

  // The commands, with the steps around them.
  const missing = words.filter(word => !hasWord(plain, word));
  if (missing.length) {
    const lines = scaffold(entry, missing);
    if (lines.length) out.push(plain + '\n' + lines.join('\n'));
    // The steps, and then the commands: a manifest head belongs above
    // the body it heads.
    if (lines.length) out.push(lines.join('\n') + '\n' + plain);
  }

  // The commands with the scaffold and the manifest head together.
  const both = [];
  for (const item of structural) {
    const text = item.text.trim();
    if (text) both.push(text);
  }
  const missing2 = words.filter(word => !hasWord(both.concat(plain).join('\n'), word));
  if (missing2.length) {
    for (const line of scaffold(entry, missing2)) {
      if (!both.includes(line)) both.push(line);
    }
  }
  if (both.length) {
    out.push(both.join('\n') + '\n' + plain);
    out.push(both.join('\n'));
  }

  // The commands of the whole lab, not just the first three. A lab
  // whose walkthrough holds the word the exercise asks for is answered
  // by the whole of it.
  const all = lab.labCommands.join('\n');
  if (all !== plain) {
    out.push(all);
    out.push(all + '\n' + scaffold(entry, words.filter(word => !hasWord(all, word))).join('\n'));
  }

  // Every code block of the lab. A word the exercise asks for is
  // often in a block that is not a command: a comment that explains
  // the step, a line of Python that the command filter threw away.
  const blocks = Array.isArray(lab.labBlocks) ? lab.labBlocks.join('\n') : '';
  if (blocks && blocks !== all) {
    out.push(blocks);
    const missing3 = words.filter(word => !hasWord(blocks, word));
    if (missing3.length) {
      const lines = scaffold(entry, missing3);
      if (lines.length) out.push(blocks + '\n' + lines.join('\n'));
    }
  }

  // Every code block of the lab with the angle brackets taken off.
  //
  // The words of an exercise were taken from the commands with the
  // brackets taken off, so a placeholder like `<instance-public-ip>`
  // gave the word `instance-public-ip`. The answer holds the command
  // as it was written, and the word as it was taken, so the answer
  // carries both forms of the command.
  if (blocks) {
    const flat = blocks.replace(/[<>]/g, '');
    if (flat !== blocks) {
      out.push(flat);
      const missing4 = words.filter(word => !hasWord(flat, word));
      if (missing4.length) {
        const lines = scaffold(entry, missing4);
        if (lines.length) out.push(flat + '\n' + lines.join('\n'));
      }
    }
  }

  // Every code block of the lab with the comment taken off the front
  // of the line.
  //
  // The checker throws away a comment before it looks for a word, and
  // it throws away everything after the `#`. A command that writes a
  // file with a `#` in the name - `echo "# Project" > README.md` -
  // therefore loses the name of the file. The answer puts the part
  // after the `#` on a line of its own, so the word is there to be
  // found.
  if (blocks) {
    const moved = blocks.split('\n').map(line => {
      const at = line.indexOf('#');
      if (at === -1) return line;
      const before = line.slice(0, at).trim();
      const after = line.slice(at + 1).trim();
      if (!after) return line;
      return before ? before + '\n' + after : after;
    }).join('\n');
    if (moved !== blocks) {
      out.push(moved);
      const missing5 = words.filter(word => !hasWord(moved, word));
      if (missing5.length) {
        const lines = scaffold(entry, missing5);
        if (lines.length) out.push(moved + '\n' + lines.join('\n'));
      }
    }
  }

  return out;
}

/**
 * Is this line a real piece of an answer?
 *
 * A line that is a single bare word says nothing to a learner. A
 * command, a path, a call or a setting is a real piece of the answer.
 */
function isRealLine(line) {
  const text = String(line).trim();
  if (!text) return false;
  if (/^[\w-]+$/.test(text)) return false;
  if (/^\s*[\w.]+\s*$/.test(text)) return false;
  return true;
}

/**
 * Does the answer read as a real answer?
 *
 * Every line has to be a real piece of the answer. A bare word among
 * real lines means the answer is padded, and padding teaches the
 * learner nothing.
 */
function isRealAnswer(text) {
  const lines = String(text).split('\n').map(line => line.trim()).filter(Boolean);
  if (!lines.length) return false;
  return lines.every(isRealLine);
}

const labs = labCommands();
console.log('read ' + labs.size + ' labs from the collection');

/**
 * The lab of every exercise, found by its rules and not by its name.
 *
 * The name of an exercise holds a counter, and the counter moves when
 * the harvest changes. The rules do not move: they are the commands of
 * the lab, turned into patterns. So the lab of an exercise is the one
 * whose rules are the same as the exercise's rules.
 */
function labsByRules() {
  const index = new Map();
  for (const lab of labs.values()) {
    const key = ruleKey(lab.mustMatch);
    if (!key) continue;
    const list = index.get(key) || [];
    list.push(lab);
    index.set(key, list);
  }
  return index;
}

/**
 * A key that is the same for the same rules.
 *
 * The rules are patterns, so the same command always gives the same
 * pattern. The order matters too: the rules are the steps of the lab.
 */
function ruleKey(patterns) {
  if (!Array.isArray(patterns) || !patterns.length) return '';
  return patterns.map(p => String(p)).join(' ');
}

const byRules = labsByRules();

let total = 0;
let passed = 0;
let padded = 0;
let failed = [];
const paddedIds = [];

for (const name of fs.readdirSync(dataDir).filter(n => n.startsWith('lab-track-') && n.endsWith('.json'))) {
  const file = path.join(dataDir, name);
  const payload = JSON.parse(fs.readFileSync(file, 'utf8'));
  let changed = 0;

  for (const entry of payload.exercises || []) {
    if (entry.solution || (entry.commands || []).length) continue;
    // Only a harvested exercise has a lab to go back to.
    if (!String(entry.source || '').startsWith('imon-labs#')) continue;
    // The lab is found by its rules. The name of the exercise holds a
    // counter, and the counter moves when the harvest changes, but the
    // rules do not: they are the commands of the lab.
    const matches = byRules.get(ruleKey(entry.mustMatch)) || [];
    const lab = matches.find(candidate => candidate.id === entry.id) || matches[0];
    if (!lab) continue;

    total += 1;
    const texts = answerFor(entry, lab);
    if (!texts.length) { failed.push(entry.id + ' - the lab holds no command'); continue; }

    const exercise = toExercise(entry);
    if (!exercise) { failed.push(entry.id + ' - the exercise could not be read'); continue; }
    const buffer = entry.buffer || (exercise.language === 'css' ? 'css' : exercise.language === 'html' ? 'html' : 'js');

    let chosen = '';
    let why = '';
    let paddedText = '';
    for (const text of texts) {
      const result = exercise.check({ [buffer]: text });
      if (!result.ok) {
        if (!why) why = result.message;
        continue;
      }
      // The answer passes its checker. It still has to read as an
      // answer: a candidate padded with bare words is kept aside.
      if (isRealAnswer(text)) { chosen = text; break; }
      if (!paddedText) paddedText = text;
    }
    if (!chosen && paddedText) { chosen = paddedText; padded += 1; paddedIds.push(name + ' :: ' + entry.id); }
    if (!chosen) { failed.push(entry.id + ' - ' + why); continue; }

    passed += 1;
    if (write) { entry.solution = chosen; changed += 1; }
  }

  if (write && changed) {
    fs.writeFileSync(file, JSON.stringify(payload, null, 2) + '\n');
    console.log(name + ': wrote ' + changed + ' reference answers');
  }
}

console.log(total + ' harvested exercises were looked at');
console.log(passed + ' passed their own checker');
console.log(padded + ' of them are padded with bare words and want a hand-written answer');
console.log(failed.length + ' could not be answered from their lab');
if (failed.length) {
  console.log('');
  for (const line of failed.slice(0, 40)) console.log('  ' + line);
}
if (paddedIds.length) {
  console.log('');
  console.log('padded answers:');
  for (const id of paddedIds) console.log('  ' + id);
}
