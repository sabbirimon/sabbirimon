/**
 * The lab environment must be true of every exercise on the site.
 *
 * The workbench shows three things a learner relies on: the task list,
 * the console and the objective panel. The task list is the important
 * one, because it makes a promise — a ticked box means the checker will
 * accept that requirement. So the checks here are:
 *
 *   1. the checklist is derived from the exercise's own requirement
 *      list, so it can never disagree with the checker;
 *   2. a ticked requirement really is satisfied by the answer;
 *   3. every exercise on every track produces a checklist that matches
 *      what its checker will look for;
 *   4. the words describing a requirement are readable.
 *
 * Run: node --test tests/lab-environment.test.mjs
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const root = new URL('../', import.meta.url);
const read = name => fs.readFileSync(new URL(name, root), 'utf8');

const {
  buildChecklist,
  evaluateChecklist,
  requirementMet,
  checklistState,
  describePattern,
  initLabConsole,
  initLabChecklist,
  initLabObjective
} = await import(new URL('docs/lab-environment.js', root));

const { TRACKS } = await import(new URL('docs/lab-tracks.js', root));
const { makeLanguageChecker } = await import(new URL('docs/lab-checker.js', root));

/** Every track's own data file, read from disk. */
function trackExercises(track) {
  const file = new URL('docs/data/', root);
  const candidates = [track.data, track.file, `lab-track-${track.id}.json`];
  for (const name of candidates) {
    if (!name) continue;
    const path = new URL(name, file);
    if (!fs.existsSync(path)) continue;
    const parsed = JSON.parse(fs.readFileSync(path, 'utf8'));
    const list = parsed.exercises || [];
    if (list.length) return list;
  }
  return [];
}

/* -- the pure parts ------------------------------------------------- */

test('an exercise with no requirements has an empty checklist', () => {
  assert.deepEqual(buildChecklist({}), []);
  assert.deepEqual(buildChecklist(null), []);
});

test('the checklist holds every requirement the checker will look for', () => {
  const exercise = {
    mustContain: ['return', 'host '],
    mustMatch: ['def\\s+capture_filter\\s*\\([^)]*\\)\\s*:']
  };
  const list = buildChecklist(exercise);
  assert.equal(list.length, 3);
  assert.equal(list.filter(item => item.kind === 'contain').length, 2);
  assert.equal(list.filter(item => item.kind === 'match').length, 1);
});

test('the exercises own description is used when it has one', () => {
  const exercise = {
    mustContain: ['host '],
    says: { 'host ': 'the host filter prefix' }
  };
  const [requirement] = buildChecklist(exercise);
  assert.equal(requirement.label, 'the host filter prefix');
});

test('a requirement with no description is described in words', () => {
  const exercise = { mustContain: ['return'] };
  const [requirement] = buildChecklist(exercise);
  assert.match(requirement.label, /return/);
  // The learner is not shown a regex.
  assert.doesNotMatch(requirement.label, /\\s/);
});

test('a pattern that reads as a definition is described as one', () => {
  const label = describePattern('def\\s+(\\w+)\\s*\\(');
  assert.match(label, /function definition/i);
});

test('a placeholder description is ignored in favour of the pattern', () => {
  // The generator wrote "the command that does the task" for every
  // requirement of a lot of exercises. It says nothing, so the
  // pattern describes itself instead.
  const exercise = {
    mustContain: ['sudo\\s+apt\\s+update'],
    says: { 'sudo\\s+apt\\s+update': 'the command that does the task' }
  };
  const [requirement] = buildChecklist(exercise);
  assert.doesNotMatch(requirement.label, /does the task/);
  assert.match(requirement.label, /sudo apt update/);
});

test('a description that is just the pattern again is ignored', () => {
  const exercise = {
    mustContain: ['*'],
    says: { '*': '*' }
  };
  const [requirement] = buildChecklist(exercise);
  assert.match(requirement.label, /args/);
});

test('two requirements never read the same', () => {
  // A list of rows that all say the same thing tells the learner
  // nothing, so the second one onwards is numbered.
  const exercise = { mustContain: ['kubectl', 'kubectl', 'kubectl'] };
  const list = buildChecklist(exercise);
  assert.equal(new Set(list.map(item => item.label)).size, 3);
  assert.match(list[1].label, /\(2\)$/);
  assert.match(list[2].label, /\(3\)$/);
});

