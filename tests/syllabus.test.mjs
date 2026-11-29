/**
 * Every course on the site must have a syllabus, and the syllabus must
 * be true of the course it describes.
 *
 * A reader who opens the syllabus page is being told what a course
 * covers, what it takes, and what they will be able to do at the end.
 * If that text drifts away from the workbench they are about to open,
 * the page is worse than no page at all. So the checks here are about
 * agreement, not about rendering:
 *
 *   1. every track in the registry has a syllabus;
 *   2. every course has at least one module, and every module has at
 *      least one chapter;
 *   3. the chapters are the ones the workbench actually offers, and
 *      every one of them is classified into a module;
 *   4. the hours on the syllabus add up to the course total;
 *   5. the generator is in step with the files on disk.
 *
 * Run: node --test tests/syllabus.test.mjs
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const root = new URL('../', import.meta.url);
const read = name => fs.readFileSync(new URL(name, root), 'utf8');

const { TRACKS } = await import('../docs/lab-tracks.js');
const { chapterPlacement, courseModules, moduleOrder } = await import('../docs/learning-modules.js');
const { syllabusFor, currentChapter, moduleProgress, renderSyllabusPanel } = await import('../docs/syllabus-ui.js');
const { SYLLABUS_NOTES } = await import('../docs/syllabus-data.js');

const syllabus = JSON.parse(read('docs/data/syllabus.json'));
const index = JSON.parse(read('docs/data/course-index.json'));
const page = read('docs/syllabus.html');

/** The exercises of the site, as the catalog publishes them. */
const exercises = index.courses.flatMap(course =>
  course.exercises.map(exercise => ({ ...exercise, course: course.id }))
);

// -----------------------------------------------------------------------
// The courses.
// -----------------------------------------------------------------------

test('every track in the registry has a syllabus', () => {
  const listed = new Set(syllabus.courses.map(course => course.id));
  for (const track of TRACKS) {
    assert.ok(listed.has(track.id), track.id + ' has no syllabus');
  }
});

test('the syllabus has no course that is not a track', () => {
  const known = new Set(TRACKS.map(track => track.id));
  for (const course of syllabus.courses) {
    assert.ok(known.has(course.id), course.id + ' is not a track on the registry');
  }
});

test('every course has a level, an outcome and an assessment', () => {
  for (const course of syllabus.courses) {
    assert.ok(course.level, course.id + ' needs a level');
    assert.ok(course.outcome, course.id + ' needs an outcome');
    assert.ok(course.assessment, course.id + ' needs an assessment');
    assert.ok(course.prerequisites.length, course.id + ' needs a prerequisite note');
  }
});

test('every course has at least one module and every module a chapter', () => {
  for (const course of syllabus.courses) {
    assert.ok(course.modules.length, course.id + ' has no modules');
    for (const module of course.modules) {
      assert.ok(module.name, course.id + ' has a module with no name');
      assert.ok(module.chapters.length, course.id + '/' + module.name + ' has no chapters');
    }
  }
});

test('every chapter names a goal and an outcome', () => {
  for (const course of syllabus.courses) {
    for (const module of course.modules) {
      for (const chapter of module.chapters) {
        assert.ok(chapter.name, course.id + ' has a chapter with no name');
        assert.ok(chapter.goal, course.id + '/' + chapter.name + ' has no goal');
        assert.ok(chapter.outcome, course.id + '/' + chapter.name + ' has no outcome');
      }
    }
  }
});

// -----------------------------------------------------------------------
// The syllabus and the workbench must agree.
// -----------------------------------------------------------------------

test('every module name is one the curriculum knows', () => {
  for (const course of syllabus.courses) {
    const chapters = course.modules.flatMap(module => module.chapters.map(chapter => chapter.name));
    const known = new Set(courseModules(course.id, chapters));
    for (const module of course.modules) {
      assert.ok(
        known.has(module.name) || module.name === 'Additional studies',
        course.id + '/' + module.name + ' is not a module of that course'
      );
    }
  }
});

test('every chapter of a course is classified into one of its modules', () => {
  for (const course of syllabus.courses) {
    const placed = new Set();
    for (const module of course.modules) {
      for (const chapter of module.chapters) placed.add(chapter.name);
    }
    for (const exercise of exercises.filter(entry => entry.course === course.id)) {
      const placement = chapterPlacement(course.id, exercise.chapter);
      assert.notEqual(placement.level, 'Unclassified', course.id + '/' + exercise.chapter + ' is unclassified');
      assert.ok(placed.has(exercise.chapter), course.id + '/' + exercise.chapter + ' is missing from the syllabus');
    }
  }
});

test('no chapter appears in two modules of the same course', () => {
  for (const course of syllabus.courses) {
    const seen = new Set();
    for (const module of course.modules) {
      for (const chapter of module.chapters) {
        assert.ok(!seen.has(chapter.name), course.id + '/' + chapter.name + ' is listed twice');
        seen.add(chapter.name);
      }
    }
  }
});

