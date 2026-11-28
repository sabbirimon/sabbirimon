/**
 * Give every rule in the track data files a name in plain English.
 *
 * The checker matches on words and patterns. A learner needs a sentence,
 * so each rule is given a `says` entry that names what it wants. The
 * name is derived from the rule itself, so a new exercise gets a
 * readable message without anyone having to write one by hand.
 *
 * Run: node scripts/describe-track-rules.mjs
 */

import fs from 'node:fs';

const docs = new URL('../docs/data/', import.meta.url);
const FILES = ['lab-track-networking.json', 'lab-track-support.json'];

/** The name of the function a rule is about, if it is about one. */
function functionName(pattern) {
  // The rule is a regular expression, so its spaces may be written
  // `\s+` or as a plain space.
  const match = String(pattern).match(/^(?:def|function|fn|func|class|interface|struct|enum|type)(?:\\?s[+*]?|\s+)([A-Za-z_]\w*)/i);
  return match ? match[1] : null;
}

/** Turn a rule into a sentence. */
function describe(rule) {
  const name = functionName(rule);
  if (name) {
    const keyword = rule.trim().split(/\\?\s/)[0].toLowerCase();
    const kind = /^(class|interface|struct|enum|type)$/.test(keyword) ? 'a type' : 'a function';
    return `${kind} called ${name}`;
  }
  // A rule that is a plain word or phrase is shown as it stands.
  if (!/[\\\[\](){}|*+?^$]/.test(rule)) return rule;
  // A pattern that names a value is shown as the value.
  const literal = rule.replace(/\\s\*/g, '').replace(/\\s\+/g, ' ').replace(/\\d/g, 'a digit').replace(/\\w/g, 'a word');
  if (!/[\\\[\](){}|*+?^$]/.test(literal)) return literal;
  return literal.replace(/\\\\/g, '\\');
}

let total = 0;
for (const file of FILES) {
  const url = new URL(file, docs);
  if (!fs.existsSync(url)) continue;
  const payload = JSON.parse(fs.readFileSync(url, 'utf8'));
  for (const exercise of payload.exercises || []) {
    const says = {};
    const patterns = exercise.mustMatch || [];
    // A pattern that already names the function covers the plain word
    // that names it too, so the word is dropped and the message says
    // the thing once.
    const patternNames = patterns.map(functionName).filter(Boolean);
    const words = [];
    for (const rule of exercise.mustContain || []) {
      const named = functionName(rule);
      if (named && patternNames.includes(named)) continue;
      words.push(rule);
    }
    exercise.mustContain = words;
    for (const rule of words) {
      if (!/[\\\[\](){}|*+?^$]/.test(rule) && rule.length > 3) continue;
      says[rule] = describe(rule);
    }
    for (const rule of patterns) {
      says[rule] = describe(rule);
    }
    if (Object.keys(says).length) {
      exercise.says = { ...(exercise.says || {}), ...says };
      total++;
    }
  }
  fs.writeFileSync(url, JSON.stringify(payload, null, 2) + '\n');
}
console.log('described rules on ' + total + ' exercises');