test('a path is described as a path', () => {
  const label = describePattern('/etc/postgresql/12/main/pg_hba.conf');
  assert.match(label, /path/);
  assert.match(label, /pg_hba\.conf/);
});

test('a flag is described as a flag', () => {
  const label = describePattern('--image');
  assert.match(label, /flag/);
  assert.match(label, /--image/);
});

test('a command is described without its regular expression noise', () => {
  const label = describePattern('sudo\\s+apt\\s+install\\s+npm');
  assert.equal(label, 'the command `sudo apt install npm`');
});

test('a pattern that is also a JavaScript property is still described', () => {
  // `constructor` and `toString` are properties of every object, so a
  // lookup table with a prototype answers for them with the built-in
  // function rather than with a description. The label then comes back
  // as something that is not a sentence at all.
  assert.equal(describePattern('constructor'), 'the `constructor` keyword');
  assert.equal(describePattern('toString'), 'the `toString` keyword');
  assert.equal(describePattern('valueOf'), 'the `valueOf` keyword');
});

test('every requirement on every track has a label that is a sentence', () => {
  // The label is written into the page, so it has to be a string. A
  // lookup that answers with something else puts that something else in
  // front of the learner.
  let offenders = 0;
  for (const track of TRACKS) {
    for (const exercise of trackExercises(track)) {
      for (const requirement of buildChecklist(exercise)) {
        if (typeof requirement.label !== 'string' || !requirement.label.trim()) offenders++;
      }
    }
  }
  assert.equal(offenders, 0, `${offenders} requirements have no usable label`);
});

test('the checker and the task list describe a requirement the same way', () => {
  // The task list and the console both tell the learner what is
  // required. If they describe it differently, the learner reads one
  // thing on the panel and hears another in the console, and has no
  // way to know which one to trust.
  const exercise = {
    mustContain: ['return'],
    mustMatch: ['def\\s+capture_filter\\s*\\([^)]*\\)'],
    says: {
      'return': 'the word that does the task',
      'def\\s+capture_filter\\s*\\([^)]*\\)': 'the code that does the task'
    }
  };
  const checker = makeLanguageChecker({ ...exercise, language: 'python', buffer: 'js' });
  const result = checker({ js: 'def capture_filter(host):\n    return host\n' });
  assert.equal(result.ok, true, result.message);
  const labels = buildChecklist(exercise).map(requirement => requirement.label);
  for (const label of labels) {
    assert.ok(result.message.includes(label), `the console message does not mention "${label}"`);
  }
});

test('a requirement is met when the answer satisfies it', () => {
  const [contain, match] = buildChecklist({
    mustContain: ['return'],
    mustMatch: ['def\\s+\\w+']
  });
  assert.equal(requirementMet(contain, 'return "hello"'), true);
  assert.equal(requirementMet(contain, 'print("hello")'), false);
  assert.equal(requirementMet(match, 'def capture_filter(host):'), true);
  assert.equal(requirementMet(match, 'capture_filter = 1'), false);
});

test('a broken pattern is never met rather than throwing', () => {
  const requirement = { kind: 'match', pattern: '([unclosed' };
  assert.equal(requirementMet(requirement, 'anything'), false);
});

test('the evaluation marks the requirements the answer satisfies', () => {
  const exercise = { mustContain: ['return'], mustMatch: ['def\\s+\\w+'] };
  const list = evaluateChecklist(exercise, 'def solve():\n    return 1\n');
  assert.equal(list.length, 2);
  assert.equal(list.every(item => item.done), true);
});

test('the evaluation leaves the unsatisfied requirements alone', () => {
  const exercise = { mustContain: ['return'], mustMatch: ['def\\s+\\w+'] };
  const list = evaluateChecklist(exercise, 'x = 1\n');
  assert.equal(list.every(item => item.done), false);
});

test('the state says how much of the task is done', () => {
  const state = checklistState([
    { done: true },
    { done: false },
    { done: true }
  ]);
  assert.equal(state.done, 2);
  assert.equal(state.total, 3);
  assert.equal(state.complete, false);
  assert.equal(state.label, '2 of 3 done');
});

test('a finished task is complete', () => {
  const state = checklistState([{ done: true }, { done: true }]);
  assert.equal(state.complete, true);
});

test('an empty task list is not complete', () => {
  const state = checklistState([]);
  assert.equal(state.complete, false);
  assert.equal(state.total, 0);
});

/* -- the real exercises --------------------------------------------- */

