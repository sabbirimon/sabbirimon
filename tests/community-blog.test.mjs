import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { handleBlog } from '../worker/blog.js';

test('blog keeps drafts private, checks editorial access and supports withdrawal',async t=>{
  const db=new DatabaseSync(':memory:');
  t.after(()=>db.close());
  const env={COURSE_DB:{prepare(sql){
    const stmt=db.prepare(sql);
    const operation=args=>({
      all:()=>({results:stmt.all(...args)}),
      run:()=>({meta:stmt.run(...args)})
    });
    return {...operation([]),bind:(...args)=>operation(args)};
  }}};
  t.mock.method(globalThis,'fetch',async(url,opts)=>{
    const token=opts.headers.Authorization.split(' ')[1];
    if(url.endsWith('/auth/v1/user'))return Response.json({id:token,role:'authenticated',is_anonymous:token==='guest'});
    assert.ok(url.endsWith('/rpc/can_edit_site'));
    return Response.json(token==='editor');
  });
  async function call(user,view='published',data){
    const headers={'Content-Type':'application/json'};
    if(user)headers.Authorization='Bearer '+user;
    const url=new URL('https://imon.com.bd/api/blog?view='+view);
    return handleBlog(new Request(url,{headers,method:data?'POST':'GET',body:JSON.stringify(data)}),env,url);
  }
  const list=async(...args)=>(await (await call(...args)).json()).posts;
  const post=async(user,data)=>(await call(user,'mine',data)).status;
  const article={action:'submit',title:'Try a lab',body:'<script>example</script>\n'.repeat(5)};
  assert.deepEqual(await list(),[]);
  for(const user of [null,'guest'])assert.equal(await post(user,article),403);
  assert.equal(await post('learner',{...article,body:'short'}),400);
  assert.equal(await post('learner',article),201);
  assert.deepEqual(await list(),[]);
  assert.deepEqual(await list('other','mine'),[]);
  assert.equal((await call('learner','queue')).status,403);
  const [{id}]=await list('editor','queue');
  assert.equal(await post('learner',{action:'publish',id}),403);
  assert.equal(await post('editor',{action:'publish',id}),200);
  assert.equal(await post('editor',{action:'publish',id}),409);
  const [live]=await list();
  assert.equal(live.body,article.body.trim());
  assert.ok(!('author' in live || 'reviewer' in live));
  assert.equal(await post('other',{action:'withdraw',id}),409);
  assert.equal(await post('learner',{action:'withdraw',id}),200);
  assert.deepEqual(await list(),[]);
  for(let n=0;n<4;n++)assert.equal(await post('learner',article),201);
  assert.equal(await post('learner',article),429);
  const [first]=await list('editor','queue');
  assert.equal(await post('editor',{action:'decline',id:first.id}),200);
  assert.equal(await post('editor',{action:'publish',id:first.id}),409);
});
