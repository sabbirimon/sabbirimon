import fs from 'node:fs';
import {chapterPlacement,courseModules} from '../docs/learning-modules.js';
import {allExercises,addImportedExercises} from '../docs/lab.js';
import {toExercises,TRACK_CURRICULUM,firstSentence} from '../docs/lab-curriculum.js';

import {scenarios} from '../docs/systems-models.js';
import {progressKey} from '../docs/progress-store.js';
import {TRACKS} from '../docs/lab-tracks.js';

const docs=new URL('../docs/',import.meta.url);
const read=name=>JSON.parse(fs.readFileSync(new URL('data/'+name+'.json',docs),'utf8'));
const origin='https://imon.com.bd/';
const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
addImportedExercises([...toExercises(read('lab-curriculum')),...toExercises(read('lab-course-w3'))]);

/**
 * The exercises for one track.
 *
 * The four original tracks have their own exercise lists. Every other
 * track reads its own JSON file, named by the registry, so adding a
 * track needs no change here.
 */
function exercisesFor(track){
  if(track.id==='code')return allExercises();
  if(track.id==='ai')return read('ai-course').exercises;
  if(track.id==='circuits')return read('circuits-course').exercises;
  if(track.id==='systems')return scenarios;
  const file=TRACK_CURRICULUM[track.id];
  if(!file)return [];
  const path=new URL(file.replace('./data/','data/'),docs);
  // A track whose material is still being written stays out of the
  // catalog rather than breaking the build.
  if(!fs.existsSync(path))return [];
  return read(file.replace('./data/','').replace('.json','')).exercises;
}

const courses=TRACKS.map(track=>{
  const exercises=exercisesFor(track);
  return {
    id:track.id,title:track.title,subject:track.subject,
    // The exam paper is filed under its own key, which is not always
    // the same as the track id. The C track is `systems-c` on the site
    // and `c` on the exam paper.
    exam:track.exam,
    url:origin+track.lab,quizUrl:origin+track.lab+'#course-quiz',
    exercises:exercises.map(({id,title,chapter,brief,origin:attribution,source})=>({id,title:title||firstSentence(brief),chapter,brief,origin:attribution||'',source:source||'',url:origin+track.lab+'?exercise='+encodeURIComponent(id)}))
  };
}).filter(course=>course.exercises.length);
const count=courses.reduce((total,c)=>total+c.exercises.length,0);
function courseSection(course){
  const chapters=new Map();
  for(const e of course.exercises){
    if(!chapters.has(e.chapter))chapters.set(e.chapter,[]);
    chapters.get(e.chapter).push(e);
  }
  const modules=courseModules(course.id,[...chapters.keys()]);
  const questions=chapters.get('JavaScript · Quiz')?.length || 0;
  const counts=`${modules.length-(questions?1:0)} modules · ${course.exercises.length-questions} exercises`+(questions?' · '+questions+' quiz questions':'');
  const navigation=modules.map(module=>{
    const sections=[...chapters].filter(([name])=>chapterPlacement(course.id,name).module===module);
    return `<div class="course-module${module==='Quiz & Q&A'?' course-question-bank':''}"><h3>${escape(module)}</h3>${sections.map(([name,list])=>{
      const level=chapterPlacement(course.id,name).level;
      return `<details data-level="${escape(level)}"><summary><span>${escape(name)}</span><small>${escape(level)} · ${list.length} ${list.length===1?'lesson':'lessons'}</small></summary><ol>${list.map(e=>`<li data-brief="${escape(e.brief || '')}"><a href="${escape(e.url.slice(origin.length))}">${escape(e.title)}</a></li>`).join('\n')}</ol></details>`;
    }).join('\n')}</div>`;
  }).join('\n');
  return `<section id="${course.id}"><div class="course-cover"><img width="900" height="300" src="art/${course.id==='systems'?'waterfall-valley':'lab-'+course.id}.webp" alt="" loading="lazy"><canvas data-learning-art="${course.id}" width="480" height="160" aria-hidden="true"></canvas></div><div class="catalog-copy"><h2>${escape(course.title)}</h2><p>${escape(course.subject)} · ${counts}</p><div class="track-actions"><a href="learn/${course.id}/">Study chapters</a><a href="${course.url.slice(origin.length)}">Enter workbench</a><a href="exams/?track=${course.exam}">Practical exam</a><a href="${new URL(course.quizUrl).pathname.slice(1)}#course-quiz">Take the ${escape(course.title)} quiz</a></div>
${navigation}
</div></section>`;
}
const description='Browse '+count+' free browser exercises in web development, AI, electronics and systems, grouped by course and chapter. Open any lesson or take a course quiz.';
const schema={'@context':'https://schema.org','@type':'CollectionPage',name:'IMON course catalog',url:origin+'courses.html',description,mainEntity:{'@type':'ItemList',itemListElement:courses.map((c,i)=>({'@type':'ListItem',position:i+1,item:{'@type':'Course','@id':c.url+'#course',name:c.title,url:c.url,description:c.subject,isAccessibleForFree:true}}))}};
const html=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Course catalog · IMON.world</title><meta name="description" content="${description}">
<link rel="canonical" href="${origin}courses.html"><link rel="alternate" type="application/json" href="data/course-index.json" title="Course and exercise index">
<meta property="og:title" content="Course catalog · IMON.world"><meta property="og:description" content="${description}"><meta property="og:image" content="${origin}art/course-valley.webp"><meta property="og:url" content="${origin}courses.html">
<script type="module" src="learning-art.js"></script><link rel="icon" href="icon.svg"><link rel="stylesheet" href="studio.css"><script type="application/ld+json">${JSON.stringify(schema)}</script><link rel="stylesheet" href="quests.css"><script type="module" src="quests.js" data-quest-page="courses"></script>
<link rel="stylesheet" href="site-public.css"><script type="module" src="site-public.js" data-public-page="courses"></script><link rel="stylesheet" href="study-nav.css"><link rel="stylesheet" href="course-world.css"><script type="module" src="catalog-filter.js"></script></head>
<body class="catalog-page"><header class="course-topbar"><a class="course-brand" href="./#learn"><span class="course-brand-mark" aria-hidden="true">I</span>IMON.world</a><nav aria-label="Learning resources"><a href="practice/index.html">Interview practice</a><a href="language-syllabi.html">Language syllabi</a><a href="library.html">Library</a><a href="exams/">Exams</a><a href="progress.html">My progress</a></nav></header><main>
<div class="course-valley">
  <canvas data-learning-art="valley" width="540" height="225" aria-hidden="true"></canvas>
  <div class="valley-copy"><h1><span>Coding</span> <span>Adventure</span></h1><p>Choose a learning track and build something in your browser.</p><a class="valley-cta" href="#catalog">Course catalog</a></div>
  <button type="button" class="valley-motion" data-cover-motion hidden>Pause animation</button>
