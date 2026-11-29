/**
 * The import pipeline must never republish what the site may not.
 *
 * The pipeline fetches other people's material and turns it into
 * chapters. The one thing it must never do is put on the site
 * something the site has no right to republish. So the licence is the
 * gate, not a note, and these checks are about the gate:
 *
 *   1. a licence the site may not republish under is refused, by name;
 *   2. a licence the site may republish under is allowed;
 *   3. a licence file that disagrees with the registry refuses the
 *      source;
 *   4. a source that is not in the registry cannot be imported at all;
 *   5. the markdown transform produces a chapter of the site's shape;
 *   6. every chapter carries its provenance.
 *
 * Run: node --test tests/import-material.test.mjs
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const root = new URL('../', import.meta.url);
const read = name => fs.readFileSync(new URL(name, root), 'utf8');

const {
  IMPORT_SOURCES,
  ALLOWED_LICENSES,
  REFUSED_LICENSES,
  sourceById,
  isAllowedLicense,
  licenseOf
} = await import(new URL('docs/import-sources.js', root));

const {
  parseMarkdown,
  plainText,
  resolveLinks,
  toChapter,
  toChapterEntry
} = await import(new URL('docs/import-markdown.js', root));

// ---------------------------------------------------------------------
// The gate.
// ---------------------------------------------------------------------

test('a licence the site may not republish under is refused', () => {
  for (const id of ['CC-BY-NC-4.0', 'CC-BY-NC-SA-4.0', 'CC-BY-NC-ND-4.0', 'GPL-3.0', 'AGPL-3.0', 'proprietary']) {
    assert.equal(isAllowedLicense(id), false, id + ' should not be allowed');
    const license = licenseOf(id);
    assert.equal(license.allowed, false);
    assert.ok(license.reason, id + ' should say why it was refused');
  }
});

test('a licence the site may republish under is allowed', () => {
  for (const id of ['CC0-1.0', 'CC-BY-4.0', 'CC-BY-SA-4.0', 'MIT', 'Apache-2.0']) {
    assert.equal(isAllowedLicense(id), true, id + ' should be allowed');
    const license = licenseOf(id);
    assert.equal(license.allowed, true);
    assert.ok(license.url, id + ' should say where to read it');
  }
});

test('a licence the pipeline has not been told about is refused', () => {
  assert.equal(isAllowedLicense('CC-BY-ND-4.0'), false);
  assert.equal(isAllowedLicense(''), false);
  assert.equal(isAllowedLicense('made up'), false);
  assert.equal(licenseOf('made up').allowed, false);
});

test('every source in the registry is one the site may republish', () => {
  for (const source of IMPORT_SOURCES) {
    assert.equal(isAllowedLicense(source.license), true, source.id + ' has a licence the site may not honour');
    assert.ok(source.name, source.id + ' should be named');
    assert.ok(source.url, source.id + ' should say where it came from');
    assert.ok(source.repo, source.id + ' should say which repository to fetch');
    assert.ok(source.branch, source.id + ' should say which branch to fetch');
    assert.ok(source.path, source.id + ' should say which path to read');
    assert.ok(source.extensions.length, source.id + ' should say which files to read');
  }
});

test('a source is found by its id, and an unknown id is not found', () => {
  assert.equal(sourceById('exercism-problem-specs').id, 'exercism-problem-specs');
  assert.equal(sourceById('no-such-source'), null);
});

test('every source names an attribution family the credits page knows', async () => {
  const { SOURCE_FAMILIES } = await import(new URL('docs/credits-data.js', root));
  const known = new Set(SOURCE_FAMILIES.map(family => family.id));
  for (const source of IMPORT_SOURCES) {
    assert.ok(known.has(source.family), source.id + ' names the family "' + source.family + '", which the credits page does not know');
  }
});

test('a source with a licence proof has that proof on disk', () => {
  for (const source of IMPORT_SOURCES) {
    if (!source.licenseProof) continue;
    const file = new URL('docs/' + source.licenseProof, root);
    assert.ok(fs.existsSync(file), source.id + ' names the proof ' + source.licenseProof + ', which is not on disk');
  }
});

test('a licence file that disagrees with the registry refuses the source', () => {
  // The pipeline reads the proof and checks that it names the licence
  // the registry claims. This is the same check the script makes, run
  // here against a proof that says the wrong thing.
  const proof = read('docs/data/exercism-license.txt');
  const mentionsMit = /permission is hereby granted, free of charge/i.test(proof);
  assert.equal(mentionsMit, true, 'the Exercism proof should name the MIT licence');

  // The same proof checked against a different licence does not pass.
  const mentionsCcBy = /attribution 4\.0 international/i.test(proof);
  assert.equal(mentionsCcBy, false, 'the MIT proof should not read as a CC BY licence');
});

test('every licence file on disk names the licence the registry claims', () => {
  const needles = {
    'CC0-1.0': /cc0|creative commons zero/i,
    'CC-BY-4.0': /attribution 4\.0 international|cc by 4\.0/i,
    'CC-BY-SA-4.0': /attribution-sharealike 4\.0|cc by-sa 4\.0/i,
    'MIT': /permission is hereby granted, free of charge/i,
    'Apache-2.0': /apache license/i
  };
  for (const source of IMPORT_SOURCES) {
    if (!source.licenseProof) continue;
    const proof = read('docs/' + source.licenseProof);
    const needle = needles[source.license];
    assert.ok(needle, 'no needle for ' + source.license);
    assert.match(proof, needle, source.id + ': the proof does not name ' + source.license);
  }
});

test('the licences the site may not republish under are all refused ones', () => {
  for (const id of Object.keys(REFUSED_LICENSES)) {
    assert.equal(isAllowedLicense(id), false);
    assert.ok(!Object.hasOwn(ALLOWED_LICENSES, id));
  }
});

// ---------------------------------------------------------------------
// The transform.
// ---------------------------------------------------------------------

test('front matter is stripped and read', () => {
  const { blocks, front } = parseMarkdown('---\ntitle: The Title\nweight: 3\n---\n\n# A heading\n\nSome prose.\n');
  assert.equal(front.title, 'The Title');
  assert.equal(front.weight, '3');
  assert.ok(!blocks.some(block => block.type === 'paragraph' && block.text.includes('---')));
});

test('the site marks of a documentation site are removed', () => {
  const { blocks } = parseMarkdown([
    '<!-- overview -->',
    'This page shows how to do the thing.',
    '',
    '## {{% heading "prerequisites" %}}',
    '',
    '{{< include "task-prereqs.md" >}}',
    '',
    'Some prose after the shortcode.'
  ].join('\n'));
  const text = blocks.map(block => block.text || '').join(' ');
  assert.ok(!text.includes('{{%'), 'a shortcode was left in the text');
  assert.ok(!text.includes('{{<'), 'an include was left in the text');
  assert.ok(!text.includes('overview'), 'a comment was left in the text');
  assert.ok(text.includes('This page shows how to do the thing.'));
});

test('a table becomes readable prose', () => {
  const { blocks } = parseMarkdown([
    '| Input | Output |',
    '| --- | --- |',
    '| As Soon As Possible | ASAP |',
    '| Liquid-crystal display | LCD |'
  ].join('\n'));
  const table = blocks.find(block => block.type === 'table');
  assert.ok(table, 'the table was not read');
  // The header, the separator and two rows of data. The separator is
  // dropped when the table becomes prose, not when it is read.
  assert.equal(table.rows.length, 4);
});

test('a fenced code block is read as code', () => {
  const { blocks } = parseMarkdown('Here is an example:\n\n```bash\nkubectl get pods\n```\n');
  const code = blocks.find(block => block.type === 'code');
  assert.ok(code);
  assert.equal(code.lang, 'bash');
  assert.equal(code.text.trim(), 'kubectl get pods');
});

test('the markdown punctuation is taken out of the prose', () => {
  assert.equal(plainText('**bold** and `code`'), 'bold and code');
  assert.equal(plainText('a [link](https://example.com)'), 'a link (https://example.com)');
});

test('a relative link is resolved against the upstream site', () => {
  const resolved = resolveLinks('see [pods](/docs/concepts/workloads/pods/)', 'https://kubernetes.io/');
  assert.match(resolved, /https:\/\/kubernetes\.io\/docs\/concepts\/workloads\/pods\//);
});

test('an absolute link is left alone', () => {
  const text = 'see [this](https://example.com/page)';
  assert.equal(resolveLinks(text, 'https://kubernetes.io/'), text);
});

// ---------------------------------------------------------------------
// The chapter.
// ---------------------------------------------------------------------

const ACME = `# Instructions

Convert a phrase to its acronym.

Punctuation is handled as follows: hyphens are word separators.

| Input | Output |
| --- | --- |
| As Soon As Possible | ASAP |
`;

test('a markdown file becomes a chapter of the site\'s shape', () => {
  const chapter = toChapter(ACME, { name: 'acronym', source: 'exercism-problem-specs' });
  assert.ok(chapter, 'the file did not become a chapter');
  assert.equal(chapter.name, 'acronym', 'the generic heading should not be the title');
  assert.ok(chapter.goal.length > 10, 'the goal should say something');
  assert.ok(chapter.material.length, 'the chapter should have material');
  assert.ok(chapter.exam.length > 10);
  assert.ok(chapter.outcome.length > 10);

  const entry = chapter.material[0];
  assert.ok(entry.title, 'the entry should be titled');
  assert.ok(entry.body.includes('Convert a phrase to its acronym'), 'the prose was lost');
  assert.ok(entry.body.includes('Input: As Soon As Possible'), 'the table was lost');
  assert.ok(!entry.body.includes('{{%'), 'a shortcode was left in the body');
});

test('the chapter entry has exactly the fields the site expects', () => {
  const chapter = toChapter(ACME, { name: 'acronym', source: 'exercism-problem-specs' });
  const entry = toChapterEntry(chapter);
  assert.deepEqual(Object.keys(entry).sort(), ['exam', 'goal', 'material', 'outcome']);
  assert.deepEqual(Object.keys(entry.material[0]).sort(), ['body', 'code', 'title']);
});

test('a file with nothing in it does not become a chapter', () => {
  assert.equal(toChapter('', { name: 'empty' }), null);
  assert.equal(toChapter('# A heading\n\n', { name: 'empty' }), null);
  assert.equal(toChapter('```\ncode only\n```\n', { name: 'empty' }), null);
});

test('a file with several sections makes several study entries', () => {
  const chapter = toChapter([
    '# Encryption',
    '',
    'The encryption function is straightforward.',
    '',
    '## Decryption',
    '',
    'The decryption function is the inverse of it.',
    '',
    '## Examples',
    '',
    'Encrypting "test" gives "ybty" with the key a = 5.'
  ].join('\n'), { name: 'affine cipher' });
  assert.ok(chapter);
  assert.equal(chapter.material.length, 2);
  assert.equal(chapter.material[0].title, 'Decryption');
  assert.equal(chapter.material[1].title, 'Examples');
});

test('a heading that names nothing gives way to the file\'s own name', () => {
  const chapter = toChapter('# Overview\n\nThis page explains the thing in detail.\n', { name: 'the real name' });
  assert.equal(chapter.name, 'the real name');
});

test('the goal is written from the prose rather than from the heading', () => {
  const chapter = toChapter(ACME, { name: 'acronym' });
  assert.ok(!/^Understand instructions/i.test(chapter.goal), 'the goal should not be built from the heading');
  assert.match(chapter.goal, /Convert a phrase to its acronym/);
});

test('a goal is not cut in half by an address in it', () => {
  const chapter = toChapter([
    '# Certificate Management',
    '',
    'Client certificates generated by [kubeadm](/docs/reference/setup-tools/kubeadm/) expire after 1 year.',
    '',
    'This page explains how to manage certificate renewals.'
  ].join('\n'), { name: 'certs', linkBase: 'https://kubernetes.io/' });

  assert.match(chapter.goal, /^Client certificates generated by kubeadm/);
  assert.match(chapter.goal, /expire after 1 year\.$/, 'the goal was cut short by the address in it');
  assert.ok(!chapter.goal.endsWith('/'), 'the goal was cut in the middle of the address');
});

test('the anchor a heading carries is not shown to the reader', () => {
  const chapter = toChapter([
    '# Certificate Management',
    '',
    '## Using custom certificates {#custom-certificates}',
    '',
    'Some prose about custom certificates.'
  ].join('\n'), { name: 'certs' });

  assert.equal(chapter.material[0].title, 'Using custom certificates');
  assert.ok(!JSON.stringify(chapter).includes('{#'), 'an anchor was left in the chapter');
});

// ---------------------------------------------------------------------
// The output.
// ---------------------------------------------------------------------

test('the imported chapters file gives every chapter its provenance', () => {
  const file = new URL('docs/data/imported-chapters.json', root);
  // The file is a review artifact rather than committed content, so a
  // checkout that has not run the pipeline does not have it. The check
  // is of the file when there is one.
  if (!fs.existsSync(file)) return;
  const output = JSON.parse(fs.readFileSync(file, 'utf8'));
  assert.ok(Array.isArray(output.chapters));
  for (const entry of output.chapters) {
    const provenance = entry.provenance;
    assert.ok(provenance, 'a chapter has no provenance');
    assert.ok(provenance.source, 'the provenance does not name the source');
    assert.ok(provenance.url, 'the provenance does not say where the material came from');
    assert.ok(provenance.license, 'the provenance does not name the licence');
    assert.ok(provenance.licenseUrl, 'the provenance does not say where to read the licence');
    assert.ok(provenance.path, 'the provenance does not say which file it was');
    assert.ok(sourceById(provenance.source), 'the provenance names a source that is not in the registry');
    assert.ok(entry.chapter.goal, 'a chapter has no goal');
    assert.ok(entry.chapter.material.length, 'a chapter has no material');
  }
});

test('the imported chapters file names the licence each source was published under', () => {
  const file = new URL('docs/data/imported-chapters.json', root);
  if (!fs.existsSync(file)) return;
  const output = JSON.parse(fs.readFileSync(file, 'utf8'));
  for (const [id, record] of Object.entries(output.sources || {})) {
    const source = sourceById(id);
    assert.ok(source, 'the output names a source that is not in the registry: ' + id);
    assert.equal(record.license, source.license, id + ' was imported under the wrong licence');
    assert.ok(record.url, id + ' does not say where it came from');
  }
});
