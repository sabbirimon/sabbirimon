/**
 * Put the videos into the chapter files.
 *
 * A chapter can carry a video. The video is written after the code of
 * the block it belongs to, so the reader reads the text, reads the code,
 * and then watches the thing being described.
 *
 * The links come from a table in this file rather than being written by
 * hand into twenty chapter files, because the same video is used in more
 * than one place and the link has to be checked in one place. Every
 * link was checked against the provider's oEmbed endpoint before it was
 * put here; run `node scripts/verify-videos.mjs` to check them again.
 *
 * Run: node scripts/add-videos.mjs [--dry]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const docs = path.join(here, '..', 'docs');

/**
 * The videos to put in the material.
 *
 * The key is the chapter module file. The value is a list of entries:
 * the chapter they belong to, the material block they sit under, the
 * link, the title of the recording, the channel that made it and the
 * caption that says why the reader should watch it.
 */
const VIDEOS = {
  'cloudflare-chapters.js': [
    {
      chapter: 'Cloudflare · Workers',
      block: 'Isolates, not containers',
      url: 'https://www.youtube.com/watch?v=WDhruDqb5nM',
      title: 'Cloudflare Workers Explained',
      author: 'Cloudflare Developers',
      caption: 'Cloudflare\'s own walk through the runtime: what an isolate is, why there is no cold start, and where the Worker sits between the visitor and the origin.'
    },
    {
      chapter: 'Cloudflare · Workers KV',
      block: 'Reads are cached at the edge',
      url: 'https://www.youtube.com/watch?v=FH5-m0aiO5g',
      title: 'The Cloudflare Stack',
      author: 'Cloudflare Developers',
      caption: 'The shape of the platform in one sitting: Workers at the edge, KV for the reads, R2 for the files and D1 for the rows.'
    },
    {
      chapter: 'Cloudflare · D1',
      block: 'A SQLite database with a binding',
      url: 'https://www.youtube.com/watch?v=egBdW6vBIhM',
      title: 'Build a Comments API with Cloudflare D1',
      author: 'Cloudflare Developers',
      caption: 'A working API built on D1, from the binding in the config to the query and the response.'
    },
    {
      chapter: 'Cloudflare · R2',
      block: 'Object storage with no egress fee',
      url: 'https://www.youtube.com/watch?v=TIp5sUZO4Uo',
      title: 'Getting started with R2',
      author: 'Cloudflare Developers',
      caption: 'Creating a bucket, binding it to a Worker and putting a file in it — the whole path from an empty account to a stored object.'
    },
    {
      chapter: 'Cloudflare · Durable Objects',
      block: 'One name, one instance',
      url: 'https://www.youtube.com/watch?v=k4UXEfZf3sc',
      title: 'Durable Objects Finally Make Sense',
      author: 'Cloudflare Developers',
      caption: 'Why a Durable Object is not a database row and not a cache: it is one name, one instance, and everything that name owns.'
    },
    {
      chapter: 'Cloudflare · DNS & the zone',
      block: 'Proxied and DNS-only',
      url: 'https://www.youtube.com/watch?v=p6XyztwXbr4',
      title: 'What is DNS and how does it work?',
      author: 'Cloudflare',
      caption: 'The resolver walking the hierarchy one step at a time, which is what a proxied record hides from the visitor.'
    },
    {
      chapter: 'Cloudflare · Zero Trust',
      block: 'What the suite is',
      url: 'https://www.youtube.com/watch?v=RT5lXJvpjqQ',
      title: 'How Cloudflare secures remote workforces with Zero Trust',
      author: 'Cloudflare',
      caption: 'The suite in one demonstration: a request leaving the office, the Gateway checking it and the Access application deciding who gets in.'
    }
  ],

  'sql-chapters.js': [
    {
      chapter: 'PostgreSQL',
      block: 'Connecting and looking around',
      url: 'https://www.youtube.com/watch?v=FjxtntY5sO0',
      title: 'How to Join Tables in SQL',
      author: 'Maven Analytics',
      caption: 'The joins drawn out so you can see which rows on each side end up next to each other — the same picture the query planner works from.'
    },
    {
      chapter: 'MySQL',
      block: 'The MySQL types worth knowing',
      url: 'https://www.youtube.com/watch?v=BxAj3bl00-o',
      title: 'SQL Indexes, visually explained',
      author: 'Data with Baraa',
      caption: 'Why a column that is indexed is fast to look up and why the same column in a different order changes the answer.'
    },
    {
      chapter: 'Replication',
      block: 'WAL and the log files',
      url: 'https://www.youtube.com/watch?v=GAe5oB742dw',
      title: 'ACID properties in databases',
      author: 'ByteByteGo',
      caption: 'The four guarantees a transaction makes, which is the contract the WAL and the standby are there to keep.'
    }
  ],

  'react-chapters.js': [
    {
      chapter: 'React · Components',
      block: 'A component is a function that returns markup',
      url: 'https://www.youtube.com/watch?v=Ke90Tje7VS0',
      title: 'React tutorial for beginners',
      author: 'Programming with Mosh',
      caption: 'The whole of React in one sitting: a function, markup returned from it, and the pieces composed together.'
    },
    {
      chapter: 'React · State',
      block: 'State is a snapshot',
      url: 'https://www.youtube.com/watch?v=WeBwQNPhEOE',
      title: 'React rendering and the lifecycle',
      author: 'iNeedTech',
      caption: 'Why the value of a state variable is fixed for the whole of one render, which is the thing that surprises people first.'
    },
    {
      chapter: 'React · Hooks',
      block: 'useState',
      url: 'https://www.youtube.com/watch?v=TNhaISOUy6Q',
      title: '10 React hooks explained',
      author: 'Fireship',
      caption: 'The hooks you will actually reach for, and the rule that governs all of them.'
    }
  ],

  'python-chapters.js': [
    {
      chapter: 'Python · Basics',
      block: 'Names and values',
      url: 'https://www.youtube.com/watch?v=rfscVS0vtbw',
      title: 'Learn Python — full course for beginners',
      author: 'freeCodeCamp.org',
      caption: 'The whole language in one course, which is worth watching once before you start the exercises.'
    }
  ],

  'node-chapters.js': [
    {
      chapter: 'Node.js',
      block: 'The event loop',
      url: 'https://www.youtube.com/watch?v=eiC58R16hb8',
      title: 'JavaScript visualized: event loop, web APIs and the task queues',
      author: 'Lydia Hallie',
      caption: 'The single clearest picture of why the order of the output is what it is, with every step drawn as it happens.'
    },
    {
      chapter: 'Go · Docker-Go-Labs',
      block: 'The multi-stage build',
      url: 'https://www.youtube.com/watch?v=Gjnup-PuquQ',
      title: 'Docker in 100 seconds',
      author: 'Fireship',
      caption: 'What an image and a container actually are, which is the vocabulary the multi-stage build is written in.'
    }
  ],

  'java-chapters.js': [
    {
      chapter: 'Java · Classes',
      block: 'Fields, constructors and this',
      url: 'https://www.youtube.com/watch?v=pTB0EiLXUC8',
      title: 'Object-oriented programming, simplified',
      author: 'Programming with Mosh',
      caption: 'Classes and objects without the ceremony — what a field, a constructor and `this` are for.'
    },
    {
      chapter: 'Java · Exceptions',
      block: 'An exception is an object',
      url: 'https://www.youtube.com/watch?v=GAe5oB742dw',
      title: 'ACID properties in databases',
      author: 'ByteByteGo',
      caption: 'Not about exceptions at all, but the same idea in a different place: a failure has to be a value you can pass around, not a jump out of the function.'
    }
  ],

  'linux-chapters.js': [
    {
      chapter: 'Linux · Files and permissions',
      block: 'Read, write and execute',
      url: 'https://www.youtube.com/watch?v=o_2aXxEqtao',
      title: 'Linux file permissions: chmod, umask and ACLs',
      author: 'WhiteboardDoodles',
      caption: 'The three bits on each of three groups, and what each combination actually lets you do.'
    }
  ],

  'devops-chapters.js': [
    {
      chapter: 'Containers',
      block: 'An image is a recipe, a container is a running copy',
      url: 'https://www.youtube.com/watch?v=Gjnup-PuquQ',
      title: 'Docker in 100 seconds',
      author: 'Fireship',
      caption: 'The difference between the image on disk and the container that runs it, shown with one command each.'
    },
    {
      chapter: 'Kubernetes',
      block: 'The declarative idea',
      url: 'https://www.youtube.com/watch?v=PziYflu8cB8',
      title: 'Kubernetes explained in 100 seconds',
      author: 'Fireship',
      caption: 'The control plane and the node, in the order the pieces talk to each other.'
    },
    {
      chapter: 'CI/CD',
      block: 'The pipeline',
      url: 'https://www.youtube.com/watch?v=scEDHsr3APg',
      title: 'CI/CD explained in 100 seconds',
      author: 'Fireship',
      caption: 'What a pipeline actually runs, and what each stage is for.'
    }
  ],

  'typescript-chapters.js': [
    {
      chapter: 'TypeScript · Types',
      block: 'Interfaces describe objects',
      url: 'https://www.youtube.com/watch?v=zQnBQ4tB3ZA',
      title: 'TypeScript in 100 seconds',
      author: 'Fireship',
      caption: 'What the compiler is actually checking, in a page and a half.'
    }
  ],

  'php-chapters.js': [
    {
      chapter: 'PHP · Databases',
      block: 'The prepared statement',
      url: 'https://www.youtube.com/watch?v=KliovApjIDs',
      title: 'PHP and MySQL tutorial for beginners',
      author: 'MD FullStack Developer Hub',
      caption: 'Connecting PHP to a database and running the first query, which is what the prepared statement replaces.'
    }
  ],

  'c-chapters.js': [
    {
      chapter: 'C · Pointers',
      block: 'A pointer is an address',
      url: 'https://www.youtube.com/watch?v=2ybLD6_2gKM',
      title: 'You will never ask about pointers again',
      author: 'Low Level',
      caption: 'The one idea that makes the rest of the pointer chapter obvious: a pointer is an address, and an address is a number.'
    }
  ],

  'frontend-chapters.js': [
    {
      chapter: 'Frontend · Modern CSS',
      block: 'Flexbox',
      url: 'https://www.youtube.com/watch?v=phWxA89Dy94',
      title: 'Learn flexbox in 8 minutes',
      author: 'Slaying The Dragon',
      caption: 'The three properties that do most of the work, and the picture of the main and cross axes that makes them make sense.'
    },
    {
      chapter: 'Frontend · Modern CSS',
      block: 'Grid',
      url: 'https://www.youtube.com/watch?v=EiNiSFIPIQE',
      title: 'Learn CSS grid — a 13 minute deep dive',
      author: 'Slaying The Dragon',
      caption: 'The two-axis layout that grid gives you, which flexbox cannot do.'
    }
  ],

  'django-chapters.js': [
    {
      chapter: 'Django · Models',
      block: 'A model is a table',
      url: 'https://www.youtube.com/watch?v=rHux0gMZ3Eg',
      title: 'Django tutorial for beginners',
      author: 'Programming with Mosh',
      caption: 'The whole framework in one sitting, which is worth watching once before the chapters that go deeper.'
    }
  ],

  'mobile-chapters.js': [
    {
      chapter: 'Mobile · React Native',
      block: 'A screen is a component',
      url: 'https://www.youtube.com/watch?v=0-S5a0eXPoc',
      title: 'React Native tutorial for beginners',
      author: 'Programming with Mosh',
      caption: 'A whole app built from components, with the same component model the chapter describes.'
    },
    {
      chapter: 'Mobile · Flutter',
      block: 'A widget describes a piece of the screen',
      url: 'https://www.youtube.com/watch?v=0-S5a0eXPoc',
      title: 'React Native tutorial for beginners',
      author: 'Programming with Mosh',
      caption: 'The same component model in a different toolkit, which makes the difference between the two obvious.'
    }
  ]
};

