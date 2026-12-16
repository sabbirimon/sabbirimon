import { projects } from './course-projects.mjs';
import { buildPaths } from './learning-paths.mjs';
const banks = new Map();
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {parseVideo} from '../docs/watch/video.js';
import {TRACKS} from '../docs/lab-tracks.js';

const docs = new URL('../docs/', import.meta.url);
const read = name => JSON.parse(fs.readFileSync(new URL('data/' + name + '.json', docs)));
const catalog = new Map(read('course-index').courses.map(course => [course.id, course]));
const checking = process.argv.includes('--check');
const escape = value => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const slug = value => value.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const link = (href, label) => `<a href="${escape(href)}">${escape(label)}</a>`;
function page(title, body, prefix) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escape(title)} · IMON World</title><link rel="stylesheet" href="${prefix}study.css"></head>
<body><header><nav aria-label="Site">${link(prefix+'courses.html','Course catalog')}${link(prefix+'watch/','Video library')}${link(prefix+'progress.html','My progress')}</nav></header><main>${body}</main></body></html>
`;
}
function save(path, html) {
  const location = new URL(path, docs);
  if (checking) {
    if (fs.readFileSync(location, 'utf8') !== html) throw Error('Regenerate '+path+' with scripts/build-study-pages.mjs');
    return;
  }
  fs.mkdirSync(new URL('./', location), {recursive:true});
  fs.writeFileSync(location, html);
}
const tutorialTopics = {
  ai:'Math and AI', code:'Web development', 'data-engineering':'SQL and data',
  devops:'Containers and DevOps', java:'Java', kubernetes:'Kubernetes',
  python:'Python', sql:'SQL and data', 'systems-c':'C and C++', tooling:'Git'
};
const interviewLanguages = {
  code:[['javascript','JavaScript']], java:[['java','Java'],['kotlin','Kotlin']],
  linux:[['bash','Bash']], mobile:[['swift','Swift'],['kotlin','Kotlin'],['dart','Dart']],
  php:[['php','PHP']], python:[['python','Python']], sql:[['sql','SQL']],
  'systems-c':[['c','C'],['cpp','C++']], typescript:[['typescript','TypeScript']]
};
const lessons = new Map();
const videos = new Map();
for (const course of read('syllabus').courses) {
  const track = TRACKS.find(item => item.id === course.id);
  const chapterModule = await import(new URL(track.chapters, docs));
  const bank = Object.values(chapterModule).find(value => {
    const entries = Object.values(value ?? {});
    return entries.length > 0 && entries.every(entry => typeof entry?.goal === 'string');
  });
  if (!bank) throw Error('Missing chapter bank for '+course.id);
  const listing = catalog.get(course.id);
  const chapters = course.modules.flatMap(module => module.chapters);
  const slugs = chapters.map(chapter => slug(chapter.name));
  const paths = new Map(chapters.map((chapter, index) => {
    const base = slugs[index];
    const suffix = slugs.indexOf(base) === slugs.lastIndexOf(base)
      ? '' : '-'+createHash('sha256').update(chapter.name).digest('hex').slice(0,8);
    return [chapter.name, base+suffix+'.html'];
  }));
  const folder = 'learn/'+course.id+'/';
  const lab = new URL(course.url).pathname.slice(1);
  const contents = course.modules.map(module => `<section><h3>${escape(module.name)}</h3><ol>${module.chapters.map(chapter => `<li>${link(paths.get(chapter.name), chapter.name)}<p>${escape(chapter.goal)}</p></li>`).join('')}</ol></section>`).join('');
  banks.set(course.id,{course,listing,paths,chapters});
  const tutorialTopic = tutorialTopics[course.id] || course.title;
  const tutorials = link('../../watch/?topic='+encodeURIComponent(tutorialTopic),'Video tutorials');
  const header = `<div class="guide-head"><small>${escape(course.level)} · ${chapters.length} chapters · ${listing.exercises.length} activities</small><h1>${escape(course.title)}</h1><p>${escape(course.summary)}</p><nav class="study-actions" aria-label="Course actions">${link(paths.get(chapters[0].name),'Start learning')}${link('../../'+lab,'Open lab')}${tutorials}${link('../../'+lab+'#course-quiz','Course quiz')}${link('../../exams/?track='+listing.exam, 'Take practical exam')}</nav></div>`;
  const interview = interviewLanguages[course.id]?.map(([id, name]) => link('../../practice/'+id+'.html', name));
  const practicePaths = interview ? `<section><h2>Interview practice</h2><nav aria-label="Practice languages">${interview.join('')}</nav></section>` : '';
  const intro = course.id==='code' ? '<h2 id="syllabus">Web development syllabus</h2>' : '<h2 id="syllabus">Course syllabus</h2>';
  const studyGuide = `<details class="guide-note"><summary>How to study this course</summary><p>${escape(course.outcome)}</p><p>Start with the first chapter. Recreate the worked example in the lab and compare the result with your prediction. Revisit a difficult topic before taking the quiz or practical exam.</p></details>`;
  const [projectTitle,brief,example,check]=projects[course.id];
  const project=`<section class="course-project"><small>COURSE PROJECT</small><h2>${escape(projectTitle)}</h2><p>${escape(brief)}</p><h3>Worked checkpoint</h3><p>${escape(example)}</p><h3>Test your result</h3><p>${escape(check)}</p></section>`;
  const overview = (course.id==='code'?intro+header:header+intro)+studyGuide+contents+project+practicePaths;
  if(course.id==='code') banks.get(course.id).overview=overview;
  else save(folder+'index.html',page(course.title,overview,'../../'));
  for (const [index, chapter] of chapters.entries()) {
    const material = bank[chapter.name]?.material;
    if (!Array.isArray(material)) throw Error('Missing study material for '+chapter.name);
    const blocks = material.map(block => {
      const paragraphs = String(block.body ?? '').split(/\n{2,}/).filter(Boolean).map(body => `<p>${escape(body)}</p>`).join('');
      const parsed = block.video?.url && parseVideo(block.video.url);
      if (parsed && block.video.title) {
        const record = videos.get(parsed.original) ?? {title:block.video.title, url:parsed.original, provider:parsed.provider, topics:[]};
        if (!record.topics.includes(course.title)) record.topics.push(course.title);
        videos.set(parsed.original, record);
      }
      const video = parsed ? `<p>${link('../../watch/?video='+encodeURIComponent(block.video.url),block.video.title || 'Watch the video')}</p>` : '';
      return `<section><h2>${escape(block.title)}</h2>${paragraphs}${block.code ? `<pre><code>${escape(block.code).replace(/^=======$/gm, "&#61;======")}</code></pre>` : ''}${video}</section>`;
    }).join('');
    const exercises = listing.exercises.filter(item => item.chapter === chapter.name);
    const practice = exercises.length ? `<section><h2>Practice</h2><ul>${exercises.map(item => `<li>${link('../../'+new URL(item.url).pathname.slice(1)+new URL(item.url).search,item.title)}</li>`).join('')}</ul></section>` : '';
    const assessment = chapter.exam ? `<section><h2>Check your understanding</h2><p>${escape(chapter.exam)}</p></section>` : '';
    const guide = course.id==='systems' && chapter.name==='System design' ? `
      <section><h2>Design review</h2>
      <p>${link('https://github.com/sabbirimon/system-design-primer','Read the System Design Primer')}</p>
      <p>Design a product catalog that serves 2,000 item reads per second during a sale. The database can serve 400 reads per second. Price updates must appear within a minute.</p>
      <ol><li>Calculate the minimum steady cache hit rate.</li><li>Choose a cache lifetime and explain how price updates reach readers.</li><li>Explain what happens after the cache is emptied. Describe what you would measure before increasing traffic.</li></ol>
      <details><summary>Compare your design</summary><p>At least 80% of reads need to hit the cache to stay within the database limit. At 90%, the database sees 200 reads per second. Use a lifetime under one minute and invalidate entries when prices change. On a cold start, warm popular items or limit requests to the origin. Monitor hit rate, origin requests, database saturation, and how long it takes price changes to appear.</p></details>
      </section>` : '';
    const navigation = `<nav aria-label="Chapter navigation">${chapters[index-1] ? link(paths.get(chapters[index-1].name),'Previous chapter') : ''}${chapters[index+1] ? link(paths.get(chapters[index+1].name),'Next chapter') : link('../../exams/?track='+listing.exam, 'Take practical exam')}</nav>`;
    const body = `<p>${link('./',course.title)}</p><h1>${escape(chapter.name)}</h1><p>${escape(chapter.goal)}</p>${blocks}${guide}${assessment}${practice}${navigation}`;
    save(folder+paths.get(chapter.name),page(chapter.name,body,'../../'));
    lessons.set(course.id, (lessons.get(course.id) ?? 0)+1);
  }
}
save('learn/code/index.html',page('Code Lab · Coding paths',buildPaths(banks,save,page,escape)+banks.get('code').overview,'../../'));
save('data/study-videos.json' ,JSON.stringify([...videos.values()],null,2)+'\n');
console.log(`${lessons.size} course pages and ${[...lessons.values()].reduce((total,count)=>total+count,0)} chapter pages ${checking?'checked':'built'}`);
