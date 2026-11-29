/**
 * Read the charts back out of the chapter modules into the data file.
 *
 * The chart data lives in docs/course-charts-data.js and the attach
 * script copies it into the material blocks of the chapter modules.
 * That direction makes the data file the source of truth, but it also
 * means the two can drift apart, and a chart that is only in a chapter
 * module is invisible to anything that reads the data file.
 *
 * This script goes the other way: it reads the charts that are already
 * attached to the material blocks and writes them back into the data
 * file, keyed by the title of the block. It is the recovery path when
 * the data file is lost or reset.
 *
 * Run: node scripts/charts-from-chapters.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const docs = path.join(here, '..', 'docs');

const dataFile = path.join(docs, 'course-charts-data.js');

/**
 * The charts of every chapter module, found in the material blocks.
 *
 * The file is read as a module, so the charts are the ones the site
 * actually draws rather than the ones the text happens to hold.
 *
 * @param {string} file the chapter module file name
 * @returns {Promise<object>} a map of material title to chart
 */
async function chartsOf(file) {
  let module;
  try {
    module = await import(path.join(docs, file));
  } catch {
    return {};
  }
  // The chapter bank is named after the track on some modules and
  // `CHAPTERS` on the older ones, so both names are looked for.
  const key = Object.keys(module).find(name => name.endsWith('_CHAPTERS') || name === 'CHAPTERS');
  if (!key) return {};

  const charts = {};
  for (const chapter of Object.values(module[key])) {
    for (const item of chapter.material || []) {
      if (!item.chart || !item.title) continue;
      charts[item.title] = item.chart;
    }
  }
  return charts;
}

const files = fs.readdirSync(docs).filter(file => file.endsWith('-chapters.js'));

const found = {};
for (const file of files) {
  const charts = await chartsOf(file);
  if (!Object.keys(charts).length) continue;
  found[file] = charts;
}

/**
 * The chart as the source of the data file.
 *
 * @param {object} chart the chart
 * @returns {string} the chart as source text
 */
function chartSource(chart) {
  const lines = [
    `      kind: '${chart.kind}',`,
    `      title: '${chart.title.replace(/'/g, "\\'")}',`
  ];
  if (chart.caption) {
    lines.push(`      caption: '${chart.caption.replace(/'/g, "\\'")}',`);
  }
  lines.push('      data: [');
  chart.data.forEach((row, index) => {
    const parts = Object.entries(row).map(([key, value]) => {
      if (typeof value === 'string') return `${key}: '${value.replace(/'/g, "\\'")}'`;
      return `${key}: ${value}`;
    });
    const comma = index === chart.data.length - 1 ? '' : ',';
    lines.push(`        { ${parts.join(', ')} }${comma}`);
  });
  lines.push('      ]');
  return lines.join('\n');
}

const blocks = Object.entries(found).map(([file, charts]) => {
  const entries = Object.entries(charts).map(([title, chart]) => {
    const escaped = title.replace(/'/g, "\\'");
    return `    '${escaped}': {\n${chartSource(chart)}\n    }`;
  });
  return `  '${file}': {\n${entries.join(',\n')}\n  }`;
});

const body = `export const COURSE_CHARTS = {\n${blocks.join(',\n')}\n};`;

// The tail of the file is the helper that hands one track its charts.
const existing = fs.readFileSync(dataFile, 'utf8');
const tailAt = existing.indexOf('/**\n * The charts of every track, flattened.');
if (tailAt === -1) throw new Error('the tail of the data file was not found');

const head = `/**
 * The charts for the course material.
 *
 * Each entry is keyed by the title of the material block it belongs to,
 * and the key is the name of the chapter module it goes in. The chart
 * renderer draws the numbers, so a lesson that talks about a ratio, a
 * budget or a distribution can show it as well as describe it.
 *
 * The charts are drawn from facts the course already states, so they
 * never contradict the text beside them.
 *
 * The file is written by scripts/charts-from-chapters.mjs, which reads
 * the charts back out of the chapter modules. The chapter module is
 * therefore the source of truth, and this file is the index of them.
 */

`;

fs.writeFileSync(dataFile, head + body + '\n\n' + existing.slice(tailAt));

const total = Object.values(found).reduce((sum, charts) => sum + Object.keys(charts).length, 0);
console.log(`wrote ${total} charts across ${Object.keys(found).length} chapter modules`);
