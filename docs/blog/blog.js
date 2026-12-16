import {currentSession} from '../auth.js';
import {api,feed} from './feed.js';
feed(document.querySelector('#articles'),'published');
const form=document.querySelector('form');
const result=document.querySelector('#result');
try {
  if ((await currentSession())?.access_token) {
    document.querySelector('#login').hidden=true;
    form.hidden=false;
    const mine=document.createElement('section');
    document.querySelector('#write').append(mine);
    const reload=feed(mine,'mine');
    form.onsubmit=async event=>{
      event.preventDefault();
      const button=form.querySelector('button');
      if (button.disabled) return;
      button.disabled=true;
      result.textContent='Submitting…';
      try {
        await api('mine',0,{...Object.fromEntries(new FormData(form)),action:'submit'});
        result.textContent='Submitted for editorial review.';
        form.reset();
        await reload();
      } catch(e) { result.textContent=e.message; }
      finally { button.disabled=false; }
    };
  }
} catch { result.textContent='Sign in again to submit an article.'; }
