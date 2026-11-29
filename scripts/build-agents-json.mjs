/**
 * Keep the agent description in step with the site.
 *
 * The file says how many courses there are, how many exercises each
 * one holds and which pages exist. Every one of those numbers was
 * hand-written and went stale as soon as a course was added, so the
 * parts that come from the course index are generated here.
 *
 * Run: node scripts/build-agents-json.mjs
 */

import fs from 'node:fs';

const docs = new URL('../docs/', import.meta.url);
const index = JSON.parse(fs.readFileSync(new URL('data/course-index.json', docs), 'utf8'));

const agentsPath = new URL('.well-known/agents.json', docs);
const agents = JSON.parse(fs.readFileSync(agentsPath, 'utf8'));

const courseCount = index.courses.length;
const exerciseCount = index.exerciseCount;

// The entry points that have a hand-written summary, because they are
// simulations rather than editors. Their counts still come from the
// index so they cannot go stale.
const KNOWN = {
  '/lab.html': 'A browser practice lab for HTML, CSS and JavaScript: lesson panel, file rail, editor, live preview and terminal. Exercises carry a goal, study material, exam instructions and an outcome; correct answers pay XP, wrong answers explain what is wrong, where and how to fix it.',
  '/ai-lab.html': 'Learn Python, machine learning and system design. Python runs in the browser through a small teaching interpreter, with a fake HTTP client and an in-memory SQL engine.',
  '/ml-engineering.html': 'The training bench for machine learning: fine-tuning, the tensor and autodiff machinery, the MLOps pipeline and model deployment, each with the material behind the exercises.',
  '/llm-engineering.html': 'The application bench for language models: the Claude API, embeddings, retrieval and agent loops, each with the material behind the exercises.',
  '/circuits.html': 'Build virtual circuits, change their connections, and inspect signals on a scope.'
};

const pathOf = course => '/' + course.url.replace('https://imon.com.bd/', '');

const entryFor = course => ({
  path: pathOf(course),
  title: course.title,
  summary: 'Learn ' + course.subject.toLowerCase() + ' through '
    + course.exercises.length + ' exercises in '
    + new Set(course.exercises.map(e => e.chapter)).size + ' chapters, '
    + 'with a practical exam paper.'
});

// The four original workbenches keep the hand-written summaries that
// say what makes each one different, but their counts come from the
// index so they cannot go stale.
for (const course of index.courses) {
  const path = pathOf(course);
  if (!(path in KNOWN)) continue;
  let entry = agents.entryPoints.find(e => e.path === path);
  if (!entry) {
    entry = { path, title: course.title, summary: KNOWN[path] };
    agents.entryPoints.push(entry);
  } else {
    entry.summary = KNOWN[path];
  }
  const chapters = new Set(course.exercises.map(e => e.chapter)).size;
  entry.summary = entry.summary
    .replace(/\d+ exercises? in \w+ chapters?/, course.exercises.length + ' exercises in ' + chapters + ' chapters');
}

const existing = agents.entryPoints;
const present = new Set(existing.map(e => e.path));
const added = index.courses
  .filter(c => !present.has(pathOf(c)))
  .map(entryFor);

// The course entry points sit after the catalog and before the
// non-course pages, so the file keeps a sensible order.
const catalogAt = existing.findIndex(e => e.path === '/courses.html');
const head = existing.slice(0, catalogAt + 1);
const tail = existing.slice(catalogAt + 1);

/**
 * Whether a page the file already names is still on disk.
 *
 * A course that is renamed or split leaves an entry behind, and an entry
 * that points at a page which is not there is worse than no entry: an
 * agent that follows it gets a 404. So anything that no longer exists is
 * dropped rather than kept.
 */
