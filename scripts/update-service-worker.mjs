/**
 * Add the track files to the service worker's precache list.
 *
 * Run: node scripts/update-service-worker.mjs
 *
 * The list is derived from the track registry and the curriculum map so
 * that a new track is picked up here the moment it is declared, rather
 * than having to be remembered in two places.
 */

import fs from 'node:fs';
import path from 'node:path';

const root = new URL('../', import.meta.url);
const swPath = new URL('docs/sw.js', root);
const source = fs.readFileSync(swPath, 'utf8');

/** The files every track needs: the page, its chapters and its data. */
const trackFiles = () => {
  const registry = fs.readFileSync(new URL('docs/lab-tracks.js', root), 'utf8');
  const curriculum = fs.readFileSync(new URL('docs/lab-curriculum.js', root), 'utf8');

  const files = new Set();

  // Every track page and its chapter module.
  for (const match of registry.matchAll(/lab:\s*'([^']+)'/g)) files.add(match[1]);
  for (const match of registry.matchAll(/chapters:\s*'([^']+)'/g)) files.add(match[1]);

  // The cover of every track. The catalog and the exam page both show
  // one, and the exam page shows it for the track being examined, so
  // offline the picture has to be there too. The Systems Lab uses a
  // scene rather than a track cover.
  for (const match of registry.matchAll(/id:\s*'([^']+)'/g)) {
    files.add('art/lab-' + match[1] + '.webp');
  }

  // Every track data file named in the curriculum map.
  for (const match of curriculum.matchAll(/'\.\/data\/(lab-track-[a-z0-9-]+\.json)'/g)) {
    files.add('data/' + match[1]);
  }

  // The shared track workbench.
  files.add('track-lab.js');
  files.add('track-lab.html');

  // The module that draws the lab panels — the task checklist, the
  // console and the objective sidebar. The workbench imports it, so
  // without it the panels are missing offline and the page is not a
  // lab any more.
  files.add('lab-environment.js');

  // The shared progress and export modules. Every track page reads the
  // first, and the progress page reads both.
  files.add('progress-store.js');
  files.add('learning-export.js');
  files.add('progress.html');

  // The client for the edge API. The workbench imports it, so it has
  // to be in the precache or the import fails when the site is
  // offline and the whole workbench stops.
  files.add('edge-api.js');

  // The module that registers the offline cache. The homepage and every
  // track page import it, so without it a reader who lands on a course
  // page directly never gets the cache and keeps running against an old
  // copy of the site.
  files.add('service-worker.js');

  // The build version. The workbench writes it into the address of every
  // module it imports, so a new build is a new module and a browser
  // that kept the old copy cannot serve it again.
  files.add('build-version.js');

  // The chart renderer, its styles and the data every track draws from.
  files.add('course-charts.js');
  files.add('course-charts.css');
  files.add('course-charts-data.js');

  // The video renderer and its styles. A chapter can carry a video, and
  // the module that draws it is imported at runtime rather than named in
  // the page, so without it a chapter that carries a video loses it
  // offline.
  files.add('course-video.js');
  files.add('course-video.css');

  // The Systems Lab draws its chapter material through a module of its
  // own, because the workbench is a simulation rather than an editor.
  files.add('systems-chapters-ui.js');

  // The exam blueprint the networking track is tagged with. Both the
  // chapter module and the workbench import it, so it has to be in the
  // precache or the objective labels are missing offline.
  files.add('networking-blueprint.js');

  // The AWS VPC simulator. It is a page of its own rather than a track,
  // so it is named here. The three files are the page, its styles and
  // its model.
  files.add('aws-sim.html');
  files.add('aws-sim.css');
  files.add('aws-sim.js');

  // The track registry and the language checker. Both are imported at
  // runtime rather than named in the page, so the checker cannot see
  // them, and without the first every track page loses its lessons
  // offline.
  files.add('lab-tracks.js');
  files.add('lab-checker.js');

  // The library page and its script. The site links to the page, so
  // offline it has to be there.
  files.add('library.html');
  files.add('library.js');

  // The page that catches the old AI engineering address. The course
  // was split into two, and a bookmark still carries the old name, so
  // the page that redirects a reader has to be reachable offline too.
  files.add('ai-engineering.html');

  // The search over the course material. The page, its script, its
  // styles and the index it reads. The index is a megabyte, but it is
  // the one file that makes every chapter on the site findable.
  files.add('search.html');
  files.add('search.js');
  files.add('course-search.js');
  files.add('course-search.css');
  files.add('data/search-index.json');

  // The two project pages that live in their own directory. The
  // directory prefix alone is not enough: a request for the page has
  // to match the cached index file, not the directory listing.
  for (const page of ['meshlit/index.html', 'hyperl/index.html']) {
    files.add(page);
  }

  // The field recordings. The page builds the address of each clip at
  // runtime, so the files have to be named here.
  files.add('sounds/');
  files.add('sounds/index.html');
  files.add('sounds/listen.js');
  files.add('sounds/sounds.css');
  for (const clip of fs.readdirSync(new URL('docs/sounds/', root))) {
    if (clip.endsWith('.mp3')) files.add('sounds/' + clip);
  }

  // Ticket Rush: all 6 chapters, 132 tickets, 5 mini games, and its local audio/images.
  files.add('ticket-rush/');
  files.add('ticket-rush/index.html');
  files.add('ticket-rush/ticket-rush.css');
  files.add('ticket-rush/ticket-rush.js');
  for (const clip of fs.readdirSync(new URL('docs/ticket-rush/audio/', root))) {
    if (clip.endsWith('.mp3')) files.add('ticket-rush/audio/' + clip);
  }
  for (const img of fs.readdirSync(new URL('docs/ticket-rush/img/', root))) {
    if (/\.(png|jpg|jpeg|webp)$/i.test(img)) files.add('ticket-rush/img/' + img);
  }

  // The licence texts. The credits page links to each of them, so a
  // reader who is offline and follows one of those links should find
  // the text rather than a failure. The list is read from the credits
  // data rather than written here, so a licence text added to the
  // credits page is cached without anyone remembering to add it twice.
  const credits = fs.readFileSync(new URL('docs/credits-data.js', root), 'utf8');
  for (const match of credits.matchAll(/path:\s*'(data\/[a-z0-9-]+\.txt)'/g)) {
    files.add(match[1]);
  }

  return [...files];
};

