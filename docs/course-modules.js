/**
 * The modules of every course, in the order they are taught.
 *
 * A module is a group of chapters. The first module of a course is free
 * to read; the rest are for members. The gate needs the list of modules
 * so it can tell which lessons to lock.
 *
 * The modules themselves are the ones the catalog and the workbenches
 * already use, so the gate and the rest of the site always agree about
 * which module a chapter belongs to. This file adds only the part the
 * gate needs: the chapter lists, read from the course data, so the
 * module list is derived rather than written out twice.
 */

import { courseModules as placedModules } from './learning-modules.js';

/**
 * Where each course's exercises live.
 *
 * The generated tracks share one loader. The four hand-written labs
 * each load their own file, and the Code Lab loads two: its own taster
 * course and the imported Codédex course.
 */
const COURSE_FILES = {
  code: ['./data/lab-course-w3.json'],
  ai: ['./data/ai-course.json'],
  'ml-engineering': ['./data/lab-track-ml-engineering.json'],
  'llm-engineering': ['./data/lab-track-llm-engineering.json'],
  circuits: ['./data/circuits-course.json'],
  linux: ['./data/lab-track-linux.json'],
  networking: ['./data/lab-track-networking.json'],
  support: ['./data/lab-track-support.json'],
  sql: ['./data/lab-track-sql.json'],
  typescript: ['./data/lab-track-typescript.json'],
  node: ['./data/lab-track-node.json'],
  react: ['./data/lab-track-react.json'],
  django: ['./data/lab-track-django.json'],
  devops: ['./data/lab-track-devops.json'],
  python: ['./data/lab-track-python.json'],
  mobile: ['./data/lab-track-mobile.json'],
  php: ['./data/lab-track-php.json'],
  java: ['./data/lab-track-java.json'],
  'systems-c': ['./data/lab-track-systems-c.json'],
  frontend: ['./data/lab-track-frontend.json'],
  tooling: ['./data/lab-track-tooling.json']
};

/**
 * The chapters of the Code Lab's own taster course.
 *
 * These are written in the lab's registry rather than a data file, so
 * they are named here.
 */
const CODE_TASTER_CHAPTERS = ['Markup basics', 'Styling basics', 'Logic basics'];

/**
 * The chapters of one course file, in the order they first appear.
 */
function chaptersOf(payload) {
  const exercises = Array.isArray(payload?.exercises) ? payload.exercises : [];
  const chapters = [];
  for (const exercise of exercises) {
    const chapter = exercise?.chapter;
    if (typeof chapter === 'string' && chapter && !chapters.includes(chapter)) {
      chapters.push(chapter);
    }
  }
  return chapters;
}

/**
 * Read a course file.
 *
 * In the browser the file is fetched. In a script the file is read from
 * the disk, so the build and the tests can ask a course what it holds.
 */
async function readCourse(file, fetchImpl) {
  try {
    if (typeof process !== 'undefined' && process.versions?.node) {
      const fs = await import('node:fs/promises');
      const path = await import('node:path');
      const { fileURLToPath } = await import('node:url');
      const here = path.dirname(fileURLToPath(import.meta.url));
      const text = await fs.readFile(path.join(here, file.replace('./', '')), 'utf8');
      return JSON.parse(text);
    }
    const response = await fetchImpl(file, { cache: 'no-cache' });
    if (!response?.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

/**
 * The chapters of a course, in the order the course teaches them.
 *
 * @param {string} track
 * @param {typeof fetch} [fetchImpl]
 * @returns {Promise<string[]>}
 */
export async function courseChapters(track, fetchImpl = globalThis.fetch) {
  const files = COURSE_FILES[track];
  const chapters = [];

  if (track === 'code') {
    // The taster course comes first, so the first module a reader meets
    // is the one they can open without signing in.
    chapters.push(...CODE_TASTER_CHAPTERS);
  }
  if (!files || !files.length) return chapters;

  for (const file of files) {
    const payload = await readCourse(file, fetchImpl);
    if (!payload) continue;
    for (const chapter of chaptersOf(payload)) {
      if (!chapters.includes(chapter)) chapters.push(chapter);
    }
  }
  return chapters;
}

/**
 * The modules of a course, in the order they are taught.
 *
 * @param {string} track
 * @param {typeof fetch} [fetchImpl]
 * @returns {Promise<string[]>}
 */
export async function courseModules(track, fetchImpl = globalThis.fetch) {
  const chapters = await courseChapters(track, fetchImpl);
  if (!chapters.length) return [];
  return placedModules(track, chapters);
}
