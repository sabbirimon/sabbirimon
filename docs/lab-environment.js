/**
 * The lab environment: the parts of the workbench that turn a text box
 * into a lab you work in.
 *
 * A language track used to show a brief on the left, an editor on the
 * right and one line of output underneath. That is a form, not a lab.
 * A lab has three things a form does not: a task list that says what
 * the exercise is actually asking for and ticks off as you do it, a
 * console that keeps the history of every attempt instead of replacing
 * it, and an objective panel that says where you are in the course.
 *
 * Everything here is pure where it can be. The checklist is derived
 * from the exercise's own record, so it cannot disagree with the
 * checker: both read the same `mustContain` and `mustMatch` lists.
 */

/**
 * The descriptions that say nothing.
 *
 * Some exercises were written with a placeholder in their `says` map —
 * "the command that does the task" — because the author had not yet
 * written the real description. A placeholder is worse than no
 * description at all, because it hides the pattern instead of
 * explaining it, and a list of nine of them tells the learner nothing.
 * So a placeholder is treated as no description, and the pattern is
 * described properly instead.
 */
const PLACEHOLDER_LABELS = [
  /^the (code|command|text|shape|value|output|answer|line|expression) that does the task$/i,
  /^the required (code|command|text|shape|value|output|answer)$/i,
  // "the word export" was written by a generator that only knew the
  // pattern, not what it meant. The pattern describes itself better.
  /^the word .+$/i,
  /^n\/a$/i,
  /^todo$/i
];

/**
 * Describe one requirement in words.
 *
 * The exercise's own `says` map gives the description when the exercise
 * has a real one; otherwise a sensible one is written from the pattern.
 *
 * The checker asks the same question when it says what is still
 * missing, so both go through here. If the two described a requirement
 * differently, the learner would read one thing on the task list and
 * hear another in the console, and would not know which one to trust.
 *
 * @param {object} exercise the exercise, with its `says` map
 * @param {string} pattern the pattern the answer has to satisfy
 * @param {string} kind 'contain' or 'match'
 * @returns {string} the description to show the learner
 */
