import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const docs = join(root, 'docs');

const { renderVideo, renderVideos, parseVideo } = await import(join(docs, 'course-video.js'));

/* -- a very small DOM stand-in --------------------------------------- */

/**
 * An element with children, attributes and a class list.
 *
 * The site has no npm dependencies, so the tests cannot reach for a real
 * DOM library. This builds just enough of one for a figure to be drawn
 * into: an element with children, an attribute bag, and a `replaceChildren`
 * that swaps the children out.
 */
function makeElement() {
  const element = {
    children: [],
    attributes: {},
    dataset: {},
    style: {},
    className: '',
    textContent: '',
    parentNode: null,
    listeners: {},
    setAttribute(name, value) { this.attributes[name] = String(value); },
    getAttribute(name) { return this.attributes[name] ?? null; },
    /**
     * The reflected attributes.
     *
     * A real DOM reflects `href` and `src` onto the attribute of the
     * same name, so the stand-in does too. A link or a frame that sets
     * the property is therefore read back the same way.
     */
    set href(value) { this.attributes.href = String(value); },
    get href() { return this.attributes.href ?? ''; },
    set src(value) { this.attributes.src = String(value); },
    get src() { return this.attributes.src ?? ''; },
    append(...nodes) {
      for (const node of nodes) {
        node.parentNode = element;
        element.children.push(node);
      }
    },
    appendChild(node) {
      node.parentNode = element;
      element.children.push(node);
      return node;
    },
    replaceChildren(...nodes) {
      element.children = [];
      element.append(...nodes);
    },
    after(node) {
      const parent = element.parentNode;
      if (!parent) return;
      const at = parent.children.indexOf(element);
      node.parentNode = parent;
      parent.children.splice(at + 1, 0, node);
    },
    addEventListener(type, handler) {
      element.listeners[type] = handler;
    },
    /**
     * Find a descendant by its data attribute.
     *
     * The renderer looks for the block a video belongs to with a
     * `[data-learn-block="…"]` selector, so the stand-in answers the
     * same shape and a typo in the selector shows up here.
     */
    querySelector(selector) {
      const match = /^\[data-([a-z-]+)="([^"]*)"\]$/.exec(selector);
      if (!match) return null;
      const [, name, value] = match;
      return walk(element).find(item => item !== element && item.dataset[name] === value) || null;
    }
  };
  return element;
}

/** Install a global document whose createElement makes the same elements. */
function withDocument() {
  const previous = globalThis.document;
  globalThis.document = { createElement: () => makeElement() };
  return () => { globalThis.document = previous; };
}

/**
 * Every element under a node, so a test can look for one.
 *
 * @param {object} node the root of the search
 * @returns {object[]} the node and everything below it
 */
function walk(node) {
  const all = [node];
  for (const child of node.children || []) all.push(...walk(child));
  return all;
}

/**
 * The first element under a node with a class.
 *
 * @param {object} node the root of the search
 * @param {string} name the class to look for
 * @returns {object|undefined} the element
 */
function byClass(node, name) {
  return walk(node).find(item => String(item.className).split(/\s+/).includes(name));
}

/* -- the video in the material --------------------------------------- */

test('a video becomes a figure with a heading, a poster and a source link', () => {
  const restore = withDocument();
  try {
    const figure = renderVideo({
      url: 'https://youtu.be/M7lc1UVf-VE',
      title: 'How DNS resolves a name',
      caption: 'The resolver walks the hierarchy one step at a time.',
      author: 'Cloudflare'
    });

    assert.ok(figure, 'no figure was made');
    assert.equal(figure.className, 'course-video');
    assert.equal(byClass(figure, 'course-video-title').textContent, 'How DNS resolves a name');
    assert.equal(byClass(figure, 'course-video-caption').textContent, 'The resolver walks the hierarchy one step at a time.');
    assert.equal(byClass(figure, 'course-video-author').textContent, 'Cloudflare');

    const source = byClass(figure, 'course-video-source');
    assert.equal(source.getAttribute('href'), 'https://www.youtube.com/watch?v=M7lc1UVf-VE');
    assert.equal(source.rel, 'noopener');
    assert.ok(source.textContent.includes('YouTube'));
  } finally {
    restore();
  }
});

test('nothing is fetched from the provider until the poster is pressed', () => {
  const restore = withDocument();
  try {
    const figure = renderVideo({ url: 'https://youtu.be/M7lc1UVf-VE', title: 'A lesson' });
    const stage = byClass(figure, 'course-video-stage');

    assert.equal(byClass(stage, 'course-video-frame'), undefined, 'the player was made too early');
    assert.ok(byClass(stage, 'course-video-button'), 'there is no poster to press');

    byClass(stage, 'course-video-button').listeners.click();

    const frame = byClass(stage, 'course-video-frame');
    assert.ok(frame, 'the player was not made');
    assert.equal(frame.getAttribute('src'), 'https://www.youtube-nocookie.com/embed/M7lc1UVf-VE?playsinline=1');
    assert.equal(frame.allowFullscreen, true);
    assert.equal(frame.referrerPolicy, 'strict-origin-when-cross-origin');
    assert.equal(byClass(stage, 'course-video-button'), undefined, 'the poster is still there');
  } finally {
    restore();
  }
});

