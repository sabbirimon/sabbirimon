/**
 * Tidy the spacing of the chart rows.
 *
 * The colour script writes `, color:` after the last key of a row. When
 * the row was written by hand with a space before the brace, that leaves
 * a space before the comma. The site does not care, but the source
 * should read the same way as the rest of the file.
 *
 * Run: node scripts/fix-chart-spacing.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const docs = path.join(here, '..', 'docs');

const files = [
  path.join(docs, 'course-charts-data.js'),
  ...fs
    .readdirSync(docs)
    .filter(file => file.endsWith('-chapters.js'))
    .map(file => path.join(docs, file))
];

let changed = 0;
for (const file of files) {
  const source = fs.readFileSync(file, 'utf8');
  const next = source.replace(/ , color: /g, ', color: ');
  if (next === source) continue;
  fs.writeFileSync(file, next);
  changed += 1;
}

console.log(`tidied ${changed} files`);
