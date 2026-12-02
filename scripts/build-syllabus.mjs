/**
 * Build the syllabus for every course.
 *
 * A syllabus is the plan of a course: what it covers, in what order,
 * how long each part takes, what you need to know to start, and what
 * you can do at the end.
 *
 * The chapters are read from each track's own chapter bank, so the
 * syllabus cannot drift away from the material it describes. The parts
 * a chapter bank does not carry — the prerequisites, the hours, the
 * outcome and the reading list — come from `docs/syllabus-data.js`.
 *
 * Run: node scripts/build-syllabus.mjs
 * Check: node scripts/build-syllabus.mjs --check
 */

import { studyCases } from '../docs/course-study-cases.js';
import fs from 'node:fs';
import {TRACKS} from '../docs/lab-tracks.js';
import {chapterPlacement, courseModules, orderedChapters, levels as LEVELS} from '../docs/learning-modules.js';
import {SYLLABUS_NOTES, DEFAULT_LEVEL, spreadHours} from '../docs/syllabus-data.js';
import {TRACK_CURRICULUM, toExercises} from '../docs/lab-curriculum.js';

const docs = new URL('../docs/', import.meta.url);
const origin = 'https://imon.com.bd/';
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

/**
 * The chapter bank of a track.
 *
 * A chapter module names its exports after the track, so the loader
 * looks for the conventional names and then for any export shaped like
 * a chapter bank.
 */
function chapterBank(module) {
  for (const name of ['TRACK_CHAPTERS', 'CHAPTERS']) {
    if (module[name] && typeof module[name] === 'object') return module[name];
  }
  for (const value of Object.values(module)) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) continue;
    const entries = Object.values(value);
    if (entries.length && entries.every(entry => entry && typeof entry === 'object' && typeof entry.goal === 'string')) {
      return value;
    }
  }
  return null;
}

/**
 * The course card of a track.
 *
 * The card is the summary the catalog shows: a name, a level and a
 * list of topics.
 */
function courseCard(module) {
  for (const name of ['TRACK_COURSE', 'COURSE']) {
    if (module[name] && typeof module[name].name === 'string') return module[name];
  }
  for (const [name, value] of Object.entries(module)) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) continue;
    if (typeof value.name === 'string' && typeof value.level === 'string') return value;
    if (name.toLowerCase().endsWith('course') && typeof value.name === 'string') return value;
  }
  return null;
}

/**
 * The exercises of a track, for the count each chapter carries.
 *
 * The exercises are read the way the course catalog reads them, so the
 * syllabus and the catalog always count the same thing. The four
 * original tracks do not read a `lab-track-<id>.json` file: the Code
 * Lab reads two curricula and adds the imported ones, and the AI,
 * Circuits and Systems labs read their own course files. A track whose
 * data file is still being written stays out rather than breaking the
 * build.
 */
async function exercisesFor(track) {
  // The Systems Lab is a simulation workbench, not a code editor: its
  // exercises are the models, which live in a module rather than a file.
  if (track.id === 'systems') {
    const { scenarios } = await importFresh('../docs/systems-models.js');
    return scenarios.map(scenario => ({ id: scenario.id, chapter: scenario.chapter }));
  }

  if (track.id === 'code') {
    const { allExercises, addImportedExercises } = await importFresh('../docs/lab.js');
    // The Code Lab is the built-in course plus two imported ones. The
    // imported ones have to be registered before the list is read, the
    // same way the course catalog registers them.
    addImportedExercises([
      ...toExercises(readJson('lab-curriculum')),
      ...toExercises(readJson('lab-course-w3'))
    ]);
    return allExercises();
  }

  const files = {
    ai: ['ai-course'],
    circuits: ['circuits-course']
  }[track.id] ?? [trackCurriculumFile(track.id)];

  const exercises = [];
  for (const name of files) {
    if (!name) continue;
    const payload = readJson(name);
    if (Array.isArray(payload?.exercises)) exercises.push(...payload.exercises);
  }
  return exercises;
}

/**
 * Read a data file from `docs/data/`.
 *
 * A file that is missing or malformed reads as nothing, so one broken
 * track does not stop the build of the other twenty-five.
 */
function readJson(name) {
  const file = new URL('data/' + name + '.json', docs);
  if (!fs.existsSync(file)) return null;
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return null;
  }
}

/**
 * The data file of a track.
 *
 * The registry names it. A track the registry does not name has no
 * file of its own, and the Code Lab's two curricula are handled above.
 */
