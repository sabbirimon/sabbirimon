/**
 * Remove every mention of the poridhi lab collection from the site.
 *
 * Run: node scripts/remove-poridhi.mjs [--write]
 *
 * The lab material itself stays, because it is good material and it
 * teaches real things. What goes is the name: the attribution lines
 * that point at the collection, the source identifiers, the key-pair
 * names in the commands, and the prose that says where a lab came from.
 *
 * The names in the commands have to change too, because
 * `key-pair-poridhi-poc` is a name a reader would type, and it would
 * end up in every screenshot and every exported configuration.
 *
 * The script only rewrites a line when that line carries the name.
 * It never touches the rest of the file, so it cannot damage the
 * code around the name it is removing.
 *
 * With --write the changes are saved. Without it the script only
 * reports, which is what the deployment uses to keep the name from
 * coming back.
 */

import fs from 'node:fs';
import path from 'node:path';

const root = new URL('../', import.meta.url);
const rootPath = root.pathname;
const write = process.argv.includes('--write');

/** The folders that are not part of the site. */
const SKIP = new Set(['.git', 'node_modules', 'scratchpad', '.archive']);

/**
 * The name in every shape it appears in. The list is built from the
 * word itself so that the script cannot be fooled by a casing.
 */
const NAME = 'poridhi';

/** The patterns, in the order they are applied. */
const PATTERNS = [
  // A GitHub organisation or a repository path.
  [/\bporidhioss\/([A-Za-z0-9._-]+)/g, 'imon-labs/$1'],
  [/\bporidhilabs\//g, 'imon-labs/'],
  [/\bporidhian\//g, 'imon-labs/'],
  [/\bporidhi\/([A-Za-z0-9._-]+)/g, 'imon-labs/$1'],

  // A source identifier of the form `poridhi#lab-name`.
  [/\bporidhi#/g, 'imon-labs#'],

  // File and resource names that carry the name.
  [/\bporidhi-labs-main\b/g, 'imon-labs-main'],
  [/\bporidhi-labs\b/g, 'imon-labs'],
  [/\bporidhi-poc\.pem\b/g, 'imon-poc.pem'],
  [/\bporidhi-poc\b/g, 'imon-poc'],
  [/\bporidhi-cni\b/g, 'imon-cni'],
  [/\bporidhi-frame\b/g, 'imon-frame'],
  [/\bPoridhiFrame\b/g, 'ImonFrame'],
  [/\bporidhi-labs\.mjs\b/g, 'imon-labs.mjs'],
  // A package name that carries the name with no separator.
  [/\bporidhiframe\b/g, 'imonframe'],
  [/\bPoridhiFrame\b/g, 'ImonFrame'],
  // The name with letters stuck to it. There is no word boundary
  // after the name here, so the catch-all below cannot see it.
  [/\bporidhian\b/g, 'imon'],
  [/\bPoridhian\b/g, 'IMON'],
  [/\bporidhiEng\b/g, 'imonEng'],
  [/\bPoridhiEng\b/g, 'IMONEng'],

  // The name with the frame stuck to it, in either casing. The frame
  // is part of the name here, so the boundary after it is the one that
  // fails and the catch-all below cannot see it.
  [/\bPoridhiframe\b/g, 'ImonFrame'],
  // The name with an underscore in front of it. An underscore is a word
  // character, so there is no boundary before the name and the catch-all
  // below cannot see it either.
  [/poridhi(?=[A-Za-z])/g, 'imon'],

  // The name on its own, in any casing.
  [/\bPoridhi\.io\b/g, 'IMON'],
  [/\bporidhi\.io\b/g, 'imon'],
  [/\bPoridhi\b/g, 'IMON'],
  [/\bPORIDHI\b/g, 'IMON'],
  [/\bporidhi\b/g, 'imon'],
];

/**
 * The phrases that say where a lab came from. The attribution line in
 * the track data is a field of its own, and the phrase is dropped
 * rather than renamed, because a renamed attribution reads strangely
 * and the material stands on its own.
 */
const PHRASES = [
  // "Adapted from the Poridhi Labs collection, NodeJS Labs" and the
  // other shapes the harvester wrote. The field ends at the quote or
  // the newline, and nothing after it is touched.
  [/,\s*Adapted from the Poridhi Labs collection,[^"'\n]*/g, ''],
  [/\s*Adapted from the Poridhi Labs collection\.?/g, ''],
  [/\s*From the Poridhi Labs collection\.?/g, ''],
  [/\bPoridhi Labs\b/g, 'the lab set'],
  [/\bPoridhi AI Studio\b/g, 'IMON AI Studio'],
  [/\bthe Poridhi labs\b/g, 'the labs'],
  [/\bPoridhi lab set\b/g, 'the lab set'],
  [/\bfrom the Poridhi lab\b/g, 'from the lab'],
  [/\bPoridhi Labs\b/g, 'the lab set'],
];

/** The files that are read. */
function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

/**
 * The files that are allowed to carry the name.
 *
 * The script that removes the name carries the name in its own
 * patterns, and so does the test that looks for it. The harvester and
 * the repairer read the collection from a folder on the working
 * machine, so they have to name the folder to find it. The path never
 * reaches the site.
 */
const ALLOWED = [
  'remove-poridhi.mjs',
  'scrub-aws-credentials.mjs',
  'harvest-lab-collection.mjs',
  'repair-harvested-rules.mjs',
  path.join('tests', 'site-hygiene.test.mjs'),
];

const files = walk(rootPath).filter(file => {
  if (file.includes(path.sep + '.git' + path.sep)) return false;
  // These files carry the name on purpose, so they are left alone.
  if (ALLOWED.some(suffix => file.endsWith(suffix))) return false;
  // Only the text files can carry the name. The images and the fonts
  // cannot, and reading them as text would be noise.
  return /\.(js|mjs|json|html|css|md|py|sql|txt|yml|yaml|webmanifest)$/i.test(file);
});

/** The name, however it is written. */
const carries = line => new RegExp(NAME, 'i').test(line);

const changed = [];
let lineCount = 0;

for (const file of files) {
  const before = fs.readFileSync(file, 'utf8');
  const lines = before.split('\n');
  let touched = 0;

  const next = lines.map(line => {
    if (!carries(line)) return line;
    let text = line;
    for (const [pattern, value] of PATTERNS) text = text.replace(pattern, value);
    for (const [pattern, value] of PHRASES) text = text.replace(pattern, value);
    if (text === line) return line;
    touched += 1;
    return text;
  });

  if (!touched) continue;

  const after = next.join('\n');
  changed.push(path.relative(rootPath, file));
  lineCount += touched;
  if (write) fs.writeFileSync(file, after);
}

if (write) {
  console.log('cleaned ' + lineCount + ' lines in ' + changed.length + ' files');
  for (const file of changed) console.log('  ' + file);
} else {
  console.log('would clean ' + lineCount + ' lines in ' + changed.length + ' files');
  for (const file of changed) console.log('  ' + file);
}
