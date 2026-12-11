/**
 * Repair the harvested rules that carry a comment.
 *
 * The harvester took a command line out of a lab, comment and all, and
 * turned the whole line into a rule. The checker strips the comments out
 * of the answer before it looks for the rule, so a rule that names the
 * comment can never match: the answer has the comment removed and the
 * rule still asks for it. The exercise is impossible.
 *
 * The fix is to take the comment out of the rule as well. The rule then
 * describes the command that is left, which is the command the learner
 * has to write, and the checker can find it.
 *
 * Run: node scripts/repair-comment-rules.mjs [--write]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(here, '..', 'docs', 'data');
const write = process.argv.includes('--write');

/**
 * The comment of a shell rule.
 *
 * A rule that was written from a command line carries the comment that
 * line ended with. The comment starts at the first `#` that is not inside
 * a quoted string. In the stored rule the `#` is escaped, so it arrives
 * as `\#`.
 */
function commentOf(pattern) {
  const text = String(pattern || '');
  let quote = '';
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (quote) {
      if (ch === '\\') { i += 1; continue; }
      if (ch === quote) quote = '';
      continue;
    }
    if (ch === '"' || ch === "'") { quote = ch; continue; }
    if (ch === '#' || (ch === '\\' && text[i + 1] === '#')) {
      // A hash that stands in the middle of a word is not a comment. A
      // root shell prompt is `root@host:/#`, and a switch prompt is
      // `Switch#`. The rule is the text of the command, so the hash
      // has to be preceded by a space in the text the rule describes.
      if (!isCommentHash(text, i)) continue;
      // A hash that a colour follows is a colour, not a comment. The
      // rule writes it as `#f4f5f7`, so the characters after the hash
      // are the digits of the colour.
      if (isColour(text, i)) continue;
      return text.slice(ch === '\\' ? i + 1 : i);
    }
  }
  return '';
}

/**
 * Is the hash at this place the start of a comment?
 *
 * The rule is a regular expression, so the character before the hash is
 * often the end of a quantifier, and the quantifier may have been
 * written as an escape such as `\s+`. The test reads the rule the way
 * a regular expression reads it, and asks whether a space stands
 * between the last word and the hash.
 */