const stillThere = path => {
  const file = new URL(path.replace(/^\//, ''), docs);
  return fs.existsSync(file);
};

agents.entryPoints = [...head, ...added, ...tail].filter(entry => stillThere(entry.path));

/*
 * The source credits page.
 *
 * It is not a course, so the loop above does not add it, but an agent
 * that wants to know where the material came from needs to find it.
 * It sits next to the privacy notice, which is the other page about
 * what the site does and does not do.
 */
if (!agents.entryPoints.some(e => e.path === '/credits.html')) {
  const privacyAt = agents.entryPoints.findIndex(e => e.path === '/privacy.html');
  const entry = {
    path: '/credits.html',
    title: 'Source credits',
    summary: 'Where the course material came from: every source family, the licence that comes with it, and how many exercises each one covers. The counts are generated from the published course data.'
  };
  if (privacyAt === -1) {
    agents.entryPoints.push(entry);
  } else {
    agents.entryPoints.splice(privacyAt + 1, 0, entry);
  }
}

/*
 * The syllabus page.
 *
 * It is what an agent reads to learn the shape of a course before it
 * starts: the modules in order, the chapters in each one, and the
 * hours each module takes. It sits beside the course catalog.
 */
if (!agents.entryPoints.some(e => e.path === '/syllabus.html')) {
  const catalogAt = agents.entryPoints.findIndex(e => e.path === '/courses.html');
  const entry = {
    path: '/syllabus.html',
    title: 'Course syllabi',
    summary: 'The plan for every course on the site: the modules in teaching order, the chapters in each module, the hours each one takes, and what you will be able to do at the end of the course.'
  };
  if (catalogAt === -1) {
    agents.entryPoints.push(entry);
  } else {
    agents.entryPoints.splice(catalogAt + 1, 0, entry);
  }
}

// The machine-readable list names the course data file of every track
// that keeps one.
const DATA_FILE = {
  code: '/data/lab-curriculum.json',
  ai: '/data/ai-course.json',
  circuits: '/data/circuits-course.json',
  'ml-engineering': '/data/lab-track-ml-engineering.json',
  'llm-engineering': '/data/lab-track-llm-engineering.json',
  networking: '/data/lab-track-networking.json',
  support: '/data/lab-track-support.json',
  sql: '/data/lab-track-sql.json',
  typescript: '/data/lab-track-typescript.json',
  node: '/data/lab-track-node.json',
  react: '/data/lab-track-react.json',
  django: '/data/lab-track-django.json',
  devops: '/data/lab-track-devops.json',
  python: '/data/lab-track-python.json',
  mobile: '/data/lab-track-mobile.json',
  php: '/data/lab-track-php.json',
  java: '/data/lab-track-java.json',
  'systems-c': '/data/lab-track-systems-c.json',
  frontend: '/data/lab-track-frontend.json',
  tooling: '/data/lab-track-tooling.json',
  linux: '/data/lab-track-linux.json',
  'data-engineering': '/data/lab-track-data-engineering.json',
  cloud: '/data/lab-track-cloud.json',
  kubernetes: '/data/lab-track-kubernetes.json',
  security: '/data/lab-track-security.json'
};

const knownData = new Set(Object.values(DATA_FILE));
const dataEntries = index.courses
  .filter(c => DATA_FILE[c.id])
  .map(c => ({
    path: DATA_FILE[c.id],
    format: 'application/json',
    description: 'The ' + c.title + ' course: ' + c.exercises.length
      + ' exercises across ' + new Set(c.exercises.map(e => e.chapter)).size
      + ' chapters, with briefs, requirements and reference answers.'
  }));

const otherData = agents.machineReadable
  .filter(e => !knownData.has(e.path) && e.path !== '/data/course-index.json')
  .map(e => e.path === '/data/circuits-course.json'
    // The circuits file is already in the generated list.
    ? null : e)
  .filter(Boolean)
  .filter(e => stillThere(e.path));

agents.machineReadable = [
  {
    path: '/data/course-index.json',
    format: 'application/json',
    description: 'All ' + courseCount + ' courses with exercise IDs, titles, chapters, briefs and stable absolute exercise URLs, plus the quiz URL for each course.'
  },
  {
    path: '/data/credits.json',
    format: 'application/json',
    description: 'The source credits for every exercise: the upstream each family came from, the licence that comes with it, and how many exercises of each course it covers. It also lists the open sources the import pipeline may draw from.'
  },
  ...dataEntries,
  ...otherData
];

agents.site.courseCount = courseCount;
agents.site.exerciseCount = exerciseCount;

fs.writeFileSync(agentsPath, JSON.stringify(agents, null, 2) + '\n');

console.log(
  'the agent description now names ' + courseCount + ' courses, '
  + exerciseCount + ' exercises and ' + dataEntries.length + ' course data files');
