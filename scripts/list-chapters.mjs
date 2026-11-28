// Print the chapter names and the material block titles of every track.
// It is a reading tool for the chart work: it says which lesson each
// chart has to fit into.
import { readdir } from 'node:fs/promises';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const docs = path.join(here, '..', 'docs');

const files = (await readdir(docs)).filter((name) => name.endsWith('-chapters.js'));

for (const file of files) {
  const module = await import(path.join(docs, file));
  const bank = module.TRACK_CHAPTERS || module.CHAPTERS
    || Object.entries(module).find(([, value]) => value && typeof value === 'object'
      && !Array.isArray(value) && Object.values(value).every((v) => v && typeof v === 'object' && 'goal' in v))?.[1];
  if (!bank) {
    console.log(`### ${file}: no chapter bank`);
    continue;
  }
  console.log(`### ${file}  (${Object.keys(bank).length} chapters)`);
  for (const [name, chapter] of Object.entries(bank)) {
    const blocks = (chapter.material || []).map((entry) => entry.title);
    console.log(`  - ${name}  [${blocks.length} blocks]`);
    for (const block of blocks) console.log(`      · ${block}`);
  }
}
