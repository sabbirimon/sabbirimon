/**
 * The track workbench.
 *
 * One workbench serves every language track. The URL says which track it
 * is, the track's own data file supplies the exercises, and the track's
 * own chapter module supplies the study material. Nothing here knows
 * about any particular language.
 *
 * The workbench is deliberately simpler than the Code Lab: a track
 * teaches one language, so there is one editor and one run button rather
 * than three tabs and a live preview.
 *
 * Everything runs in the browser. The learner's code never leaves the
 * page.
 */

import { loadTrackCurriculum, repeatedExercises } from './lab-curriculum.js';
import { registerChapters, initLabLearn, chapterMaterial } from './lab-chapters.js';
import { initLabFeedback, buildTrackFeedback } from './lab-feedback.js';
import { initLabReward } from './lab-reward.js';
import { initLabConsole, initLabChecklist, initLabObjective, evaluateChecklist } from './lab-environment.js';
import { orderedChapters } from './learning-modules.js';
import { trackById } from './lab-tracks.js';
import { TRACK_PROGRESS_KEY, draftKey } from './progress-store.js';
import { blueprintLabel, chapterBlueprintFor } from './networking-blueprint.js';
import * as edgeApi from './edge-api.js';
import { registerServiceWorker } from './service-worker.js';
import { versioned } from './build-version.js';
import { isSoundEnabled,playSound,setSound } from './audio.js';

export { TRACK_PROGRESS_KEY };

/*
 * The file name an exercise is written in.
 *
 * A track can teach more than one language — the Cloud track has Python,
 * shell and YAML exercises in the same lab — so the name of the file the
 * learner is editing follows the exercise rather than the track. Without
 * this a learner writing Python in a track called `main.tf` is told the
 * wrong thing twice: in the tab and in the terminal title.
 */
const EXERCISE_FILES = {
  python: 'solution.py',
  typescript: 'solution.ts',
  ts: 'solution.ts',
  tsx: 'solution.tsx',
  js: 'solution.js',
  node: 'solution.js',
  php: 'solution.php',
  java: 'Solution.java',
  kotlin: 'Solution.kt',
  swift: 'Solution.swift',
  c: 'solution.c',
  cpp: 'solution.cpp',
  sql: 'query.sql',
  html: 'index.html',
  css: 'styles.css',
  ruby: 'solution.rb',
  go: 'main.go',
  rust: 'main.rs',
  bash: 'script.sh',
  shell: 'script.sh',
  yaml: 'manifest.yaml',
  dart: 'main.dart'
};

/**
 * The file name for an exercise.
 *
 * @param {object} exercise the exercise
 * @param {object} track the track it belongs to
 * @returns {string} the file name
 */
function fileFor(exercise, track) {
  const language = exercise?.language;
  if (language && EXERCISE_FILES[language]) return EXERCISE_FILES[language];
  return track?.editor || 'solution.js';
}

// The edge client is put on the global so that the workbench can find
// it without carrying it through every call. There is nothing to
// configure and nothing to set up: if the edge is not there, the
// calls come back empty and the site behaves exactly as it did before.
globalThis.__imonEdge = edgeApi;

/**
 * The key a track's in-progress source is stored under.
 *
 * @param {string} track
 * @param {string} exercise
 * @returns {string}
 */
export function trackDraftKey(track, exercise) {
  return draftKey(track, exercise);
}

/**
 * Read the source a learner has started for one exercise.
 *
 * @param {string} track
 * @param {string} exercise
 * @param {Storage} [storage]
 * @returns {string|null}
 */
export function readTrackDraft(track, exercise, storage = globalThis.localStorage) {
  try {
    const raw = storage?.getItem?.(draftKey(track, exercise));
    return typeof raw === 'string' ? raw : null;
  } catch {
    return null;
  }
}

/**
 * Write the source a learner has started for one exercise.
 *
 * A storage failure must not stop the learner working, so the write is
 * quiet.
 *
 * @param {string} track
 * @param {string} exercise
 * @param {string} source
 * @param {Storage} [storage]
 * @returns {boolean}
 */
export function writeTrackDraft(track, exercise, source, storage = globalThis.localStorage) {
  try {
    storage?.setItem?.(draftKey(track, exercise), source);
    return true;
  } catch {
    return false;
  }
}

/**
 * The key the favourites are stored under for a track.
 */
export function preferredKey(track) {
  return 'imon-track-preferred-v1-' + track;
}

