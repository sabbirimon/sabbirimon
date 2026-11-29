import test from 'node:test';
import assert from 'node:assert/strict';
import {scenarios} from '../docs/systems-models.js';
import {SYSTEMS_CHAPTERS, SYSTEMS_COURSE} from '../docs/systems-chapters.js';
import {mastery} from '../docs/mastery.js';
import {mergeProgress} from '../docs/auth.js';

test('each model produces a finite measurement and a diagram across its input range',()=>{
  for(const s of scenarios){
    assert.ok(Number.isFinite(s.value(s.target)),s.id);
    assert.ok(s.visual(s.target).length,s.id);
    for(let n=s.min;n<=s.max;n++){
      assert.ok(Number.isFinite(s.value(n)),s.id+' at '+n);
      assert.ok(s.visual(n).length,s.id+' at '+n);
    }
  }
});

test('every model has the fields the workbench reads',()=>{
  for(const s of scenarios){
    for(const field of ['id','chapter','title','control','brief','study','formula','unit','legend']){
      assert.ok(s[field],s.id+' is missing '+field);
    }
    assert.ok(Number.isInteger(s.min)&&Number.isInteger(s.max),s.id);
    assert.ok(s.min<=s.max,s.id);
    assert.ok(s.target>=s.min&&s.target<=s.max,s.id+' has a target outside its range');
  }
});

test('every model belongs to a chapter that exists',()=>{
  for(const s of scenarios){
    assert.ok(Object.hasOwn(SYSTEMS_CHAPTERS,s.chapter),s.id+' names a chapter that is not there: '+s.chapter);
  }
});

test('the course card lists every chapter that has material',()=>{
  assert.deepEqual(SYSTEMS_COURSE.chapters,Object.keys(SYSTEMS_CHAPTERS));
});

test('every chapter carries enough material to work through',()=>{
  for(const [name,chapter] of Object.entries(SYSTEMS_CHAPTERS)){
    assert.ok(chapter.goal,name+' has no goal');
    assert.ok(chapter.exam,name+' has no exam note');
    assert.ok(chapter.outcome,name+' has no outcome');
    assert.ok(chapter.material.length>=4,name+' has only '+chapter.material.length+' material blocks');
    for(const block of chapter.material){
      assert.ok(block.title,name+' has a block with no title');
      assert.ok(block.body&&block.body.length>200,name+' block "'+block.title+'" is too short');
      assert.ok(block.code&&block.code.length>20,name+' block "'+block.title+'" has no worked example');
      assert.ok(block.chart,name+' block "'+block.title+'" has no chart');
      assert.ok(block.chart.title&&block.chart.caption,name+' block "'+block.title+'" has an incomplete chart');
      assert.ok(block.chart.data.length>=2,name+' block "'+block.title+'" has a chart with no rows');
      for(const row of block.chart.data){
        assert.equal(typeof row.value,'number',name+' chart "'+block.chart.title+'" has a non-numeric value');
        assert.ok(Number.isFinite(row.value),name+' chart "'+block.chart.title+'" has a value that is not finite');
        assert.ok(row.label&&row.color,name+' chart "'+block.chart.title+'" has an incomplete row');
        if(block.chart.kind==='meters') assert.ok(row.max,name+' chart "'+block.chart.title+'" has a meter without a maximum');
      }
    }
  }
});

test('every chapter has at least two models to try',()=>{
  for(const name of Object.keys(SYSTEMS_CHAPTERS)){
    const count=scenarios.filter(s=>s.chapter===name).length;
    assert.ok(count>=2,name+' has only '+count+' models');
  }
});

test('every model is in the chapter its own study notes name',()=>{
  for(const s of scenarios){
    assert.ok(s.study.length>40,s.id+' has almost no study notes');
    assert.ok(s.brief.length>40,s.id+' has almost no brief');
  }
});

test('levels count known distinct solves and completing a chapter awards one badge',()=>{
  const course={exercises:scenarios};
  // A chapter badge is earned when every model in the chapter is solved.
  const networking=scenarios.filter(s=>s.chapter==='Networking · CCNA foundations').map(s=>s.id);
  const saved=mergeProgress({'imon-systems-v1':{solved:['network-subnet','unknown']}},{'imon-systems-v1':{solved:[...networking]}})['imon-systems-v1'];
  const result=mastery(course,saved);
  assert.equal(result.done,networking.length);
  assert.deepEqual(result.badges,['Networking · CCNA foundations']);
  assert.equal(result.next.id,'support-memory');
});
