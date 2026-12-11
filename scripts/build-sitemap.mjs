/**
 * Build the two sitemaps.
 *
 * The XML sitemap and the HTML site map both have to list every page on
 * the site, and a track added to the registry has to appear in both
 * without anybody remembering to type it out again. So both files are
 * generated here from the track registry and the list of pages on disk.
 *
 * Run: node scripts/build-sitemap.mjs
 */

import fs from 'node:fs';

const docs = new URL('../docs/', import.meta.url);
const { TRACKS } = await import('../docs/lab-tracks.js');

const SITE = 'https://imon.com.bd';

/**
 * The pages that are not tracks, in the order they are shown.
 *
 * A directory page is written with a trailing slash, because that is
 * the address the site links to.
 */
const PAGES = [
  { path: '', title: 'Home' },
  { path: 'exams/', title: 'Practical exams' },
  { path: 'watch/', title: 'Video player' },
  { path: 'guide/', title: 'Visitor guide and rulebook' },
  { path: 'sounds/', title: 'Field recordings' },
  { path: 'courses.html', title: 'Course catalog' },
  { path: 'search.html', title: 'Search the course material' },
  { path: 'library.html', title: 'Learning library' },
  { path: 'aws-sim.html', title: 'AWS VPC simulator' },
  { path: 'progress.html', title: 'My learning progress' },
  { path: 'leaderboard.html', title: 'Practice leaderboard' },
  { path: 'quests.html', title: 'Mystery quest journal' },
  { path: 'arcade/', title: 'Pixel Arcade' },
  { path: 'arcade/puzzles/', title: 'Word and brain games' },
  { path: 'ticket-rush/', title: 'Ticket Rush help desk simulator' },
  { path: 'ticket-rush/guide.html', title: 'Ticket Rush guide' },
  { path: 'gridworks/', title: 'Gridworks' },
  { path: 'tools/', title: 'Developer toolbox and sound library' },
  { path: 'meshlit/', title: 'Meshlit' },
  { path: 'hyperl/', title: 'HyperL' },
  { path: 'login.html', title: 'Sign in' },
  { path: 'privacy.html', title: 'Privacy policy' },
  { path: 'credits.html', title: 'Source credits' },
  { path: 'syllabus.html', title: 'Course syllabi' },
  { path: 'language-syllabi.html', title: 'Language and technology syllabi' },
  { path: 'sitemap.html', title: 'Site map' },
  { path: 'admin/', title: 'Administration' }
];

/**
 * The files that are linked from the human site map but are not pages.
 *
 * The XML sitemap lists addresses a search engine should index, and a
 * plain-text file has no canonical URL and no meta description, so it
 * does not belong there. It is still worth a link on the human map,
 * because that is where a reader looks for it.
 */
const TEXT_FILES = [
  { path: 'llms.txt', title: 'Agent guide', note: 'A plain-text map of the site for language models' }
];

/**
 * The track pages.
 *
 * The four tracks that have a hand-written workbench and the rest that
 * use the shared one all have their own page, so each one gets a line
 * in the sitemap and a link in the site map.
 */
const trackPages = TRACKS.map(track => ({
  path: track.lab,
  title: track.title,
  note: track.subject
}));

/**
 * The shared workbench.
 *
 * It is reachable on its own, because a learner can arrive with a
 * track in the query string.
 */
const WORKBENCH = { path: 'track-lab.html', title: 'Shared track workbench', note: 'Every course in one workbench' };

/** The pages that are on disk but are not worth showing a visitor. */
const HIDDEN = new Set(['sitemap.xml']);

/**
 * Whether a page asks a search engine to leave it out of the index.
 *
 * A page that says `noindex` and a sitemap that lists it contradict
 * each other: one asks for the page to be ignored and the other asks
 * for it to be fetched. So the robots tag decides, rather than a list
 * kept by hand that goes stale.
 */
function isNoIndex(path) {
  const name = path === '' ? 'index.html' : path.endsWith('/') ? path + 'index.html' : path;
  const file = new URL(name, docs);
  if (!fs.existsSync(file)) return false;
  const text = fs.readFileSync(file, 'utf8');
  const robots = text.match(/<meta\s+name=["']robots["']\s+content=["']([^"']*)["']/i);
  return Boolean(robots && /noindex/i.test(robots[1]));
}

/** The address of a page on the live site. */
const url = path => SITE + (path === '' ? '/' : '/' + path);

/** The address a link on the page uses. */
const href = path => (path === '' ? './' : path);

// -----------------------------------------------------------------------
// The XML sitemap.
// -----------------------------------------------------------------------

const all = [...PAGES, ...trackPages, WORKBENCH];
const listed = [...all, ...TEXT_FILES];

// A page that opts out of the index is left out of the XML sitemap but
// stays on the human map, because a reader may still want to reach it.
const indexed = all.filter(page => !isNoIndex(page.path));

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...indexed.map(page => '  <url><loc>' + url(page.path) + '</loc></url>'),
  '</urlset>',
  ''
].join('\n');

fs.writeFileSync(new URL('sitemap.xml', docs), xml);

// -----------------------------------------------------------------------
// The HTML site map.
// -----------------------------------------------------------------------

const item = page => {
  const label = page.note
    ? page.title + ' — ' + page.note
    : page.title;
  return '    <li><a href="' + href(page.path) + '">' + escape(label) + '</a></li>';
};

const escape = text => text
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Site map · IMON.world</title><meta name="description" content="Find all IMON World courses, games, tools and help pages."><link rel="canonical" href="https://imon.com.bd/sitemap.html"><link rel="icon" href="icon.svg"><link rel="stylesheet" href="studio.css"><link rel="stylesheet" href="site-public.css"><script type="module" src="site-public.js" data-public-page="sitemap"></script></head><body class="catalog-page"><main><h1>Site map</h1><ul>
${PAGES.map(item).join('\n')}
${trackPages.map(item).join('\n')}
${item(WORKBENCH)}
${TEXT_FILES.map(item).join('\n')}
</ul></main><nav class="site-utilities" aria-label="Site information"><a href="sitemap.html">Site map</a><a href="quests.html">Quest journal</a><a href="privacy.html">Privacy policy</a><a href="credits.html">Source credits</a><button type="button" data-open-privacy>Cookie settings</button></nav></body></html>
`;

fs.writeFileSync(new URL('sitemap.html', docs), html);

console.log(
  'the sitemaps now list ' + listed.length + ' pages: '
  + PAGES.length + ' site pages, '
  + trackPages.length + ' track pages, 1 shared workbench, '
  + TEXT_FILES.length + ' text file; '
  + (all.length - indexed.length) + ' of them ask not to be indexed');
