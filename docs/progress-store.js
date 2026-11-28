/**
 * The one place that knows where a course's progress lives.
 *
 * Four workbenches were written first and each keeps its own storage key:
 * the Code Lab, the AI Lab, Circuits and Systems. Every track added after
 * them shares the generic track workbench, which keeps its progress under
 * a key built from the track id.
 *
 * The two shapes are not the same. The old workbenches store `solved` as an
 * array of exercise ids. The generic track workbench stores it as an
 * object of id to timestamp, because it also wants to know when an
 * exercise was solved. Anything that reads progress therefore has to go
 * through here, or it will read the wrong key and find nothing.
 *
 * This module is deliberately free of DOM work so it can be unit tested.
 */

import {TRACKS} from './lab-tracks.js';

/** The courses whose progress lives under a key of their own. */
const LEGACY_KEYS = {
  code: 'imon-lab-progress-v1',
  ai: 'imon-ai-lab-v1',
  circuits: 'imon-circuits-v1',
  systems: 'imon-systems-v1'
};

/** The key the generic track workbench stores a track's progress under. */
export const TRACK_PROGRESS_KEY = 'imon-track-progress-v1';

/**
 * The key a course's progress is stored under.
 *
 * @param {string} courseId
 * @returns {string}
 */
export function progressKey(courseId) {
  const id = String(courseId || '');
  return LEGACY_KEYS[id] || TRACK_PROGRESS_KEY + '-' + id;
}

/**
 * Every progress key the site uses, for the ones known up front.
 *
 * The generic track keys are per track, so they are built from the
 * registry. A track added later gets its key with it.
 *
 * @returns {string[]}
 */
export function progressKeys() {
  return [
    ...Object.values(LEGACY_KEYS),
    ...TRACKS.filter(track => !(track.id in LEGACY_KEYS)).map(track => TRACK_PROGRESS_KEY + '-' + track.id)
  ];
}

/**
 * The key a course's quiz best score is stored under.
 *
 * The quiz bank key and the registry id are not always the same — the C
 * course is registered as `systems-c` but its bank is called `c` — so
 * the registry is the authority here.
 *
 * @param {string} courseId
 * @returns {string}
 */
export function quizKey(courseId) {
  const track = TRACKS.find(entry => entry.id === courseId);
  return 'imon-course-quiz-' + (track?.quiz || courseId);
}

/**
 * The key a course's practical exam best score is stored under.
 *
 * @param {string} courseId
 * @returns {string}
 */
export function examKey(courseId) {
  const track = TRACKS.find(entry => entry.id === courseId);
  return 'imon-practice-exam-v1-' + (track?.exam || courseId);
}

/**
 * The exercise ids a saved progress blob has solved.
 *
 * Handles both shapes: the array the old workbenches use and the object
 * the generic track workbench uses.
 *
 * @param {object} saved
 * @returns {Set<string>}
 */
export function solvedIds(saved) {
  const list = saved?.solved;
  if (Array.isArray(list)) return new Set(list.filter(id => typeof id === 'string'));
  if (list && typeof list === 'object') return new Set(Object.keys(list));
  return new Set();
}

/**
 * The XP a saved progress blob has earned.
 *
 * @param {object} saved
 * @returns {number}
 */
export function savedXp(saved) {
  const xp = saved?.xp;
  return Number.isFinite(xp) ? xp : 0;
}

/**
 * The key a track's in-progress source code is stored under.
 *
 * The code is kept separately from the progress so a course save stays
 * small, and so an export can tell "not started yet" from "started and
 * left blank".
 *
 * @param {string} track
 * @param {string} exercise
 * @returns {string}
 */
export function draftKey(track, exercise) {
  return 'imon-draft-v1-' + track + '-' + exercise;
}

/**
 * Read one course's progress out of a progress blob.
 *
 * @param {object} blob the whole localStorage progress blob
 * @param {string} courseId
 * @returns {{solved: Set<string>, xp: number, lastExercise: string|null, key: string}}
 */
export function courseProgress(blob, courseId) {
  const key = progressKey(courseId);
  const saved = blob && typeof blob === 'object' ? blob[key] : null;
  return {
    key,
    solved: solvedIds(saved),
    xp: savedXp(saved),
    lastExercise: typeof saved?.lastExercise === 'string' ? saved.lastExercise : null
  };
}

/**
 * The quiz best score for a course, or null when it has never been taken.
 *
 * @param {object} blob
 * @param {string} courseId
 * @returns {number|null}
 */
export function quizBest(blob, courseId) {
  const best = blob?.[quizKey(courseId)];
  return Number.isInteger(best) ? best : null;
}

/**
 * The practical exam best score for a course, or null.
 *
 * @param {object} blob
 * @param {string} courseId
 * @returns {number|null}
 */
export function examBest(blob, courseId) {
  const best = blob?.[examKey(courseId)];
  return Number.isFinite(best) ? best : null;
}
