/**
 * Repair the harvested `mustContain` lists.
 *
 * The labs in the IMON Labs collection are markdown files whose commands
 * were harvested into exercises. The tokenizer that took the words out
 * of those commands used to strip the brackets off a token without
 * taking the name off its argument, so `console.log(Buffer(20))` became
 * the word `console.logBuffer20` and `defineDataProperty(obj, ...)`
 * became `defineDataPropertyobj`.
 *
 * A word like that can never be in an answer, so every exercise that
 * asks for one cannot be passed at all. This script finds those words
 * and replaces them with the name they were glued to.
 *
 * The name is found in the source lab the exercise came from. The lab
 * holds the command the word was taken from, and the name is what
 * stands before the bracket.
 *
 * Run: node scripts/repair-harvested-rules.mjs [--write]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(here, '..', 'docs', 'data');
const SOURCE = process.argv[3]
  || path.join(process.env.HOME || '', 'Downloads', 'poridhi-labs-main', 'Poridhi Labs');
const write = process.argv.includes('--write');

/**
 * The words a command holds on its own.
 *
 * The tokenizer that took the words out of a command glued the name of
 * a call to its argument when it stripped the brackets off. So a word
 * that no command holds on its own is a name that lost its bracket,
 * and the name is the word without the argument that was stuck on it.
 *
 * The names of the calls in the command are the candidates. A word
 * that starts with the name of a call is that call with its argument
 * stuck on, and the name is what the answer has to hold.
 */
function repairWord(word, calls) {
  const text = String(word || '');
  if (!text) return '';

  for (const call of calls) {
    // A name of one or two letters is a prefix of half the words in
    // the collection, so it cannot tell one word from another.
    if (call.name.length < 4) continue;
    if (!text.startsWith(call.name)) continue;
    const rest = text.slice(call.name.length);
    if (!rest) continue;
    // The argument of the call is what was stuck on the name. The
    // tokenizer took the brackets off, so the argument runs straight
    // into the name. The first piece of the argument is the head of
    // what is left.
    const head = argumentHead(call.argument);
    if (!head) continue;
    // The word is not the plural of the name. `services` is the
    // plural of `service`, and a plural is not a name with an
    // argument stuck on it.
    if (rest === 's' || rest === 'es') continue;
    if (!rest.startsWith(head)) continue;
    // The word is the name and the argument, and nothing else. A
    // short argument is a letter in a word when something else is
    // stuck on too: `count(B)` is the counting of a letter, but
    // `json.loadf` is `json.load` with the argument `f` stuck on it.
    // The punctuation of the command can be left over, so it is
    // taken off before the two are compared.
    if (head.length < 2 && !/^[0-9]/.test(head)) {
      const bare = rest.replace(/[;,.]+$/, '');
      if (bare !== head) continue;
    }
    return call.name;
  }
  return '';
}

/**
 * The first piece of the argument of a call.
 *
 * The argument is what was written between the brackets. The tokenizer
 * took the brackets off, and then it took the spaces off as well, so
 * the head is the argument up to the first space or comma, with the
 * brackets that were inside it taken off too.
 */
