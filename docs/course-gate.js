/**
 * The shared course gate.
 *
 * `course-access.js` decides what a reader may open. This module is the
 * part that runs inside a page: it watches the lesson rail, locks the
 * lessons of a module the reader has not opened, and puts the lock panel
 * in place of a lesson that is not open.
 *
 * It is deliberately page-agnostic. A page opts in by naming its track
 * and its rail, and everything else is found in the markup:
 *
 *   <body data-course-track="code" data-course-rail="[data-lab-rail]">
 *
 * The rail is drawn by the page's own script, so the gate does not draw
 * it. It only reads it, and it locks it again when the rail is redrawn.
 * A page whose rail is drawn by a script tells the gate when the rail is
 * ready by calling `gate.refresh()`.
 *
 * The lock is placed by module, not by lesson. The chapters of a course
 * belong to modules, and the first module of a course is free. The
 * chapter-to-module map is the one the catalog and the workbenches
 * already use, so the gate and the rest of the site always agree.
 *
 * Nothing here is a security boundary. The lessons are static files, so
 * anyone who wants them can fetch them. The gate is there so a reader
 * knows what a membership is for and can sign in to get it.
 */

import { moduleAccess, isModuleOpen, lockPanel, onAccessChange } from './course-access.js';
import { courseChapters } from './course-modules.js';
import { chapterPlacement, moduleOrder } from './learning-modules.js';

/**
 * How a page tells the gate what it is.
 *
 * `data-course-track`   the track id, which says which chapters exist
 * `data-course-rail`    a selector for the list the gate watches
 * `data-course-modules` a JSON array of module names, when the page
 *                        cannot be asked for them
 */
function readConfig(root) {
  const body = root?.body || document.body;
  const track = body?.dataset?.courseTrack || root?.dataset?.courseTrack || '';
  const railSelector = body?.dataset?.courseRail || root?.dataset?.courseRail || '';
  let modules = [];
  const raw = body?.dataset?.courseModules;
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) modules = parsed.map(String);
    } catch {
      modules = [];
    }
  }
  return { track, railSelector, modules };
}

/**
 * The chapter of a rail link.
 *
 * A rail is drawn as groups: a heading for the chapter and the lessons
 * under it. Some rails put the heading in a `summary` inside a
 * `details`, others in a paragraph or a heading element. The gate reads
 * the heading of the group the lesson sits in, so it does not need the
 * page to tell it the chapter of every lesson.
 */
function chapterOf(link, rail) {
  const own = link.dataset?.courseChapter || link.getAttribute?.('data-chapter');
  if (own) return own;
  // The group holds the heading. The lesson itself sits in a list inside
  // it, so the search starts at the lesson and walks out until a heading
  // is found.
  let node = link;
  while (node && node !== rail) {
    const heading = node.querySelector?.(
      ':scope > summary, :scope > .lab-rail-chapter, :scope > .lab-rail-group-title, :scope > h3'
    );
    if (heading) return headingText(heading);
    node = node.parentElement;
  }
  return '';
}

/**
 * The name of a chapter heading.
 *
 * A heading may carry more than the name: the module it belongs to and
 * how many of its lessons are done. Where the name is marked, it is
 * taken from there; otherwise the extra parts are dropped.
 */
function headingText(heading) {
  const marked = heading.querySelector?.('.lab-rail-chapter, .lab-rail-group-title');
  if (marked) return (marked.textContent || '').trim();
  const clone = heading.cloneNode(true);
  for (const extra of clone.querySelectorAll('small, .chapter-progress')) extra.remove();
  const text = (clone.textContent || '').trim();
  // The name runs up to the first separator.
  return text.split('·')[0].trim() || text;
}

/**
 * Put the gate on a page.
 *
 * @param {Document|HTMLElement} root
 * @param {object} options
 * @returns {{ refresh: () => void, lock: (chapter: string) => void, unlock: () => void, ready: Promise<void>, modules: () => string[] }}
 */
