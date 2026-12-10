/**
 * Build the source credits.
 *
 * The site publishes exercises adapted from other people's material,
 * written from published exam objectives, and written for this site.
 * A reader is entitled to know which is which, and to know the licence
 * that comes with it.
 *
 * This walks the same exercise lists the course catalog walks, asks
 * `docs/credits-data.js` which family each exercise belongs to, and
 * writes two files: the machine-readable list and the page that shows
 * it. Both are generated, so the counts on the page cannot drift away
 * from the courses that are actually published.
 *
 * Run: node scripts/build-credits.mjs
 *      node scripts/build-credits.mjs --check
 */

import fs from 'node:fs';
import { allExercises, addImportedExercises } from '../docs/lab.js';
import { toExercises, TRACK_CURRICULUM } from '../docs/lab-curriculum.js';
import { scenarios } from '../docs/systems-models.js';
import { TRACKS } from '../docs/lab-tracks.js';
import { SOURCE_FAMILIES, QUIZ_SOURCE, LICENSE_TEXTS, familyFor } from '../docs/credits-data.js';
import { IMPORT_SOURCES } from '../docs/import-sources.js';

const docs = new URL('../docs/', import.meta.url);
const read = name => JSON.parse(fs.readFileSync(new URL('data/' + name + '.json', docs), 'utf8'));
const escape = value => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;');

// The Code Lab holds its exercises in the two curriculum files.
addImportedExercises([...toExercises(read('lab-curriculum')), ...toExercises(read('lab-course-w3'))]);

/**
 * The exercises of one track, with the attribution of the file they
 * live in.
 *
 * The file-level source and licence matter: the exercises that carry
 * no attribution of their own inherit it from the file.
 */
function exercisesFor(track) {
  if (track.id === 'code') {
    // The Code Lab is the taster course plus the two imported files.
    // The taster exercises are written for this site, so they carry
    // no attribution of their own and fall to the original family.
    const files = ['lab-curriculum', 'lab-course-w3'];
    const out = [];
    for (const file of files) {
      const payload = read(file);
      for (const exercise of toExercises(payload)) {
        out.push({
          exercise,
          fileSource: typeof payload.source === 'string' ? payload.source : '',
          fileLicense: typeof payload.license === 'string' ? payload.license : ''
        });
      }
    }
    // The built-in exercises come last, in the order the lab shows.
    for (const exercise of allExercises()) {
      if (out.some(entry => entry.exercise.id === exercise.id)) continue;
      out.push({ exercise, fileSource: '', fileLicense: '' });
    }
    return out;
  }
  if (track.id === 'ai') {
    const payload = read('ai-course');
    return payload.exercises.map(exercise => ({
      exercise,
      fileSource: typeof payload.source === 'string' ? payload.source : '',
      fileLicense: typeof payload.license === 'string' ? payload.license : ''
    }));
  }
  if (track.id === 'circuits') {
    const payload = read('circuits-course');
    return payload.exercises.map(exercise => ({
      exercise,
      fileSource: typeof payload.source === 'string' ? payload.source : '',
      fileLicense: typeof payload.license === 'string' ? payload.license : ''
    }));
  }
  if (track.id === 'systems') {
    // The systems track is a set of scenarios, not a data file.
    return scenarios.map(exercise => ({ exercise, fileSource: '', fileLicense: '' }));
  }

  const file = TRACK_CURRICULUM[track.id];
  if (!file) return [];
  const path = new URL(file.replace('./data/', 'data/'), docs);
  if (!fs.existsSync(path)) return [];
  const payload = JSON.parse(fs.readFileSync(path, 'utf8'));
  return (payload.exercises || []).map(exercise => ({
    exercise,
    fileSource: typeof payload.source === 'string' ? payload.source : '',
    fileLicense: typeof payload.license === 'string' ? payload.license : ''
  }));
}

// -----------------------------------------------------------------------
// The tally.
// -----------------------------------------------------------------------

/** family id → { courses: Map(course id → count), subtopics: Set } */
const tally = new Map();

let total = 0;

for (const track of TRACKS) {
  const entries = exercisesFor(track);
  if (!entries.length) continue;

  for (const { exercise, fileSource } of entries) {
    const id = familyFor(exercise.origin, exercise.source, fileSource);
    if (!tally.has(id)) {
      tally.set(id, { courses: new Map(), subtopics: new Set() });
    }
    const bucket = tally.get(id);

    bucket.courses.set(track.id, (bucket.courses.get(track.id) || 0) + 1);

    // The IMON Labs collection names its topic in the origin string.
    const topic = /Adapted from the IMON Labs collection,\s*(.+)$/.exec(exercise.origin || '');
    if (topic) bucket.subtopics.add(topic[1].trim());

    total += 1;
  }
}

const titleOf = id => TRACKS.find(track => track.id === id)?.title || id;

