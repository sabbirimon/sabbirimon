/**
 * The source credits must be true of every exercise.
 *
 * The site publishes 2,279 exercises adapted from other people's work,
 * written from published exam objectives, and written for this site. A
 * reader is entitled to know which is which, and to know the licence
 * that comes with it.
 *
 * So the checks here are not about the page rendering. They are about
 * the attribution being right:
 *
 *   1. every exercise resolves to exactly one family;
 *   2. the counts in the generated file add up to the published total;
 *   3. an exercise that names its own upstream is credited to it, and
 *      one that names nothing falls back to the file it lives in;
 *   4. a file that names two upstreams does not hand its unattributed
 *      exercises to either of them;
 *   5. the two trademark families do not claim a software licence.
 *
 * Run: node --test tests/credits.test.mjs
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const root = new URL('../', import.meta.url);
const read = name => fs.readFileSync(new URL(name, root), 'utf8');

const {
  SOURCE_FAMILIES,
  QUIZ_SOURCE,
  LICENSE_TEXTS,
  familyFor,
  familyById,
  creditFor,
  courseCredit
} = await import('../docs/credits-data.js');

const credits = JSON.parse(read('docs/data/credits.json'));
const index = JSON.parse(read('docs/data/course-index.json'));

/** The exercises of the site, as the catalog publishes them. */
const exercises = index.courses.flatMap(course =>
  course.exercises.map(exercise => ({ ...exercise, course: course.id }))
);

// -----------------------------------------------------------------------
// The families.
// -----------------------------------------------------------------------

test('every family has a name, a detail and a matcher', () => {
  for (const family of SOURCE_FAMILIES) {
    assert.ok(family.id, 'a family needs an id');
    assert.ok(family.name, family.id + ' needs a name');
    assert.ok(family.detail, family.id + ' needs a detail');
    assert.equal(typeof family.match, 'function', family.id + ' needs a matcher');
  }
});

