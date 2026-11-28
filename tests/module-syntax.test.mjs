import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

const docs = new URL('../docs/', import.meta.url).pathname;

/**
 * Every JavaScript file the browser loads.
 *
 * A syntax error in one of them stops the whole module, and the page
 * silently shows an empty panel instead of the material. Checking the
 * syntax of each file catches that here rather than in the browser.
 */
function javascriptFiles(directory) {
  const found = [];
  for (const entry of readdirSync(directory)) {
    const path = join(directory, entry);
    if (statSync(path).isDirectory()) {
      // The lesson and tool folders hold their own scripts, which are
      // loaded the same way, so they are checked as well.
      if (entry === 'node_modules' || entry === '.git') continue;
      found.push(...javascriptFiles(path));
      continue;
    }
    if (entry.endsWith('.js')) found.push(path);
  }
  return found;
}

test('every script the site loads parses', () => {
  const files = javascriptFiles(docs);
  assert.ok(files.length > 40, 'only ' + files.length + ' scripts were found');
  for (const file of files) {
    try {
      execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
    } catch (error) {
      const detail = String(error.stderr || error.message).split('\n').slice(0, 4).join('\n');
      assert.fail(file.replace(docs, 'docs/') + ' does not parse:\n' + detail);
    }
  }
});

test('every chapter module the tracks load parses', () => {
  const modules = ['networking-chapters.js', 'support-chapters.js', 'lab-chapters.js'];
  for (const name of modules) {
    const path = join(docs, name);
    try {
      execFileSync(process.execPath, ['--check', path], { stdio: 'pipe' });
    } catch (error) {
      assert.fail(name + ' does not parse:\n' + String(error.stderr || error.message));
    }
  }
});
