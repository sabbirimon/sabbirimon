/**
 * The curriculum studio.
 *
 * The admin panel could already edit the site notices and the learning
 * library, but not the courses themselves. This is the working
 * interface over the course content: the tracks, their chapters, the
 * exercises inside them, the question banks and the exam papers.
 *
 * Everything is saved through the manage_course function on the server,
 * which checks that the editor is allowed to make the change and keeps
 * a revision number so two editors cannot overwrite each other.
 */

const $ = selector => document.querySelector(selector);
const state = message => { $('#status').textContent = message; };

/**
 * The state of the studio.
 *
 * The tracks are the list the server holds. The rest of the content is
 * loaded one track at a time, when the editor picks a track.
 */
const studio = {
  tracks: [],
  track: '',
  chapters: [],
  exercises: [],
  questions: [],
  cases: [],
  revisions: { track: 0, chapter: 0, exercise: 0, question: 0, case: 0 },
  kind: 'chapters'
};

/**
 * Split a textarea into lines, dropping the empty ones.
 *
 * @param {string} value
 * @returns {string[]}
 */
function lines(value) {
  return value.split('\n').map(line => line.trim()).filter(Boolean);
}

/**
 * Join lines back into a textarea.
 *
 * @param {string[]|undefined|null} list
 * @returns {string}
 */
function joined(list) {
  return (list || []).join('\n');
}

/**
 * Read the material of a chapter back out of the editor.
 *
 * The editor writes one block per line as "Title | body | code", where
 * the code part is optional. A block with no separator is read as a
 * title with an empty body.
 *
 * @returns {{title: string, body: string, code?: string}[]}
 */
function readMaterial() {
  return lines($('#chapter-material').value).map(line => {
    const parts = line.split('|').map(part => part.trim());
    const block = { title: parts[0] || '', body: parts[1] || '' };
    if (parts[2]) block.code = parts[2];
    return block;
  }).filter(block => block.title);
}

/**
 * Read the tasks of an exam case back out of the editor.
 *
 * A number task is written as "number | skill | prompt | answer | why",
 * and a choose task as "choose | skill | prompt | option, option | 2 | why",
 * where the field before the last holds the one-based numbers of the
 * right options.
 *
 * @returns {object[]}
 */
function readTasks() {
  return lines($('#case-tasks').value).map(line => {
    const parts = line.split('|').map(part => part.trim());
    const kind = parts[0] === 'choose' ? 'choose' : 'number';
    const skill = parts[1] || '';
    const prompt = parts[2] || '';
    if (kind === 'choose') {
      const options = (parts[3] || '').split(',').map(option => option.trim()).filter(Boolean);
      const why = parts[parts.length - 1] || '';
      const correct = (parts[parts.length - 2] || '')
        .split(',')
        .map(Number)
        .map(index => index - 1)
        .filter(index => Number.isInteger(index) && index >= 0 && index < options.length);
      return { kind, skill, prompt, options, correct, why };
    }
    // A number task has its answer in the fourth field and the reason
    // in the last one.
    return { kind, skill, prompt, answer: parts[3] || '', why: parts[parts.length - 1] || '' };
  }).filter(task => task.prompt);
}

/**
 * Put a list of options into a textarea, one per line.
 *
 * @param {string[]|undefined|null} options
 */
function writeOptions(options) {
  $('#question-options').value = joined(options);
}

/**
 * Fill the picks on a page.
 *
 * @param {HTMLSelectElement} select
 * @param {Array<{id: string, label: string}>} items
 * @param {string} blank
 */
function fillPick(select, items, blank) {
  select.replaceChildren(new Option(blank, ''), ...items.map(item => new Option(item.label, item.id)));
}

/**
 * Show which kind of content the tabs are showing.
 */
function showKind() {
  for(const kind of ['chapters', 'exercises', 'questions', 'cases']) {
    $('#panel-' + kind).hidden = kind !== studio.kind;
  }
  for(const button of $('#tabs').querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.kind === studio.kind));
  }
}

/**
 * Load the list of tracks and the counts.
 */
async function loadOverview() {
  const data = await call('overview');
  studio.tracks = data.tracks || [];
  const counts = {
    tracks: studio.tracks.length,
    chapters: data.chapters,
    exercises: data.exercises,
    questions: data.questions,
    cases: data.cases
  };
  const summary = $('#summary');
  summary.replaceChildren();
  for(const [key, value] of Object.entries(counts)) {
    const box = document.createElement('a');
    box.textContent = value + ' ' + key;
    box.href = '#' + key;
    summary.append(box);
  }
  fillPick($('#tracks'), studio.tracks.map(track => ({
    id: track.id,
    label: track.title + (track.published ? ' · published' : ' · draft')
  })), 'Choose a track');
  if (studio.track) $('#tracks').value = studio.track;
}

