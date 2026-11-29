/**
 * Turning imported markdown into a chapter.
 *
 * The site's chapters have a shape: a goal, a list of study material
 * where each entry carries a title, a body and an example, the exam
 * instructions and the outcome. Upstream material is markdown of a
 * different shape — headings, paragraphs, lists, fenced code — so
 * something has to read one and write the other.
 *
 * The transform is deliberately conservative. It keeps the words the
 * author wrote and the code they wrote, and it does not invent
 * anything: a chapter with no example in it gets no example, and a
 * chapter whose headings are too thin to teach from is refused rather
 * than padded.
 */

/**
 * The shortcodes and comments a documentation site puts in its files.
 *
 * The Kubernetes documentation is written for Hugo, and its markdown
 * carries Hugo's marks: `{{% heading "prerequisites" %}}` where a
 * heading belongs, `{{< include "task-tutorial-prereqs.md" >}}` where
 * another file's text belongs, and `<!-- overview -->` where a
 * section begins. None of that is prose, and a chapter whose body
 * reads "{{% code %}}" teaches the reader nothing about Kubernetes.
 *
 * The marks are removed rather than resolved. A shortcode that pulls
 * in another file is dropped, because the pipeline does not fetch that
 * file and a half-resolved shortcode is worse than none; the material
 * around it still stands.
 */
