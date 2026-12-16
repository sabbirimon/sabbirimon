// One short rendezvous for two native clients. No account, messages or keys in storage.
const refuse = status => new Response(null, {status, headers: {'Cache-Control':'no-store'}})
const lifetime = 90000

export async function mesh(request, env) {
  const url = new URL(request.url)
  if (url.protocol !== 'https:' || url.hostname !== 'imon.com.bd' || url.search ||
      request.method !== 'GET' || request.headers.has('origin') ||
      request.headers.get('upgrade')?.toLowerCase() !== 'websocket') return refuse(400)
  const room = request.headers.get('x-mesh-room') || ''
  const role = request.headers.get('x-mesh-role')
  if (!/^[a-f0-9]{64}$/.test(room) || !['host','join'].includes(role)) return refuse(400)
  if (!env.MESH_LINK || !env.MESH_LIMIT) return refuse(503)
  const ip = request.headers.get('cf-connecting-ip')
  if (!ip || !(await env.MESH_LIMIT.limit({key:ip})).success) return refuse(429)
  const link = env.MESH_LINK.get(env.MESH_LINK.idFromName(room))
  return link.fetch('https://pair.internal/' + role, {headers:{Upgrade:'websocket'}})
}

export class MeshLink {
  constructor(ctx) { this.ctx = ctx }

  async fetch(request) {
    const role = new URL(request.url).pathname.slice(1)
    const peers = this.ctx.getWebSockets()
    let expires = Date.now() + lifetime
    if (role === 'host') {
      if (peers.length) return refuse(409)
      await this.ctx.storage.setAlarm(expires)
    } else {
      if (role !== 'join' || peers.length !== 1) return refuse(409)
      const host = peers[0].deserializeAttachment()
      if (host.role !== 'host' || host.linked || host.expires <= Date.now()) return refuse(409)
      expires = host.expires
      peers[0].serializeAttachment({...host, linked:true})
    }
    const [client, server] = Object.values(new WebSocketPair())
    this.ctx.acceptWebSocket(server)
    server.serializeAttachment({role, expires, linked:role === 'join', frames:0})
    return new Response(null,{status:101,webSocket:client})
  }

  webSocketMessage(sender, data) {
    const state = sender.deserializeAttachment()
    const other = this.ctx.getWebSockets().find(ws => ws !== sender)
    if (!other || !state.linked || Date.now() >= state.expires ||
        !(data instanceof ArrayBuffer) || data.byteLength < 16 ||
        data.byteLength > 512 || state.frames >= 8) return this.end(1008)
    sender.serializeAttachment({...state, frames:state.frames + 1})
    other.send(data)
  }

  end(code) {
    for (const peer of this.ctx.getWebSockets()) {
      if (peer.readyState < 2) peer.close(code, 'Session ended')
    }
  }
  webSocketClose() { this.end(1000) }
  webSocketError() { this.end(1011) }
  alarm() { this.end(1000) }
}