test('the family ids are unique', () => {
  const ids = SOURCE_FAMILIES.map(family => family.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('every family in the generated file is a known family', () => {
  for (const family of credits.families) {
    assert.ok(familyById(family.id), 'unknown family ' + family.id);
  }
});

test('every family with exercises appears in the generated file', () => {
  const listed = new Set(credits.families.map(family => family.id));
  for (const family of SOURCE_FAMILIES) {
    const count = exercises.filter(exercise =>
      familyFor(exercise.origin, exercise.source, '') === family.id
    ).length;
    if (count) assert.ok(listed.has(family.id), family.id + ' is missing from the page');
  }
});

// -----------------------------------------------------------------------
// The resolver.
// -----------------------------------------------------------------------

test('an exercise that names its upstream is credited to it', () => {
  const cases = [
    ['Adapted from the IMON Labs collection, NodeJS Labs', 'imon-labs'],
    ['Original for this site, topic list from the CompTIA A+ memory objectives', 'original-plus'],
    ['Original for this site, topic list from the CCNA 200-301 packet capture objectives', 'original-ccna'],
    ['Original for this site, following the containerlab.dev documentation', 'original-containerlab'],
    ['Codédex css-101 (MIT)', 'codedex'],
    ['Exercism (MIT), adapted for IMON.world', 'exercism'],
    ['MDN Learning Area (CC0 1.0)', 'mdn'],
    ['Written for the Phone Bench course', 'bench']
  ];
  for (const [origin, expected] of cases) {
    assert.equal(familyFor(origin, '', ''), expected, origin);
  }
});

test('an exercise that names nothing falls back to the file it lives in', () => {
  assert.equal(
    familyFor('', '', 'Original for this site, topic list from the w3schools reference'),
    'w3schools'
  );
});

test('a file that names two upstreams hands its unattributed exercises to neither', () => {
  // The AI Lab file reads "IMON.world exercises and adapted Exercism
  // practice cases (MIT)". The fifty-seven exercises in it that carry
  // no origin of their own are the AI Lab's own work, and the twelve
  // that do carry one are the Exercism cases.
  const file = 'IMON.world exercises and adapted Exercism practice cases (MIT)';
  assert.equal(familyFor('', '', file), 'original-site');
  assert.equal(familyFor('Exercism (MIT), adapted for IMON.world', '', file), 'exercism');
});

test('an exercise with no origin and no file source is original work', () => {
  assert.equal(familyFor('', '', ''), 'original-site');
});

test('every published exercise resolves to exactly one family', () => {
  for (const exercise of exercises) {
    const id = familyFor(exercise.origin, exercise.source, '');
    assert.ok(id, exercise.id + ' resolved to nothing');
    assert.ok(familyById(id), exercise.id + ' resolved to the unknown family ' + id);
  }
});

test('every exercise still has a working workbench URL', () => {
  // The catalog builds the URL from the site origin and the exercise
  // id. Adding the attribution to the index once shadowed that origin
  // and every link lost its address, so the URL is checked here.
  for (const exercise of exercises) {
    assert.match(exercise.url, /^https:\/\/imon\.com\.bd\/[a-z-]+\.html\?exercise=.+/, exercise.id + ' has a broken URL');
  }
});

// -----------------------------------------------------------------------
// The counts.
// -----------------------------------------------------------------------

test('the family counts add up to the published total', () => {
  const sum = credits.families.reduce((total, family) => total + family.count, 0);
  assert.equal(sum, credits.totals.exercises);
});

test('the published total is the number of published exercises', () => {
  assert.equal(credits.totals.exercises, exercises.length);
  assert.equal(credits.totals.exercises, index.exerciseCount);
});

test('the counts on the page match the counts in the machine-readable file', () => {
  for (const family of credits.families) {
    const sum = family.courses.reduce((total, course) => total + course.count, 0);
    assert.equal(sum, family.count, family.id + ' course counts do not add up');
  }
});

// -----------------------------------------------------------------------
// The licences.
// -----------------------------------------------------------------------

test('the two exam-objective families carry no software licence', () => {
  for (const id of ['original-plus', 'original-ccna']) {
    const family = familyById(id);
    assert.ok(family.trademark, id + ' should be flagged as a trademark family');
    assert.equal(family.license, '', id + ' must not name a licence');
    assert.equal(family.licenseUrl, '', id + ' must not name a licence');
  }
});

test('the families with a licence name it', () => {
  for (const id of ['codedex', 'exercism', 'mdn', 'w3schools']) {
    assert.ok(familyById(id).license, id + ' should name a licence');
    assert.ok(familyById(id).licenseUrl, id + ' should link its licence');
  }
});

test('the quiz bank names its licence', () => {
  assert.ok(QUIZ_SOURCE.license);
  assert.ok(QUIZ_SOURCE.licenseUrl);
  assert.equal(QUIZ_SOURCE.id, 'opentdb');
});

test('the licence texts on disk are the ones the page links', () => {
  for (const item of LICENSE_TEXTS) {
    assert.ok(fs.existsSync(new URL('docs/' + item.path, root)), item.path + ' is missing');
  }
  for (const item of credits.licenseTexts) {
    assert.ok(fs.existsSync(new URL('docs/' + item.path, root)), item.path + ' is missing');
  }
});

// -----------------------------------------------------------------------
// The credit line.
// -----------------------------------------------------------------------

test('the credit line names the family and the licence', () => {
  const credit = creditFor(
    { origin: 'Adapted from the IMON Labs collection, NodeJS Labs' },
    '',
    'MIT'
  );
  assert.match(credit, /IMON Labs collection/);
  assert.match(credit, /MIT/);
});

test('the credit line of an original exercise says so', () => {
  const credit = creditFor({ origin: 'Original for this site' }, '', '');
  assert.match(credit, /Original for this site/);
});

test('the credit line does not invent a licence for a trademark family', () => {
  const credit = creditFor(
    { origin: 'Original for this site, topic list from the CompTIA A+ memory objectives' },
    '',
    'Trademark of CompTIA'
  );
  assert.match(credit, /CompTIA A\+ objectives/);
  assert.doesNotMatch(credit, /Trademark of CompTIA/);
});

test("a family's own licence wins over the file's licence", () => {
  /*
   * The Code Lab file carries MIT, and it holds the three MDN table
   * exercises beside the Codédex ones. Taking the file's licence
   * first named the MDN exercises "MDN Learning Area · MIT", when MDN
   * is CC0 1.0 — the file's licence described its neighbours, not
   * them.
   */
  const credit = creditFor(
    { origin: 'MDN Learning Area (CC0 1.0)' },
    'Codédex course repositories and the MDN Learning Area table examples',
    'MIT'
  );
  assert.match(credit, /MDN Learning Area/);
  assert.match(credit, /CC0 1\.0/);
  assert.doesNotMatch(credit, /MIT/);
});

test("the file's licence is used when the family has none", () => {
  const credit = creditFor(
    { origin: 'Adapted from the IMON Labs collection, NodeJS Labs' },
    '',
    'MIT'
  );
  assert.match(credit, /IMON Labs collection/);
  assert.match(credit, /MIT/);
});

test('a course credit gives each family its own licence', () => {
  /*
   * The Code Lab is MIT from Codédex and CC0 1.0 from MDN. One licence
   * for the whole course would be wrong, whichever it was.
   */
  const line = courseCredit(
    [
      { origin: 'Adapted from the Codédex css-101 course' },
      { origin: 'MDN Learning Area (CC0 1.0)' }
    ],
    '',
    'MIT'
  );
  assert.match(line, /Codédex courses · MIT/);
  assert.match(line, /MDN Learning Area · CC0 1\.0/);
});

// -----------------------------------------------------------------------
// The page.
// -----------------------------------------------------------------------

test('the credits page exists with a canonical and a description', () => {
  const html = read('docs/credits.html');
  assert.match(html, /<link rel="canonical" href="https:\/\/imon\.com\.bd\/credits\.html">/);
  assert.match(html, /<meta name="description" content="[^"]+">/);
  assert.match(html, /<title>Source credits · IMON\.world<\/title>/);
});

test('the credits page names every family', () => {
  const html = read('docs/credits.html');
  for (const family of credits.families) {
    assert.ok(html.includes(family.name), family.name + ' is missing from the page');
  }
});

test('the credits page says the counts are generated', () => {
  const html = read('docs/credits.html');
  assert.match(html, /generated from the same course data/);
});

test('the credits page links the licence texts on disk', () => {
  const html = read('docs/credits.html');
  for (const item of credits.licenseTexts) {
    assert.ok(html.includes(item.path), item.path + ' is not linked');
  }
});

test('the site links the credits page from its utilities', () => {
  const pages = fs.readdirSync(new URL('docs/', root)).filter(name => name.endsWith('.html'));
  const withNav = pages.filter(name =>
    fs.readFileSync(new URL('docs/' + name, root), 'utf8').includes('class="site-utilities"')
  );
  assert.ok(withNav.length >= 9, 'the utilities nav should be on at least nine pages');
  for (const name of withNav) {
    const html = fs.readFileSync(new URL('docs/' + name, root), 'utf8');
    assert.ok(html.includes('href="credits.html"'), name + ' does not link the credits page');
  }
});

test('the track pages carry a credit element for the workbench to fill', () => {
  const pages = fs.readdirSync(new URL('docs/', root)).filter(name => name.endsWith('.html'));
  const tracks = pages.filter(name =>
    fs.readFileSync(new URL('docs/' + name, root), 'utf8').includes('data-track-source')
  );
  assert.ok(tracks.length >= 19, 'expected nineteen track pages');
  for (const name of tracks) {
    const html = fs.readFileSync(new URL('docs/' + name, root), 'utf8');
    assert.ok(html.includes('data-track-credit'), name + ' has no credit element');
  }
});

test('the Code Lab carries a credit element too', () => {
  const html = read('docs/lab.html');
  assert.ok(html.includes('data-lab-credit'));
});

// -----------------------------------------------------------------------
// The course credit.
// -----------------------------------------------------------------------

test('a course that holds one upstream names it', () => {
  const line = courseCredit(
    [{ origin: 'Original for this site' }, { origin: 'Original for this site' }],
    '',
    'MIT'
  );
  assert.equal(line, 'Original for this site · MIT');
});

test('a course that holds two upstreams names both, largest first', () => {
  const line = courseCredit(
    [
      { origin: 'Original for this site' },
      { origin: 'Original for this site' },
      { origin: 'Exercism (MIT), adapted for IMON.world' }
    ],
    '',
    'MIT'
  );
  assert.equal(line, 'Original for this site · Exercism practice cases · MIT');
});

test('a course credit does not claim a trademark as a licence', () => {
  const line = courseCredit(
    [{ origin: 'Original for this site, topic list from the CompTIA A+ memory objectives' }],
    '',
    'Trademark of CompTIA'
  );
  assert.equal(line, 'CompTIA A+ objectives');
});
