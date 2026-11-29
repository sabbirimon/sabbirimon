/**
 * The browser's half of the edge API.
 *
 * The site works with no network at all: progress lives in the
 * browser's own storage, and everything the learner does is recorded
 * there first. This module is the second copy.
 *
 * It is a second copy and not the only one, on purpose. If the edge
 * is down, or the visitor is offline, or the site is served from the
 * old host, the workbench must still work. So every call here is
 * allowed to fail quietly: the local copy stays the truth, and the
 * server copy catches up when it can.
 *
 * The learner key is a random string the browser makes and keeps. It
 * is not an account, it is not a name, and there is nothing to sign
 * in to.
 */

const LEARNER_KEY_NAME = 'imon.learner.key';
const KEY_ALPHABET = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_-';

/**
 * The learner's key.
 *
 * It is made once and kept. If the storage is unavailable, the site
 * still works, it just does not sync.
 */
export function learnerKey() {
  try {
    let key = localStorage.getItem(LEARNER_KEY_NAME);
    if (!key) {
      key = makeKey();
      localStorage.setItem(LEARNER_KEY_NAME, key);
    }
    return key;
  } catch {
    // The storage is off or full. The site still works without the
    // server copy, so a key that cannot be kept is not fatal.
    return makeKey();
  }
}

/**
 * Make a random key.
 *
 * The characters are the ones the edge accepts, so the key never has
 * to be cleaned before it is sent.
 */
export function makeKey(length = 32) {
  const bytes = new Uint8Array(length);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    // No good source of randomness. The key only has to be
    // unguessable enough that two visitors do not share one, and a
    // Math.random is better than nothing.
    for (let i = 0; i < length; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  let key = '';
  for (const byte of bytes) key += KEY_ALPHABET[byte % KEY_ALPHABET.length];
  return key;
}

/**
 * Call the edge API.
 *
 * The answer is null when the call could not be made or the edge said
 * no. The caller decides what to do about that, and the usual answer
 * is to carry on with the local copy.
 */
async function call(path, options = {}) {
  if (typeof fetch !== 'function') return null;
  // The site is sometimes opened straight from a file on disk, and
  // sometimes by a script that is not in a browser at all. There is
  // no edge to talk to in either case.
  if (typeof location !== 'undefined' && location.protocol === 'file:') return null;

  try {
    const response = await fetch(path, {
      ...options,
      headers: {
        'x-imon-learner': learnerKey(),
        ...(options.headers || {})
      }
    });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    // No network, or the edge is unreachable. The local copy stands.
    return null;
  }
}

/**
 * The progress the edge holds for this learner.
 *
 * Null when the edge has nothing, or cannot be reached.
 */
export function fetchProgress() {
  return call('/api/progress');
}

/**
 * Record one exercise on the edge.
 *
 * The XP is the amount the workbench already awarded, so the server
 * total matches what the learner sees.
 */
export function saveProgress({ track, exercise, correct, attempts, xp }) {
  return call('/api/progress', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ track, exercise, correct, attempts, xp })
  });
}

/**
 * The leaderboard for a day.
 *
 * The day is the one the arcade is playing, which is the date in the
 * visitor's own time zone rather than the edge's.
 */
export function fetchScores(day) {
  const query = day ? `?day=${encodeURIComponent(day)}` : '';
  return call('/api/scores' + query);
}

/**
 * Record a score on the edge.
 */
export function saveScore(score, day) {
  const query = day ? `?day=${encodeURIComponent(day)}` : '';
  return call('/api/scores' + query, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ score })
  });
}

/**
 * The list of files in the bucket.
 */
export function fetchFiles(prefix) {
  const query = prefix ? `?prefix=${encodeURIComponent(prefix)}` : '';
  return call('/api/files' + query);
}

/**
 * Whether the edge is there.
 *
 * The site asks once when it starts, and uses the answer to decide
 * whether to show the sync indicator at all. A site that has never
 * heard of the edge must look exactly as it did before.
 */
export async function checkEdge() {
  const health = await call('/api/health');
  return Boolean(health?.ok);
}