function trackCurriculumFile(trackId) {
  return TRACK_CURRICULUM[trackId]
    ? TRACK_CURRICULUM[trackId].replace('./data/', '').replace('.json', '')
    : null;
}

/**
 * The chapters of a track, with the module they belong to.
 *
 * The order is the order the chapter bank holds, which is the order the
 * course teaches them.
 */
function chaptersOf(bank, track, exercises) {
  const counts = new Map();
  const ids = new Map();
  for (const exercise of exercises) {
    if (typeof exercise?.chapter === 'string') {
      counts.set(exercise.chapter, (counts.get(exercise.chapter) || 0) + 1);
      if (exercise?.id) {
        if (!ids.has(exercise.chapter)) ids.set(exercise.chapter, []);
        ids.get(exercise.chapter).push(exercise.id);
      }
    }
  }
  return orderedChapters(track.id, Object.keys(bank)).map(name => [name, bank[name]]).map(([name, chapter]) => ({
    name,
    goal: chapter.goal || '',
    outcome: chapter.outcome || '',
    exam: chapter.exam || '',
    blocks: Array.isArray(chapter.material) ? chapter.material.length : 0,
    exercises: counts.get(name) || 0,
    // The ids of the exercises in this chapter. The workbench panel
    // needs them to know when a chapter is finished: a chapter is done
    // when every one of its exercises is solved.
    exerciseIds: ids.get(name) || [],
    module: chapterPlacement(track.id, name).module,
    level: chapterPlacement(track.id, name).level
  }));
}

/**
 * The study time of a course, in hours.
 *
 * The card gives a rough figure as a sentence — "About 55 hours" — and
 * that sentence is the site's own figure for the course, so the syllabus
 * uses it. The notes give the split across modules, which is a finer
 * question: those proportions are scaled to the card's total so the
 * module breakdown and the headline figure always agree.
 */
function statedHours(card) {
  const stated = Number(String(card?.hours || '').match(/([\d.]+)\s*hour/i)?.[1]);
  return Number.isFinite(stated) && stated > 0 ? stated : 0;
}

/**
 * Split a course's study time across its modules.
 *
 * The notes price each module. When the notes add up to the course
 * total, they are used as they are. When they do not — because the
 * card's figure was revised, or because a module was added since — the
 * proportions are scaled so the modules still add up to the total the
 * course publishes.
 *
 * The split is worked out in tenths of an hour, because a course that
 * says it takes 75 hours must have modules that add up to 75 hours and
 * not to 75.1.
 */
function priceModules(modules, notes, total) {
  const priced = modules.map(module => notes.hours?.[module.name] ?? 0);
  const sum = priced.reduce((a, b) => a + b, 0);

  // Everything is counted in tenths of an hour from here on.
  const tenths = Math.round(total * 10);
  const shares = new Array(modules.length).fill(0);

  if (sum > 0) {
    // Scale the priced modules to the course total, and give any module
    // the notes do not price a share of what is left. The notes price
    // in hours and the split is counted in tenths, so the scale
    // converts one into the other.
    const scale = tenths / (sum * 10);
    let left = tenths;
    modules.forEach((module, index) => {
      if (!priced[index]) return;
      shares[index] = Math.round(priced[index] * 10 * scale);
      left -= shares[index];
    });
    if (left > 0) {
      const unpriced = modules.map((module, index) => index).filter(index => !priced[index]);
      for (const [index, share] of spreadTenths(unpriced.map(index => modules[index]), left).entries()) {
        shares[unpriced[index]] = share;
      }
    }
  } else {
    // The notes price nothing for this track, so the modules share the
    // total in proportion to how many chapters each one holds.
    const spread = spreadTenths(modules, tenths);
    spread.forEach((share, index) => { shares[index] = share; });
  }

  modules.forEach((module, index) => { module.hours = shares[index] / 10; });
}

/**
 * Share a number of tenths of an hour across some modules.
 *
 * The share is proportional to how many chapters each module holds, so
 * a module with four chapters gets four times the hours of one with a
 * single chapter.
 */
function spreadTenths(modules, tenths) {
  const weight = modules.reduce((total, module) => total + module.chapterDetail.length, 0);
  if (!weight || !modules.length) {
    const each = modules.length ? Math.floor(tenths / modules.length) : 0;
    return modules.map(() => each);
  }
  const shares = modules.map(module => Math.floor(tenths * module.chapterDetail.length / weight));
  let left = tenths - shares.reduce((a, b) => a + b, 0);
  // The remainder goes to the largest modules first, so the course
  // total is reached exactly.
  const order = modules
    .map((module, index) => index)
    .sort((a, b) => modules[b].chapterDetail.length - modules[a].chapterDetail.length);
  for (let i = 0; left > 0 && order.length; i = (i + 1) % order.length) {
    shares[order[i]] += 1;
    left -= 1;
  }
  return shares;
}