test('the module order matches the order the curriculum teaches', () => {
  for (const course of syllabus.courses) {
    const taught = moduleOrder(course.id);
    const listed = course.modules.map(module => module.name).filter(name => taught.includes(name));
    assert.deepEqual(listed, taught.filter(name => listed.includes(name)), course.id + ' teaches its modules out of order');
  }
});

test('the module a chapter sits in is the module the curriculum gives it', () => {
  const levels = ['Foundation', 'Intermediate', 'Advanced'];
  for (const course of syllabus.courses) {
    for (const module of course.modules) {
      // A module holds chapters from one band, or from two. Either
      // way it is named for the level a reader has reached by the
      // time they finish it.
      const reached = module.chapters.map(chapter => chapterPlacement(course.id, chapter.name).level);
      assert.equal(module.level, [...reached].sort((a, b) => levels.indexOf(b) - levels.indexOf(a))[0],
        course.id + '/' + module.name + ' has the wrong level');
      for (const chapter of module.chapters) {
        const placement = chapterPlacement(course.id, chapter.name);
        assert.equal(placement.module, module.name, course.id + '/' + chapter.name + ' sits in the wrong module');
      }
    }
  }
});

// -----------------------------------------------------------------------
// The hours.
// -----------------------------------------------------------------------

test('the module hours add up to the course total', () => {
  for (const course of syllabus.courses) {
    const sum = course.modules.reduce((total, module) => total + module.hours, 0);
    assert.ok(Math.abs(sum - course.hours) < 0.05, course.id + ' has ' + sum + ' hours of modules but says ' + course.hours);
  }
});

test('every module has hours', () => {
  for (const course of syllabus.courses) {
    for (const module of course.modules) {
      assert.ok(module.hours > 0, course.id + '/' + module.name + ' has no hours');
    }
  }
});

// -----------------------------------------------------------------------
// The counts.
// -----------------------------------------------------------------------

test('the chapter count is the number of chapters listed', () => {
  for (const course of syllabus.courses) {
    const count = course.modules.reduce((total, module) => total + module.chapters.length, 0);
    assert.equal(course.chapterCount, count, course.id + ' miscounts its chapters');
  }
});

test('the exercise count matches the catalog', () => {
  for (const course of syllabus.courses) {
    const count = exercises.filter(exercise => exercise.course === course.id).length;
    assert.equal(course.exerciseCount, count, course.id + ' miscounts its exercises');
  }
});

test('the totals at the top of the file are the sum of the courses', () => {
  assert.equal(syllabus.totals.courses, syllabus.courses.length);
  assert.equal(
    syllabus.totals.modules,
    syllabus.courses.reduce((total, course) => total + course.modules.length, 0)
  );
  assert.equal(
    syllabus.totals.chapters,
    syllabus.courses.reduce((total, course) => total + course.chapterCount, 0)
  );
  assert.equal(
    syllabus.totals.hours,
    syllabus.courses.reduce((total, course) => total + course.hours, 0)
  );
});

test('the exercise count of a chapter matches the catalog', () => {
  for (const course of syllabus.courses) {
    const byChapter = new Map();
    for (const exercise of exercises.filter(entry => entry.course === course.id)) {
      byChapter.set(exercise.chapter, (byChapter.get(exercise.chapter) || 0) + 1);
    }
    for (const module of course.modules) {
      for (const chapter of module.chapters) {
        const count = byChapter.get(chapter.name) || 0;
        assert.equal(chapter.exercises, count, course.id + '/' + chapter.name + ' miscounts its exercises');
      }
    }
  }
});

// -----------------------------------------------------------------------
// The notes the generator needs.
// -----------------------------------------------------------------------

test('every track has notes and the module names in them are real', () => {
  for (const track of TRACKS) {
    const notes = SYLLABUS_NOTES[track.id];
    assert.ok(notes, track.id + ' has no syllabus notes');
    assert.ok(notes.level, track.id + ' needs a level');
    assert.ok(notes.outcome, track.id + ' needs an outcome');
    assert.ok(notes.assessment, track.id + ' needs an assessment');
    assert.ok(notes.materials.length, track.id + ' needs a reading list');
    for (const name of Object.keys(notes.hours || {})) {
      assert.ok(
        moduleOrder(track.id).includes(name),
        track.id + ' gives hours to the unknown module ' + name
      );
    }
  }
});

test('the notes cover every module of their course', () => {
  for (const track of TRACKS) {
    const notes = SYLLABUS_NOTES[track.id];
    const hours = notes.hours || {};
    const covered = new Set(Object.keys(hours));
    for (const name of moduleOrder(track.id)) {
      assert.ok(covered.has(name), track.id + ' gives no hours to the module ' + name);
    }
  }
});

// -----------------------------------------------------------------------
// The generated page.
// -----------------------------------------------------------------------

test('the page carries a canonical address and a description', () => {
  assert.match(page, /<link rel="canonical" href="https:\/\/imon\.com\.bd\/syllabus\.html">/);
  assert.match(page, /<meta name="description" content="[^"]{60,}"/);
});

