import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { toExercise, toExercises, loadTrackCurriculum, TRACK_CURRICULUM } from '../docs/lab-curriculum.js';
import { makeLanguageChecker, hasWord, stripComments, matchesPattern } from '../docs/lab-checker.js';
import { TRACKS, trackById, TRACK_IDS } from '../docs/lab-tracks.js';

const docs = new URL('../docs/', import.meta.url).pathname;
const read = name => JSON.parse(readFileSync(join(docs, 'data', name), 'utf8'));

/* -- the registry -------------------------------------------------- */

test('every track has an id, a title, a subject and a lab page', () => {
  for (const track of TRACKS) {
    assert.ok(track.id, 'a track has no id');
    assert.ok(track.title, track.id + ' has no title');
    assert.ok(track.subject, track.id + ' has no subject');
    assert.ok(track.lab, track.id + ' has no lab page');
    assert.ok(track.quiz, track.id + ' has no quiz bank');
    assert.ok(track.exam, track.id + ' has no exam paper');
  }
});

test('the track ids are unique', () => {
  assert.equal(new Set(TRACK_IDS).size, TRACK_IDS.length);
});

test('a track can be found by its id', () => {
  assert.equal(trackById('networking')?.title, 'Networking Lab');
  assert.equal(trackById('nonsense'), null);
  assert.equal(trackById(''), null);
  assert.equal(trackById(null), null);
});

test('the original four tracks are still there', () => {
  for (const id of ['code', 'ai', 'circuits', 'systems']) {
    assert.ok(trackById(id), id + ' went missing');
  }
});

/* -- the checker --------------------------------------------------- */

test('a word matches only as a whole word', () => {
  assert.equal(hasWord('for x in y:', 'for', 'python'), true);
  assert.equal(hasWord('beforehand', 'for', 'python'), false);
  assert.equal(hasWord('platform', 'form', 'python'), false);
});

test('a qualified name is found on its last part', () => {
  assert.equal(hasWord('import os\nos.environ["X"]', 'environ', 'python'), true);
});

test('comments do not count as the answer', () => {
  const source = '# you should use a def here\nprint("hi")\n';
  assert.equal(hasWord(source, 'def', 'python'), false);
});

test('a block comment does not count as the answer', () => {
  const source = '/* the answer is a function */\nconst x = 1;\n';
  assert.equal(hasWord(source, 'function', 'typescript'), false);
});

test('a sql line comment does not count as the answer', () => {
  const source = '-- use SELECT here\nSELECT name FROM users;\n';
  assert.equal(hasWord(stripComments(source, 'sql'), 'select', 'sql'), true);
  assert.equal(stripComments(source, 'sql').includes('SELECT here'), false);
});

test('a comment marker inside a quoted string is part of the string', () => {
  const source = 'echo "# Claude Lab 02 Project" > README.md\n';
  const stripped = stripComments(source, 'bash');
  assert.equal(stripped.includes('#'), true, 'the marker inside the string was cut away');
  assert.equal(matchesPattern(stripped, 'echo\\s+"#\\s+Claude\\s+Lab\\s+02\\s+Project"\\s+>\\s+README\\.md'), true);
});

test('a comment marker inside a heredoc body is part of the file', () => {
  const source = [
    "cat > css/style.css <<'CSS'",
    'body {',
    '  background: #f4f5f7;',
    '}',
    'CSS',
    '',
  ].join('\n');
  const stripped = stripComments(source, 'bash');
  assert.equal(stripped.includes('#f4f5f7'), true, 'the marker inside the heredoc was cut away');
  assert.equal(matchesPattern(stripped, 'body\\s+\\{\\s+background:\\s+#f4f5f7;\\s+\\}'), true);
});

test('a comment outside a string is still removed', () => {
  const source = 'ls -la # list the files\ncat file\n';
  const stripped = stripComments(source, 'bash');
  assert.equal(stripped.includes('list the files'), false);
  assert.equal(stripped.includes('cat file'), true);
});

test('a pattern matches the shape it asks for', () => {
  assert.equal(matchesPattern('def add(a, b):', 'def\\s+add\\s*\\('), true);
  assert.equal(matchesPattern('def add(a, b):', 'class\\s+add'), false);
});

test('a pattern that is not a valid expression does not throw', () => {
  assert.equal(matchesPattern('anything', '([unclosed'), false);
});

test('an empty editor is reported as empty', () => {
  const check = makeLanguageChecker({ language: 'python', mustContain: ['print'] });
  const result = check({ js: '   ' });
  assert.equal(result.ok, false);
  assert.match(result.message, /empty/i);
});

test('a missing word is named in the message', () => {
  const check = makeLanguageChecker({ language: 'python', mustContain: ['def', 'return'] });
  const result = check({ js: 'x = 1\n' });
  assert.equal(result.ok, false);
  assert.match(result.message, /def/);
});

