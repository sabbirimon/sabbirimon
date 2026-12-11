/**
 * Every hand-written reference answer, in one place.
 *
 * The answers live in families, one file per group of tracks, so that
 * the work can be done by several people at once without them editing
 * the same file. This module gathers them, so that the rest of the
 * tooling only has to know about one place.
 *
 * The first family that holds an id wins, so the order of the list is
 * the order of preference. A family that is not written yet is skipped,
 * which lets the work be done in stages.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

/**
 * The families, and the name each one exports.
 *
 * The name is the export, not the file name, so the two can differ.
 */
const FAMILIES = [
  ['exercise-answers.mjs', 'HAND_WRITTEN'],
  ['exercise-answers-extra.mjs', 'EXTRA_ANSWERS'],
  ['exercise-answers-cloudflare.mjs', 'CLOUDFLARE_ANSWERS'],
  ['exercise-answers-node.mjs', 'NODE_ANSWERS'],
  ['exercise-answers-ml.mjs', 'ML_ANSWERS'],
  ['exercise-answers-tracks.mjs', 'TRACK_ANSWERS'],
  ['exercise-answers-devops-k8s.mjs', 'DEVOPS_K8S_ANSWERS'],
  ['exercise-answers-devops-observability.mjs', 'DEVOPS_OBSERVABILITY_ANSWERS'],
  ['exercise-answers-devops-platform.mjs', 'DEVOPS_PLATFORM_ANSWERS'],
  ['exercise-answers-devops-rest.mjs', 'DEVOPS_REST_ANSWERS'],
  ['exercise-answers-security.mjs', 'SECURITY_ANSWERS'],
  ['exercise-answers-remaining.mjs', 'REMAINING_ANSWERS']
];

/**
 * Every hand-written answer, by exercise id.
 */
const ALL_ANSWERS = {};

/**
 * The family each answer came from.
 */
const FAMILY_OF = {};

for (const [file, name] of FAMILIES) {
  const full = path.join(here, file);
  // A family that has not been written yet has no file, so the file is
  // read when it is there and skipped when it is not.
  if (!fs.existsSync(full)) continue;
  const mod = await import(full);
  for (const [id, answer] of Object.entries(mod[name] || {})) {
    if (ALL_ANSWERS[id]) continue;
    ALL_ANSWERS[id] = answer;
    FAMILY_OF[id] = name;
  }
}

/**
 * The hand-written answer for an exercise, if there is one.
 *
 * @param {object} entry  the exercise
 * @returns {string} the answer, or an empty string
 */
export function answerFor(entry) {
  const id = String(entry && entry.id ? entry.id : '');
  return ALL_ANSWERS[id] || '';
}

/**
 * The family an answer came from, for a report.
 *
 * @param {string} id  the exercise id
 * @returns {string} the family name, or an empty string
 */
export function familyOf(id) {
  return FAMILY_OF[String(id || '')] || '';
}

export { ALL_ANSWERS, FAMILY_OF, FAMILIES };

export default { answerFor, familyOf, ALL_ANSWERS, FAMILY_OF, FAMILIES };