/**
 * Read the progress for a track.
 *
 * The shape is the same as the Code Lab's, so the progress page and the
 * reward code can read it without knowing which track it came from.
 */
export function readTrackProgress(track, storage = globalThis.localStorage) {
  const empty = { solved: {}, xp: 0, lastExercise: null };
  try {
    const raw = storage?.getItem?.(TRACK_PROGRESS_KEY + '-' + track);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return empty;
    return {
      solved: parsed.solved && typeof parsed.solved === 'object' ? parsed.solved : {},
      xp: Number.isFinite(parsed.xp) ? parsed.xp : 0,
      lastExercise: typeof parsed.lastExercise === 'string' ? parsed.lastExercise : null
    };
  } catch {
    return empty;
  }
}

/**
 * Write the progress for a track.
 *
 * A storage failure must not stop the learner working, so the write is
 * quiet and the progress is still kept in memory.
 */
export function writeTrackProgress(track, progress, storage = globalThis.localStorage) {
  try {
    storage?.setItem?.(TRACK_PROGRESS_KEY + '-' + track, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}

/**
 * The chapters the exercises fall into, in the order they first appear.
 */
export function trackChapters(exercises) {
  const seen = [];
  for (const exercise of exercises) {
    if (!seen.includes(exercise.chapter)) seen.push(exercise.chapter);
  }
  return seen;
}

/**
 * The exercises in one chapter.
 */
export function exercisesInChapter(exercises, chapter) {
  return exercises.filter(exercise => exercise.chapter === chapter);
}

/**
 * Find one exercise by its id.
 */
export function findTrackExercise(exercises, id) {
  return exercises.find(exercise => exercise.id === id) || null;
}

/**
 * Find the chapter bank in a track's chapter module.
 *
 * A chapter module names its exports after the track, so the bank can be
 * called anything. It is recognised by its shape: a map whose values
 * each carry a goal and some material.
 */
function findChapterBank(module) {
  for (const [name, value] of Object.entries(module)) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) continue;
    const entries = Object.values(value);
    if (!entries.length) continue;
    if (entries.every(entry => entry && typeof entry === 'object' && typeof entry.goal === 'string')) {
      return value;
    }
    // The module may also export the bank inside a wrapper.
    for (const nested of entries) {
      if (!nested || typeof nested !== 'object' || Array.isArray(nested)) continue;
      const inner = Object.values(nested);
      if (inner.length && inner.every(entry => entry && typeof entry === 'object' && typeof entry.goal === 'string')) {
        return nested;
      }
    }
  }
  return null;
}

/**
 * Find the course card in a track's chapter module.
 *
 * The card is the summary shown above the study material: a name, a
 * level and a list of topics.
 */
function findCourseCard(module) {
  for (const [name, value] of Object.entries(module)) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) continue;
    if (typeof value.name === 'string' && typeof value.level === 'string') return value;
    if (name.toLowerCase().endsWith('course') && typeof value.name === 'string') return value;
  }
  return null;
}

/**
 * The exam objective an exercise belongs to, if the track has one.
 *
 * Only the networking track is tagged with the Cisco blueprint. Every
 * other track returns nothing, so the badge is simply left out.
 *
 * @param {string} trackId
 * @param {string} id
 * @returns {string}
 */
function objectiveLabel(trackId, id) {
  if (trackId !== 'networking') return '';
  return blueprintLabel(id);
}

/**
 * Start the workbench for a track.
 *
 * The track is read from the URL. Everything the page shows comes from
 * the track's own files, so a new track needs no change here.
 */