/**
 * The level a module reaches.
 *
 * The three levels run in order, and a module is named for the level a
 * reader has reached by the time they finish it.
 */
function highestLevel(chapters) {
  let level = 'Foundation';
  for (const chapter of chapters) {
    if (LEVELS.indexOf(chapter.level) > LEVELS.indexOf(level)) level = chapter.level;
  }
  return level;
}

/**
 * The course cards of a track.
 *
 * Most tracks have one. The Code Lab has three, one for each of the
 * sub-courses it grew out of, and the syllabus needs all three.
 */
function courseCards(module) {
  const cards = [];
  for (const value of Object.values(module)) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) continue;
    if (typeof value.name === 'string' && typeof value.level === 'string' && Array.isArray(value.topics)) {
      cards.push(value);
    }
  }
  return cards;
}

/**
 * Build the syllabus for one track.
 */
async function syllabusFor(track) {
  const module = await importFresh('../docs/' + track.chapters);
  const bank = chapterBank(module);
  const card = track.id === 'code' ? module.HTML_COURSE : courseCard(module);
  if (!bank) return null;

  const notes = SYLLABUS_NOTES[track.id] || {};
  const cards = track.id === 'code' ? [module.HTML_COURSE, module.CSS_COURSE, module.JS_COURSE] : courseCards(module);
  const exercises = await exercisesFor(track);
  const chapters = chaptersOf(bank, track, exercises);
  const moduleNames = courseModules(track.id, chapters.map(chapter => chapter.name));

  const modules = moduleNames.map(name => {
    const inModule = chapters.filter(chapter => chapter.module === name);
    return {
      name,
      // A module usually holds one band of chapters, but a few hold
      // chapters from two. The module is named for the level it
      // finishes at, because that is the level a reader has reached
      // by the time they leave it.
      level: highestLevel(inModule),
      hours: 0,
      chapters: inModule.map(chapter => chapter.name),
      chapterDetail: inModule
    };
  });

  // The card's figure is the course's own. A track with several cards
  // is the sum of them, because the track teaches all of them.
  const total = cards.length
    ? cards.reduce((sum, entry) => sum + statedHours(entry), 0)
    : statedHours(card);
  const budget = total || Math.round(modules.reduce((sum, module) => sum + module.chapterDetail.length * 2, 0));
  priceModules(modules, notes, budget);
  // The course's total is what the modules came to, so the headline
  // figure and the breakdown cannot drift apart.
  const hours = Math.round(modules.reduce((sum, module) => sum + module.hours, 0) * 10) / 10;

  const topics = cards.flatMap(entry => entry.topics || []);
  const tools = cards.flatMap(entry => entry.tools || []);

  return {
    id: track.id,
    title: track.title,
    subject: track.subject,
    summary: track.summary || '',
    level: notes.level || card?.level || DEFAULT_LEVEL,
    hours,
    courseName: cards.length > 1
      ? cards.map(entry => entry.name).join(' · ')
      : (card?.name || track.title),
    outcome: notes.outcome || card?.outcome || '',
    needs: card?.needs || '',
    prerequisites: notes.prerequisites || [],
    assessment: notes.assessment || '',
    materials: notes.materials || [],
    tools: tools.map(tool => ({
      name: tool.name,
      purpose: tool.purpose || '',
      url: tool.download || '',
      linkText: tool.linkText || ''
    })),
    topics,
    modules: modules.map(module => ({
      name: module.name,
      level: module.level,
      hours: module.hours,
      chapters: module.chapters.map(name => {
        const detail = module.chapterDetail.find(chapter => chapter.name === name);
        return {
          name: detail.name,
          goal: detail.goal,
          outcome: detail.outcome,
          exam: detail.exam,
          blocks: detail.blocks,
          exercises: detail.exercises,
          exerciseIds: detail.exerciseIds
        };
      })
    })),
    chapterCount: chapters.length,
    exerciseCount: exercises.length,
    url: origin + track.lab
  };
}

/**
 * Import a module freshly.
 *
 * The chapter modules are ES modules, so they are imported rather than
 * read. Each one is imported once and cached by path.
 */
const moduleCache = new Map();
async function importFresh(relative) {
  if (!moduleCache.has(relative)) {
    moduleCache.set(relative, await import(new URL(relative, import.meta.url).href));
  }
  return moduleCache.get(relative);
}

