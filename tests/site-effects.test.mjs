import assert from 'node:assert/strict';
import test from 'node:test';

test('site effects wait for the first gesture to resume audio and honor mute during resume', async t => {
  let context;
  let tones = 0;
  let completeResume;
  const gestures = new Map();
  class Context {
    state = 'suspended';
    currentTime = 0;
    constructor() { context = this; }
    resume() {
      return new Promise(resolve => {
        completeResume = () => {
          this.state = 'running';
          resolve();
        };
      });
    }
    createOscillator() {
      return {frequency:{setValueAtTime(){}},connect(){},start(){tones++;},stop(){}};
    }
    createGain() {
      return {gain:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){}};
    }
  }
  const globals = {
    window:{webkitAudioContext:Context,addEventListener(){}},
    document:{addEventListener(type,callback){gestures.set(type,callback);},dispatchEvent(){}},
    localStorage:{getItem:()=>'on',setItem(){}}
  };
  for (const [name,value] of Object.entries(globals)) {
    const original = Object.getOwnPropertyDescriptor(globalThis,name);
    Object.defineProperty(globalThis,name,{configurable:true,value});
    t.after(() => original ? Object.defineProperty(globalThis,name,original) : delete globalThis[name]);
  }
  const {playSound,setSound} = await import('../docs/audio.js');
  playSound('run');
  assert.equal(context,undefined,'a saved preference must not autoplay');
  gestures.get('click')({isTrusted:true});
  playSound('run');
  assert.equal(tones,0);
  completeResume();
  await new Promise(setImmediate);
  assert.equal(tones,2,'the original Run cue plays after resume');
  context.state = 'suspended';
  gestures.get('click')({isTrusted:true});
  playSound('run');
  setSound(false);
  completeResume();
  await new Promise(setImmediate);
  assert.equal(tones,2,'muting drops the queued cue');
});