test('every exercise on every track produces a checklist the checker agrees with', () => {
  let checked = 0;
  for (const track of TRACKS) {
    for (const exercise of trackExercises(track)) {
      const requirements = buildChecklist(exercise);
      // A checklist that is empty when the exercise has requirements
      // would be a silent lie, so the two must agree.
      const expected = (exercise.mustContain?.length || 0) + (exercise.mustMatch?.length || 0);
      assert.equal(
        requirements.length,
        expected,
        `${track.id} / ${exercise.id}: checklist has ${requirements.length} rows, checker has ${expected}`
      );
      for (const requirement of requirements) {
        assert.ok(requirement.label, `${track.id} / ${exercise.id}: a requirement has no label`);
        assert.ok(requirement.label.length > 0);
      }
      checked++;
    }
  }
  assert.ok(checked > 500, `only ${checked} exercises were checked`);
});

test('every requirement on every track reads differently from the others', () => {
  // A learner who cannot tell two rows apart cannot tell which one
  // they have satisfied, so the rows must all be different.
  let offenders = 0;
  for (const track of TRACKS) {
    for (const exercise of trackExercises(track)) {
      const labels = buildChecklist(exercise).map(requirement => requirement.label);
      if (new Set(labels).size !== labels.length) offenders++;
    }
  }
  assert.equal(offenders, 0, `${offenders} exercises have two rows that read the same`);
});

