/**
 * Check that every file the service worker precaches is on disk.
 *
 * Run: node scripts/check-precache.mjs
 *
 * The service worker used to add its whole list in one go, which is
 * all or nothing: one name that was not published took the other two
 * hundred with it and the site lost its offline copy. The worker is
 * now tolerant of a single miss, but a miss is still a mistake, and
 * this is where the mistake is caught rather than in a browser.
 */

import fs from 'node:fs';

const docs = new URL('../docs/', import.meta.url);
const source = fs.readFileSync(new URL('sw.js', docs), 'utf8');

const match = source.match(/const FILES = \[([^\]]*)\];/);
if (!match) throw new Error('the FILES list was not found in docs/sw.js');

const files = match[1]
  .split(',')
  .map(entry => entry.trim().replace(/^'|'$/g, ''))
  .filter(Boolean);

const missing = [];
for (const file of files) {
  // A name that ends in a slash is a prefix, and a name with a star is
  // a pattern. Neither points at one file on disk.
  if (file.endsWith('/') || file.includes('*')) continue;
  if (!fs.existsSync(new URL(file, docs))) missing.push(file);
}

if (missing.length) {
  console.error('these precached files are not on disk:');
  for (const file of missing) console.error('  ' + file);
  console.error('run: node scripts/update-service-worker.mjs');
  process.exit(1);
}

console.log('every one of the ' + files.length + ' precached files is on disk');
