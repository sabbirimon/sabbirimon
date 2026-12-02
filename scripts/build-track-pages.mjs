/**
 * Build the per-track lab pages.
 *
 * Every track that uses the shared workbench gets its own page so the
 * URL is short and memorable (`/sql.html` rather than
 * `/track-lab.html?track=sql`). The page is the same template with the
 * track baked in, so the workbench itself stays one file.
 *
 * Run: node scripts/build-track-pages.mjs
 */

import fs from 'node:fs';

const docs = new URL('../docs/', import.meta.url);
const { TRACKS } = await import('../docs/lab-tracks.js');
const { switcher } = await import('./track-switcher.mjs');

/** The tracks that have their own hand-written workbench. */
const OWN_PAGE = new Set(['code', 'ai', 'circuits', 'systems']);

/** The file name a track's page uses. */
function pageName(track) {
  return track.lab;
}

/** The workbench a track's page runs. */
function scriptName(track) {
  return OWN_PAGE.has(track.id) ? 'track-lab.js' : 'track-lab.js';
}

const practicePath = {'python': 'python', 'typescript': 'typescript', 'node': 'javascript', 'react': 'javascript', 'django': 'python', 'frontend': 'javascript', 'systems-c': 'index', 'mobile': 'index', 'java': 'java', 'php': 'php', 'sql': 'sql', 'linux': 'bash', 'cloudflare': 'javascript', 'tooling': 'bash'};

