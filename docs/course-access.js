/**
 * Course access.
 *
 * A course is open to everyone up to its first module. After that the
 * reader has to sign in: the full course is for members.
 *
 * The rule is enforced in three places, so a reader cannot get past it by
 * opening a different page:
 *
 *   1. The workbench. The lessons after the first module are locked and
 *      cannot be opened.
 *   2. The study material. The chapter of a locked module is not shown.
 *   3. The catalog. A course that is locked says so.
 *
 * Nothing here is a security boundary. The lessons are static files, so
 * anyone who wants them can fetch them. The gate is there so a reader
 * knows what a membership is for and can sign in to get it.
 */

import { getSession, onAuthChange, isConfigured } from './auth.js';

/** How many modules of a course are open without signing in. */
export const FREE_MODULES = 1;

/** Where a reader is sent to sign in. */
export function signInUrl(returnTo) {
  const target = returnTo || (location.pathname.split('/').pop() || 'index.html');
  return `login.html?return=${encodeURIComponent(target)}`;
}

/**
 * Whether the reader may open the whole course.
 *
 * When sign-in is not configured there is nobody to sign in, so every
 * course stays open. Otherwise the reader has to be signed in.
 *
 * @returns {boolean}
 */
export function hasCourseAccess() {
  if (!isConfigured()) return true;
  return Boolean(getSession());
}

/**
 * Which modules of a course are open.
 *
 * `modules` is the list of chapter names in the order the course teaches
 * them. The first `FREE_MODULES` of them are open to everyone.
 *
 * @param {string[]} modules
 * @returns {{ open: string[], locked: string[], freeCount: number }}
 */
export function moduleAccess(modules) {
  const list = Array.isArray(modules) ? modules : [];
  const free = hasCourseAccess() ? list.length : Math.min(FREE_MODULES, list.length);
  return {
    open: list.slice(0, free),
    locked: list.slice(free),
    freeCount: free
  };
}

/**
 * Whether one module is open.
 *
 * @param {string[]} modules
 * @param {string} module
 * @returns {boolean}
 */
export function isModuleOpen(modules, module) {
  const list = Array.isArray(modules) ? modules : [];
  const index = list.indexOf(module);
  if (index === -1) return true;
  return index < (hasCourseAccess() ? list.length : Math.min(FREE_MODULES, list.length));
}

/**
 * The panel that tells the reader what to do about a locked module.
 *
 * The panel says which module it is, what a membership gives, and where
 * to sign in. It never blocks the page, so the reader can still read the
 * first module and the rest of the site.
 */
export function lockPanel(module, options = {}) {
  const panel = document.createElement('div');
  panel.className = 'course-lock';

  const badge = document.createElement('p');
  badge.className = 'course-lock-badge';
  badge.textContent = 'Members only';
  panel.appendChild(badge);

  const heading = document.createElement('h3');
  heading.className = 'course-lock-title';
  heading.textContent = module ? `${module} is for members` : 'The rest of this course is for members';
  panel.appendChild(heading);

  const body = document.createElement('p');
  body.className = 'course-lock-body';
  body.textContent = options.body
    || 'The first module of every course is free to read and to try. Sign in to open the rest of the course, keep your progress across devices and take the practical exam.';
  panel.appendChild(body);

  const actions = document.createElement('p');
  actions.className = 'course-lock-actions';

  const signIn = document.createElement('a');
  signIn.className = 'course-lock-signin';
  signIn.href = signInUrl(options.returnTo);
  signIn.textContent = 'Sign in to continue';
  actions.appendChild(signIn);

  panel.appendChild(actions);
  return panel;
}

/**
 * Watch for the reader signing in, so the page opens up without a reload.
 *
 * @param {() => void} callback
 * @returns {() => void}
 */
export function onAccessChange(callback) {
  return onAuthChange(() => {
    try { callback(); } catch { /* One subscriber cannot block the others. */ }
  });
}

/**
 * Put the lock panel in place of a lesson's content.
 *
 * The panel replaces the lesson list inside the rail, and the reader is
 * sent to the first locked module when they try to open one.
 */
export function lockRail(rail, modules, options = {}) {
  if (!rail) return;
  const access = moduleAccess(modules);
  if (!access.locked.length) return;

  const items = [...rail.querySelectorAll('a')];
  for (const item of items) {
    const chapter = item.dataset.chapter || item.getAttribute('data-chapter');
    const text = item.textContent || '';
    if (!chapter && !text) continue;
    const label = chapter || text;
    if (access.open.includes(label)) continue;
    item.classList.add('lab-rail-item-locked');
    item.setAttribute('aria-disabled', 'true');
    item.removeAttribute('href');
    item.title = 'Sign in to open this module';
  }
}
