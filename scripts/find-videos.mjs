/**
 * Find a video on YouTube for a chapter, and check that it is live.
 *
 * The chapter files need a link to an official recording. Guessing the
 * id is not safe, so this searches YouTube for a phrase, reads the ids
 * out of the results, and asks the provider's oEmbed endpoint about each
 * one. An id that does not answer is dropped, so a link that has been
 * copied wrongly never reaches the site.
 *
 * Run: node scripts/find-videos.mjs "cloudflare workers" "react hooks" ...
 *
 * The script only reads. It prints the candidates so a person can pick
 * the one that shows what the chapter is about.
 */

import { execFileSync } from 'node:child_process';

/**
 * The video ids a search returns.
 *
 * @param {string} query the words to search for
 * @returns {string[]} the ids, most relevant first
 */
function search(query) {
  const url = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(query);
  let html;
  try {
    html = execFileSync('curl', ['-sL', '-A', 'Mozilla/5.0', url], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
  } catch {
    return [];
  }
  const ids = [];
  for (const match of html.matchAll(/"videoId":"([A-Za-z0-9_-]{11})"/g)) {
    if (!ids.includes(match[1])) ids.push(match[1]);
    if (ids.length >= 8) break;
  }
  return ids;
}

/**
 * The title and the author of a video.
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

for (const query of process.argv.slice(2)) {
  console.log(`\n=== ${query}`);
  const ids = search(query);
  if (!ids.length) {
    console.log('  nothing came back from the search');
    continue;
  }
  for (const id of ids) {
    const details = await oembed(id);
    if (!details) {
      console.log(`  dead  ${id}`);
      continue;
    }
    console.log(`  ${id}  ${details.author} — ${details.title}`);
  }
}
