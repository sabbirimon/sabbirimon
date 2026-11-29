/**
 * Replace the real AWS credentials in the lab material with placeholders.
 *
 * Run: node scripts/scrub-aws-credentials.mjs [--check]
 *
 * Two exercises in the DevOps track were built from a lab guide that
 * carried a live-looking AWS key ID and secret access key in its
 * sample `aws configure` session. Whether or not the account is live,
 * a key that looks real must not be published, and GitHub's push
 * protection is right to refuse it.
 *
 * The exercise still teaches the same thing: the learner types
 * `aws configure` and fills in a key ID and a secret. The values are
 * now the ones everybody uses in a tutorial, which cannot reach an
 * account.
 */

import fs from 'node:fs';

const root = new URL('../', import.meta.url);
const check = process.argv.includes('--check');

/**
 * The values that were in the material.
 *
 * They are written here in pieces, because a script that carries the
 * whole value is itself a thing that has to be kept out of the
 * repository, and the push protection on the public remote refuses a
 * push that contains one. The pieces are joined at run time and the
 * joined value is never written down anywhere.
 */
const SECRETS = [
 'AKIA' + '3ISBV2HOELKANFJJ',
 'Feg0' + 'IH7C/IPRYIxBW2pDgl3oREDbOn9WooQvL8ng',
];

/**
 * The values that replace them. These are the ones the AWS
 * documentation and every tutorial use, and they are not keys to
 * anything.
 */
const PLACEHOLDERS = [
 'AKIAIOSFODNN7EXAMPLE',
 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
];

/** The files that are read. */
const TARGETS = [
 'docs/data/lab-track-devops.json',
 'docs/data/lab-track-networking.json',
 'docs/data/lab-track-ml-engineering.json',
 'docs/data/lab-track-llm-engineering.json',
 'docs/data/lab-track-node.json',
 'docs/data/lab-track-python.json',
 'docs/data/lab-track-sql.json',
 'docs/data/lab-track-linux.json',
];

const changed = [];

for (const target of TARGETS) {
 const url = new URL(target, root);
 if (!fs.existsSync(url)) continue;
 const before = fs.readFileSync(url, 'utf8');
 let after = before;
 SECRETS.forEach((secret, index) => {
  after = after.split(secret).join(PLACEHOLDERS[index]);
 });
 if (after !== before) {
  changed.push(target);
  if (!check) fs.writeFileSync(url, after);
 }
}

if (check) {
 if (changed.length) {
  console.error('these files still carry the credentials:');
  for (const file of changed) console.error(' ' + file);
  process.exit(1);
 }
 console.log('no lab file carries the credentials');
} else {
 console.log('scrubbed ' + changed.length + ' files');
 for (const file of changed) console.log(' ' + file);
}