function stripSiteMarks(text) {
  return String(text || '')
    // A shortcode with a body: `{{% code_sample file="x" %}} … {{% /code_sample %}}`.
    // The body is kept — it is the example — and the marks are dropped.
    .replace(/\{%[-\s]*\/[a-z_]+[-\s]*%\}/g, '')
    .replace(/\{%[-\s]*[a-z_]+[^%]*%\}/g, '')
    // A shortcode that includes another file.
    .replace(/\{\{<\s*[a-z_]+[^>]*>\}\}/g, '')
    // An HTML comment, which in these documents marks a section.
    .replace(/<!--[\s\S]*?-->/g, '')
    // The reference-style link definitions, which are not prose.
    .replace(/^\s*\[[^\]]+\]:\s+\S+.*$/gm, '')
    // The anchor a heading carries in these documents: `{#the-anchor}`.
    // It is the heading's own address on the upstream site and says
    // nothing to a reader.
    .replace(/\s*\{#[^}]*\}/g, '');
}

/**
 * The front matter a source may put at the top of a file.
 *
 * It is stripped before anything else, because a leading `---` block
 * is metadata rather than content, and a chapter should not open with
 * a YAML fence.
 */
function stripFrontMatter(text) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text);
  if (!match) return { text, front: {} };
  const front = {};
  for (const line of match[1].split(/\r?\n/)) {
    const pair = /^([A-Za-z0-9_-]+)\s*:\s*(.*)$/.exec(line);
    if (pair) front[pair[1].trim().toLowerCase()] = pair[2].trim().replace(/^['"]|['"]$/g, '');
  }
  return { text: text.slice(match[0].length), front };
}

/**
 * The blocks a markdown file is read as.
 *
 * The parser is small on purpose. It handles the shapes that actually
 * appear in course material — headings, paragraphs, fenced code,
 * lists, blockquotes, tables — and treats anything else as a
 * paragraph, which is the safe reading.
 */
export function parseMarkdown(text) {
  const { text: body, front } = stripFrontMatter(String(text || ''));
  const lines = stripSiteMarks(body).split(/\r?\n/);
  const blocks = [];
  let paragraph = [];
  let list = [];
  let quote = [];
  let fence = null;
  let fenceLines = [];
  let table = [];

  const flushParagraph = () => {
    if (!paragraph.length) return;
    blocks.push({ type: 'paragraph', text: paragraph.join(' ').trim() });
    paragraph = [];
  };
  const flushList = () => {
    if (!list.length) return;
    blocks.push({ type: 'list', items: list.slice() });
    list = [];
  };
  const flushQuote = () => {
    if (!quote.length) return;
    blocks.push({ type: 'quote', text: quote.join(' ').trim() });
    quote = [];
  };
  const flushTable = () => {
    if (!table.length) return;
    blocks.push({ type: 'table', rows: table.slice() });
    table = [];
  };
  const flushAll = () => {
    flushParagraph();
    flushList();
    flushQuote();
    flushTable();
  };

  for (const line of lines) {
    // A fenced code block.
    const fenceMatch = /^\s*(```+|~~~+)\s*([\w+-]*)\s*$/.exec(line);
    if (fenceMatch) {
      if (fence === null) {
        flushAll();
        fence = { marker: fenceMatch[1][0], lang: fenceMatch[2] || '' };
        fenceLines = [];
      } else if (line.trim().startsWith(fence.marker)) {
        blocks.push({ type: 'code', lang: fence.lang, text: fenceLines.join('\n') });
        fence = null;
        fenceLines = [];
      } else {
        fenceLines.push(line);
      }
      continue;
    }
    if (fence !== null) {
      fenceLines.push(line);
      continue;
    }

    // A heading.
    const heading = /^(#{1,6})\s+(.*)$/.exec(line);
    if (heading) {
      flushAll();
      blocks.push({ type: 'heading', level: heading[1].length, text: heading[2].trim() });
      continue;
    }

    // A table.
    if (/^\s*\|.*\|\s*$/.test(line)) {
      flushParagraph();
      flushList();
      flushQuote();
      table.push(line.trim());
      continue;
    }
    if (table.length) flushTable();

    // A blockquote.
    const quoted = /^>\s?(.*)$/.exec(line);
    if (quoted) {
      flushParagraph();
      flushList();
      quote.push(quoted[1].trim());
      continue;
    }
    if (quote.length) flushQuote();

    // A list item.
    const item = /^\s*([-*+]|\d+[.)])\s+(.*)$/.exec(line);
    if (item) {
      flushParagraph();
      list.push(item[2].trim());
      continue;
    }
    if (list.length) flushList();

    // A blank line ends a paragraph.
    if (!line.trim()) {
      flushParagraph();
      continue;
    }

    // A horizontal rule.
    if (/^\s*([-*_])\s*(\1\s*){2,}$/.test(line)) {
      flushAll();
      blocks.push({ type: 'rule' });
      continue;
    }

    paragraph.push(line.trim());
  }

  if (fence !== null) {
    // The file ended inside a fence. The block is kept as it stands
    // rather than dropped, because half a code sample still teaches
    // something and the source may be truncated.
    blocks.push({ type: 'code', lang: fence.lang, text: fenceLines.join('\n'), unterminated: true });
  }
  flushAll();

  return { blocks, front };
}

/**
 * The markdown punctuation taken out of a line of prose.
 *
 * The site writes its material as plain sentences, so the emphasis
 * markers and the links are resolved rather than carried through. A
 * link keeps its words and gains its address in brackets, because the
 * address is usually the point of it.
 */
export function plainText(text) {
  return String(text || '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1 ($2)')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/_([^_]+)_/g, '$1')
    .replace(/~~([^~]+)~~/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * The links of a piece of prose, resolved against the upstream site.
 *
 * The Kubernetes documentation links its own pages by a path that
 * begins at the root of the Kubernetes site — `/docs/concepts/pods/`.
 * Carried over to this site that path would point at a page that does
 * not exist here. The link is resolved against the upstream site so
 * that it points at the page it means.
 *
 * A link that is already absolute is left alone. So is a link with no
 * address, which is a link to nowhere and is dropped rather than kept
 * as broken markup.
 */
export function resolveLinks(text, base) {
  const source = String(text || '');
  if (!base) return source;
  return source.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (whole, label, address) => {
    const target = String(address).trim();
    if (!target) return label;
    if (/^(https?:|mailto:|#)/i.test(target)) return whole;
    if (target.startsWith('/')) return '[' + label + '](' + base.replace(/\/$/, '') + target + ')';
    return whole;
  });
}

/**
 * A sentence, in the shape the site's material uses.
 *
 * The body of a study entry is one paragraph. A long upstream
 * paragraph is split at the sentence boundaries rather than cut, so
 * the first sentence is a whole thought.
 *
 * A full stop inside an address is not a full stop. The Kubernetes
 * documentation is full of paths and domains — `/docs/reference/`,
 * `kubernetes.io` — and splitting a sentence on the dot in either of
 * them cuts it in half and leaves a goal that begins mid-address. The
 * addresses are put aside before the split and put back afterwards.
 */
function sentences(text) {
  const flat = plainText(text);
  if (!flat) return [];

  // The addresses are taken out and replaced by a placeholder that
  // holds no full stop, so the split cannot fall inside one.
  const addresses = [];
  const guarded = flat.replace(/\bhttps?:\/\/[^\s)]+/g, match => {
    addresses.push(match);
    return ' ' + (addresses.length - 1) + ' ';
  });

  const parts = guarded.match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g) || [guarded];
  const trimmed = parts.map(part => part.trim()).filter(Boolean);

  return trimmed.map(part => part.replace(/ (\d+) /g, (whole, index) => addresses[Number(index)]));
}

/**
 * The goal of a chapter.
 *
 * A goal is one sentence saying what the reader will be able to do.
 * The upstream file's own prose says what the material is about, and
 * that is what the goal is built from — the heading says what the
 * section is called, which is usually "Instructions" and tells the
 * reader nothing about what they will be able to do.
 */
function goalFrom(heading, intro) {
  const first = sentences(intro)[0];
  if (first) return first;
  return heading ? 'Understand ' + plainText(heading).toLowerCase() + '.' : 'Work through the material in this chapter.';
}

/**
 * Headings that name nothing.
 *
 * "Instructions", "Overview", "Description" and "Requirements" are the
 * headings upstream documents use for every one of their sections, so
 * they make a poor chapter title. A chapter titled "Instructions"
 * tells a reader nothing. When the only heading in a file is one of
 * these, the file's own name is the better title.
 */
const GENERIC_HEADINGS = new Set([
  'instructions',
  'instruction',
  'overview',
  'description',
  'requirements',
  'introduction',
  'intro',
  'about',
  'notes',
  'notes and references',
  'background',
  'summary',
  'task',
  'tasks',
  'goals',
  'objective',
  'objectives'
]);

/**
 * The title of a chapter.
 *
 * The first heading of the file names it, unless that heading is one
 * of the names every document uses. A file with no heading takes its
 * name from the file itself.
 */
function titleFrom(blocks, front, fallback) {
  if (front.title) return plainText(front.title);
  const heading = blocks.find(block => block.type === 'heading');
  if (heading) {
    const text = plainText(heading.text);
    if (!GENERIC_HEADINGS.has(text.toLowerCase().replace(/[:.]$/, ''))) return text;
  }
  return fallback;
}

/**
 * The rows of a markdown table, as prose.
 *
 * The site shows a paragraph rather than a table, so the rows are
 * written out as "column: value" pairs. The separator row of the
 * table is not a row and is dropped.
 */
function tableAsProse(rows) {
  const cells = rows
    .map(row => row.replace(/^\s*\|/, '').replace(/\|\s*$/, '').split('|').map(cell => plainText(cell)))
    .filter(row => row.length && !row.every(cell => /^:?-{2,}:?$/.test(cell)));
  if (cells.length < 2) return '';

  const head = cells[0];
  const lines = [];
  for (const row of cells.slice(1)) {
    const parts = [];
    for (let index = 0; index < row.length; index += 1) {
      const column = head[index] || 'Column ' + (index + 1);
      if (row[index]) parts.push(column + ': ' + row[index]);
    }
    if (parts.length) lines.push(parts.join('; ') + '.');
  }
  return lines.join(' ');
}

/**
 * The material of a chapter.
 *
 * Each heading with its own body becomes one study entry. The body
 * is the paragraphs under the heading, and the example is the first
 * code block under it. A heading with no prose of its own is not a
 * study entry — it is a subheading, and its content belongs to the
 * entry above it.
 */
function materialFrom(blocks, startIndex, endIndex) {
  const entries = [];
  let current = null;
  let index = startIndex;

  const close = () => {
    if (!current) return;
    // An entry with a title and something to say is worth keeping. An
    // entry with only a title is a heading that has nothing under it.
    if (current.paragraphs.length || current.code) {
      entries.push({
        title: current.title,
        body: current.paragraphs.join(' '),
        code: current.code || ''
      });
    }
    current = null;
  };

  while (index < endIndex) {
    const block = blocks[index];

    if (block.type === 'heading') {
      // A deeper heading is part of the entry above it.
      if (current && block.level > current.level) {
        index += 1;
        continue;
      }
      close();
      current = { title: plainText(block.text), level: block.level, paragraphs: [], code: '' };
      index += 1;
      continue;
    }

    if (current) {
      if (block.type === 'paragraph') {
        const text = plainText(block.text);
        if (text) current.paragraphs.push(text);
      } else if (block.type === 'code' && !current.code) {
        current.code = block.text.trim();
      } else if (block.type === 'list' && block.items.length) {
        // A list becomes prose, because the site shows a paragraph.
        const items = block.items.map(item => plainText(item)).filter(Boolean);
        if (items.length) current.paragraphs.push(items.join(' '));
      } else if (block.type === 'table' && block.rows.length) {
        const text = tableAsProse(block.rows);
        if (text) current.paragraphs.push(text);
      } else if (block.type === 'quote' && block.text) {
        const text = plainText(block.text);
        if (text) current.paragraphs.push(text);
      }
    }

    index += 1;
  }

  close();
  return entries;
}

/**
 * The exam instructions for a chapter.
 *
 * The site asks the reader to do something and then check what they
 * wrote. Upstream material rarely carries an exam, so the instruction
 * is derived from what the chapter covers rather than invented
 * detail: the reader is asked to reproduce the examples.
 */
function examFrom(entries, heading) {
  const names = entries.slice(0, 3).map(entry => entry.title).filter(Boolean);
  if (!names.length) {
    return 'Read the chapter, then write down what it covers in your own words and check your answer against the material above.';
  }
  return 'Work through the examples in this chapter: ' + names.map(name => 'the ' + plainText(name).toLowerCase()).join(', ')
    + '. Write each one out yourself, then check your work against the material above.';
}

/**
 * The outcome of a chapter.
 *
 * The outcome says what the reader can do afterwards. It is written
 * from the chapter's own entries, so it names the same things the
 * material does.
 */
function outcomeFrom(entries, heading) {
  if (!entries.length) {
    return 'You have worked through the material in ' + (plainText(heading) || 'this chapter') + '.';
  }
  const subjects = entries
    .map(entry => plainText(entry.title).toLowerCase())
    .filter(Boolean)
    .slice(0, 3);
  const subject = subjects.length === 1
    ? subjects[0]
    : subjects.slice(0, -1).join(', ') + ' and ' + subjects[subjects.length - 1];
  return 'You can explain ' + subject + ', and you have worked through the examples for each.';
}

/**
 * Turn one markdown file into a chapter.
 *
 * Returns null when the file cannot make a chapter — when it has no
 * heading, or when nothing under the heading is prose. A null is a
 * refusal, and the pipeline reports it rather than importing a blank
 * chapter.
 *
 * @param {string} markdown the file's contents
 * @param {object} options
 * @param {string} options.name the chapter name to use when the file has no heading
 * @param {string} options.source the source id, for the record
 * @param {string} options.linkBase the site the source's relative links belong to
 * @returns {object|null} the chapter, or null
 */
export function toChapter(markdown, { name = '', source = '', linkBase = '' } = {}) {
  const { blocks, front } = parseMarkdown(resolveLinks(markdown, linkBase));

  // A file with no headings at all is prose, not a chapter. The first
  // paragraph is taken as the introduction and a single entry is made
  // from the whole file.
  const headings = blocks.filter(block => block.type === 'heading');
  const fallback = plainText(name || front.title || 'The chapter');

  if (!headings.length) {
    const paragraphs = blocks
      .filter(block => block.type === 'paragraph')
      .map(block => plainText(block.text))
      .filter(Boolean);
    if (!paragraphs.length) return null;
    const code = blocks.find(block => block.type === 'code');
    const entries = [{
      title: fallback,
      body: paragraphs.join(' '),
      code: code ? code.text.trim() : ''
    }];
    return {
      name: fallback,
      goal: goalFrom(fallback, paragraphs.join(' ')),
      material: entries,
      exam: examFrom(entries, fallback),
      outcome: outcomeFrom(entries, fallback),
      source
    };
  }

  // The top-level heading is the chapter title. Anything below it at
  // the same level is a section, and each section becomes a study
  // entry.
  const top = headings[0];
  const start = blocks.indexOf(top);
  const end = blocks.length;

  const intro = [];
  for (const block of blocks.slice(0, start)) {
    if (block.type === 'paragraph') intro.push(plainText(block.text));
  }

  let entries = materialFrom(blocks, start + 1, end);

  // A file whose only heading is the title has no sections, and its
  // prose sits directly under that heading. The material is then the
  // whole of it — the file is one section, and the section is called
  // the thing the file is called. This is the shape of an Exercism
  // description, and of most short upstream documents.
  if (!entries.length) {
    const paragraphs = [];
    let code = '';
    for (const block of blocks.slice(start + 1)) {
      if (block.type === 'paragraph') {
        const text = plainText(block.text);
        if (text) paragraphs.push(text);
      } else if (block.type === 'code' && !code) {
        code = block.text.trim();
      } else if (block.type === 'list' && block.items.length) {
        const items = block.items.map(item => plainText(item)).filter(Boolean);
        if (items.length) paragraphs.push(items.join(' '));
      } else if (block.type === 'table' && block.rows.length) {
        const text = tableAsProse(block.rows);
        if (text) paragraphs.push(text);
      } else if (block.type === 'quote' && block.text) {
        const text = plainText(block.text);
        if (text) paragraphs.push(text);
      }
    }
    if (paragraphs.length || code) {
      entries = [{
        title: plainText(top.text),
        body: paragraphs.join(' '),
        code
      }];
    }
  }

  if (!entries.length) return null;

  const title = titleFrom(blocks, front, fallback);

  // The goal is built from the file's own prose — the introduction if
  // there is one, and otherwise the opening of the first study entry.
  // A heading makes a poor goal: "Understand instructions." tells a
  // reader nothing about what they will be able to do.
  const prose = intro.join(' ') || (entries[0] ? entries[0].body : '');
  return {
    name: title,
    goal: goalFrom(title, prose),
    material: entries,
    exam: examFrom(entries, title),
    outcome: outcomeFrom(entries, title),
    source
  };
}

/**
 * The shape the site's chapter module expects.
 *
 * A chapter entry carries a title, a body and a code example. The
 * chart is optional, so a chapter with no chart simply has none.
 */
export function toChapterEntry(chapter) {
  return {
    goal: chapter.goal,
    material: chapter.material.map(entry => ({
      title: entry.title,
      body: entry.body,
      code: entry.code || ''
    })),
    exam: chapter.exam,
    outcome: chapter.outcome
  };
}