test('no requirement shows the learner a regular expression', () => {
  // The pattern is the checker's business. The learner is shown what
  // to look for, not how the check is written.
  const leaks = /\\[a-z]|\(\?:|\[[^\]]*[\^\]]|\{\d+,|[+*?]\(|\\s\+|\|/;
  let offenders = 0;
  const samples = [];
  for (const track of TRACKS) {
    for (const exercise of trackExercises(track)) {
      for (const requirement of buildChecklist(exercise)) {
        // A label may quote code, and code has its own punctuation.
        // What it may not have is the checker's own escape sequences.
        const body = requirement.label.replace(/ \(\d+\)$/, '');
        if (leaks.test(body) && !/^the (text|command|path|file|key|field) `/.test(body)) {
          offenders++;
          if (samples.length < 10) samples.push(`${track.id} / ${exercise.id}: ${body}`);
        }
      }
    }
  }
  assert.equal(offenders, 0, `regular expression leaked into the task list:\n${samples.join('\n')}`);
});

test('the starting code of every exercise is not already a finished answer', () => {
  // If the starter already satisfies every requirement, the exercise
  // is asking the learner to press a button.
  let offenders = 0;
  for (const track of TRACKS) {
    for (const exercise of trackExercises(track)) {
      const starter = exercise.starter?.js || exercise.starter?.html || '';
      if (!starter) continue;
      const requirements = evaluateChecklist(exercise, starter);
      if (requirements.length && requirements.every(item => item.done)) offenders++;
    }
  }
  assert.equal(offenders, 0, `${offenders} exercises are already complete in the starter`);
});

/* -- the panels ------------------------------------------------------ */

/**
 * A very small DOM.
 *
 * The site has no DOM library, and adding one for three panels would be
 * a heavier dependency than the panels are worth. This is enough of one
 * for them: an element with children, text, a dataset and a style.
 */
function fakeElement(tag = 'div') {
  const element = {
    tagName: tag,
    children: [],
    dataset: {},
    style: { setProperty() {} },
    textContent: '',
    hidden: false,
    className: '',
    append(...nodes) {
      this.children.push(...nodes);
    },
    replaceChildren(...nodes) {
      this.children = nodes;
    },
    setAttribute() {},
    querySelector() {
      return null;
    },
    querySelectorAll() {
      return [];
    },
    get firstElementChild() {
      return this.children[0] || null;
    }
  };
  return element;
}

/** The document the fake elements are created by. */
const fakeDocument = {
  createElement(tag) {
    return fakeElement(tag);
  }
};

/** A root that answers the selectors the panels use. */
function fakeRoot(map) {
  return {
    ownerDocument: fakeDocument,
    querySelector(selector) {
      return map[selector] || null;
    },
    querySelectorAll() {
      return [];
    }
  };
}

test('the console panel starts empty and keeps what it is given', () => {
  const list = fakeElement('ol');
  const empty = fakeElement('div');
  const counter = fakeElement('span');
  const panel = initLabConsole(fakeRoot({
    '[data-lab-console]': list,
    '[data-lab-terminal-empty]': empty,
    '[data-lab-console-count]': counter,
    '[data-lab-terminal]': fakeElement('div')
  }));
  assert.ok(panel);
  assert.equal(panel.entries.length, 0);
  assert.equal(empty.hidden, false);

  panel.push('error', 'Not quite yet.', 'Still needed: the return keyword');
  assert.equal(panel.entries.length, 1);
  assert.equal(list.children.length, 1);
  assert.equal(empty.hidden, true);
  assert.equal(counter.textContent, '1');

  panel.clear();
  assert.equal(panel.entries.length, 0);
  assert.equal(list.children.length, 0);
  assert.equal(empty.hidden, false);
  assert.equal(counter.textContent, '0');
});

test('the console panel is absent when the page has no console', () => {
  assert.equal(initLabConsole(fakeRoot({})), null);
});

test('the checklist panel draws one row per requirement', () => {
  const panel = fakeElement('section');
  const list = fakeElement('ol');
  const summary = fakeElement('p');
  const bar = fakeElement('div');
  const checklist = initLabChecklist(fakeRoot({
    '[data-lab-checklist]': panel,
    '[data-lab-checklist-list]': list,
    '[data-lab-checklist-summary]': summary,
    '[data-lab-checklist-bar]': bar
  }));
  assert.ok(checklist);

  const state = checklist.draw([
    { kind: 'contain', pattern: 'return', label: 'the return keyword', done: true },
    { kind: 'match', pattern: 'def\\s+\\w+', label: 'a function definition', done: false }
  ]);
  assert.equal(list.children.length, 2);
  assert.equal(summary.textContent, '1 of 2 done');
  assert.equal(bar.dataset.complete, 'false');
  assert.equal(panel.dataset.complete, 'false');
  assert.equal(state.done, 1);
});

test('the checklist panel says so when the task is finished', () => {
  const panel = fakeElement('section');
  const list = fakeElement('ol');
  const bar = fakeElement('div');
  const checklist = initLabChecklist(fakeRoot({
    '[data-lab-checklist]': panel,
    '[data-lab-checklist-list]': list,
    '[data-lab-checklist-bar]': bar
  }));
  checklist.draw([{ kind: 'contain', pattern: 'x', label: 'the x', done: true }]);
  assert.equal(bar.dataset.complete, 'true');
  assert.equal(panel.dataset.complete, 'true');
});

test('the checklist panel is absent when the page has no checklist', () => {
  assert.equal(initLabChecklist(fakeRoot({})), null);
});

test('the objective panel shows where the learner is', () => {
  const panel = fakeElement('div');
  const moduleEl = fakeElement('p');
  const chapterEl = fakeElement('p');
  const xpEl = fakeElement('span');
  const goalEl = fakeElement('p');
  const badge = fakeElement('span');
  badge.hidden = true;
  const objective = initLabObjective(fakeRoot({
    '[data-lab-objective]': panel,
    '[data-lab-objective-module]': moduleEl,
    '[data-lab-objective-chapter]': chapterEl,
    '[data-lab-objective-xp]': xpEl,
    '[data-lab-objective-goal]': goalEl,
    '[data-lab-objective-badge]': badge
  }));
  assert.ok(objective);

  objective.draw({
    module: 'The Network Path: CCNA',
    chapter: 'Networking · Switching',
    xp: 20,
    goal: 'Put ports in the right VLAN.',
    objective: 'Network fundamentals'
  });
  assert.equal(moduleEl.textContent, 'The Network Path: CCNA');
  assert.equal(chapterEl.textContent, 'Networking · Switching');
  assert.equal(xpEl.textContent, '20 XP');
  assert.equal(goalEl.textContent, 'Put ports in the right VLAN.');
  assert.equal(badge.textContent, 'Network fundamentals');
  assert.equal(badge.hidden, false);
});

test('the objective panel hides the badge when the track has no objectives', () => {
  const panel = fakeElement('div');
  const badge = fakeElement('span');
  badge.hidden = true;
  const objective = initLabObjective(fakeRoot({
    '[data-lab-objective]': panel,
    '[data-lab-objective-badge]': badge
  }));
  objective.draw({ module: 'SQL', chapter: 'Joins', xp: 20 });
  assert.equal(badge.hidden, true);
  assert.equal(panel.dataset.objective, undefined);
});
