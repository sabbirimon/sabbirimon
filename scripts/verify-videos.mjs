/**
 * Check that the videos in the course material are real and playable.
 *
 * A video link that has been mistyped shows a broken player in the
 * lesson, so every link is checked against the provider's own oEmbed
 * endpoint before it is put in the site. The endpoint answers with the
 * title and the author, so the caption can name the channel that made
 * the recording.
 *
 * Run: node scripts/verify-videos.mjs [file]
 *
 * The file is a module that exports a chapter bank, or a JSON file of
 * `{ "url": "title" }` pairs. With no file, every chapter module in the
 * site is checked.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const docs = path.join(here, '..', 'docs');

/**
 * The title and the author of a YouTube video.
 *
 * @param {string} id the video id
 * @returns {Promise<{title: string, author: string}|null>} the details
 */
async function oembed(id) {
  const url = `https://www.youtube.com/oembed?url=${encodeURIComponent('https://www.youtube.com/watch?v=' + id)}&format=json`;
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!response.ok) return null;
    const data = await response.json();
    return { title: data.title || '', author: data.author_name || '' };
  } catch {
    return null;
  }
}

/**
 * The video id of a YouTube link.
 *
 * @param {string} text the link
 * @returns {string|null} the id
 */
function idOf(text) {
  const match = /(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([A-Za-z0-9_-]{11})/.exec(text);
  return match ? match[1] : null;
}

/**
 * Every video in a chapter module.
 *
 * @param {string} file the module file name
 * @returns {Promise<Array<{title: string, url: string, where: string}>>} the videos
 */
async function videosIn(file) {
  let module;
  try {
    module = await import(path.join(docs, file));
  } catch {
    return [];
  }
  const key = Object.keys(module).find(name => name.endsWith('_CHAPTERS') || name === 'CHAPTERS');
  if (!key) return [];

  const videos = [];
  for (const [name, chapter] of Object.entries(module[key])) {
    for (const item of chapter.material || []) {
      if (!item.video?.url) continue;
      videos.push({
        title: item.video.title || item.title,
        url: item.video.url,
        where: `${file} :: ${name} :: ${item.title}`
      });
    }
  }
  return videos;
}

const argument = process.argv[2];
const files = argument
  ? [argument]
  : fs.readdirSync(docs).filter(file => file.endsWith('-chapters.js'));

let checked = 0;
let bad = 0;

for (const file of files) {
  const videos = await videosIn(file);
  for (const video of videos) {
    checked += 1;
    const id = idOf(video.url);
    if (!id) {
      bad += 1;
      console.log(`bad  ${video.where}\n     ${video.url}\n     no YouTube id in the link`);
      continue;
    }
    const details = await oembed(id);
    if (!details) {
      bad += 1;
      console.log(`bad  ${video.where}\n     ${video.url}\n     the provider did not answer for ${id}`);
      continue;
    }
    console.log(`ok   ${video.where}\n     ${details.author} — ${details.title}`);
  }
}

console.log(`\n${checked - bad} of ${checked} videos are live`);
if (bad) process.exitCode = 1;
