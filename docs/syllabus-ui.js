/**
 * The syllabus panel in the workbench.
 *
 * A learner mid-exercise can see where they are: the module they are
 * in, the chapters in it, and how far through the course they have
 * got. The plan comes from the generated syllabus, so the panel and
 * the syllabus page always agree.
 *
 * The panel is drawn by the workbench, but the data is fetched from
 * `data/syllabus.json`. A workbench that cannot reach the file simply
 * does without the panel.
 */

/**
 * Find the syllabus for a track.
 *
 * @param {object} syllabus the parsed `data/syllabus.json`
 * @param {string} trackId
 * @returns {object|null}
 */
export function syllabusFor(syllabus, trackId) {
  if (!syllabus || !Array.isArray(syllabus.courses)) return null;
  return syllabus.courses.find(course => course.id === trackId) || null;
}

/**
 * The chapter of a course a learner is currently on.
 *
 * @param {object} course a syllabus course
 * @param {string} chapter
 * @returns {object|null}
 */
export function currentChapter(course, chapter) {
  if (!course) return null;
  for (const module of course.modules || []) {
    const found = (module.chapters || []).find(entry => entry.name === chapter);
    if (found) return { module, chapter: found };
  }
  return null;
}

/**
 * The modules of a course, with the progress against each one.
 *
 * A chapter is done when every exercise in it is solved. A module is
 * done when every one of its chapters is.
 *
 * @param {object} course a syllabus course
 * @param {Set<string>} solved the ids of the exercises already solved
 * @returns {Array<object>}
 */
export function moduleProgress(course, solved) {
  if (!course) return [];
  const done = solved instanceof Set ? solved : new Set(solved || []);
  return (course.modules || []).map(module => {
    const chapters = (module.chapters || []).map(chapter => {
      // A chapter is finished when every one of its exercises is
      // solved. The chapter carries the ids of those exercises, so the
      // panel can count them without loading the course again.
      const ids = chapter.exerciseIds || [];
      const finished = ids.length > 0 && ids.every(id => done.has(id));
      return { ...chapter, done: finished };
    });
    const count = chapters.filter(chapter => chapter.done).length;
    return {
      name: module.name,
      level: module.level,
      hours: module.hours,
      chapters,
      done: count,
      total: chapters.length,
      complete: chapters.length > 0 && count === chapters.length
    };
  });
}

/**
 * Draw the syllabus panel into the workbench.
 *
 * @param {object} options
 * @param {Element|null} options.root the element to draw into
 * @param {object} options.course the syllabus course
 * @param {Set<string>} options.solved the ids of the exercises solved
 * @param {string} options.chapter the chapter on screen
 * @returns {boolean} whether anything was drawn
 */
export function renderSyllabusPanel({ root, course, solved, chapter }) {
  if (!root || !course) return false;

  const here = currentChapter(course, chapter);
  const modules = moduleProgress(course, solved || new Set());
  const doneChapters = modules.reduce((sum, module) => sum + module.done, 0);
  const totalChapters = modules.reduce((sum, module) => sum + module.total, 0);

  const lines = [];

  lines.push(
    '<p class="lab-syllabus-where">'
    + 'You are in <strong>' + escapeText(here?.module.name || 'this course') + '</strong>'
    + (here ? ' — ' + escapeText(here.chapter.name) : '')
    + ' · ' + escapeText(course.level) + ' · ' + course.hours + ' hours</p>'
  );

  lines.push(
    '<p class="lab-syllabus-progress">'
    + doneChapters + ' of ' + totalChapters + ' chapters done'
    + (course.exerciseCount ? ' · ' + course.exerciseCount + ' exercises in the course' : '')
    + '</p>'
  );

  lines.push('<ol class="lab-syllabus-modules">');
  for (const module of modules) {
    lines.push(
      '<li class="' + (module.complete ? 'is-done' : '') + (here?.module.name === module.name ? ' is-here' : '') + '">'
      + '<p class="lab-syllabus-module">'
      + '<span>' + escapeText(module.name) + '</span>'
      + '<span class="lab-syllabus-module-hours">' + module.hours + 'h · ' + module.done + '/' + module.total + '</span>'
      + '</p>'
      + '<ul class="lab-syllabus-chapters">'
      + module.chapters.map(entry =>
        '<li class="' + (entry.done ? 'is-done' : '') + (here?.chapter.name === entry.name ? ' is-here' : '') + '">'
        + escapeText(entry.name)
        + '</li>'
      ).join('')
      + '</ul>'
      + '</li>'
    );
  }
  lines.push('</ol>');

  lines.push(
    '<p class="lab-syllabus-outcome"><strong>At the end of this course you will be able to:</strong> '
    + escapeText(course.outcome || '') + '</p>'
  );

  lines.push(
    '<p class="lab-syllabus-link"><a href="syllabus.html#' + escapeText(course.id) + '">Read the full '
    + escapeText(course.title) + ' syllabus →</a></p>'
  );

  root.innerHTML = lines.join('');
  root.hidden = false;
  return true;
}

/**
 * Escape a string for the panel.
 *
 * @param {string} value
 * @returns {string}
 */
function escapeText(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}
