#!/usr/bin/env node
/**
 * Put the full track switcher on every course page.
 *
 * The switcher is a row of links to the other courses, so a learner on
 * one course can move to the next without going back to the catalog. It
 * used to list four courses by hand, which quietly stopped matching the
 * registry as courses were added. Now it is built from the registry, so
 * it always lists every course there is.
 *
 * The run is idempotent: a page that already has the switcher is left
 * alone.
 */

import fs from 'node:fs';
import path from 'node:path';
import { TRACKS } from '../docs/lab-tracks.js';
import { switcher } from './track-switcher.mjs';

const DOCS = path.resolve('docs');

let changed = 0;
for (const track of TRACKS) {
  const file = path.join(DOCS, track.lab);
  if (!fs.existsSync(file)) {
    console.log('no page for ' + track.id);
    continue;
  }
  let html = fs.readFileSync(file, 'utf8');
  if (html.includes('data-track-switch')) continue;

  // The old switcher is a nav with the same class. It is replaced
  // whole, because the links are what has gone stale.
  const match = html.match(/<nav class="track-switch"[^>]*>[\s\S]*?<\/nav>/);
  if (!match) {
    console.log('no switcher in ' + track.lab);
    continue;
  }
  html = html.replace(match[0], switcher(track));
  fs.writeFileSync(file, html);
  changed += 1;
  console.log('set the switcher on ' + track.lab);
}

console.log('\n' + changed + ' page(s) changed');