const page = (track, name) => `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${track.title} · IMON.world</title>
  <meta name="description" content="${track.summary}">
  <link rel="canonical" href="https://imon.com.bd/${name}">
  <link rel="icon" href="icon.svg">
  <link rel="stylesheet" href="style.css">
  <link rel="stylesheet" href="studio.css">
  <link rel="stylesheet" href="study-nav.css">
  <link rel="stylesheet" href="lab.css">
  <link rel="stylesheet" href="lab-layout.css">
  <link rel="stylesheet" href="ghostty.css">
  <link rel="stylesheet" href="course-access.css">
  <script type="module" src="track-lab.js"></script>
  <script type="module" src="mastery.js"></script>
  <script type="module" src="course-quiz.js"></script>
</head>
<body class="lab-page track-page" data-track="${track.id}">
<a class="lab-skip" href="#lab-work">Skip to the workbench</a>

<header class="lab-topbar">
  <a class="lab-brand" href="./">
    <span class="lab-brand-mark" aria-hidden="true">I</span>
    <span class="lab-brand-text" data-wordmark>IMON.WORLD</span>
  </a>
  <nav class="lab-topnav" aria-label="Learning">${practicePath[track.id] ? `<a href="practice/${practicePath[track.id]}.html">Interview practice</a>` : ''}
    <a href="./#learn">All labs</a>
    <a href="courses.html">Course catalog</a>
    <a href="syllabus.html#${track.id}">Syllabus</a>
    <a href="progress.html">My progress</a>
    <a data-track-exam data-track-exam-key="${track.exam}" href="exams/?track=${track.exam}">Practical exam</a>
  </nav>
  <button class="studio-control" type="button" data-lab-sound aria-pressed="false">Sound off</button>
  <p class="lab-xp nes-pixel-badge"><span aria-hidden="true">★</span> <span data-lab-xp>0 XP</span></p>
</header>

<dialog class="lesson-dialog" aria-labelledby="lesson-library">
  <form method="dialog"><button class="studio-control">Close</button></form>
  <nav class="lab-rail" aria-label="Exercises">
    <div class="lab-rail-head">
      <h2 class="lab-rail-title" id="lesson-library">Lessons</h2>
      <button type="button" class="lab-rail-filter" data-lab-preferred-only aria-pressed="false">Favourites only</button>
    </div>
    <p class="lab-rail-count" data-lab-preferred-count hidden></p>
    <ol class="lab-rail-list" data-lab-rail></ol>
  </nav>
</dialog>

<main class="lab-layout">
  <section class="lab-lesson" aria-labelledby="lab-title">
    <div class="lab-lesson-inner">
      <article class="lab-brief">
        <p class="lab-kicker" data-lab-brief-kicker>Chapter</p>
        <h1 class="lab-title" id="lab-title" data-lab-title>Loading…</h1>
        <p class="lab-lead" data-lab-brief></p>
        <p class="lab-source" data-track-source hidden></p>
        <p class="lab-credit" data-track-credit hidden></p>

        <!-- Where you are in the course ------------------------------ -->
        <div class="lab-objective" data-lab-objective>
          <p class="lab-objective-module" data-lab-objective-module></p>
          <p class="lab-objective-chapter" data-lab-objective-chapter></p>
          <p class="lab-objective-goal" data-lab-objective-goal></p>
          <p class="lab-objective-row">
            <span class="lab-objective-badge" data-lab-objective-badge hidden></span>
            <span class="lab-objective-xp" data-lab-objective-xp></span>
          </p>
        </div>

        <!-- The task list ------------------------------------------- -->
        <section class="lab-checklist" data-lab-checklist aria-labelledby="lab-checklist-title">
          <div class="lab-checklist-head">
            <h2 class="lab-checklist-title" id="lab-checklist-title">Task list</h2>
            <p class="lab-checklist-summary" data-lab-checklist-summary></p>
          </div>
          <div class="lab-checklist-bar" data-lab-checklist-bar><span></span></div>
          <ol class="lab-checklist-list" data-lab-checklist-list></ol>
        </section>

        ${switcher(track)}
        <div class="course-lock-host" data-lab-lock hidden></div>
        <details class="study-chapter">
          <summary>Study this chapter</summary>
          <div class="lab-learn" data-lab-learn></div>
        </details>
        <div class="lab-instructions">
          <h2 class="lab-instructions-title">Instructions</h2>
          <ol class="lab-steps" data-lab-steps-code>
            <li>Read the brief and study the chapter if you need to.</li>
            <li>Write your answer in the editor.</li>
            <li>Watch the task list tick off as each requirement is met.</li>
            <li>Press <strong>Check answer</strong> when you are ready.</li>
          </ol>
        </div>
        <div class="lab-help">
          <h2 class="lab-help-title">Help</h2>
          <p data-lab-help-code>If you get stuck, press <strong>Reset</strong> to bring the starting code back, then work through it one step at a time.</p>
          <p class="lab-help-note">Everything runs in your browser. Nothing you type is sent anywhere.</p>
        </div>
      </article>
    </div>
  </section>

  <section class="lab-work" id="lab-work" aria-label="Workbench">
    <div class="lab-work-top">
      <div class="lab-tabs" role="tablist" aria-label="File" data-lab-tabs>
        <button type="button" role="tab" class="lab-tab" data-lab-tab="js" aria-selected="true" tabindex="0">${track.editor || 'solution.js'}</button>
      </div>
      <div class="lab-actions">
        <button type="button" class="nes-button nes-button-blue lab-run" data-lab-run><span>Run</span></button>
        <button type="button" class="nes-button nes-button-lime lab-check" data-lab-check><span>Check answer</span></button>
        <button type="button" class="nes-button lab-reset" data-lab-reset><span>Reset</span></button>
        <button type="button" class="studio-control lab-open" data-lab-open>Lessons</button>
        <button type="button" class="studio-control lab-export" data-lab-export hidden>Export work</button>
      </div>
    </div>
    <div class="lab-editor-pane">
      <label class="lab-editor-label" for="lab-editor" data-lab-editor-label>${track.editor || 'Code'}</label>
      <textarea id="lab-editor" class="lab-editor" data-lab-editor spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" wrap="off"></textarea>
    </div>

    <div class="lab-reward" data-lab-reward hidden aria-live="polite">
      <div class="lab-reward-coins" data-lab-reward-coins aria-hidden="true"></div>
      <p class="lab-reward-text" data-lab-reward-text></p>
    </div>

    <div class="lab-feedback" data-lab-feedback hidden>
      <div class="lab-feedback-head">
        <h2 class="lab-feedback-title">What went wrong</h2>
        <span class="lab-feedback-where" data-lab-feedback-where></span>
      </div>
      <ul class="lab-feedback-list" data-lab-feedback-list></ul>
      <div class="lab-feedback-fix">
        <h3 class="lab-feedback-fix-title">How to fix it</h3>
        <pre class="lab-feedback-code" data-lab-feedback-code><code></code></pre>
      </div>
    </div>

    <!-- The console: the history of every attempt -------------------- -->
    <div class="lab-terminal lab-terminal-inline" data-lab-terminal data-lab-terminal-state="idle">
      <div class="lab-terminal-head">
        <h2 class="lab-terminal-title">Console</h2>
        <p class="lab-terminal-count"><span data-lab-console-count>0</span> attempts</p>
        <button type="button" class="lab-terminal-clear" data-lab-clear>Clear</button>
      </div>
      <div class="lab-terminal-body">
        <ol class="lab-console" data-lab-console role="log" aria-live="polite" aria-label="Console output"></ol>
        <div class="lab-terminal-empty" data-lab-terminal-empty>
          <p class="lab-terminal-empty-title">Nothing here yet</p>
          <p class="lab-terminal-empty-hint">Press <strong>Check answer</strong> and the console keeps every attempt you make.</p>
        </div>
      </div>
    </div>

    <div class="lab-output" data-lab-output role="status" aria-live="polite"></div>
  </section>
</main>

<dialog class="lesson-dialog quiz-dialog" id="course-quiz" data-course-quiz="${track.quiz}" aria-labelledby="quiz-heading">
  <div class="quiz-top"><h2 id="quiz-heading">Course quiz</h2><button class="studio-control" type="button" data-close-quiz>Close</button></div>
  <p data-score></p><fieldset><legend tabindex="-1"></legend><div data-choices></div></fieldset>
  <p role="status" aria-live="polite" class="quiz-feedback"></p>
  <button type="button" class="nes-button nes-button-lime" data-grade>Check answer</button>
</dialog>

<script>
  // The page is one template for every language track. The URL says which
  // track it is, and the script fills in the rest.
  (function () {
    var track = '${track.id}';
    document.documentElement.setAttribute('data-track', track);
    var exam = document.querySelector('[data-track-exam]');
    if (exam) exam.href = 'exams/?track=' + exam.dataset.trackExamKey;
  })();
</script>
</body>
</html>
`;

let written = 0;
for (const track of TRACKS) {
  if (OWN_PAGE.has(track.id)) continue;
  const name = pageName(track);
  fs.writeFileSync(new URL(name, docs), page(track, name));
  written++;
}
console.log('wrote ' + written + ' track pages');
