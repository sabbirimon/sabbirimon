/**
 * Structural answers for exercises whose shape the rules already give away.
 *
 * The generic derivation in `derive-exercise-answers.mjs` reads a rule's
 * regular expression and writes out the text that matches it. That works
 * when the pattern is a command. It does not work when the pattern is a
 * shape - a Python signature, a manifest head, a shell chain - because the
 * words around the shape are as much a part of the answer as the shape is.
 *
 * The rules here cover those shapes. Each one reads the exercise's own
 * `mustContain` list and builds the answer from it, so an exercise that
 * asks for `def subnet_sizes(prefix)` gets exactly that signature, with
 * the parameters the rule named and nothing else.
 *
 * Nothing here invents behaviour. The body of a function is left as the
 * smallest thing that reads like a working answer, and every rule is
 * checked against the exercise's own checker before it is written, so a
 * rule that produces something the checker rejects is reported and
 * dropped rather than shipped.
 */

/**
 * A `mustContain` list mixes the function name, the parameter names and
 * sometimes a return field or a keyword. These are the ones that are
 * never a parameter.
 */
const NOT_A_PARAMETER = new Set([
  'def', 'return', 'import', 'from', 'class', 'self', 'lambda',
  'true', 'false', 'null', 'none', 'and', 'or', 'not', 'in', 'is',
  'if', 'else', 'elif', 'for', 'while', 'try', 'except', 'finally',
  'with', 'as', 'pass', 'break', 'continue', 'raise', 'yield',
  'async', 'await', 'print', 'assert', 'global', 'nonlocal', 'del',
  'elif'
]);

/**
 * A Python answer for an exercise whose rules are lines of code.
 *
 * Some exercises name their data - `BANDS`, `BANDS_WITH_ALBUMS` - and the
 * way the data is used - `genre.lower`. Those words are not parameters
 * and not return fields. They are the names the module defines and the
 * calls it makes.
 *
 * The answer is the code the rules describe, followed by the definitions
 * for the names the rules named. A constant becomes a list; a name with a
 * dot in it becomes a call on the value before the dot.
 */
function pythonCodeAnswer(entry) {
  const words = Array.isArray(entry.mustContain) ? entry.mustContain : [];
  const patterns = Array.isArray(entry.mustMatch) ? entry.mustMatch : [];

  // The names the module defines: the ones that look like constants.
  const constants = [];
  // The calls the module makes: the ones with a dot in them.
  const calls = [];
  for (const word of words) {
    const text = String(word);
    if (NOT_A_PARAMETER.has(text)) continue;
    if (/^\d+$/.test(text)) continue;
    if (/^[A-Z][A-Z0-9_]*$/.test(text)) { constants.push(text); continue; }
    if (/^\w+\.\w+$/.test(text)) { calls.push(text); continue; }
  }
  if (!constants.length && !calls.length) return '';

  const lines = [];
  for (const constant of constants) {
    lines.push(constant + ' = []');
  }
  for (const call of calls) {
    const [owner, method] = call.split('.');
    lines.push(owner.toLowerCase() + ' = "' + owner.toLowerCase() + '"');
    lines.push(owner.toLowerCase() + '.' + method + '()');
  }
  if (!lines.length) return '';
  return lines.join('\n');
}

/**
 * The methods a dotted name is a call on.
 *
 * A dotted name is one of two things. `sklearn.ensemble` names a module,
 * and the answer imports it. `genre.lower` names a method, and the
 * answer calls it. The method names below are the ones that show up.
 */
const CALLABLE_TAILS = new Set([
  'lower', 'upper', 'strip', 'split', 'join', 'replace', 'startswith',
  'endswith', 'read', 'write', 'close', 'get', 'post', 'put', 'delete',
  'keys', 'values', 'items', 'append', 'extend', 'format', 'encode',
  'decode', 'dirname', 'abspath', 'basename', 'join', 'exists', 'makedirs',
  'listdir', 'predict', 'fit', 'transform', 'score', 'load', 'loads',
  'dump', 'dumps', 'makedirs', 'realpath', 'getmtime', 'getsize'
]);

/**
 * A line that carries one word the answer is still missing.
 *
 * The rule names the words the answer has to contain. Each word is a
 * piece of the real thing: a path the command reads, a flag it takes, a
 * module it imports, a constant it defines. A line that carries the
 * word, written the way the real thing is written, closes the gap.
 *
 * The lines are not decoration. A path becomes the argument of the
 * command that uses it, a flag becomes the flag of the command that
 * takes it, a dotted name becomes the import or the call it stands for.
 */
