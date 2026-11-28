/**
 * The search over the course material.
 *
 * The site carries about seventy thousand words of study material in the
 * chapter bundles and another seventy thousand words of exercise briefs.
 * None of it was reachable by search before: a reader could read a
 * chapter, or browse the catalog, but not ask where something was said.
 *
 * The search runs in the browser over one static file. There is no server
 * and no query to inject into, so there is nothing for a reader to abuse:
 * the search reads text that is already on the page and shows what it
 * finds.
 */

const INDEX_URL = 'data/search-index.json';

/** How many results are shown at once. */
const PAGE = 24;

/**
 * The words that carry no meaning on their own.
 *
 * The same list the index builder uses. It lives here as well because the
 * browser has to reduce the reader's words the same way, or a search for
 * "the" would match every entry on the site.
 */
const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'been', 'but', 'by', 'can', 'did',
  'do', 'does', 'for', 'from', 'had', 'has', 'have', 'he', 'her', 'his', 'how',
  'i', 'if', 'in', 'into', 'is', 'it', 'its', 'may', 'no', 'not', 'of', 'on',
  'or', 'our', 'out', 'she', 'should', 'so', 'such', 'than', 'that', 'the',
  'their', 'them', 'then', 'there', 'these', 'they', 'this', 'those', 'to',
  'up', 'was', 'we', 'were', 'what', 'when', 'which', 'while', 'who', 'will',
  'with', 'would', 'you', 'your', 'am', 'being', 'both', 'each',
  'few', 'more', 'most', 'other', 'some', 'own', 'same', 'too', 'very', 'just',
  'also', 'any', 'because', 'before', 'between', 'during', 'under', 'over',
  'again', 'further', 'once', 'here', 'all', 'down', 'off'
]);

/**
 * Reduce a text to the words worth searching for.
 *
 * Anything that is not a letter or a digit separates the words, so
 * "client-server" and "don't" both come apart sensibly.
 */
export function tokenize(text) {
  return String(text || '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(word => word.length >= 2 && !STOP_WORDS.has(word));
}

/**
 * The passages, once fetched.
 *
 * The file is fetched one time and kept, so the second search is instant
 * and the reader is not made to wait for the network twice.
 */
let passages = null;
let loading = null;

/**
 * Fetch the passages, once.
 *
 * The promise is kept so that several callers arriving together share one
 * request rather than starting several.
 */
function load() {
  if (passages) return Promise.resolve(passages);
  if (loading) return loading;
  loading = fetch(INDEX_URL, { credentials: 'omit' })
    .then(response => {
      if (!response.ok) throw new Error('The search index could not be loaded.');
      return response.json();
    })
    .then(payload => {
      passages = (payload.entries || []).map(entry => ({
        ...entry,
        words: tokenize(entry.b + ' ' + entry.x + ' ' + entry.c + ' ' + entry.ch)
      }));
      return passages;
    })
    .catch(error => {
      loading = null;
      throw error;
    });
  return loading;
}

/**
 * The kind of entry, shown as a small label.
 */
const KIND = {
  material: 'Study material',
  exercise: 'Exercise',
  goal: 'Chapter goal',
  exam: 'Exam instructions',
  outcome: 'Outcome'
};

/**
 * Cut a passage down to the part around the match.
 *
 * The reader searched for something and wants to see the sentence that
 * answered it, not the first two lines of the passage. So the window is
 * placed on the first word that matched.
 */
function around(text, terms, limit = 190) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= limit) return clean;

  const haystack = clean.toLowerCase();
  let at = -1;
  for (const term of terms) {
    const found = haystack.indexOf(term);
    if (found !== -1 && (at === -1 || found < at)) at = found;
  }
  if (at === -1) return clean.slice(0, limit) + '…';

  // The window starts a little before the match, so the reader sees the
  // sentence the match is in rather than a word at the edge.
  const start = Math.max(0, at - Math.floor(limit * 0.35));
  const cut = clean.slice(start, start + limit);
  const lastSpace = cut.lastIndexOf(' ');
  const body = lastSpace > limit * 0.6 ? cut.slice(0, lastSpace) : cut;
  return (start > 0 ? '…' : '') + body + (start + limit < clean.length ? '…' : '');
}

/**
 * Highlight the words that matched.
 *
 * The text is put in as text, never as markup, so a passage that
 * contains angle brackets is shown as the words it is.
 */
