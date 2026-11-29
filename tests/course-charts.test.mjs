import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const docs = join(root, 'docs');

const { COURSE_CHARTS } = await import(join(docs, 'course-charts-data.js'));
const { CLOUDFLARE_CHAPTERS } = await import(join(docs, 'cloudflare-chapters.js'));
const registry = readFileSync(join(docs, 'lab-tracks.js'), 'utf8');

/** The chapter module file of every track in the registry. */
const chapterFiles = [...registry.matchAll(/chapters:\s*'([^']+)'/g)].map(match => match[1]);

/**
 * The material titles of a chapter module, and how many times each one
 * is used.
 *
 * The module is read as a module, so the titles are the ones the site
 * actually draws rather than the ones the text of the file happens to
 * hold. A module that cannot be read has no titles.
 *
 * @param {string} file the chapter module file name
 * @returns {Promise<Map<string, number>|null>} the counts, or null
 */
async function materialTitleCounts(file) {
  let module;
  try {
    module = await import(join(docs, file));
  } catch {
    return null;
  }
  // The chapter bank is named after the track on some modules and
  // `CHAPTERS` on the older ones, so both names are looked for.
  const key = Object.keys(module).find(name => name.endsWith('_CHAPTERS') || name === 'CHAPTERS');
  if (!key) return null;

  const counts = new Map();
  for (const chapter of Object.values(module[key])) {
    for (const item of chapter.material || []) {
      if (!item.title) continue;
      counts.set(item.title, (counts.get(item.title) || 0) + 1);
    }
  }
  return counts;
}

/**
 * The material titles of a chapter module.
 *
 * @param {string} file the chapter module file name
 * @returns {Promise<Set<string>|null>} the titles, or null
 */
async function materialTitlesOf(file) {
  const counts = await materialTitleCounts(file);
  return counts ? new Set(counts.keys()) : null;
}

test('every track in the registry has charts', () => {
  const missing = chapterFiles.filter(file => !COURSE_CHARTS[file]);
  assert.deepEqual(missing, [], 'these tracks have no charts');
});

test('every chart names a kind the renderer knows', () => {
  const kinds = new Set(['bar', 'line', 'pie', 'meters']);
  const bad = [];
  for (const [file, charts] of Object.entries(COURSE_CHARTS)) {
    for (const [title, chart] of Object.entries(charts)) {
      if (!kinds.has(chart.kind)) bad.push(`${file} :: ${title} (${chart.kind})`);
    }
  }
  assert.deepEqual(bad, []);
});

test('every chart has a title, a caption and rows of data', () => {
  const bad = [];
  for (const [file, charts] of Object.entries(COURSE_CHARTS)) {
    for (const [title, chart] of Object.entries(charts)) {
      if (!chart.title) bad.push(`${file} :: ${title} has no title`);
      if (!chart.caption) bad.push(`${file} :: ${title} has no caption`);
      if (!Array.isArray(chart.data) || chart.data.length < 2) {
        bad.push(`${file} :: ${title} needs at least two rows`);
        continue;
      }
      for (const row of chart.data) {
        if (!row.label) bad.push(`${file} :: ${title} has a row with no label`);
        if (typeof row.value !== 'number' || !Number.isFinite(row.value)) {
          bad.push(`${file} :: ${title} has a row with a value that is not a number`);
        }
      }
    }
  }
  assert.deepEqual(bad, []);
});

test('every chart says what colour its bars are drawn in', () => {
  // A bar, a pie or a meter draws one mark per row, so each row names
  // its own colour. A line chart draws one line per group instead, so
  // the colour belongs to the group.
  const bad = [];
  for (const [file, charts] of Object.entries(COURSE_CHARTS)) {
    for (const [title, chart] of Object.entries(charts)) {
      if (chart.kind === 'line') {
        const groups = new Map();
        for (const row of chart.data) {
          const name = row.group || '';
          if (!groups.has(name)) groups.set(name, row.color);
        }
        for (const [name, color] of groups) {
          if (!color) bad.push(`${file} :: ${title} has a group with no colour (${name})`);
        }
        continue;
      }
      for (const row of chart.data) {
        if (!row.color) bad.push(`${file} :: ${title} has a row with no colour`);
      }
    }
  }
  assert.deepEqual(bad, []);
});

test('a meter chart says how far along each bar is', () => {
  const bad = [];
  for (const [file, charts] of Object.entries(COURSE_CHARTS)) {
    for (const [title, chart] of Object.entries(charts)) {
      if (chart.kind !== 'meters') continue;
      for (const row of chart.data) {
        if (typeof row.max !== 'number' || row.max <= 0) {
          bad.push(`${file} :: ${title} has a row with no maximum`);
        }
        if (row.value > row.max) {
          bad.push(`${file} :: ${title} has a row that is past its maximum`);
        }
      }
    }
  }
  assert.deepEqual(bad, []);
});

test('every chart is attached to a material block that exists', async () => {
  const bad = [];
  for (const [file, charts] of Object.entries(COURSE_CHARTS)) {
    // The titles are read from the module rather than from the text of
    // the file, because a block can be written on one line or on many
    // and the text of the file does not say which is which.
    const titles = await materialTitlesOf(file);
    if (!titles) {
      bad.push(`${file} is not a chapter module`);
      continue;
    }
    for (const title of Object.keys(charts)) {
      if (!titles.has(title)) bad.push(`${file} :: ${title} is not a material title`);
    }
  }
  assert.deepEqual(bad, []);
});

test('no material title is used by two charts in the same file', async () => {
  // The chart tool finds a block by its title, so a title that appears
  // twice can only ever reach one of them.
  const bad = [];
  for (const [file, charts] of Object.entries(COURSE_CHARTS)) {
    const counts = await materialTitleCounts(file);
    if (!counts) continue;
    for (const title of Object.keys(charts)) {
      const found = counts.get(title) || 0;
      if (found > 1) bad.push(`${file} :: ${title} appears ${found} times`);
    }
  }
  assert.deepEqual(bad, []);
});

test('the Cloudflare track carries charts for all twelve chapters', () => {
  const chapters = Object.entries(CLOUDFLARE_CHAPTERS);
  assert.equal(chapters.length, 12);

  const withChart = chapters.filter(([, chapter]) =>
    chapter.material.some(item => item.chart)
  );
  assert.equal(withChart.length, 12, 'every chapter carries at least one chart');
});

test('a chapter never carries two charts with the same title', async () => {
  const bad = [];
  for (const file of chapterFiles) {
    let module;
    try {
      module = await import(join(docs, file));
    } catch {
      continue;
    }
    const key = Object.keys(module).find(name => name.endsWith('_CHAPTERS'));
    if (!key) continue;
    const chapters = module[key];
    for (const [name, chapter] of Object.entries(chapters)) {
      const titles = chapter.material.filter(item => item.chart).map(item => item.chart.title);
      const seen = new Set();
      for (const title of titles) {
        if (seen.has(title)) bad.push(`${file} :: ${name} repeats the chart ${title}`);
        seen.add(title);
      }
    }
  }
  assert.deepEqual(bad, []);
});
