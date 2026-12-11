/**
 * Repair the rules that still ask for the gap before a comment.
 *
 * The harvester measured a rule as the command, the whitespace that
 * separated it from a trailing comment, and the comment itself. The
 * checker throws comments away before it looks for a rule, so the
 * comment part of the rule was removed by `repair-comment-rules.mjs`.
 * The whitespace part was left behind, and a rule that still asks for
 * it can only be satisfied by an answer that ends in whitespace.
 *
 * The `says` map of an exercise still holds the rule as it was
 * harvested, so the rule that has a comment in it can be recognised and
 * its trailing gap dropped.
 *
 * Run: node scripts/repair-trailing-gap.mjs [--write]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(here, '..', 'docs', 'data');
const write = process.argv.includes('--write');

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
    const says = entry.says && typeof entry.says === 'object' ? entry.says : {};

    const next = [];
    const nextSays = {};
    let entryChanged = false;
    for (const pattern of patterns) {
      // Only a rule that ends in the gap is affected.
      if (!/\\s\+\s*$/.test(pattern)) {
        next.push(pattern);
        if (says[pattern]) nextSays[pattern] = says[pattern];
        continue;
      }

      // The rule as it was harvested is the key of the `says` map. The
      // rule is only one that lost its comment if a key carries a
      // comment and that key, with the comment taken away, is this very
      // rule. The gap before the comment is part of the key, so the key
      // ends with the gap and the rule ends with it too.
      const harvested = Object.keys(says).find(k => {
        if (!k.includes('#')) return false;
        const at = k.indexOf('#');
        // The part before the comment, without the gap that sat
        // between the command and the comment.
        const head = k.slice(0, at).replace(/\\s\+\s*$/, '');
        const tail = pattern.replace(/\\s\+\s*$/, '');
        return head === tail;
      });
      if (!harvested) {
        next.push(pattern);
        if (says[pattern]) nextSays[pattern] = says[pattern];
        continue;
      }

      const cleaned = pattern.replace(/\\s\+\s*$/, '');
      if (cleaned === pattern) {
        next.push(pattern);
        if (says[pattern]) nextSays[pattern] = says[pattern];
        continue;
      }
      next.push(cleaned);
      // The description of the rule travels with it, so the checklist
      // still reads the way the author wrote it.
      nextSays[cleaned] = says[harvested];
      entryChanged = true;
      changedRules += 1;
      if (examples.length < 40) examples.push(entry.id + ': ' + pattern + '  ->  ' + cleaned);
    }
    if (entryChanged) {
      entry.mustMatch = next;
      entry.says = nextSays;
      touched = true;
    }
  }

  if (touched) {
    changedFiles += 1;
    if (write) fs.writeFileSync(file, JSON.stringify(payload, null, 2) + '\n');
  }
}

console.log(changedFiles + ' files carry a rule with the gap before a comment');
console.log(changedRules + ' rules would be repaired');
for (const line of examples) console.log('  ' + line);
if (write) console.log('\nwritten');
