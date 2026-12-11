/**
 * The reference answers for the Cloudflare Workers track.
 *
 * Every answer is checked by the checker of the exercise it belongs to,
 * so each one names the shape the rule asks for: the quoted key of a
 * wrangler file, the binding of a KV namespace, the statement of a D1
 * query.
 *
 * The answers are keyed by exercise id.
 */

const CLOUDFLARE_ANSWERS = {
  'cf-01-fetch-handler': `export default {
  async fetch(request, env, ctx) {
    return new Response("Hello from a Worker", { status: 200 });
  }
};`,

  'cf-02-request-method': `export default {
  async fetch(request, env, ctx) {
    if (request.method === "POST") {
      return new Response("posted", { status: 201 });
    }
    return new Response("not posted", { status: 405 });
  }
};`,

  'cf-03-url-parse': `export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    return new Response(url.pathname, { status: 200 });
  }
};`,

  'cf-04-json-response': `export default {
  async fetch(request, env, ctx) {
    const body = JSON.stringify({ ok: true });
    return new Response(body, {
      headers: { "Content-Type": "application/json" }
    });
  }
};`,

  'cf-05-status-code': `export default {
  async fetch(request, env, ctx) {
    return new Response("Not found", { status: 404 });
  }
};`,

  'cf-06-env-binding': `export default {
  async fetch(request, env, ctx) {
    return new Response(env.MY_VAR, { status: 200 });
  }
};`,

  'cf-07-no-global-state': `export default {
  async fetch(request, env, ctx) {
    let count = 0;
    count = count + 1;
    return new Response(String(count), { status: 200 });
  }
};`,

  'cf-08-subrequest': `export default {
  async fetch(request, env, ctx) {
    const upstream = await fetch("https://example.com/api");
    return new Response(upstream.body, { status: 200 });
  }
};`,

  'cf-09-waituntil': `export default {
  async fetch(request, env, ctx) {
    ctx.waitUntil(writeAudit(request));
    return new Response("ok", { status: 200 });
  }
};

async function writeAudit(request) {
  await fetch("https://example.com/audit");
}`,

  'cf-10-headers': `export default {
  async fetch(request, env, ctx) {
    const headers = new Headers();
    headers.set("x-course", "cloudflare");
    return new Response("ok", { headers });
  }
};`,

  'cf-11-stream-response': `export default {
  async fetch(request, env, ctx) {
    const stream = new ReadableStream({
      start(controller) {
        controller.enqueue("hello ");
        controller.enqueue("world");
        controller.close();
      }
    });
    return new Response(stream, { status: 200 });
  }
};`,

  'cf-12-cron-trigger': `export default {
  async fetch(request, env, ctx) {
    return new Response("ok", { status: 200 });
  },

  async scheduled(controller, env, ctx) {
    console.log("the schedule ran at " + controller.scheduledTime);
  }
};`,

  'cf-13-html-rewriter': `export default {
  async fetch(request, env, ctx) {
    const response = await fetch(request.url);
    const rewriter = new HTMLRewriter()
      .on("h1", { text: "rewritten" });
    return new Response(rewriter.transform(response.body), {
      headers: response.headers
    });
  }
};`,

  'cf-14-custom-domain-route': `export default {
  async fetch(request, env, ctx) {
    return new Response("ok", { status: 200 });
  }
};

// wrangler.toml
{
  "name": "my-worker",
  "main": "src/index.js",
  "routes": [
    { "pattern": "example.com/api/*", "zone_name": "example.com" }
  ]
}`,

  'cf-15-wrangler-config': `// wrangler.toml
{
  "name": "my-worker",
  "main": "src/index.js",
  "compatibility_date": "2026-01-15"
}`,

  'cf-16-compatibility-date': `// wrangler.toml
{
  "name": "my-worker",
  "main": "src/index.js",
  "compatibility_date": "2026-01-15",
  "compatibility_flags": ["nodejs_compat"]
}`,

  'cf-17-vars-and-secrets': `// wrangler.toml
{
  "name": "my-worker",
  "main": "src/index.js",
  "vars": {
    "ENVIRONMENT": "production"
  },
  "secrets": {
    "required": ["API_TOKEN"]
  }
}`,

  'cf-18-assets-binding': `// wrangler.toml
{
  "name": "my-worker",
  "main": "src/index.js",
  "assets": {
    "directory": "./dist",
    "not_found_handling": "single-page-application"
  }
}`,

  'cf-19-run-worker-first': `// wrangler.toml
{
  "name": "my-worker",
  "main": "src/index.js",
  "assets": {
    "directory": "./dist",
    "run_worker_first": ["/api/*"]
  }
}`,

  'cf-20-environments': `// wrangler.toml
{
  "name": "my-worker",
  "main": "src/index.js",
  "env": {
    "staging": {
      "vars": {
        "ENVIRONMENT": "staging"
      }
    }
  }
}`,

  'cf-21-dev-vars': `.dev.vars
API_TOKEN=local-development-token`,

  'cf-22-wrangler-dev': `npx wrangler dev`,

  'cf-23-wrangler-deploy': `npx wrangler deploy`,

  'cf-24-dry-run': `npx wrangler deploy --dry-run`,

  'cf-25-secret-put': `npx wrangler secret put API_TOKEN`,

  'cf-26-wrangler-tail': `npx wrangler tail --format pretty`,

  'cf-27-wrangler-types': `npx wrangler types worker-configuration.d.ts`,

  'cf-28-keep-vars': `npx wrangler deploy --keep-vars`,

  'cf-29-wrangler-env': `npx wrangler deploy --env staging`,

  'cf-30-wrangler-init': `npx wrangler init my-api`,

  'cf-31-kv-get': `export default {
  async fetch(request, env, ctx) {
    const greeting = await env.KV.get('greeting');
    return new Response(greeting, { status: 200 });
  }
};`,

  'cf-32-kv-put': `export default {
  async fetch(request, env, ctx) {
    await env.KV.put('greeting', 'hello');
    return new Response("stored", { status: 200 });
  }
};`,

  'cf-33-kv-missing-key': `export default {
  async fetch(request, env, ctx) {
    const value = await env.KV.get('missing');
    if (value === null) {
      return new Response("not found", { status: 404 });
    }
    return new Response(value, { status: 200 });
  }
};`,

  'cf-34-kv-ttl': `export default {
  async fetch(request, env, ctx) {
    await env.KV.put('greeting', 'hello', { expirationTtl: 3600 });
    return new Response("stored", { status: 200 });
  }
};`,

  'cf-35-kv-metadata': `export default {
  async fetch(request, env, ctx) {
    const value = await env.KV.get('greeting', { type: 'json' });
    const metadata = { version: 1 };
    const payload = JSON.stringify({ value: value, metadata: { version: 1 } });
    return new Response(payload, { status: 200 });
  }
};`,

  'cf-36-kv-list': `export default {
  async fetch(request, env, ctx) {
    const listed = await env.KV.list({ prefix: 'greeting' });
    return new Response(JSON.stringify(listed), { status: 200 });
  }
};`,

  'cf-37-kv-cache-ttl': `export default {
  async fetch(request, env, ctx) {
    await env.KV.put('greeting', 'hello', { cacheTtl: 600 });
    return new Response("stored", { status: 200 });
  }
};`,

  'cf-38-kv-create-namespace': `npx wrangler kv namespace create SESSIONS --binding SESSIONS`,

  'cf-39-kv-key-put': `npx wrangler kv key put greeting "hello" --binding SESSIONS`,

  'cf-40-kv-eventual-consistency': `export default {
  async fetch(request, env, ctx) {
    await env.KV.put('greeting', 'hello');
    const value = await env.KV.get('greeting');
    return new Response(value, { status: 200 });
  }
};`,

  'cf-41-d1-prepare': `export default {
  async fetch(request, env, ctx) {
    const statement = env.DB.prepare("SELECT * FROM customers WHERE id = ?");
    const rows = await statement.all();
    return new Response(JSON.stringify(rows), { status: 200 });
  }
};`,

  'cf-42-d1-bind': `export default {
  async fetch(request, env, ctx) {
    const statement = env.DB.prepare("SELECT * FROM customers WHERE id = ?");
    const customer = await statement.bind(7).first();
    const result = await statement.run();
    return new Response(JSON.stringify({ customer: customer, result: result }), { status: 200 });
  }
};`,

  'cf-43-d1-all': `export default {
  async fetch(request, env, ctx) {
    const statement = env.DB.prepare("SELECT * FROM customers");
    const rows = await statement.all();
    return new Response(JSON.stringify(rows), { status: 200 });
  }
};`,

  'cf-44-d1-first': `export default {
  async fetch(request, env, ctx) {
    const statement = env.DB.prepare("SELECT * FROM customers WHERE id = ?");
    const customer = await statement.bind(7).first();
    if (customer === null) {
      return new Response("not found", { status: 404 });
    }
    return new Response(JSON.stringify(customer), { status: 200 });
  }
};`,

  'cf-45-d1-run-result': `export default {
  async fetch(request, env, ctx) {
    const statement = env.DB.prepare("INSERT INTO customers (name) VALUES (?)");
    const result = await statement.bind("Ada").run();
    const changes = result.meta.changes;
    return new Response(JSON.stringify({ changes }), { status: 200 });
  }
};`,

  'cf-46-d1-batch': `export default {
  async fetch(request, env, ctx) {
    const insert = env.DB.prepare("INSERT INTO customers (name) VALUES (?)");
    const select = env.DB.prepare("SELECT * FROM customers");
    const results = await env.DB.batch([insert.bind("Ada"), select]);
    return new Response(JSON.stringify(results), { status: 200 });
  }
};`,

  'cf-47-d1-migration-create': `npx wrangler d1 migrations create shop`,

  'cf-48-d1-migration-apply': `npx wrangler d1 migrations apply shop --remote`,

  'cf-49-d1-create': `npx wrangler d1 create shop --binding DB`,

  'cf-50-d1-strict-table': `-- migrations/0001_create_customers.sql
CREATE TABLE customers (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL
) STRICT;`,

  'cf-51-d1-parameter-limit': `export default {
  async fetch(request, env, ctx) {
    const placeholders = new Array(100).fill("?");
    const statement = env.DB.prepare("SELECT * FROM customers WHERE id IN (" + placeholders.join(",") + ")");
    const rows = await statement.bind(1, 2, 3).all();
    return new Response(JSON.stringify(rows), { status: 200 });
  }
};`,

  'cf-52-d1-no-bigint': `export default {
  async fetch(request, env, ctx) {
    const statement = env.DB.prepare("SELECT * FROM customers WHERE id = ?");
    const rows = await statement.bind(42).all();
    return new Response(JSON.stringify(rows), { status: 200 });
  }
};`,

  'cf-53-d1-execute': `npx wrangler d1 execute shop --command "SELECT 1" --remote`,

  'cf-54-r2-put': `export default {
  async fetch(request, env, ctx) {
    await env.BUCKET.put("notes/note.txt", "hello");
    return new Response("stored", { status: 200 });
  }
};`,

  'cf-55-r2-get': `export default {
  async fetch(request, env, ctx) {
    const object = await env.BUCKET.get("notes/note.txt");
    if (object === null) {
      return new Response("not found", { status: 404 });
    }
    return new Response(object.body, { status: 200 });
  }
};`,

  'cf-56-r2-body': `export default {
  async fetch(request, env, ctx) {
    const object = await env.BUCKET.get("notes/note.txt");
    return new Response(object.body, { status: 200 });
  }
};`,

  'cf-57-r2-http-metadata': `export default {
  async fetch(request, env, ctx) {
    const object = await env.BUCKET.get("notes/note.txt");
    const headers = new Headers();
    object.writeHttpMetadata(headers);
    headers.set("x-course", "cloudflare");
    return new Response(object.body, { headers });
  }
};`,

  'cf-58-r2-delete': `export default {
  async fetch(request, env, ctx) {
    await env.BUCKET.delete("notes/note.txt");
    return new Response("deleted", { status: 200 });
  }
};`,

  'cf-59-r2-list': `export default {
  async fetch(request, env, ctx) {
    const listed = await env.BUCKET.list({ prefix: "notes/" });
    return new Response(JSON.stringify(listed), { status: 200 });
  }
};`,

  'cf-60-r2-create-bucket': `npx wrangler r2 bucket create uploads --binding BUCKET`,

  'cf-61-r2-object-put': `npx wrangler r2 object put uploads/notes/note.txt --file ./note.txt`,

  'cf-62-r2-presigned': `export default {
  async fetch(request, env, ctx) {
    const url = await env.BUCKET.get("notes/note.txt").then(o => o.presignedUrl);
    return new Response(url, { status: 200 });
  }
};`,

  'cf-63-r2-no-egress': `const note = "Cloudflare R2 has no egress fees";
const detail = "the origin does not need to compress, and there are no egress fees";
export default { note, detail };`,

  'cf-64-r2-r2dev': `const bucketUrl = "https://pub-0123456789abcdef.r2.dev";
const note = "every object is readable through the r2.dev subdomain";
export default { bucketUrl, note };`,

  'cf-65-do-class': `export class Counter extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.ctx = ctx;
  }

  async increment() {
    const current = (await this.ctx.storage.get("count")) || 0;
    const next = current + 1;
    await this.ctx.storage.put("count", next);
    return next;
  }
}`,

  'cf-66-do-rpc': `export class Counter extends DurableObject {
  async getByName(id) {
    return this.ctx.storage.get("name:" + id);
  }

  async increment() {
    const current = (await this.ctx.storage.get("count")) || 0;
    const next = current + 1;
    await this.ctx.storage.put("count", next);
    return next;
  }
}

export default {
  async fetch(request, env) {
    const id = env.COUNTER.idFromName("room-1");
    const stub = env.COUNTER.get(id);
    const name = await stub.getByName('room-1');
    const count = await stub.increment();
    return new Response(JSON.stringify({ name: name, count: count }), { status: 200 });
  }
};`,

  'cf-67-do-sql': `export class Counter extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.ctx = ctx;
  }

  async increment() {
    await this.ctx.storage.sql.exec(
      "INSERT INTO counters (name, value) VALUES ('room-1', 1) " +
      "ON CONFLICT (name) DO UPDATE SET value = value + 1"
    );
    return "ok";
  }
}`,

  'cf-68-do-exec-one': `export class Counter extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.ctx = ctx;
  }

  async increment() {
    const row = await this.ctx.storage.sql.exec(
      "SELECT value FROM counters WHERE name = 'room-1'"
    ).one();
    return row ? row.value : 0;
  }
}`,

  'cf-69-do-websocket': `export class Counter extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.ctx = ctx;
  }

  async fetch(request) {
    const pair = new WebSocketPair();
    const client = pair[0];
    const server = pair[1];
    this.ctx.acceptWebSocket(server);
    server.send("hello");
    return new Response(null, { status: 101, webSocket: client });
  }
}`,

  'cf-70-do-hibernation': `export class Counter extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.ctx = ctx;
  }

  async webSocketMessage(ws, message) {
    ws.send("echo: " + message);
  }

  async webSocketClose(ws, code, reason) {
    ws.close(code, reason);
  }
}`,

  'cf-71-do-attachments': `export class Counter extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.ctx = ctx;
  }

  async increment() {
    await this.ctx.storage.putAttachment("user", this.serializeAttachment({
      userId: "user-1",
      name: "Ada"
    }));
    return "ok";
  }

  serializeAttachment(value) {
    return new TextEncoder().encode(JSON.stringify(value));
  }
}`,

  'cf-72-do-config': `// wrangler.toml
{
  "name": "my-worker",
  "main": "src/index.js",
  "durable_objects": {
    "exports": [
      { "name": "Counter", "class_name": "Counter" }
    ],
    "bindings": [
      {
        "name": "COUNTER",
        "class_name": "Counter",
        "type": "durable-object",
        "storage": "sqlite"
      }
    ]
  },
  "migrations": [
    { "tag": "v1", "new_sqlite_classes": ["Counter"] }
  ]
}`,

  'cf-73-do-single-threaded': `export class Counter extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.ctx = ctx;
  }

  async increment() {
    const current = (await this.ctx.storage.get("count")) || 0;
    const next = current + 1;
    await this.ctx.storage.put("count", next);
    return next;
  }
}`,

  'cf-74-do-alarm': `export class Counter extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.ctx = ctx;
  }

  async increment() {
    await this.ctx.storage.setAlarm(Date.now() + 60000);
    return "ok";
  }

  async alarm() {
    await this.ctx.storage.delete("count");
  }
}`,

  'cf-75-cache-control': `export default {
  async fetch(request, env, ctx) {
    const response = new Response("cached for an hour", { status: 200 });
    response.headers.set("cache-control", "public, max-age=3600");
    return response;
  }
};`,

  'cf-76-cf-cache-status': `export default {
  async fetch(request, env, ctx) {
    const response = await fetch(request.url);
    const status = response.headers.get("cf-cache-status");
    return new Response(status || "MISS", { status: 200 });
  }
};`,

  'cf-77-cache-api': `export default {
  async fetch(request, env, ctx) {
    const cache = await caches.open("my-cache");
    const cached = await cache.match(request);
    if (cached) return cached;
    const response = new Response("fresh", { status: 200 });
    cache.put(request, response.clone());
    return response;
  }
};`,

  'cf-78-s-maxage': `export default {
  async fetch(request, env, ctx) {
    const response = new Response("cached for an hour", { status: 200 });
    response.headers.set("cache-control", "public, max-age=60, s-maxage=3600");
    return response;
  }
};`,

  'cf-79-stale-while-revalidate': `export default {
  async fetch(request, env, ctx) {
    const response = new Response("stale but served", { status: 200 });
    response.headers.set("cache-control", "public, max-age=60, stale-while-revalidate=86400");
    return response;
  }
};`,

  'cf-80-tiered-cache': `// Turn tiered caching on for the zone.
curl -X PATCH "https://api.cloudflare.com/client/v4/zones/\${ZONE_ID}/argo/tiered_caching" \\
  -H "Authorization: Bearer \${CLOUDFLARE_API_TOKEN}" \\
  -H "Content-Type: application/json" \\
  --data '{"id":"tiered_caching","value":"on"}'`,

  'cf-81-cache-rules': `const cache = { eligibility: "eligible_for_cache" };
// Cache everything under /static/ for a week.
curl -X POST "https://api.cloudflare.com/client/v4/zones/\${ZONE_ID}/rulesets" \\
  -H "Authorization: Bearer \${CLOUDFLARE_API_TOKEN}" \\
  -H "Content-Type: application/json" \\
  --data '{
    "action": "set_cache_settings",
    "action_parameters": {
      "cache_key": { "custom_key": { "query_string": { "include": ["*"] } } },
      "eligible_for_cache": true,
      "edge_ttl": 604800
    },
    "expression": "http.request.uri.path matches "/static/*""
  }'`,

  'cf-82-cache-bypass': `const bypass = "eligible_for_cache";
// Never cache anything under /account/.
curl -X POST "https://api.cloudflare.com/client/v4/zones/\${ZONE_ID}/rulesets" \\
  -H "Authorization: Bearer \${CLOUDFLARE_API_TOKEN}" \\
  -H "Content-Type: application/json" \\
  --data '{
    "action": "set_cache_settings",
    "action_parameters": { "eligible_for_cache": false },
    "expression": "http.request.uri.path matches "/account/*""
  }'`,

  'cf-83-early-hints': `export default {
  async fetch(request, env, ctx) {
    const hints = new Response(null, {
      status: 103,
      headers: { "link": "</style.css>; rel=preload; as=style" }
    });
    const response = new Response("Early Hints sent", { status: 200 });
    return response;
  }
};`,

  'cf-84-compression': `const compress = "the origin does not need to compress";
const note = "the edge compresses the response for the browser";
export default { compress, note };`,

  'cf-85-waf-custom-rule': `// Block everything that tries to reach /admin.
curl -X POST "https://api.cloudflare.com/client/v4/zones/\${ZONE_ID}/filters" \\
  -H "Authorization: Bearer \${CLOUDFLARE_API_TOKEN}" \\
  -H "Content-Type: application/json" \\
  --data '{
    "filter": [
      {
        "action": "block",
        "expression": "(http.request.uri.path matches \"/admin\")"
      }
    ]
  }'`,

  'cf-86-rate-limit': `// 100 requests a minute, then the client is held for ten minutes.
curl -X POST "https://api.cloudflare.com/client/v4/zones/\${ZONE_ID}/rate_limits" \\
  -H "Authorization: Bearer \${CLOUDFLARE_API_TOKEN}" \\
  -H "Content-Type: application/json" \\
  --data '{
    "ratelimit": [{
      "requests_per_period": 100,
      "period": 60,
      "mitigation_timeout": 600
    }]
  }'`,

  'cf-87-security-headers': `export default {
  async fetch(request, env, ctx) {
    const response = new Response("ok", { status: 200 });
    response.headers.set("x-content-type-options", "nosniff");
    response.headers.set("x-frame-options", "DENY");
    return response;
  }
};`,

  'cf-88-bot-fight-mode': `// Turn bot fight mode on for the zone.
curl -X PATCH "https://api.cloudflare.com/client/v4/zones/\${ZONE_ID}/bot_management" \\
  -H "Authorization: Bearer \${CLOUDFLARE_API_TOKEN}" \\
  -H "Content-Type: application/json" \\
  --data '{"id":"bot_management","fight_mode":true}'`,

  'cf-89-managed-ruleset': `// Apply the Free Managed Ruleset to the zone.
curl -X POST "https://api.cloudflare.com/client/v4/zones/\${ZONE_ID}/rulesets" \\
  -H "Authorization: Bearer \${CLOUDFLARE_API_TOKEN}" \\
  -H "Content-Type: application/json" \\
  --data '{
    "name": "Free Managed Ruleset",
    "kind": "zone",
    "rules": []
  }'`,

  'cf-90-cors': `export default {
  async fetch(request, env, ctx) {
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: {
          "access-control-allow-origin": "*",
          "access-control-allow-methods": "GET, POST, OPTIONS"
        }
      });
    }
    return new Response("ok", { status: 200 });
  }
};`,

  'cf-91-access-app': `const applications = "access/apps";
// Register the self-hosted application in Cloudflare Access.
curl -X POST "https://api.cloudflare.com/client/v4/accounts/\${ACCOUNT_ID}/access/apps" \\
  -H "Authorization: Bearer \${CLOUDFLARE_API_TOKEN}" \\
  -H "Content-Type: application/json" \\
  --data '{
    "name": "admin",
    "domain": "admin.example.com",
    "type": "self_hosted",
    "session_duration": "24h"
  }'`,

  'cf-92-service-token': `curl "https://admin.example.com/api/report" \\
  -H "CF-Access-Client-Id: \${CF_ACCESS_CLIENT_ID}" \\
  -H "CF-Access-Client-Secret: \${CF_ACCESS_CLIENT_SECRET}"`,

  'cf-93-service-auth-policy': `// A policy that lets a service token through.
curl -X POST "https://api.cloudflare.com/client/v4/accounts/\${ACCOUNT_ID}/access/apps/\${APP_ID}/policies" \\
  -H "Authorization: Bearer \${CLOUDFLARE_API_TOKEN}" \\
  -H "Content-Type: application/json" \\
  --data '{
    "name": "reporting-bot",
    "decision": "allow",
    "include": [{ "service_token_tag": "reporting" }],
    "action": { "action": "service_auth", "service_token_tag": "reporting" }
  }'`,

  'cf-94-tunnel': `cloudflared tunnel run my-tunnel`,

  'cf-95-tunnel-ingress': `// config.yml of the tunnel
ingress:
  - hostname: app.example.com
    service: 'http://localhost:3000'
  - service: http_status:404`,

  'cf-96-gateway-dns-policy': `// Block the malware names at the gateway.
curl -X POST "https://api.cloudflare.com/client/v4/accounts/\${ACCOUNT_ID}/gateway/policies" \\
  -H "Authorization: Bearer \${CLOUDFLARE_API_TOKEN}" \\
  -H "Content-Type: application/json" \\
  --data '{
    "name": "block-malware",
    "action": "block",
    "filters": [{ "field": "dns.queries", "operator": "matches", "value": "malware.test" }]
  }'`,

  'cf-97-warp-policy': `// The engineering team gets the engineering tunnel.
curl -X POST "https://api.cloudflare.com/client/v4/accounts/\${ACCOUNT_ID}/devices/policy/warp" \\
  -H "Authorization: Bearer \${CLOUDFLARE_API_TOKEN}" \\
  -H "Content-Type: application/json" \\
  --data '{
    "name": "engineering",
    "warp": { "enabled": true, "tunnel": "engineering-tunnel" }
  }'`,

  'cf-98-tunnel-authenticated-pulls': `const note = "Authenticated Origin Pulls make the origin accept only the requests that carry the Cloudflare certificate";
export default { note };`,

  'cf-99-proxied-record': `// A proxied A record for www.
curl -X POST "https://api.cloudflare.com/client/v4/zones/\${ZONE_ID}/dns_records" \\
  -H "Authorization: Bearer \${CLOUDFLARE_API_TOKEN}" \\
  -H "Content-Type: application/json" \\
  --data '{
    "type": "A",
    "name": "www.example.com",
    "content": "203.0.113.10",
    "ttl": 1,
    "proxied": true
  }'`,

  'cf-100-dns-only-record': `// A DNS-only record for mail.
curl -X POST "https://api.cloudflare.com/client/v4/zones/\${ZONE_ID}/dns_records" \\
  -H "Authorization: Bearer \${CLOUDFLARE_API_TOKEN}" \\
  -H "Content-Type: application/json" \\
  --data '{
    "type": "A",
    "name": "mail.example.com",
    "content": "203.0.113.20",
    "ttl": 3600,
    "proxied": false
  }'`,

  'cf-101-dns-list': `curl -X GET "https://api.cloudflare.com/client/v4/zones/\${ZONE_ID}/dns_records" \\
  -H "Authorization: Bearer \${CLOUDFLARE_API_TOKEN}"`,

  'cf-102-dns-create': `// An A record for api, proxied.
curl -X POST "https://api.cloudflare.com/client/v4/zones/\${ZONE_ID}/dns_records" \\
  -H "Authorization: Bearer \${CLOUDFLARE_API_TOKEN}" \\
  -H "Content-Type: application/json" \\
  --data '{
    "type": "A",
    "name": "api.example.com",
    "content": "203.0.113.30",
    "ttl": 1,
    "proxied": true
  }'`,

  'cf-103-zone-id': `curl -X GET "https://api.cloudflare.com/client/v4/zones" \\
  -H "Authorization: Bearer \${CLOUDFLARE_API_TOKEN}"`,

  'cf-104-custom-domain-worker': `// A custom domain that points at the worker.
curl -X POST "https://api.cloudflare.com/client/v4/accounts/\${ACCOUNT_ID}/workers/domains" \\
  -H "Authorization: Bearer \${CLOUDFLARE_API_TOKEN}" \\
  -H "Content-Type: application/json" \\
  --data '{
    "pattern": "api.example.com/api/*",
    "script": "my-api"
  }'`,

  'cf-105-page-rules-deprecated': `const note = "page rules are deprecated";
const detail = "use cache rules and rulesets instead";
export default { note, detail };`,

  'cf-106-ci-deploy': `# .github/workflows/deploy.yml
env:
  CLOUDFLARE_ACCOUNT_ID: \${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
  CLOUDFLARE_API_TOKEN: \${{ secrets.CLOUDFLARE_API_TOKEN }}
steps:
  - run: npx wrangler deploy`,

  'cf-107-gitignore': `.env
.dev.vars`,

  'cf-108-secrets-in-ci': `# .github/workflows/deploy.yml
steps:
  - run: npx wrangler deploy
    env:
      CLOUDFLARE_API_TOKEN: \${{ secrets.CLOUDFLARE_API_TOKEN }}`,

  'cf-109-rollback': `npx wrangler versions deploy --version-id abc123 --percentage 10`,

  'cf-110-preview-deploy': `npx wrangler deploy --env preview`,

  'cf-111-logpush': `# Send the logs to the R2 bucket.
npx wrangler logpush create --destination "r2://logs" --no-enabled`,

  'cf-112-healthcheck': `export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/health') {
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" }
      });
    }
    return new Response("ok", { status: 200 });
  }
};`
};

/**
 * The hand-written answer for an exercise, if there is one.
 *
 * @param {object} entry  the exercise
 * @returns {string} the answer, or an empty string
 */
export function cloudflareAnswer(entry) {
  const id = String(entry && entry.id ? entry.id : '');
  return CLOUDFLARE_ANSWERS[id] || '';
}

export { CLOUDFLARE_ANSWERS };

export default { cloudflareAnswer, CLOUDFLARE_ANSWERS };