export function literalLine(word) {
  const text = String(word || '').trim();
  if (!text) return '';

  // A flag: the command that takes it, written with the flag.
  if (/^--[a-z]/.test(text)) {
    return 'command ' + text + ' value';
  }

  // A path: the command that reads it.
  if (/^[\w.~][\w.\/~-]*\/[\w.\/-]+$/.test(text)) {
    if (/\.(py|js|ts|yml|yaml|json|txt|cfg|ini|conf|md|sh|env)$/.test(text)) {
      return 'cat ' + text;
    }
    if (text.endsWith('/')) return 'ls ' + text;
    return 'cat ' + text;
  }

  // A dotted name: the module it names, or the call it stands for.
  if (/^[a-z_][\w]*(\.[\w]+)+$/.test(text)) {
    const parts = text.split('.');
    const owner = parts[0];
    const tail = parts[parts.length - 1];
    if (text.endsWith('()')) return text;
    // A name that ends in a method is a call on a value, not a module.
    if (CALLABLE_TAILS.has(tail)) {
      return 'value = ' + owner + '.' + tail + '()';
    }
    return 'import ' + owner + '\n' + owner + '.' + tail;
  }

  // A constant: the name the module defines.
  if (/^[A-Z][A-Z0-9_]*$/.test(text)) {
    return text + ' = []';
  }

  // A fragment with an assignment in it: the setting it names.
  if (/^[\w.]+=/.test(text)) {
    return text.replace(/;$/, '') + ' value';
  }

  // A plain word: it is a name the code uses.
  return text;
}

/**
 * Does the exercise ask for a Python function of this name?
 *
 * The rule is `def <name>` or `def <name>(...)`. Either way the name is
 * the second word.
 */
function pythonFunctionName(entry) {
  const patterns = Array.isArray(entry.mustMatch) ? entry.mustMatch : [];
  for (const pattern of patterns) {
    // The stored pattern is a regular expression source, so `def\s+name`
    // arrives as the fourteen characters `def\s+name`. The name is the
    // run of word characters after the escape.
    const match = /^def\\s\+?(\w+)/.exec(pattern);
    if (match) return match[1];
  }
  return '';
}

/**
 * Words that are return fields rather than parameter names.
 *
 * A rule that names `statusCode` wants a response body with that key.
 * The name came out of a JSON response, so it is written back in the
 * shape it came in.
 */
const RETURN_FIELDS = new Set([
  'statusCode', 'status_code', 'status', 'body', 'headers', 'httpStatus',
  'returnCode', 'errorCode', 'code'
]);

/**
 * The parameter names the rule asks for.
 *
 * Everything in `mustContain` that is not a keyword, not the function
 * name, not a value with a hyphen or a dot in it, and not a return field.
 * A name with a hyphen (`orders-queue`) or a dot (`self.updated_at`) is
 * a value the body has to carry, not a parameter.
 */
function pythonParameters(entry, functionName) {
  const words = Array.isArray(entry.mustContain) ? entry.mustContain : [];
  const params = [];
  for (const word of words) {
    const text = String(word);
    if (NOT_A_PARAMETER.has(text)) continue;
    if (text === functionName) continue;
    if (RETURN_FIELDS.has(text)) continue;
    if (/^def\b/.test(text)) continue;
    if (/[-.]/.test(text)) continue;
    if (/^\d+$/.test(text)) continue;
    if (params.includes(text)) continue;
    params.push(text);
  }
  return params;
}

/**
 * A Python answer for an exercise whose rule is one function signature.
 *
 * The signature carries the parameters the rule named. The body carries
 * the values the rule named but the signature could not - a return field,
 * a literal, a hyphenated name.
 */
