import fs from 'node:fs';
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
const syllabus=new Map(read('syllabus').courses.map(course=>[course.id,course]));
const subjects={
  'Programming languages':['python','typescript','php','java','systems-c'],
  'Web and mobile development':['code','node','react','django','mobile','frontend'],
  'AI and machine learning':['ai','ml-engineering','llm-engineering'],
  'Databases and data engineering':['sql','data-engineering'],
  'Cloud and DevOps':['devops','tooling','linux','cloudflare','cloud','kubernetes'],
  'Systems and electronics':['circuits','systems','networking','support','security']
};
function courseCard(course){
  const subject=Object.keys(subjects).find(name=>subjects[name].includes(course.id));
  if(!subject)throw Error('Missing catalog subject for '+course.id);
  const chapters=syllabus.get(course.id).modules.flatMap(module=>module.chapters);
  const cover=course.id==='systems'?'waterfall-valley':'lab-'+course.id;
  const study='learn/'+course.id+'/';
  return `<section id="${course.id}" class="catalog-card" data-subject="${escape(subject)}" data-topics="${escape(chapters.map(chapter=>chapter.name).join(' '))}" aria-labelledby="${course.id}-title">
  <div class="course-cover"><img width="900" height="300" src="art/${cover}.webp" alt="" loading="lazy"></div>
  <div class="catalog-copy">
    <span class="catalog-subject">${escape(subject)}</span>
    <h3 id="${course.id}-title"><a href="${study}">${escape(course.title)}</a></h3>
    <p>${escape(course.subject)}</p>
    <p class="catalog-meta">${chapters.length} chapters · ${course.exercises.length} practice activities</p>
    <div class="track-actions">
      <a href="${study}" aria-label="View course and syllabus for ${escape(course.title)}">View course</a>
      <a href="${course.url.slice(origin.length)}" aria-label="Open workbench for ${escape(course.title)}">Workbench</a>
      <a href="exams/?track=${course.exam}" aria-label="Take practical exam for ${escape(course.title)}">Exam</a>
    </div>
  </div>
</section>`;
}
const description='Explore '+courses.length+' free courses in programming, web development, AI, electronics and systems, with syllabi, browser exercises and practical exams.';
const schema={'@context':'https://schema.org','@type':'CollectionPage',name:'IMON course catalog',url:origin+'courses.html',description,mainEntity:{'@type':'ItemList',itemListElement:courses.map((c,i)=>({'@type':'ListItem',position:i+1,item:{'@type':'Course','@id':origin+'learn/'+c.id+'/',name:c.title,url:origin+'learn/'+c.id+'/',description:c.subject,isAccessibleForFree:true}}))}};
const html=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Course catalog · IMON.world</title><meta name="description" content="${description}">
<link rel="canonical" href="${origin}courses.html"><link rel="alternate" type="application/json" href="data/course-index.json" title="Course and exercise index">
<meta property="og:title" content="Course catalog · IMON.world"><meta property="og:description" content="${description}"><meta property="og:image" content="${origin}art/course-valley.webp"><meta property="og:url" content="${origin}courses.html">
<script type="module" src="learning-art.js"></script><link rel="icon" href="icon.svg"><link rel="stylesheet" href="studio.css"><script type="application/ld+json">${JSON.stringify(schema)}</script><link rel="stylesheet" href="quests.css"><script type="module" src="quests.js" data-quest-page="courses"></script>
<link rel="stylesheet" href="site-public.css"><script type="module" src="site-public.js" data-public-page="courses"></script><link rel="stylesheet" href="study-nav.css"><link rel="stylesheet" href="course-world.css"><script type="module" src="catalog-filter.js"></script></head>
<body class="catalog-page">
<a class="skip-link" href="#catalog">Skip to courses</a>
<header class="course-topbar">
  <a class="course-brand" href="./#learn"><span class="course-brand-mark" aria-hidden="true">I</span>IMON.world</a>
  <nav aria-label="Learning navigation"><a href="#catalog" aria-current="page">Courses</a><a href="practice/">Interview practice</a><a href="watch/">Videos</a><a href="exams/">Exams</a><a href="progress.html">My progress</a></nav>
</header>
<main>
<div class="course-valley">
  <canvas data-learning-art="valley" width="540" height="225" aria-hidden="true"></canvas>
  <div class="valley-copy"><h1><span>Courses</span></h1><p>Follow a syllabus, practise in the browser, and test what you learned.</p><a class="valley-cta" href="#catalog">Browse courses</a></div>
  <button type="button" class="valley-motion" data-cover-motion hidden>Pause animation</button>
</div>
<nav class="catalog-shortcuts" aria-label="Learning resources">
  <a href="language-syllabi.html">Language syllabi</a>
  <a href="syllabus.html">All course syllabi</a>
  <a href="search.html">Search study material</a>
  <a href="watch/">Tutorial playlists</a>
  <a href="watch/audio/">Music and podcasts</a>
</nav>
<div class="catalog-heading" id="catalog" tabindex="-1"><h2>Course catalog</h2><p>${courses.length} courses · ${count.toLocaleString('en')} practice activities</p></div>
<form role="search" class="course-find" hidden>
  <label for="find-course">Find a course <input type="search" id="find-course" placeholder="Python, React, Kubernetes…"></label>
  <label for="course-subject">Subject <select id="course-subject"><option value="">All subjects</option>${Object.keys(subjects).map(subject=>`<option>${escape(subject)}</option>`).join('')}</select></label>
  <button type="reset" class="catalog-reset">Clear filters</button>
  <output id="find-count" aria-live="polite"></output>
</form>
<div class="catalog-list">${courses.map(courseCard).join('\n')}</div>
<section class="catalog-resources"><h2>Open practice materials</h2><p>Try the <a href="ai-lab.html?exercise=exercism-leapyear-leap">Python practice studio</a> or <a href="lab.html?exercise=mdn-spending-caption">HTML table workshop</a>. Each includes worked answers and checks in your browser. See how your results compare on the <a href="leaderboard.html">practice leaderboard</a>.</p><p>Python cases adapted from Exercism (<a href="data/exercism-license.txt">MIT license</a>). Table examples adapted from MDN Learning Area (<a href="data/mdn-license.txt">CC0</a>).</p></section></main><nav class="site-utilities" aria-label="Site information"><a href="sitemap.html">Site map</a><a href="quests.html">Quest journal</a><a href="privacy.html">Privacy policy</a><a href="credits.html">Source credits</a><button type="button" data-open-privacy>Cookie settings</button></nav></body></html>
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