const families = SOURCE_FAMILIES
  .filter(candidate => tally.has(candidate.id))
  .map(candidate => {
    const bucket = tally.get(candidate.id);
    const count = [...bucket.courses.values()].reduce((sum, value) => sum + value, 0);
    return {
      id: candidate.id,
      name: candidate.name,
      detail: candidate.detail,
      url: candidate.url || '',
      license: candidate.license || '',
      licenseUrl: candidate.licenseUrl || '',
      trademark: Boolean(candidate.trademark),
      count,
      courses: [...bucket.courses.entries()]
        .sort((a, b) => b[1] - a[1])
        .map(([id, n]) => ({ id, title: titleOf(id), count: n })),
      subtopics: [...bucket.subtopics].sort()
    };
  });

const data = {
  totals: {
    exercises: total,
    families: families.length
  },
  families,
  other: [
    {
      id: QUIZ_SOURCE.id,
      name: QUIZ_SOURCE.name,
      detail: QUIZ_SOURCE.detail,
      url: QUIZ_SOURCE.url,
      license: QUIZ_SOURCE.license,
      licenseUrl: QUIZ_SOURCE.licenseUrl
    },
    // The sources the import pipeline may draw from. They are named
    // here because the pipeline is part of the site: it is how
    // material is brought in, and a reader entitled to know where the
    // material came from is entitled to know what is on the list.
    ...IMPORT_SOURCES.map(source => ({
      id: source.id,
      name: source.name,
      detail: source.note,
      url: source.url,
      license: source.license,
      licenseUrl: source.licenseUrl
    })),
    {
      id: 'ticket-rush',
      name: 'Ticket Rush (IT Help Desk Simulator & Mini Games)',
      detail: 'Interactive 6-chapter Tier 1 IT help desk simulation (132 tickets across Orientation, Account Admin, Onboarding Week, Troubleshooting, Email & Calendar, and Review Day) plus 5 IT mini games, originally created by AmirHussein Akhwand and ported to imon.com.bd/ticket-rush/.',
      url: 'https://ticketrushgame.com/',
      license: '',
      licenseUrl: ''
    }
  ],
  licenseTexts: LICENSE_TEXTS
};

/**
 * Write a generated file, or check it.
 *
 * With `--check` the file on disk has to be exactly what would be
 * written. That is what proves the credits page cannot drift away from
 * the courses that are actually published.
 */
const CHECK = process.argv.includes('--check');

function write(name, content) {
  const url = new URL(name, docs);
  if (CHECK) {
    const onDisk = fs.existsSync(url) ? fs.readFileSync(url, 'utf8') : '';
    if (onDisk !== content) throw Error('Stale credits. Run node scripts/build-credits.mjs');
    return;
  }
  fs.writeFileSync(url, content);
}

write('data/credits.json', JSON.stringify(data, null, 2) + '\n');

// -----------------------------------------------------------------------
// The page.
// -----------------------------------------------------------------------
const row = family => `      <tr>
        <th scope="row">${escape(family.name)}${family.trademark ? '<span class="credits-flag">Exam objectives</span>' : ''}</th>
        <td>${escape(family.detail)}</td>
        <td class="credits-count">${family.count}</td>
        <td>${family.courses.map(course => `${escape(course.title)} (${course.count})`).join('<br>')}</td>
        <td>${family.license ? escape(family.license) : '—'}</td>
      </tr>`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#030719">
<title>Source credits · IMON.world</title>
<meta name="description" content="Where the course material on IMON.world came from: every source family, the licence that comes with it, and how many exercises each one covers.">
<meta name="author" content="Sabbir Hassan Imon">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://imon.com.bd/credits.html">
<link rel="alternate" type="text/plain" href="https://imon.com.bd/llms.txt" title="IMON.world in plain text for language models">
<link rel="alternate" type="application/json" href="https://imon.com.bd/.well-known/agents.json" title="IMON.world machine-readable description for AI agents">
<link rel="icon" href="icon.svg" type="image/svg+xml">
<link rel="manifest" href="manifest.webmanifest">
<link rel="preload" href="fonts/press-start-2p.ttf" as="font" type="font/ttf" crossorigin>
<link rel="stylesheet" href="style.css">
<link rel="stylesheet" href="wordmark.css">
<link rel="stylesheet" href="credits.css">
<link rel="stylesheet" href="studio.css">
<link rel="stylesheet" href="site-public.css"><script type="module" src="site-public.js" data-public-page="credits"></script></head>
<body class="credits-page">
<a class="skip-link" href="#main">Skip to content</a>

<main class="credits-shell" id="main">
<div class="credits-head">
<p class="credits-kicker"><span aria-hidden="true">✦</span> IMON.WORLD · SOURCE CREDITS</p>
<h1>Where the material came from</h1>
<p>Every exercise on this site is either adapted from someone else's work, written from published exam objectives, or written for this site. This page says which is which, and what licence comes with it.</p>
<p class="credits-updated">${data.totals.exercises} EXERCISES · ${data.totals.families} SOURCE FAMILIES</p>
</div>