/**
 * Load the content of the selected track.
 */
async function loadTrack() {
  studio.track = $('#tracks').value;
  if (!studio.track) {
    studio.chapters = [];
    studio.exercises = [];
    studio.questions = [];
    studio.cases = [];
  } else {
    const data = await call('list', { track: studio.track });
    studio.chapters = data.chapters || [];
    studio.exercises = data.exercises || [];
    studio.questions = data.questions || [];
    studio.cases = data.cases || [];
  }
  fillPick($('#chapter-pick'), studio.chapters.map(chapter => ({
    id: chapter.id,
    label: chapter.title
  })), 'Create new');
  fillPick($('#exercise-pick'), studio.exercises.map(exercise => ({
    id: exercise.id,
    label: exercise.title
  })), 'Create new');
  fillPick($('#question-pick'), studio.questions.map((question, index) => ({
    id: String(question.id),
    label: (index + 1) + '. ' + question.prompt.slice(0, 70)
  })), 'Create new');
  fillPick($('#case-pick'), studio.cases.map((examCase, index) => ({
    id: String(examCase.id),
    label: (index + 1) + '. ' + examCase.title
  })), 'Create new');
  $('#chapter-names').replaceChildren(...studio.chapters.map(chapter => {
    const option = document.createElement('option');
    option.value = chapter.title;
    return option;
  }));
  const track = studio.tracks.find(row => row.id === studio.track);
  if (track) openTrack(track);
  resetChapter();
  resetExercise();
  resetQuestion();
  resetCase();
}

/**
 * Fill the track form with a track.
 *
 * @param {object} track
 */
function openTrack(track) {
  studio.revisions.track = track.revision || 0;
  $('#track-id').value = track.id;
  $('#track-id').readOnly = true;
  $('#track-title').value = track.title || '';
  $('#track-subject').value = track.subject || '';
  $('#track-summary').value = track.summary || '';
  $('#track-lab').value = track.lab || '';
  $('#track-chapters').value = track.chapters || '';
  $('#track-quiz').value = track.quiz || '';
  $('#track-exam').value = track.exam || '';
  $('#track-editor').value = track.editor || '';
  $('#track-accent').value = track.accent || 'mint';
  $('#track-published').checked = !!track.published;
}

/**
 * Empty the track form for a new track.
 */
function resetTrack() {
  studio.revisions.track = 0;
  $('#track-id').value = '';
  $('#track-id').readOnly = false;
  $('#track-title').value = '';
  $('#track-subject').value = '';
  $('#track-summary').value = '';
  $('#track-lab').value = '';
  $('#track-chapters').value = '';
  $('#track-quiz').value = '';
  $('#track-exam').value = '';
  $('#track-editor').value = '';
  $('#track-accent').value = 'mint';
  $('#track-published').checked = false;
}

/**
 * Fill the chapter form with a chapter.
 *
 * @param {object} chapter
 */
function openChapter(chapter) {
  studio.revisions.chapter = chapter.revision || 0;
  $('#chapter-id').value = chapter.id;
  $('#chapter-title').value = chapter.title || '';
  $('#chapter-goal').value = chapter.goal || '';
  $('#chapter-outcome').value = chapter.outcome || '';
  $('#chapter-material').value = joined((chapter.material || []).map(block =>
    [block.title, block.body, block.code].filter(part => part !== undefined && part !== '').join(' | ')));
  $('#chapter-exam').value = chapter.exam || '';
  $('#chapter-published').checked = !!chapter.published;
}

/**
 * Empty the chapter form for a new chapter.
 */
function resetChapter() {
  studio.revisions.chapter = 0;
  $('#chapter-id').value = '';
  $('#chapter-title').value = '';
  $('#chapter-goal').value = '';
  $('#chapter-outcome').value = '';
  $('#chapter-material').value = '';
  $('#chapter-exam').value = '';
  $('#chapter-published').checked = false;
}

/**
 * Fill the exercise form with an exercise.
 *
 * @param {object} exercise
 */
