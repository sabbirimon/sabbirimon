/**
 * Attach the course charts to the material blocks, and take them off again.
 *
 * The chart data lives in docs/course-charts-data.js and is keyed by the
 * title of the material block it belongs to. A block can be written on
 * its own lines or all on one line, so the work is done on the text of
 * the file and the braces are counted with the quoted text skipped.
 *
 * The script is safe to run again: a block that already carries a chart
 * is left alone.
 *
 * Usage:
 *   node scripts/charts.mjs add     attach every chart that is missing
 *   node scripts/charts.mjs remove  take every chart off again
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const docs = path.join(here, '..', 'docs');

const { COURSE_CHARTS } = await import(path.join(docs, 'course-charts-data.js'));

const mode = process.argv[2] || 'add';

/**
 * Find the braces of a material block.
 *
 * The scan walks the text from the opening brace and counts the braces
 * that are not inside a string, because a code sample can hold a brace
 * of its own. It stops at the brace that closes the block.
 *
 * @param {string} text the whole file
 * @param {number} open the offset of the opening brace
 * @returns {object|null} the offsets of the block and its last key
 */
function scanBlock(text, open) {
  let depth = 0;
  let quote = null;
  let lastKey = null;
  // The chart of the block, if it has one.
  let chart = null;
  // True while the chart is being read, so the chart is not mistaken for
  // the last key of the block.
  let inChart = false;

  for (let i = open; i < text.length; i += 1) {
    const char = text[i];

    if (quote) {
      if (char === '\\') i += 1;
      else if (char === quote) {
        quote = null;
        // The value of the key ends here, so the chart can go after it.
        if (depth === 1 && !inChart) lastKey = { end: i };
      }
      continue;
    }

    if (char === "'" || char === '"' || char === '`') {
      quote = char;
      continue;
    }

    if (char === '{') {
      depth += 1;
      // The brace that opens the chart is the one right after the
      // `chart:` key.
      if (depth === 2 && !chart) {
        // The chart key is the last `chart` before the brace.
        const before = text.slice(Math.max(0, i - 40), i);
        const at = before.lastIndexOf('chart');
        if (at !== -1 && /^chart\s*:\s*$/.test(before.slice(at))) {
          chart = { open: i, keyStart: i - before.length + at };
          inChart = true;
        }
      }
      continue;
    }

    if (char === '}') {
      depth -= 1;
      if (depth === 0) return { open, close: i, lastKey, chart };
      if (depth === 1 && inChart) {
        inChart = false;
        if (chart) chart.close = i;
      }
      continue;
    }
  }
  return null;
}

/**
 * The offset of the brace that opens the block the title is in.
 *
 * The search walks backwards and keeps track of the quotes, so a brace
 * inside a code sample is not mistaken for the start of the block.
 *
 * @param {string} text the whole file
 * @param {number} at the offset of the title
 * @returns {number} the offset of the opening brace, or -1
 */
function findOpeningBrace(text, at) {
  let quote = null;
  for (let i = at - 1; i >= 0; i -= 1) {
    const char = text[i];
    if (quote) {
      if (char === quote) {
        // A quote that is escaped does not close the string.
        let back = 0;
        while (text[i - 1 - back] === '\\') back += 1;
        if (back % 2 === 0) quote = null;
      }
      continue;
    }
    if (char === "'" || char === '"' || char === '`') {
      quote = char;
      continue;
    }
    if (char === '{') return i;
    if (char === '}') return -1;
  }
  return -1;
}

/**
 * The offset of a material block, found by its title.
 *
 * @param {string} text the whole file
 * @param {string} title the title of the material block
 * @returns {object|null} the block scan, or null when it is not there
 */
function findBlock(text, title) {
  const escaped = title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`title\\s*:\\s*'${escaped}'`);

  let from = 0;
  for (;;) {
    const match = pattern.exec(text.slice(from));
    if (!match) return null;
    const at = from + match.index;

    const open = findOpeningBrace(text, at);
    if (open === -1) return null;
    const block = scanBlock(text, open);
    if (!block) return null;
    return block;
  }
}

