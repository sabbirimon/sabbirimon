/**
 * Build the chapter modules for the tracks that did not have one.
 *
 * Run: node scripts/build-chapters-batch2.mjs
 *
 * A track whose chapter module is missing renders an empty study panel,
 * because the workbench looks the chapter name up by an exact string and
 * finds nothing. This script writes the modules for the tracks that were
 * missing one, using the authored content in `scripts/chapters/`.
 *
 * The output is the module the lab loads:
 *
 *   docs/<track>-chapters.js   exports <TRACK>_COURSE and <TRACK>_CHAPTERS
 *
 * The chapter names are the exact strings from `docs/data/lab-track-<id>.json`,
 * including the near-duplicates and the typos that came with the harvested
 * labs, because the lookup is an exact match.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { renderModule } from './chapter-renderer.mjs';

import { mobile } from './chapters/mobile.mjs';
import { java } from './chapters/java.mjs';
import { c } from './chapters/c.mjs';
import { tooling } from './chapters/tooling.mjs';
import { devops } from './chapters/devops.mjs';
import { python } from './chapters/python.mjs';
import { ai } from './chapters/ai.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const docs = path.join(root, 'docs');

/** The tracks this script writes, in the order they are written. */
const TRACKS = [
  { spec: mobile, track: 'mobile' },
  { spec: java, track: 'java' },
  { spec: c, track: 'systems-c' },
  { spec: tooling, track: 'tooling' },
  { spec: devops, track: 'devops' },
  { spec: python, track: 'python' },
  { spec: ai, track: 'ai' }
];

/**
 * The chapter names the exercises of a track actually use.
 *
 * A track with no data file has no exercises, so there is nothing to
 * check against and the chapter list is taken as it is written.
 */
function exerciseChapters(track) {
  const file = path.join(docs, 'data', 'lab-track-' + track + '.json');
  if (!fs.existsSync(file)) return null;
  const payload = JSON.parse(fs.readFileSync(file, 'utf8'));
  return [...new Set((payload.exercises || []).map(exercise => exercise.chapter))];
}

let written = 0;
let problems = 0;

for (const { spec, track } of TRACKS) {
  const target = path.join(docs, spec.file);
  const names = Object.keys(spec.chapters);
  const used = exerciseChapters(track);

  // Every chapter the exercises use has to be in the bank, or the study
  // panel finds nothing for that exercise.
  if (used) {
    const missing = used.filter(name => !spec.chapters[name]);
    const extra = names.filter(name => !used.includes(name));
    if (missing.length) {
      problems += missing.length;
      console.log('  missing ' + missing.length + ' chapter(s) in ' + spec.file + ':');
      for (const name of missing) console.log('    ' + JSON.stringify(name));
    }
    if (extra.length) {
      console.log('  ' + extra.length + ' chapter(s) in ' + spec.file + ' are not used by an exercise:');
      for (const name of extra) console.log('    ' + JSON.stringify(name));
    }
  }

  fs.writeFileSync(target, renderModule(spec));
  written += 1;
  console.log(
    'wrote docs/' + spec.file + ' — ' + names.length + ' chapters' +
    (used ? ', ' + used.length + ' used by the exercises' : '')
  );
}

console.log('\n' + written + ' files written.');
if (problems) {
  console.log(problems + ' chapter(s) are still missing.');
  process.exitCode = 1;
}
