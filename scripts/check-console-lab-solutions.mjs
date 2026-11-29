/**
 * Check the console-lab exercises against their own checker.
 *
 * An exercise whose rules cannot be satisfied by any answer is a
 * broken exercise, and an exercise that passes on half an answer is
 * no better: the learner is told they are right when they are not.
 *
 * So this does two things for every new exercise:
 *
 *   1. feeds the exercise's own reference commands into its checker
 *      and expects the checker to say yes;
 *   2. feeds a partial answer — the first command only — and expects
 *      the checker to say no.
 *
 * The entry passed to the checker is the exercise itself, the way the
 * site passes it. The language rule is merged into it, because the
 * rule only carries the syntax and the exercise carries the rules.
 */

import fs from 'node:fs';

const files = [
  'docs/data/lab-track-devops.json',
  'docs/data/lab-track-sql.json'
];

const checker = fs.readFileSync('docs/lab-checker.js', 'utf8');
const module = await import(
  'data:text/javascript;base64,' + Buffer.from(checker).toString('base64')
);

const rules = module.LANGUAGE_RULES;
const make = module.makeLanguageChecker;

let failed = 0;
let checked = 0;

for (const file of files) {
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  for (const entry of data.exercises) {
    if (!/^(awsnet|metadatasync)-/.test(entry.id)) continue;
    checked += 1;

    const rule = rules[entry.language];
    if (!rule) {
      console.log(entry.id + ' :: no checker for ' + entry.language);
      failed += 1;
      continue;
    }

    const check = make({ ...rule, ...entry });
    const commands = entry.commands || [];

    // The whole answer has to pass.
    const whole = check({ html: '', css: '', js: commands.join('\n') });
    if (!whole || !whole.ok) {
      failed += 1;
      console.log(entry.id + ' :: the reference answer fails :: ' + (whole?.message || 'no message'));
      console.log('   rules: ' + JSON.stringify(entry.mustMatch));
      continue;
    }

    // A single command from a multi-command answer must not pass.
    if (commands.length > 1) {
      const partial = check({ html: '', css: '', js: commands[0] });
      if (partial && partial.ok) {
        failed += 1;
        console.log(entry.id + ' :: one command out of ' + commands.length + ' passes on its own');
        console.log('   rules: ' + JSON.stringify(entry.mustMatch));
      }
    }
  }
}

console.log((checked - failed) + ' of ' + checked + ' console-lab exercises pass their own checker');
