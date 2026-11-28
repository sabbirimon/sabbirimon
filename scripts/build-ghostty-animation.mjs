/**
 * Build the Ghostty logo animation data file.
 *
 * The animation comes from the Ghostty home page, where the mascot is drawn
 * in ASCII art and morphed frame by frame. The frames are shipped as a
 * Next.js payload on that page, so this script pulls them out and writes a
 * plain JavaScript module the site can load without a build step.
 *
 * The mascot is drawn as a block of characters with a bold outline around
 * the edge. That shape is regular enough to store compactly:
 *
 *   - Every frame has the same number of rows.
 *   - Every row is one string of characters.
 *   - The bold runs are the outline. They are always a prefix and a suffix
 *     of the row, so a row needs two numbers to describe them.
 *
 * So a row is stored as its text plus the two lengths of the bold runs, and
 * the renderer bolds those characters back. That keeps the file small
 * enough to ship without a build step.
 *
 * Run: node scripts/build-ghostty-animation.mjs <path-to-ghostty.html>
 */

import fs from 'node:fs';

const source = process.argv[2];
if (!source) {
  console.error('usage: node scripts/build-ghostty-animation.mjs <ghostty.html>');
  process.exit(1);
}

const html = fs.readFileSync(source, 'utf8');

// The frames live in a Next.js flight payload: JSON strings inside a
// self.__next_f.push([1,"..."]) call.
const pushRe = /self\.__next_f\.push\(\[1,"((?:[^"\\]|\\.)*)"\]\)/g;
const chunks = [];
let match;
while ((match = pushRe.exec(html))) {
  chunks.push(JSON.parse('"' + match[1] + '"'));
}
const payload = chunks.join('');

const frameRe = /"home\/animation_frames\/frame_(\d+)":\[(.*?)\],"home\/animation_frames\/frame_/g;
const frames = [];
let frameMatch;
while ((frameMatch = frameRe.exec(payload))) {
  frames.push({ n: Number(frameMatch[1]), body: frameMatch[2] });
}
if (!frames.length) throw new Error('no animation frames found in the payload');

const rowRe = /"((?:[^"\\]|\\.)*)"/g;
const spanRe = /<span class="b">(.*?)<\/span>|([^<]+)/g;

/**
 * One row as plain text plus the lengths of its bold runs.
 */
function readRow(rowHtml) {
  let text = '';
  const runs = [];
  let spanMatch;
  while ((spanMatch = spanRe.exec(rowHtml))) {
    if (spanMatch[1] !== undefined) {
      const start = text.length;
      text += spanMatch[1];
      runs.push([start, text.length]);
    } else if (spanMatch[2]) {
      text += spanMatch[2];
    }
  }
  // Trailing spaces carry no drawing, so they are dropped and the run that
  // reached into them is trimmed with them.
  const end = text.replace(/\s+$/, '').length;
  const trimmed = runs
    .map(([a, b]) => [Math.min(a, end), Math.min(b, end)])
    .filter(([a, b]) => b > a);
  return { text: text.slice(0, end), bold: trimmed };
}

const parsed = frames.map((frame) => {
  const rows = [];
  let rowMatch;
  while ((rowMatch = rowRe.exec(frame.body))) {
    rows.push(readRow(JSON.parse('"' + rowMatch[1] + '"')));
  }
  return rows;
});

const rowCount = parsed[0].length;
for (const rows of parsed) {
  if (rows.length !== rowCount) throw new Error('a frame has a different row count');
}

/*
 * The rows are padded to a common width with spaces. Those spaces are the
 * same in every frame and cost nothing to reproduce, so only the text
 * that carries a drawing is stored.
 *
 * A row is stored as a string, and the bold runs as two numbers: the
 * length of the bold prefix and the length of the bold suffix. A row with
 * no bold run is stored as the string alone.
 */
const framesOut = parsed.map((rows) => rows.map((row) => {
  const [first, last] = row.bold.length === 2 ? row.bold : row.bold.length === 1 ? [row.bold[0], null] : [null, null];
  const prefix = first && first[0] === 0 ? first[1] : 0;
  const suffix = last && last[1] === row.text.length ? row.text.length - last[0] : 0;
  if (!prefix && !suffix) return row.text;
  return [row.text, prefix, suffix];
}));

const out = new URL('../docs/ghostty-animation.js', import.meta.url);
fs.writeFileSync(out, `/**
 * The Ghostty logo animation.
 *
 * The Ghostty home page draws its mascot in ASCII art and morphs it frame
 * by frame. These are those frames: ${framesOut.length} frames, each an array of rows.
 *
 * A row is either a string of characters, or an array of three: the text,
 * how many characters at the start are bold, and how many at the end are
 * bold. The bold runs are the mascot's outline.
 *
 * Built by scripts/build-ghostty-animation.mjs from the Ghostty home page.
 */

/** The frames. Each frame is an array of rows. */
export const GHOSTTY_FRAMES = ${JSON.stringify(framesOut)};
`);

const bytes = fs.statSync(out).size;
console.log('wrote ' + framesOut.length + ' frames (' + Math.round(bytes / 1024) + ' KB) to docs/ghostty-animation.js');
