/**
 * Write the agent guide's course section.
 *
 * The guide is the plain-text map a language model reads to work out
 * what is on the site. A track that is not in it is a track an agent
 * cannot find, so the list of tracks is generated from the course
 * index rather than typed out.
 *
 * The descriptive prose for the four original workbenches is kept in
 * this file, because it says what makes each one different. Every
 * other track gets the standard shape: what it teaches, how many
 * exercises and chapters it holds, the chapter names and where the
 * exam paper is.
 *
 * Run: node scripts/build-llms-txt.mjs
 */

import fs from 'node:fs';

const docs = new URL('../docs/', import.meta.url);
const index = JSON.parse(fs.readFileSync(new URL('data/course-index.json', docs), 'utf8'));

const SITE = 'https://imon.com.bd';

/**
 * The prose for the tracks that have a workbench of their own.
 *
 * These four are simulations rather than editors, so their shape is
 * worth describing in full.
 */
const FEATURED = {
  code: 'A browser practice lab for HTML, CSS and JavaScript. A lesson panel on the left; a workbench on the right with a file rail, editor, live preview and terminal. Every exercise has a goal, study material, exam instructions and an outcome. A correct answer pays XP and animates a coin burst. A wrong answer explains what is wrong, which file and line it is in, and how to fix it.',
  ai: 'Learn Python, machine learning and system design in a browser. The Python runs through a small teaching interpreter — a tokenizer, parser and executor, not a full runtime. It supports `def`/`return`, `if`/`elif`/`else`, `for`, `while`, lists, dictionaries, tuples, strings, common builtins and `import math`. Two browser-side learning modules extend it: a fake HTTP client for `api.example.com` (reached via `import requests` or `import http`) and an in-memory SQL engine (reached via `import sqlite3`). No account and no server are needed.',
  circuits: 'Learn electronics and signals in a workbench with a parts bin, a board you place and wire parts on, and an oscilloscope that plots the probed node over time. The simulation engine is plain JavaScript with no dependencies: modified nodal analysis solves the resistive network, and capacitors and inductors use the trapezoidal companion model so a transient tracks the real exponential to within a fraction of a percent.',
  systems: 'A browser-only simulation lab. Fourteen simulations cover IPv4 subnets, VLANs, device troubleshooting, queues, caching, cloud compute and retention, update rollout, recovery points, binary signals, sampling, model recall and resistor dividers. Each has an interactive model, prediction, worked method and local check. The labs award levels for distinct solved exercises and a badge for finishing each chapter.'
};

/** The course data file a track keeps its exercises in, when it has one. */
const DATA_FILE = {
  code: 'docs/data/lab-curriculum.json',
  ai: 'docs/data/ai-course.json',
  circuits: 'docs/data/circuits-course.json',
  'ml-engineering': 'docs/data/lab-track-ml-engineering.json',
  'llm-engineering': 'docs/data/lab-track-llm-engineering.json',
  networking: 'docs/data/lab-track-networking.json',
  support: 'docs/data/lab-track-support.json',
  sql: 'docs/data/lab-track-sql.json',
  typescript: 'docs/data/lab-track-typescript.json',
  node: 'docs/data/lab-track-node.json',
  react: 'docs/data/lab-track-react.json',
  django: 'docs/data/lab-track-django.json',
  devops: 'docs/data/lab-track-devops.json',
  python: 'docs/data/lab-track-python.json',
  mobile: 'docs/data/lab-track-mobile.json',
  php: 'docs/data/lab-track-php.json',
  java: 'docs/data/lab-track-java.json',
  'systems-c': 'docs/data/lab-track-systems-c.json',
  frontend: 'docs/data/lab-track-frontend.json',
  tooling: 'docs/data/lab-track-tooling.json',
  linux: 'docs/data/lab-track-linux.json',
  'data-engineering': 'docs/data/lab-track-data-engineering.json',
  cloud: 'docs/data/lab-track-cloud.json',
  kubernetes: 'docs/data/lab-track-kubernetes.json',
  security: 'docs/data/lab-track-security.json'
};

