/**
 * List the chapters of a track that carry no chart.
 *
 * Every chapter of a track should show at least one chart, because the
 * charts are what turn the numbers in a lesson into something the
 * learner can see.
 *
 * Run: node scripts/charts-per-chapter.mjs [chapter-module.js]
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const docs = path.join(here, '..', 'docs');

const file = process.argv[2] || 'cloudflare-chapters.js';

const module = await import(path.join(docs, file));
const key = Object.keys(module).find(name => name.endsWith('_CHAPTERS') || name === 'CHAPTERS');
if (!key) throw new Error(`no chapter bank was found in ${file}`);

let withChart = 0;
for (const [name, chapter] of Object.entries(module[key])) {
  const charts = (chapter.material || []).filter(item => item.chart);
  if (charts.length) {
    withChart += 1;
    console.log(`ok   ${name} (${charts.length})`);
  } else {
    console.log(`none ${name}`);
  }
}

console.log(`\n${withChart} of ${Object.keys(module[key]).length} chapters carry a chart`);