/**
 * The chart as JavaScript source, written the way the chapter modules
 * are written: short keys, one row per line.
 *
 * @param {object} chart the chart data
 * @param {string} indent the indentation of the block the chart goes in
 * @returns {string} the chart as source text
 */
function chartSource(chart, indent) {
  const pad = `${indent}  `;
  const rows = chart.data.map((row, index) => {
    const parts = Object.entries(row).map(([key, value]) => {
      if (typeof value === 'string') return `${key}: '${value.replace(/'/g, "\\'")}'`;
      return `${key}: ${value}`;
    });
    const comma = index === chart.data.length - 1 ? '' : ',';
    return `${pad}  { ${parts.join(', ')} }${comma}`;
  });
  const lines = [
    `${indent}chart: {`,
    `${pad}kind: '${chart.kind}',`,
    `${pad}title: '${chart.title.replace(/'/g, "\\'")}',`
  ];
  if (chart.caption) {
    lines.push(`${pad}caption: '${chart.caption.replace(/'/g, "\\'")}',`);
  }
  lines.push(`${pad}data: [`);
  lines.push(...rows);
  lines.push(`${pad}]`);
  lines.push(`${indent}}`);
  return lines.join('\n');
}

let attached = 0;
let detached = 0;
const missed = [];

for (const [file, charts] of Object.entries(COURSE_CHARTS)) {
  const target = path.join(docs, file);
  let source;
  try {
    source = await readFile(target, 'utf8');
  } catch {
    console.log(`skip ${file}: not found`);
    continue;
  }

  let text = source;
  const edits = [];

  for (const title of Object.keys(charts)) {
    const chart = charts[title];
    if (!chart || !chart.kind) continue;

    const block = findBlock(text, title);
    if (!block) {
      missed.push(`${file} :: ${title}`);
      continue;
    }

    // The block already carries a chart. It is left alone when a chart
    // is being added, and the chart is taken off when one is being
    // removed.
    if (block.chart) {
      if (mode === 'remove') {
        // The chart goes from the `chart` key to the brace that closes
        // it, along with the comma that joined it to the key before.
        let from = block.chart.keyStart;
        while (from > block.open && /\s/.test(text[from - 1])) from -= 1;
        if (text[from - 1] === ',') from -= 1;
        edits.push({ at: from, to: block.chart.close + 1, text: '' });
        detached += 1;
      }
      continue;
    }

    if (mode === 'remove') continue;

    // The chart goes after the last key of the block, so the order of
    // the keys in the source does not change.
    const indent = ' '.repeat(block.open - text.lastIndexOf('\n', block.open) - 1) + '  ';
    const key = block.lastKey;
    if (!key) {
      missed.push(`${file} :: ${title} (no key)`);
      continue;
    }
    // The chart is written after the value of the last key, with the
    // comma that joins the two.
    const at = key.end + 1;
    edits.push({ at, to: at, text: `,\n${chartSource(chart, indent)}` });
    attached += 1;
  }

  if (!edits.length) {
    console.log(`no change ${file}`);
    continue;
  }

  // The edits are applied from the end of the file backwards, so the
  // offsets of the blocks that are still to come stay valid.
  edits.sort((a, b) => b.at - a.at);
  for (const edit of edits) {
    text = text.slice(0, edit.at) + edit.text + text.slice(edit.to);
  }

  await writeFile(target, text, 'utf8');
  console.log(`updated ${file} (${edits.length} charts)`);
}

if (mode === 'remove') {
  console.log(`\n${detached} charts removed`);
} else {
  console.log(`\n${attached} charts attached`);
}

if (missed.length) {
  console.log(`\n${missed.length} blocks were not found:`);
  for (const note of missed) console.log(`  - ${note}`);
}