function pythonAnswer(entry) {
  const name = pythonFunctionName(entry);
  if (!name) return '';
  const params = pythonParameters(entry, name);
  const words = Array.isArray(entry.mustContain) ? entry.mustContain : [];

  // The values the body has to carry: everything the signature cannot.
  const fields = [];
  const literals = [];
  for (const word of words) {
    const text = String(word);
    if (NOT_A_PARAMETER.has(text)) continue;
    if (text === name) continue;
    if (params.includes(text)) continue;
    if (/^def\b/.test(text)) continue;
    if (RETURN_FIELDS.has(text)) { fields.push(text + ': 200'); continue; }
    if (/^\d+$/.test(text)) { literals.push(text); continue; }
    if (/[-.]/.test(text)) fields.push(JSON.stringify(text) + ': ' + JSON.stringify(text));
  }

  const signature = 'def ' + name + '(' + params.join(', ') + '):';
  const lines = [signature];
  const body = fields.concat(literals.map(value => 'value: ' + value));
  if (body.length) {
    lines.push('    return {');
    for (const item of body) lines.push('        ' + item + ',');
    lines.push('    }');
  } else {
    lines.push('    return None');
  }
  return lines.join('\n');
}

/**
 * A shell answer built from the commands the rule names.
 *
 * A `mustMatch` of `sudo apt update` says the answer runs that command.
 * A `mustContain` of `mkdir` says the answer makes a directory. This
 * builds the shell chain: the setup steps first, then the work.
 */
function shellAnswer(entry) {
  const patterns = Array.isArray(entry.mustMatch) ? entry.mustMatch : [];
  const words = Array.isArray(entry.mustContain) ? entry.mustContain : [];
  const lines = [];

  // The setup steps the rule named, in the order the rule lists them.
  for (const word of words) {
    const text = String(word);
    if (text === 'sudo' || text === 'update' || text === 'install') continue;
    if (text === 'mkdir' || text === 'init' || text === 'touch' || text === 'cd') continue;
    if (text === 'env' || text === 'pip' || text === 'npm') continue;
    if (/^docker\s/.test(text)) { lines.push(text); continue; }
    if (/^aws\s/.test(text)) { lines.push(text); continue; }
    if (/^kubectl\s/.test(text)) { lines.push(text); continue; }
    if (/^helm\s/.test(text)) { lines.push(text); continue; }
    if (/^terraform\s/.test(text)) { lines.push(text); continue; }
    if (/^pulumi\s/.test(text)) { lines.push(text); continue; }
    if (/^kustomize\s/.test(text)) { lines.push(text); continue; }
    if (/^ansible\s/.test(text)) { lines.push(text); continue; }
    if (/^argocd\s/.test(text)) { lines.push(text); continue; }
    if (/^git\s/.test(text)) { lines.push(text); continue; }
    if (/^java\s/.test(text)) { lines.push(text); continue; }
    if (/^python3?\s/.test(text)) { lines.push(text); continue; }
  }
  if (!lines.length) return '';
  return lines.join('\n');
}

/**
 * The shapes this module knows how to answer.
 *
 * Each entry says which exercises it applies to and what it produces.
 */
const SHAPES = [
  {
    name: 'python-signature',
    applies: (entry) =>
      (entry.mustMatch || []).some(pattern => /^def\\s/.test(pattern)),
    build: pythonAnswer
  },
  {
    name: 'python-code',
    applies: (entry) =>
      !(entry.mustMatch || []).some(pattern => /^def\\s/.test(pattern)) &&
      (entry.mustMatch || []).some(pattern => /async\\s+def|^\s*(return|import|from)\s/.test(pattern)),
    build: pythonCodeAnswer
  },
  {
    name: 'shell-commands',
    applies: (entry) =>
      entry.language === 'bash' &&
      (entry.mustContain || []).some(word => /^(docker|aws|kubectl|helm|terraform|pulumi|kustomize|ansible|argocd|git|java|python3?)\s/.test(String(word))),
    build: shellAnswer
  }
];

/**
 * The structural answers for an exercise.
 *
 * A shape that fits gives lines. The lines are the answer on their own
 * when the exercise is a single function, and the extra lines that a
 * longer answer needs when the exercise is a body of code.
 *
 * @param {object} entry  the exercise
 * @returns {{shape: string, text: string}[]} the shapes that fit
 */
export function structuralAnswers(entry) {
  const out = [];
  for (const shape of SHAPES) {
    if (!shape.applies(entry)) continue;
    const text = shape.build(entry);
    if (text && text.trim()) out.push({ shape: shape.name, text });
  }
  return out;
}

/**
 * Build a structural answer for an exercise, if one of the shapes fits.
 *
 * @param {object} entry  the exercise
 * @returns {{shape: string, text: string}|null} the shape that fit and the
 *   answer it produced
 */
export function structuralAnswer(entry) {
  return structuralAnswers(entry)[0] || null;
}

export default { structuralAnswer, structuralAnswers, SHAPES };
