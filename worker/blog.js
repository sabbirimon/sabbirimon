import { json } from './api.js';
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from '../docs/site-services.js';

const schema = `CREATE TABLE IF NOT EXISTS community_posts (
  id TEXT PRIMARY KEY, author TEXT NOT NULL, title TEXT NOT NULL,
  body TEXT NOT NULL, created INTEGER NOT NULL,
  state TEXT NOT NULL DEFAULT 'pending' CHECK(state IN ('pending','published','declined')),
  reviewer TEXT, reviewed INTEGER
)`;
const error = (message, status) => json({ error: message }, { status });

async function identity(request, editor) {
  const auth = request.headers.get('Authorization');
  if (!/^Bearer [^\s]{1,8192}$/.test(auth || '')) return null;
  const headers = { Authorization: auth, apikey: SUPABASE_PUBLISHABLE_KEY };
  const check = await fetch(SUPABASE_URL + '/auth/v1/user', { headers, redirect: 'error' });
  if (!check.ok) return null;
  const user = await check.json();
  if (!user.id || user.is_anonymous || user.role !== 'authenticated') return null;
  if (editor) {
    const allowed = await fetch(SUPABASE_URL + '/rest/v1/rpc/can_edit_site', {
      headers: { ...headers, 'Content-Type': 'application/json' },
      method: 'POST', body: '{}', redirect: 'error'
    });
    if (!allowed.ok || await allowed.json() !== true) return null;
  }
  return user.id;
}

async function readPost(request) {
  if (!/^application\/json\b/i.test(request.headers.get('content-type') || '')) return null;
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let text = '', size = 0;
  while (true) {
    const {done,value} = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 36000) { await reader.cancel(); return null; }
    text += decoder.decode(value,{stream:true});
  }
  try { return JSON.parse(text + decoder.decode()); } catch { return null; }
}

export async function handleBlog(request,env,url) {
  const db = env.COURSE_DB;
  try {
    if (request.method === 'GET') {
      const queue = url.searchParams.get('view') === 'queue';
      const mine = url.searchParams.get('view') === 'mine';
      const author = (queue || mine) && await identity(request,queue);
      if ((queue || mine) && !author) return error('Sign in with an eligible account.',403);
      const page = Math.max(0,Math.min(10000,parseInt(url.searchParams.get('page'),10)||0));
      const filter = mine ? 'author = ?' : 'state = ?';
      const order = queue ? 'created ASC' : mine ? 'created DESC' : 'reviewed DESC';
      const query = db.prepare(`SELECT id,title,body,created,state,reviewed FROM community_posts
        WHERE ${filter} ORDER BY ${order},id LIMIT 11 OFFSET ?`);
      const {results} = await query.bind(mine ? author : queue ? 'pending' : 'published',page*10).all();
      return json({posts:results.slice(0,10), more:results.length>10});
    }
    if (request.method !== 'POST') return error('Use GET or POST.',405);
    const data = await readPost(request);
    if (!['submit','publish','decline','withdraw'].includes(data?.action)) return error('Invalid request.',400);
    const submitting = data.action === 'submit', withdraw = data.action === 'withdraw';
    const user = await identity(request,!submitting && !withdraw);
    if (!user) return error('Sign in with an eligible account.',403);
    if (submitting) {
      const title = typeof data.title==='string' ? data.title.trim() : '';
      const body = typeof data.body==='string' ? data.body.trim() : '';
      if (title.length<4 || title.length>120 || body.length<80 || body.length>8000) {
        return error('Use 4–120 characters for the title and 80–8,000 for the article.',400);
      }
      // Install on first authenticated submission, including on fresh preview databases.
      await db.prepare(schema).run();
      await db.prepare('CREATE INDEX IF NOT EXISTS posts_by_author ON community_posts(author,created)').run();
      await db.prepare('CREATE INDEX IF NOT EXISTS posts_by_state ON community_posts(state,reviewed)').run();
      const now = Date.now();
      const result = await db.prepare(`INSERT INTO community_posts(id,author,title,body,created)
        SELECT ?,?,?,?,? WHERE (SELECT count(*) FROM community_posts WHERE author=? AND created>?)<5`)
        .bind(crypto.randomUUID(),user,title,body,now,user,now-86400000).run();
      if (!result.meta.changes) return error('You can submit five articles per day.',429);
      return json({state:'pending'},{status:201});
    }
    if (typeof data.id!=='string'||data.id.length!==36) return error('Invalid post.',400);
    const result = withdraw
      ? await db.prepare("UPDATE community_posts SET title='',body='',state='declined' WHERE id=? AND author=? AND body<>''").bind(data.id,user).run()
      : await db.prepare(`UPDATE community_posts SET state=?,reviewer=?,reviewed=?
        WHERE id=? AND (state='pending' OR (state='published' AND ?='declined'))`)
        .bind(data.action==='publish'?'published':'declined',user,Date.now(),data.id,data.action==='publish'?'published':'declined').run();
    return result.meta.changes ? json({ok:true}) : error('This post is no longer available.',409);
  } catch (e) {
    if (/no such table: (main\.)?community_posts/.test(e.message) && request.method==='GET') return json({posts:[],more:false});
    return error('The community blog is temporarily unavailable.',503);
  }
}
