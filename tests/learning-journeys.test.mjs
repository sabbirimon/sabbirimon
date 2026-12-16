import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {TRACKS} from '../docs/lab-tracks.js';
import {exams} from '../docs/exams/cases.js';
import {projects} from '../scripts/course-projects.mjs';

const docs=new URL('../docs/',import.meta.url);
const read=name=>readFileSync(new URL(name,docs),'utf8');
const catalog=JSON.parse(read('data/course-index.json'));
test('Every catalog activity has a matching syllabus link, lab and exam',()=>{
  let total=0;
  for(const course of catalog.courses) {
    const track=TRACKS.find(t=>t.id===course.id);
    assert.equal(exams[track.exam].lab,track.lab);
    assert.ok(existsSync(new URL(track.lab,docs)));
    const folder='learn/'+course.id+'/';
    const overview=read(folder+'index.html');
    assert.ok(overview.includes('course-project'),course.id);
    assert.equal(projects[course.id].length,4);
    assert.ok(overview.includes('exams/?track='+course.exam),course.id);
    const ids=new Set();
    for(const page of readdirSync(new URL(folder,docs)).filter(name=>name.endsWith('.html'))){
      const html=read(folder+page);
      for(const [,href] of html.matchAll(/href="([^"]+)"/g)){
        const url=new URL(href,'https://imon.com.bd/'+folder);
        if(url.pathname==='/'+track.lab && url.searchParams.has('exercise'))ids.add(url.searchParams.get('exercise'));
      }
    }
    for(const ex of course.exercises){
      assert.ok(ids.has(ex.id),course.id+'/'+ex.id);
      total++;
    }
  }
  assert.equal(total,catalog.exerciseCount);
});
test('Coding path cards lead to individual course materials and practice',()=>{
  const index=read('learn/code/index.html');
  const paths=[...index.matchAll(/class="path-card" href="(path-[^"]+)"/g)];
  assert.ok(paths.length>=24);
  for(const [,path] of paths){
    const html=read('learn/code/'+path);
    assert.match(html,/Learning sequence/);
    assert.match(html,/\?exercise=/);
    for(const [,href] of html.matchAll(/href="([^"]+)"/g)){
      const url=new URL(href,new URL('learn/code/'+path,docs));
      if(url.protocol==='file:')assert.ok(existsSync(url),href);
    }
  }
});