const courses = (await Promise.all(TRACKS.map(syllabusFor))).filter(Boolean);

/**
 * The syllabus as one page of HTML.
 *
 * The page is static and indexable, so the generator writes the HTML
 * alongside the JSON. Nothing is fetched at runtime.
 */
function syllabusHtml() {
  const nav = courses.map(course =>
    `<li><a href="#${course.id}"><strong>${escape(course.title)}</strong><span>${escape(course.subject)} · ${course.chapterCount} chapters</span></a></li>`
  ).join('');

  const body = courses.map(course => {
    const [topic, theory, example, question] = studyCases[course.id];
    const modules = course.modules.map(module => `
      <section class="syllabus-module">
        <header class="syllabus-module-head">
          <h3>${escape(module.name)}</h3>
          <p class="syllabus-module-facts"><span class="syllabus-badge">${escape(module.level)}</span><span class="syllabus-hours">${module.hours} hours</span></p>
        </header>
        <ol class="syllabus-chapters">
          ${module.chapters.map(chapter => `
            <li>
              <h4>${escape(chapter.name)}</h4>
              <p class="syllabus-goal">${escape(chapter.goal)}</p>
              <p class="syllabus-facts"><span>${chapter.blocks} study block${chapter.blocks === 1 ? '' : 's'}</span><span>${chapter.exercises} exercise${chapter.exercises === 1 ? '' : 's'}</span></p>
              ${chapter.outcome ? `<p class="syllabus-outcome"><strong>You can:</strong> ${escape(chapter.outcome)}</p>` : ''}
            </li>`).join('')}
        </ol>
      </section>`).join('');

    return `
    <article class="syllabus-course" id="${course.id}" aria-labelledby="syllabus-${course.id}">
      <header class="syllabus-course-head">
        <p class="syllabus-kicker">${escape(course.subject)}</p>
        <h2 id="syllabus-${course.id}">${escape(course.title)}</h2>
        <p class="syllabus-summary">${escape(course.summary)}</p>
        <p class="syllabus-facts">
          <span class="syllabus-badge">${escape(course.level)}</span>
          <span>${course.hours} hours</span>
          <span>${course.modules.length} modules</span>
          <span>${course.chapterCount} chapters</span>
          <span>${course.exerciseCount} exercises</span>
        </p>
        <details class="course-study-case"><summary>Study guide · ${escape(topic)}</summary><p>${escape(theory)}</p><p><strong>Worked example.</strong> ${escape(example)}</p><p><strong>Check your understanding.</strong> ${escape(question)}</p></details>
        <p class="syllabus-course-name">${escape(course.courseName)}</p>
        <p><a class="syllabus-start" href="${course.url.replace(origin, '')}">Start the ${escape(course.title)} →</a></p>
      </header>

      <div class="syllabus-columns">
        <section>
          <h3>Before you start</h3>
          <ul class="syllabus-list">${course.prerequisites.map(item => `<li>${escape(item)}</li>`).join('')}</ul>
          ${course.needs ? `<p class="syllabus-note">${escape(course.needs)}</p>` : ''}
        </section>
        <section>
          <h3>What you will be able to do</h3>
          <p>${escape(course.outcome)}</p>
          <h3>How the work is checked</h3>
          <p>${escape(course.assessment)}</p>
        </section>
      </div>

      ${course.materials.length || course.tools.length ? `
      <section class="syllabus-materials">
        <h3>Reading and tools</h3>
        ${course.materials.length ? `<ul class="syllabus-list">${course.materials.map(item => `<li><strong>${escape(item.name)}</strong> — ${escape(item.note)}</li>`).join('')}</ul>` : ''}
        ${course.tools.length ? `<ul class="syllabus-list syllabus-tools">${course.tools.map(tool => `<li><strong>${escape(tool.name)}</strong> — ${escape(tool.purpose)}</li>`).join('')}</ul>` : ''}
      </section>` : ''}

      <section class="syllabus-modules">
        <h3>The course, module by module</h3>
        ${modules}
      </section>
    </article>`;
  }).join('');

  const totalCourses = courses.length;
  const totalModules = courses.reduce((sum, course) => sum + course.modules.length, 0);
  const totalChapters = courses.reduce((sum, course) => sum + course.chapterCount, 0);
  const totalHours = Math.round(courses.reduce((sum, course) => sum + course.hours, 0));

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#030719">
<title>Course syllabi · IMON.world</title>
<meta name="description" content="The syllabus for every IMON course: what each one covers, in what order, how long each module takes, what you need to know before you start, and what you will be able to do at the end.">
<meta name="author" content="Sabbir Hassan Imon">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://imon.com.bd/syllabus.html">
<link rel="alternate" type="text/plain" href="https://imon.com.bd/llms.txt" title="IMON.world in plain text for language models">
<link rel="alternate" type="application/json" href="https://imon.com.bd/.well-known/agents.json" title="IMON.world machine-readable description for AI agents">
<link rel="icon" href="icon.svg" type="image/svg+xml">
<link rel="manifest" href="manifest.webmanifest">
<link rel="preload" href="fonts/press-start-2p.ttf" as="font" type="font/ttf" crossorigin>
<link rel="stylesheet" href="style.css">
<link rel="stylesheet" href="wordmark.css">
<link rel="stylesheet" href="syllabus.css">
<link rel="stylesheet" href="studio.css">
<link rel="stylesheet" href="site-public.css"><script type="module" src="site-public.js" data-public-page="syllabus"></script></head>
<body class="syllabus-page">
<a class="skip-link" href="#main">Skip to content</a>

<main class="syllabus-shell" id="main">
<div class="syllabus-head">
<p class="syllabus-kicker"><span aria-hidden="true">✦</span> IMON.WORLD · COURSE SYLLABI</p>
<h1>Every course, module by module</h1>
<p><a href="language-syllabi.html">Browse by language or technology</a></p>
<p>${totalCourses} courses, ${totalModules} modules, ${totalChapters} chapters and about ${totalHours} hours of study. Each syllabus below says what the course covers, in the order it is taught, how long each module takes, what you need to know before you start, and what you will be able to do when you finish it.</p>
<p class="syllabus-updated">THE PLANS FOR EVERY COURSE ON THE SITE</p>
</div>

<nav class="syllabus-index" aria-labelledby="index-title">
<h2 id="index-title">Jump to a course</h2>
<ul>${nav}</ul>
</nav>

<div class="syllabus-courses">
${body}
</div>

<footer class="syllabus-footer">
<p>Every course on this site is free, runs entirely in your browser, and keeps the work you write on your own machine.</p>
<p>The module and chapter lists are generated from the same course data the workbenches use, so a syllabus never disagrees with the material it describes. The hours are estimates.</p>
<a class="syllabus-back" href="./">← Back to IMON.WORLD</a>
</footer>
</main>
<nav class="site-utilities" aria-label="Site information"><a href="sitemap.html">Site map</a><a href="quests.html">Quest journal</a><a href="courses.html">Course catalog</a><a href="privacy.html">Privacy policy</a><a href="credits.html">Source credits</a><button type="button" data-open-privacy>Cookie settings</button></nav></body>
</html>
`;
}

const payload = {
  generated: new Date().toISOString().slice(0, 10),
  totals: {
    courses: courses.length,
    modules: courses.reduce((sum, course) => sum + course.modules.length, 0),
    chapters: courses.reduce((sum, course) => sum + course.chapterCount, 0),
    // The total is the sum of the courses, kept to one decimal so it
    // agrees with the per-course figures exactly. Rounding it to a
    // whole number would make the header disagree with the courses it
    // summarises.
    hours: Math.round(courses.reduce((sum, course) => sum + course.hours, 0) * 10) / 10
  },
  courses
};

const jsonPath = new URL('data/syllabus.json', docs);
const htmlPath = new URL('syllabus.html', docs);
const json = JSON.stringify(payload, null, 2) + '\n';
const html = syllabusHtml();

if (process.argv.includes('--check')) {
  const onDisk = fs.existsSync(jsonPath) ? fs.readFileSync(jsonPath, 'utf8') : '';
  const htmlOnDisk = fs.existsSync(htmlPath) ? fs.readFileSync(htmlPath, 'utf8') : '';
  if (onDisk !== json || htmlOnDisk !== html) {
    console.error('syllabus files are stale — run: node scripts/build-syllabus.mjs');
    process.exit(1);
  }
  console.log('syllabus is up to date: ' + payload.totals.courses + ' courses, ' + payload.totals.chapters + ' chapters');
} else {
  fs.writeFileSync(jsonPath, json);
  fs.writeFileSync(htmlPath, html);
  console.log('wrote ' + courses.length + ' course syllabi to data/syllabus.json and syllabus.html');
  console.log('  ' + payload.totals.modules + ' modules, ' + payload.totals.chapters + ' chapters, ' + payload.totals.hours + ' hours');
}
