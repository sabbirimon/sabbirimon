import {currentSession} from '../auth.js';

export async function api(view, page = 0, data) {
  const headers = {};
  if (view !== 'published' || data) {
    const session = await currentSession();
    if (!session?.access_token) throw new Error('Sign in to continue.');
    headers.Authorization = 'Bearer ' + session.access_token;
  }
  if (data) headers['Content-Type']='application/json';
  const res = await fetch(`/api/blog?view=${view}&page=${page}`, {
    headers, method:data?'POST':'GET', body:JSON.stringify(data), cache:'no-store',redirect:'error'
  });
  const reply = await res.json().catch(()=>null);
  if (!reply || !res.ok) throw new Error(reply?.error || 'The blog service is unavailable. Try again later.');
  return reply;
}

function element(tag,text) {
  const el=document.createElement(tag);
  el.textContent=text;
  return el;
}

export function feed(root,initial,admin=false) {
  let requestId=0;
  const controls=element('div',''), list=element('div',''), status=element('p','');
  controls.className='feed-controls';
  status.role='status';
  root.replaceChildren(controls,status,list);
  function button(parent,label,fn) {
    const btn=element('button',label);
    btn.type='button';
    btn.onclick=fn;
    parent.append(btn);
    return btn;
  }
  async function load(view=initial,page=0) {
    const id=++requestId;
    status.textContent='Loading articles…';
    list.replaceChildren();
    controls.replaceChildren();
    if (admin || initial==='mine') {
      for (const [key,label] of [[initial,admin?'Review queue':'My articles'],['published','Published']]) {
        button(controls,label,()=>load(key)).disabled=key===view;
      }
    }
    try {
      const {posts,more}=await api(view,page);
      if (requestId!==id) return;
      if (!posts.length && page) return load(view,page-1);
      status.textContent=posts.length ? '' : view==='queue'?'All caught up.':view==='mine'?'Your submissions will appear here.':'No community articles yet. Share a lesson you learned.';
      for (const post of posts) {
        if (!post.body) continue;
        const article=element('article','');
        const date=new Date(view==='published'?post.reviewed:post.created);
        article.append(element('small',post.state.toUpperCase()+'  /  '+date.toLocaleDateString()),element('h3',post.title),element('p',post.body));
        const actions=admin ? (view==='queue'?['publish','decline']:['decline']) : view==='mine'?['withdraw']:[];
        for (const action of actions) {
          const label=action==='publish'?'Publish':action==='withdraw'?'Withdraw and delete text':view==='queue'?'Decline':'Unpublish';
          const btn=button(article,label,async()=>{
            if (!confirm(label+' “'+post.title+'”?')) return;
            btn.disabled=true;
            try {
              await api(view,page,{action,id:post.id});
              if (requestId===id) await load(view,page);
            } catch(e) {status.textContent=e.message;btn.disabled=false;}
          });
        }
        list.append(article);
      }
      if (page) button(list,'Previous',()=>load(view,page-1));
      if (more) button(list,'Next',()=>load(view,page+1));
    } catch (e) {
      if (requestId===id) {
        status.textContent=e.message;
        button(list,'Try again',()=>load(view,page));
      }
    }
  }
  load();
  return load;
}