const docs = new URL('docs/', root);
const NEW = trackFiles();

/*
 * The version is written in two places: the offline cache is named after
 * it, and the workbench writes it into the address of every module it
 * imports. When the two disagree the workbench asks for modules under one
 * version and the cache keeps them under another, so a reader gets the
 * old file back after a deploy. The deployment writes both at once; this
 * keeps them in step locally too.
 */
const versionOf = (file, pattern) => {
  const match = fs.readFileSync(new URL(file, docs), 'utf8').match(pattern);
  return match ? match[1] : null;
};

const swVersion = versionOf('sw.js', /const VERSION\s*=\s*['"]([^'"]+)['"]/);
const buildVersion = versionOf('build-version.js', /export const BUILD_VERSION\s*=\s*['"]([^'"]+)['"]/);

if (swVersion && buildVersion && swVersion !== buildVersion) {
  console.log('the offline cache is named ' + swVersion + ' but the workbench asks for ' + buildVersion + '; the cache was renamed to match');
  fs.writeFileSync(
    new URL('sw.js', docs),
    fs.readFileSync(new URL('sw.js', docs), 'utf8').replace(
      /const VERSION\s*=\s*['"][^'"]+['"]/,
      "const VERSION = '" + buildVersion + "'"
    )
  );
}

// The file is read again here, because the version fix above wrote to
// it. The copy read at the top of this script is the one the FILES
// list is rebuilt from, and using the stale copy would put the old
// version back — a run that renamed the cache and added a file at the
// same time would end with the old name on a new list.
const current = fs.readFileSync(swPath, 'utf8');

// A file that is listed but not on disk makes the whole precache fail,
// so a name that does not exist is never added.
const absent = NEW.filter(file => !fs.existsSync(new URL(file, docs)));
if (absent.length) {
  console.log('these files are not on disk yet and were skipped: ' + absent.join(', '));
}

const wanted = NEW.filter(file => !absent.includes(file));

const match = current.match(/const FILES = \[([^\]]*)\];/);
if (!match) throw new Error('the FILES list was not found');

const files = match[1]
  .split(',')
  .map(entry => entry.trim().replace(/^'|'$/g, ''))
  .filter(Boolean);

// A file that was renamed leaves its old name behind, and a name that
// points at nothing makes the precache fail. A stale entry is dropped
// unless it is a directory, which the precache treats as a prefix.
const stale = files.filter(file =>
  !file.endsWith('/') && !file.includes('*') && !fs.existsSync(new URL(file, docs)));

const missing = wanted.filter(file => !files.includes(file) && !stale.includes(file));

if (!missing.length && !stale.length) {
  console.log('the service worker already lists every new file');
} else {
  const updated = [...files.filter(file => !stale.includes(file)), ...missing];
  const rendered = updated.map(file => "'" + file + "'").join(',');
  const next = current.replace(match[0], 'const FILES = [' + rendered + '];');
  fs.writeFileSync(swPath, next);
  if (stale.length) console.log('removed ' + stale.length + ' files that are no longer on disk: ' + stale.join(', '));
  if (missing.length) console.log('added ' + missing.length + ' files to the service worker: ' + missing.join(', '));
}