function isCommentHash(text, at) {
  // The rule is a regular expression, so the character before the hash
  // is often the end of an escape such as `\s+`. The test resolves the
  // rule to the text it describes, and asks whether a space stands
  // between the last word and the hash.
  let i = at;
  if (text[i] === '\\') i -= 1;

  // Walk back over the quantifier, and over the escape it belongs to.
  // An escape is two characters: the backslash and the letter it
  // escapes, and a quantifier may sit after it.
  let sawSpace = false;
  while (i > 0) {
    if (/[+*?{]/.test(text[i - 1])) {
      i -= 1;
      continue;
    }
    // A backslash and the letter it escapes: `\s`.
    if (i > 2 && /[a-zA-Z]/.test(text[i - 1]) && text[i - 2] === '\\') {
      if (text[i - 1] === 's' || text[i - 1] === 'S') sawSpace = true;
      i -= 2;
      continue;
    }
    break;
  }

  if (sawSpace) return true;
  if (i === 0) return true;
  const before = text[i - 1];
  if (/\s/.test(before)) return true;
  if (before === '\\') {
    const kind = text[i - 2];
    if (kind === 's' || kind === 'S') return true;
  }
  return false;
}

/**
 * Is the hash at this place the start of a colour?
 *
 * A colour is a hash and six digits, or a hash and three. The rule
 * writes the digits as they are, so the characters after the hash are
 * the digits themselves.
 */
function isColour(text, at) {
  let i = at;
  if (text[i] === '\\') i += 1;
  i += 1;
  const rest = text.slice(i);
  const match = /^[0-9a-fA-F]{3,6}/.exec(rest);
  if (!match) return false;
  const after = rest[match[0].length];
  // A colour is followed by something that ends it, or by nothing.
  return !after || /[\s;"'}\)\],]/.test(after);
}

/**
 * The rule without its comment.
 *
 * The comment is dropped, and so is the space that came before it. What
 * is left is the command, which is what the checker looks for.
 */
function withoutComment(pattern) {
  const text = String(pattern || '');
  const comment = commentOf(text);
  // A rule with no comment in it is already what it should be.
  if (!comment) return text;
  const at = text.indexOf(comment);
  if (at === -1) return text;
  // The whitespace that sat between the command and the comment is part
  // of the gap the harvester measured. Once the comment is gone, so is
  // the gap, and a rule that still asks for it can only match an answer
  // that ends in whitespace.
  return text.slice(0, at).trimEnd().replace(/\\s\+\$/, '');
}

/**
 * Does the rule still say what it said?
 *
 * A rule that was only a comment has nothing left, and it is left alone.
 * A rule that lost everything meaningful is not worth writing.
 */
function stillUseful(text) {
  if (!String(text || '').trim()) return false;
  // The rule has to have something a learner would recognise: a command
  // word, a key, a call.
  return /[A-Za-z]/.test(text);
}

/**
 * Is the rule a sentence of prose the harvester took from a comment?
 *
 * A rule that was built from a comment line is the prose that sat next
 * to the command. "Create main directory structure" and "Function to
 * print colored output" are sentences, not commands, and the checker
 * throws the comment away before it looks for them, so they can never
 * match. They are dropped from the rules and the command beside them
 * stays the requirement.
 *
 * The sign that a rule came from a comment is that it was built out of
 * regular expressions: the harvester turned every space into `\s+`.
 * A rule that was written by hand spells its spaces out, and it is a
 * real requirement that is left alone.
 *
 * The sign that the rule is prose and not a command is its shape. A
 * command in these labs starts with a tool or a keyword: `mkdir`,
 * `docker`, `from flask import Flask`, or a shouted keyword such as
 * `CREATE TABLE customers`, `FROM alpine`, `GET mykey`, `GROUP BY`.
 * A sentence starts with a capitalised English word and carries
 * ordinary lowercase words after it: `Clone the repository`,
 * `Check cluster connection`.
 *
 * So three things have to hold at once.
 *
 * - The rule starts with a capital letter. A command does not.
 * - The first word is an English word a sentence starts with, and it is
 *   not shouted. `CREATE` is a keyword, `Create` is a sentence.
 * - Every word after it is an ordinary lowercase word. A command holds
 *   a path, a flag, a version number or a call, and those are not
 *   words.
 */
const PROSE_HEADS = new Set([
  'create', 'clone', 'script', 'function', 'use', 'set', 'verify', 'check',
  'install', 'update', 'get', 'optional', 'trigger', 'specify', 'change',
  'write', 'read', 'print', 'iterate', 'see', 'before', 'after', 'with',
  'without', 'enter', 'start', 'build', 'push', 'single', 'destination',
  'user', 'you', 'your', 'our', 'this', 'that', 'there', 'now', 'first',
  'second', 'then', 'also', 'make', 'take', 'add', 'remove', 'delete',
  'copy', 'move', 'edit', 'list', 'show', 'display', 'open', 'close',
  'stop', 'restart', 'login', 'log', 'search', 'find', 'enable', 'disable',
  'allow', 'deny', 'block', 'drop', 'flush', 'note', 'example', 'step',
  'lets', 'assigning', 'run', 'message', 'buffer'
]);

/**
 * Is the word shouted?
 *
 * `CREATE` and `FROM` are keywords. `Create` and `Clone` are the first
 * words of a sentence. A word with a capital in the middle of it, such
 * as `SparkSession`, is a name and not a sentence.
 */
function isShouted(word) {
  return /^[A-Z0-9_.-]+$/.test(word) && /[A-Z]/.test(word);
}

function isProseRule(pattern) {
  const text = String(pattern || '').trim();
  if (!text) return false;
  // The rule has to be built out of regular expressions, which is what
  // the harvester wrote.
  if (!/\\s/.test(text)) return false;
  // A sentence starts with a capital letter. A command does not.
  if (!/^[A-Z]/.test(text)) return false;
  // The words of the rule. The harvester turned every space into
  // `\s+`, so that is where the rule is cut.
  const words = text.split(/\\s+/).filter(Boolean);
  if (words.length < 2) return false;
  const head = words[0].replace(/[^\w'-]/g, '');
  if (!head) return false;
  // A shouted keyword is a command, not a sentence.
  if (isShouted(head)) return false;
  if (!PROSE_HEADS.has(head.toLowerCase())) return false;
  // Every word after it has to be an ordinary word, or the rule names
  // something else - a path, a flag, a call.
  const rest = words.slice(1).map(word => word.replace(/[^\w'-]/g, '').toLowerCase());
  if (!rest.length) return false;
  return rest.every(word => /^[a-z][a-z0-9'-]*$/.test(word));
}

let changedFiles = 0;
let changedRules = 0;
const examples = [];

for (const name of fs.readdirSync(dataDir).filter(n => n.startsWith('lab-track-') && n.endsWith('.json'))) {
  const file = path.join(dataDir, name);
  const payload = JSON.parse(fs.readFileSync(file, 'utf8'));
  let touched = false;

  for (const entry of payload.exercises || []) {
    const patterns = entry.mustMatch;
    if (!Array.isArray(patterns) || !patterns.length) continue;

    const next = [];
    let entryChanged = false;
    for (const pattern of patterns) {
      // A rule that is a sentence of prose came from a comment line.
      // The checker throws the comment away before it looks for the
      // rule, so the rule can never match. It is dropped, and the
      // command beside it stays the requirement.
      if (isProseRule(pattern)) {
        entryChanged = true;
        changedRules += 1;
        if (examples.length < 80) examples.push(entry.id + ': dropped the prose rule ' + pattern);
        continue;
      }
      const comment = commentOf(pattern);
      if (!comment) { next.push(pattern); continue; }
      const cleaned = withoutComment(pattern);
      if (!stillUseful(cleaned)) { next.push(pattern); continue; }
      next.push(cleaned);
      entryChanged = true;
      changedRules += 1;
      if (examples.length < 80) examples.push(entry.id + ': ' + pattern + '  ->  ' + cleaned);
    }
    if (entryChanged) {
      entry.mustMatch = next;
      touched = true;
    }
  }

  if (touched) {
    changedFiles += 1;
    if (write) fs.writeFileSync(file, JSON.stringify(payload, null, 2) + '\n');
  }
}

console.log(changedFiles + ' files carry a rule with a comment in it');
console.log(changedRules + ' rules would be repaired');
for (const line of examples) console.log('  ' + line);
if (write) console.log('\nwritten');