function openExercise(exercise) {
  studio.revisions.exercise = exercise.revision || 0;
  $('#exercise-id').value = exercise.id;
  $('#exercise-title').value = exercise.title || '';
  $('#exercise-chapter').value = exercise.chapter || '';
  $('#exercise-brief').value = exercise.brief || '';
  $('#exercise-language').value = exercise.language || '';
  $('#exercise-xp').value = exercise.xp ?? 20;
  $('#exercise-contain').value = joined(exercise.must_contain);
  $('#exercise-match').value = joined(exercise.must_match);
  $('#exercise-origin').value = exercise.origin || '';
  $('#exercise-published').checked = !!exercise.published;
}

/**
 * Empty the exercise form for a new exercise.
 */
function resetExercise() {
  studio.revisions.exercise = 0;
  $('#exercise-id').value = '';
  $('#exercise-title').value = '';
  $('#exercise-chapter').value = '';
  $('#exercise-brief').value = '';
  $('#exercise-language').value = '';
  $('#exercise-xp').value = 20;
  $('#exercise-contain').value = '';
  $('#exercise-match').value = '';
  $('#exercise-origin').value = '';
  $('#exercise-published').checked = false;
}

/**
 * Fill the question form with a question.
 *
 * @param {object} question
 */
function openQuestion(question) {
  studio.revisions.question = question.revision || 0;
  $('#question-prompt').value = question.prompt || '';
  writeOptions(question.options);
  $('#question-answer').value = (question.answer ?? 0) + 1;
  $('#question-explanation').value = question.explanation || '';
  $('#question-published').checked = !!question.published;
}

/**
 * Empty the question form for a new question.
 */
function resetQuestion() {
  studio.revisions.question = 0;
  $('#question-prompt').value = '';
  writeOptions([]);
  $('#question-answer').value = 1;
  $('#question-explanation').value = '';
  $('#question-published').checked = false;
}

/**
 * Fill the case form with a case.
 *
 * @param {object} examCase
 */
function openCase(examCase) {
  studio.revisions.case = examCase.revision || 0;
  $('#case-title').value = examCase.title || '';
  $('#case-brief').value = examCase.brief || '';
  $('#case-tasks').value = joined((examCase.tasks || []).map(task => {
    // A task with options is a choose task, and it carries the
    // one-based numbers of the right options in the field before the
    // reason. A task without options has its answer in the fourth
    // field.
    const isChoose = Array.isArray(task.options) && task.options.length > 0;
    if (isChoose) {
      const correct = (task.correct || []).map(index => index + 1).join(', ');
      return ['choose', task.skill, task.prompt, task.options.join(', '), correct, task.why].join(' | ');
    }
    return ['number', task.skill, task.prompt, task.answer ?? '', task.why].join(' | ');
  }));
  $('#case-published').checked = !!examCase.published;
}

/**
 * Empty the case form for a new case.
 */
function resetCase() {
  studio.revisions.case = 0;
  $('#case-title').value = '';
  $('#case-brief').value = '';
  $('#case-tasks').value = '';
  $('#case-published').checked = false;
}

/**
 * The item the delete button will remove.
 *
 * It follows whichever tab is showing, because that is the item the
 * editor is looking at.
 *
 * @returns {{kind: string, id: string, label: string}|null}
 */
function selectedItem() {
  if (studio.kind === 'chapters') {
    const id = $('#chapter-pick').value;
    const chapter = studio.chapters.find(row => row.id === id);
    return chapter ? { kind: 'chapter', id: chapter.id, label: chapter.title } : null;
  }
  if (studio.kind === 'exercises') {
    const id = $('#exercise-pick').value;
    const exercise = studio.exercises.find(row => row.id === id);
    return exercise ? { kind: 'exercise', id: exercise.id, label: exercise.title } : null;
  }
  if (studio.kind === 'questions') {
    const id = $('#question-pick').value;
    const question = studio.questions.find(row => String(row.id) === id);
    return question ? { kind: 'question', id: question.id, label: question.prompt } : null;
  }
  const id = $('#case-pick').value;
  const examCase = studio.cases.find(row => String(row.id) === id);
  return examCase ? { kind: 'case', id: examCase.id, label: examCase.title } : null;
}

/**
 * Keep the delete button in step with what is selected.
 */
function refreshDelete() {
  const item = selectedItem();
  $('#delete-run').disabled = !item || $('#delete-confirm').value !== item.id;
}

/**
 * Save the track form.
 */