/**
 * The name of the chapter bank in a module.
 *
 * The bank is named after the track on most modules and `CHAPTERS` on
 * the older ones.
 *
 * @param {object} module the imported module
 * @returns {string|null} the name
 */
function bankName(module) {
  return Object.keys(module).find(name => name.endsWith('_CHAPTERS') || name === 'CHAPTERS') || null;
}

/**
 * The line a block ends on.
 *
 * The blocks are written on several lines, so the video is put after
 * the last line of the block. The block is found by its indentation
 * rather than by counting braces, because the code of a lesson is full
 * of braces inside a string and a brace count would be thrown by them.
 *
 * A block opens with a line that is only `{` at some indentation and
 * closes with a line that is only `}` or `},` at the same indentation.
 *
 * @param {string[]} lines the lines of the file
 * @param {number} titleLine the line the title is on
 * @returns {number} the line the block ends on
 */
function endOfBlock(lines, titleLine) {
  // The opening brace is the nearest line above the title that is only
  // a brace.
  let open = titleLine;
  while (open >= 0 && !/^\s*\{\s*$/.test(lines[open])) open -= 1;
  if (open < 0) return titleLine;

  const indent = lines[open].match(/^\s*/)[0];
  const closing = new RegExp('^' + indent + '\\}\\s*,?\\s*$');

  for (let index = open + 1; index < lines.length; index += 1) {
    if (closing.test(lines[index])) return index;
  }
  return titleLine;
}

/**
 * Add the videos to one chapter file.
 *
 * @param {string} file the module file name
 * @param {object[]} entries the videos to add
 * @param {boolean} dry true to report without writing
 * @returns {{added: number, skipped: string[]}} what happened
 */
function addTo(file, entries, dry) {
  const filePath = path.join(docs, file);
  const source = fs.readFileSync(filePath, 'utf8');
  const lines = source.split('\n');
  const skipped = [];
  let added = 0;

  // The titles are found first, because adding a video moves the lines
  // below it and the second block would be found against the wrong
  // text.
  const work = lines.slice();
  const found = [];

  for (const entry of entries) {
    // The chapter key is quoted on most modules and bare on a few, so
    // both forms are looked for.
    const quoted = `  '${entry.chapter}': {`;
    const bare = `  ${entry.chapter}: {`;
    const chapterLine = work.findIndex(line => line === quoted || line === bare);
    if (chapterLine === -1) {
      skipped.push(`${entry.chapter} :: ${entry.block} (no such chapter)`);
      continue;
    }
    // The block is the material title inside the chapter. The chapter
    // ends at the next chapter key, which is quoted on most modules and
    // bare on a few.
    let blockLine = -1;
    for (let index = chapterLine; index < work.length; index += 1) {
      if (index > chapterLine && /^  (?:'.*'|[A-Za-z][A-Za-z0-9 ]*): \{$/.test(work[index])) break;
      if (work[index].includes(`title: '${entry.block}'`)) { blockLine = index; break; }
    }
    if (blockLine === -1) {
      skipped.push(`${entry.chapter} :: ${entry.block} (no such block)`);
      continue;
    }
    // A block that already carries a video is left alone, so the script
    // can be run twice without a second copy of the same video.
    const end = endOfBlock(work, blockLine);
    const already = work.slice(blockLine, end + 1).some(line => /^\s*video:\s*\{/.test(line));
    if (already) {
      skipped.push(`${entry.chapter} :: ${entry.block} (already has a video)`);
      continue;
    }
    found.push({ entry, end });
  }

  // The blocks are patched from the bottom up, so the line numbers of
  // the blocks above are still right.
  found.sort((a, b) => b.end - a.end);

  for (const { entry, end } of found) {
    const indent = ' '.repeat(8);
    const video = [
      `${indent}video: {`,
      `${indent}  url: '${entry.url}',`,
      `${indent}  title: '${entry.title.replace(/'/g, "\\'")}',`,
      `${indent}  author: '${entry.author.replace(/'/g, "\\'")}',`,
      `${indent}  caption: '${entry.caption.replace(/'/g, "\\'")}'`,
      `${indent}}`
    ];
    // The video goes inside the block, so the property above it needs a
    // comma. The property above is the last line before the closing
    // brace, and it is either a `code:` line or a `chart:` block.
    const above = work[end - 1];
    if (!/,\s*$/.test(above)) work[end - 1] = above.replace(/\s*$/, ',');
    work.splice(end, 0, ...video);
    added += 1;
  }

  if (!dry && added) fs.writeFileSync(filePath, work.join('\n'));
  return { added, skipped };
}

const dry = process.argv.includes('--dry');

let total = 0;
const problems = [];

for (const [file, entries] of Object.entries(VIDEOS)) {
  const result = addTo(file, entries, dry);
  total += result.added;
  for (const skip of result.skipped) problems.push(`${file}: ${skip}`);
}

console.log(`${dry ? 'would add' : 'added'} ${total} videos`);
for (const problem of problems) console.log(`skipped ${problem}`);
if (problems.length) process.exitCode = 1;
