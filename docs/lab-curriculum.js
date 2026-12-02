import { makeLanguageChecker } from './lab-checker.js';

// Deployments stamp the module import and the offline precache with the same revision.
const curriculumRevision = new URL(import.meta.url).searchParams.get('v');

/**
 * The imported Codédex curriculum.
 *
 * The `html-101` and `css-101` courses are MIT licensed, so their exercise
 * briefs and starters ship with the site. `docs/data/lab-curriculum.json`
 * holds them; this module turns each entry into a runnable lab exercise
 * with a real checker.
 *
 * The checkers are deliberately simple and mechanical: they look for the
 * elements or properties the exercise is about. That is enough to catch a
 * blank editor and to give a specific hint when something is missing,
 * without pretending to grade design work.
 *
 * House rules: every DOM access happens inside the init body; the helpers
 * below are pure so they can be tested under node.
 */

/** Where the imported curriculum lives. */
export const CURRICULUM_URL = './data/lab-curriculum.json';

/** The other imported curriculum file, holding the w3schools topic lessons. */
export const CURRICULUM_URLS = ['./data/lab-curriculum.json', './data/lab-course-w3.json'];

/**
 * The curriculum files for the other tracks.
 *
 * Each entry is a track id and the file that holds its exercises. A file
 * that cannot be read leaves that track with no imported exercises; it
 * never stops another track from loading.
 */
export const TRACK_CURRICULUM = {
  'ml-engineering': './data/lab-track-ml-engineering.json',
  'llm-engineering': './data/lab-track-llm-engineering.json',
  networking: './data/lab-track-networking.json',
  support: './data/lab-track-support.json',
  sql: './data/lab-track-sql.json',
  typescript: './data/lab-track-typescript.json',
  node: './data/lab-track-node.json',
  react: './data/lab-track-react.json',
  django: './data/lab-track-django.json',
  devops: './data/lab-track-devops.json',
  python: './data/lab-track-python.json',
  mobile: './data/lab-track-mobile.json',
  php: './data/lab-track-php.json',
  java: './data/lab-track-java.json',
  'systems-c': './data/lab-track-systems-c.json',
  frontend: './data/lab-track-frontend.json',
  tooling: './data/lab-track-tooling.json',
  linux: './data/lab-track-linux.json',
  cloudflare: './data/lab-track-cloudflare.json',
  'data-engineering': './data/lab-track-data-engineering.json',
  cloud: './data/lab-track-cloud.json',
  kubernetes: './data/lab-track-kubernetes.json',
  security: './data/lab-track-security.json'
};

/** The key used to remember which imported courses have been loaded. */
export const CURRICULUM_KEY = 'imon-lab-curriculum-v1';

/**
 * Does the text contain the tag?
 *
 * Self-closing and void tags are matched too, so `<img>` counts even
 * though it has no closing tag. Text inside a comment is ignored, so a
 * placeholder like `<!-- write your <h1> here -->` does not count as a
 * heading.
 */
export function hasTag(text, tag) {
  if (!text || !tag) return false;
  const name = String(tag).replace(/[^a-z0-9]/gi, '');
  if (!name) return false;
  return countTag(text, tag) > 0;
}

/**
 * How many times does the tag appear outside a comment?
 */
export function countTag(text, tag) {
  if (!text || !tag) return 0;
  const name = String(tag).replace(/[^a-z0-9]/gi, '');
  if (!name) return 0;
  const stripped = String(text).replace(/<!--[\s\S]*?-->/g, '');
  const matches = stripped.match(new RegExp('<' + name + '\\b', 'gi'));
  return matches ? matches.length : 0;
}

/**
 * Escape a string for use inside a regular expression.
 */