async function saveTrack() {
  const id = $('#track-id').value.trim();
  const result = await call('save-track', {
    id,
    revision: studio.revisions.track,
    item: {
      title: $('#track-title').value.trim(),
      subject: $('#track-subject').value.trim(),
      summary: $('#track-summary').value.trim(),
      lab: $('#track-lab').value.trim(),
      chapters: $('#track-chapters').value.trim(),
      quiz: $('#track-quiz').value.trim(),
      exam: $('#track-exam').value.trim(),
      editor: $('#track-editor').value.trim(),
      accent: $('#track-accent').value.trim(),
      published: $('#track-published').checked
    }
  });
  studio.revisions.track = result.revision;
  await loadOverview();
  $('#tracks').value = id;
  state('Track saved as revision ' + result.revision + '.');
}

/**
 * Save the chapter form.
 */
async function saveChapter() {
  const id = $('#chapter-id').value.trim();
  const result = await call('save-chapter', {
    id,
    track: studio.track,
    revision: studio.revisions.chapter,
    item: {
      title: $('#chapter-title').value.trim(),
      goal: $('#chapter-goal').value.trim(),
      outcome: $('#chapter-outcome').value.trim(),
      material: readMaterial(),
      exam: $('#chapter-exam').value.trim(),
      published: $('#chapter-published').checked
    }
  });
  studio.revisions.chapter = result.revision;
  await loadTrack();
  $('#chapter-pick').value = id;
  state('Chapter saved as revision ' + result.revision + '.');
}

/**
 * Save the exercise form.
 */
async function saveExercise() {
  const id = $('#exercise-id').value.trim();
  const result = await call('save-exercise', {
    id,
    track: studio.track,
    revision: studio.revisions.exercise,
    item: {
      title: $('#exercise-title').value.trim(),
      chapter: $('#exercise-chapter').value.trim(),
      brief: $('#exercise-brief').value.trim(),
      language: $('#exercise-language').value.trim(),
      xp: Number($('#exercise-xp').value) || 0,
      mustContain: lines($('#exercise-contain').value),
      mustMatch: lines($('#exercise-match').value),
      origin: $('#exercise-origin').value.trim(),
      published: $('#exercise-published').checked
    }
  });
  studio.revisions.exercise = result.revision;
  await loadTrack();
  $('#exercise-pick').value = id;
  state('Exercise saved as revision ' + result.revision + '.');
}

/**
 * Save the question form.
 */
async function saveQuestion() {
  const id = $('#question-pick').value;
  const result = await call('save-question', {
    id: id || '',
    track: studio.track,
    revision: studio.revisions.question,
    item: {
      prompt: $('#question-prompt').value.trim(),
      options: lines($('#question-options').value),
      answer: Number($('#question-answer').value) - 1,
      explanation: $('#question-explanation').value.trim(),
      published: $('#question-published').checked
    }
  });
  studio.revisions.question = result.revision;
  await loadTrack();
  state('Question saved as revision ' + result.revision + '.');
}

/**
 * Save the case form.
 */
async function saveCase() {
  const id = $('#case-pick').value;
  const result = await call('save-case', {
    id: id || '',
    track: studio.track,
    revision: studio.revisions.case,
    item: {
      title: $('#case-title').value.trim(),
      brief: $('#case-brief').value.trim(),
      tasks: readTasks(),
      published: $('#case-published').checked
    }
  });
  studio.revisions.case = result.revision;
  await loadTrack();
  state('Case saved as revision ' + result.revision + '.');
}

/**
 * Show the recent changes to the curriculum.
 */
async function loadLog() {
  const rows = await call('log');
  const list = document.createElement('ul');
  for(const row of rows) {
    const item = document.createElement('li');
    item.textContent = row.at.slice(0, 19).replace('T', ' ') + ' · ' + row.action + ' · ' + row.target;
    list.append(item);
  }
  if (!rows.length) {
    const item = document.createElement('li');
    item.textContent = 'Nothing has changed yet.';
    list.append(item);
  }
  $('#log').replaceChildren(list);
}

/**
 * Download a piece of the curriculum as a file.
 *
 * @param {string} name
 * @param {object} data
 */
function download(name, data) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'imon-' + name + '.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

/**
 * Wire the studio up.
 *
 * @param {Function} request the call the admin panel makes
 */
