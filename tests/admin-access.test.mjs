/**
 * Who may edit the site.
 *
 * Two addresses may edit: sabbirimon@gmail.com and codeinc.bd@gmail.com.
 * The rule is enforced on the server, in the database, so these tests
 * check that the SQL, the panel and the sign-in page all say the same
 * thing and that nobody has quietly widened the list.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const sql = fs.readFileSync(
  new URL('../scripts/admin-access.sql', import.meta.url), 'utf8');
const admin = fs.readFileSync(
  new URL('../docs/admin/admin.js', import.meta.url), 'utf8');
const login = fs.readFileSync(
  new URL('../docs/login.html', import.meta.url), 'utf8');

/** The admin pages, which carry the sign-in panel. */
const ADMIN_DIR = new URL('../docs/admin/', import.meta.url);
const adminPages = fs.readdirSync(ADMIN_DIR, { recursive: true })
  .filter(name => String(name).endsWith('.html'))
  .map(name => new URL(String(name), ADMIN_DIR));

/** The two addresses that may edit. */
const EDITORS = ['sabbirimon@gmail.com', 'codeinc.bd@gmail.com'];

test('every admin page names the two editor addresses', () => {
  for (const address of EDITORS) {
    assert.ok(admin.includes(address),
      'the admin panel should name ' + address);
  }
  // Every admin page carries the sign-in panel, so every one of them
  // has to say who may edit.
  assert.ok(adminPages.length >= 10, 'there should be an admin page for each section');
  for (const page of adminPages) {
    const html = fs.readFileSync(page, 'utf8');
    for (const address of EDITORS) {
      assert.ok(html.includes(address),
        page.pathname + ' should name ' + address);
    }
  }
});

test('no page names another address as an editor', () => {
  // Every address the site shows has to be one of the two.
  const files = [new URL('../docs/admin/admin.js', import.meta.url), ...adminPages];
  for (const file of files) {
    const source = fs.readFileSync(file, 'utf8');
    const shown = source.match(/[\w.+-]+@[\w.-]+\.\w+/g) || [];
    for (const address of shown) {
      assert.ok(EDITORS.includes(address),
        file.pathname + ' should not name ' + address + ' as an editor');
    }
  }
});

test('the editor table is keyed on the user, not on the address', () => {
  // The table holds the user id, and the address is looked up when it
  // is checked, so changing an address in the list is what changes who
  // may edit.
  assert.match(sql, /insert into public\.site_editors\(id\)/);
  assert.match(sql, /join auth\.users u on u\.id = e\.id/);
});

test('editing needs both the editor table and the allowlist', () => {
  // Being on the editor table is not enough on its own, and being on
  // the allowlist is not enough on its own.
  const check = sql.slice(sql.indexOf('create or replace function public.can_edit_site'));
  assert.match(check, /from public\.site_editors e/);
  assert.match(check, /admin_emails/);
});

test('only an allowlisted address can claim editor access', () => {
  const claim = sql.slice(sql.indexOf('create or replace function public.claim_editor_access'));
  assert.match(claim, /not exists\(select 1 from public\.admin_emails/);
  // The claim only runs for a signed-in account.
  assert.match(claim, /auth\.uid\(\)/);
});

test('the editor functions are closed to the public', () => {
  // Both functions decide who may edit, so an anonymous caller must not
  // be able to run them.
  for (const name of ['can_edit_site', 'claim_editor_access']) {
    assert.match(sql, new RegExp('revoke all on function public\\.' + name + '\\(\\) from public,anon'));
    assert.match(sql, new RegExp('grant execute on function public\\.' + name + '\\(\\) to authenticated'));
  }
});

test('a signed-in account that cannot edit is told so', () => {
  // The panel has to say the sign-in worked, otherwise a reader thinks
  // the sign-in failed.
  assert.match(admin, /not on the editor list|is not one of the two/);
  assert.match(admin, /learner/);
});

test('the sign-in page offers more than one way in', () => {
  // A reader picks the method they prefer. GitHub only appears when
  // the project has it turned on.
  assert.match(login, /data-auth-provider="google"/);
  assert.match(login, /data-auth-provider="github"/);
  assert.match(login, /data-auth-email-form/);
});