/** The chapter module a track keeps its study material in, when it has one. */
const CHAPTER_FILE = {
  code: 'docs/lab-chapters.js',
  ai: 'docs/ai-lab-chapters.js',
  circuits: 'docs/circuits-chapters.js',
  systems: 'docs/systems-chapters.js',
  'ml-engineering': 'docs/ml-chapters.js',
  'llm-engineering': 'docs/llm-chapters.js',
  networking: 'docs/networking-chapters.js',
  support: 'docs/support-chapters.js',
  sql: 'docs/sql-chapters.js',
  typescript: 'docs/typescript-chapters.js',
  node: 'docs/node-chapters.js',
  react: 'docs/react-chapters.js',
  django: 'docs/django-chapters.js',
  devops: 'docs/devops-chapters.js',
  python: 'docs/python-chapters.js',
  mobile: 'docs/mobile-chapters.js',
  php: 'docs/php-chapters.js',
  java: 'docs/java-chapters.js',
  'systems-c': 'docs/c-chapters.js',
  frontend: 'docs/frontend-chapters.js',
  tooling: 'docs/tooling-chapters.js',
  linux: 'docs/linux-chapters.js',
  'data-engineering': 'docs/data-engineering-chapters.js',
  cloud: 'docs/cloud-chapters.js',
  kubernetes: 'docs/kubernetes-chapters.js',
  security: 'docs/security-chapters.js'
};

/** The chapter names, in the order the track lists them. */
function chapters(course) {
  const seen = [];
  for (const exercise of course.exercises) {
    if (!seen.includes(exercise.chapter)) seen.push(exercise.chapter);
  }
  return seen;
}

/** The line for one track. */
function entry(course) {
  const names = chapters(course);
  const count = course.exercises.length;
  const title = '### [' + course.title + '](' + course.url + ')';

  const lead = FEATURED[course.id]
    ? FEATURED[course.id]
    : 'Learn ' + course.subject.toLowerCase() + ' through '
      + count + ' exercises in ' + names.length + ' '
      + (names.length === 1 ? 'chapter' : 'chapters') + ': ' + names.join('; ') + '.';

  const parts = [lead];

  const data = DATA_FILE[course.id];
  const chaptersFile = CHAPTER_FILE[course.id];
  if (data && chaptersFile) {
    parts.push('The course data lives in `' + data + '` and the study material in `' + chaptersFile + '`.');
  }
  parts.push('A practical exam paper for the track is at ' + SITE + '/exams/?track=' + course.id + '.');
  parts.push('The course quiz is at ' + course.quizUrl + '.');

  return title + '\n' + parts.join(' ');
}

/**
 * The section that replaces the hand-written track list.
 *
 * The marker comments are what the generator looks for, so the rest of
 * the guide — the prose about the site, the privacy notice, the contact
 * details — stays as it was written.
 */
const START = '<!-- TRACKS:START -->';
const END = '<!-- TRACKS:END -->';

const guide = fs.readFileSync(new URL('llms.txt', docs), 'utf8');

const block = [
  START,
  '',
  '### The courses',
  '',
  'Every course below is a track on the site: a workbench, a set of chapters, a question bank and an exam paper. The [JSON course index](https://imon.com.bd/data/course-index.json) gives the exercise id, title, brief, chapter and absolute workbench URL for each exercise in every course.',
  '',
  index.courses.map(entry).join('\n\n'),
  '',
  END
].join('\n');

if (!guide.includes(START) || !guide.includes(END)) {
  throw new Error('the track markers were not found in llms.txt');
}

const next = guide
  .replace(new RegExp(START + '[\\s\\S]*?' + END), block)
  .replace(/\n{4,}/g, '\n\n\n');

fs.writeFileSync(new URL('llms.txt', docs), next);

console.log(
  'the agent guide now lists ' + index.courses.length + ' courses, '
  + index.exerciseCount + ' exercises in all');
