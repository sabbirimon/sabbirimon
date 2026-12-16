// Output stays silent until the user opts in and the browser accepts a gesture.
let enabled=false,context,music=false,musicTimer=null,musicStep=0;
let resuming=null, queuedEffect=null;
try {enabled=localStorage.getItem('imon-ui-sound')==='on';} catch {}
export const isSoundEnabled=()=>enabled;

function resumeAudio(){
  try {
    const AudioContext=window.AudioContext || window.webkitAudioContext;
    if(!AudioContext)return Promise.resolve(false);
    context ||= new AudioContext();
    if(context.state==='running')return Promise.resolve(true);
    if(resuming)return resuming;
    // Start resume inside the gesture, then flush one cue once audio is running.
    resuming=context.resume().then(()=>{
      const ready=context.state==='running';
      if(ready&&enabled&&queuedEffect)soundEffect(context,queuedEffect);
      return ready;
    }).catch(()=>false).finally(()=>{
      queuedEffect=null;
      resuming=null;
    });
    return resuming;
  } catch {return Promise.resolve(false);}
}

export function setSound(value){
  enabled=Boolean(value);
  try {localStorage.setItem('imon-ui-sound',enabled?'on':'off');} catch {}
  if(enabled)void resumeAudio().then(ready=>{if(ready&&enabled)playSound('enabled');});
  else queuedEffect=null;
  document.dispatchEvent(new CustomEvent('imon:sound',{detail:{enabled}}));
  return enabled;
}

export function playSound(kind='click'){
  if(!enabled)return;
  if(context?.state==='running')soundEffect(context,kind);
  else if(resuming || globalThis.navigator?.userActivation?.isActive){
    queuedEffect=kind;
    if(!resuming)void resumeAudio();
  }
}

// Resume an opted-in context after a browser interrupts audio. A click works
// with touch, a mouse or an assistive input. Keyboard play also unlocks sound.
if(typeof document!=='undefined'){
  function unlock(event){
    if(event.isTrusted && (enabled||music)&&context?.state!=='running')void resumeAudio();
  }
  document.addEventListener('pointerup',unlock,true);
  document.addEventListener('click',unlock,true);
  document.addEventListener('keydown',unlock,true);
  window.addEventListener('storage',event=>{
    if(event.key!=='imon-ui-sound')return;
    enabled=event.newValue==='on';
    if(!enabled)queuedEffect=null;
    document.dispatchEvent(new CustomEvent('imon:sound',{detail:{enabled}}));
  });
}

const melody=[392,0,494,587,523,494,0,440,349,0,440,523,494,440,0,392];
const bass=[98,110,87.31,98];
function musicNote(frequency,at,length,volume){
  if(frequency===0)return;
  const oscillator=context.createOscillator();
  const gain=context.createGain();
  oscillator.type='triangle';
  oscillator.frequency.value=frequency;
  gain.gain.setValueAtTime(.001,at);
  gain.gain.exponentialRampToValueAtTime(volume,at+.02);
  gain.gain.exponentialRampToValueAtTime(.001,at+length);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(at);
  oscillator.stop(at+length+.01);
}

function playMusicBeat(){
  if(!music||context.state!=='running'||document.hidden)return;
  const at=context.currentTime+.025;
  musicNote(melody[musicStep%melody.length],at,.14,.018);
  if(musicStep%4===0)musicNote(bass[Math.floor(musicStep/4)%bass.length],at,.35,.024);
  musicStep++;
}

export async function setArcadeMusic(value){
  if(!value){
    music=false;
    clearInterval(musicTimer);
    musicTimer=null;
    return false;
  }
  music=await resumeAudio();
  if(music&&musicTimer===null){
    playMusicBeat();
    musicTimer=setInterval(playMusicBeat,190);
  }
  return music;
}

export const effectNotes = { guide: [494,622,740], switchLab: [330,494], closeGuide: [494,370], brick: [740, 520], power: [440, 587, 740, 988], pulse: [208, 132], enabled: [392, 523], lesson: [392, 494], run: [294, 440], correct: [523, 659, 784], retry: [330, 294], bookmark: [740, 880], portal: [392, 587, 784], clock: [660], click: [440], move: [310], roll: [270, 380, 490], start: [330, 440, 660], coin: [660, 990], eat: [570, 760], merge: [440, 660], hit: [150, 90], crash: [190, 100, 45], win: [440, 550, 660, 880], coast: [196, 247, 294, 370], raindrop: [980, 620], beacon: [392, 392, 587], charge: [185, 277, 415, 622] };
export function soundEffect(context,kind) {
  const notes=effectNotes[kind] || effectNotes.click;
  try {
    for (let i = 0; i < notes.length; i++) {
      const oscillator = context.createOscillator(), gain = context.createGain();
      const at = context.currentTime + i * .065;
      oscillator.type = ['pulse','crash','roll'].includes(kind) ? 'square' : 'triangle';
      oscillator.frequency.setValueAtTime(notes[i], at);
      gain.gain.setValueAtTime(.001, at);
      gain.gain.exponentialRampToValueAtTime(oscillator.type==='square'?.012:.027, at+.009);
      gain.gain.exponentialRampToValueAtTime(.001, at+.075);
      oscillator.connect(gain); gain.connect(context.destination); oscillator.start(at); oscillator.stop(at + .08);
    }
  } catch { /* Audio is a nonessential enhancement. */ }
}

let gameSoundObserver;
/** Add a shared-effects switch to each game, including dialogs created later. */
export function initGameSoundControls() {
  if (gameSoundObserver) return;
  const buttons = new Set();
  function sync() {
    for (const button of buttons) {
      button.textContent = enabled ? 'Sound on' : 'Sound off';
      button.setAttribute('aria-pressed', String(enabled));
      button.setAttribute('aria-label', `Turn sound ${enabled ? 'off' : 'on'} for all games`);
    }
  }
  function decorate(dialog) {
    if (['world-studio','sound-mixer-dialog'].includes(dialog.id) || dialog.querySelector('.arcade-sound, .game-sound-toggle')) return;
    const header = dialog.querySelector('header'); if (!header) return;
    const button = document.createElement('button'); button.type = 'button'; button.className = 'game-sound-toggle';
    button.title = 'Shared game sound effects. Ambient audio has its own switch.';
    const close = header.querySelector('button[aria-label^="Close"]');
    if (close) header.insertBefore(button, close); else header.append(button);
    buttons.add(button); sync();
    button.addEventListener('click', () => { setSound(!enabled); if (enabled) playSound('coin'); });
  }
  document.querySelectorAll('dialog').forEach(decorate);
  document.addEventListener('imon:sound', sync);
  gameSoundObserver = new MutationObserver(records => {
    for (const record of records) for (const node of record.addedNodes) {
      if (node.nodeType !== 1) continue;
      if (node.matches('dialog')) decorate(node);
      else node.querySelectorAll('dialog').forEach(decorate);
    }
  });
  gameSoundObserver.observe(document.body, { childList: true, subtree: true });
}

// Native disclosure controls work with the keyboard too. Only play on a real click.
if (typeof document !== 'undefined' && document.body?.querySelector?.('.track-switch')) {
  document.addEventListener('click',event=>{
    const summary=event.target.closest?.('.track-switch summary,.study-chapter summary,.lab-learn summary');
    if(!summary || !event.isTrusted)return;
    playSound(summary.parentElement.open?'closeGuide':summary.closest('.track-switch')?'switchLab':'guide');
  });
}
