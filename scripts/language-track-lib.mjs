/**
 * The shape of a language-track exercise.
 *
 * Every track that teaches a programming language uses the same shape,
 * so the exercises are built here rather than written out by hand for
 * each language.
 *
 * A rule is one of three kinds:
 *
 *   words   the answer must contain these words, as whole words
 *   shapes  the answer must match these patterns
 *   avoid   the answer must not match these patterns
 *
 * The starter is a comment in the language, so an empty editor never
 * passes a check.
 */

import { writeFileSync } from 'node:fs';

/** The comment a language uses, and how a comment opens and closes. */
const COMMENTS = {
  python: { open: '# ', close: '' },
  typescript: { open: '// ', close: '' },
  ts: { open: '// ', close: '' },
  php: { open: '<?php // ', close: '' },
  java: { open: '// ', close: '' },
  kotlin: { open: '// ', close: '' },
  swift: { open: '// ', close: '' },
  c: { open: '/* ', close: ' */' },
  cpp: { open: '// ', close: '' },
  sql: { open: '-- ', close: '' },
  html: { open: '<!-- ', close: ' -->' },
  css: { open: '/* ', close: ' */' },
  js: { open: '// ', close: '' },
  ruby: { open: '# ', close: '' },
  go: { open: '// ', close: '' },
  rust: { open: '// ', close: '' },
  bash: { open: '# ', close: '' },
  yaml: { open: '# ', close: '' },
  dart: { open: '// ', close: '' }
};

/**
 * Build one exercise.
 *
 * The words and the shapes are the rules the answer has to satisfy.
 * The says map gives each rule a name that is shown to the learner, so
 * the feedback says what is missing rather than just that something is.
 */
export function exercise({ id, title, chapter, language, brief, solution, labels = {}, words = [], shapes = [], avoid = [], values = [], calls = [], requirements = [], xp = 20 }) {
  const comment = COMMENTS[language] || COMMENTS.js;

  const mustContain = [];
  const mustMatch = [];
  const mustNotMatch = [];
  const says = {};

  for (const word of words) {
    if (!word) continue;
    mustContain.push(word);
    says[word] = 'the word ' + word;
  }
  for (const shape of shapes) {
    if (!shape) continue;
    mustMatch.push(shape);
    says[shape] = 'the code that does the task';
  }
  for (const shape of avoid) {
    if (!shape) continue;
    mustNotMatch.push(shape);
    says[shape] = 'a pattern the answer must not use';
  }

  const starter = comment.open + title + comment.close
    + '\n' + comment.open + 'Write the code that completes this exercise.' + comment.close + '\n\n';

  return {
    id,
    language,
    chapter,
    title,
    xp,
    brief,
    ...(solution ? { solution } : {}),
    starter: { html: '', css: '', js: starter },
    mustContain,
    mustMatch,
    mustNotMatch,
    requirements,
    values,
    calls,
    says: { ...says, ...labels }
  };
}

/**
 * Write a track's exercises to its data file.
 *
 * The file is written whole, so a run of this script gives the same
 * result every time.
 */
export function writeTrack(track, exercises) {
  const file = new URL('../docs/data/lab-track-' + track + '.json', import.meta.url);
  const ids = new Set();
  for (const item of exercises) {
    if (ids.has(item.id)) throw new Error('duplicate id: ' + item.id);
    ids.add(item.id);
    if (!item.chapter) throw new Error(item.id + ' has no chapter');
    if (item.brief.length < 21) throw new Error(item.id + ' has no real brief');
    if (!item.mustContain.length && !item.mustMatch.length && !item.mustNotMatch.length) {
      throw new Error(item.id + ' has nothing to check');
    }
  }
  const payload = {
    track,
    source: 'Original for this site, topic list from the w3schools reference',
    exercises
  };
  writeFileSync(file, JSON.stringify(payload, null, 2) + '\n');
  console.log('wrote ' + exercises.length + ' exercises to lab-track-' + track + '.json');
}
