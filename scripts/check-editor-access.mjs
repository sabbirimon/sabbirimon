#!/usr/bin/env node
/**
 * Check the editor access rules on the project.
 *
 * There are two things to check. The allowlist holds the addresses that
 * are allowed to edit, and the claim function is what puts an allowlisted
 * address into the editor table the first time it signs in.
 *
 * Run: node scripts/check-editor-access.mjs
 */

import { loadEnv } from './load-env.mjs';

loadEnv();

const DEFAULT_URL = 'https://zscjhwxeshnbslvqmpui.supabase.co';
const url = (process.env.SUPABASE_URL || DEFAULT_URL).replace(/\/+$/, '');
const key = process.env.SUPABASE_SERVICE_KEY || '';

if (!key) {
  console.error('Set SUPABASE_SERVICE_KEY to the secret key of the project.');
  process.exit(1);
}

const headers = {
  apikey: key,
  Authorization: 'Bearer ' + key,
  'Content-Type': 'application/json'
};

async function rest(path, options = {}) {
  const response = await fetch(url + '/rest/v1/' + path, { ...options, headers: { ...headers, ...options.headers } });
  const text = await response.text();
  if (!response.ok) throw Error(path + ' -> ' + response.status + ': ' + text.slice(0, 300));
  return text ? JSON.parse(text) : null;
}

const allowlist = await rest('admin_emails?select=email&order=email');
console.log('the allowlist holds ' + allowlist.length + ' address(es):');
for (const row of allowlist) console.log('  - ' + row.email);

const editors = await rest('site_editors?select=id');
console.log('\nsite_editors holds ' + editors.length + ' editor(s).');
console.log('The claim function fills this table the first time an allowlisted address signs in.');

const accounts = await fetch(url + '/auth/v1/admin/users?per_page=100', { headers });
const users = (await accounts.json()).users || [];
console.log('\naccounts that have signed in:');
for (const user of users) {
  const address = String(user.email || '').toLowerCase();
  const allowed = allowlist.some(row => row.email.toLowerCase() === address);
  console.log('  - ' + address + ' -> ' + (allowed ? 'on the allowlist' : 'not on the allowlist, learner only'));
}

const missing = allowlist.filter(row =>
  !users.some(user => String(user.email || '').toLowerCase() === row.email.toLowerCase()));
if (missing.length) {
  console.log('\nthese allowlisted addresses have not signed in yet:');
  for (const row of missing) console.log('  - ' + row.email);
  console.log('They join the editor table by themselves the first time they sign in.');
}
