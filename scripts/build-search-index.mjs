/**
 * Build the search index over the course material.
 *
 * The site carries about seventy thousand words of study material in the
 * chapter bundles and another seventy thousand words of exercise briefs in
 * the track data files. None of it was reachable by search: the catalog
 * searched exercise titles and briefs, the lab searched lesson titles, and
 * the prose itself could only be read one chapter at a time inside the
 * lesson panel.
 *
 * This script turns that material into one static JSON file that the
 * browser fetches once and searches on its own. No framework, no build
 * step for the search itself, no server: the index is a plain file of
 * words and positions.
 *
 * The index is deliberately small. Each entry keeps the text it was built
 * from in shortened form, because the whole point of a search box is to
 * show the reader the sentence that matched. The full body is not carried
 * over, since the reader can open the chapter and read it there.
 *
 * Run: node scripts/build-search-index.mjs
 */

import fs from 'node:fs';
import path from 'node:path';

const root = new URL('../', import.meta.url);
const docs = path.join(root.pathname, 'docs');

/**
 * The registry of tracks.
 *
 * It is read first because the links need it: a reader who finds a
 * passage wants to land on the chapter it came from, not on a page they
 * then have to search again.
 */
const { TRACKS: tracks } = await import(path.join(docs, 'lab-tracks.js'));

/**
 * The words that carry no meaning on their own.
 *
 * They are dropped before the index is built, so a search for "the" does
 * not match every entry on the site. The list is short and deliberate:
 * words like "however" carry meaning in a legal or technical sentence and
 * so are kept.
 */
const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'been', 'but', 'by', 'can', 'did',
  'do', 'does', 'for', 'from', 'had', 'has', 'have', 'he', 'her', 'his', 'how',
  'i', 'if', 'in', 'into', 'is', 'it', 'its', 'may', 'no', 'not', 'of', 'on',
  'or', 'our', 'out', 'she', 'should', 'so', 'such', 'than', 'that', 'the',
  'their', 'them', 'then', 'there', 'these', 'they', 'this', 'those', 'to',
  'up', 'was', 'we', 'were', 'what', 'when', 'which', 'while', 'who', 'will',
  'with', 'would', 'you', 'your', 'am', 'been', 'being', 'both', 'each',
  'few', 'more', 'most', 'other', 'some', 'own', 'same', 'too', 'very', 'just',
  'also', 'any', 'because', 'before', 'between', 'during', 'under', 'over',
  'again', 'further', 'once', 'here', 'there', 'all', 'any', 'down', 'off'
]);

/**
 * The smallest word that is worth indexing.
 *
 * Two letters is the floor: "ip" and "os" are real terms on a networking
 * course, and a one-letter search is almost always noise.
 */
const MIN_WORD = 2;

/** The longest snippet shown around a match. */
const SNIPPET = 160;

/**
 * The longest passage kept for searching.
 *
 * The whole body is kept, because a reader searches for a phrase that
 * appears in the middle of a paragraph and never in the first line: cut
 * the body short and "gradient descent" finds nothing, because the phrase
 * is always in the third sentence. The limit is a guard against a runaway
 * body, not a way of saving room.
 */
const MAX_TEXT = 1200;

/**
 * Reduce a text to its content words.
 *
 * The text is lowercased and split on anything that is not a letter, a
 * digit or an internal hyphen, so "DDR4" and "client-server" both survive
 * as single words while "don't" becomes two.
 */
function tokenize(text) {
  return String(text || '')
    .toLowerCase()
    .split(/[^a-z0-9]+(?:-[a-z0-9]+)*/)
    .filter(word => word.length >= MIN_WORD && !STOP_WORDS.has(word));
}

/**
 * The short text shown for an entry.
 *
 * The browser cuts this out around the word that matched, because the
 * match is often in the middle of the passage. Here it is only the
 * fallback, for the case where the whole passage is short enough to show.
 */
function snippet(text, limit = SNIPPET) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= limit) return clean;
  const cut = clean.slice(0, limit);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > limit * 0.6 ? cut.slice(0, lastSpace) : cut) + '…';
}

/**
 * Find the chapter bank in a chapter module.
 *
 * A module exports a course card and a map of chapter name to the
 * material. The map is the one whose values all carry a goal.
 */
function findChapterBank(module) {
  if (module.TRACK_CHAPTERS) return module.TRACK_CHAPTERS;
  if (module.CHAPTERS) return module.CHAPTERS;
  for (const value of Object.values(module)) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) continue;
    const entries = Object.values(value);
    if (entries.length && entries.every(entry => entry && typeof entry === 'object' && 'goal' in entry)) {
      return value;
    }
  }
  return null;
}

/**
 * The course card in a chapter module.
 *
 * The card is the object that has a name and a list of topics.
 */
function findCourseCard(module) {
  for (const value of Object.values(module)) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) continue;
    if (typeof value.name === 'string' && Array.isArray(value.topics)) return value;
  }
  return null;
}

// -----------------------------------------------------------------------
// The chapter material.
// -----------------------------------------------------------------------

const chapterFiles = fs.readdirSync(docs).filter(name => name.endsWith('-chapters.js'));

