/**
 * Count the case studies and tasks in the exam papers.
 *
 * The papers are the merged view, so this is what a learner actually
 * sees: the number of cases per paper and the number of graded tasks.
 */

import { exams } from '../docs/exams/cases.js';

let totalCases = 0;
let totalTasks = 0;
let problems = 0;

for (const [track, paper] of Object.entries(exams)) {
  const tasks = paper.cases.flatMap((entry) => entry.tasks || []);
  totalCases += paper.cases.length;
  totalTasks += tasks.length;

  const bad = tasks.filter((task) => {
    if (!task.skill) return true;
    if (!task.why || task.why.length <= 10) return true;
    if (task.options) {
      if (!Array.isArray(task.options)) return true;
      if (task.options.length < 2) return true;
      if (new Set(task.options).size !== task.options.length) return true;
      const correct = Array.isArray(task.correct) ? task.correct : [task.correct];
      if (!correct.length) return true;
      return correct.some((index) => !Number.isInteger(index) || index < 0 || index >= task.options.length);
    }
    return !Number.isFinite(task.answer);
  });

  if (bad.length) {
    problems += bad.length;
    console.log(`${track}: ${bad.length} malformed tasks`);
  }

  console.log(`${track.padEnd(12)} ${String(paper.cases.length).padStart(3)} cases  ${String(tasks.length).padStart(4)} tasks`);
}

console.log(`\ntotal: ${totalCases} cases, ${totalTasks} tasks, ${problems} malformed`);
