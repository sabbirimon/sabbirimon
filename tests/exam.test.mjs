import test from 'node:test';
import assert from 'node:assert/strict';
import { exams, grade, review } from '../docs/exams/cases.js';
import { extraCases } from '../docs/exams/cases-extra.js';

const everyTask = () => Object.values(exams).flatMap(exam => exam.cases.flatMap(study => study.tasks));

test('every track has case studies with at least one task', () => {
  for (const [key, exam] of Object.entries(exams)) {
    assert.ok(exam.name, key + ' needs a name');
    assert.ok(exam.lab, key + ' needs a lab page');
    assert.ok(exam.cases.length >= 2, key + ' needs two linked case studies');
    for (const study of exam.cases) {
      assert.ok(study.title && study.brief, key + ' case needs a title and a brief');
      assert.ok(study.tasks.length >= 3, study.title + ' needs at least three tasks');
    }
  }
});

test('a numeric task is graded on its exact value', () => {
  const task = { skill: 'S', prompt: 'P', answer: 12, why: 'W' };
  assert.equal(grade(task, '12'), 1);
  assert.equal(grade(task, 12), 1);
  assert.equal(grade(task, ' 12 '), 1);
  assert.equal(grade(task, '12.0'), 1);
  assert.equal(grade(task, '13'), 0);
  assert.equal(grade(task, ''), 0);
  assert.equal(grade(task, null), 0);
  assert.equal(grade(task, 'twelve'), 0);
});

test('a choice task credits correct options and penalises wrong ones', () => {
  const task = { skill: 'S', prompt: 'P', options: ['a', 'b', 'c'], correct: [0, 2], why: 'W' };
  assert.equal(grade(task, [0, 2]), 1);
  assert.equal(grade(task, [0]), 0.5);
  assert.equal(grade(task, [0, 1]), 0);
  assert.equal(grade(task, [1]), 0);
  assert.equal(grade(task, []), 0);
});

test('review on a wrong numeric answer names the answer and the given value', () => {
  const task = { skill: 'S', prompt: 'P', answer: 12, why: 'W' };
  const result = review(task, '999');
  assert.equal(result.right, false);
  assert.equal(result.expected, '12');
  assert.equal(result.given, '999');
  assert.deepEqual(result.missed, ['12']);
  assert.deepEqual(result.wrong, []);
  // The option lists must exist and be empty: a numeric task has no options.
  assert.deepEqual(result.missingOptions, []);
  assert.deepEqual(result.wrongOptions, []);
});

test('review on a correct numeric answer reports no gap', () => {
  const task = { skill: 'S', prompt: 'P', answer: 12, why: 'W' };
  const result = review(task, '12');
  assert.equal(result.right, true);
  assert.deepEqual(result.missed, []);
  assert.deepEqual(result.missingOptions, []);
  assert.deepEqual(result.wrongOptions, []);
});

test('review on a choice task separates missed from wrongly picked options', () => {
  const task = { skill: 'S', prompt: 'P', options: ['a', 'b', 'c'], correct: [0, 2], why: 'W' };
  const result = review(task, [1, 2]);
  assert.equal(result.right, false);
  assert.deepEqual(result.missed, [0]);
  assert.deepEqual(result.wrong, [1]);
  assert.deepEqual(result.missingOptions, ['a']);
  assert.deepEqual(result.wrongOptions, ['b']);
  assert.equal(result.expected, 'a · c');
  assert.equal(result.given, 'b · c');
});

test('review never throws for any task with any response', () => {
  for (const task of everyTask()) {
    for (const response of [null, undefined, '', 0, 'x', [], [0], [0, 1, 2, 3], '12']) {
      const result = review(task, response);
      assert.equal(typeof result.right, 'boolean');
      assert.equal(typeof result.expected, 'string');
      assert.ok(Array.isArray(result.missingOptions));
      assert.ok(Array.isArray(result.wrongOptions));
    }
  }
});

test('a choice task names its options and marks the right ones', () => {
  for (const task of everyTask()) {
    if (!task.options) continue;
    assert.ok(task.options.length >= 2, task.prompt + ' needs at least two options');
    assert.ok(task.correct.length >= 1, task.prompt + ' needs a correct option');
    for (const index of task.correct) {
      assert.ok(index >= 0 && index < task.options.length, task.prompt + ' points at a missing option');
    }
    // No repeated option, so the learner is never shown the same choice twice.
    assert.equal(new Set(task.options).size, task.options.length, task.prompt + ' repeats an option');
  }
});

test('every task explains why the answer is the answer', () => {
  for (const task of everyTask()) {
    assert.ok(task.why && task.why.length > 10, task.prompt + ' needs an explanation');
    assert.ok(task.skill, task.prompt + ' needs a skill name');
  }
});

test('a blank answer is never right, even when the answer is zero', () => {
  // An empty string reads as the number zero, so a task whose answer is
  // zero would otherwise be marked right by a blank response.
  const task = { skill: 'S', prompt: 'P', answer: 0, why: 'W' };
  assert.equal(grade(task, ''), 0);
  assert.equal(grade(task, '   '), 0);
  assert.equal(grade(task, null), 0);
  assert.equal(review(task, '').right, false);
  assert.equal(review(task, '   ').right, false);
  assert.equal(review(task, '0').right, true);
});

test('the deeper case studies are merged into their papers', () => {
  // The deeper bank lives in its own module so the generator can rewrite
  // it. It has to reach the papers, or the learner never sees it.
  const extra = Object.values(extraCases).flat();
  assert.ok(extra.length >= 40, 'the deeper bank needs the case studies');
  for (const entry of extra) {
    const paper = Object.values(exams).find(exam => exam.cases.includes(entry));
    assert.ok(paper, entry.title + ' was not merged into a paper');
  }
});

test('the deeper case studies are graded like the older ones', () => {
  for (const entry of Object.values(extraCases).flat()) {
    for (const task of entry.tasks) {
      if (task.options) {
        assert.equal(grade(task, task.correct), 1, entry.title + ' :: ' + task.skill);
        assert.equal(review(task, []).right, false, entry.title + ' :: ' + task.skill);
      } else {
        assert.equal(grade(task, String(task.answer)), 1, entry.title + ' :: ' + task.skill);
        assert.equal(review(task, '').right, false, entry.title + ' :: ' + task.skill);
        assert.equal(review(task, String(task.answer)).right, true, entry.title + ' :: ' + task.skill);
      }
    }
  }
});
