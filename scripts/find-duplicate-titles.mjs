/**
 * Find the material titles that are used more than once in one file.
 *
 * The chart tool finds a material block by its title, so a title that
 * appears twice in the same chapter module can only ever reach one of
 * the two blocks. This script lists the offending files so the titles
 * can be made unique.
 *
 * The modules are read as modules, so the titles are the ones the site
 * actually draws. A block written on one line and a block written on
 * many lines are both found.
 *
 * Run: node scripts/find-duplicate-titles.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const docs = path.join(here, '..', 'docs');

const files = fs.readdirSync(docs).filter(file => file.endsWith('-chapters.js'));

let found = 0;
for (const file of files) {
  let module;
  try {
    module = await import(path.join(docs, file));
  } catch {
    console.log(`skip ${file}: the module could not be read`);
    continue;
  }

  // The chapter bank is named after the track on some modules and
  // `CHAPTERS` on the older ones, so both names are looked for.
  const key = Object.keys(module).find(name => name.endsWith('_CHAPTERS') || name === 'CHAPTERS');
  if (!key) continue;

  const counts = new Map();
  for (const chapter of Object.values(module[key])) {
    for (const item of chapter.material || []) {
      if (!item.title) continue;
      counts.set(item.title, (counts.get(item.title) || 0) + 1);
    }
  }

  const duplicates = [...counts].filter(([, count]) => count > 1);
  if (!duplicates.length) continue;
  found += duplicates.length;
  console.log(file);
  for (const [title, count] of duplicates) console.log(`  ${count} x ${title}`);
}

if (!found) console.log('every material title is unique');