<section class="credits-summary" aria-labelledby="summary-title">
<h2 id="summary-title">The short version</h2>
<ul>
<li><strong>Most of the material was adapted from the IMON Labs collection</strong>, a set of labs across Kubernetes, Docker, Terraform, AWS, MLOps, Postgres, Redis and more. Each was rewritten here as a browser exercise with a brief, a starter file and a checker.</li>
<li><strong>The networking and hardware tracks were written from published exam objectives</strong> — the Cisco CCNA 200-301 and the CompTIA A+ 220-1201/220-1202. Those objectives are the basis of the material, and the vendor names are trademarks.</li>
<li><strong>The rest was written for this site</strong>, following the topic lists published by w3schools and containerlab.dev, and against the MIT-licensed Codédex course repositories.</li>
<li><strong>A small number of exercises come from places that publish their own licence text</strong> — Exercism, the MDN Learning Area, the Kubernetes documentation and the OpenSSF course material. Each text is on this site, linked below.</li>
<li><strong>Material may also be imported</strong> from the open sources listed further down. Every source on that list publishes a licence this site can honour, and the pipeline refuses anything whose licence it cannot.</li>
</ul>
</section>

<section class="credits-section" aria-labelledby="families-title">
<h2 id="families-title">Every source, side by side</h2>
<p class="credits-lede">The counts are the number of published exercises in each family. They are generated from the same course data the site serves, so they cannot drift away from what is actually published.</p>
<div class="credits-table-wrap">
<table class="credits-table">
<caption>Sources of the ${data.totals.exercises} exercises on imon.com.bd</caption>
<thead>
<tr><th scope="col">Source</th><th scope="col">What it covers</th><th scope="col">Exercises</th><th scope="col">Courses</th><th scope="col">Licence</th></tr>
</thead>
<tbody>
${families.map(row).join('\n')}
</tbody>
</table>
</div>
</section>

<section class="credits-section" aria-labelledby="other-title">
<h2 id="other-title">Other material on the site</h2>
<p class="credits-lede">The quiz bank, and the open sources the import pipeline is allowed to draw from. Every source on that list publishes a licence this site can honour; anything whose licence it cannot, the pipeline refuses.</p>
${data.other.map(item => `<div class="credits-other">
<h3>${escape(item.name)}</h3>
<p>${escape(item.detail)}</p>
<p class="credits-note">Licence: ${item.license ? `<a href="${escape(item.licenseUrl)}" target="_blank" rel="noopener noreferrer">${escape(item.license)}</a>` : '—'}${item.url ? ' · <a href="' + escape(item.url) + '" target="_blank" rel="noopener noreferrer">' + escape(item.url) + ' ↗</a>' : ''}</p>
</div>`).join('\n')}
</section>

<section class="credits-section" aria-labelledby="licences-title">
<h2 id="licences-title">Licence texts</h2>
<p class="credits-lede">Where a source publishes its licence as a document, that document is on this site rather than only linked, so the terms travel with the material.</p>
<ul class="credits-list">
${data.licenseTexts.map(item => `<li><a href="${escape(item.path)}">${escape(item.label)}</a></li>`).join('\n')}
</ul>
</section>

<section class="credits-section" aria-labelledby="trademark-title">
<h2 id="trademark-title">A note on the exam objectives</h2>
<p class="credits-lede">Two of the tracks are built on published exam objectives. The objectives are the basis of the teaching material, but they are not licensed content, and this site is not affiliated with the vendors who publish them.</p>
<p>Cisco and CompTIA are trademarks of their respective owners. The exercises written from their published objectives are original teaching material on this site. No vendor has reviewed, endorsed or sponsored them, and no vendor should be contacted about the content of this site.</p>
</section>

<section class="credits-section" aria-labelledby="question-title">
<h2 id="question-title">Questions</h2>
<p class="credits-lede">If something here is wrong, or an exercise of yours is credited to the wrong place, that is worth knowing and is welcome to be pointed out.</p>
<div class="credits-contact">
<a href="https://www.linkedin.com/in/sabbirimon" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
<a href="https://github.com/sabbirimon" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
<a href="https://www.facebook.com/mr.sabbirimon/" target="_blank" rel="noopener noreferrer">Facebook ↗</a>
<a href="https://youtube.com/@sabbirimon" target="_blank" rel="noopener noreferrer">YouTube ↗</a>
</div>
</section>

<footer class="credits-footer">
<p>Every exercise on this site runs entirely in your browser. Nothing you write in a workbench leaves your device.</p>
<p>Maintained by hand by Sabbir Hassan Imon. The counts on this page are generated from the published course data.</p>
<a class="credits-back" href="./">← Back to IMON.WORLD</a>
</footer>
</main>
<nav class="site-utilities" aria-label="Site information"><a href="sitemap.html">Site map</a><a href="quests.html">Quest journal</a><a href="privacy.html">Privacy policy</a><a href="credits.html">Source credits</a><button type="button" data-open-privacy>Cookie settings</button></nav></body>
</html>
`;

write('credits.html', html);

console.log(
  'the credits now name ' + data.totals.families + ' source families covering '
  + data.totals.exercises + ' exercises'
);