test('a satisfied rule passes', () => {
  const check = makeLanguageChecker({ language: 'python', mustContain: ['def', 'return'] });
  const result = check({ js: 'def add(a, b):\n    return a + b\n' });
  assert.equal(result.ok, true);
});

test('a rule that must not match stops the answer', () => {
  const check = makeLanguageChecker({ language: 'python', mustContain: ['print'], mustNotMatch: ['eval\\('] });
  const result = check({ js: 'print(eval("1"))\n' });
  assert.equal(result.ok, false);
});

/* -- the track curricula -------------------------------------------- */

const trackFiles = Object.keys(TRACK_CURRICULUM);

test('the track curricula cover every language track', () => {
  for (const track of TRACKS) {
    if (track.id === 'code' || track.id === 'ai' || track.id === 'circuits' || track.id === 'systems') continue;
    assert.ok(TRACK_CURRICULUM[track.id], track.id + ' has no curriculum file');
  }
});

test('every track curriculum file exists on disk', () => {
  for (const track of Object.keys(TRACK_CURRICULUM)) {
    const name = TRACK_CURRICULUM[track].replace('./data/', '');
    assert.ok(existsSync(join(docs, 'data', name)), name + ' is missing');
  }
});

for (const track of trackFiles) {
  test('the ' + track + ' curriculum has exercises', () => {
    const name = TRACK_CURRICULUM[track].replace('./data/', '');
    const payload = read(name);
    const exercises = toExercises(payload);
    assert.ok(exercises.length >= 20, track + ' has only ' + exercises.length + ' exercises');
  });

  test('the ' + track + ' exercise ids are unique', () => {
    const name = TRACK_CURRICULUM[track].replace('./data/', '');
    const exercises = toExercises(read(name));
    const ids = exercises.map(exercise => exercise.id);
    assert.equal(new Set(ids).size, ids.length);
  });

  test('every ' + track + ' exercise rejects its own starter', () => {
    const name = TRACK_CURRICULUM[track].replace('./data/', '');
    const exercises = toExercises(read(name));
    const alreadySolved = [];
    for (const exercise of exercises) {
      const result = exercise.check({ html: '', css: '', js: exercise.starter.js });
      if (result.ok) alreadySolved.push(exercise.id);
    }
    assert.deepEqual(alreadySolved, [], 'these starters already pass their own check');
  });

  test('every ' + track + ' exercise names a chapter and a brief', () => {
    const name = TRACK_CURRICULUM[track].replace('./data/', '');
    const exercises = toExercises(read(name));
    for (const exercise of exercises) {
      assert.ok(exercise.chapter, exercise.id + ' has no chapter');
      assert.ok(exercise.brief.length > 20, exercise.id + ' has no real brief');
    }
  });

  test('every ' + track + ' exercise says what it is about', () => {
    const name = TRACK_CURRICULUM[track].replace('./data/', '');
    const exercises = toExercises(read(name));
    for (const exercise of exercises) {
      const rules = exercise.mustContain.length + exercise.mustMatch.length + exercise.mustNotMatch.length;
      assert.ok(rules > 0, exercise.id + ' has nothing to check');
    }
  });
}

/* -- the loader ---------------------------------------------------- */

test('a track loads its own file and no other', async () => {
  const asked = [];
  const fetchImpl = async url => {
    asked.push(url);
    return { ok: true, json: async () => ({ exercises: [] }) };
  };
  await loadTrackCurriculum('networking', fetchImpl);
  assert.deepEqual(asked, ['./data/lab-track-networking.json']);
});

test('a track with no file of its own falls back to the shared files', async () => {
  const asked = [];
  const fetchImpl = async url => {
    asked.push(url);
    return { ok: true, json: async () => ({ exercises: [] }) };
  };
  await loadTrackCurriculum('code', fetchImpl);
  assert.ok(asked.includes('./data/lab-curriculum.json'));
});

test('TypeScript reference answers satisfy all 36 lesson checkers', () => {
  const exercises = toExercises(read('lab-track-typescript.json'));
  assert.ok(exercises.length >= 36);
  for (const exercise of exercises) {
    assert.ok(exercise.solution, exercise.id);
    assert.equal(exercise.check({js: exercise.solution}).ok, true, exercise.id);
  }
});

test('introductory grading distinguishes the requested output from near misses', () => {
  const cases = [
    ['react', 'react-01-render-a-component',
      'function Welcome() { return <h1>Hello React</h1>; }',
      'function Welcome() { return (<h1>Goodbye</h1>); }'],
    ['react', 'react-03-render-a-fragment',
      'function Pair() { return <><h2>Hello</h2><p>Welcome</p></>; }',
      'function Pair() { return <><p>Welcome</p></>; }'],
    ['typescript', 'ts-09-optional-property',
      'interface Profile { username: string; nickname?: string; }',
      'interface Profile { username: string; nickname: string; }'],
    ['typescript', 'ts-04-const-declaration',
      'const PI: number = 3.14159;', 'const PI: number = 3.14;'],
    ['typescript', 'ts-02-string-annotation',
      'const greeting: string = "Hello, TypeScript";', 'let greeting: string = "Hello";']
  ];
  for (const [track, id, correct, incorrect] of cases) {
    const exercise = toExercises(read('lab-track-' + track + '.json')).find(item => item.id === id);
    assert.ok(exercise.check({js: correct}).ok, id);
    assert.equal(exercise.check({js: '// ' + correct}).ok, false, id);
    assert.equal(exercise.check({js: incorrect}).ok, false, id);
  }
});

