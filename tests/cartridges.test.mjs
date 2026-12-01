import test from 'node:test';
import assert from 'node:assert/strict';
import { CARTRIDGES,newStage,STAGES,BREAKER_STAGES,step } from '../docs/arcade/games.js';

const idle={left:false,right:false,jump:false,fire:false};
test('every stage builds playable opponents or bricks and carries score and lives',()=>{
  for(const game of Object.keys(CARTRIDGES)) for(let n=1;n<=STAGES;n++){
    const s=newStage(game,n,200,2);
    assert.equal(s.score,200);assert.equal(s.lives,2);assert.ok(s.bricks.length+s.bots.length);
  }
});
test('a runner must clear the guardian and reach the exit',()=>{
  const s=newStage('runner');
  s.player.x=s.end-46;step(s,idle,1/120);assert.equal(s.status,'playing');
  s.bots=[];step(s,idle,1/120);assert.equal(s.status,'cleared');
});
test('a brick hit clears the last brick and a missed ball costs one life',()=>{
  const s=newStage('breaker');s.bricks=[{x:100,y:100,w:30,h:12,hp:1}];
  Object.assign(s.ball,{x:110,y:91,w:8,h:8,vy:180,vx:0,held:false});step(s,idle,1/120);
  assert.equal(s.status,'cleared');assert.equal(s.score,10);
  const t=newStage('breaker');Object.assign(t.ball,{held:false,y:362});step(t,idle,1/120);
  assert.equal(t.lives,2);assert.equal(t.ball.held,true);
});
test('space fire can clear the final ship',()=>{
  const s=newStage('space');s.bots=s.bots.slice(0,1);step(s,idle,1/120);
  const b=s.bots[0];s.shots.push({x:b.x+5,y:b.y+8,w:3,h:6,vx:0,vy:-200});
  step(s,idle,1/120);assert.equal(s.status,'cleared');assert.equal(s.score,25);
});

test('Prism Breaker offers 320 distinct, bounded formations',()=>{
  const layouts=new Set();
  for(let level=1;level<=BREAKER_STAGES;level++){
    const state=newStage('breaker',level);
    assert.ok(state.bricks.length>=35);
    for(const brick of state.bricks)assert.ok(brick.x>=0 && brick.x+brick.w<=640 && brick.y+brick.h<200);
    layouts.add(state.bricks.map(brick=>[brick.x,brick.y]).join('|'));
  }
  assert.equal(BREAKER_STAGES,320);
  assert.equal(layouts.size,320);
});

test('Prism Breaker difficulty changes paddle, speed and starting lives',()=>{
  const easy=newStage('breaker',1,0,undefined,'relaxed');
  const standard=newStage('breaker');
  const expert=newStage('breaker',1,0,undefined,'expert');
  assert.deepEqual([easy.lives,standard.lives,expert.lives],[5,3,2]);
  assert.ok(easy.player.w>standard.player.w && expert.player.w<standard.player.w);
  for(const state of [easy,standard,expert])step(state,{...idle,fire:true},1/120);
  assert.ok(expert.ball.vy<standard.ball.vy && easy.ball.vy>standard.ball.vy);
});

test('breaks release power-ups, catching one widens the paddle and a safety net saves one miss',()=>{
  const state=newStage('breaker');
  state.bricks=[{x:100,y:100,w:30,h:12,hp:1,drop:'wide'},{x:300,y:100,w:30,h:12,hp:1}];
  Object.assign(state.ball,{x:110,y:91,vy:180,vx:0,held:false});
  step(state,idle,1/120);
  assert.equal(state.drops[0].kind,'wide');
  Object.assign(state.drops[0],{x:state.player.x,y:state.player.y});
  step(state,idle,1/120);
  step(state,idle,1/120);
  assert.ok(state.player.w>state.player.baseWidth);
  state.powers.shield=true;
  Object.assign(state.ball,{x:30,y:343,vy:190,vx:0,held:false});
  step(state,idle,1/120);
  assert.ok(state.ball.vy<0);
  assert.equal(state.powers.shield,false);
  assert.equal(state.lives,3);
});
