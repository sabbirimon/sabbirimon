/**
 * The renderer for the chapter modules.
 *
 * Every track's chapter file has the same shape: a course card, then a map
 * of chapter name to the study material. The content is authored as plain
 * data and this file turns it into the module that the lab loads.
 *
 * The output is formatted to match the reference chapters — the networking
 * file — so the whole set reads as one body of work.
 */

/**
 * Quote a string for JavaScript source.
 *
 * Single quotes are the house style, so a string that holds one is written
 * with double quotes instead. Backticks and dollars are left alone inside
 * a single-quoted string, but a backslash has to survive.
 */
function quote(value) {
  const text = String(value);
  // A newline inside a single-line string has to be written as an escape,
  // so the escapes are put in first and the quotes are chosen afterwards.
  const escaped = text
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/\r/g, '\\r')
    .replace(/\t/g, '\\t');
  if (!escaped.includes("'")) return "'" + escaped + "'";
  if (!escaped.includes('"')) return '"' + escaped + '"';
  // A string with both kinds of quote is escaped the long way.
  return "'" + escaped.replace(/'/g, "\\'") + "'";
}

/**
 * Render one chapter entry.
 *
 * The four keys are always in the same order: the goal, the study
 * material, the exam and the outcome.
 */
function renderChapter(name, chapter) {
  const out = [];
  out.push('  ' + quote(name) + ': {');
  out.push('    goal: ' + quote(chapter.goal) + ',');
  out.push('    material: [');
  chapter.material.forEach((entry, index) => {
    const last = index === chapter.material.length - 1;
    out.push('      {');
    out.push('        title: ' + quote(entry.title) + ',');
    out.push('        body: ' + quote(entry.body) + ',');
    out.push('        code: ' + quote(entry.code));
    out.push('      }' + (last ? '' : ','));
  });
  out.push('    ],');
  out.push('    exam: ' + quote(chapter.exam) + ',');
  out.push('    outcome: ' + quote(chapter.outcome));
  out.push('  }');
  return out.join('\n');
}

/**
 * Render one tool card.
 *
 * The tools are the programs the learner will use for the track, so each
 * one carries the name, what it is for, where to get it and the first
 * steps with it.
 */
function renderTool(tool) {
  const out = [];
  out.push('    {');
  out.push('      name: ' + quote(tool.name) + ',');
  out.push('      purpose: ' + quote(tool.purpose) + ',');
  out.push('      download: ' + quote(tool.download) + ',');
  out.push('      linkText: ' + quote(tool.linkText) + ',');
  out.push('      tutorial: [');
  tool.tutorial.forEach((step, index) => {
    const last = index === tool.tutorial.length - 1;
    out.push('        ' + quote(step) + (last ? '' : ','));
  });
  out.push('      ],');
  out.push('      code: ' + quote(tool.code));
  out.push('    }');
  return out.join('\n');
}

/**
 * Render the whole module for one track.
 *
 * @param {object} spec
 * @param {string} spec.file        the file name to write, e.g. 'mobile-chapters.js'
 * @param {string} spec.prefix      the export prefix, e.g. 'MOBILE'
 * @param {string[]} spec.header    the lines of the header comment
 * @param {object} spec.course      the course card
 * @param {object} spec.chapters    the chapter bank
 */
export function renderModule(spec) {
  const out = [];

  out.push('/**');
  for (const line of spec.header) out.push(line.length ? ' * ' + line : ' *');
  out.push(' */');
  out.push('');
  out.push('/** The course card the catalog shows for this track. */');
  out.push('export const ' + spec.prefix + '_COURSE = {');
  out.push('  name: ' + quote(spec.course.name) + ',');
  out.push('  level: ' + quote(spec.course.level) + ',');
  out.push('  hours: ' + quote(spec.course.hours) + ',');
  out.push('  free: ' + Boolean(spec.course.free) + ',');
  out.push('  topics: [');
  spec.course.topics.forEach((topic, index) => {
    const last = index === spec.course.topics.length - 1;
    out.push('    ' + quote(topic) + (last ? '' : ','));
  });
  out.push('  ],');
  out.push('  outcome: ' + quote(spec.course.outcome) + ',');
  out.push('  needs: ' + quote(spec.course.needs) + ',');
  out.push('  tools: [');
  spec.course.tools.forEach((tool, index) => {
    const last = index === spec.course.tools.length - 1;
    const rendered = renderTool(tool).split('\n');
    out.push(...rendered);
    out[out.length - 1] = out[out.length - 1] + (last ? '' : ',');
  });
  out.push('  ]');
  out.push('};');
  out.push('');
  out.push('/** The chapter material, keyed by the chapter name the track shows. */');
  out.push('export const ' + spec.prefix + '_CHAPTERS = {');

  const names = Object.keys(spec.chapters);
  names.forEach((name, index) => {
    out.push(renderChapter(name, spec.chapters[name]));
    if (index !== names.length - 1) out[out.length - 1] = out[out.length - 1] + ',';
    out.push('');
  });
  out.pop();
  out.push('};');
  out.push('');

  return out.join('\n');
}
