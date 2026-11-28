/**
 * Exporting a learner's results and their work.
 *
 * Two kinds of file come out of here.
 *
 * A **results** file is a record of what the learner has done: the
 * exercises they solved per course, the XP they earned, their best quiz
 * score and their best practical exam score. It is written as JSON for a
 * machine to read and as CSV for a spreadsheet to open.
 *
 * A **config** file is the learner's own work: the code they have written
 * for a track, saved next to the progress so a backup is complete. It is
 * written as JSON, and the source for the current exercise can also be
 * written as a plain source file so it can be opened in any editor.
 *
 * Everything is built in the browser. Nothing is uploaded.
 */

import {readLocalProgress} from './auth.js';
import {courseProgress, draftKey, examBest, quizBest} from './progress-store.js';

/**
 * Build the results for every course in the catalog.
 *
 * @param {Array} courses the entries from `data/course-index.json`
 * @param {object} [blob] the progress blob, read from storage when omitted
 * @returns {object}
 */
export function buildResults(courses, blob = readLocalProgress()) {
  const saved = blob && typeof blob === 'object' ? blob : {};
  const items = [];
  let completed = 0;
  let total = 0;
  let xp = 0;

  for (const course of courses) {
    const progress = courseProgress(saved, course.id);
    const solved = progress.solved;
    const exercises = course.exercises || [];
    const finished = exercises.filter(exercise => solved.has(exercise.id));
    const byChapter = new Map();
    for (const exercise of finished) {
      const chapter = byChapter.get(exercise.chapter) || {chapter: exercise.chapter, completed: 0};
      chapter.completed += 1;
      byChapter.set(exercise.chapter, chapter);
    }
    const quiz = quizBest(saved, course.id);
    const exam = examBest(saved, course.id);
    completed += finished.length;
    total += exercises.length;
    xp += progress.xp;
    items.push({
      course: course.id,
      title: course.title,
      label: course.label || course.subject || '',
      exercises: exercises.length,
      completed: finished.length,
      percent: exercises.length ? Math.round((finished.length / exercises.length) * 100) : 0,
      xp: progress.xp,
      level: chapterBadges(byChapter, exercises).length,
      quizBest: quiz,
      examBest: exam,
      chapters: [...byChapter.values()].sort((a, b) => a.chapter.localeCompare(b.chapter)),
      solved: [...solved].sort()
    });
  }

  return {
    format: 'imon-results-v1',
    exportedAt: new Date().toISOString(),
    totals: {
      courses: items.length,
      exercises: total,
      completed,
      percent: total ? Math.round((completed / total) * 100) : 0,
      xp
    },
    courses: items
  };
}

/**
 * The chapters the learner has finished.
 *
 * @param {Map} byChapter
 * @param {Array} exercises
 * @returns {Array}
 */
function chapterBadges(byChapter, exercises) {
  const totals = new Map();
  for (const exercise of exercises) totals.set(exercise.chapter, (totals.get(exercise.chapter) || 0) + 1);
  return [...byChapter.values()].filter(chapter => chapter.completed === totals.get(chapter.chapter));
}

/**
 * Write the results as a CSV a spreadsheet can open.
 *
 * One row per course. The chapters are joined into one cell, because a
 * spreadsheet column holds one value.
 *
 * @param {object} results the value from `buildResults`
 * @returns {string}
 */
export function resultsCsv(results) {
  const rows = [
    ['Course', 'Title', 'Exercises', 'Completed', 'Percent', 'XP', 'Level', 'Quiz best', 'Exam best', 'Chapters completed']
  ];
  for (const item of results.courses) {
    rows.push([
      item.course,
      item.title,
      item.exercises,
      item.completed,
      item.percent + '%',
      item.xp,
      item.level,
      item.quizBest === null ? '' : item.quizBest + ' / 5',
      item.examBest === null ? '' : item.examBest + '%',
      item.chapters.map(chapter => chapter.chapter).join(' · ')
    ]);
  }
  return rows.map(row => row.map(cell => csvCell(String(cell))).join(',')).join('\n');
}

/**
 * Quote one CSV cell when it needs it.
 *
 * @param {string} value
 * @returns {string}
 */
function csvCell(value) {
  return /[",\n]/.test(value) ? '"' + value.replace(/"/g, '""') + '"' : value;
}

/**
 * Build a backup of the learner's work for one track.
 *
 * The code for each solved exercise is kept, so a backup is not just a
 * score sheet.
 *
 * @param {object} track the track entry from the registry
 * @param {Array} exercises the track's exercises
 * @param {object} [blob] the progress blob
 * @param {Storage} [storage] where the drafts live
 * @returns {object}
 */
export function buildConfig(track, exercises = [], blob = readLocalProgress(), storage = globalThis.localStorage) {
  const saved = blob && typeof blob === 'object' ? blob : {};
  const progress = courseProgress(saved, track.id);
  const solved = progress.solved;
  const work = [];
  for (const exercise of exercises) {
    const source = readDraft(track.id, exercise.id, storage);
    if (!solved.has(exercise.id) && source === null) continue;
    work.push({
      id: exercise.id,
      title: exercise.title,
      chapter: exercise.chapter,
      solved: solved.has(exercise.id),
      code: source === null ? '' : source
    });
  }
  return {
    format: 'imon-config-v1',
    exportedAt: new Date().toISOString(),
    track: track.id,
    title: track.title,
    editor: track.editor,
    xp: progress.xp,
    completed: solved.size,
    total: exercises.length,
    work
  };
}

/**
 * Read one exercise's saved source.
 *
 * @param {string} track
 * @param {string} exercise
 * @param {Storage} [storage]
 * @returns {string|null}
 */
export function readDraft(track, exercise, storage = globalThis.localStorage) {
  try {
    const raw = storage?.getItem?.(draftKey(track, exercise));
    return typeof raw === 'string' ? raw : null;
  } catch {
    return null;
  }
}

/**
 * The file name a download should use.
 *
 * @param {string} stem
 * @param {string} extension
 * @returns {string}
 */
export function exportName(stem, extension) {
  const day = new Date().toISOString().slice(0, 10);
  return stem + '-' + day + '.' + extension;
}

/**
 * Hand a file to the browser to save.
 *
 * @param {string} filename
 * @param {string} body
 * @param {string} type the MIME type
 */
export function downloadFile(filename, body, type = 'application/octet-stream') {
  const blob = new Blob([body], {type});
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = 'noopener';
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  // Give the browser a moment to start the download before the URL goes.
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