export function describeRequirement(exercise, pattern, kind = 'match') {
  const says = exercise?.says || {};
  const described = String(says[pattern] || '').trim();
  // A description that is just the pattern again says nothing, so it
  // is treated as no description at all.
  const echoes = described === String(pattern).trim();
  // A description that still reads like a regular expression is not a
  // description. The learner should never see the checker's own
  // punctuation on the task list.
  const leaks = /\\[dwsbDWSB]|\(\?:|\[[^\]]*[\^\]]|\{\d+,|\*/.test(described);
  const usable = described && !echoes && !leaks
    && !PLACEHOLDER_LABELS.some(shape => shape.test(described));
  return usable ? described : describePattern(pattern, kind);
}

/**
 * The requirement one line of the checklist represents.
 *
 * `match` is the pattern the answer has to satisfy, and `says` is the
 * plain-English description of it.
 */
function requirementFor(exercise, kind, pattern, index) {
  return {
    id: `${kind}-${index}`,
    kind,
    pattern,
    label: describeRequirement(exercise, pattern, kind),
    done: false
  };
}

/**
 * The shapes that read best as a sentence of their own.
 *
 * These are the patterns that recur across the tracks and that mean
 * something specific: a SELECT with a FROM, an npm command, a try
 * block. Naming them properly is better than showing the words that
 * happen to be inside them.
 *
 * The table has no prototype, because a pattern can be an ordinary
 * word that happens to be a property of `Object` — `constructor` and
 * `toString` both are. A plain object would answer for those with the
 * built-in function rather than with a description, and the label
 * would come back as something that is not a sentence.
 */
const NAMED_SHAPES = Object.assign(Object.create(null), {
  'SELECT\\s+.*FROM': 'a SELECT ... FROM query',
  'INSERT\\s+INTO': 'an INSERT INTO statement',
  'UPDATE\\s+\\w+\\s+SET': 'an UPDATE ... SET statement',
  'DELETE\\s+FROM': 'a DELETE FROM statement',
  'JOIN': 'a join',
  'GROUP\\s+BY': 'a GROUP BY clause',
  'ORDER\\s+BY': 'an ORDER BY clause',
  'const\\s+\\w+': 'a constant',
  'let\\s+\\w+': 'a variable',
  'return\\s+': 'a return statement',
  'if\\s*\\(': 'an if statement',
  'for\\s*\\(': 'a for loop',
  'while\\s*\\(': 'a while loop',
  'try\\s*\\{': 'a try block',
  'import\\s+': 'an import',
  'from\\s+\\w+\\s+import': 'an import',
  'export\\s+(default\\s+)?': 'an export',
  'async\\s+function': 'an async function',
  'await\\s+': 'an await',
  'public\\s+': 'a public member',
  'private\\s+': 'a private member',
  'static\\s+': 'a static member',
  'extends\\s+': 'an extends clause',
  'implements\\s+': 'an implements clause',
  'docker\\s+run': 'a docker run command',
  'kubectl\\s+apply': 'a kubectl apply command',
  'FROM\\s+\\w+\\s+AS\\s+': 'a table alias',
  'JOIN\\s+\\w+\\s+ON': 'a join with an ON condition',
  'GROUP\\s+BY\\s+.*HAVING': 'a GROUP BY with a HAVING clause',
  'git\\s+commit': 'a git commit',
  'git\\s+add': 'a git add',
  'git\\s+branch': 'a git branch command',
  'npm\\s+(install|run)': 'an npm command',
  'pip\\s+install': 'a pip install',
  'useState': 'a useState hook',
  'useEffect': 'a useEffect hook',
  '=>': 'an arrow function'
});

/**
 * Describe a pattern in words, when the exercise does not.
 *
 * The patterns the checkers use are regular expressions. A few of them
 * are obvious in words — `return` is a keyword, `def` is a Python
 * definition — and for the rest a readable approximation is better than
 * showing the learner the regex itself, because the regex is the
 * checker's business and not theirs.
 *
 * The descriptions are read by someone learning the subject, not by
 * someone reading the source. So a shell flag is a flag, a file path
 * is a path, and a command with its arguments is a command — not
 * "the text `--image`" and not a regex.
 */
export function describePattern(pattern, kind = 'match') {
  const text = String(pattern || '');
  if (!text) return kind === 'contain' ? 'the required text' : 'the required shape';

  // A shape that has a name of its own is described by that name.
  if (NAMED_SHAPES[text]) return NAMED_SHAPES[text];

  // A literal word with no regex metacharacters is almost always a
  // keyword the answer has to use.
  if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(text)) {
    return `the \`${text}\` keyword`;
  }

  // The shapes that read as code rather than as text.
  if (/^def\\s/.test(text)) return 'a function definition';
  if (/^function\\s/.test(text)) return 'a function definition';
  if (/^class\\s/.test(text)) return 'a class definition';
  if (/^import\\s/.test(text)) return 'an import';
  if (/^from\\s/.test(text)) return 'an import';
  if (/^const\\s/.test(text)) return 'a const declaration';
  if (/^let\\s/.test(text)) return 'a let declaration';
  if (/^SELECT/i.test(text)) return 'a SELECT query';
  if (/^console\\.log/.test(text)) return 'a console.log call';

  // The argument markers. In Python `*args` collects the extra
  // positional arguments and `**kwargs` the extra named ones.
  if (text === '*') return 'a `*args` argument';
  if (text === '**') return 'a `**kwargs` argument';

  // A path or a flag reads as one whatever else is in it, because
  // the dots in a file name are not regex to the learner.
  if (text.startsWith('/') && !/[(){}[\]|*+?]/.test(text)) {
    return `the path \`${text}\``;
  }
  if (/^--?[a-z][\w-]*$/i.test(text)) {
    return `the \`${text}\` flag`;
  }

  // A pattern with no metacharacters at all is a literal string. What
  // kind of literal decides how it reads.
  if (!/[\\^$.|?*+()[\]{}\\]/.test(text)) {
    return describeLiteral(text);
  }

  // A pattern with an escaped space in it is a command with its
  // arguments — `kubectl\s+apply` is one command, not three words.
  if (/\\s/.test(text) && !/[(){}[\]]/.test(text)) {
    return `the command \`${readable(text)}\``;
  }

  // A pattern that reads as a definition with a name in it: the name
  // is what the learner has to write, so the name is what the label
  // should say.
  const named = text.match(/^(?:def|function|class)\\s\*?\(?([A-Za-z_]\w*)/);
  if (named) return `a function called \`${named[1]}\``;

  // A pattern with brackets in it. The brackets are what make the
  // pattern a shape rather than a literal, so the words inside it are
  // the part worth naming.
  const read = readRegex(text);
  if (read) return read;

  return kind === 'contain' ? `the text \`${text}\`` : 'the required shape';
}

/**
 * Turn a regular expression into the code it is looking for.
 *
 * The checker's punctuation is noise for the learner: `sudo\s+apt\s+update`
 * means the command `sudo apt update`, and `10\.0\.0\.0/16` means the
 * address `10.0.0.0/16`. So the escapes are taken out and the
 * quantifiers are dropped, and what is left is the code.
 */
function readable(text) {
  return text
    // `\s` and `\d` and friends are the space and the digit.
    .replace(/\\[sSdDwWbB]/g, ' ')
    // An escaped dot is a literal dot.
    .replace(/\\\./g, '.')
    // An escaped character is the character itself. The bracket is
    // written last so that it does not close the class early.
    .replace(/\\([/'"$#!%&^~`<>,;:?{}@()[\]])/g, '$1')
    // A quantifier: one or more, or optional, or exactly n.
    .replace(/[+*?](\+|\*|\?)?/g, '')
    // A group of n exactly, or n to m.
    .replace(/\{(\d+)(,(\d*))?\}/g, '')
    // The anchors and the alternation are the checker's business.
    .replace(/^\^|\$$/g, '')
    // A shell line continuation is a backslash at the end of a line.
    .replace(/\s*\\+\s*$/, '')
    .replace(/\s+/g, ' ')
    // A bracket that follows a word is not separated from it.
    .replace(/ +(?=\()/g, '')
    .replace(/ +(?=\])/g, '')
    .trim();
}

/**
 * Read a regular expression out loud.
 *
 * The patterns that are left over are the ones with brackets in them:
 * `env\.KV\.put\s*\(`, `headers\s*:\s*\{[^}]*Content-Type`. The
 * brackets and the wildcards are the checker's business, but the words
 * are the learner's, so the words are what the label says.
 *
 * The words are pulled out in the order they appear, and the longest
 * few are kept, because the long ones are the ones that identify the
 * requirement — `Content-Type` says far more than `s` does.
 */
function readRegex(text) {
  // The pattern turned back into the code it looks for. If there is
  // nothing left after the noise is taken out, there is no
  // description to be had.
  const code = readable(text)
    .replace(/[{}\[\]]/g, '')
    .replace(/\s+/g, ' ')
    // A bracket that follows a word is not separated from it.
    .replace(/ +(?=\()/g, '')
    .replace(/ +(?=\])/g, '')
    .trim();
  if (code && /[A-Za-z0-9]/.test(code)) {
    return `the text \`${code}\``;
  }

  // The literal runs of ordinary characters in the pattern.
  const words = text.match(/[A-Za-z_][A-Za-z0-9_.-]{2,}/g);
  if (!words || !words.length) return null;

  // Drop the words that are only regex noise: `\\s` has already been
  // handled, but things like `\\d` and `\\w` can appear too.
  const useful = words
    .filter(word => !/^\\[dws]$/i.test(word))
    .filter((word, index, all) => all.indexOf(word) === index);

  if (!useful.length) return null;

  // One word is a keyword to include. Two or more read as a fragment
  // of code, so they are quoted together.
  if (useful.length === 1) return `the \`${useful[0]}\``;
  return `the text \`${useful.slice(0, 3).join(' ')}\``;
}

/**
 * Describe a literal string in words.
 *
 * The kind of the string decides the words: a path is a path, a flag
 * is a flag, a command with arguments is a command. The learner is
 * told what to look for, not what the checker is.
 */
function describeLiteral(text) {
  // A path: it starts with a slash, or it has a file extension, or it
  // has a directory separator and no spaces.
  if (/^\//.test(text)) return `the path \`${text}\``;
  if (/^--?[a-z][\w-]*$/i.test(text)) return `the \`${text}\` flag`;
  if (/^[a-z0-9._-]+\/[a-z0-9._/-]+$/i.test(text)) return `the path \`${text}\``;
  if (/^[\w-]+\.(yaml|yml|json|txt|sh|conf|cfg|ini|log|md|csv|sql|py|js|ts)$/i.test(text)) {
    return `the file \`${text}\``;
  }

  // A command with its arguments, like `kubectl apply` or
  // `CREATE TABLE IF NOT EXISTS`.
  if (/\s/.test(text)) {
    const first = text.split(/\s+/)[0];
    if (/^[a-z][\w-]*$/i.test(first)) {
      return `the command \`${text}\``;
    }
    return `the text \`${text}\``;
  }

  // A YAML or config key, like `apiVersion` or `metadata`. These are
  // written in one word, so the capitalisation tells us they are
  // fields rather than commands.
  if (/^[a-z]+[A-Z]/.test(text)) return `the \`${text}\` field`;
  if (/^[A-Z]/.test(text)) return `the \`${text}\` key`;

  // Everything else is a word the answer has to contain.
  return `the text \`${text}\``;
}

/**
 * Build the checklist for an exercise.
 *
 * The list is in the order the checker checks things: the things that
 * must be present, then the shapes that must match. Each requirement
 * carries its own pattern, so the same list can be evaluated against
 * the learner's answer as they type.
 */
export function buildChecklist(exercise) {
  if (!exercise) return [];
  const list = [];
  const contain = Array.isArray(exercise.mustContain) ? exercise.mustContain : [];
  const match = Array.isArray(exercise.mustMatch) ? exercise.mustMatch : [];
  contain.forEach((pattern, index) => list.push(requirementFor(exercise, 'contain', pattern, index)));
  match.forEach((pattern, index) => list.push(requirementFor(exercise, 'match', pattern, index)));
  return disambiguate(list);
}

/**
 * Make sure no two rows on the checklist say the same thing.
 *
 * A list of nine rows that all read "the command that does the task"
 * tells the learner nothing, and worse, it makes them tick a box they
 * cannot tell from the others. Where two requirements would read the
 * same, the later one is numbered, so every row is distinct and the
 * order still matches the checker.
 */
function disambiguate(list) {
  const seen = new Map();
  for (const requirement of list) {
    const count = (seen.get(requirement.label) || 0) + 1;
    seen.set(requirement.label, count);
    if (count === 1) continue;
    // The first one keeps its name; the rest are numbered so the
    // learner can tell them apart.
    requirement.label = `${requirement.label} (${count})`;
  }
  return list;
}

/**
 * Test one requirement against the answer.
 *
 * The `contain` requirements are a plain substring test, which is what
 * the checkers do. The `match` requirements are a regular expression,
 * and the pattern is written for the checker's own dialect, so the
 * `^` and `$` anchors are applied the same way.
 */
export function requirementMet(requirement, source) {
  if (!requirement) return false;
  const text = String(source ?? '');
  if (requirement.kind === 'contain') return text.includes(requirement.pattern);
  try {
    return new RegExp(requirement.pattern, 'm').test(text);
  } catch {
    return false;
  }
}

/**
 * Work out which requirements the answer satisfies.
 *
 * Returns a new list with `done` set on each entry, so the caller can
 * draw it without mutating the exercise.
 */
export function evaluateChecklist(exercise, source) {
  const list = buildChecklist(exercise);
  return list.map(requirement => ({ ...requirement, done: requirementMet(requirement, source) }));
}

/**
 * The state of the checklist, as a short summary.
 *
 * The bar at the top of the panel shows how much of the task is done,
 * and the label says the same thing in words, so the number and the
 * sentence cannot disagree.
 */
export function checklistState(requirements) {
  const list = Array.isArray(requirements) ? requirements : [];
  const done = list.filter(requirement => requirement.done).length;
  const total = list.length;
  return {
    done,
    total,
    complete: total > 0 && done === total,
    label: total === 0
      ? 'No checklist for this exercise'
      : `${done} of ${total} done`,
    ratio: total === 0 ? 0 : done / total
  };
}

/* ------------------------------------------------------------------ *
 * The console
 * ------------------------------------------------------------------ */

/**
 * The console keeps a history.
 *
 * The old output line was replaced on every check, so a learner who
 * tried three things could only see the last one. A terminal keeps
 * them all, and the order is the order they happened in.
 */
export function initLabConsole(root = document) {
  const list = root?.querySelector?.('[data-lab-console]');
  const empty = root?.querySelector?.('[data-lab-terminal-empty]');
  const panel = root?.querySelector?.('[data-lab-terminal]');
  const counter = root?.querySelector?.('[data-lab-console-count]');
  if (!list) return null;

  const state = { list, empty, panel, counter, entries: [] };
  // The document comes from the root, so the console works in a page,
  // in a test, and in any other host that owns the list it writes into.
  const doc = root.ownerDocument || globalThis.document;

  function showEmpty(isEmpty) {
    if (empty) empty.hidden = !isEmpty;
  }

  /**
   * Add one line to the console.
   *
   * The level decides the mark and the colour, so a failing check reads
   * differently from a passing one at a glance.
   */
  function push(level, text, detail = '') {
    const entry = { level, text, detail };
    state.entries.push(entry);
    const line = doc.createElement('li');
    line.className = `lab-console-line lab-console-${level}`;
    const mark = doc.createElement('span');
    mark.className = 'lab-console-mark';
    mark.textContent = level === 'error' ? '✖' : level === 'warn' ? '▲' : level === 'ok' ? '✔' : '›';
    const body = doc.createElement('span');
    body.className = 'lab-console-text';
    body.textContent = text;
    line.append(mark, body);
    if (detail) {
      const hint = doc.createElement('span');
      hint.className = 'lab-console-detail';
      hint.textContent = detail;
      line.append(hint);
    }
    list.append(line);
    showEmpty(false);
    if (counter) counter.textContent = String(state.entries.length);
    list.scrollTop = list.scrollHeight;
    return entry;
  }

  /** Empty the console. */
  function clear() {
    state.entries.length = 0;
    list.replaceChildren();
    showEmpty(true);
    if (counter) counter.textContent = '0';
  }

  state.push = push;
  state.clear = clear;
  state.showEmpty = showEmpty;
  showEmpty(true);
  if (counter) counter.textContent = '0';
  return state;
}

/* ------------------------------------------------------------------ *
 * The checklist panel
 * ------------------------------------------------------------------ */

/**
 * Draw the checklist panel.
 *
 * The panel is the task list. Each row is one requirement, and it is
 * ticked when the learner's answer satisfies it. The panel is redrawn
 * from the requirements each time, so what is on screen is always what
 * the checker will see.
 */
export function initLabChecklist(root = document) {
  const panel = root?.querySelector?.('[data-lab-checklist]');
  const list = root?.querySelector?.('[data-lab-checklist-list]');
  const summary = root?.querySelector?.('[data-lab-checklist-summary]');
  const bar = root?.querySelector?.('[data-lab-checklist-bar]');
  if (!panel || !list) return null;
  // The document comes from the root, so the panel works in a page, in
  // a test, and in any other host that owns the elements it draws into.
  const doc = root.ownerDocument || globalThis.document;

  function draw(requirements) {
    const state = checklistState(requirements);
    list.replaceChildren();
    for (const requirement of requirements) {
      const item = doc.createElement('li');
      item.className = 'lab-checklist-item';
      if (requirement.done) item.dataset.done = 'true';
      const box = doc.createElement('span');
      box.className = 'lab-checklist-box';
      box.setAttribute('aria-hidden', 'true');
      box.textContent = requirement.done ? '✔' : '';
      const label = doc.createElement('span');
      label.className = 'lab-checklist-label';
      label.textContent = requirement.label;
      item.append(box, label);
      list.append(item);
    }
    if (summary) summary.textContent = state.label;
    if (bar) {
      bar.style.setProperty('--lab-checklist-ratio', String(state.ratio));
      bar.dataset.complete = state.complete ? 'true' : 'false';
    }
    panel.dataset.complete = state.complete ? 'true' : 'false';
    return state;
  }

  function hide() {
    panel.hidden = true;
  }

  function show() {
    panel.hidden = false;
  }

  return { draw, hide, show };
}

/* ------------------------------------------------------------------ *
 * The objective panel
 * ------------------------------------------------------------------ */

/**
 * Draw the objective panel.
 *
 * The panel says where the learner is: which module, which chapter,
 * how much the exercise is worth, and which exam objective it covers
 * when the track has objectives. Everything comes from the exercise and
 * the course card, so it cannot go stale.
 */
export function initLabObjective(root = document) {
  const panel = root?.querySelector?.('[data-lab-objective]');
  const moduleEl = root?.querySelector?.('[data-lab-objective-module]');
  const chapterEl = root?.querySelector?.('[data-lab-objective-chapter]');
  const xpEl = root?.querySelector?.('[data-lab-objective-xp]');
  const goalEl = root?.querySelector?.('[data-lab-objective-goal]');
  if (!panel) return null;

  function draw({ module = '', chapter = '', xp = 0, goal = '', objective = '' } = {}) {
    if (moduleEl) moduleEl.textContent = module;
    if (chapterEl) chapterEl.textContent = chapter;
    if (xpEl) xpEl.textContent = xp ? `${xp} XP` : '';
    if (goalEl) goalEl.textContent = goal;
    if (objective) {
      panel.dataset.objective = 'true';
      const badge = root.querySelector('[data-lab-objective-badge]');
      if (badge) {
        badge.textContent = objective;
        badge.hidden = false;
      }
    } else {
      delete panel.dataset.objective;
      const badge = root.querySelector('[data-lab-objective-badge]');
      if (badge) badge.hidden = true;
    }
  }

  return { draw };
}