export async function setupCourses(request) {
  // The studio calls one function for everything. It reads the body
  // itself, so it takes the raw response rather than the panel's
  // parsed helper.
  const call = async (op, args) => {
    const response = await request('rpc/manage_course', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ op, args })
    });
    if (!response.ok) {
      const detail = await response.json().catch(() => ({}));
      const message = detail.message || detail.hint || detail.error_description || '';
      // The curriculum tables live in a script that has to be run in the
      // Supabase SQL editor. When it has not been run there is no
      // function to call, and the error says so in a way that does not
      // make sense on its own. The message names the script to run.
      if (/manage_course|does not exist|schema cache|PGRST202/i.test(message)) {
        throw Error('The curriculum tables are not set up yet. Run scripts/course-content.sql in the Supabase SQL editor, then reload this page.');
      }
      throw Error(message || 'The request failed. Try again.');
    }
    return response.json();
  };

  await loadOverview().catch(error => {
    state(error.message);
    $('#summary').replaceChildren();
  });
  showKind();

  for(const button of $('#tabs').querySelectorAll('button')) {
    button.addEventListener('click', () => {
      studio.kind = button.dataset.kind;
      showKind();
      refreshDelete();
    });
  }

  $('#tracks').addEventListener('change', () => loadTrack().catch(error => state(error.message)));

  $('#track-form').addEventListener('submit', event => {
    event.preventDefault();
    saveTrack().catch(error => state(error.message));
  });
  $('#track-new').addEventListener('click', () => {
    resetTrack();
    state('Enter the details of the new track, then save it.');
  });

  $('#chapter-pick').addEventListener('change', () => {
    const chapter = studio.chapters.find(row => row.id === $('#chapter-pick').value);
    if (chapter) openChapter(chapter);
    else resetChapter();
    refreshDelete();
  });
  $('#chapter-form').addEventListener('submit', event => {
    event.preventDefault();
    saveChapter().catch(error => state(error.message));
  });
  $('#chapter-new').addEventListener('click', () => {
    resetChapter();
    state('Enter the details of the new chapter, then save it.');
  });

  $('#exercise-pick').addEventListener('change', () => {
    const exercise = studio.exercises.find(row => row.id === $('#exercise-pick').value);
    if (exercise) openExercise(exercise);
    else resetExercise();
    refreshDelete();
  });
  $('#exercise-form').addEventListener('submit', event => {
    event.preventDefault();
    saveExercise().catch(error => state(error.message));
  });
  $('#exercise-new').addEventListener('click', () => {
    resetExercise();
    state('Enter the details of the new exercise, then save it.');
  });

  $('#question-pick').addEventListener('change', () => {
    const question = studio.questions.find(row => String(row.id) === $('#question-pick').value);
    if (question) openQuestion(question);
    else resetQuestion();
    refreshDelete();
  });
  $('#question-form').addEventListener('submit', event => {
    event.preventDefault();
    saveQuestion().catch(error => state(error.message));
  });
  $('#question-new').addEventListener('click', () => {
    resetQuestion();
    state('Enter the question, then save it.');
  });

  $('#case-pick').addEventListener('change', () => {
    const examCase = studio.cases.find(row => String(row.id) === $('#case-pick').value);
    if (examCase) openCase(examCase);
    else resetCase();
    refreshDelete();
  });
  $('#case-form').addEventListener('submit', event => {
    event.preventDefault();
    saveCase().catch(error => state(error.message));
  });
  $('#case-new').addEventListener('click', () => {
    resetCase();
    state('Enter the case, then save it.');
  });

  $('#delete-confirm').addEventListener('input', refreshDelete);
  $('#delete-run').addEventListener('click', async () => {
    const item = selectedItem();
    if (!item) return;
    try {
      const revision = item.kind === 'chapter' ? studio.revisions.chapter
        : item.kind === 'exercise' ? studio.revisions.exercise
        : item.kind === 'question' ? studio.revisions.question
        : studio.revisions.case;
      await call('delete', {
        kind: item.kind,
        id: item.id,
        revision,
        confirm: $('#delete-confirm').value
      });
      $('#delete-confirm').value = '';
      await loadOverview();
      await loadTrack();
      state('Deleted ' + item.label + '.');
    } catch(error) {
      state(error.message);
    }
  });

  $('#import-run').addEventListener('click', async () => {
    try {
      const doc = JSON.parse($('#import-text').value);
      const result = await call('import', { track: studio.track, item: doc });
      await loadOverview();
      await loadTrack();
      state('Imported ' + result.imported + ' exercises into ' + studio.track + '.');
    } catch(error) {
      state(error.message);
    }
  });

  $('#export-run').addEventListener('click', async () => {
    try {
      const data = await call('export', { track: studio.track });
      download('track-' + studio.track, data);
      state('Track exported.');
    } catch(error) {
      state(error.message);
    }
  });

  await loadLog();
  state('Curriculum studio ready.');
}