test('the page links to every course', () => {
  for (const course of syllabus.courses) {
    assert.ok(page.includes('id="' + course.id + '"'), course.id + ' is missing from the page');
  }
});

test('the page names every module of every course', () => {
  // The page escapes what it prints, so a module with an ampersand in
  // its name appears with the entity rather than the character.
  const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  for (const course of syllabus.courses) {
    for (const module of course.modules) {
      assert.ok(page.includes(escape(module.name)), course.id + '/' + module.name + ' is missing from the page');
    }
  }
});

test('the page is in step with the generated data', () => {
  for (const course of syllabus.courses) {
    assert.ok(page.includes(course.hours + ' hours'), course.id + ' hours are missing from the page');
  }
});

// -----------------------------------------------------------------------
// The panel in the workbench.
// -----------------------------------------------------------------------

test('the panel finds the course of a track', () => {
  for (const track of TRACKS) {
    const course = syllabusFor(syllabus, track.id);
    assert.ok(course, track.id + ' has no course in the syllabus');
  }
  assert.equal(syllabusFor(syllabus, 'nope'), null);
  assert.equal(syllabusFor(null, 'sql'), null);
});

test('the panel finds the chapter on screen', () => {
  const course = syllabusFor(syllabus, 'sql');
  const found = currentChapter(course, 'Joins');
  assert.ok(found);
  assert.equal(found.chapter.name, 'Joins');
  assert.equal(currentChapter(course, 'not a chapter'), null);
  assert.equal(currentChapter(null, 'Joins'), null);
});

test('the progress counts the chapters that are done', () => {
  const course = syllabusFor(syllabus, 'sql');
  const modules = moduleProgress(course, new Set());
  assert.equal(modules.length, course.modules.length);
  assert.ok(modules.every(module => module.done === 0));
  assert.ok(modules.every(module => module.complete === false));

  // A chapter is finished when every one of its exercises is solved.
  // Solving one exercise of a many-exercise chapter is not enough.
  const first = course.modules[0].chapters[0];
  assert.ok(first.exerciseIds.length > 1, 'the first chapter should have several exercises');

  const partial = moduleProgress(course, new Set([first.exerciseIds[0]]));
  assert.equal(partial[0].done, 0);
  assert.equal(partial[0].chapters[0].done, false);

  const after = moduleProgress(course, new Set(first.exerciseIds));
  assert.equal(after[0].done, 1);
  assert.equal(after[0].chapters[0].done, true);
});

test('a module with a single chapter is finished when that chapter is', () => {
  const course = syllabusFor(syllabus, 'sql');
  const single = course.modules.find(module => module.chapters.length === 1);
  assert.ok(single, 'expected a module with one chapter');
  const after = moduleProgress(course, new Set(single.chapters[0].exerciseIds));
  const found = after.find(module => module.name === single.name);
  assert.equal(found.complete, true);
});

test('the chapter carries the ids of the exercises in it', () => {
  const count = new Map();
  for (const exercise of exercises) {
    count.set(exercise.chapter, (count.get(exercise.chapter) || 0) + 1);
  }
  for (const course of syllabus.courses) {
    for (const module of course.modules) {
      for (const chapter of module.chapters) {
        assert.equal(chapter.exerciseIds.length, chapter.exercises, course.id + '/' + chapter.name + ' miscounts its exercise ids');
        for (const id of chapter.exerciseIds) {
          assert.ok(typeof id === 'string' && id, course.id + '/' + chapter.name + ' has a bad exercise id');
        }
      }
    }
  }
});

test('the panel draws the course it is given', () => {
  const course = syllabusFor(syllabus, 'sql');
  const root = { innerHTML: '', hidden: true };
  const drawn = renderSyllabusPanel({ root, course, solved: new Set(), chapter: 'Joins' });
  assert.equal(drawn, true);
  assert.equal(root.hidden, false);
  assert.match(root.innerHTML, /You are in/);
  assert.match(root.innerHTML, /Joins/);
  assert.match(root.innerHTML, /syllabus\.html#sql/);
});

test('the panel draws nothing without a course', () => {
  const root = { innerHTML: '', hidden: true };
  assert.equal(renderSyllabusPanel({ root, course: null, solved: new Set(), chapter: 'Joins' }), false);
  assert.equal(renderSyllabusPanel({ root: null, course: {}, solved: new Set(), chapter: 'Joins' }), false);
});

test('the panel escapes the text it draws', () => {
  const course = syllabusFor(syllabus, 'sql');
  const hostile = JSON.parse(JSON.stringify(course));
  hostile.modules[0].chapters[0].name = '<script>alert(1)</script>';
  const root = { innerHTML: '', hidden: true };
  renderSyllabusPanel({ root, course: hostile, solved: new Set(), chapter: 'Joins' });
  assert.ok(!root.innerHTML.includes('<script>'));
  assert.match(root.innerHTML, /&lt;script&gt;/);
});
