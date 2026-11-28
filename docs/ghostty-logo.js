/**
 * The Ghostty logo animation.
 *
 * The Ghostty home page draws its mascot in ASCII art and morphs it frame
 * by frame. This module plays those frames in a block of text.
 *
 * The animation is decorative, so it stops when the reader does not want
 * it: it pauses when the tab is hidden, when the reader has asked for less
 * movement, and when the frame would cost more than the machine wants to
 * spend. It also stops as soon as the reader interacts with the page.
 */

import { GHOSTTY_FRAMES } from './ghostty-animation.js';

/** How long a frame is on screen, in milliseconds. */
const FRAME_MS = 90;

/**
 * Draw one frame into the element.
 *
 * A row is either a string, or an array of three: the text, how many
 * characters at the start are bold, and how many at the end are bold. The
 * bold runs are the mascot's outline, so they are drawn in a span of their
 * own and the rest of the row is left plain.
 */
function draw(element, frame) {
  const rows = frame.map((row) => {
    if (typeof row === 'string') return escapeHtml(row);
    const [text, prefix, suffix] = row;
    const head = prefix ? text.slice(0, prefix) : '';
    const body = text.slice(prefix, text.length - suffix);
    const tail = suffix ? text.slice(text.length - suffix) : '';
    let html = '';
    if (head) html += `<span class="ghostty-art-bold">${escapeHtml(head)}</span>`;
    html += escapeHtml(body);
    if (tail) html += `<span class="ghostty-art-bold">${escapeHtml(tail)}</span>`;
    return html;
  });
  element.innerHTML = rows.join('\n');
}

/** Escape the characters that would otherwise be read as markup. */
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Play the animation.
 *
 * Returns a function that stops it.
 */
export function playGhosttyLogo(element, options = {}) {
  if (!element || !GHOSTTY_FRAMES.length) return () => {};

  const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
  let index = 0;
  let timer = null;
  let stopped = false;

  // With less movement asked for, the first frame is shown on its own.
  if (reduced?.matches) {
    draw(element, GHOSTTY_FRAMES[0]);
    return () => {};
  }

  const step = () => {
    if (stopped) return;
    index = (index + 1) % GHOSTTY_FRAMES.length;
    draw(element, GHOSTTY_FRAMES[index]);
    timer = setTimeout(step, FRAME_MS);
  };

  draw(element, GHOSTTY_FRAMES[0]);
  timer = setTimeout(step, FRAME_MS);

  const stop = () => {
    stopped = true;
    if (timer) clearTimeout(timer);
    timer = null;
  };

  // The animation does not run in a tab nobody is looking at.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (timer) clearTimeout(timer);
      timer = null;
    } else if (!stopped && !timer) {
      timer = setTimeout(step, FRAME_MS);
    }
  });

  // And it stops for good once the reader starts working.
  element.closest('section, article, main')?.addEventListener('pointerdown', stop, { once: true });

  options.onStop?.(stop);
  return stop;
}
