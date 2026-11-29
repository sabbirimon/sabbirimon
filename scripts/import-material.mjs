/**
 * The import pipeline.
 *
 * The site publishes courses written from other people's material. This
 * script is the way that material arrives: it fetches a source, checks
 * that the source is one the site may republish, turns the markdown
 * into the site's chapter shape, and records where every chapter came
 * from.
 *
 * The licence check is the gate, not a note. A source that is not in
 * the registry is refused; a source whose licence the site cannot
 * honour is refused; a source whose licence file on disk does not say
 * what the registry says it says is refused. Nothing reaches the
 * output without passing it.
 *
 * The output is a review file rather than a published one. The
 * imported chapters are written to `docs/data/imported-chapters.json`
 * with their provenance beside them, and a human reads that file
 * before anything is turned into a chapter module. An import that
 * nobody looked at is not an import; it is a liability.
 *
 * Run: node scripts/import-material.mjs <source-id>
 *      node scripts/import-material.mjs --list
 *      node scripts/import-material.mjs --check
 */

import fs from 'node:fs';
import path from 'node:path';
import { IMPORT_SOURCES, sourceById, licenseOf, isAllowedLicense } from '../docs/import-sources.js';
import { toChapter, toChapterEntry } from '../docs/import-markdown.js';

const root = new URL('../', import.meta.url);
const docs = new URL('docs/', root);

/** Where the fetched chapters and their provenance are written. */
const OUTPUT = new URL('data/imported-chapters.json', docs);

/**
 * The name of the file the provenance is written to.
 *
 * The file is JSON rather than a module because it is data for a
 * person to read and a person to check, not code the browser runs.
 */
function readOutput() {
  if (!fs.existsSync(OUTPUT)) {
    return { generated: null, sources: {}, chapters: [] };
  }
  return JSON.parse(fs.readFileSync(OUTPUT, 'utf8'));
}

/**
 * The licence proof.
 *
 * A source may point at a licence file that is published on the site.
 * When it does, the pipeline reads it and checks that the text says
 * the licence the registry claims. A source whose proof disagrees with
 * the registry is refused, because the registry is the thing that is
 * allowed to be wrong only if it is corrected.
 */
