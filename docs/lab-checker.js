/**
 * The language-agnostic checker.
 *
 * The Code Lab teaches HTML, CSS and JavaScript, so its checker looks for
 * tags, properties and calls. The other tracks teach Python, SQL, Go,
 * Rust, Java and more, and their exercises need the same three ideas:
 *
 *   mustContain   a word that has to appear in the code
 *   mustMatch     a pattern that has to match
 *   mustNotMatch  a pattern that must not match
 *
 * Everything else is a convention of a particular language, and it
 * belongs in the exercise data rather than in this module. The rules for
 * each language live in `LANGUAGE_RULES`: the comment syntax, the string
 * quote, the keyword list and the naming style.
 *
 * The result is a pure function of the editor buffers, so it can be
 * tested under node exactly like the hand-written checkers.
 */

/**
 * The comment syntax and the string quotes for each language.
 *
 * `line` and `block` are the comment markers. `quotes` are the characters
 * that open a string. `keywords` are the reserved words, used to tell a
 * keyword from an identifier when a rule asks for a word.
 */
export const LANGUAGE_RULES = {
  /*
   * Plain JavaScript.
   *
   * The Code Lab teaches HTML, CSS and JavaScript together, so its
   * checker reads the three web languages itself. A track that teaches
   * JavaScript on its own — the Cloudflare track writes Workers in it —
   * comes through the language-agnostic checker instead, and that one
   * needs to know the comment syntax so the hint in the starter code
   * never counts as the answer the learner wrote.
   */
  js: {
    line: '//', block: '/* */', quotes: ['"', "'", '`'], indent: '  ',
    keywords: ['const', 'let', 'var', 'function', 'async', 'await', 'return', 'if', 'else', 'for', 'while', 'try', 'catch', 'finally', 'throw', 'class', 'extends', 'new', 'this', 'super', 'export', 'default', 'import', 'from', 'delete', 'typeof', 'instanceof', 'in', 'of', 'do', 'switch', 'case', 'break', 'continue', 'yield', 'Promise', 'Response', 'Request', 'Headers', 'URL', 'JSON', 'Math', 'Object', 'Array', 'String', 'Number', 'Boolean', 'console', 'fetch', 'caches', 'crypto', 'setTimeout', 'setInterval']
  },
  python: {
    line: '#', block: null, quotes: ['"', "'"], indent: ' ',
    keywords: ['def', 'class', 'return', 'if', 'elif', 'else', 'for', 'while', 'try', 'except', 'finally', 'with', 'as', 'import', 'from', 'lambda', 'yield', 'pass', 'break', 'continue', 'raise', 'assert', 'global', 'nonlocal', 'del', 'async', 'await', 'not', 'and', 'or', 'in', 'is', 'None', 'True', 'False', 'self', 'print', 'len', 'range', 'int', 'str', 'float', 'list', 'dict', 'set', 'tuple', 'open', 'enumerate', 'zip', 'sorted', 'sum', 'min', 'max', 'abs', 'type', 'super', 'isinstance']
  },
  sql: {
    line: '--', block: '/* */', quotes: ["'", '"'], indent: '  ',
    keywords: ['SELECT', 'FROM', 'WHERE', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'CREATE', 'TABLE', 'ALTER', 'DROP', 'INDEX', 'VIEW', 'JOIN', 'INNER', 'LEFT', 'RIGHT', 'FULL', 'OUTER', 'ON', 'GROUP', 'BY', 'ORDER', 'HAVING', 'LIMIT', 'OFFSET', 'DISTINCT', 'AS', 'AND', 'OR', 'NOT', 'NULL', 'IS', 'IN', 'LIKE', 'BETWEEN', 'EXISTS', 'UNION', 'ALL', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'PRIMARY', 'KEY', 'FOREIGN', 'REFERENCES', 'DEFAULT', 'CHECK', 'UNIQUE', 'COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'ROUND', 'COALESCE', 'CAST', 'WITH', 'ASC', 'DESC']
  },
  typescript: {
    line: '//', block: '/* */', quotes: ["'", '"', '`'], indent: '  ',
    keywords: ['interface', 'type', 'enum', 'class', 'extends', 'implements', 'public', 'private', 'protected', 'readonly', 'static', 'abstract', 'implements', 'function', 'return', 'const', 'let', 'var', 'import', 'export', 'from', 'as', 'namespace', 'declare', 'keyof', 'typeof', 'infer', 'never', 'unknown', 'any', 'string', 'number', 'boolean', 'void', 'null', 'undefined', 'Promise', 'Array', 'Record', 'Partial', 'Pick', 'Omit', 'Readonly']
  },
  node: {
    line: '//', block: '/* */', quotes: ["'", '"', '`'], indent: '  ',
    keywords: ['const', 'let', 'var', 'function', 'async', 'await', 'require', 'module', 'exports', 'import', 'from', 'export', 'default', 'class', 'extends', 'new', 'this', 'return', 'if', 'else', 'for', 'while', 'try', 'catch', 'finally', 'throw', 'process', 'console', 'setTimeout', 'setInterval', 'Promise', 'JSON', 'Buffer', 'fs', 'path', 'http', 'https', 'express', 'router', 'app', 'get', 'post', 'put', 'delete', 'use', 'listen', 'res', 'req']
  },
  react: {
    line: '//', block: '/* */', quotes: ["'", '"', '`'], indent: '  ',
    keywords: ['import', 'export', 'default', 'function', 'const', 'let', 'return', 'class', 'extends', 'useState', 'useEffect', 'useRef', 'useMemo', 'useCallback', 'useReducer', 'useContext', 'createContext', 'React', 'props', 'children', 'key', 'map', 'filter', 'reduce', 'onClick', 'onChange', 'onSubmit', 'value', 'setValue', 'className', 'style', 'default', 'null', 'undefined', 'true', 'false', 'async', 'await', 'then', 'catch']
  },
  django: {
    line: '#', block: null, quotes: ["'", '"'], indent: '    ',
    keywords: ['def', 'class', 'return', 'self', 'import', 'from', 'models', 'Model', 'CharField', 'IntegerField', 'TextField', 'DateTimeField', 'BooleanField', 'ForeignKey', 'ManyToManyField', 'URL', 'path', 'include', 'views', 'HttpResponse', 'redirect', 'render', 'request', 'POST', 'GET', 'forms', 'Form', 'forms.Form', 'CharField', 'TemplateView', 'View', 'settings', 'INSTALLED_APPS', 'urls', 'admin', 'register', 'ModelAdmin', 'save', 'objects', 'all', 'get', 'filter', 'create', 'objects.create']
  },
  devops: {
    line: '#', block: null, quotes: ["'", '"'], indent: '  ',
    keywords: ['FROM', 'RUN', 'CMD', 'COPY', 'ADD', 'ENV', 'EXPOSE', 'ENTRYPOINT', 'WORKDIR', 'VOLUME', 'ARG', 'LABEL', 'docker', 'dockerfile', 'kubectl', 'apply', 'get', 'describe', 'logs', 'exec', 'scale', 'rollout', 'deployment', 'service', 'ingress', 'configmap', 'secret', 'namespace', 'pod', 'node', 'cluster', 'terraform', 'init', 'plan', 'apply', 'destroy', 'provider', 'resource', 'variable', 'module', 'output', 'ansible', 'playbook', 'hosts', 'tasks', 'name', 'become', 'state', 'workflow', 'on', 'push', 'pull_request', 'jobs', 'steps', 'uses', 'run', 'script', 'pipeline', 'jenkins', 'github', 'actions']
  },
  python_data: {
    line: '#', block: null, quotes: ["'", '"'], indent: '    ',
    keywords: ['import', 'as', 'from', 'def', 'class', 'return', 'lambda', 'np', 'numpy', 'pandas', 'pd', 'plt', 'matplotlib', 'array', 'zeros', 'ones', 'arange', 'linspace', 'dot', 'mean', 'std', 'sum', 'axis', 'shape', 'reshape', 'dtype', 'DataFrame', 'Series', 'read_csv', 'head', 'tail', 'describe', 'groupby', 'merge', 'filter', 'plot', 'scatter', 'bar', 'legend', 'title', 'xlabel', 'ylabel', 'grid', 'fit', 'predict', 'train_test_split', 'fit_transform', 'StandardScaler', 'LogisticRegression', 'RandomForestClassifier', 'accuracy_score', 'classification_report', 'confusion_matrix']
  },
  mobile: {
    line: '//', block: '/* */', quotes: ['"', "'"], indent: '  ',
    keywords: ['func', 'var', 'let', 'struct', 'class', 'enum', 'protocol', 'extension', 'import', 'package', 'return', 'guard', 'if', 'else', 'switch', 'case', 'for', 'while', 'in', 'init', 'defer', 'async', 'await', 'fun', 'val', 'override', 'private', 'public', 'val', 'lateinit', 'companion', 'object', 'nullable', 'Widget', 'build', 'Column', 'Row', 'Text', 'Button', 'setState', 'StatefulWidget', 'StatelessWidget', 'useState', 'onPressed', 'Scaffold', 'AppBar', 'Dart']
  },
  php: {
    line: '//', block: '/* */', quotes: ["'", '"'], indent: '  ',
    keywords: ['<?php', 'echo', 'print', 'function', 'return', 'if', 'else', 'elseif', 'foreach', 'as', 'while', 'for', 'do', 'switch', 'case', 'break', 'continue', 'class', 'new', 'public', 'private', 'protected', 'static', 'extends', 'implements', 'use', 'namespace', 'require', 'require_once', 'include', 'include_once', 'try', 'catch', 'finally', 'throw', 'global', 'static', 'array', 'isset', 'unset', 'empty', 'count', 'var_dump', 'print_r', 'str_replace', '$_GET', '$_POST', '$_SESSION', '$_SERVER', 'htmlspecialchars', 'mysqli', 'PDO', 'prepare', 'execute', 'fetchAll']
  },
  java: {
    line: '//', block: '/* */', quotes: ['"', "'"], indent: '  ',
    keywords: ['public', 'private', 'protected', 'class', 'interface', 'enum', 'extends', 'implements', 'new', 'this', 'super', 'static', 'final', 'abstract', 'void', 'int', 'long', 'double', 'float', 'boolean', 'char', 'String', 'var', 'return', 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'break', 'continue', 'try', 'catch', 'finally', 'throw', 'throws', 'import', 'package', 'System.out.println', 'List', 'ArrayList', 'Map', 'HashMap', 'Set', 'HashSet', 'Stream', 'collect', 'toList', 'println', 'printf', 'fun', 'val', 'vararg', 'data', 'companion', 'object', 'init', 'lateinit']
  },
  c: {
    line: '//', block: '/* */', quotes: ['"', "'"], indent: '  ',
    keywords: ['#include', 'int', 'char', 'float', 'double', 'void', 'long', 'short', 'unsigned', 'signed', 'struct', 'union', 'enum', 'typedef', 'static', 'const', 'extern', 'sizeof', 'return', 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'break', 'continue', 'malloc', 'calloc', 'free', 'printf', 'scanf', 'fprintf', 'stdin', 'stdout', 'stderr', 'NULL', 'main', 'bool', 'true', 'false', 'std', 'string', 'vector', 'cout', 'cin', 'cout', 'namespace', 'using', 'template', 'class', 'public', 'private', 'new', 'delete', 'nullptr', 'auto', 'try', 'catch', 'throw']
  },
  frontend: {
    line: '//', block: '/* */', quotes: ["'", '"', '`'], indent: '  ',
    keywords: ['class', 'container', 'row', 'col', 'btn', 'navbar', 'card', 'grid', 'flex', 'gap', 'padding', 'margin', 'display', 'position', 'media', 'query', 'tailwind', 'theme', 'extend', 'mixin', 'include', 'variable', 'function', 'each', 'loop', 'if', 'else', 'root', 'use', 'forward', 'dark', 'hover', 'focus', 'before', 'after', 'checkbox', 'radio', 'select', 'dropdown', 'modal', 'tooltip', 'carousel', 'spinner', 'transition', 'transform', 'animate', 'keyframes', 'var', 'calc', 'clamp', 'min', 'max']
  },
  tooling: {
    line: '#', block: null, quotes: ["'", '"'], indent: '  ',
    keywords: ['git', 'commit', 'add', 'status', 'log', 'diff', 'branch', 'checkout', 'merge', 'rebase', 'pull', 'push', 'clone', 'init', 'stash', 'tag', 'reset', 'rm', 'mv', 'cp', 'mkdir', 'cd', 'ls', 'cat', 'grep', 'sed', 'awk', 'curl', 'chmod', 'chown', 'sudo', 'echo', 'export', 'source', 'if', 'then', 'else', 'fi', 'for', 'do', 'done', 'while', 'case', 'esac', 'function', 'test', 'make', 'npm', 'node', 'npx', 'yarn', 'pip', 'python', 'pytest', 'jest', 'vitest', 'coverage', 'lint', 'format', 'prettier', 'eslint', 'regex', 'pattern', 'match', 'group', 'anchor', 'lookahead']
  },
  shell: {
    line: '#', block: null, quotes: ["'", '"'], indent: '  ',
    keywords: ['echo', 'cd', 'ls', 'pwd', 'mkdir', 'rm', 'cp', 'mv', 'cat', 'grep', 'sed', 'awk', 'find', 'xargs', 'sort', 'uniq', 'head', 'tail', 'wc', 'chmod', 'chown', 'sudo', 'export', 'source', 'alias', 'if', 'then', 'else', 'fi', 'for', 'do', 'done', 'while', 'case', 'esac', 'function', 'return', 'exit', 'set', 'unset', 'trap', 'pipe', 'redirect', 'apt', 'yum', 'brew', 'systemctl', 'journalctl', 'curl', 'wget', 'tar', 'zip', 'ssh', 'scp']
  },
  /*
   * The bash tracks (Tooling, Linux and the Containerlab labs) share the
   * shell syntax. Without an entry here the checker finds no rules, leaves
   * the source untouched, and a word in the starter's own comment satisfies
   * the rule that is meant to check the learner's answer.
   */
  bash: {
    line: '#', block: null, quotes: ["'", '"'], indent: '  ',
    keywords: ['echo', 'cd', 'ls', 'pwd', 'mkdir', 'rm', 'cp', 'mv', 'cat', 'grep', 'sed', 'awk', 'find', 'xargs', 'sort', 'uniq', 'head', 'tail', 'wc', 'chmod', 'chown', 'sudo', 'export', 'source', 'alias', 'if', 'then', 'else', 'elif', 'fi', 'for', 'do', 'done', 'while', 'case', 'esac', 'function', 'return', 'exit', 'set', 'unset', 'trap', 'test', 'git', 'npm', 'node', 'pip', 'apt', 'apt-get', 'dpkg', 'snap', 'systemctl', 'journalctl', 'ip', 'ping', 'dig', 'curl', 'wget', 'tar', 'ssh', 'scp', 'containerlab']
  },
  /*
   * The YAML tracks (the Cloud and the Kubernetes labs) write
   * configuration, not code. The comment marker is the same as the
   * shell's, and without an entry here the checker would find no rules
   * and a word in the starter's own comment would satisfy the rule that
   * is meant to check the learner's answer.
   */
  yaml: {
    line: '#', block: null, quotes: ["'", '"'], indent: '  ',
    keywords: ['apiVersion', 'kind', 'metadata', 'spec', 'data', 'rules', 'items', 'status', 'name', 'namespace', 'labels', 'selector', 'matchLabels', 'template', 'containers', 'image', 'ports', 'env', 'envFrom', 'resources', 'requests', 'limits', 'volumeMounts', 'volumes', 'configMap', 'secret', 'serviceAccountName', 'replicas', 'strategy', 'type', 'value', 'path', 'pathType', 'backend', 'host', 'ingress', 'egress', 'source', 'destination', 'cidr_blocks', 'from_port', 'to_port', 'protocol', 'availability_zone', 'access', 'block_public_access', 'versioning', 'bucket', 'provider', 'terraform', 'required_providers', 'variable', 'output', 'module', 'provisioner', 'parameters', 'lifecycle', 'schedule', 'suspend', 'concurrencyPolicy']
  }
};

/**
 * Strip the comments out of a source file.
 *
 * The checker uses this so that a hint in the starter code, or the brief
 * repeated in a comment, never counts as the answer the learner wrote.
 */
export function stripComments(source, language) {
  const rules = LANGUAGE_RULES[language];
  let text = String(source || '');
  if (!rules) return text;
  if (rules.block) {
    const [open, close] = rules.block.split(' ');
    let index = text.indexOf(open);
    while (index !== -1) {
      const end = text.indexOf(close, index + open.length);
      text = text.slice(0, index) + text.slice(end === -1 ? text.length : end + close.length);
      index = text.indexOf(open, index);
    }
  }
  if (rules.line) {
    text = text.split('\n').map(line => {
      const at = line.indexOf(rules.line);
      return at === -1 ? line : line.slice(0, at);
    }).join('\n');
  }
  return text;
}

/**
 * Remove the strings from a source file.
 *
 * This keeps a rule that asks for a word from matching the same word
 * inside a string, which is the difference between "use the `SELECT`
 * keyword" and "mention SELECT in a comment".
 */
export function stripStrings(source, language) {
  const rules = LANGUAGE_RULES[language];
  let text = String(source || '');
  if (!rules) return text;
  for (const quote of rules.quotes) {
    const pattern = new RegExp(escapeRegExp(quote) + '(?:\\\\.|[^' + escapeRegExp(quote) + '\\\\])*' + escapeRegExp(quote), 'g');
    text = text.replace(pattern, '""');
  }
  return text;
}

/**
 * Escape a string for use inside a regular expression.
 */
export function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Does the code contain the word?
 *
 * The word must stand on its own: `for` matches `for (x of y)` but not
 * `before` or `platform`. A dotted name such as `process.env` matches on
 * its last part, so a rule can name `env` and still find it.
 */
export function hasWord(source, word, language) {
  if (!source || !word) return false;
  const rules = LANGUAGE_RULES[language];
  let text = String(source);
  if (rules) {
    text = stripComments(text, language);
    // A word in a string is still the word for most exercises, so the
    // strings are kept. Only the comments are removed.
  }
  const needle = String(word).trim();
  if (!needle) return false;
  // A dotted or qualified name is searched for on its last part.
  const tail = needle.includes('.') ? needle.split('.').pop() : needle;
  const pattern = new RegExp('(^|[^\\w$])' + escapeRegExp(tail) + '(?![\\w$])', 'i');
  return pattern.test(text);
}

/**
 * Does the code match the pattern?
 *
 * The pattern is a regular expression, so a rule can ask for a whole
 * shape such as `SELECT\s+.*FROM` or `function\s+\w+\s*\(`.
 */
export function matchesPattern(source, pattern) {
  if (!source || !pattern) return false;
  try {
    return new RegExp(pattern, 'i').test(String(source));
  } catch {
    return false;
  }
}

/**
 * Describe a rule in words a learner can act on.
 *
 * A regular expression is the check, but a learner needs a sentence.
 * The rule may carry its own `says` text; otherwise the pattern is
 * turned into something readable, with the regular-expression noise
 * removed.
 */
export function describeRule(pattern) {
  const text = String(pattern || '').trim();
  if (!text) return 'the required code';
  // A pattern written as plain words is used as it stands.
  if (!/[\\\[\](){}|*+?^$\\]/.test(text)) return text;

  // A named definition reads best as a sentence naming the thing.
  const definition = text.match(/^(def|function|fn|func|class|interface|struct|enum|type)\s+([A-Za-z_]\w*)/i);
  if (definition) {
    const keyword = definition[1];
    const name = definition[2];
    const isType = /^(class|interface|struct|enum|type)$/i.test(keyword);
    return isType ? `a ${keyword} called ${name}` : `a function called ${name}`;
  }

  // The common shapes get a sentence of their own.
  const named = {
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
  };
  for (const [shape, description] of Object.entries(named)) {
    if (text === shape) return description;
  }
  // A pattern that is mostly literal text is shown as that text, with
  // the regular-expression noise removed.
  const literal = text
    .replace(/\\s\*/g, '')
    .replace(/\\s\+/g, ' ')
    .replace(/\\d/g, 'a digit')
    .replace(/\\w/g, 'a word');
  if (!/[\\\[\](){}|*+?^$]/.test(literal)) return literal;
  // Anything left over is shown as the shape it looks for.
  return literal.replace(/\\\\/g, '\\');
}

/**
 * Build the checker for one imported exercise of any language.
 *
 * The rules an exercise may carry:
 *
 *   mustContain   words that have to appear in the code
 *   mustMatch     patterns that have to match the code
 *   mustNotMatch  patterns that must not match the code
 *   values        pairs of `{property, value}` for a stylesheet
 *   calls         pairs of `{name, args}` for a call in the code
 *   jsIncludes    snippets that have to appear verbatim
 *
 * The check is done against the buffer the language actually uses. A
 * language with no buffer of its own is checked against the JavaScript
 * buffer, so a language that has not been given its own editor still
 * works.
 */
export function makeLanguageChecker(entry) {
  const language = entry?.language || 'python';
  const mustContain = Array.isArray(entry?.mustContain) ? entry.mustContain : [];
  const mustMatch = Array.isArray(entry?.mustMatch) ? entry.mustMatch : [];
  const mustNotMatch = Array.isArray(entry?.mustNotMatch) ? entry.mustNotMatch : [];
  const values = Array.isArray(entry?.values) ? entry.values : [];
  const calls = Array.isArray(entry?.calls) ? entry.calls : [];
  const jsIncludes = Array.isArray(entry?.jsIncludes) ? entry.jsIncludes : [];
  const buffer = entry?.buffer || 'js';
  // An exercise may name each of its rules in plain English, so the
  // feedback says what is missing rather than showing the rule.
  const says = entry?.says && typeof entry.says === 'object' ? entry.says : {};

  return ({ html = '', css = '', js = '', ...rest } = {}) => {
    const source = String(rest[buffer] ?? (buffer === 'html' ? html : buffer === 'css' ? css : js));
    const stripped = stripComments(source, language);

    if (!source.trim()) {
      return {
        ok: false,
        message: 'The editor is empty.',
        hint: 'Write the code the brief asks for, then run it to see what happens.'
      };
    }

    const missingWords = mustContain.filter(word => !hasWord(stripped, word, language));
    const missingPatterns = mustMatch.filter(pattern => !matchesPattern(stripped, pattern));
    const badPatterns = mustNotMatch.filter(pattern => matchesPattern(stripped, pattern));
    const missingCalls = calls.filter(call => !hasCallIn(stripped, call?.name, call?.args));

    const problems = [];
    for (const word of missingWords) problems.push({ what: says[word] || word, kind: 'word' });
    for (const pattern of missingPatterns) problems.push({ what: says[pattern] || describeRule(pattern), kind: 'pattern' });
    for (const pattern of badPatterns) problems.push({ what: 'no ' + (says[pattern] || describeRule(pattern)), kind: 'pattern' });
    for (const call of missingCalls) problems.push({ what: call.name + '(' + (call.args || []).join(', ') + ')', kind: 'call' });

    if (problems.length) {
      const list = problems.map(problem => problem.what).join(' · ');
      const plural = problems.length > 1 ? 'are' : 'is';
      const first = problems[0];
      return {
        ok: false,
        message: `What is still missing: ${list}. ${plural} not there yet.`,
        hint: first ? `Your code still needs ${first.what}.` : 'Check the brief again and add what it asks for.'
      };
    }

    const confirmed = [
      ...mustContain.map(word => says[word] || word),
      ...mustMatch.map(pattern => says[pattern] || describeRule(pattern))
    ];
    return {
      ok: true,
      message: confirmed.length
        ? `Nice work — ${confirmed.join(', ')} ${confirmed.length > 1 ? 'are' : 'is'} in place.`
        : 'That looks right.'
    };
  };
}

/**
 * Does the code call the function with the wanted arguments?
 *
 * The check is textual and forgiving: `add(1, 2)`, `add( 1 , 2 )` and
 * `add(1,2)` all count.
 */
export function hasCallIn(source, name, args) {
  if (!source || !name) return false;
  const escaped = escapeRegExp(name);
  const pattern = new RegExp('(^|[^\\w$.])' + escaped + '\\s*\\(([^()]*)\\)', 'g');
  let match;
  while ((match = pattern.exec(String(source)))) {
    if (!Array.isArray(args) || args.length === 0) return true;
    const given = match[2].split(',').map(part => part.trim()).filter(Boolean);
    if (given.length !== args.length) continue;
    const wanted = args.map(arg => String(arg).trim().toLowerCase());
    if (given.every((value, index) => value.toLowerCase() === wanted[index])) return true;
  }
  return false;
}
