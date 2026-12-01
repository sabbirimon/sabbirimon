import { CARTRIDGES, STAGES, BREAKER_STAGES, BREAKER_POWERS, BREAKER_DIFFICULTIES, newStage, step } from './games.js';
import { setSound, playSound, isSoundEnabled, setArcadeMusic } from '../audio.js';

const el = id => document.getElementById(id);
const canvas=document.querySelector('canvas'), ctx=canvas.getContext('2d');
const overlay=document.querySelector('.overlay');
const keys={left:false,right:false,jump:false,fire:false};
// Preserve short touchscreen presses until the simulation has taken a step.
const tapped = new Set();
const mapped={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'jump',KeyW:'jump',Space:'fire'};
const themes=[['#112c36','#245250','#70dcac'],['#22253c','#454168','#bda3ff'],['#2a2134','#5f3c53','#f5b88c'],['#142639','#284765','#8bdcf4'],['#242838','#4b5149','#dddb88'],['#261b34','#573963','#ff9fb9']];
let state, game, mode='ready', best=0, frame=0, last=0, accumulator=0;
const totalStages=()=>game==='breaker'?BREAKER_STAGES:STAGES;
const difficultyControl=el('difficulty');
const stageControl=el('stage-select');
let difficulty='standard';
try {
  const saved=localStorage.getItem('imon-prism-difficulty');
  if(Object.hasOwn(BREAKER_DIFFICULTIES,saved))difficulty=saved;
} catch {}
difficultyControl.value=difficulty;
const scoreSuffix=()=>game==='breaker'&&difficulty!=='standard'?'-'+difficulty:'';
const checkpointKey=()=> 'imon-prism-checkpoint'+scoreSuffix();
function checkpoint(){
  try {
    const stage=Number(localStorage.getItem(checkpointKey()));
    return Number.isInteger(stage)&&stage>=1&&stage<=BREAKER_STAGES?stage:1;
  } catch {return 1;}
}
function saveCheckpoint(stage){
  try {localStorage.setItem(checkpointKey(),String(Math.max(checkpoint(),Math.min(stage,BREAKER_STAGES))));} catch {}
}
function updateStageSelector(){
  const selected=state.level;
  stageControl.replaceChildren();
  const unlocked=checkpoint();
  for(let stage=1;stage<=unlocked;stage++){
    const option=document.createElement('option');
    option.value=String(stage);
    option.textContent='Stage '+stage;
    stageControl.append(option);
  }
  stageControl.value=String(Math.min(selected,unlocked));
}
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const effectsEnabled=()=>!reducedMotion.matches && document.documentElement.dataset.motion!=='off' && document.body.dataset.motion!=='off';
function updatePowerHud(){
  const meter=el('power-hud');
  meter.hidden=game!=='breaker';
  if(game!=='breaker')return;
  const active=Object.keys(BREAKER_POWERS).filter(kind=>state.powers[kind]);
  const text=active.length?active.map(kind=>BREAKER_POWERS[kind].label).join(' · '):'Catch falling power-ups';
  if(meter.textContent!==text)meter.textContent=text;
}
function readBest(){try{return Number(localStorage.getItem('imon-arcade-'+game+scoreSuffix()))||0;}catch{return 0;}}
function hud(){
  el('stage').textContent='Stage '+state.level+' / '+totalStages();
  el('score').textContent='Score '+state.score;
  el('lives').textContent='Lives '+state.lives;
  el('best').textContent='Best '+best;
  updatePowerHud();
}
function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));}
function sprite(pattern,x,y,colors,scale=2){
  pattern.forEach((row,iy)=>[...row].forEach((c,ix)=>{if(colors[c])rect(x+ix*scale,y+iy*scale,scale,scale,colors[c]);}));
}
const pilot=['  aaa  ',' abbba ','  acc  ','  ddd a',' adddda','  ddd  ','  e e  ',' ee ee '];
const drone=['  a  a  ',' aaaaaa ','abbcc bba'.replace(' ',''),' aaaaaa ','  d  d  '];
const ship=['    a    ','   aba   ','   aca   ',' aacccaa ','abcccccba','  b d b  '];
// A low-resolution backdrop is painted once for each stage. Moving objects
// always draw at the simulation's native coordinates above this artwork.
let scenery, sceneryKey;
function backdrop(kind,level) {
  const key=kind+level;
  if(sceneryKey===key)return scenery;
  sceneryKey=key;scenery=document.createElement('canvas');scenery.width=320;scenery.height=180;
  const g=scenery.getContext('2d');
  function fill(x,y,w,h,color){g.fillStyle=color;g.fillRect(Math.round(x),Math.round(y),w,h)}
  function disc(x,y,r,color,striped=false) {
    for(let yOffset=-r;yOffset<=r;yOffset++){
      if(striped && yOffset>0 && (yOffset%6<2))continue;
      const half=Math.round(Math.sqrt(r*r-yOffset*yOffset));
      fill(x-half,y+yOffset,2*half+1,1,color);
    }
  }
  function hills(base,rise,color,phase) {
    for(let x=0;x<320;x+=3){
      const y=Math.round(base+Math.sin(x*.024+phase)*rise+Math.sin(x*.076+phase)*rise*.28);
      fill(x,y,3,180-y,color);
    }
  }
  const skies={
    runner:['#174272','#365e91','#7771a6','#bf7d9d','#e79a98','#ffc69b'],
    breaker:['#26326a','#393777','#4c4084','#594582','#5d4b80','#3c426e'],
    space:['#141c4e','#1e285e','#283566','#32376b','#3a3d70','#273463']
  };
  skies[kind].forEach((color,i)=>fill(0,i*30,320,30,color));
  let seed=level*31+kind.length;
  function randomPixel(range) {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return Math.floor(seed/4294967296*range);
  }
  for(let i=0;i<95;i++){
    const x=randomPixel(319),y=randomPixel(163);
    fill(x,y,i%8===0?2:1,1,i%6===0?'#ffe3bc':'#a0b8dd');
    if(i%17===0){fill(x-1,y,3,1,'#d4daef');fill(x,y-1,1,3,'#d4daef')}
  }
  if(kind==='runner'){
    disc(246,51,25,'#ffce9b',true);
    for(let i=0;i<9;i++){const x=(i*63)%320,y=15+(i*37)%61;fill(x,y,10+i*2,2,'#c0a9ce');fill(x+6,y-2,12,2,'#c0a9ce')}
    hills(100,15,'#836386',2);hills(115,12,'#5c597e',1);hills(133,13,'#424e73',5);
  }else if(kind==='breaker'){
    disc(53,58,27,'#8670a8',true);
    hills(133,25,'#514879',2);hills(148,14,'#393962',1);
    for(let i=0;i<16;i++){
      const x=i*20, height=5+(i*31)%24;
      fill(x,179-height,6,height,'#694d95');fill(x+6,183-height,3,height,'#aa7eb9');
      fill(x+1,179-height,3,3,'#dab0d0');
    }
  }else{
    // A ringed planet, with broken bands of reflected light across its face.
    for(let x=-48;x<=49;x++)fill(241+x,48-Math.round(x*.23),1,2,'#c18dbf');
    disc(241,48,23,'#ab759f');
    for(let y=-18;y<18;y+=5){
      const half=Math.floor(Math.sqrt(23*23-y*y));
      fill(241-half,48+y,half*2,2,y%2?'#cd92a4':'#976fa3');
    }
    for(let x=-48;x<=49;x++){const y=52-Math.round(x*.23);fill(241+x,y,1,2,'#f2b6ab')}
    hills(184,8,'#424c79',2);
  }
  return scenery;
}
function draw(){
  const s=state,p=s.player, [,shade,light]=themes[(game==='breaker'?Math.floor((s.level-1)/40):s.level-1)%themes.length];
  ctx.imageSmoothingEnabled=false;
  ctx.drawImage(backdrop(game,game==='breaker'?1+Math.floor((s.level-1)/40)%6:s.level),0,0,640,360);
  if(game==='runner'){
    for(let i=0;i<18;i++){
      const x=i*43-(s.camera*.24)%43,h=37+(i*17)%50;
      rect(x,318-h,35,h,'#263e58');rect(x+3,313-h,28,5,'#3d5b72');
      rect(x+18,308-h,2,5,'#304b65');
      for(let row=1;row*13<h-8;row++)for(let col=0;col<3;col++){
        if((i+row+col)%3)rect(x+6+col*8,320-h+row*13,3,3,(i+col)%4?'#68889a':'#e6b998');
      }
      for(let j=0;j<3;j++)rect(x+6+j*8,329-h,3,5,light);
    }
    ctx.save();ctx.translate(-Math.round(s.camera),0);
    rect(s.camera,318,642,42,'#172d38');rect(s.camera,318,642,4,light);
    for(const b of s.platforms){rect(b.x,b.y,b.w,8,shade);rect(b.x,b.y,b.w,3,light);rect(b.x+9,b.y+8,4,310-b.y,'#233847');}
    rect(s.end-35,243,9,75,shade);rect(s.end-35,243,26,14,s.bots.some(b=>b.boss)?'#fa948d':light);
    if(!s.grace || Math.floor(s.t*7)%2)sprite(pilot,p.x,p.y,{a:'#8be6cd',b:'#233447',c:'#f6be87',d:'#50849e',e:'#dceeda'},3);
  }else if(game==='breaker'){
    rect(0,0,640,360,'#09082780');
    const colors=['#f68ac5','#ffb485','#ffdf87','#8aedbc','#7fe8fa','#9caeff','#ba92ff'];
    for(const brick of s.bricks){
      const color=colors[brick.row];
      rect(brick.x,brick.y,brick.w,brick.h,'#161934');
      rect(brick.x+1,brick.y+1,brick.w-2,brick.h-3,color);
      rect(brick.x+3,brick.y+2,brick.w-6,2,'#ffffff9c');
      if(brick.hp>1)rect(brick.x+4,brick.y+6,brick.w-8,3,'#2023449a');
      if(brick.drop)rect(brick.x+brick.w/2-3,brick.y+5,6,4,'#2e315a');
    }
    rect(p.x,p.y,p.w,p.h,s.powers.wide?BREAKER_POWERS.wide.color:'#82d9fc');
    rect(p.x+4,p.y+1,p.w-8,3,'#e7fcff');
    rect(p.x+3,p.y+p.h-2,p.w-6,2,'#3b6ca6');
    if(s.powers.shield) {
      for(let x=0;x<640;x+=10)rect(x,352,7,3,BREAKER_POWERS.shield.color);
    }
    if(effectsEnabled()&&!s.ball.held){
      for(let i=3;i>=1;i--){
        ctx.globalAlpha=.17/i;
        rect(s.ball.x-s.ball.vx*i*.012,s.ball.y-s.ball.vy*i*.012,8,8,s.powers.slow?'#a9c6ff':'#fff4bd');
      }
      ctx.globalAlpha=1;
    }
    ctx.fillStyle=s.powers.slow?BREAKER_POWERS.slow.color:'#fff6cf';
    ctx.beginPath();
    ctx.arc(s.ball.x+4,s.ball.y+4,5,0,Math.PI*2);
    ctx.fill();
    ctx.textAlign='center';ctx.textBaseline='middle';
    for(const drop of s.drops){
      const power=BREAKER_POWERS[drop.kind];
      rect(drop.x,drop.y,drop.w,drop.h,'#161934');
      rect(drop.x+1,drop.y+1,drop.w-2,drop.h-2,power.color);
      ctx.fillStyle='#171937';ctx.font='bold 13px monospace';
      ctx.fillText(power.glyph,drop.x+drop.w/2,drop.y+drop.h/2+1);
    }
    if(effectsEnabled()){
      for(const effect of s.effects){
        const distance=4+effect.age*68;
        ctx.globalAlpha=Math.max(0,1-effect.age/.38);
        for(let i=0;i<6;i++){
          const angle=i*Math.PI/3;
          rect(effect.x+Math.cos(angle)*distance,effect.y+Math.sin(angle)*distance,3,3,effect.color);
        }
      }
      ctx.globalAlpha=1;
    }
    if(s.ball.held && mode==='playing'){
      ctx.fillStyle='#e1edff';ctx.font='bold 19px system-ui';
      ctx.fillText('Press A or Space to launch',320,287);
    }else if(s.powerNotice){
      ctx.fillStyle=BREAKER_POWERS[s.powerNotice.kind].color;ctx.font='bold 18px system-ui';
      ctx.fillText(BREAKER_POWERS[s.powerNotice.kind].label,320,283);
    }
  }else{
    if(!s.grace||Math.floor(s.t*7)%2)sprite(ship,p.x,p.y,{a:'#70c6df',b:'#e9faff',c:'#6283b5',d:'#ffba7c'},3);
  }
  for(const b of s.bots){
    if(b.x<s.camera-45||b.x>s.camera+650)continue;
    sprite(drone,b.x,b.y,{a:b.boss?'#e6a0dc':light,b:'#2b3452',c:'#ffcb72',d:'#ccc0ed'},b.boss?5:3);
  }
  for(const bolt of s.bolts)rect(bolt.x,bolt.y,bolt.w,bolt.h,'#ff977c');
  for(const shot of s.shots)rect(shot.x,shot.y,shot.w,shot.h,'#a2ffe4');
  if(game==='runner')ctx.restore();
}
function resetKeys(){document.querySelectorAll('.pad .is-pressed').forEach(button=>button.classList.remove('is-pressed'));tapped.clear();for(const key of Object.keys(keys))keys[key]=false;}
function stop(next,title,button){
  mode=next;cancelAnimationFrame(frame);frame=0;last=0;accumulator=0;resetKeys();
  overlay.hidden=false;el('message').textContent=title;el('play').textContent=button;
  el('pause').disabled=true;el('announcement').textContent=title;draw();hud();
}
function tick(time){
  frame=0;if(mode!=='playing')return;
  accumulator+=last?Math.min((time-last)/1000,.1):0;last=time;
  const score=state.score,lives=state.lives,notice=state.powerNotice;
  const firing=state.cooldown;
  while(accumulator>=1/120 && state.status==='playing'){if (tapped.size) {
      const input={...keys};
      for(const key of tapped) input[key]=true;
      tapped.clear();step(state,input,1/120);
    } else step(state,keys,1/120);
    accumulator-=1/120;}
  if(state.powerNotice && state.powerNotice!==notice)playSound('power');
  else if(state.lives<lives)playSound('hit');
  else if(state.score!==score)playSound(game==='breaker'?'brick':'coin');
  else if(state.cooldown>firing)playSound('pulse');
  if(state.score>best){best=state.score;try{localStorage.setItem('imon-arcade-'+game+scoreSuffix(),String(best));}catch{}}
  draw();if(score!==state.score || lives!==state.lives)hud();
  else if(game==='breaker')updatePowerHud();
  if(state.status==='lost'){stop('over','Game over','Play again');return;}
  if(state.status==='cleared'){
    playSound('win');
    if(game==='breaker'){saveCheckpoint(state.level+1);updateStageSelector();}
    if(state.level===totalStages())stop('over','Campaign complete','Play again');
    else stop('advance','Stage '+state.level+' cleared','Next stage');
    return;
  }
  frame=requestAnimationFrame(tick);
}
function play(){
  if(mode==='playing')return;
  if(mode==='ready'||mode==='over')document.dispatchEvent(new CustomEvent('imon:metric',{detail:'game_start'}));
  if(mode==='over')state=newStage(game,game==='breaker'&&state.status==='lost'?checkpoint():1,0,undefined,difficulty);
  if(mode==='advance')state=newStage(game,state.level+1,state.score,state.lives,difficulty);
  if(game==='breaker')updateStageSelector();
  document.dispatchEvent(new CustomEvent('imon:quest-find',{detail:game}));
  mode='playing';overlay.hidden=true;el('pause').disabled=false;last=0;accumulator=0;
  canvas.focus({preventScroll:true});
  if(matchMedia('(orientation:landscape) and (max-height:480px) and (any-pointer:coarse)').matches) {
    const cabinet=canvas.closest('.cabinet');
    if(!cabinet.classList.contains('hh-expanded'))window.scrollTo({top:window.scrollY+cabinet.getBoundingClientRect().top,behavior:'instant'});
  }
  playSound('start');hud();frame=requestAnimationFrame(tick);
}
function pause(){if(mode==='playing')stop('paused','Paused','Resume');}
function load(value){
  game=Object.hasOwn(CARTRIDGES,value)?value:'runner';
  document.querySelector('.cabinet').dataset.cartridge=game;
  difficultyControl.closest('label').hidden=game!=='breaker';
  stageControl.closest('label').hidden=game!=='breaker';
  state=newStage(game,game==='breaker'?checkpoint():1,0,undefined,difficulty);best=readBest();el('cartridge').value=game;
  if(game==='breaker')updateStageSelector();
  const info=CARTRIDGES[game];el('title').textContent=info.name;document.title=info.name+' · IMON Arcade';
  el('brief').textContent=info.brief;el('help').textContent=info.help;
  document.querySelector('[data-key=jump]').hidden=game!=='runner';
  document.querySelector('[data-key=fire]').textContent=game==='breaker'?'Launch':'Fire';
  stop('ready',info.name,state.level>1?'Continue stage '+state.level:'Start game');
}
el('cartridge').onchange=event=>{const game=event.target.value;history.pushState(null,'','?game='+game);load(game);};
window.addEventListener('popstate',()=>load(new URLSearchParams(location.search).get('game')));
el('play').onclick=play;el('pause').onclick=pause;
el('restart').onclick=()=>{
  state=newStage(game,state.level,0,undefined,difficulty);
  stop('ready',CARTRIDGES[game].name,'Start stage '+state.level);
};
function syncSound(){
  const on=isSoundEnabled();
  el('sound').textContent=on?'Sound on':'Sound off';
  el('sound').setAttribute('aria-pressed',String(on));
}
el('sound').onclick=()=>{setSound(!isSoundEnabled());syncSound();};
syncSound();
el('music').onclick=async()=>{
  const button=el('music');
  button.disabled=true;
  const on=await setArcadeMusic(button.getAttribute('aria-pressed')!=='true');
  button.textContent=on?'Music on':'Music off';
  button.setAttribute('aria-pressed',String(on));
  button.disabled=false;
};
stageControl.onchange=()=>{
  state=newStage(game,Number(stageControl.value),0,undefined,difficulty);
  stop('ready',CARTRIDGES[game].name,'Start stage '+state.level);
};
difficultyControl.onchange=()=>{
  difficulty=difficultyControl.value;
  try {localStorage.setItem('imon-prism-difficulty',difficulty);} catch {}
  load(game);
};
window.addEventListener('keydown',e=>{
  if(e.code==='KeyP' && !e.repeat && !e.target.matches('select')){if(mode==='paused')play();else pause();return;}
  if(mode!=='playing'||e.target.matches('select,button'))return;
  if(mapped[e.code]){keys[mapped[e.code]]=true;e.preventDefault();}
});
window.addEventListener('keyup',e=>{if(mapped[e.code])keys[mapped[e.code]]=false;});
document.querySelectorAll('[data-key]').forEach(button=>{
  const key=button.dataset.key;
  const pointers=new Set();
  button.onpointerdown=e=>{
    if(mode!=='playing')return;
    e.preventDefault();
    button.setPointerCapture(e.pointerId);
    pointers.add(e.pointerId);
    keys[key]=true;tapped.add(key);button.classList.add('is-pressed');
  };
  const release=e=>{
    pointers.delete(e.pointerId);
    if(pointers.size)return;
    keys[key]=false;button.classList.remove('is-pressed');
    if(e.type==='pointercancel')tapped.delete(key);
  };
  button.onpointerup=button.onpointercancel=button.onlostpointercapture=release;
  button.onclick=e=>{if(e.detail===0 && mode==='playing')tapped.add(key);};
});
function drag(e){if(mode!=='playing'||game==='runner')return;
  const box=canvas.getBoundingClientRect(),p=state.player;
  p.x=Math.max(0,Math.min(640-p.w,(e.clientX-box.left)/box.width*640-p.w/2));}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag(e);};
canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))drag(e);};
window.addEventListener('blur',pause);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
load(new URLSearchParams(location.search).get('game'));
