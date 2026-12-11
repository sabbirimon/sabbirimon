/**
 * Put the descriptions back on the rules that lost their key.
 *
 * The `says` map of an exercise holds a plain-English description for
 * each rule, keyed by the rule itself. When a rule was repaired - the
 * comment taken off it, the gap before the comment taken off it - the
 * key no longer matched the rule, and the description was left behind
 * under the old key.
 *
 * The checker looks the description up by the rule, so a rule without a
 * matching key falls back to reading the pattern out loud, which is
 * worse for the learner than the description the author wrote.
 *
 * A stale key belongs to a rule when the key, with its comment and its
 * trailing gap taken away, is the rule itself.
 *
 * Run: node scripts/repair-says-keys.mjs [--write]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(here, '..', 'docs', 'data');
const write = process.argv.includes('--write');

/**
 * The rule a harvested key stands for.
 *
 * The key is the rule as it was harvested: the command, the gap that
 * separated it from a trailing comment, and the comment itself. The
 * rule is the command on its own.
 */
function ruleOf(key) {
  let text = String(key);
  const at = text.indexOf('#');
  if (at !== -1) text = text.slice(0, at);
  text = text.replace(/\\s\+\s*$/, '');
  return text.replace(/\\s\+\s*$/, '');
}

let changedFiles = 0;
let changedRules = 0;
const examples = [];

for (const name of fs.readdirSync(dataDir).filter(n => n.startsWith('lab-track-') && n.endsWith('.json'))) {
  const file = path.join(dataDir, name);
  const payload = JSON.parse(fs.readFileSync(file, 'utf8'));
  let touched = false;

  for (const entry of payload.exercises || []) {
    const rules = entry.mustMatch;
    const says = entry.says && typeof entry.says === 'object' ? entry.says : {};
    if (!Array.isArray(rules) || !rules.length) continue;

    // The descriptions that already sit on a live rule stay where they
    // are. The rest are matched to a rule by the rule they stand for.
    const next = {};
    let entryChanged = false;
    for (const rule of rules) {
      if (rule in says) { next[rule] = says[rule]; continue; }
      const owner = Object.keys(says).find(key => !(key in rules) && ruleOf(key) === rule);
      if (owner === undefined) { next[rule] = says[rule]; continue; }
      next[rule] = says[owner];
      entryChanged = true;
      changedRules += 1;
      if (examples.length < 40) examples.push(entry.id + ': ' + owner + '  ->  ' + rule);
    }
    if (entryChanged) {
      entry.says = next;
      touched = true;
    }
  }

  if (touched) {
    changedFiles += 1;
    if (write) fs.writeFileSync(file, JSON.stringify(payload, null, 2) + '\n');
  }
}

console.log(changedFiles + ' files carry a rule whose description lost its key');
console.log(changedRules + ' descriptions would be put back');
for (const line of examples) console.log('  ' + line);
if (write) console.log('\nwritten');
