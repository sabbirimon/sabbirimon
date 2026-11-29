/**
 * The registry of open sources the import pipeline may draw from.
 *
 * The site publishes material adapted from other people's work. The
 * terms of that work are not uniform, and a pipeline that fetched
 * whatever it was pointed at would happily pull in something the site
 * has no right to republish. So the licence is not a note attached
 * after the fact: it is the gate. A source is either listed here, with
 * the licence it is published under, or the pipeline refuses it.
 *
 * The licences that may be republished on this site are the ones that
 * ask for nothing beyond attribution and, at the worst, that the
 * derivative be published under the same terms:
 *
 *   CC0 1.0     no conditions at all
 *   CC BY 4.0   attribution
 *   CC BY-SA    attribution, and derivatives share the licence
 *   MIT         attribution, in a notice
 *   Apache-2.0  attribution, and a notice of the change
 *
 * Two are deliberately absent:
 *
 *   CC BY-NC    the licence forbids commercial use, and this site
 *               publishes courses for sale
 *   CC BY-NC-SA the same, plus share-alike
 *
 * A source with a licence the site cannot honour is not in this file,
 * and there is no way to add one at the command line: the pipeline
 * refuses anything it does not find here.
 */

/**
 * The licences the site may republish under, and what each one asks
 * for. The `requires` list is what the pipeline puts on the record for
 * every chapter it takes from that source.
 */
export const ALLOWED_LICENSES = {
  'CC0-1.0': {
    id: 'CC0-1.0',
    name: 'CC0 1.0 Universal',
    url: 'https://creativecommons.org/publicdomain/zero/1.0/',
    // Nothing is required, but the origin is still named.
    requires: ['attribution'],
    shareAlike: false
  },
  'CC-BY-4.0': {
    id: 'CC-BY-4.0',
    name: 'Creative Commons Attribution 4.0',
    url: 'https://creativecommons.org/licenses/by/4.0/',
    requires: ['attribution'],
    shareAlike: false
  },
  'CC-BY-SA-4.0': {
    id: 'CC-BY-SA-4.0',
    name: 'Creative Commons Attribution-ShareAlike 4.0',
    url: 'https://creativecommons.org/licenses/by-sa/4.0/',
    requires: ['attribution', 'shareAlike'],
    shareAlike: true
  },
  'MIT': {
    id: 'MIT',
    name: 'The MIT Licence',
    url: 'https://opensource.org/license/mit',
    requires: ['attribution'],
    shareAlike: false
  },
  'Apache-2.0': {
    id: 'Apache-2.0',
    name: 'The Apache Licence 2.0',
    url: 'https://www.apache.org/licenses/LICENSE-2.0',
    requires: ['attribution', 'noticeOfChange'],
    shareAlike: false
  }
};

/**
 * The licences the site may not republish under.
 *
 * They are listed so that the pipeline can say why it refused rather
 * than simply reporting that it did not find the source. A source
 * whose licence is here is refused by name.
 */
export const REFUSED_LICENSES = {
  'CC-BY-NC-4.0': {
    id: 'CC-BY-NC-4.0',
    name: 'Creative Commons Attribution-NonCommercial 4.0',
    reason: 'The licence forbids commercial use, and this site publishes courses for sale.'
  },
  'CC-BY-NC-SA-4.0': {
    id: 'CC-BY-NC-SA-4.0',
    name: 'Creative Commons Attribution-NonCommercial-ShareAlike 4.0',
    reason: 'The licence forbids commercial use, and this site publishes courses for sale.'
  },
  'CC-BY-NC-3.0': {
    id: 'CC-BY-NC-3.0',
    name: 'Creative Commons Attribution-NonCommercial 3.0',
    reason: 'The licence forbids commercial use, and this site publishes courses for sale.'
  },
  'CC-BY-NC-ND-4.0': {
    id: 'CC-BY-NC-ND-4.0',
    name: 'Creative Commons Attribution-NonCommercial-NoDerivatives 4.0',
    reason: 'The licence forbids commercial use, and it forbids publishing derivatives, which is what adapting a chapter is.'
  },
  'GPL-3.0': {
    id: 'GPL-3.0',
    name: 'The GNU General Public Licence 3.0',
    reason: 'The licence would place the whole site under its terms, which is not what the site is published under.'
  },
  'AGPL-3.0': {
    id: 'AGPL-3.0',
    name: 'The GNU Affero General Public Licence 3.0',
    reason: 'The licence would place the whole site under its terms, which is not what the site is published under.'
  },
  'proprietary': {
    id: 'proprietary',
    name: 'No published licence',
    reason: 'The source publishes no licence, so there is no permission to republish it.'
  }
};

/**
 * The sources the pipeline may draw from.
 *
 * Each one names where the material comes from, the licence it is
 * published under, and the licence file that proves it. The proof is
 * part of the record rather than an assumption: the pipeline reads the
 * licence file and refuses the source when the file does not say what
 * the registry says it says.
 *
 * `family` ties a source to the attribution family on the credits
 * page, so a chapter imported from here is credited in the same words
 * as an exercise adapted from the same upstream.
 */
