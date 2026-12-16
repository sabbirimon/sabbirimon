/**
 * The track switcher.
 *
 * A row of links to every course, so a learner on one course can move
 * to another without going back to the catalog. It is built from the
 * registry so it always lists every course there is.
 */

import { TRACKS } from '../docs/lab-tracks.js';

/** The name shown on the switcher, which is shorter than the full title. */
const SHORT = {
  code: 'Code',
  ai: 'AI',
  'ml-engineering': 'ML Engineering',
  'llm-engineering': 'LLM Engineering',
  circuits: 'Circuits',
  systems: 'Systems',
  networking: 'Networking',
  support: 'Device Support',
  sql: 'SQL',
  typescript: 'TypeScript',
  node: 'Node.js',
  react: 'React',
  django: 'Django',
  devops: 'DevOps',
  python: 'Python',
  mobile: 'Mobile',
  php: 'PHP',
  java: 'Java',
  'systems-c': 'C & C++',
  frontend: 'Frontend',
  tooling: 'Tooling',
  linux: 'Linux',
  cloudflare: 'Cloudflare',
  'data-engineering': 'Data Engineering',
  cloud: 'Cloud',
  kubernetes: 'Kubernetes',
  security: 'Security'
};

/**
 * The switcher for one course.
 *
 * The current course is marked with `aria-current`, and the switcher
 * carries the course it belongs to so the page script can find it.
 */
export function switcher(track) {
  const links = TRACKS.map(other => {
    const current = other.id === track.id ? ' aria-current="page"' : '';
    return `<a href="${other.lab}"${current}>${SHORT[other.id] || other.title}</a>`;
  }).join('');
  return `<nav class="track-switch" aria-label="Learning tracks" data-track-switch="${track.id}">` +
    `<a class="guide-link" href="learn/${track.id}/index.html">Course guide &amp; syllabus →</a>` +
    `<details><summary>Change lab</summary><div>` + links +
    `<a href="exams/?track=${track.exam}">Practical exam →</a></div></details></nav>`;
}