export function initCourseGate(root = document, options = {}) {
  const config = { ...readConfig(root), ...options };
  const body = root?.body || document.body;
  const rail = config.railSelector ? root?.querySelector?.(config.railSelector) : null;
  const host = root?.querySelector?.('[data-lab-lock]');

  /** The modules of the course, in the order they are taught. */
  let modules = config.modules.slice();

  /**
   * The modules of the course, in teaching order.
   *
   * The order comes from the curriculum, so it is the same order the
   * catalog and the workbenches use. The chapters of the course are
   * read as well, because a chapter that is not in the curriculum still
   * belongs somewhere, and that somewhere is the extra module at the end.
   */
  const loaded = config.modules.length
    ? Promise.resolve(modules)
    : courseChapters(config.track).then((found) => {
        const order = moduleOrder(config.track);
        const placed = found.map(chapter => chapterPlacement(config.track, chapter).module);
        // The modules the curriculum names come first, in curriculum
        // order. A module that only holds chapters the curriculum does
        // not name goes after them.
        const named = order.filter(name => placed.includes(name));
        const extra = [...new Set(placed.filter(name => !order.includes(name)))];
        modules = [...named, ...extra];
        return modules;
      });

  /**
   * The chapter of the lesson the page is showing.
   *
   * The page says it with `data-course-chapter` on the body. Failing
   * that the kicker above the title names the chapter, on the pages that
   * have one. Failing that the rail's current lesson does.
   */
  function currentChapter() {
    const own = body?.dataset?.courseChapter;
    if (own) return own;
    const kicker = root?.querySelector?.('[data-lab-brief-kicker]');
    const text = (kicker?.textContent || '').trim();
    if (text) return text;
    const current = rail?.querySelector?.('[aria-current="page"]');
    return current ? chapterOf(current, rail) : '';
  }

  /**
   * Whether a chapter is open to this reader.
   *
   * A chapter belongs to a module, and the first module is free. The
   * modules are in teaching order, so the first one in the list is the
   * one every reader gets.
   */
  function isOpen(chapter) {
    if (!chapter) return true;
    if (!modules.length) return true;
    const { module } = chapterPlacement(config.track, chapter);
    // A chapter the course does not place in a named module still
    // belongs to the course, so it is treated as being in the last
    // module rather than as being free.
    const name = modules.includes(module) ? module : modules[modules.length - 1];
    return isModuleOpen(modules, name);
  }

  /**
   * Lock the lessons of the modules that are not open.
   *
   * A locked lesson shows a padlock and points at the sign-in page.
   */
  function lockRail() {
    if (!rail) return;
    for (const link of rail.querySelectorAll('a[href]')) {
      const chapter = chapterOf(link, rail);
      if (!chapter) continue;
      const open = isOpen(chapter);
      if (open) {
        // A lesson that was locked and is now open goes back to normal.
        if (link.classList.contains('lab-rail-item-locked')) {
          link.classList.remove('lab-rail-item-locked');
          link.removeAttribute('aria-disabled');
          link.removeAttribute('data-course-locked');
          link.removeAttribute('title');
          link.querySelector('.lab-rail-lock')?.remove();
        }
        continue;
      }
      if (link.classList.contains('lab-rail-item-locked')) continue;
      link.classList.add('lab-rail-item-locked');
      link.setAttribute('aria-disabled', 'true');
      link.setAttribute('data-course-locked', 'true');
      link.title = 'Sign in to open this module';
      if (!link.querySelector('.lab-rail-lock')) {
        const mark = document.createElement('span');
        mark.className = 'lab-rail-lock';
        mark.setAttribute('aria-hidden', 'true');
        mark.textContent = '🔒';
        link.prepend(mark);
      }
    }
  }

  /**
   * Show the lock panel in place of the lesson.
   *
   * The lesson itself is not shown: the title names the module and the
   * brief is emptied, so the reader sees the panel rather than a lesson
   * they cannot do.
   *
   * @param {string} chapter
   */
  function lock(chapter) {
    body?.classList?.add('course-locked');
    const kicker = root?.querySelector?.('[data-lab-brief-kicker]');
    const title = root?.querySelector?.('[data-lab-title], [data-ai-title], [data-circuits-title]');
    const brief = root?.querySelector?.('[data-lab-brief], [data-ai-brief], [data-circuits-brief]');
    if (kicker) kicker.textContent = 'Members only';
    if (title) title.textContent = chapter || 'The rest of this course is for members';
    if (brief) brief.textContent = '';
    if (!host) return;
    host.replaceChildren();
    host.hidden = false;
    host.appendChild(lockPanel(chapter, {
      returnTo: location.pathname.split('/').pop() || 'index.html'
    }));
  }

  /** Take the lock panel away. */
  function unlock() {
    body?.classList?.remove('course-locked');
    if (!host) return;
    host.replaceChildren();
    host.hidden = true;
  }

  /**
   * Stop a locked lesson from being opened.
   *
   * The page's own click handler would open the lesson, so the gate
   * catches the click first and shows the lock panel instead.
   */
  function onRailClick(event) {
    const link = event.target.closest?.('a.lab-rail-item-locked');
    if (!link || !rail?.contains(link)) return;
    event.preventDefault();
    event.stopPropagation();
    lock(chapterOf(link, rail));
  }

  /**
   * Look at the page again: lock the rail, and lock or unlock the
   * lesson that is showing.
   */
  function refresh() {
    lockRail();
    const chapter = currentChapter();
    if (!chapter) return;
    if (isOpen(chapter)) unlock();
    else lock(chapter);
  }

  // A rail that is drawn by a script says so when it is ready.
  root?.addEventListener?.('course-rail-ready', refresh);
  document.addEventListener('course-rail-ready', refresh);

  // A locked lesson does not open. The reader is shown the lock panel.
  rail?.addEventListener?.('click', onRailClick, true);

  // The reader signs in, the page opens up without a reload.
  onAccessChange(() => refresh());

  // A sign-in in another tab changes the session too, so the page here
  // opens up as well.
  const onStorage = (event) => {
    if (!event.key || event.key.indexOf('imon-auth') === 0) refresh();
  };
  globalThis.addEventListener?.('storage', onStorage);

  // The modules are fetched, so the first pass happens once they are in.
  loaded.then(() => refresh());

  return {
    refresh,
    lock,
    unlock,
    ready: loaded.then(() => refresh()),
    modules: () => modules.slice()
  };
}

/**
 * Start the gate if the page asks for it.
 *
 * A page opts in with `data-course-track` on the body.
 */
if (typeof document !== 'undefined' && document.body?.dataset?.courseTrack) {
  initCourseGate(document);
}
