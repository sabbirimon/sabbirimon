/**
 * Build the chapter modules for the seven tracks that had none.
 *
 * The tracks are registered in `docs/lab-tracks.js` and each one names a
 * chapter module in its `chapters` key. Until now fifteen of them named
 * a file that was never written, so the study panel on those pages
 * rendered empty.
 *
 * This script writes seven of them: SQL, TypeScript, Node.js, React,
 * Django, PHP and Frontend. The content lives in the `chapters-*.mjs`
 * files beside this one, as literal data, and this script turns that
 * data into a module the browser can import.
 *
 * Run: node scripts/build-chapters-batch1.mjs
 *
 * The chapter names are the ones the exercises use, character for
 * character, so a change to a name in the data file has to be made here
 * too. The script checks that every name in the data file is present and
 * refuses to write a module that would leave an exercise without
 * material.
 */

import { writeChapterModule } from './chapter-bank-lib.mjs';

import { SQL_COURSE, SQL_CHAPTERS } from './chapters-sql.mjs';
import { TYPESCRIPT_COURSE, TYPESCRIPT_CHAPTERS } from './chapters-typescript.mjs';
import { NODE_COURSE, NODE_CHAPTERS } from './chapters-node.mjs';
import { REACT_COURSE, REACT_CHAPTERS } from './chapters-react.mjs';
import { DJANGO_COURSE, DJANGO_CHAPTERS } from './chapters-django.mjs';
import { PHP_COURSE, PHP_CHAPTERS } from './chapters-php.mjs';
import { FRONTEND_COURSE, FRONTEND_CHAPTERS } from './chapters-frontend.mjs';

/**
 * The seven tracks, with the file each one writes and the data file the
 * chapter names are checked against.
 */
const TRACKS = [
  {
    track: 'sql',
    file: 'sql-chapters.js',
    data: 'data/lab-track-sql.json',
    title: 'SQL Lab',
    summary: 'The SQL path in three chapters: the two databases the exercises run\n * against, and the replication that keeps one of them available.',
    course: SQL_COURSE,
    chapters: SQL_CHAPTERS
  },
  {
    track: 'typescript',
    file: 'typescript-chapters.js',
    data: 'data/lab-track-typescript.json',
    title: 'TypeScript Lab',
    summary: 'The TypeScript path in seven chapters, following the shape of the\n * language: what the compiler adds, the types, the generics, the classes,\n * the functions, the modules and the async model.',
    course: TYPESCRIPT_COURSE,
    chapters: TYPESCRIPT_CHAPTERS
  },
  {
    track: 'node',
    file: 'node-chapters.js',
    data: 'data/lab-track-node.json',
    title: 'Node.js Lab',
    summary: 'The Node.js path, with the chapters the exercises use: the runtime\n * and its server, the packages in node_modules, and the harvested Go,\n * ORM, framework, algorithm and full stack labs.',
    course: NODE_COURSE,
    chapters: NODE_CHAPTERS
  },
  {
    track: 'react',
    file: 'react-chapters.js',
    data: 'data/lab-track-react.json',
    title: 'React Lab',
    summary: 'The React path in twelve chapters, from a single component through\n * state, forms, lists and the hooks, and on to the choices about where\n * state lives.',
    course: REACT_COURSE,
    chapters: REACT_CHAPTERS
  },
  {
    track: 'django',
    file: 'django-chapters.js',
    data: 'data/lab-track-django.json',
    title: 'Django Lab',
    summary: 'The Django path in twelve chapters: the project, the apps, the models,\n * the ORM, the admin, the forms, the views, the templates, the URLs, the\n * middleware, the testing and the REST framework.',
    course: DJANGO_COURSE,
    chapters: DJANGO_CHAPTERS
  },
  {
    track: 'php',
    file: 'php-chapters.js',
    data: 'data/lab-track-php.json',
    title: 'PHP Lab',
    summary: 'The PHP path in eleven chapters, from the syntax through the arrays,\n * the functions and the superglobals, to the sessions, the files, the\n * databases and the classes.',
    course: PHP_COURSE,
    chapters: PHP_CHAPTERS
  },
  {
    track: 'frontend',
    file: 'frontend-chapters.js',
    data: 'data/lab-track-frontend.json',
    title: 'Frontend Lab',
    summary: 'The Frontend path in eight chapters: Bootstrap and Tailwind for the\n * layout, Sass for the stylesheet language, jQuery for the older code, and\n * the browser APIs, the build tools, the modern CSS and the forms.',
    course: FRONTEND_COURSE,
    chapters: FRONTEND_CHAPTERS
  }
];

const root = new URL('../docs/', import.meta.url);

/**
 * The chapter names the exercises of one track use.
 */
async function chapterNames(dataFile) {
  const { readFile } = await import('node:fs/promises');
  const payload = JSON.parse(await readFile(new URL(dataFile, root), 'utf8'));
  return [...new Set((payload.exercises || []).map(exercise => exercise.chapter))];
}

/**
 * Check that a chapter entry has everything the study panel reads.
 */
function checkEntry(name, entry) {
  const problems = [];
  if (!entry || typeof entry !== 'object') return [`${name} is not an object`];
  if (typeof entry.goal !== 'string' || !entry.goal.trim()) problems.push(`${name} has no goal`);
  if (!Array.isArray(entry.material) || !entry.material.length) {
    problems.push(`${name} has no material`);
  } else {
    entry.material.forEach((block, index) => {
      if (!block || typeof block !== 'object') {
        problems.push(`${name} material ${index} is not an object`);
        return;
      }
      for (const key of ['title', 'body', 'code']) {
        if (typeof block[key] !== 'string' || !block[key].trim()) {
          problems.push(`${name} material ${index} has no ${key}`);
        }
      }
    });
  }
  if (typeof entry.exam !== 'string' || !entry.exam.trim()) problems.push(`${name} has no exam`);
  if (typeof entry.outcome !== 'string' || !entry.outcome.trim()) problems.push(`${name} has no outcome`);
  return problems;
}

let failures = 0;

for (const track of TRACKS) {
  const wanted = await chapterNames(track.data);
  const have = Object.keys(track.chapters);

  const missing = wanted.filter(name => !have.includes(name));
  const extra = have.filter(name => !wanted.includes(name));
  const problems = have.flatMap(name => checkEntry(name, track.chapters[name]));

  if (missing.length) {
    failures++;
    console.error(`${track.track}: these exercise chapters have no material: ${missing.join(', ')}`);
  }
  if (extra.length) {
    failures++;
    console.error(`${track.track}: these chapters have no exercise: ${extra.join(', ')}`);
  }
  if (problems.length) {
    failures++;
    console.error(`${track.track}: ${problems.join('; ')}`);
  }
  if (missing.length || extra.length || problems.length) continue;

  const result = writeChapterModule({
    file: track.file,
    title: track.title,
    summary: track.summary,
    course: track.course,
    chapters: track.chapters
  });

  console.log(
    `${track.track.padEnd(11)} -> docs/${result.file}  ${result.chapters} chapters, ` +
    `${wanted.length} exercise chapters, all covered`
  );
}

if (failures) {
  console.error('\nNothing was written for the tracks that failed the check.');
  process.exit(1);
}
