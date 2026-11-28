/**
 * Read the local .env file into the environment.
 *
 * The scripts that talk to Supabase need the secret key, which is kept in
 * .env rather than in the repository. The values already in the
 * environment win, so a key passed in on the command line is not
 * overwritten.
 *
 * Run: import { loadEnv } from './load-env.mjs'; loadEnv();
 */

import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');

/** Load the .env file, if there is one. */
export function loadEnv(file = path.join(ROOT, '.env')) {
  if (!fs.existsSync(file)) return {};
  const values = {};
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    const text = line.trim();
    if (!text || text.startsWith('#')) continue;
    const at = text.indexOf('=');
    if (at < 1) continue;
    const name = text.slice(0, at).trim();
    let value = text.slice(at + 1).trim();
    // A quoted value keeps everything between the quotes.
    if (value.length > 1 && value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
    if (value.length > 1 && value.startsWith("'") && value.endsWith("'")) value = value.slice(1, -1);
    values[name] = value;
    // What is already set wins.
    if (process.env[name] === undefined) process.env[name] = value;
  }
  return values;
}

export default loadEnv;
