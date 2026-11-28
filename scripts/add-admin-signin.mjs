#!/usr/bin/env node
/**
 * Add the editor sign-in panel to every admin page.
 *
 * The panel is the same on each page. It shows a Google button that
 * starts the sign-in flow, and a note saying which addresses are on
 * the editor list. The run is idempotent: a page that already has the
 * panel is left alone.
 */

import fs from 'node:fs';
import path from 'node:path';

const ADMIN = path.resolve('docs/admin');

/** The pages, and how deep they sit, so the login link is right. */
function adminPages(dir, depth = 1) {
  const pages = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      pages.push(...adminPages(full, depth + 1));
    } else if (entry.name === 'index.html') {
      pages.push({ file: full, depth });
    }
  }
  return pages;
}

const PANEL = '<section id="signin" hidden><h2>Sign in to edit</h2>' +
  '<p>The curriculum studio is open to the editor accounts. Sign in with Google ' +
  'using one of the addresses on the editor list.</p>' +
  '<p><button type="button" data-admin-google>Continue with Google</button></p>' +
  '<p class="admin-note">The editor list holds two addresses: sabbirimon@gmail.com and codeinc.bd@gmail.com. ' +
  'Any other account can use the site as a learner but cannot edit it.</p></section>';

let changed = 0;
for (const { file, depth } of adminPages(ADMIN)) {
  let html = fs.readFileSync(file, 'utf8');
  if (html.includes('id="signin"')) continue;

  // The account link is the last thing before the first section, so
  // the panel goes straight after it.
  const match = html.match(/<a id="account"[^>]*>[^<]*<\/a>/);
  if (!match) {
    console.log('no account link in ' + file);
    continue;
  }
  const at = html.indexOf(match[0]) + match[0].length;
  html = html.slice(0, at) + PANEL + html.slice(at);
  fs.writeFileSync(file, html);
  changed += 1;
  console.log('added the sign-in panel to ' + path.relative('.', file));
}

console.log('\n' + changed + ' page(s) changed');