export async function initTrackLab(root = document, options = {}) {
  const fetchImpl = options.fetch || globalThis.fetch.bind(globalThis);
  const trackId = options.track || root.body?.dataset?.track || new URLSearchParams(location.search).get('track') || 'networking';
  const track = trackById(trackId);
  const root$ = root;

  const title = root$.querySelector('[data-lab-title]');
  const kicker = root$.querySelector('[data-lab-brief-kicker]');
  const brief = root$.querySelector('[data-lab-brief]');
  const editor = root$.querySelector('[data-lab-editor]');
  const editorLabel = root$.querySelector('[data-lab-editor-label]');
  const output = root$.querySelector('[data-lab-output]');
  const rail = root$.querySelector('[data-lab-rail]');
  const xpLabel = root$.querySelector('[data-lab-xp]');
  const runButton = root$.querySelector('[data-lab-run]');
  const soundButton = root$.querySelector('[data-lab-sound]');
  if (soundButton) {
    const syncSound = () => {
      const on = isSoundEnabled();
      soundButton.textContent = on ? 'Sound on' : 'Sound off';
      soundButton.setAttribute('aria-pressed', String(on));
    };
    soundButton.addEventListener('click', () => setSound(!isSoundEnabled()));
    document.addEventListener('imon:sound', syncSound);
    syncSound();
  }
  const checkButton = root$.querySelector('[data-lab-check]');
  const resetButton = root$.querySelector('[data-lab-reset]');
  const openButton = root$.querySelector('[data-lab-open]');
  const exportButton = root$.querySelector('[data-lab-export]');
  const sourceLabel = root$.querySelector('[data-track-source]');
  const creditLabel = root$.querySelector('[data-track-credit]');
  const syllabusPanel = root$.querySelector('[data-lab-syllabus]');

  const learn = initLabLearn(root$);
  const feedback = initLabFeedback(root$);
  const reward = initLabReward(root$);

  /*
   * The lab environment.
   *
   * Three panels turn the workbench from a form into a lab: the task
   * checklist, which says what the exercise is asking for and ticks
   * off as the answer satisfies it; the console, which keeps the
   * history of every attempt rather than replacing it; and the
   * objective panel, which says where the learner is in the course.
   */
  const consolePanel = initLabConsole(root$);
  const checklistPanel = initLabChecklist(root$);
  const objectivePanel = initLabObjective(root$);
  const clearButton = root$.querySelector('[data-lab-clear]');

  /*
   * The code window is drawn to look like a Ghostty terminal: a title bar,
   * a file list down the left, a line-number gutter, syntax highlighting
   * and a prompt line at the bottom.
   *
   * The textarea is not replaced. It is moved inside the drawn window and
   * made transparent, so the learner still types into a real field and
   * the painted code follows it.
   */
  let terminal = null;
  const paintTerminal = () => terminal?.paint(editor?.value || '');

  // The track's own chapter module is loaded first, so the study
  // material is there before the first exercise is drawn.
  if (track?.chapters) {
    try {
      const module = await import(versioned('./' + track.chapters));
      // A chapter module names its exports after the track, so the
      // workbench looks for the conventional names and then for any
      // export that is shaped like a chapter bank.
      const bank = module.TRACK_CHAPTERS || module.CHAPTERS || findChapterBank(module);
      const card = module.TRACK_COURSE || module.COURSE || findCourseCard(module);
      if (bank) registerChapters(bank, card ? { ...card, chapters: Object.keys(bank) } : null);
      if (card && sourceLabel) {
        sourceLabel.textContent = card.hours ? card.level + ' · ' + card.hours : card.level || '';
        sourceLabel.hidden = false;
      }
    } catch {
      // A track with no chapter module still works; the study panel
      // simply has nothing to show.
    }
  }

  const loaded = await loadTrackCurriculum(trackId, fetchImpl);
  // Imports can be ordered by source. The workbench and Next follow the syllabus.
  const imported = loaded.exercises || [];
  const order = new Map(orderedChapters(trackId, imported.map(e => e.chapter)).map((c,i) => [c,i]));
  const exercises = [...imported].sort((a,b) => order.get(a.chapter) - order.get(b.chapter));
  const repeated = repeatedExercises(exercises);
  const progress = readTrackProgress(trackId);
  const solved = new Set(Object.keys(progress.solved));

  /*
   * Where the material came from.
   *
   * `loadTrackCurriculum` already returns the file's own attribution,
   * which is the only attribution for the exercises that carry none of
   * their own. The credits module decides which family an exercise
   * belongs to, and the workbench shows that family in one line.
   */
  const { creditFor } = await import(versioned('./credits-data.js'));
  const fileSource = loaded.source || '';
  const fileLicense = loaded.license || '';

  /** The credit line for the exercise on screen. */
  function setCredit(exercise) {
    if (!creditLabel) return;
    const credit = creditFor(exercise, fileSource, fileLicense);
    creditLabel.textContent = credit;
    creditLabel.hidden = !credit;
  }

  /** What the chapter the exercise is in is for, in one sentence. */
  function chapterGoal(chapter) {
    try {
      return chapterMaterial(chapter)?.goal || '';
    } catch {
      return '';
    }
  }

  /*
   * The task checklist.
   *
   * The checklist is the exercise's own requirement list, ticked off
   * against the answer as it stands. It is redrawn on every keystroke,
   * because a learner who has just written the missing line should see
   * the tick appear without having to press anything.
   */
  function refreshChecklist() {
    if (!checklistPanel || !state.exercise) return null;
    const requirements = evaluateChecklist(state.exercise, editor?.value || '');
    checklistPanel.draw(requirements);
    return requirements;
  }

  /*
   * The syllabus panel.
   *
   * The panel says where the learner is: the module, the chapters in
   * it and how far through the course they have got. It comes from the
   * generated syllabus, so the panel and the syllabus page cannot
   * disagree. A workbench that cannot reach the file does without the
   * panel rather than breaking.
   */
  let syllabusCourse = null;
  let drawSyllabus = null;
  if (syllabusPanel) {
    try {
      const [{ syllabusFor, renderSyllabusPanel }, syllabus] = await Promise.all([
        import(versioned('./syllabus-ui.js')),
        fetch(versioned('./data/syllabus.json')).then(response => response.ok ? response.json() : null)
      ]);
      syllabusCourse = syllabusFor(syllabus, trackId);
      drawSyllabus = chapter => renderSyllabusPanel({
        root: syllabusPanel,
        course: syllabusCourse,
        solved,
        chapter
      });
    } catch {
      // The panel is a convenience, not a requirement.
    }
  }

  /*
   * The export button saves the learner's work for this track.
   *
   * Two files come out: a JSON backup of every exercise they have
   * started, and the source of the exercise they are looking at, so it
   * can be opened in any editor.
   */
  if (exportButton && track && exercises.length) {
    exportButton.hidden = false;
    exportButton.addEventListener('click', async () => {
      const {buildConfig, downloadFile, exportName} = await import(versioned('./learning-export.js'));
      const config = buildConfig(track, exercises);
      downloadFile(exportName('imon-' + track.id + '-work', 'json'), JSON.stringify(config, null, 2), 'application/json');
      const current = state.exercise;
      if (!current) return;
      const source = editor?.value ?? '';
      const name = current.id.replace(/[^\w.-]+/g, '-');
      downloadFile(exportName('imon-' + track.id + '-' + name, track.editor.replace(/.*\./, '') || 'txt'), source, 'text/plain;charset=utf-8');
    });
  }

  if (title && track) document.title = track.title + ' · IMON.world';
  // The editor tab names the file the learner is writing.
  if (track?.editor) {
    const tab = root$.querySelector('[data-lab-tab]');
    if (tab) tab.textContent = track.editor;
    if (editorLabel) editorLabel.textContent = track.editor;
  }
  if (!exercises.length) {
    // A track whose lessons live on a page of its own — the AI Lab, the
    // Circuits Lab, the Systems Lab — has no exercises to type here.
    // The learner is sent to the workbench that does have them.
    const own = track?.lab ? track.lab : '';
    if (brief) {
      brief.textContent = own
        ? 'This track has no lessons in the shared workbench. Its labs run on the track’s own page.'
        : 'This course has no lessons yet.';
    }
    if (own && brief) {
      const link = document.createElement('a');
      link.className = 'workbench-link';
      link.href = own;
      link.textContent = 'Open the track’s workbench';
      brief.after(link);
    }
    return null;
  }

  /*
   * The exercise to open.
   *
   * A link can name an exercise or a chapter. The search links to a
   * chapter, because the reader is looking for a passage and not for a
   * particular task, and a chapter link has to land on the first
   * exercise of that chapter so the study material beside it is the
   * material the reader was sent to.
   *
   * This is worked out before the terminal is drawn, because the
   * terminal opens on the chapter the reader was sent to.
   */
  const params = new URLSearchParams(location.search);
  const wanted = params.get('exercise');
  const wantedChapter = params.get('chapter');
  let current = findTrackExercise(exercises, wanted);
  if (!current && wantedChapter) {
    const inChapter = exercisesInChapter(exercises, wantedChapter);
    current = inChapter[0] || null;
  }
  current = current || exercises[0];
  let state = { exercise: current, xp: progress.xp };

  // Now the course is known, the terminal can be drawn with the sections
  // of the track down its left side.
  if (editor) {
    try {
      const { buildGhosttyWindow } = await import(versioned('./ghostty-ui.js'));
      const pane = editor.closest('.lab-editor-pane');
      const counts = new Map();
      for (const exercise of exercises) {
        counts.set(exercise.chapter, (counts.get(exercise.chapter) || 0) + 1);
      }
      const sections = trackChapters(exercises).map((chapter) => ({
        name: chapter,
        count: counts.get(chapter) || 0
      }));
      terminal = buildGhosttyWindow(editor, {
        title: 'Ghostty',
        fileName: fileFor(current, track),
        files: sections.length ? sections : [track?.editor || 'solution.js'],
        currentSection: current?.chapter || '',
        prompt: '',
        // The sidebar is the chapter list, so a click opens the first
        // exercise of that chapter.
        onSelectSection: (name) => {
          const first = exercisesInChapter(exercises, name)[0];
          if (first) show(first);
        }
      });
      // The window takes the place of the textarea in the pane, and the
      // textarea goes inside the window so the learner still types into it.
      pane?.replaceChild(terminal.window, editor);
      terminal.holder.appendChild(editor);
      editor.classList.add('ghostty-input');
      editor.setAttribute('spellcheck', 'false');
      editor.addEventListener('input', () => {
        paintTerminal();
      });
      editor.addEventListener('scroll', () => terminal?.sync());
      paintTerminal();
    } catch {
      // A track page without the terminal still works. The plain editor
      // is left exactly as it was.
      terminal = null;
    }
  }

  /*
   * The first module of the course is open to everyone. The rest is for
   * members, so the lessons are locked and the study material of a locked
   * module is not shown.
   *
   * The modules are the ones the curriculum names, so the workbench and
   * the catalog always agree about which lessons are free.
   */
  const { chapterPlacement, moduleOrder } = await import(versioned('./learning-modules.js'));
  const modules = moduleOrder(trackId);
  let access = null;
  try {
    const { moduleAccess, isModuleOpen, lockPanel, onAccessChange } = await import(versioned('./course-access.js'));
    access = { moduleAccess, isModuleOpen, lockPanel, onAccessChange };
  } catch {
    // Without the access module the course stays open, so a track page
    // still works on its own.
    access = null;
  }

  /**
   * Whether the module a chapter belongs to is open to this reader.
   *
   * A chapter belongs to a module, and the first module is free. A
   * chapter the curriculum does not name still belongs to the course, so
   * it is treated as being in the last module rather than as free.
   */
  function chapterOpen(chapter) {
    if (!access || !modules.length) return true;
    const { module } = chapterPlacement(trackId, chapter);
    const name = modules.includes(module) ? module : modules[modules.length - 1];
    return access.isModuleOpen(modules, name);
  }

  /**
   * The link to one exercise.
   *
   * A page that belongs to a single track links to the exercise alone.
   * The shared page has to name the track as well.
   */
  function exerciseLink(id) {
    const dedicated = root$.body?.dataset?.track === trackId;
    return dedicated ? '?exercise=' + encodeURIComponent(id) : '?track=' + trackId + '&exercise=' + encodeURIComponent(id);
  }

  /** Draw the lesson list. */
  function drawRail() {
    if (!rail) return;
    rail.replaceChildren();
    for (const chapter of trackChapters(exercises)) {
      const group = document.createElement('li');
      group.className = 'lab-rail-group';
      const heading = document.createElement('h3');
      heading.className = 'lab-rail-group-title';
      heading.textContent = chapter;
      const chapterLine = chapterBlueprintFor(chapter);
      if (chapterLine && chapterLine.v11 !== chapterLine.v20) {
        const span = document.createElement('span');
        span.className = 'lab-rail-objective';
        span.textContent = chapterLine.v11 + ' → ' + chapterLine.v20;
        heading.append(span);
      }
      group.append(heading);
      const list = document.createElement('ol');
      list.className = 'lab-rail-sublist';
      const open = chapterOpen(chapter);
      for (const exercise of exercisesInChapter(exercises, chapter)) {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.textContent = exercise.title;
        const objective = objectiveLabel(trackId, exercise.id);
        if (objective) {
          const badge = document.createElement('span');
          badge.className = 'lab-objective';
          badge.textContent = objective;
          badge.title = 'Exam objective, v1.1 then v2.0';
          link.append(badge);
        }
        if (open) {
          link.href = exerciseLink(exercise.id);
          if (solved.has(exercise.id)) link.dataset.solved = 'true';
          if (exercise.id === state.exercise.id) link.setAttribute('aria-current', 'page');
        } else {
          // A locked lesson shows a lock and sends the reader to the
          // sign-in page rather than to the lesson.
          link.className = 'lab-rail-item-locked';
          link.setAttribute('aria-disabled', 'true');
          link.href = access ? signInHref() : '#';
          link.title = 'Sign in to open this module';
          const mark = document.createElement('span');
          mark.className = 'lab-rail-lock';
          mark.setAttribute('aria-hidden', 'true');
          mark.textContent = '🔒';
          link.prepend(mark);
        }
        item.append(link);
        list.append(item);
      }
      group.append(list);
      rail.append(group);
    }
  }

  /**
   * Put the material search under the lesson list.
   *
   * The lesson list shows the exercises of this track. The search reaches
   * every chapter on the site, so a learner who remembers a sentence
   * from another course can find it without leaving the workbench.
   */
  function mountSearch() {
    const host = root$.querySelector('[data-lab-search]');
    if (!host) return;
    import('./course-search.js')
      .then(({ attachSearch }) => {
        attachSearch(host, {
          placeholder: 'Search all course material',
          label: 'Search the material',
          limit: 12
        });
      })
      .catch(() => {
        // The search is a convenience. If the file cannot be read, the
        // workbench carries on without it.
      });
  }

  /** Where the sign-in page is, for the locked lessons. */
  function signInHref() {
    return `login.html?return=${encodeURIComponent(location.pathname.split('/').pop() || 'index.html')}`;
  }

  /**
   * Save what the learner has typed for the current exercise.
   *
   * The draft is kept so a reload or a wrong turn does not cost the
   * learner their work. It is saved on every keystroke, because the
   * learner may close the tab at any moment.
   */
  function saveDraft() {
    if (!editor || !state.exercise) return;
    writeTrackDraft(trackId, state.exercise.id, editor.value);
  }

  /** Show the current exercise. */
  function show(exercise) {
    state.exercise = exercise;
    if (kicker) {
      kicker.textContent = exercise.chapter;
      const objective = objectiveLabel(trackId, exercise.id);
      if (objective) {
        const badge = document.createElement('span');
        badge.className = 'lab-kicker-objective';
        badge.textContent = objective;
        badge.title = 'Exam objective — v1.1, then v2.0';
        kicker.append(badge);
      }
    }
    if (title) title.textContent = exercise.title;
    brief?.parentElement?.querySelector('.worked-answer')?.remove();
    brief?.parentElement?.querySelector('.review-lesson')?.remove();
    if (brief) brief.textContent = exercise.brief;
    setCredit(exercise);
    drawSyllabus?.(exercise.chapter);

    /*
     * The objective panel and the task checklist.
     *
     * The panel says where the learner is; the checklist says what the
     * exercise is asking for. Both are drawn from the exercise itself,
     * so neither can drift from the checker.
     */
    objectivePanel?.draw({
      module: track?.name || track?.title || '',
      chapter: exercise.chapter,
      xp: Number.isFinite(exercise.xp) ? exercise.xp : 0,
      goal: chapterGoal?.(exercise.chapter) || '',
      objective: objectiveLabel(trackId, exercise.id)
    });

    // The console is the history of this exercise, so it starts empty
    // when the exercise changes.
    consolePanel?.clear();

    // A module the reader has not unlocked is not shown at all. The
    // panel says what a membership is for and where to sign in.
    const locked = access && !chapterOpen(exercise.chapter);
    root$?.body?.classList.toggle('course-locked', Boolean(locked));
    if (locked) {
      checklistPanel?.hide();
      if (kicker) kicker.textContent = 'Members only';
      if (title) title.textContent = exercise.chapter;
      if (brief) brief.textContent = '';
      if (editor) {
        editor.value = '';
        editor.setAttribute('aria-label', exercise.title);
        terminal?.paint('');
      }
      if (output) output.textContent = '';
      showLock(exercise);
      drawRail();
      updateXp();
      feedback?.hide?.();
      reward?.hide?.();
      return;
    }

    showLock(null);
    const original = repeated.get(exercise.id);
    if (brief && original && chapterOpen(original.chapter)) {
      const note = document.createElement('p');
      note.className = 'review-lesson';
      const link = document.createElement('a');
      link.href = exerciseLink(original.id);
      link.textContent = original.title;
      note.append('This review uses the same task as ', link, '.');
      brief.after(note);
    }
    if (brief && exercise.solution) {
      const details = document.createElement('details');
      details.className = 'worked-answer';
      const summary = document.createElement('summary');
      summary.textContent = 'View a worked answer';
      const code = document.createElement('pre');
      code.textContent = exercise.solution;
      details.append(summary, code);
      brief.after(details);
    }
    // The tab and the editor label name the file the learner is
    // writing, which follows the language of the exercise.
    const file = fileFor(exercise, track);
    const tab = root$.querySelector('[data-lab-tab]');
    if (tab) tab.textContent = file;
    if (editorLabel) editorLabel.textContent = file;
    terminal?.setFile?.(file);
    terminal?.setSection?.(exercise.chapter);
    // The terminal title is also written here, in the page, so the
    // window still names the file when the browser is holding an older
    // copy of the terminal module. The two can disagree for a moment
    // during a deploy, and the page is the one that is always right.
    const ghosttyTitle = root$.querySelector('.ghostty-title');
    if (ghosttyTitle) {
      // Only the text after the ghost is replaced, so the mark stays.
      const ghost = ghosttyTitle.querySelector('.ghostty-ghost');
      const text = ' Ghostty ' + file;
      if (ghost && ghost.nextSibling && ghost.nextSibling.nodeType === 3) {
        ghost.nextSibling.textContent = text;
      } else {
        ghosttyTitle.textContent = (ghost ? ghost.textContent : '') + text;
      }
    }
    const ghosttyFile = root$.querySelector('.ghostty-file');
    if (ghosttyFile) {
      ghosttyFile.textContent = 'File: ';
      const strong = document.createElement('strong');
      strong.textContent = file;
      ghosttyFile.appendChild(strong);
    }
    // The sidebar is the chapter list, so the chapter the learner is in
    // is the one that is marked.
    for (const item of root$.querySelectorAll('.ghostty-sidebar-item')) {
      const name = item.dataset.section || item.textContent.replace(/❯/, '').replace(/\d+$/, '').trim();
      item.setAttribute('aria-current', name === exercise.chapter ? 'true' : 'false');
    }
    if (editor) {
      const draft = readTrackDraft(trackId, exercise.id);
      editor.value = draft === null ? (exercise.starter?.js || exercise.starter?.html || '') : draft;
      editor.setAttribute('aria-label', exercise.title);
      terminal?.paint(editor.value);
    }
    if (output) output.textContent = '';
    checklistPanel?.show();
    refreshChecklist();
    learn?.render?.(exercise.chapter);
    // A reader who came from a search or a chapter link is here for the
    // material, so the study panel is opened for them rather than left
    // folded away under a summary they would have to guess at.
    if (wantedChapter || wanted) {
      const panel = root$.querySelector('details.study-chapter');
      if (panel) panel.open = true;
    }
    drawRail();
    mountSearch();
    updateXp();
    if (feedback) feedback.hide?.();
    reward?.hide?.();
    progress.lastExercise = exercise.id;
    writeTrackProgress(trackId, progress);
  }

  /**
   * Show the lock panel in place of the lesson, or take it away.
   *
   * The panel goes where the study material would be, so the reader sees
   * it in the place they expected to find the chapter.
   */
  function showLock(exercise) {
    const host = root$.querySelector('[data-lab-lock]');
    if (!host) return;
    if (!exercise) {
      host.replaceChildren();
      host.hidden = true;
      return;
    }
    host.replaceChildren();
    host.hidden = false;
    host.appendChild(access.lockPanel(exercise.chapter, {
      returnTo: location.pathname.split('/').pop() || 'index.html'
    }));
  }

  /** Show how much the learner has earned on this track. */
  function updateXp() {
    if (xpLabel) xpLabel.textContent = state.xp + ' XP';
  }

  /** Check the current exercise and say what is wrong if it is. */
  function check() {
    const exercise = state.exercise;
    const source = editor?.value || '';
    let result;
    try {
      result = exercise.check({ [exercise.buffer || 'js']: source });
    } catch (error) {
      result = { ok: false, message: 'The checker could not read your answer.', hint: String(error?.message || error) };
    }
    report(result, source);
    playSound(result.ok ? 'correct' : 'retry');
    if (result.ok && !solved.has(exercise.id)) {
      solved.add(exercise.id);
      const xp = Number.isFinite(exercise.xp) ? exercise.xp : 20;
      state.xp += xp;
      progress.solved[exercise.id] = Date.now();
      progress.xp = state.xp;
      writeTrackProgress(trackId, progress);
      syncToEdge(exercise, xp);
      reward?.show?.(exercise, xp, state.xp);
      drawRail();
      updateXp();
      drawSyllabus?.(exercise.chapter);
    }
    return result;
  }

  /**
   * Send the result to the edge, if there is one.
   *
   * The progress in the browser is the truth: it is written first and
   * it is never taken away. The edge keeps a second copy so that the
   * learner can move to another device, and so that a cleared cache
   * does not lose the work.
   *
   * Every failure here is swallowed on purpose. A learner whose
   * network is down, or who is on the old host, or who has blocked
   * the request, must still be able to finish the exercise and be
   * told they did it right.
   */
  function syncToEdge(exercise, xp) {
    try {
      const api = globalThis.__imonEdge;
      if (!api?.saveProgress) return;
      const sent = api.saveProgress({
        track: trackId,
        exercise: exercise.id,
        correct: true,
        attempts: 1,
        xp
      });
      // The call returns a promise. It is not awaited, because the
      // learner should not wait for the network to find out they
      // were right.
      if (sent && typeof sent.catch === 'function') sent.catch(() => {});
    } catch {
      // No edge, or the call could not be made. The local copy stands.
    }
  }

  /**
   * Show the outcome.
   *
   * A wrong answer is never shown on its own: the real answer is named
   * in the message, the panel says what is missing and where, and the
   * hint says how to fix it.
   */
  function report(result, source) {
    if (output) {
      output.dataset.result = result.ok ? 'correct' : 'incorrect';
      output.textContent = result.ok ? result.message : result.message + (result.hint ? ' — ' + result.hint : '');
    }
    /*
     * The console keeps the history.
     *
     * Every attempt is a line, so a learner who has tried three things
     * can see all three and the last one is not simply overwriting the
     * others. The line says what was missing, which is the thing worth
     * reading a moment later.
     */
    if (consolePanel) {
      if (result.ok) {
        consolePanel.push('ok', result.message || 'Correct.');
      } else {
        const missing = (refreshChecklist() || [])
          .filter(requirement => !requirement.done)
          .map(requirement => requirement.label);
        consolePanel.push(
          'error',
          result.message || 'Not quite yet.',
          missing.length ? `Still needed: ${missing.join(', ')}` : (result.hint || '')
        );
      }
    }
    refreshChecklist();
    if (result.ok) {
      feedback?.hide?.();
      return;
    }
    const detail = buildTrackFeedback(source, result, {
      file: fileFor(state.exercise, track),
      language: state.exercise?.language || 'python'
    });
    if (detail) feedback?.show?.(detail);
  }

  runButton?.addEventListener('click', () => {
    playSound('run');
    const exercise = state.exercise;
    const source = editor?.value || '';
    let result;
    try {
      result = exercise.check({ [exercise.buffer || 'js']: source });
    } catch {
      result = { ok: false, message: 'The checker could not read your answer.' };
    }
    report(result, source);
  });

  checkButton?.addEventListener('click', check);
  resetButton?.addEventListener('click', () => {
    if (editor) editor.value = state.exercise.starter?.js || state.exercise.starter?.html || '';
    // The reset throws the draft away too, otherwise the next visit
    // would bring back what the learner just cleared.
    if (state.exercise) writeTrackDraft(trackId, state.exercise.id, editor?.value || '');
    terminal?.paint(editor?.value || '');
    if (output) {
      output.textContent = '';
      delete output.dataset.result;
    }
    consolePanel?.clear();
    refreshChecklist();
    editor?.focus();
  });
  clearButton?.addEventListener('click', () => {
    consolePanel?.clear();
  });
  openButton?.addEventListener('click', () => {
    root$.querySelector('dialog.lesson-dialog')?.showModal?.();
  });
  /*
   * The checklist follows the typing.
   *
   * The requirement list is the same list the checker uses, so a tick
   * that appears means the checker will pass that requirement. It is
   * drawn on a short delay so a fast typist does not redraw the panel
   * on every keystroke.
   */
  let checklistTimer = null;
  editor?.addEventListener('input', () => {
    saveDraft();
    if (checklistTimer) clearTimeout(checklistTimer);
    checklistTimer = setTimeout(() => {
      refreshChecklist();
    }, 180);
  });
  editor?.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      check();
    }
  });

  // When the reader signs in, the course opens without a reload.
  access?.onAccessChange?.(() => {
    show(state.exercise);
  });

  if (!wanted && !wantedChapter) {
    const previous = findTrackExercise(exercises, progress.lastExercise);
    if (previous && chapterOpen(previous.chapter)) current = previous;
  }
  show(current);
  return { exercises, show, check, progress };
}

// The page starts itself when the module runs in a browser.
if (typeof document !== 'undefined' && document.querySelector('[data-lab-editor]')) {
  // The offline cache is registered here as well as on the homepage, so
  // a reader who lands straight on a course page gets the same current
  // files as one who came through the front door.
  registerServiceWorker();
  initTrackLab(document);
}
