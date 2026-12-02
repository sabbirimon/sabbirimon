import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import test from 'node:test';

function answers(track) {
  const data = JSON.parse(readFileSync(new URL(`../docs/data/lab-track-${track}.json`, import.meta.url)));
  return new Map(data.exercises.filter(exercise => exercise.solution).map(({id,solution}) => [id,solution]));
}

const linux = answers('linux');
test('the 86 authored Linux answers parse as shell scripts', () => {
  const authored = [...linux].filter(([id]) => /^linux-\d{2}-/.test(id));
  assert.equal(authored.length,86);
  for (const [id,solution] of authored) {
    const result = spawnSync('bash',['-n'],{input:solution,encoding:'utf8'});
    assert.ifError(result.error);
    assert.equal(result.status,0,`${id}: ${result.stderr}`);
  }
});

test('Linux scripts print the correct argument, condition and sequence', () => {
  const cases = [
    ['linux-71-write-a-script',[],'Hello from a script\n'],
    ['linux-74-script-arguments',['hello * there'],'hello * there\n'],
    ['linux-75-script-if',['yes'],'confirmed\n'],
    ['linux-75-script-if',['no'],''],
    ['linux-76-script-loop',[],'1\n2\n3\n4\n5\n']
  ];
  for (const [id,args,expected] of cases) {
    const result = spawnSync('bash',['-s','--',...args],{input:linux.get(id),encoding:'utf8'});
    assert.ifError(result.error);
    assert.equal(result.status,0,result.stderr);
    assert.equal(result.stdout,expected,id);
  }
});

const cloudflare = answers('cloudflare');
async function invoke(id, {path = '/', method = 'GET', env = {}, ctx = {}} = {}) {
  const script = cloudflare.get(id);
  assert.ok(script,id);
  const { default: worker } = await import('data:text/javascript,'+encodeURIComponent(script));
  return worker.fetch(new Request('https://course.example'+path,{method}),env,ctx);
}
test('Cloudflare Worker answers handle requests, headers, errors and streams', async () => {
  assert.equal(await (await invoke('cf-01-fetch-handler')).text(),'Hello');
  assert.equal(await (await invoke('cf-02-request-method',{method:'POST'})).text(),'POST');
  assert.equal(await (await invoke('cf-03-url-parse',{path:'/lesson?id=2'})).text(),'/lesson');
  const json = await invoke('cf-04-json-response');
  assert.equal(json.headers.get('Content-Type'),'application/json');
  assert.deepEqual(await json.json(),{ok:true});
  assert.equal((await invoke('cf-05-status-code')).status,404);
  assert.equal(await (await invoke('cf-06-env-binding',{env:{MY_VAR:'practice'}})).text(),'practice');
  assert.equal(await (await invoke('cf-07-no-global-state')).text(),'1');
  assert.equal(await (await invoke('cf-07-no-global-state')).text(),'1');
  assert.equal((await invoke('cf-10-headers')).headers.get('x-course'),'cloudflare');
  assert.equal(await (await invoke('cf-11-stream-response')).text(),'Hello');
  const response = await invoke('cf-90-cors',{method:'OPTIONS'});
  assert.equal(response.status,204);
  assert.equal(response.headers.get('access-control-allow-origin'),'*');
  assert.equal(await (await invoke('cf-112-healthcheck',{path:'/health'})).text(),'ok');
  assert.equal((await invoke('cf-112-healthcheck',{path:'/wrong'})).status,404);
});

test('Cloudflare Worker answers use the expected KV and R2 binding requests', async () => {
  const values = new Map();
  const KV = {
    get: key => values.get(key) ?? null,
    put: (key,value,options) => { values.set(key,value); KV.options = options; },
    list: ({prefix}) => ({keys:[...values.keys()].filter(key => key.startsWith(prefix))})
  };
  assert.equal((await invoke('cf-33-kv-missing-key',{env:{KV}})).status,404);
  await invoke('cf-34-kv-ttl',{env:{KV}});
  assert.deepEqual(KV.options,{expirationTtl:3600});
  assert.equal(await (await invoke('cf-31-kv-get',{env:{KV}})).text(),'hello');
  values.set('user:1','Ada');
  values.set('user:2','Grace');
  assert.equal(await (await invoke('cf-36-kv-list',{env:{KV}})).text(),'2');
  assert.equal(await (await invoke('cf-40-kv-eventual-consistency',{env:{KV}})).text(),'hello');
  const BUCKET = {get(key) { assert.equal(key,'greeting.txt'); return null; }};
  assert.equal((await invoke('cf-55-r2-get',{env:{BUCKET}})).status,404);
  BUCKET.get = () => ({body:'hello'});
  assert.equal(await (await invoke('cf-56-r2-body',{env:{BUCKET}})).text(),'hello');
});

test('Cloudflare configuration answer examples retain their essential JSON fields', () => {
  const config = id => JSON.parse(cloudflare.get(id));
  assert.deepEqual(config('cf-14-custom-domain-route').routes,[{pattern:'example.com/api/*',zone_name:'example.com'}]);
  assert.deepEqual(config('cf-17-vars-and-secrets').secrets.required,['API_TOKEN']);
  assert.deepEqual(config('cf-19-run-worker-first').assets.run_worker_first,['/api/*']);
  assert.equal(config('cf-72-do-config').exports.Counter.storage,'sqlite');
  assert.equal(config('cf-99-proxied-record').proxied,true);
  assert.equal(config('cf-100-dns-only-record').proxied,false);
});