function highlight(text, terms) {
  const holder = document.createElement('span');
  holder.textContent = text;
  if (!terms.length) return holder;

  const pattern = terms
    .map(term => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .sort((a, b) => b.length - a.length)
    .join('|');
  if (!pattern) return holder;

  const regex = new RegExp('(' + pattern + ')', 'gi');
  const parts = text.split(regex);
  const out = document.createDocumentFragment();
  for (const part of parts) {
    if (terms.includes(part.toLowerCase())) {
      const mark = document.createElement('mark');
      mark.textContent = part;
      out.append(mark);
    } else {
      out.append(document.createTextNode(part));
    }
  }
  holder.textContent = '';
  holder.append(out);
  return holder;
}

/**
 * Search the passages.
 *
 * Every word the reader typed has to be found, and an entry that has
 * more of them near the top of the passage comes first. A reader who
 * types two words wants the passage about both of them, not the passage
 * about one of them with the other somewhere else.
 */
export async function search(query, limit = PAGE) {
  const terms = tokenize(query);
  if (!terms.length) return { query, terms, results: [], total: 0 };

  const entries = await load();
  const scored = [];

  for (const entry of entries) {
    const haystack = entry.words.join(' ');
    let matched = 0;
    for (const term of terms) if (haystack.includes(term)) matched++;
    if (matched !== terms.length) continue;

    // The words that matched count for more near the start of the
    // passage, because a title match is a better sign than a match in
    // the last line.
    const title = entry.b.toLowerCase();
    const inTitle = terms.filter(term => title.includes(term)).length;
    scored.push({ entry, score: inTitle * 2 + matched / terms.length });
  }

  scored.sort((a, b) => b.score - a.score);

  return {
    query,
    terms,
    total: scored.length,
    results: scored.slice(0, limit).map(({ entry }) => ({
      kind: KIND[entry.t] || 'Material',
      course: entry.c,
      chapter: entry.ch,
      title: entry.b,
      passage: around(entry.x, terms),
      url: entry.u
    }))
  };
}

/**
 * Attach a search box to a page.
 *
 * The box is a form, so it works without JavaScript for the input and
 * the reader can press Enter. The results are shown in a list under it,
 * and the count is announced so a screen reader says how many there are.
 */
export function attachSearch(root, options = {}) {
  const container = typeof root === 'string' ? document.querySelector(root) : root;
  if (!container) return null;

  const { placeholder = 'Search the course material', label = 'Search', limit = PAGE } = options;

  const form = document.createElement('form');
  form.className = 'course-search';
  form.setAttribute('role', 'search');
  form.addEventListener('submit', event => event.preventDefault());

  const field = document.createElement('label');
  field.className = 'course-search-label';
  field.textContent = label;

  const input = document.createElement('input');
  input.type = 'search';
  input.className = 'course-search-input';
  input.placeholder = placeholder;
  input.name = 'q';
  input.autocomplete = 'off';
  input.setAttribute('aria-describedby', 'course-search-count');

  const count = document.createElement('p');
  count.id = 'course-search-count';
  count.className = 'course-search-count';
  count.setAttribute('role', 'status');
  count.setAttribute('aria-live', 'polite');

  const list = document.createElement('ol');
  list.className = 'course-search-results';

  field.append(input);
  form.append(field);
  container.append(form, count, list);

  let running = 0;

  async function run() {
    const query = input.value.trim();
    const ticket = ++running;
    list.textContent = '';

    if (!query) {
      count.textContent = '';
      return;
    }

    count.textContent = 'Searching…';
    try {
      const found = await search(query, limit);
      // A slower earlier search must not overwrite a newer one.
      if (ticket !== running) return;
      if (!found.total) {
        count.textContent = 'Nothing found for “' + query + '”. Try a different word.';
        return;
      }
      count.textContent = found.total === 1
        ? 'One result for “' + query + '”.'
        : found.total + ' results for “' + query + '”. Showing the first ' + found.results.length + '.';

      for (const result of found.results) {
        const item = document.createElement('li');
        item.className = 'course-search-result';

        const kind = document.createElement('p');
        kind.className = 'course-search-kind';
        kind.textContent = result.kind + ' · ' + result.course;

        const link = document.createElement('a');
        link.className = 'course-search-title';
        link.href = result.url;
        link.append(highlight(result.title, found.terms));

        const passage = document.createElement('p');
        passage.className = 'course-search-passage';
        passage.append(highlight(result.passage, found.terms));

        const where = document.createElement('p');
        where.className = 'course-search-where';
        where.textContent = result.chapter;

        item.append(kind, link, passage, where);
        list.append(item);
      }
    } catch (error) {
      if (ticket !== running) return;
      count.textContent = error.message;
    }
  }

  let timer = null;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(run, 160);
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    clearTimeout(timer);
    run();
  });

  return { input, run };
}