</div>
<div class="catalog-heading" id="catalog" tabindex="-1"><h2>Course catalog</h2><p>${courses.length} learning tracks · ${count} hands-on exercises</p></div>
<form role="search" class="course-find"><label>Search lessons <input type="search" id="find-lesson" placeholder="Topic, lesson or chapter"></label><output id="find-count" aria-live="polite"></output></form>
<details class="track-directory"><summary>Browse all ${courses.length} tracks</summary>
<nav class="course-track-links" aria-label="Courses">${courses.map(c=>`<a href="#${c.id}">${escape(c.title)}</a>`).join('')}</nav>
</details>
<div class="catalog-list">${courses.map(courseSection).join('\n')}</div><section class="catalog-resources"><h2>Open practice materials</h2><p>Try the <a href="ai-lab.html?exercise=exercism-leapyear-leap">Python practice studio</a> or <a href="lab.html?exercise=mdn-spending-caption">HTML table workshop</a>. Each includes worked answers and checks in your browser. See how your results compare on the <a href="leaderboard.html">practice leaderboard</a>.</p><p>Python cases adapted from Exercism (<a href="data/exercism-license.txt">MIT license</a>). Table examples adapted from MDN Learning Area (<a href="data/mdn-license.txt">CC0</a>).</p></section></main><nav class="site-utilities" aria-label="Site information"><a href="sitemap.html">Site map</a><a href="quests.html">Quest journal</a><a href="privacy.html">Privacy policy</a><a href="credits.html">Source credits</a><button type="button" data-open-privacy>Cookie settings</button></nav></body></html>
`;
for(const [path,content] of [['courses.html',html],['data/course-index.json',JSON.stringify({language:'en',exerciseCount:count,courses},null,2)+'\n']]){
  const url=new URL(path,docs);
  if(process.argv.includes('--check')){
    if(fs.readFileSync(url,'utf8')!==content)throw Error('Stale catalog. Run node scripts/course-catalog.mjs');
  }else fs.writeFileSync(url,content);
}
const boardUrl=new URL('learning-board.sql',import.meta.url);
const board=fs.readFileSync(boardUrl,'utf8');
const groups=courses.map(course=>{
  if(course.exercises.some(e=>!/^[a-z0-9_-]+$/i.test(e.id)))throw Error('Invalid exercise ID');
  const ids=course.exercises.map(e=>e.id).join(' ');
  return "select '"+progressKey(course.id)+"', unnest(string_to_array('"+ids+"',' '))";
});
const registry='-- BEGIN EXERCISE IDS\ndelete from public.learning_exercises;\ninsert into public.learning_exercises(track,exercise)\n'+groups.join('\nunion all\n')+';\n-- END EXERCISE IDS';
const nextBoard=board.replace(/-- BEGIN EXERCISE IDS[\s\S]*?-- END EXERCISE IDS/,registry);
if(process.argv.includes('--check')){
  if(nextBoard!==board)throw Error('Stale leaderboard exercise registry');
}else fs.writeFileSync(boardUrl,nextBoard);
console.log(count+' exercises in '+courses.length+' courses');
