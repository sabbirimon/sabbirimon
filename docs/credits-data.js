/**
 * The attribution vocabulary.
 *
 * Every exercise on the site carries where it came from. The wording
 * is not uniform: some say "Adapted from the IMON Labs collection,
 * NodeJS Labs", some say "Original for this site, topic list from the
 * CompTIA A+ objectives", and some say nothing at all and leave the
 * attribution to the file they live in.
 *
 * This module turns all of that into a small set of families. A family
 * is one upstream with one licence, so the credits page can list it
 * once and the workbench can name it in one line.
 *
 * The families are the honest ones. Two of them are built on
 * published exam objectives, which are trademarks rather than
 * licensed material, and they say so instead of borrowing a licence
 * name that does not apply.
 */

/**
 * One family of source material.
 *
 * `match` decides whether an exercise belongs to the family. It is
 * given the exercise's own `origin` and `source` strings, and the
 * file-level source when the exercise has none of its own.
 *
 * `license` is the licence of the upstream. It is empty where the
 * upstream publishes no licence that applies, which is the case for
 * the two exam-objective families: a trademark is not a licence.
 */
const family = (id, name, detail, match, extra = {}) => ({
  id, name, detail, match,
  // `fileMatch` is checked against the source of the file an exercise
  // lives in, and only when the exercise carries no origin of its
  // own. Without it the whole-file attribution — "topic list from the
  // w3schools reference" — would be lost.
  fileMatch: null,
  url: '',
  license: '',
  licenseUrl: '',
  trademark: false,
  ...extra
});

/**
 * The families, in the order the credits page lists them.
 *
 * The order is deliberate: the material adapted from an external
 * collection comes first, because it is the largest body of work and
 * the one a reader most needs named. The original material comes last.
 */