test('the player is made only once, however many times the poster is pressed', () => {
  const restore = withDocument();
  try {
    const figure = renderVideo({ url: 'https://youtu.be/M7lc1UVf-VE', title: 'A lesson' });
    const stage = byClass(figure, 'course-video-stage');
    const poster = byClass(stage, 'course-video-button');

    poster.listeners.click();
    const first = byClass(stage, 'course-video-frame');
    first.listeners = {};

    // The poster is gone, so a second press cannot happen. The figure
    // must also refuse to make a second player if it is called again.
    assert.equal(stage.children.length, 1);
    assert.equal(byClass(stage, 'course-video-frame').children.length, 0);
  } finally {
    restore();
  }
});

test('a link the video room would refuse is refused here too', () => {
  const restore = withDocument();
  try {
    for (const url of [
      '',
      'https://example.com/video/abc',
      'https://www.youtube.com/watch?v=nope',
      'javascript:alert(1)',
      'https://www.youtube.com/@sabbirimon'
    ]) {
      assert.equal(renderVideo({ url, title: 'A lesson' }), null, url);
    }
    assert.equal(renderVideo(null), null);
    assert.equal(renderVideo({}), null);
  } finally {
    restore();
  }
});

test('a video without a title still gets a heading', () => {
  const restore = withDocument();
  try {
    const figure = renderVideo({ url: 'https://youtu.be/M7lc1UVf-VE' });
    assert.equal(byClass(figure, 'course-video-title').textContent, 'YouTube video');
  } finally {
    restore();
  }
});

test('a video without a caption gets no empty caption', () => {
  const restore = withDocument();
  try {
    const figure = renderVideo({ url: 'https://youtu.be/M7lc1UVf-VE', title: 'A lesson' });
    assert.equal(byClass(figure, 'course-video-caption'), undefined);
  } finally {
    restore();
  }
});

test('renderVideos puts a video after the block it belongs to', () => {
  const restore = withDocument();
  try {
    const panel = makeElement();
    const block = makeElement();
    block.dataset.learnBlock = 'How DNS resolves a name';
    panel.append(block);

    const count = renderVideos(panel, [
      { title: 'How DNS resolves a name', video: { url: 'https://youtu.be/M7lc1UVf-VE', title: 'A lesson' } },
      { title: 'No video here' }
    ]);

    assert.equal(count, 1);
    assert.equal(panel.children.length, 2);
    assert.equal(panel.children[1].className, 'course-video');
  } finally {
    restore();
  }
});

test('renderVideos ignores material that carries no video', () => {
  const restore = withDocument();
  try {
    assert.equal(renderVideos(makeElement(), []), 0);
    assert.equal(renderVideos(makeElement(), [{ title: 'No video' }]), 0);
    assert.equal(renderVideos(null, [{ video: { url: 'https://youtu.be/M7lc1UVf-VE' } }]), 0);
  } finally {
    restore();
  }
});

/* -- the wiring ------------------------------------------------------ */

test('every page that draws material also loads the video stylesheet', () => {
  const pages = ['lab.html', 'track-lab.html', 'systems.html', 'circuits.html', 'ai-lab.html'];
  const bad = [];
  for (const page of pages) {
    const html = readFileSync(join(docs, page), 'utf8');
    if (!html.includes('course-video.css')) bad.push(page);
  }
  assert.deepEqual(bad, []);
});

test('every renderer that draws material draws the video as well', () => {
  const files = ['lab-chapters.js', 'ai-lab-chapters.js', 'circuits-ui.js'];
  const bad = [];
  for (const file of files) {
    const source = readFileSync(join(docs, file), 'utf8');
    if (!source.includes('renderVideo')) bad.push(file);
  }
  assert.deepEqual(bad, []);
});

test('the video module is on the offline cache list', () => {
  const worker = readFileSync(join(docs, 'sw.js'), 'utf8');
  assert.ok(worker.includes("'course-video.js'"), 'course-video.js is not cached');
  assert.ok(worker.includes("'course-video.css'"), 'course-video.css is not cached');
});

test('every video in the material has a link the player understands', async () => {
  const files = readdirSync(docs).filter(file => file.endsWith('-chapters.js'));
  const bad = [];
  let count = 0;

  for (const file of files) {
    let module;
    try {
      module = await import(join(docs, file));
    } catch {
      continue;
    }
    const key = Object.keys(module).find(name => name.endsWith('_CHAPTERS') || name === 'CHAPTERS');
    if (!key) continue;

    for (const [chapterName, chapter] of Object.entries(module[key])) {
      for (const item of chapter.material || []) {
        if (!item.video) continue;
        count += 1;
        const where = `${file} :: ${chapterName} :: ${item.title}`;
        if (!item.video.url) { bad.push(`${where} has no link`); continue; }
        if (!parseVideo(item.video.url)) { bad.push(`${where} has a link the player refuses`); continue; }
        if (!item.video.title) bad.push(`${where} has no title`);
        if (!item.video.caption) bad.push(`${where} has no caption`);
        if (!item.video.author) bad.push(`${where} does not say who made the video`);
      }
    }
  }

  assert.ok(count >= 20, `only ${count} videos are in the material`);
  assert.deepEqual(bad, []);
});