function escapePattern(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Does the stylesheet use the property?
 *
 * The check looks for `property:` anywhere, so a shorthand is accepted
 * when it covers the property — `margin` covers `margin-top`, and
 * `padding` covers `padding-left`.
 *
 * A requirement that is not a property name at all is matched as a
 * plain piece of CSS instead: an at-rule such as `@media`, a function
 * such as `var(`, a pseudo-class such as `:hover`, or a unit such as
 * `rem`. Those are written the way they appear in a stylesheet, not
 * followed by a colon.
 */
export function hasProperty(css, property) {
  if (!css || !property) return false;
  const name = String(property).trim().toLowerCase();
  if (!name) return false;
  // An at-rule, a function or a pseudo-class is written as it stands.
  if (name.startsWith('@') || name.startsWith(':') || name.includes('(')) {
    return new RegExp(escapePattern(name), 'i').test(css);
  }
  // The property written exactly: `margin:` or `margin-top:`.
  if (new RegExp('(^|[^-\\w])' + escapePattern(name) + '\\s*:', 'i').test(css)) return true;
  // A longer property that starts with the wanted one also sets it:
  // `margin-top: 4px` sets the margin.
  if (new RegExp('(^|[^-\\w])' + escapePattern(name) + '-[a-z]+\\s*:', 'i').test(css)) return true;
  // A shorthand that covers the wanted property: `margin: 0` sets
  // `margin-top`.
  if (name.includes('-')) {
    const shorthand = name.split('-')[0];
    if (new RegExp('(^|[^-\\w])' + escapePattern(shorthand) + '\\s*:', 'i').test(css)) return true;
  }
  // A unit is not a property on its own. It counts when it is used as
  // the value of a declaration: `font-size: 1rem` uses `rem`.
  if (/^[a-z]+$/.test(name) && /^(px|em|rem|vh|vw|vmin|vmax|ch|ex|pt|pc|cm|mm|in|q|fr|deg|rad|turn|s|ms|hz|khz)$/.test(name)) {
    return new RegExp('\\d(?:\\.\\d+)?' + escapePattern(name) + '\\b', 'i').test(css);
  }
  return false;
}

/**
 * Does the stylesheet use the selector?
 *
 * A selector can be a tag, an id, a class or a compound like `#post-list > li`.
 * The check is a plain text test on the selector side of the rule.
 */
export function hasSelector(css, selector) {
  if (!css || !selector) return false;
  const needle = String(selector).trim().toLowerCase();
  if (!needle) return false;
  if (needle.startsWith('#')) return new RegExp('#' + needle.slice(1) + '\\b', 'i').test(css);
  if (needle.startsWith('.')) return new RegExp('\\.' + needle.slice(1) + '\\b', 'i').test(css);
  return new RegExp('(^|[^\\w-])' + needle + '\\b', 'i').test(css);
}

/**
 * Does the stylesheet declare the property with the wanted value?
 *
 * The value may be a plain string (`center`), a unit value (`20px`), or
 * a number. The comparison ignores case and surrounding whitespace, so
 * `Center` matches `center` and `20PX` matches `20px`.
 */
export function hasPropertyValue(css, property, value) {
  if (!css || !property || value === undefined || value === null) return false;
  const name = String(property).trim().toLowerCase();
  const wanted = String(value).trim().toLowerCase();
  if (!name || !wanted) return false;
  const pattern = new RegExp('(^|[^-\\w])' + escapePattern(name) + '\\s*:\\s*([^;{}]+)', 'i');
  const match = String(css).match(pattern);
  if (!match) return false;
  const declared = match[2].trim().toLowerCase();
  if (declared === wanted) return true;
  // A shorthand lists several values; the wanted one may be one of them.
  if (declared.includes(' ')) {
    return declared.split(/\s+/).includes(wanted);
  }
  return false;
}

/**
 * Strip the comments out of a JavaScript source.
 *
 * The checker uses this so a hint in the starter code never counts as
 * the answer the learner typed.
 */
export function stripJsComments(source) {
  return String(source || '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/[^\n]*/g, '');
}

/**
 * Does the JavaScript call the function with the wanted arguments?
 *
 * The check is textual and forgiving: `add(1, 2)`, `add( 1 , 2 )` and
 * `add(1,2)` all count. It matches the call name and then the argument
 * list, so it does not confuse a declaration with a call.
 */
export function hasCall(source, name, args) {
  if (!source || !name) return false;
  const code = stripJsComments(source);
  const escaped = String(name).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp('(^|[^\\w$.])' + escaped + '\\s*\\(([^()]*)\\)', 'g');
  let match;
  while ((match = pattern.exec(code))) {
    if (!Array.isArray(args) || args.length === 0) return true;
    const given = match[2].split(',').map(part => part.trim()).filter(Boolean);
    if (given.length !== args.length) continue;
    const wanted = args.map(arg => String(arg).trim().toLowerCase());
    if (given.every((value, index) => value.toLowerCase() === wanted[index])) return true;
  }
  return false;
}

/**
 * Build the checker for one imported exercise.
 *
 * The result is a pure function of the editor buffers, exactly like the
 * hand-written exercises in `lab.js`.
 *
 * An exercise may carry three extra shapes beyond the flat requirement
 * list:
 *
 *   values     — pairs of `{property, value}`; the property has to be
 *                declared with that exact value.
 *   calls      — pairs of `{name, args}`; the function has to be called
 *                with those arguments.
 *   jsIncludes — snippets that have to appear in the JavaScript file.
 */
export function makeChecker(entry) {
  const requirements = Array.isArray(entry?.requirements) ? entry.requirements : [];
  const forbidden = Array.isArray(entry?.forbidden) ? entry.forbidden : [];
  const values = Array.isArray(entry?.values) ? entry.values : [];
  const calls = Array.isArray(entry?.calls) ? entry.calls : [];
  const jsIncludes = Array.isArray(entry?.jsIncludes) ? entry.jsIncludes : [];
  const language = entry?.language || 'html';

  if (entry?.freeform) {
    return ({ html = '', css = '', js = '' } = {}) => {
      const size = html.trim().length + css.trim().length + js.trim().length;
      if (size < 40) {
        return {
          ok: false,
          message: 'This one is yours to design. There is no wrong answer, but the page is still empty.',
          hint: 'Look at the preview, then change the markup until it looks the way you want.'
        };
      }
      return { ok: true, message: 'That is your design. Freeform exercises are graded on your own taste.' };
    };
  }

  return ({ html = '', css = '', js = '' } = {}) => {
    const source = language === 'css' ? css : language === 'js' ? js : html;
    if (!source.trim()) {
      return { ok: false, message: `The ${language} editor is empty.`, hint: 'Write some code and run it to see what happens.' };
    }

    for (const bad of forbidden) {
      if (language === 'html') {
        if (hasTag(source, bad)) {
          return { ok: false, message: `The <${bad}> element should not be here.`, hint: `Remove the <${bad}> element.` };
        }
      } else if (new RegExp('(^|[^\\w.])' + bad + '\\s*\\(', 'i').test(source)) {
        return { ok: false, message: `Do not use ${bad}(). It runs code you have not written.`, hint: `Use an explicit operation instead of ${bad}().` };
      }
    }

    const missing = [];
    for (const requirement of requirements) {
      let found;
      if (language === 'css') {
        // A bare word is a property; anything with a dot or hash is a
        // selector.
        found = /^[.#]/.test(requirement) || /[ >+~]/.test(requirement)
          ? hasSelector(css, requirement)
          : hasProperty(css, requirement);
      } else if (language === 'js') {
        // Comments are stripped first, so the hint in the starter code
        // never counts as the answer.
        const code = stripJsComments(source);
        const escaped = requirement.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        found = new RegExp('(^|[^\\w$])' + escaped + '(?![\\w$])', 'i').test(code);
      } else {
        found = hasTag(source, requirement);
      }
      if (!found) missing.push(requirement);
    }

    const wrongValues = [];
    for (const rule of values) {
      if (!rule?.property) continue;
      if (!hasPropertyValue(css, rule.property, rule.value)) wrongValues.push(rule);
    }

    const missingCalls = [];
    for (const call of calls) {
      if (!call?.name) continue;
      if (!hasCall(js, call.name, call.args)) missingCalls.push(call);
    }

    const missingSnippets = [];
    for (const snippet of jsIncludes) {
      if (!snippet) continue;
      if (!stripJsComments(js).includes(String(snippet))) missingSnippets.push(snippet);
    }

    if (!missing.length && !wrongValues.length && !missingCalls.length && !missingSnippets.length &&
        entry.id?.startsWith('mdn-spending-') && typeof document !== 'undefined') {
      const template = document.createElement('template');
      template.innerHTML = html;
      const table = template.content.querySelector('table');
      const headers = [...(table?.tHead?.rows[0]?.cells || [])];
      const namedHeaders = ['Purchase', 'Location', 'Date', 'Evaluation', 'Cost (€)'];
      const hasHeaders = headers.length === namedHeaders.length && headers.every((cell, i) =>
        cell.tagName === 'TH' && cell.textContent.trim().toLowerCase() === namedHeaders[i].toLowerCase());
      const completed = {
        'mdn-spending-caption': Boolean(table?.caption?.textContent.trim()),
        'mdn-spending-headers': hasHeaders,
        'mdn-spending-sections': hasHeaders && table.tBodies[0]?.rows.length === 4 && table.tFoot?.rows[0]?.cells[1]?.textContent.trim() === '118'
      };
      if (!completed[entry.id]) return {ok:false, message:'The table structure is still incomplete.', hint:entry.brief};
    }

    const problems = [];
    if (missing.length) {
      problems.push(missing.map(item => (language === 'html' ? `<${item}>` : item)).join(', '));
    }
    for (const rule of wrongValues) {
      problems.push(`${rule.property}: ${rule.value}`);
    }
    for (const call of missingCalls) {
      problems.push(`${call.name}(${(call.args || []).join(', ')})`);
    }
    for (const snippet of missingSnippets) {
      problems.push(snippet);
    }

    if (problems.length) {
      const list = problems.join(' · ');
      const plural = problems.length > 1 ? 'are' : 'is';
      const first = missing[0];
      const hint = first
        ? (language === 'html'
            ? `Add a <${first}> element to the page.`
            : language === 'js'
              ? `Your code needs to use ${first}.`
              : `Add ${first} to the stylesheet.`)
        : wrongValues.length
          ? `Set ${wrongValues[0].property} to ${wrongValues[0].value}.`
          : missingCalls.length
            ? `Call ${missingCalls[0].name} with the arguments the brief names.`
            : `Your code is missing: ${missingSnippets[0]}`;
      return { ok: false, message: `What is still missing: ${list}. ${plural} not there yet.`, hint };
    }

    const confirmed = [...requirements, ...values.map(rule => `${rule.property}: ${rule.value}`), ...calls.map(call => call.name)];
    return { ok: true, message: `Nice work — ${confirmed.join(', ')} ${confirmed.length > 1 ? 'are' : 'is'} in place.` };
  };
}

/**
 * The opening sentence of a brief, used as a lesson title.
 *
 * A brief usually starts by naming the thing to do, so its first
 * sentence makes a good title. The sentence is trimmed to a sensible
 * length so the lesson list stays readable.
 */
export function firstSentence(brief) {
  const text = String(brief || '').trim();
  if (!text) return '';
  const stop = text.search(/[.!?](\s|$)/);
  let sentence = stop > 0 ? text.slice(0, stop) : text;
  if (sentence.length > 70) {
    const cut = sentence.lastIndexOf(' ', 70);
    sentence = cut > 30 ? sentence.slice(0, cut) : sentence.slice(0, 70);
    sentence += '…';
  }
  return sentence;
}

/**
 * Turn one raw curriculum entry into a lab exercise.
 *
 * Returns null for an entry that is missing the fields the lab needs, so
 * one bad row can never break the page.
 */
export function toExercise(entry) {
  if (!entry || typeof entry !== 'object') return null;
  if (typeof entry.id !== 'string' || !entry.id) return null;
  const brief = typeof entry.brief === 'string' ? entry.brief : '';
  // A title is required. When the data file leaves it out, the opening
  // of the brief becomes the title, so the lesson list reads as a list of
  // things to do rather than a list of paragraphs.
  const title = typeof entry.title === 'string' && entry.title ? entry.title : firstSentence(brief);
  if (!title) return null;
  const starter = entry.starter && typeof entry.starter === 'object' ? entry.starter : {};
  // The three web languages have their own checker, which reads tags,
  // properties and APIs. Every other language uses the language-agnostic
  // checker, which reads `mustContain`, `mustMatch` and `mustNotMatch`.
  //
  // `js` is the ambiguous one. In the Code Lab it is the JavaScript tab
  // of an HTML exercise, checked by the web rules. In a track that
  // teaches JavaScript on its own — the Cloudflare track writes Workers
  // in it — the exercise carries the language rules instead. So the
  // checker is chosen by which rules the exercise actually has, not by
  // the name of the language alone.
  const language = typeof entry.language === 'string' && entry.language ? entry.language : 'html';
  const hasLanguageRules = Array.isArray(entry?.mustContain) && entry.mustContain.length > 0;
  const usesWebRules = (language === 'html' || language === 'css' || language === 'js') && !hasLanguageRules;
  const buffer = entry.buffer || (usesWebRules ? language : 'js');
  const primary = usesWebRules ? makeChecker(entry) : makeLanguageChecker(entry);
  const patterns = usesWebRules && entry.mustMatch?.length
    ? makeLanguageChecker({ language, buffer, mustMatch: entry.mustMatch, says: entry.says })
    : null;
  return {
    id: entry.id,
    buffer,
    language,
    title,
    chapter: typeof entry.chapter === 'string' && entry.chapter ? entry.chapter : 'Imported',
    xp: Number.isFinite(entry.xp) && entry.xp > 0 ? Math.floor(entry.xp) : 20,
    brief: brief || 'Complete the exercise.',
    starter: {
      html: typeof starter.html === 'string' ? starter.html : '',
      css: typeof starter.css === 'string' ? starter.css : '',
      js: typeof starter.js === 'string' ? starter.js : ''
    },
    solution: typeof entry.solution === 'string' ? entry.solution : '',
    check: patterns ? buffers => {
      const result = primary(buffers);
      return result.ok ? patterns(buffers) : result;
    } : primary,
    // The requirements name the tags, properties and APIs the exercise is
    // about. They drive the notes panel and the documentation lookup, so
    // they have to survive the import.
    requirements: Array.isArray(entry.requirements)
      ? entry.requirements.filter(item => typeof item === 'string' && item.trim())
      : [],
    values: Array.isArray(entry.values)
      ? entry.values.filter(rule => rule && typeof rule.property === 'string')
      : [],
    calls: Array.isArray(entry.calls)
      ? entry.calls.filter(call => call && typeof call.name === 'string')
      : [],
    jsIncludes: Array.isArray(entry.jsIncludes)
      ? entry.jsIncludes.filter(item => typeof item === 'string' && item.trim())
      : [],
    mustContain: Array.isArray(entry.mustContain)
      ? entry.mustContain.filter(item => typeof item === 'string' && item.trim())
      : [],
    mustMatch: Array.isArray(entry.mustMatch)
      ? entry.mustMatch.filter(item => typeof item === 'string' && item.trim())
      : [],
    mustNotMatch: Array.isArray(entry.mustNotMatch)
      ? entry.mustNotMatch.filter(item => typeof item === 'string' && item.trim())
      : [],
    // The exercise may name each of its rules in plain English, so the
    // feedback says what is missing rather than showing the rule.
    says: entry.says && typeof entry.says === 'object' && !Array.isArray(entry.says)
      ? Object.fromEntries(
          Object.entries(entry.says).filter(([, text]) => typeof text === 'string' && text.trim())
        )
      : {},
    origin: typeof entry.origin === 'string' ? entry.origin : '',
    source: typeof entry.source === 'string' ? entry.source : ''
  };
}

/**
 * Turn the whole curriculum payload into exercises.
 *
 * Entries that cannot be converted are skipped, so the count that comes
 * back may be smaller than the count that went in.
 */
export function toExercises(payload) {
  const list = Array.isArray(payload?.exercises) ? payload.exercises : [];
  const out = [];
  for (const entry of list) {
    const exercise = toExercise(entry);
    if (exercise) out.push(exercise);
  }
  return out;
}

/**
 * Find imported practice that repeats the same brief and grading requirements.
 * Keep both exercise IDs so existing links and saved progress still work.
 */
export function repeatedExercises(exercises) {
  const originals = new Map();
  const repeated = new Map();
  for (const exercise of exercises) {
    if (!exercise.origin || !exercise.mustMatch.length) continue;
    const key = JSON.stringify([
      exercise.brief.trim().toLowerCase(), exercise.language,
      exercise.requirements, exercise.values, exercise.calls, exercise.jsIncludes,
      exercise.mustContain, exercise.mustMatch, exercise.mustNotMatch, exercise.solution
    ]);
    const original = originals.get(key);
    if (original) repeated.set(exercise.id, original);
    else originals.set(key, exercise);
  }
  return repeated;
}

/**
 * Load the curriculum.
 *
 * The course is split across two data files: the Codédex lessons and the
 * w3schools-topic lessons. Both are read, and one failing does not stop
 * the other from loading.
 *
 * Returns `{ exercises, source, license }`. When a file cannot be read
 * its exercises are simply absent, so the lab keeps the courses it does
 * have and the caller never has to special-case a failure.
 */
export async function loadCurriculum(fetchImpl = globalThis.fetch, urls = CURRICULUM_URLS) {
  const exercises = [];
  const sources = [];
  const licenses = [];
  for (const url of urls) {
    try {
      const requestUrl = curriculumRevision && url.startsWith('./data/')
        ? url + (url.includes('?') ? '&' : '?') + 'v=' + encodeURIComponent(curriculumRevision)
        : url;
      const response = await fetchImpl(requestUrl, { cache: 'no-cache' });
      if (!response?.ok) continue;
      const payload = await response.json();
      exercises.push(...toExercises(payload));
      if (typeof payload?.source === 'string' && payload.source) sources.push(payload.source);
      if (typeof payload?.license === 'string' && payload.license && !licenses.includes(payload.license)) {
        licenses.push(payload.license);
      }
    } catch {
      // A file that cannot be read is skipped; the other one still loads.
    }
  }
  return { exercises, source: sources.join(' · '), license: licenses.join(' · ') };
}

/**
 * Load the curriculum for one track.
 *
 * A track that has no data file of its own falls back to the shared
 * Code Lab files, so the Code Lab keeps working and a new track works
 * the moment its file is written.
 *
 * Only the Code Lab may borrow the shared files. The other workbenches
 * keep their exercises in their own pages — the AI Lab and the Systems
 * Lab hold their models in JavaScript, not in a data file — so a track
 * without a file of its own simply has no lessons here rather than
 * showing the Code Lab's HTML and CSS exercises under the wrong name.
 */
export async function loadTrackCurriculum(track, fetchImpl = globalThis.fetch) {
  const url = TRACK_CURRICULUM[track];
  const urls = url ? [url] : track === 'code' ? CURRICULUM_URLS : [];
  const result = await loadCurriculum(fetchImpl, urls);
  return { ...result, track, url: url || (urls.length ? urls[0] : null) };
}
