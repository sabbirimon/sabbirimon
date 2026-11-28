/**
 * The chapter bank writer.
 *
 * A track's chapter module is plain data: a course card, a map of chapter
 * name to the study material. The material is authored here as literal
 * objects, and this file turns it into a module the browser can import.
 *
 * The output is written by hand rather than by JSON.stringify so the
 * result reads like the other chapter modules: quoted keys, two-space
 * indentation, and the long strings left on one line where that fits.
 */

import fs from 'node:fs';
import path from 'node:path';

const root = new URL('../', import.meta.url);

/**
 * Quote a string as a JavaScript single-quoted literal.
 *
 * The apostrophe is the only character that has to be escaped, and the
 * backslash and the newline as well.
 */
function quote(text) {
  return "'" + String(text)
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\n/g, '\\n') + "'";
}

/**
 * Render a value as the source of a JavaScript literal.
 *
 * Objects and arrays are printed across several lines, because a chapter
 * bank is read by people as well as by the browser. Strings keep their
 * newlines as escapes so a block of code stays on one line in the file.
 */
function render(value, indent = 0) {
  const pad = ' '.repeat(indent);
  const inner = ' '.repeat(indent + 2);

  if (typeof value === 'string') return quote(value);
  if (typeof value === 'number' || typeof value === 'boolean' || value === null) return String(value);

  if (Array.isArray(value)) {
    if (!value.length) return '[]';
    const items = value.map(item => inner + render(item, indent + 2));
    return '[\n' + items.join(',\n') + '\n' + pad + ']';
  }

  if (typeof value === 'object') {
    const entries = Object.entries(value);
    if (!entries.length) return '{}';
    const items = entries.map(([key, item]) => {
      const name = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(key) ? key : quote(key);
      return inner + name + ': ' + render(item, indent + 2);
    });
    return '{\n' + items.join(',\n') + '\n' + pad + '}';
  }

  return quote(String(value));
}

/**
 * Write a track's chapter module.
 *
 * The header names the track and explains what the file is for. The two
 * exports are named after the track id in upper case, which is what the
 * track workbench looks for before it falls back to reading the shape of
 * whatever the module happens to export.
 */
export function writeChapterModule({ file, title, summary, course, chapters }) {
  const track = file.replace('-chapters.js', '');
  const prefix = track.toUpperCase().replace(/-/g, '_');

  const header = [
    '/**',
    ` * The ${title} chapters.`,
    ' *',
    ` * ${summary}`,
    ' *',
    ' * Every chapter carries a goal, the study material with worked',
    ' * examples, the exam instructions and the outcome, so the panel',
    ' * above the rail teaches before the task is attempted.',
    ' */',
    '',
    '/** The course card the catalog shows for this track. */',
    `export const ${prefix}_COURSE = ` + render(course) + ';',
    '',
    '/** The chapter material, keyed by the chapter name the track shows. */',
    `export const ${prefix}_CHAPTERS = ` + render(chapters) + ';',
    ''
  ].join('\n');

  const target = path.join(root.pathname, 'docs', file);
  fs.writeFileSync(target, header, 'utf8');
  return { file, chapters: Object.keys(chapters).length, prefix };
}

export { render, quote };
