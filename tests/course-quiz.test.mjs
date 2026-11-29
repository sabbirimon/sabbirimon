import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const docs = new URL('../docs/', import.meta.url).pathname;
const source = readFileSync(join(docs, 'course-quiz.js'), 'utf8');

/* The banks live inside the module because the page reads them as it
   renders. They are pulled back out here so the questions can be checked
   without a browser. The parser only has to understand the one shape the
   file uses: a bank name, then a list of four-part tuples. */
function parseBanks(text) {
  const banks = {};
  const bankPattern = /^\s{2}('[\w-]+'|\w+):\[\s*$/gm;
  const marks = [];
  for (const match of text.matchAll(bankPattern)) marks.push({ name: match[1].replace(/^'|'$/g, ''), start: match.index + match[0].length });
  marks.forEach((mark, index) => {
    const end = index + 1 < marks.length ? marks[index + 1].start : text.indexOf('\n};');
    banks[mark.name] = parseTuples(text.slice(mark.start, end));
  });
  return banks;
}

function parseTuples(body) {
  const tuples = [];
  // The option list may hold a bracket of its own, so it is matched
  // with a quote-aware pattern rather than a plain "not a bracket"
  // class. Every quoted run inside the list is taken whole, and the
  // list ends at the bracket that is outside every quote.
  const tuplePattern = /^\s{4}\['((?:[^'\\]|\\.)*)',\s*\[((?:'(?:[^'\\]|\\.)*'|[^\]])*)\],\s*(\d+),\s*'((?:[^'\\]|\\.)*)'\],?\s*$/gm;
  for (const match of body.matchAll(tuplePattern)) {
    tuples.push({
      question: match[1].replace(/\\'/g, "'"),
      options: splitOptions(match[2]),
      answer: Number(match[3]),
      why: match[4].replace(/\\'/g, "'")
    });
  }
  return tuples;
}

/**
 * Split an option list on the commas that separate options.
 *
 * A comma inside a quoted option belongs to the option, not to the
 * list, so the split only happens on a comma that is not inside quotes.
 */
function splitOptions(list) {
  const options = [];
  let current = '';
  let quoted = false;
  for (let index = 0; index < list.length; index++) {
    const character = list[index];
    // An escaped quote is part of the option text, so it does not end
    // the quoted run.
    if (character === '\\') { current += character + (list[index + 1] || ''); index++; continue; }
    if (character === "'") quoted = !quoted;
    if (character === ',' && !quoted) {
      options.push(current.trim());
      current = '';
      continue;
    }
    current += character;
  }
  if (current.trim()) options.push(current.trim());
  return options.map(option => option.replace(/^'(.*)'$/, '$1'));
}

const banks = parseBanks(source);

/**
 * The quiz keys the track registry asks for.
 *
 * The registry is the one place that says which tracks exist, so the
 * banks are checked against it rather than against a list written out
 * here. A new track has to bring its bank with it, and this test is
 * what says so.
 */
const registry = readFileSync(join(docs, 'lab-tracks.js'), 'utf8');
const wantedBanks = [...registry.matchAll(/quiz:\s*'([^']+)'/g)].map(match => match[1]);

test('the course banks are present', () => {
  assert.deepEqual(Object.keys(banks).sort(), wantedBanks.slice().sort());
});

test('every track in the registry has a quiz bank', () => {
  const missing = wantedBanks.filter(name => !banks[name]);
  assert.deepEqual(missing, [], 'these tracks have no quiz bank');
});

test('no bank is defined twice', () => {
  const names = [...source.matchAll(/^\s{2}('[\w-]+'|\w+):\[\s*$/gm)].map(match => match[1]);
  assert.equal(new Set(names).size, names.length, 'a bank is declared more than once');
});

test('every bank has enough questions to be a real quiz', () => {
  for (const [name, questions] of Object.entries(banks)) {
    assert.ok(questions.length >= 20, name + ' has only ' + questions.length + ' questions');
  }
});

test('every question is well formed', () => {
  for (const [name, questions] of Object.entries(banks)) {
    for (const question of questions) {
      assert.ok(question.question.length > 10, name + ': a question is too short');
      assert.ok(question.options.length >= 3, name + ': ' + question.question + ' has too few options');
      assert.ok(question.answer >= 0 && question.answer < question.options.length, name + ': ' + question.question + ' points nowhere');
      assert.ok(question.why.length > 10, name + ': ' + question.question + ' has no explanation');
    }
  }
});

test('no question in a bank repeats itself', () => {
  for (const [name, questions] of Object.entries(banks)) {
    const seen = new Set(questions.map(question => question.question));
    assert.equal(seen.size, questions.length, name + ' repeats a question');
  }
});

test('no option in a question reads the same', () => {
  for (const [name, questions] of Object.entries(banks)) {
    for (const question of questions) {
      const seen = new Set(question.options);
      assert.equal(seen.size, question.options.length, name + ': ' + question.question + ' repeats an option');
    }
  }
});

test('the pass mark is three quarters of the questions', () => {
  assert.ok(source.includes('Math.ceil(questions.length*0.75)'), 'the pass mark is not proportional');
});

test('a wrong answer names the right one and explains it', () => {
  assert.ok(source.includes("'The answer is: '"), 'the right answer is not named');
  assert.ok(source.includes("' You picked \"'"), 'the wrong pick is not named');
  assert.ok(source.includes("detail.textContent=right?' '+why:"), 'the explanation is not shown');
});

test('the options are marked in place after grading', () => {
  assert.ok(source.includes("dataset.result=right?'correct':'expected'"), 'the right option is not marked');
  assert.ok(source.includes("dataset.result='incorrect'"), 'the wrong option is not marked');
});

test('the feedback is a live region so it is announced', () => {
  for (const page of ['lab.html', 'ai-lab.html', 'circuits.html', 'systems.html']) {
    const html = readFileSync(join(docs, page), 'utf8');
    assert.ok(html.includes('role="status"'), page + ' has no status region for the quiz');
  }
});

test('every course page carries its own quiz dialog', () => {
  const pages = { 'lab.html': 'code', 'ai-lab.html': 'ai', 'circuits.html': 'circuits', 'systems.html': 'systems' };
  for (const [page, course] of Object.entries(pages)) {
    const html = readFileSync(join(docs, page), 'utf8');
    assert.ok(html.includes('data-course-quiz="' + course + '"'), page + ' does not open the ' + course + ' quiz');
  }
});