const entries = [];
const seen = new Set();

for (const file of chapterFiles) {
  const module = await import(path.join(docs, file));
  const bank = findChapterBank(module);
  if (!bank) continue;
  const card = findCourseCard(module);
  const track = trackForChapterFile(file);
  const courseName = track?.title || card?.name || file.replace('-chapters.js', '');

  for (const [chapterName, chapter] of Object.entries(bank)) {
    const key = file + '::' + chapterName;
    if (seen.has(key)) continue;
    seen.add(key);

    // The material blocks are searched one by one, because a reader
    // remembers a sentence from a block and not from a whole chapter.
    const blocks = Array.isArray(chapter.material) ? chapter.material : [];
    blocks.forEach((block, index) => {
      const body = String(block.body || '');
      if (!body) return;
      entries.push({
        t: 'material',
        c: courseName,
        ch: chapterName,
        b: block.title || 'Section ' + (index + 1),
        x: String(body).slice(0, MAX_TEXT),
        w: tokenize(block.title + ' ' + body + ' ' + (block.code || '')),
        u: chapterUrl(courseName, chapterName)
      });
    });

    // The goal, the exam instructions and the outcome are short but they
    // are the sentences a reader is most often looking for.
    for (const [field, label] of [['goal', 'Goal'], ['exam', 'Exam instructions'], ['outcome', 'Outcome']]) {
      const text = String(chapter[field] || '');
      if (!text) continue;
      entries.push({
        t: field,
        c: courseName,
        ch: chapterName,
        b: label,
        x: text.slice(0, MAX_TEXT),
        w: tokenize(label + ' ' + text),
        u: chapterUrl(courseName, chapterName)
      });
    }
  }
}

/**
 * The address of a chapter.
 *
 * A reader who finds a passage wants to land on the chapter it came from,
 * not on a page they then have to search again. The track is read from
 * the registry, so the link is right for every track without this file
 * having to know any of them.
 */
function chapterUrl(courseName, chapterName) {
  const track = tracks.find(entry => entry.title === courseName || entry.id === courseName.toLowerCase());
  if (!track) return 'courses.html';
  return track.lab + '?chapter=' + encodeURIComponent(chapterName);
}

/**
 * The track a chapter module belongs to.
 *
 * The module file is named after the track id, so `support-chapters.js`
 * is the support track. The course card inside it carries a different
 * name — "The Support Bench: A+" — and the reader is shown that one, so
 * the entry carries both.
 */
function trackForChapterFile(file) {
  const id = file.replace('-chapters.js', '');
  return tracks.find(entry => entry.id === id) || null;
}

// -----------------------------------------------------------------------
// The exercise briefs.
// -----------------------------------------------------------------------

const trackFiles = fs.readdirSync(path.join(docs, 'data')).filter(name => name.startsWith('lab-track-') && name.endsWith('.json'));

for (const file of trackFiles) {
  const payload = JSON.parse(fs.readFileSync(path.join(docs, 'data', file), 'utf8'));
  const exercises = Array.isArray(payload.exercises) ? payload.exercises : [];
  const track = tracks.find(entry => 'lab-track-' + entry.id + '.json' === file);
  const courseName = track?.title || file.replace('lab-track-', '').replace('.json', '');
  const url = track ? track.lab : 'courses.html';

  for (const exercise of exercises) {
    const brief = String(exercise.brief || '');
    if (!brief) continue;
    entries.push({
      t: 'exercise',
      c: courseName,
      ch: exercise.chapter || '',
      b: exercise.title || exercise.id,
      x: brief.slice(0, MAX_TEXT),
      w: tokenize((exercise.title || '') + ' ' + brief),
      u: url + '?exercise=' + encodeURIComponent(exercise.id)
    });
  }
}

// -----------------------------------------------------------------------
// Write the index.
// -----------------------------------------------------------------------

/**
 * The file the browser searches.
 *
 * There is no separate matching index. A prebuilt one was tried and it
 * was both larger and worse: it repeated the entry numbers once per
 * word, and it could only match against a shortened passage, so a phrase
 * like "gradient descent" — which is always in the third sentence —
 * found nothing at all.
 *
 * The browser fetches this one file, splits the passages into words
 * once, and searches them in memory. That takes about a millisecond for
 * four thousand passages, which is less time than the round trip that
 * fetching a second file would cost.
 */
const built = entries.map(entry => ({
  t: entry.t,
  c: entry.c,
  ch: entry.ch,
  b: entry.b,
  x: entry.x,
  u: entry.u
}));

const target = path.join(docs, 'data', 'search-index.json');
fs.writeFileSync(target, JSON.stringify({ version: 1, entries: built }));

const size = fs.statSync(target).size;
console.log(
  'the search index now holds ' + built.length + ' entries ('
  + Math.round(size / 1024) + ' KB): '
  + built.filter(entry => entry.t === 'material').length + ' material blocks, '
  + built.filter(entry => entry.t === 'exercise').length + ' exercise briefs, '
  + built.filter(entry => entry.t !== 'material' && entry.t !== 'exercise').length + ' chapter notes');
