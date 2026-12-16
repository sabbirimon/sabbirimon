import test from 'node:test'
import assert from 'node:assert/strict'
import {mesh, MeshLink} from '../worker/mesh.js'

test('only native, rate-limited upgrades can reach the pairing service', async () => {
  const url = 'https://imon.com.bd/api/meshlit/link/v1'
  const headers = {upgrade:'websocket','x-mesh-room':'a'.repeat(64),'x-mesh-role':'join','cf-connecting-ip':'192.0.2.1'}
  for(const extra of [{origin:url},{upgrade:'other'},{'x-mesh-room':'invalid'},{'x-mesh-role':'other'}]) {
    assert.equal((await mesh(new Request(url,{headers:{...headers,...extra}}),{})).status,400)
  }
  const env = {MESH_LINK:{},MESH_LIMIT:{limit:async()=>({success:false})}}
  assert.equal((await mesh(new Request(url,{headers}),env)).status,429)
})
test('only paired, bounded binary frames reach the other socket', async () => {
  let state = {linked:true,frames:0,expires:Date.now()+4000}
  let closed=0, received=0
  const peer = {readyState:1,close:()=>closed++,send:()=>received++}
  const host = {...peer,deserializeAttachment:()=>state,serializeAttachment:v=>state=v}
  const link = new MeshLink({getWebSockets:()=>[host,peer]})
  const data = new ArrayBuffer(64)
  for(let i=0;i<9;i++) link.webSocketMessage(host,data)
  assert.equal(received,8)
  assert.equal(closed,2)
  state.frames=0
  link.webSocketMessage(host,'text')
  link.webSocketMessage(host,new ArrayBuffer(513))
  state.expires=1
  link.webSocketMessage(host,data)
  assert.equal(received,8)
  assert.equal(closed,8)
  assert.equal((await link.fetch(new Request('https://pair.internal/join'))).status,409)
  link.alarm()
  assert.equal(closed,10)
})