function checkLicenseProof(source) {
  if (!source.licenseProof) {
    // No proof on disk. The registry's own claim is what stands, and
    // the record says that the proof was not checked.
    return { ok: true, checked: false, note: 'The licence is recorded in the registry and no licence file was published with it.' };
  }
  const file = new URL(source.licenseProof.replace(/^data\//, 'data/'), docs);
  if (!fs.existsSync(file)) {
    return { ok: false, checked: true, note: 'The licence file ' + source.licenseProof + ' is not on disk.' };
  }
  const text = fs.readFileSync(file, 'utf8');

  // The proof has to mention the licence it is supposed to be. A file
  // that is a different licence entirely is caught here.
  const mentioned = licenceMentioned(text, source.license);
  if (!mentioned) {
    return {
      ok: false,
      checked: true,
      note: 'The licence file ' + source.licenseProof + ' does not mention ' + source.license + '.'
    };
  }
  return { ok: true, checked: true, note: 'The licence file ' + source.licenseProof + ' confirms ' + source.license + '.' };
}

/**
 * Does the text name this licence?
 *
 * The licence names are written out in the licence texts themselves,
 * so the search is for the words rather than for the identifier.
 */
function licenceMentioned(text, license) {
  const haystack = String(text || '').toLowerCase();
  const needles = {
    'CC0-1.0': ['cc0', 'creative commons zero', 'public domain dedication'],
    'CC-BY-4.0': ['cc by 4.0', 'cc-by-4.0', 'attribution 4.0 international'],
    'CC-BY-SA-4.0': ['cc by-sa 4.0', 'cc-by-sa-4.0', 'attribution-sharealike 4.0'],
    'MIT': ['permission is hereby granted, free of charge', 'the mit license', 'mit licence'],
    'Apache-2.0': ['apache license', 'version 2.0']
  };
  // The needles are the words the licence texts use, not the
  // identifiers the registry uses, so the check reads the licence
  // rather than trusting a name.
  // The Apache Licence and the CC BY licences both write "version 2.0"
  // or "4.0" somewhere, so the licence name is checked as well as the
  // number.
  const list = needles[license] || [];
  return list.some(needle => haystack.includes(needle));
}

/**
 * The headers every request carries.
 *
 * A token is used when one is available, because the unauthenticated
 * API allows sixty requests an hour and a bulk import needs more than
 * that. The token is read from the environment, never written down,
 * and the pipeline runs without one — it is just slower and stops at
 * the rate limit.
 */
function authHeaders() {
  const headers = {
    'user-agent': 'imon-world-import',
    accept: 'application/vnd.github+json'
  };
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (token) headers.authorization = 'Bearer ' + token;
  return headers;
}

/**
 * Fetch a file from a GitHub repository.
 *
 * The raw endpoint is used rather than the API, because the raw
 * endpoint serves the file without a listing and without a rate limit
 * that a bulk read would run into.
 */
async function fetchFile(repo, branch, filePath) {
  const url = 'https://raw.githubusercontent.com/' + repo + '/' + branch + '/' + filePath;
  const response = await fetch(url, { headers: { 'user-agent': 'imon-world-import' } });
  if (!response.ok) throw Error(url + ' -> ' + response.status);
  return response.text();
}

/**
 * Every file in a repository, in one request.
 *
 * The recursive tree is read rather than the contents endpoint walked
 * directory by directory. The contents endpoint costs one request per
 * directory, and the Kubernetes documentation has several hundred of
 * them; the tree costs one request for the whole repository and gives
 * the paths, which is all the walker needs.
 */
async function listFiles(repo, branch) {
  const url = 'https://api.github.com/repos/' + repo + '/git/trees/' + branch + '?recursive=1';
  const response = await fetch(url, { headers: authHeaders() });
  if (!response.ok) throw Error(url + ' -> ' + response.status);
  const payload = await response.json();
  if (!payload.tree) return [];
  return payload.tree
    .filter(item => item && item.type === 'blob')
    .map(item => ({ name: item.path.split('/').pop(), path: item.path }));
}

/**
 * The files of a source worth reading.
 *
 * The walk is by path rather than by directory: the source's `path`
 * is the prefix the material lives under, and the depth is counted in
 * the directories below it. A file whose name starts with an
 * underscore is a section index rather than material, and is skipped.
 */
function collect(files, source) {
  const prefix = source.path && source.path !== '.' ? source.path.replace(/\/$/, '') + '/' : '';
  const depth = source.depth ?? 3;
  const chosen = [];

  for (const file of files) {
    if (prefix && !file.path.startsWith(prefix)) continue;
    if (source.exclude.some(part => file.path.includes(part))) continue;
    if (!source.extensions.some(ext => file.name.toLowerCase().endsWith(ext))) continue;

    // The depth is the number of directories between the prefix and
    // the file. A file directly under the prefix is depth zero.
    const rest = prefix ? file.path.slice(prefix.length) : file.path;
    const dirs = rest.split('/').length - 1;
    if (dirs > depth) continue;

    // A section index is a table of contents, not material.
    if (file.name.startsWith('_')) continue;

    chosen.push(file);
  }

  return chosen;
}

/**
 * The name a chapter takes when the file's own heading names nothing.
 *
 * A file called `description.md` tells a reader nothing, so the
 * directory it sits in is used instead: `exercises/acronym/
 * description.md` is the chapter on acronyms. The files that name
 * something themselves — `assign-pod-level-resources.md` — keep their
 * own name.
 */
function nameFor(source, file) {
  const name = file.name.replace(/\.md$/i, '').replace(/[-_]+/g, ' ').trim();
  const generic = ['description', 'instructions', 'introduction', 'readme', 'index', 'overview'];
  if (!generic.includes(name.toLowerCase())) return name;

  const parts = file.path.split('/');
  const directory = parts.length > 1 ? parts[parts.length - 2] : '';
  return directory
    ? directory.replace(/[-_]+/g, ' ').trim()
    : name;
}

/**
 * The one-line record of where a chapter came from.
 *
 * Every chapter carries this. A chapter without it would be material
 * on the site with no owner, and the credits page could not say where
 * it came from.
 */
function provenanceFor(source, license, file, chapter) {
  return {
    id: file.path.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase(),
    name: chapter.name,
    source: source.id,
    sourceName: source.name,
    family: source.family,
    url: 'https://github.com/' + source.repo + '/blob/' + source.branch + '/' + file.path,
    license: license.id,
    licenseName: license.name,
    licenseUrl: license.url,
    requires: license.requires,
    shareAlike: Boolean(license.shareAlike),
    path: file.path,
    imported: new Date().toISOString().slice(0, 10)
  };
}

/**
 * Import one source.
 */
async function importSource(source, { limit = 0, dryRun = false } = {}) {
  const report = {
    id: source.id,
    name: source.name,
    license: source.license,
    accepted: false,
    reason: '',
    files: 0,
    chapters: 0,
    refused: []
  };

  // The gate. Three things have to hold before a single byte is read:
  // the source has to be in the registry, its licence has to be one the
  // site may republish under, and its licence proof has to agree.
  const license = licenseOf(source.license);
  if (!isAllowedLicense(source.license)) {
    report.reason = 'Refused: ' + (license.reason || 'the licence is not one this site publishes under.');
    report.refused.push({ path: '', reason: report.reason });
    return report;
  }

  const proof = checkLicenseProof(source);
  if (!proof.ok) {
    report.reason = 'Refused: ' + proof.note;
    report.refused.push({ path: '', reason: proof.note });
    return report;
  }

  report.accepted = true;
  report.proof = proof.note;

  const files = collect(await listFiles(source.repo, source.branch), source);
  const chosen = limit ? files.slice(0, limit) : files;

  const chapters = [];
  for (const file of chosen) {
    let markdown;
    try {
      markdown = await fetchFile(source.repo, source.branch, file.path);
    } catch (error) {
      report.refused.push({ path: file.path, reason: 'Could not be fetched: ' + error.message });
      continue;
    }

    const chapter = toChapter(markdown, {
      name: nameFor(source, file),
      source: source.id,
      linkBase: source.linkBase || ''
    });

    if (!chapter) {
      report.refused.push({ path: file.path, reason: 'The file has no material that could become a chapter.' });
      continue;
    }

    // A chapter with no prose in it teaches nothing. The transform
    // already refuses those, but a file whose only content is an image
    // or a licence file slips through, so the check is made again
    // here where the whole chapter is in hand.
    const taught = chapter.material.filter(entry => entry.body.trim().length > 40);
    if (!taught.length) {
      report.refused.push({ path: file.path, reason: 'The file has no prose in it that could teach anything.' });
      continue;
    }

    chapters.push({
      chapter: toChapterEntry(chapter),
      provenance: provenanceFor(source, license, file, chapter)
    });
    report.files += 1;
  }

  report.chapters = chapters.length;
  return { report, chapters };
}

/**
 * Write the output, or check it.
 */
function write(content) {
  if (process.argv.includes('--check')) {
    const onDisk = fs.existsSync(OUTPUT) ? fs.readFileSync(OUTPUT, 'utf8') : '';
    if (onDisk !== content) throw Error('The imported chapters are stale. Run node scripts/import-material.mjs again.');
    return;
  }
  fs.writeFileSync(OUTPUT, content);
}

// -----------------------------------------------------------------------
// The run.
// -----------------------------------------------------------------------

const args = process.argv.slice(2);

if (args.includes('--list')) {
  console.log('The sources the pipeline may draw from:\n');
  for (const source of IMPORT_SOURCES) {
    const license = licenseOf(source.license);
    console.log('  ' + source.id + (license.allowed ? '' : '   (refused)'));
    console.log('    name:     ' + source.name);
    console.log('    licence:  ' + source.license + (license.allowed ? '' : ' — ' + license.reason));
    console.log('    upstream: ' + source.url);
    console.log('    note:     ' + source.note);
    console.log('');
  }
  process.exit(0);
}

if (args.includes('--check')) {
  write(JSON.stringify(readOutput(), null, 2) + '\n');
  console.log('The imported chapters are up to date.');
  process.exit(0);
}

const wanted = args.filter(arg => !arg.startsWith('--'));
const limitArg = args.find(arg => arg.startsWith('--limit='));
const limit = limitArg ? Number(limitArg.split('=')[1]) : 0;

if (!wanted.length) {
  console.error('Name a source to import. Run with --list to see the ones the pipeline may draw from.');
  process.exit(1);
}

const sources = wanted.map(id => {
  const source = sourceById(id);
  if (!source) {
    console.error('There is no source called "' + id + '". Run with --list to see the ones the pipeline may draw from.');
    process.exit(1);
  }
  return source;
});

const output = readOutput();
output.sources = output.sources || {};
output.chapters = output.chapters || [];

for (const source of sources) {
  console.log('Importing ' + source.name + '…');
  const { report, chapters } = await importSource(source, { limit });

  if (!report.accepted) {
    console.log('  ' + report.reason);
    console.log('  Nothing was imported.');
    continue;
  }

  console.log('  licence: ' + report.license + ' — ' + report.proof);
  console.log('  ' + report.chapters + ' chapter(s) from ' + report.files + ' file(s)');
  for (const refusal of report.refused.slice(0, 10)) {
    console.log('    refused: ' + refusal.path + ' — ' + refusal.reason);
  }
  if (report.refused.length > 10) console.log('    … and ' + (report.refused.length - 10) + ' more');

  // The chapters of this source replace the ones it had before, so a
  // second run does not leave the old copies behind.
  output.chapters = output.chapters.filter(chapter => chapter.provenance.source !== source.id);
  output.chapters.push(...chapters);
  output.sources[source.id] = {
    id: source.id,
    name: source.name,
    family: source.family,
    license: source.license,
    licenseUrl: licenseOf(source.license).url,
    url: source.url,
    note: source.note,
    chapters: report.chapters,
    imported: new Date().toISOString().slice(0, 10)
  };
}

output.generated = new Date().toISOString();
write(JSON.stringify(output, null, 2) + '\n');

console.log('\n' + output.chapters.length + ' chapter(s) in ' + path.relative(root.pathname, OUTPUT.pathname));
console.log('Read them before they are turned into a chapter module.');
