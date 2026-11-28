#!/usr/bin/env node
/**
 * Print what the database holds for a track, so a sync can be checked by
 * reading rather than by counting.
 *
 * Run: node scripts/check-remote-content.mjs devops
 */

import { loadEnv } from './load-env.mjs';

loadEnv();

const DEFAULT_URL = 'https://zscjhwxeshnbslvqmpui.supabase.co';
const url = (process.env.SUPABASE_URL || DEFAULT_URL).replace(/\/+$/, '');
const key = process.env.SUPABASE_SERVICE_KEY || '';
const track = process.argv[2] || 'devops';

if (!key) {
  console.error('Set SUPABASE_SERVICE_KEY to the secret key of the project.');
  process.exit(1);
}

const headers = { apikey: key, Authorization: 'Bearer ' + key };

async function get(path) {
  const response = await fetch(url + '/rest/v1/' + path, { headers });
  const text = await response.text();
  if (!response.ok) throw Error(path + ' -> ' + response.status + ': ' + text.slice(0, 200));
  return JSON.parse(text);
}

const chapters = await get('course_chapters?select=title&track=eq.' + encodeURIComponent(track) + '&order=title');
console.log('chapters (' + chapters.length + '):');
for (const row of chapters) console.log('  - ' + row.title);

const exercises = await get('course_exercises?select=exercise_id,chapter&track=eq.' + encodeURIComponent(track) + '&order=chapter');
const byChapter = new Map();
for (const row of exercises) {
  const list = byChapter.get(row.chapter) || [];
  list.push(row.exercise_id);
  byChapter.set(row.chapter, list);
}
console.log('\nexercises (' + exercises.length + ') across ' + byChapter.size + ' chapters:');
for (const [chapter, ids] of byChapter) console.log('  - ' + chapter + ': ' + ids.length);