test('PHP accepts a typed reference parameter and counts real variable names', () => {
  const lessons = toExercises(read('lab-track-php.json'));
  const greeting = lessons.find(lesson => lesson.id === 'php-02-variables');
  const byReference = lessons.find(lesson => lesson.id === 'php-16-function-arguments');
  assert.ok(greeting.check({js: greeting.solution}).ok);
  assert.ok(byReference.check({js: byReference.solution}).ok);
  assert.equal(greeting.check({js: "<?php $username = 'Hello'; echo $username;"}).ok, false);
  assert.equal(byReference.check({js: '<?php function addOne(int $number): void { $number += 1; }'}).ok, false);
});

test('C accepts matching scanf and pointer arguments and rejects mismatched ones', () => {
  const lessons = toExercises(read('lab-track-systems-c.json'));
  const input = lessons.find(lesson => lesson.brief.includes('read a number into it with scanf'));
  const pointer = lessons.find(lesson => lesson.brief.includes('print the value behind p'));
  assert.ok(input.check({js: input.solution}).ok);
  assert.ok(pointer.check({js: pointer.solution}).ok);
  assert.equal(input.check({js: input.solution.replace('&count', '&other')}).ok, false);
  assert.equal(pointer.check({js: pointer.solution.replace('"%d\\n", *p', '"%d\\n", number')}).ok, false);
});

test('deployed workbenches fetch curriculum data for the same revision', async () => {
  const { loadTrackCurriculum: load } = await import('../docs/lab-curriculum.js?v=abc1234');
  const asked = [];
  await load('networking', async url => {
    asked.push(url);
    return {ok: true, json: async () => ({exercises: []})};
  });
  assert.deepEqual(asked, ['./data/lab-track-networking.json?v=abc1234']);
});

test('the first Java and Kotlin lessons reject the wrong greeting', () => {
  const lessons = toExercises(read('lab-track-java.json'));
  const java = lessons.find(lesson => lesson.id === 'java-01-hello-world');
  const kotlin = lessons.find(lesson => lesson.id === 'java-34-kotlin-val');
  assert.equal(kotlin.language, 'kotlin');
  assert.ok(java.check({js: java.solution}).ok);
  assert.ok(kotlin.check({js: kotlin.solution}).ok);
  assert.equal(java.check({js: java.solution.replace('Hello World', 'Hello Java')}).ok, false);
  assert.equal(kotlin.check({js: 'val greeting = "Hello, Java"'}).ok, false);
  assert.equal(kotlin.check({js: '// ' + kotlin.solution}).ok, false);
});

test('Python beginner worked answers run through their checkers', () => {
  const lessons = toExercises(read('lab-track-python.json'));
  for (const lesson of lessons.filter(item => /^py-(0[1-9]|[1-4][0-9]|50)-/.test(item.id))) {
    assert.ok(lesson.solution, lesson.id);
    assert.ok(lesson.check({js: lesson.solution}).ok, lesson.id);
    assert.equal(lesson.check({js: '# ' + lesson.solution.replaceAll('\n', '\n# ')}).ok, false, lesson.id);
  }
});

test('Python comparison and loop-else exercises accept the requested logic', () => {
  const lessons = toExercises(read('lab-track-python.json'));
  const comparison = lessons.find(lesson => lesson.id === 'py-12-comparison');
  const loop = lessons.find(lesson => lesson.id === 'py-20-loop-else');
  assert.ok(comparison.check({js: 'age = 18\nprint(age >= 18)'}).ok);
  assert.ok(loop.check({js: "for i in range(1, 6):\n    print(i)\nelse:\n    print('done')"}).ok);
  assert.equal(loop.check({js: 'for i in range(1, 6):\n    print(i)'}).ok, false);
});

test('frontend practice checks the submitted editor and rejects a near miss', () => {
  const entries = read('lab-track-frontend.json').exercises;
  for (const [number, from, to] of [[1,'container','typo'], [18,'theme','typo'], [30,'localhost:8080','localhost:8000'], [31,'display: grid','display: flex']]) {
    const entry = entries[number - 1];
    const task = toExercise(entry);
    assert.ok(task.check({[task.buffer]:entry.solution}).ok);
    assert.equal(task.check({[task.buffer]:entry.solution.replace(from,to)}).ok,false);
  }
});