export const SOURCE_FAMILIES = [
  family(
    'imon-labs',
    'The IMON Labs collection',
    'Labs adapted from the IMON Labs collection, across sixty-odd topics: Kubernetes, Docker, Terraform, AWS, MLOps, LLMOps, Postgres, Redis, Ansible, Helm and more. Each was rewritten as a browser exercise with a brief, a starter file and a checker.',
    (origin, source) => /^imon-labs/.test(source || '') || /^Adapted from the IMON Labs collection/.test(origin || ''),
    { fileMatch: /IMON Labs collection/ }
  ),
  family(
    'original-plus',
    'CompTIA A+ objectives',
    'Written for this site from the published CompTIA A+ 220-1201 and 220-1202 objectives. The objectives are the basis of the material, not licensed content.',
    (origin) => /CompTIA A\+/.test(origin || ''),
    { trademark: true, fileMatch: /CompTIA A\+/ }
  ),
  family(
    'original-ccna',
    'Cisco CCNA 200-301 objectives',
    'Written for this site from the published Cisco CCNA 200-301 exam objectives and blueprint. The objectives are the basis of the material, not licensed content.',
    (origin) => /CCNA 200-301|Cisco 200-301/.test(origin || ''),
    { trademark: true, fileMatch: /CCNA|Cisco/ }
  ),
  family(
    'original-containerlab',
    'containerlab.dev documentation',
    'Written for this site, following the containerlab.dev documentation for the topology and the command shape.',
    (origin) => /containerlab\.dev/.test(origin || ''),
    { fileMatch: /containerlab/ }
  ),
  family(
    'kubernetes-docs',
    'The Kubernetes documentation',
    'Adapted from the Kubernetes documentation, which is published under Creative Commons Attribution 4.0. The Kubernetes track follows it.',
    (origin, source) => /kubernetes\/website/.test(source || '') || /Kubernetes documentation/.test(origin || ''),
    { license: 'CC BY 4.0', licenseUrl: 'https://github.com/kubernetes/website/blob/main/LICENSE', url: 'https://kubernetes.io/docs/', fileMatch: /kubernetes/ }
  ),
  family(
    'openssf-education',
    'The OpenSSF education material',
    'Adapted from the OpenSSF course material, which is published under the Apache Licence 2.0.',
    (origin, source) => /ossf\/education/.test(source || '') || /OpenSSF/.test(origin || ''),
    { license: 'Apache 2.0', licenseUrl: 'https://github.com/ossf/education/blob/main/LICENSE', url: 'https://openssf.org/', fileMatch: /OpenSSF|ossf/ }
  ),
  family(
    'codedex',
    'Codédex courses',
    'Adapted from the Codédex html-101, css-101 and challenge-packs course repositories.',
    (origin, source) => /Codédex/.test(origin || '') || /^html-101|^css-101|challenge-packs/.test(source || ''),
    { license: 'MIT', licenseUrl: 'https://github.com/codedex-io/html-101/blob/main/LICENSE', url: 'https://codedex.io/', fileMatch: /Codédex|codedex/ }
  ),
  family(
    'exercism',
    'Exercism practice cases',
    'Adapted from the Exercism problem specifications.',
    (origin, source) => /Exercism/.test(origin || '') || /exercism/.test(source || ''),
    { license: 'MIT', licenseUrl: 'https://github.com/exercism/problem-specifications/blob/main/LICENSE', url: 'https://exercism.org/', fileMatch: /Exercism/ }
  ),
  family(
    'mdn',
    'MDN Learning Area',
    'Adapted from the MDN Learning Area examples.',
    (origin, source) => /MDN/.test(origin || '') || /mdn/.test(source || ''),
    { license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', url: 'https://developer.mozilla.org/', fileMatch: /MDN/ }
  ),
  family(
    'w3schools',
    'w3schools reference and lesson set',
    'Written for this site, following the topic lists and the module lesson set published by w3schools.',
    (origin, source) => /w3schools/.test(origin || '') || /^w3schools/.test(source || ''),
    { license: 'MIT', licenseUrl: 'https://github.com/w3schools/module/blob/master/LICENSE', url: 'https://www.w3schools.com/', fileMatch: /w3schools/ }
  ),
  family(
    'bench',
    'The Phone Bench and SQL Bench courses',
    'Written for the in-house bench courses. The material is original to this site.',
    (origin) => /Written for the (Phone|SQL) Bench course/.test(origin || '')
  ),
  family(
    'original-site',
    'Original for this site',
    'Written for this site. The exercises are original work and carry no third-party licence.',
    (origin) => /Original for this site|Original IMON World exercise|IMON\.world exercises/.test(origin || ''),
    { fileMatch: /IMON\.world exercises|written for this site|Circuits & Signals/i }
  )
];

/** The quiz bank, which is not an exercise but is still third-party material. */
export const QUIZ_SOURCE = {
  id: 'opentdb',
  name: 'Open Trivia DB',
  detail: 'The general-knowledge questions in the course quizzes come from Open Trivia DB, which is released under CC BY-SA 4.0.',
  url: 'https://opentdb.com/',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
};

/** The licence texts that are published on the site as plain files. */
export const LICENSE_TEXTS = [
  { id: 'exercism', label: 'The Exercism licence (MIT)', path: 'data/exercism-license.txt' },
  { id: 'mdn', label: 'The MDN Learning Area licence (CC0 1.0)', path: 'data/mdn-license.txt' },
  { id: 'kubernetes', label: 'The Kubernetes documentation licence (CC BY 4.0)', path: 'data/kubernetes-license.txt' },
  { id: 'openssf', label: 'The OpenSSF education licence (Apache 2.0)', path: 'data/openssf-license.txt' }
];

/**
 * The family an exercise belongs to.
 *
 * The exercise's own strings are checked first. When it has none,
 * the file it lives in carries the attribution instead, and that is
 * what the 583 exercises with an empty origin rely on.
 *
 * The file-level fallback only fires when exactly one family matches
 * the file's source. The AI Lab file reads "IMON.world exercises and
 * adapted Exercism practice cases (MIT)", which names two upstreams:
 * the twelve Exercism cases in it carry their own origin and are
 * credited to Exercism, while the fifty-seven exercises beside them
 * are the AI Lab's own work and must not be claimed by Exercism
 * because the file happens to mention it.
 *
 * Returns the family id. An exercise with no origin and no file
 * source is original work.
 */
export function familyFor(origin, source, fileSource) {
  for (const candidate of SOURCE_FAMILIES) {
    if (candidate.match(origin, source)) return candidate.id;
  }

  // The exercise named nothing, so the file it lives in names it —
  // but only when the file names one upstream and not two.
  const file = String(fileSource || '');
  if (file) {
    const matches = SOURCE_FAMILIES.filter(candidate => candidate.fileMatch && candidate.fileMatch.test(file));
    if (matches.length === 1) return matches[0].id;
  }

  return 'original-site';
}

/** The family object for an id. */
export function familyById(id) {
  return SOURCE_FAMILIES.find(candidate => candidate.id === id) || null;
}

/**
 * The one-line credit for an exercise.
 *
 * This is what the workbench shows under the exercise. It names the
 * family and the licence, so a reader knows both where the material
 * came from and what they may do with it.
 */
export function creditFor(exercise, fileSource, fileLicense) {
  const origin = exercise?.origin || '';
  const source = exercise?.source || '';
  const id = familyFor(origin, source, fileSource);
  const found = familyById(id);

  const parts = [];
  if (found) parts.push(found.name);

  /*
   * The licence.
   *
   * The family's own licence wins when it has one, because that is the
   * licence of the upstream the exercise was adapted from. The file's
   * licence is only a fallback, for the families whose upstream
   * publishes no licence that applies.
   *
   * It matters which comes first. The Code Lab file carries MIT, and it
   * holds the three MDN table exercises as well as the Codédex ones.
   * Taking the file's licence first named the MDN exercises "MDN
   * Learning Area · MIT", when MDN is CC0 1.0 — the file's licence
   * described its neighbours, not them.
   */
  const familyLicense = (found && found.license) || '';
  const fileValue = fileLicense || '';
  const license = familyLicense || (isLicenseName(fileValue) ? fileValue : '');

  // A trademark notice is not a licence name, so it is not shown as
  // one. The families that are built on exam objectives carry their
  // notice in their note on the credits page instead.
  if (license) parts.push(license);

  if (!parts.length) return '';
  return parts.join(' · ');
}

/**
 * Is this string a licence name rather than a sentence?
 *
 * A licence names itself in a few characters: "MIT", "CC0 1.0",
 * "Apache 2.0". A trademark notice is a sentence, and a sentence is
 * not a licence.
 */
function isLicenseName(value) {
  return /^[A-Z0-9. -]{2,24}$/.test(value);
}

/**
 * The one-line credit for a whole course.
 *
 * A course can hold material from more than one upstream — the AI Lab
 * holds the site's own exercises beside twelve Exercism cases. So the
 * line names every family the course holds, largest first, rather than
 * claiming the first exercise's family for the whole course.
 */
export function courseCredit(exercises, fileSource, fileLicense) {
  const counts = new Map();
  for (const exercise of exercises || []) {
    const id = familyFor(exercise?.origin || '', exercise?.source || '', fileSource);
    counts.set(id, (counts.get(id) || 0) + 1);
  }

  const families = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([id]) => familyById(id))
    .filter(Boolean);

  if (!families.length) return '';

  /*
   * The licence of each family, where it has one.
   *
   * A course can hold several families with several licences, and
   * naming one licence for the whole course would be wrong: the Code
   * Lab is MIT from Codédex and CC0 1.0 from MDN.
   *
   * So each family carries its own licence. A licence that every
   * family shares is named once at the end rather than repeated after
   * each name, and a family whose licence differs from the rest is
   * named with its own beside it.
   *
   * The file's licence is the fallback, for the families whose upstream
   * publishes no licence that applies. It is only used when no family
   * in the course names one.
   */
  const fallback = isLicenseName(fileLicense || '') ? fileLicense : '';
  const licenses = families.map(item => item.license || fallback);

  // The licence most of the families agree on, when they all agree.
  const distinct = [...new Set(licenses)];
  const shared = distinct.length === 1 ? distinct[0] : '';

  const parts = families.map((item, index) => {
    const license = licenses[index];
    if (!license) return item.name;
    if (shared && license === shared) return item.name;
    return item.name + ' · ' + license;
  });

  if (shared) parts.push(shared);

  return parts.join(' · ');
}