export const IMPORT_SOURCES = [
  {
    id: 'exercism-problem-specs',
    name: 'The Exercism problem specifications',
    family: 'exercism',
    url: 'https://github.com/exercism/problem-specifications',
    license: 'MIT',
    licenseUrl: 'https://github.com/exercism/problem-specifications/blob/main/LICENSE',
    // The licence file that proves it, on disk. The pipeline reads it
    // and refuses the source when the text does not match.
    licenseProof: 'data/exercism-license.txt',
    // The repository the markdown is fetched from.
    repo: 'exercism/problem-specifications',
    branch: 'main',
    // The path inside the repository that holds the material. Each
    // exercise is a directory holding a description and, sometimes, an
    // introduction and a set of instructions.
    path: 'exercises',
    // The file extensions the pipeline will read.
    extensions: ['.md'],
    // Files under these paths are skipped.
    exclude: ['node_modules', 'package-lock.json'],
    // How deep the walk goes, in directories. The exercises are two
    // deep: the exercise itself and its `.meta` folder.
    depth: 2,
    note: 'The Exercism problem specifications are MIT licensed. The practice cases on this site were adapted from them.'
  },
  {
    id: 'kubernetes-docs',
    name: 'The Kubernetes documentation',
    family: 'kubernetes-docs',
    url: 'https://github.com/kubernetes/website',
    license: 'CC-BY-4.0',
    licenseUrl: 'https://github.com/kubernetes/website/blob/main/LICENSE',
    licenseProof: 'data/kubernetes-license.txt',
    repo: 'kubernetes/website',
    branch: 'main',
    // The tasks section. The whole documentation is nine thousand
    // markdown files, and the tasks are the part that is written as a
    // thing to be done rather than a thing to be read.
    path: 'content/en/docs/tasks',
    extensions: ['.md'],
    exclude: ['node_modules', 'package-lock.json'],
    depth: 2,
    // The links in the Kubernetes documentation are relative to the
    // Kubernetes site, so they are resolved against it. A link that
    // stays as it was would point at a path on this site that does
    // not exist.
    linkBase: 'https://kubernetes.io/',
    note: 'The Kubernetes documentation is CC BY 4.0. The Kubernetes track was written following it.'
  },
  {
    id: 'openssf-education',
    name: 'The OpenSSF course material',
    family: 'openssf-education',
    url: 'https://github.com/ossf/education',
    // The licence on the upstream repository is the Apache Licence 2.0,
    // not the Creative Commons licence it was once recorded as. The
    // registry says what the file on disk says.
    license: 'Apache-2.0',
    licenseUrl: 'https://github.com/ossf/education/blob/main/LICENSE',
    licenseProof: 'data/openssf-license.txt',
    repo: 'ossf/education',
    branch: 'main',
    // The course material, not the meeting minutes or the plans.
    path: 'courses',
    extensions: ['.md'],
    exclude: ['node_modules', 'package-lock.json'],
    depth: 3,
    note: 'The OpenSSF education material is published under the Apache Licence 2.0.'
  },
  {
    id: 'mdn-learning-area',
    name: 'The MDN Learning Area',
    family: 'mdn',
    url: 'https://github.com/mdn/learning-area',
    license: 'CC0-1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    licenseProof: 'data/mdn-license.txt',
    repo: 'mdn/learning-area',
    branch: 'main',
    // The repository holds eight markdown files, and they are marking
    // guides rather than teaching material, so the walk covers the
    // whole repository. The pipeline refuses what has no prose in it.
    path: '.',
    extensions: ['.md'],
    exclude: ['node_modules', 'package-lock.json', '.github'],
    depth: 3,
    note: 'The MDN Learning Area is public domain. Its examples were adapted into the Code Lab.'
  }
];

/**
 * The source with an id, or null.
 */
export function sourceById(id) {
  return IMPORT_SOURCES.find(source => source.id === id) || null;
}

/**
 * Is this licence one the site may republish under?
 *
 * The answer is a plain yes or no. Nothing else decides it: not a
 * flag on the command line, not a file on disk, not the licence the
 * fetched page claims for itself.
 */
export function isAllowedLicense(id) {
  return Object.hasOwn(ALLOWED_LICENSES, String(id || ''));
}

/**
 * The licence record, whether it is allowed or refused.
 *
 * A licence that is not named at all comes back as unknown, which is
 * refused too — the pipeline does not guess at a licence it has not
 * been told about.
 */
export function licenseOf(id) {
  const key = String(id || '');
  if (Object.hasOwn(ALLOWED_LICENSES, key)) {
    return { allowed: true, ...ALLOWED_LICENSES[key] };
  }
  if (Object.hasOwn(REFUSED_LICENSES, key)) {
    return { allowed: false, ...REFUSED_LICENSES[key] };
  }
  return {
    allowed: false,
    id: key || 'unknown',
    name: 'An unrecognised licence',
    reason: 'The licence is not one this site publishes under, and the pipeline does not guess.'
  };
}