function argumentHead(argument) {
  const text = String(argument || '').trim();
  if (!text) return '';
  const head = text.split(/[\s,]/)[0];
  // The brackets of the argument and of the calls inside it are gone
  // in the glued word, so they are gone here too.
  return head.replace(/["'()[\]]/g, '').replace(/^[+/]/, '');
}

/**
 * Does the text hold the word on its own?
 *
 * This is the check the checker makes: the word has to stand between
 * two characters that are not part of a name.
 */
function standsAlone(text, word) {
  const needle = String(word);
  if (!needle) return false;
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp('(^|[^\\w$])' + escaped + '(?![\\w$])').test(text);
}

/**
 * Turn a rule back into the command it was written from.
 *
 * The rules are regular expressions, so the command they describe is
 * the pattern with the escapes undone. The brackets of a call are
 * dropped by that, so this puts them back: a rule that describes
 * `console.log(Buffer(20))` has to give the same answer back.
 */
function literalFromPattern(pattern) {
  let out = '';
  let i = 0;
  while (i < pattern.length) {
    const ch = pattern[i];
    if (ch === '\\') {
      const next = pattern[i + 1];
      if (next === 's' || next === 'S') { out += ' '; i += 2; continue; }
      if (next === 'd' || next === 'D' || next === 'w' || next === 'W') { out += '0'; i += 2; continue; }
      if (next === '\\') { out += '\\\n'; i += 2; continue; }
      if ('bBnrtfv0'.includes(next)) { i += 2; continue; }
      // A bracket that was escaped is a bracket of a call, and the
      // call is what makes a name and its argument run together.
      if (next === '(' || next === '[') { out += next; i += 2; continue; }
      out += next; i += 2; continue;
    }
    if (ch === '[') {
      const end = pattern.indexOf(']', i);
      if (end === -1) { out += ch; i += 1; continue; }
      let body = pattern.slice(i + 1, end);
      if (body.startsWith('^')) body = body.slice(1);
      out += body.length ? body[0] : '';
      i = end + 1;
      continue;
    }
    if ('(){}|?^$'.includes(ch)) { out += ch; i += 1; continue; }
    if (ch === '*' || ch === '+') { i += 1; continue; }
    out += ch;
    i += 1;
  }
  return out;
}

/**
 * The calls a text makes.
 *
 * A call is a name, a bracket and what is inside it. The brackets can
 * be nested, so the end of the argument is found by counting them.
 */
function callsIn(text) {
  const found = [];
  const pattern = /([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*\(/g;
  let match = pattern.exec(text);
  while (match) {
    let depth = 1;
    let i = pattern.lastIndex;
    while (i < text.length && depth > 0) {
      if (text[i] === '(') depth += 1;
      else if (text[i] === ')') depth -= 1;
      i += 1;
    }
    found.push({ name: match[1], argument: text.slice(pattern.lastIndex, i - 1).trim() });
    pattern.lastIndex = i;
    match = pattern.exec(text);
  }
  return found;
}

/**
 * Every call in the lab collection.
 *
 * The commands are the source the words came from, so a word that is
 * glued in the data is a word that was glued here too: the tokenizer
 * took the brackets off `console.log(Buffer(20))` and left
 * `console.logBuffer20`. The name and the argument of each call are
 * kept, so a repair is a lookup rather than a search.
 */
function sourceCalls() {
  const calls = [];
  if (!fs.existsSync(SOURCE)) return calls;
  const walk = (dir) => {
    for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, item.name);
      if (item.isDirectory()) { walk(full); continue; }
      if (!/\.md$/i.test(item.name)) continue;
      const text = fs.readFileSync(full, 'utf8');
      calls.push(...callsIn(text));
    }
  };
  walk(SOURCE);
  // The longest name first, so `console.log` is tried before
  // `console`.
  calls.sort((a, b) => b.name.length - a.name.length);
  return calls;
}

const callNames = sourceCalls();
console.log("read " + callNames.length + " calls from the lab collection");

/**
 * Does the word look like a name with an argument stuck on it?
 *
 * The sign is a run of characters that is not a word: a name in the
 * middle of a word, or a name with a bracket in it.
 */
function gluedLooking(word) {
  const text = String(word || '');
  if (text.length < 8) return false;
  // A name that runs into a name: `assert.equalhasOwn`.
  if (/[a-z]{3}[A-Z]/.test(text)) return true;
  // A name that runs into a value: `bytes1024;`.
  if (/[a-z]{3}[0-9]/.test(text)) return true;
  // A name with a bracket or a quote in it.
  if (/[()\[\]"']/.test(text)) return true;
  return false;
}

let changedFiles = 0;
let changedWords = 0;
const examples = [];
const unresolved = [];

for (const name of fs.readdirSync(dataDir).filter(n => n.startsWith('lab-track-') && n.endsWith('.json'))) {
  const file = path.join(dataDir, name);
  const payload = JSON.parse(fs.readFileSync(file, 'utf8'));
  let touched = false;

  for (const entry of payload.exercises || []) {
    const words = entry.mustContain;
    if (!Array.isArray(words) || !words.length) continue;
    // Only a harvested exercise has words that came out of the
    // tokenizer. A word that was written by hand is a requirement, and
    // a requirement is never repaired.
    const harvested = String(entry.source || '').startsWith('imon-labs#');

    // The commands the rules describe. A word of the answer is a word
    // of one of them.
    const rules = (entry.mustMatch || []).map(literalFromPattern).join('\n');
    // The calls the rules make come first, because they are the
    // commands the exercise is really about.
    const ruleCalls = callsIn(rules).sort((a, b) => b.name.length - a.name.length);

    const fixed = [];
    let entryChanged = false;
    for (const word of words) {
      // The word is fine when a command holds it on its own.
      if (standsAlone(rules, word)) { fixed.push(word); continue; }
      const repaired = harvested
        ? (repairWord(word, ruleCalls) || repairWord(word, callNames))
        : '';
      if (repaired) {
        if (fixed.includes(repaired) || words.includes(repaired)) {
          // The name is already asked for, so the glued word is noise
          // on top of it. No answer can hold the glued word, so it is
          // dropped rather than replaced.
          changedWords += 1;
          entryChanged = true;
          if (examples.length < 80) examples.push(entry.id + ': ' + word + ' -> dropped (' + repaired + ' already asked for)');
          continue;
        }
        fixed.push(repaired);
        changedWords += 1;
        entryChanged = true;
        if (examples.length < 80) examples.push(entry.id + ': ' + word + ' -> ' + repaired);
        continue;
      }
      // A word the rules do not hold on its own may still be a whole
      // word: it can be a flag, a path or a name the brief gives.
      // Only a word that looks glued is worth reporting.
      if (gluedLooking(word)) unresolved.push(entry.id + ': ' + word);
      fixed.push(word);
    }
    if (entryChanged) {
      entry.mustContain = fixed;
      touched = true;
    }
  }

  if (touched) {
    changedFiles += 1;
    if (write) fs.writeFileSync(file, JSON.stringify(payload, null, 2) + '\n');
  }
}

console.log(changedFiles + ' files carry a glued word');
console.log(changedWords + ' words would be repaired');
for (const line of examples) console.log('  ' + line);
if (unresolved.length) {
  console.log('');
  console.log(unresolved.length + ' words no command holds on its own:');
  for (const line of unresolved.slice(0, 40)) console.log('  ' + line);
}
if (write) console.log('\nwritten');
