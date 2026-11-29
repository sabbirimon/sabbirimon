/**
 * Give every line chart group an explicit colour.
 *
 * A bar, a pie or a meter draws one mark per row, so each of those rows
 * names its own colour. A line chart draws one line per group, so the
 * colour belongs to the group rather than to the point. The renderer
 * falls back to the palette when a colour is missing, but then the
 * colour of a group depends on how many groups came before it, and the
 * data stops being the whole truth. This script writes the colour into
 * the data so the drawing is the same wherever it is read.
 *
 * The script works on the data file and on every chapter module, and
 * the script that rebuilds the data file reads the chapter modules, so
 * the two stay in step.
 *
 * Run: node scripts/chart-colours.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const docs = path.join(here, '..', 'docs');

// The palette of the chart renderer, in the order it is used.
const PALETTE = ['#65b2ff', '#95ffa4', '#ffb86c', '#b9a6ff', '#63f2f1', '#f92672', '#f3dda9', '#a7ff80'];

/**
 * Give every group of a line chart a colour.
 *
 * @param {string[]} lines the lines of the file
 * @returns {number} the number of rows that were given a colour
 */
function colourLines(lines) {
  let changed = 0;

  // The rows of one chart are read together, because each chart gets
  // its own run of the palette.
  let rows = [];
  let inData = false;

  const flush = () => {
    if (!rows.length) {
      return;
    }
    // The chart is a line chart when its rows carry a group.
    if (!rows.some(row => row.group !== null)) {
      rows = [];
      return;
    }

    // The colour of each group, in the order the groups first appear.
    // A group that already names a colour keeps it.
    const colors = new Map();
    for (const row of rows) {
      if (colors.has(row.group)) continue;
      const named = /color: '([^']*)'/.exec(row.text)?.[1];
      colors.set(row.group, named || PALETTE[colors.size % PALETTE.length]);
    }

    for (const row of rows) {
      if (row.color) continue;
      const color = colors.get(row.group);
      if (!color) continue;
      // The row ends with `}` and maybe a comma after it, so the colour
      // goes inside the braces.
      const updated = row.text.replace(/(\s*)\}(,?)(\s*)$/, `$1, color: '${color}' }$2$3`);
      if (updated === row.text) continue;
      lines[row.index] = updated;
      changed += 1;
    }
    rows = [];
  };

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];

    if (/^\s*data: \[\s*$/.test(line)) {
      flush();
      inData = true;
      continue;
    }

    if (inData && /^\s*\]/.test(line)) {
      flush();
      inData = false;
      continue;
    }

    if (!inData) continue;

    // A row of the data of a chart.
    if (!/^\s*\{ label: /.test(line)) {
      flush();
      continue;
    }

    rows.push({
      index,
      text: line,
      group: /group: '([^']*)'/.exec(line)?.[1] ?? null,
      color: /color: '([^']*)'/.exec(line)?.[1] || null
    });
  }

  flush();
  return changed;
}

const files = [
  path.join(docs, 'course-charts-data.js'),
  ...fs
    .readdirSync(docs)
    .filter(file => file.endsWith('-chapters.js'))
    .map(file => path.join(docs, file))
];

let total = 0;
for (const file of files) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  const changed = colourLines(lines);
  if (!changed) continue;
  fs.writeFileSync(file, lines.join('\n'));
  total += changed;
}

console.log(`added ${total} colours to line chart rows`);
