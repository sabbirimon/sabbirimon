/**
 * The study panel for the Systems Lab.
 *
 * The workbench itself is a simulation, so the chapter material lives in
 * its own module and is drawn beside the model rather than inside it.
 * The chapters are registered with the shared renderer, so the panel is
 * built exactly the way the Networking Lab and the AI Lab build theirs:
 * the goal, the study material with its worked examples and charts, how
 * the exercise is checked and what the learner can do afterwards.
 *
 * The material is loaded when the page is ready. If the module cannot be
 * read the workbench still runs — the learner simply has no chapter
 * notes, and the per-scenario study notes in the guide still work.
 */

import { registerChapters, initLabLearn } from './lab-chapters.js';

/**
 * Set the study panel going.
 *
 * Returns a function that draws the material for one chapter. The
 * function is safe to call before the module has loaded: it does
 * nothing and the panel is filled in when the chapter arrives.
 */
export function initSystemsChapters(root = document) {
  const learn = initLabLearn(root);
  let pending = null;

  async function load() {
    try {
      const { SYSTEMS_CHAPTERS, SYSTEMS_COURSE } = await import('./systems-chapters.js');
      // The course card lists the chapters it covers, so the panel can
      // find the card for the chapter it is drawing.
      registerChapters(SYSTEMS_CHAPTERS, { ...SYSTEMS_COURSE, chapters: Object.keys(SYSTEMS_CHAPTERS) });
      if (pending) {
        const chapter = pending;
        pending = null;
        learn?.render?.(chapter);
      }
    } catch {
      // Without the chapter module the workbench still works; the panel
      // simply stays empty.
    }
  }

  /**
   * Draw the material for one chapter.
   *
   * The chapter is remembered while the module is still loading, so the
   * first scenario the learner picks is not lost.
   */
  function render(chapter) {
    if (!learn) return 0;
    if (!chapter) {
      pending = null;
      learn.render('');
      return 0;
    }
    pending = chapter;
    return learn.render(chapter);
  }

  load();

  return { render };
}
