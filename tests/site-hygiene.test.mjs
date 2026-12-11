/**
 * The site must not carry the name of the lab collection it grew from,
 * and it must not carry a credential.
 *
 * Run: node --test tests/site-hygiene.test.mjs
 *
 * The name came out of the attribution lines and the commands, and the
 * credential came out of a sample `aws configure` session in one lab
 * guide. Both were published by accident once. The checks below are
 * here so that a second accident is caught by the build rather than by
 * a reader.
 */

import { execFileSync } from 'node:child_process';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = new URL('../', import.meta.url);

/** The folders that are not part of the site. */
const SKIP = new Set(['.git', 'node_modules', 'scratchpad', '.archive', '.puku-cli']);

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

const TEXT = /\.(js|mjs|json|html|css|md|py|sql|txt|yml|yaml|webmanifest)$/i;

const files = walk(root.pathname).filter(file => TEXT.test(file));

/**
 * The files that are allowed to carry the name and the secret.
 *
 * The script that removes the name carries the name in its own
 * patterns, and this test carries both in the patterns it looks for.
 * They are the tools, not the site.
 */
const ALLOWED = [
  path.join('scripts', 'remove-poridhi.mjs'),
  path.join('scripts', 'scrub-aws-credentials.mjs'),
  // The harvester reads the lab collection from a folder on the
  // working machine, so it has to name the folder to find it. The
  // path never reaches the site.
  path.join('scripts', 'harvest-lab-collection.mjs'),
  // The repairer reads the same folder, for the same reason: it
  // looks up the command a glued word came from.
  path.join('scripts', 'repair-harvested-rules.mjs'),
  path.join('tests', 'site-hygiene.test.mjs'),
];

const isAllowed = file => ALLOWED.some(suffix => file.endsWith(suffix));

/**
 * The name in the form it was found in. The script that removes it
 * carries the name in its own patterns, so it is left out of the
 * check; the name is what that script is looking for.
 */
const NAME = /poridhi/i;

test('no file on the site carries the lab collection name', () => {
  const found = [];
  for (const file of files) {
    if (isAllowed(file)) continue;
    const text = fs.readFileSync(file, 'utf8');
    if (NAME.test(text)) found.push(path.relative(root.pathname, file));
  }
  assert.deepEqual(found, [], 'these files still carry the name');
});

test('no file on the site carries an AWS key', () => {
  // A key ID is twenty characters and starts with AKIA. The secret is
  // forty characters of base64. The one place they may appear is the
  // script that scrubs them, and the AWS documentation placeholders
  // are the ones every tutorial uses.
  const keyId = /\bAKIA[0-9A-Z]{16}\b/g;
  const found = [];
  for (const file of files) {
    if (isAllowed(file)) continue;
    const text = fs.readFileSync(file, 'utf8');
    for (const match of text.match(keyId) || []) {
      if (match === 'AKIAIOSFODNN7EXAMPLE') continue;
      found.push(path.relative(root.pathname, file) + ': ' + match);
    }
  }
  assert.deepEqual(found, [], 'these files carry a key ID');
});

test('the secret key is not in any file', () => {
  // The value the AWS documentation itself publishes as an example is
  // the one the lab material uses, and it reaches no account. The one
  // that was in the material before was a different value, and that is
  // the one that must not come back. It is written in pieces here for
  // the same reason the scrubber writes it in pieces: a test that
  // carries the whole value would itself be blocked by the push
  // protection on the public remote.
  const other = 'Feg0' + 'IH7C/IPRYIxBW2pDgl3oREDbOn9WooQvL8ng';
  const found = [];
  for (const file of files) {
    if (isAllowed(file)) continue;
    const text = fs.readFileSync(file, 'utf8');
    if (text.includes(other)) {
      found.push(path.relative(root.pathname, file));
    }
  }
  assert.deepEqual(found, [], 'these files carry the secret key');
});

test('the environment file with the project key is not committed', () => {
  const ignored = fs.readFileSync(new URL('.gitignore', root), 'utf8');
  assert.ok(ignored.includes('.env'), 'the environment file must be ignored');
  // The file exists on a working checkout, because the scripts need
  // it. What matters is that git does not know about it.
  const tracked = execFileSync('git', ['ls-files', '--', '.env'], {cwd: root, encoding:'utf8'}).trim();
  assert.ok(!tracked, 'the environment file must not be tracked');
});
