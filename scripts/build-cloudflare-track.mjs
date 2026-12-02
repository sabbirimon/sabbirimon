/**
 * The Cloudflare track.
 *
 * The exercises follow the shape of the platform: the runtime first,
 * then the storage products, then the tool that drives them, then the
 * network and security layer that sits in front of all of it.
 *
 * The facts come from the Cloudflare developer documentation. Where the
 * documentation is explicit about a limit, the exercise teaches the
 * limit. Where a product has been deprecated, the exercise says so
 * rather than teaching it as current.
 */

import { exercise, writeTrack } from './language-track-lib.mjs';

const L = 'js';
const C = 'Cloudflare · ';

const exercises = [
  /* -- The runtime ------------------------------------------------ */
  exercise({
    id: 'cf-01-fetch-handler',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    return new Response(\"Hello\");\n  }\n};", title: 'Write the fetch handler', chapter: C + 'Workers', language: L, xp: 20,
    brief: 'A Worker answers a request. Write a `fetch` handler that returns a `Response` whose body is the text "Hello".',
    words: ['export', 'default', 'fetch', 'Response'], shapes: ['async\\s+fetch\\s*\\(', 'new\\s+Response\\(']
  }),
  exercise({
    id: 'cf-02-request-method',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    return new Response(request.method);\n  }\n};", title: 'Read the method off the request', chapter: C + 'Workers', language: L, xp: 20,
    brief: 'The handler receives the request. Write a handler that reads the `method` property of the request and returns a Response saying "GET" or "POST".',
    words: ['request', 'method'], shapes: ['request\\.method']
  }),
  exercise({
    id: 'cf-03-url-parse',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    return new Response(new URL(request.url).pathname);\n  }\n};", title: 'Parse the request URL', chapter: C + 'Workers', language: L, xp: 20,
    brief: 'The request URL can be parsed with the standard `URL` class. Write a handler that reads the pathname of the request URL and returns it as the body.',
    words: ['new URL', 'pathname'], shapes: ['new\\s+URL\\s*\\(\\s*request\\.url\\s*\\)']
  }),
  exercise({
    id: 'cf-04-json-response',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    return new Response(JSON.stringify({ok: true}), {\n      headers: {\"Content-Type\": \"application/json\"}\n    });\n  }\n};", title: 'Answer with JSON', chapter: C + 'Workers', language: L, xp: 20,
    brief: 'An API answers with JSON. Write a handler that returns a Response whose body is the JSON string `{"ok":true}`, with the content type header set to `application/json`.',
    words: ['JSON.stringify', 'application/json'], shapes: ['headers\\s*:\\s*\\{[^}]*Content-Type']
  }),
  exercise({
    id: 'cf-05-status-code',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    return new Response(\"Not found\", {status: 404});\n  }\n};", title: 'Set the status code', chapter: C + 'Workers', language: L, xp: 20,
    brief: 'A Response is built with a body, a status and optional headers. Write a handler that returns a Response with the body "Not found" and the status 404.',
    words: ['404'], shapes: ['status\\s*:\\s*404']
  }),
  exercise({
    id: 'cf-06-env-binding',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    return new Response(env.MY_VAR);\n  }\n};", title: 'Read a binding', chapter: C + 'Workers', language: L, xp: 25,
    brief: 'Configuration arrives in the `env` argument as bindings. Write a handler that reads `env.MY_VAR` and returns its value as the body.',
    words: ['env'], shapes: ['env\\.MY_VAR']
  }),
  exercise({
    id: 'cf-07-no-global-state',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    let count = 1;\n    return new Response(String(count));\n  }\n};", title: 'Do not count in a global variable', chapter: C + 'Workers', language: L, xp: 30,
    brief: 'A Worker runs on many machines and a module-level variable is not shared between them. Write a handler that keeps its counter inside the handler function instead of at module scope, using a local `let count` that starts at 1.',
    words: ['let', 'count'], shapes: ['async\\s+fetch[\\s\\S]*let\\s+count'], avoid: ['^\\s*let\\s+count\\s*=\\s*1\\s*;?\\s*$']
  }),
  exercise({
    id: 'cf-08-subrequest',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    const upstream = await fetch(\"https://example.com\");\n    return new Response(String(upstream.status));\n  }\n};", title: 'Make a subrequest', chapter: C + 'Workers', language: L, xp: 25,
    brief: 'A Worker can fetch another URL with the standard `fetch`. Write a handler that fetches `https://example.com` and returns the response status as the body.',
    words: ['await', 'fetch'], shapes: ['await\\s+fetch\\s*\\(']
  }),
  exercise({
    id: 'cf-09-waituntil',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    const work = Promise.resolve().then(() => console.log(\"Queued work finished\"));\n    ctx.waitUntil(work);\n    return new Response(\"queued\");\n  }\n};", title: 'Finish work after the response', chapter: C + 'Workers', language: L, xp: 30,
    brief: '`ctx.waitUntil` keeps the Worker alive after the response is sent. Write a handler that returns "queued" and passes a promise to `ctx.waitUntil`.',
    words: ['ctx', 'waitUntil'], shapes: ['ctx\\.waitUntil\\s*\\(']
  }),
  exercise({
    id: 'cf-10-headers',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    const headers = new Headers();\n    headers.set(\"x-course\", \"cloudflare\");\n    return new Response(\"Hello\", {headers});\n  }\n};", title: 'Set response headers', chapter: C + 'Workers', language: L, xp: 20,
    brief: 'A header is set on a `Headers` object. Write a handler that returns a Response with the header `x-course` set to `cloudflare`.',
    words: ['Headers', 'x-course'], shapes: ['headers\\.set\\s*\\(']
  }),
  exercise({
    id: 'cf-11-stream-response',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    const stream = new ReadableStream({\n      start(controller) {\n        controller.enqueue(new TextEncoder().encode(\"Hello\"));\n        controller.close();\n      }\n    });\n    return new Response(stream, {headers: {\"Content-Type\": \"text/plain\"}});\n  }\n};", title: 'Stream the response', chapter: C + 'Workers', language: L, xp: 30,
    brief: 'A Response body can be a stream. Write a handler that builds a `ReadableStream` and returns a Response whose body is that stream.',
    words: ['ReadableStream'], shapes: ['new\\s+ReadableStream\\s*\\(']
  }),
  exercise({
    id: 'cf-12-cron-trigger',
    solution: "export default {\n  async scheduled(controller) {\n    console.log(controller.cron);\n  }\n};", title: 'Handle a scheduled run', chapter: C + 'Workers', language: L, xp: 25,
    brief: 'A Worker can run on a schedule. Write a `scheduled` handler that takes the `controller` argument and returns nothing.',
    words: ['scheduled', 'controller'], shapes: ['async\\s+scheduled\\s*\\(\\s*controller']
  }),
  exercise({
    id: 'cf-13-html-rewriter',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    const response = new Response(\"<h1>Old title</h1>\", {headers: {\"Content-Type\": \"text/html\"}});\n    return new HTMLRewriter().on(\"h1\", {\n      element(element) { element.setInnerContent(\"New title\"); }\n    }).transform(response);\n  }\n};", title: 'Rewrite the HTML on the way past', chapter: C + 'Workers', language: L, xp: 35,
    brief: '`HTMLRewriter` rewrites a stream of HTML without holding it all in memory. Write a handler that passes the response body through `new HTMLRewriter().on(...)` and returns the transformed response.',
    words: ['HTMLRewriter'], shapes: ['new\\s+HTMLRewriter\\s*\\(']
  }),
  exercise({
    id: 'cf-14-custom-domain-route',
    solution: "{\n  \"name\": \"api\",\n  \"routes\": [\n    {\n      \"pattern\": \"example.com/api/*\",\n      \"zone_name\": \"example.com\"\n    }\n  ]\n}", title: 'Route a path to the Worker', chapter: C + 'Workers', language: L, xp: 30,
    brief: 'A route sends a hostname and a path pattern to a Worker. Write the route configuration for a Worker named `api` that matches the path `/api/*` on the zone `example.com`.',
    words: ['pattern', 'example.com'], shapes: ["\"pattern\"\\s*:\\s*\"example\\.com/api/\\*\"", "\"zone_name\"\\s*:\\s*\"example\\.com\""]
  }),

  /* -- Configuration ---------------------------------------------- */
  exercise({
    id: 'cf-15-wrangler-config',
    solution: "{\n  \"name\": \"my-worker\",\n  \"main\": \"src/index.js\",\n  \"compatibility_date\": \"2026-11-28\"\n}", title: 'Write the Wrangler config', chapter: C + 'Configuration', language: L, xp: 25,
    brief: 'The config file names the Worker, the entry point and the compatibility date. Write a `wrangler.jsonc` object with `name` set to `my-worker`, `main` set to `src/index.js` and a `compatibility_date` of `2026-11-28`.',
    words: ['name', 'main', 'compatibility_date'], shapes: ['"name"\\s*:\\s*"my-worker"', '"main"\\s*:\\s*"src/index\\.js"', '"compatibility_date"\\s*:\\s*"\\d{4}-\\d{2}-\\d{2}"']
  }),
  exercise({
    id: 'cf-16-compatibility-date',
    solution: "{\n  \"compatibility_date\": \"2026-11-28\",\n  \"compatibility_flags\": [\n    \"nodejs_compat\"\n  ]\n}", title: 'Pin the compatibility date', chapter: C + 'Configuration', language: L, xp: 25,
    brief: 'The compatibility date decides which runtime behaviour applies, and it is required. Write a config with `compatibility_date` set to `2026-11-28` and a `compatibility_flags` array holding the string `nodejs_compat`.',
    words: ['compatibility_date', 'compatibility_flags', 'nodejs_compat'], shapes: ['"compatibility_flags"\\s*:\\s*\\[[^\\]]*nodejs_compat']
  }),
  exercise({
    id: 'cf-17-vars-and-secrets', title: 'Separate the vars from the secrets', chapter: C + 'Configuration', language: L, xp: 25,
    solution: "{\n  \"vars\": {\n    \"ENVIRONMENT\": \"production\"\n  },\n  \"secrets\": {\n    \"required\": [\n      \"API_TOKEN\"\n    ]\n  }\n}",
    brief: 'Plaintext values go in `vars` and secret values are set with the Wrangler command. Write a config with a `vars` object holding `ENVIRONMENT` set to `production`, and list the required secret `API_TOKEN` under `secrets.required`.',
    words: ['vars', 'ENVIRONMENT', 'secrets', 'API_TOKEN'], shapes: ["\"ENVIRONMENT\"\\s*:\\s*\"production\"", "\"secrets\"\\s*:\\s*\\{\\s*\"required\"\\s*:\\s*\\[[^\\]]*\"API_TOKEN\""]
  }),
  exercise({
    id: 'cf-18-assets-binding',
    solution: "{\n  \"assets\": {\n    \"directory\": \"./dist\",\n    \"not_found_handling\": \"single-page-application\"\n  }\n}", title: 'Serve static assets from the Worker', chapter: C + 'Configuration', language: L, xp: 30,
    brief: 'A Worker can serve a folder of static files. Write an `assets` object with `directory` set to `./dist` and `not_found_handling` set to `single-page-application`.',
    words: ['assets', 'directory', 'not_found_handling', 'single-page-application'], shapes: ['"assets"\\s*:\\s*\\{', '"directory"\\s*:\\s*"\\./dist"', '"not_found_handling"\\s*:\\s*"single-page-application"']
  }),
  exercise({
    id: 'cf-19-run-worker-first',
    solution: "{\n  \"assets\": {\n    \"directory\": \"./dist\",\n    \"run_worker_first\": [\n      \"/api/*\"\n    ]\n  }\n}", title: 'Run the Worker before the assets', chapter: C + 'Configuration', language: L, xp: 30,
    brief: 'By default an asset is served without running the Worker. Write an `assets` object with `run_worker_first` set to the array `["/api/*"]`.',
    words: ['assets', 'run_worker_first'], shapes: ['"run_worker_first"\\s*:\\s*\\[[^\\]]*/api/\\*']
  }),
  exercise({
    id: 'cf-20-environments',
    solution: "{\n  \"env\": {\n    \"staging\": {\n      \"name\": \"my-worker-staging\",\n      \"vars\": {\n        \"ENVIRONMENT\": \"staging\"\n      }\n    }\n  }\n}", title: 'Declare a named environment', chapter: C + 'Configuration', language: L, xp: 30,
    brief: 'A named environment is a block in the config with its own `name` and its own bindings. Write an `env` block named `staging` with a `vars` object holding `ENVIRONMENT` set to `staging`.',
    words: ['env', 'staging', 'vars'], shapes: ['"env"\\s*:\\s*\\{', '"staging"\\s*:\\s*\\{']
  }),
  exercise({
    id: 'cf-21-dev-vars',
    solution: ".dev.vars", title: 'Keep the local secrets out of git', chapter: C + 'Configuration', language: L, xp: 25,
    brief: 'Local development reads its values from a `.dev.vars` file beside the config. Write the `.gitignore` entry that keeps that file out of the repository.',
    words: ['.dev.vars'], shapes: ['^\\.dev\\.vars']
  }),

  /* -- Wrangler ---------------------------------------------------- */
  exercise({
    id: 'cf-22-wrangler-dev',
    solution: "npx wrangler dev", title: 'Run the Worker locally', chapter: C + 'Wrangler', language: L, xp: 20,
    brief: 'The development server runs on port 8787 by default. Write the command that starts it locally.',
    words: ['wrangler', 'dev'], shapes: ['npx\\s+wrangler\\s+dev']
  }),
  exercise({
    id: 'cf-23-wrangler-deploy',
    solution: "npx wrangler deploy", title: 'Deploy the Worker', chapter: C + 'Wrangler', language: L, xp: 20,
    brief: 'The deploy command uploads the Worker and its assets. Write the command that deploys it.',
    words: ['wrangler', 'deploy'], shapes: ['npx\\s+wrangler\\s+deploy']
  }),
  exercise({
    id: 'cf-24-dry-run',
    solution: "npx wrangler deploy --dry-run", title: 'Check the build without deploying', chapter: C + 'Wrangler', language: L, xp: 25,
    brief: 'A dry run compiles and bundles the Worker without uploading it. Write the command that does a dry run.',
    words: ['wrangler', 'deploy', '--dry-run'], shapes: ['--dry-run']
  }),
  exercise({
    id: 'cf-25-secret-put',
    solution: "npx wrangler secret put API_TOKEN", title: 'Set a secret', chapter: C + 'Wrangler', language: L, xp: 25,
    brief: 'A secret is set with the command that prompts for its value. Write the command that sets the secret named `API_TOKEN`.',
    words: ['wrangler', 'secret', 'put', 'API_TOKEN'], shapes: ['wrangler\\s+secret\\s+put\\s+API_TOKEN']
  }),
  exercise({
    id: 'cf-26-wrangler-tail',
    solution: "npx wrangler tail --format pretty", title: 'Watch the live logs', chapter: C + 'Wrangler', language: L, xp: 25,
    brief: 'The tail command streams the logs from the deployed Worker. Write the command that tails it in the pretty format.',
    words: ['wrangler', 'tail'], shapes: ['wrangler\\s+tail', '--format\\s+pretty']
  }),
  exercise({
    id: 'cf-27-wrangler-types',
    solution: "npx wrangler types worker-configuration.d.ts", title: 'Generate the types', chapter: C + 'Wrangler', language: L, xp: 25,
    brief: 'The types command writes the type definitions for the bindings. Write the command that writes them to `worker-configuration.d.ts`.',
    words: ['wrangler', 'types'], shapes: ['wrangler\\s+types', 'worker-configuration\\.d\\.ts']
  }),
  exercise({
    id: 'cf-28-keep-vars',
    solution: "npx wrangler deploy --keep-vars", title: 'Keep the remote variables on deploy', chapter: C + 'Wrangler', language: L, xp: 30,
    brief: 'By default a deploy can replace the variables on the remote Worker. Write the deploy command that keeps the remote variables instead.',
    words: ['wrangler', 'deploy', '--keep-vars'], shapes: ['--keep-vars']
  }),
  exercise({
    id: 'cf-29-wrangler-env',
    solution: "npx wrangler deploy --env staging", title: 'Deploy to a named environment', chapter: C + 'Wrangler', language: L, xp: 25,
    brief: 'The `--env` flag picks the named environment from the config. Write the deploy command that targets the `staging` environment.',
    words: ['wrangler', 'deploy', '--env', 'staging'], shapes: ['--env\\s+staging']
  }),
  exercise({
    id: 'cf-30-wrangler-init',
    solution: "npx wrangler init my-api", title: 'Start a new Worker', chapter: C + 'Wrangler', language: L, xp: 20,
    brief: 'The init command scaffolds a new Worker from the template. Write the command that creates one named `my-api`.',
    words: ['wrangler', 'init', 'my-api'], shapes: ['wrangler\\s+init\\s+my-api']
  }),

  /* -- Workers KV -------------------------------------------------- */
  exercise({
    id: 'cf-31-kv-get',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    const value = await env.KV.get(\"greeting\");\n    return new Response(value ?? \"Not found\", {status: value === null ? 404 : 200});\n  }\n};", title: 'Read a value from KV', chapter: C + 'Workers KV', language: L, xp: 25,
    brief: 'A KV namespace is a binding named on `env`. Write a handler that reads the key `greeting` from `env.KV` and returns the value as the body.',
    words: ['env', 'KV', 'get'], shapes: ['await\\s+env\\.KV\\.get\\s*\\(\\s*[\'"]greeting[\'"]']
  }),
  exercise({
    id: 'cf-32-kv-put',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    await env.KV.put(\"greeting\", \"hello\");\n    return new Response(null, {status: 204});\n  }\n};", title: 'Write a value to KV', chapter: C + 'Workers KV', language: L, xp: 25,
    brief: 'Writing a key is a `put` with the key and the value. Write a handler that stores the string "hello" under the key `greeting` in `env.KV`.',
    words: ['env', 'KV', 'put'], shapes: ['await\\s+env\\.KV\\.put\\s*\\(']
  }),
  exercise({
    id: 'cf-33-kv-missing-key',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    const value = await env.KV.get(\"missing\");\n    if (value === null) return new Response(\"not found\", {status: 404});\n    return new Response(value);\n  }\n};", title: 'Handle a missing key', chapter: C + 'Workers KV', language: L, xp: 25,
    brief: 'A key that is not there reads as `null`. Write a handler that reads `env.KV.get("missing")` and returns the body "not found" when the value is null.',
    words: ['null'], shapes: ['===\\s*null', 'not found']
  }),
  exercise({
    id: 'cf-34-kv-ttl',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    await env.KV.put(\"greeting\", \"hello\", {expirationTtl: 3600});\n    return new Response(null, {status: 204});\n  }\n};", title: 'Expire a value', chapter: C + 'Wrangler', language: L, xp: 30,
    brief: 'A KV write can set a relative time to live in seconds, and the smallest value allowed is 60. Write a handler that stores a value with `expirationTtl` set to 3600.',
    words: ['expirationTtl', '3600'], shapes: ['expirationTtl\\s*:\\s*3600']
  }),
  exercise({
    id: 'cf-35-kv-metadata',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    await env.KV.put(\"greeting\", \"hello\", {metadata: {version: 2}});\n    return new Response(null, {status: 204});\n  }\n};", title: 'Store metadata with the value', chapter: C + 'Workers KV', language: L, xp: 30,
    brief: 'A KV write can carry a metadata object, and it is limited to 1024 bytes. Write a handler that stores a value with a `metadata` object holding `version` set to 2.',
    words: ['metadata', 'version'], shapes: ['metadata\\s*:\\s*\\{[^}]*version']
  }),
  exercise({
    id: 'cf-36-kv-list',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    const page = await env.KV.list({prefix: \"user:\"});\n    return new Response(String(page.keys.length));\n  }\n};", title: 'List the keys', chapter: C + 'Workers KV', language: L, xp: 30,
    brief: 'Listing returns a page of key descriptors and may include a cursor for the next page. Write a handler that lists the keys in `env.KV` with a `prefix` of `user:` and returns the count for the first page as the body.',
    words: ['env', 'KV', 'list', 'prefix'], shapes: ['env\\.KV\\.list\\s*\\(\\s*\\{[^}]*prefix']
  }),
  exercise({
    id: 'cf-37-kv-cache-ttl',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    const value = await env.KV.get(\"greeting\", {cacheTtl: 600});\n    return new Response(value ?? \"Not found\", {status: value === null ? 404 : 200});\n  }\n};", title: 'Set the read cache time', chapter: C + 'Workers KV', language: L, xp: 30,
    brief: 'A read can ask for the value to be held at the edge for a number of seconds, and shorter TTLs may still be constrained by the platform minimum. Write a handler that reads a key with `cacheTtl` set to 600.',
    words: ['cacheTtl', '600'], shapes: ['cacheTtl\\s*:\\s*600']
  }),
  exercise({
    id: 'cf-38-kv-create-namespace', title: 'Create a KV namespace', chapter: C + 'Wrangler', language: L, xp: 25,
    solution: "npx wrangler kv namespace create SESSIONS --update-config --binding SESSIONS",
    brief: 'A namespace is created with the command that writes the binding into the config. Write the command that creates one named `SESSIONS` with the binding `SESSIONS`.',
    words: ['wrangler', 'kv', 'namespace', 'create', 'SESSIONS'], shapes: ['wrangler\\s+kv\\s+namespace\\s+create\\s+SESSIONS', '--binding\\s+SESSIONS']
  }),
  exercise({
    id: 'cf-39-kv-key-put',
    solution: "npx wrangler kv key put greeting hello --binding KV --local", title: 'Write a key from the command line', chapter: C + 'Wrangler', language: L, xp: 25,
    brief: 'A key can be written without running any code. Write the command that writes the value `hello` to the key `greeting` in the local KV.',
    words: ['wrangler', 'kv', 'key', 'put', 'greeting', 'hello'], shapes: ['wrangler\\s+kv\\s+key\\s+put']
  }),
  exercise({
    id: 'cf-40-kv-eventual-consistency',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    await env.KV.put(\"greeting\", \"hello\");\n    const current = await env.KV.get(\"greeting\");\n    return new Response(current);\n  }\n};", title: 'Plan for the eventual consistency', chapter: C + 'Workers KV', language: L, xp: 30,
    brief: 'A write to KV may take up to 60 seconds or more to show up at another location. Write a handler that writes a value and then reads it back, returning the value it read.',
    words: ['put', 'get'], shapes: ['await\\s+env\\.KV\\.put[\\s\\S]*await\\s+env\\.KV\\.get']
  }),

  /* -- D1 ---------------------------------------------------------- */
  exercise({
    id: 'cf-41-d1-prepare',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    const statement = env.DB.prepare(\"SELECT * FROM customers WHERE id = ?\");\n    return Response.json(await statement.bind(1).first());\n  }\n};", title: 'Prepare a statement', chapter: C + 'D1', language: L, xp: 25,
    brief: 'A D1 query is prepared first and then bound to its values. Write a handler that prepares `SELECT * FROM customers WHERE id = ?` against `env.DB`.',
    words: ['env', 'DB', 'prepare'], shapes: ['env\\.DB\\.prepare\\s*\\(']
  }),
  exercise({
    id: 'cf-42-d1-bind',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    const result = await env.DB.prepare(\"INSERT INTO counters (value) VALUES (?)\").bind(7).run();\n    return Response.json(result);\n  }\n};", title: 'Bind a value', chapter: C + 'D1', language: L, xp: 25,
    brief: 'The `?` in the statement is filled by a bound value. Write a handler that binds the value 7 to the prepared statement and runs it.',
    words: ['bind'], shapes: ['\\.bind\\s*\\(\\s*7\\s*\\)', '\\.run\\s*\\(']
  }),
  exercise({
    id: 'cf-43-d1-all',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    const {results} = await env.DB.prepare(\"SELECT id FROM customers\").all();\n    return new Response(String(results.length));\n  }\n};", title: 'Read the rows back', chapter: C + 'D1', language: L, xp: 25,
    brief: 'The `all` call returns every row the statement matched. Write a handler that runs a query and returns the number of rows as the body.',
    words: ['all'], shapes: ['\\.all\\s*\\(']
  }),
  exercise({
    id: 'cf-44-d1-first',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    const customer = await env.DB.prepare(\"SELECT name FROM customers WHERE id = ?\").bind(1).first();\n    return new Response(customer === null ? \"none\" : customer.name);\n  }\n};", title: 'Read a single row', chapter: C + 'D1', language: L, xp: 25,
    brief: 'The `first` call returns one row or null. Write a handler that runs a query with `first()` and returns the body "none" when the result is null.',
    words: ['first', 'null'], shapes: ['\\.first\\s*\\(']
  }),
  exercise({
    id: 'cf-45-d1-run-result',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    const result = await env.DB.prepare(\"INSERT INTO customers (name) VALUES (?)\").bind(\"Ada\").run();\n    return new Response(String(result.meta.changes));\n  }\n};", title: 'Read the write result', chapter: C + 'D1', language: L, xp: 30,
    brief: 'A write returns a result object with a `success` flag and a `meta` object. Write a handler that runs an insert and returns the value of `meta.changes` as the body.',
    words: ['meta', 'changes'], shapes: ['\\.run\\s*\\(', 'meta\\.changes']
  }),
  exercise({
    id: 'cf-46-d1-batch',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    const first = env.DB.prepare(\"SELECT id FROM customers WHERE id = ?\").bind(1);\n    const second = env.DB.prepare(\"SELECT id FROM customers WHERE id = ?\").bind(2);\n    return Response.json(await env.DB.batch([first, second]));\n  }\n};", title: 'Run a batch of statements', chapter: C + 'D1', language: L, xp: 30,
    brief: 'Several statements can run together in one batch. Write a handler that calls `env.DB.batch` with an array holding two prepared statements.',
    words: ['batch'], shapes: ['env\\.DB\\.batch\\s*\\(']
  }),
  exercise({
    id: 'cf-47-d1-migration-create',
    solution: "npx wrangler d1 migrations create shop \"add customers table\"", title: 'Write a migration', chapter: C + 'D1', language: L, xp: 30,
    brief: 'A migration is a numbered SQL file. Write the command that creates a migration named `add customers table` for the database `shop`.',
    words: ['wrangler', 'd1', 'migrations', 'create', 'shop'], shapes: ['wrangler\\s+d1\\s+migrations\\s+create\\s+shop']
  }),
  exercise({
    id: 'cf-48-d1-migration-apply',
    solution: "npx wrangler d1 migrations apply shop --remote", title: 'Apply the migrations', chapter: C + 'D1', language: L, xp: 30,
    brief: 'The apply command runs the pending migrations. Write the command that applies them to the remote database `shop`.',
    words: ['wrangler', 'd1', 'migrations', 'apply', 'shop', '--remote'], shapes: ['wrangler\\s+d1\\s+migrations\\s+apply\\s+shop', '--remote']
  }),
  exercise({
    id: 'cf-49-d1-create', title: 'Create the database', chapter: C + 'D1', language: L, xp: 25,
    solution: "npx wrangler d1 create shop --update-config --binding DB",
    brief: 'A database is created with a command that names it and the binding. Write the command that creates a database named `shop` with the binding `DB`.',
    words: ['wrangler', 'd1', 'create', 'shop', '--binding', 'DB'], shapes: ["wrangler\\s+d1\\s+create\\s+shop\\b", "--binding\\s+DB\\b"]
  }),
  exercise({
    id: 'cf-50-d1-strict-table',
    solution: "CREATE TABLE customers (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL\n) STRICT;", title: 'Write a strict table', chapter: C + 'D1', language: L, xp: 35,
    brief: 'A SQLite table can be declared STRICT, which refuses a value of the wrong type. Write a `CREATE TABLE customers` statement with an `id` column of type INTEGER, a `name` column of type TEXT and the table marked `STRICT`.',
    words: ['CREATE TABLE', 'INTEGER', 'TEXT', 'STRICT'], shapes: ['CREATE\\s+TABLE\\s+customers', 'id\\s+INTEGER', 'name\\s+TEXT', '\\)\\s*STRICT']
  }),
  exercise({
    id: 'cf-51-d1-parameter-limit',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    const values = new Array(100).fill(0);\n    const placeholders = values.map(() => \"?\").join(\", \");\n    const rows = await env.DB.prepare(`SELECT id FROM customers WHERE id IN (${placeholders})`).bind(...values).all();\n    return Response.json(rows.results);\n  }\n};", title: 'Respect the parameter limit', chapter: C + 'D1', language: L, xp: 30,
    brief: 'A query can bind at most 100 values. Write a handler that binds 100 values to a statement with `new Array(100).fill(0)` and runs it.',
    words: ['Array', '100'], shapes: ['new\\s+Array\\s*\\(\\s*100\\s*\\)', '\\.bind\\s*\\(']
  }),
  exercise({
    id: 'cf-52-d1-no-bigint',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    const result = await env.DB.prepare(\"SELECT ? AS value\").bind(42).first();\n    return new Response(String(result.value));\n  }\n};", title: 'Keep the numbers in range', chapter: C + 'D1', language: L, xp: 30,
    brief: 'D1 does not support the BigInt type. Write a handler that binds the number 42 and returns it, using a plain number rather than a BigInt.',
    words: ['42'], shapes: ['\\.bind\\s*\\(\\s*42\\s*\\)'], avoid: ['BigInt']
  }),
  exercise({
    id: 'cf-53-d1-execute',
    solution: "npx wrangler d1 execute shop --remote --command \"SELECT 1\"", title: 'Run raw SQL from the command line', chapter: C + 'D1', language: L, xp: 25,
    brief: 'The execute command runs a statement without deploying any code. Write the command that runs `SELECT 1` against the remote database `shop`.',
    words: ['wrangler', 'd1', 'execute', 'shop', 'SELECT 1', '--remote'], shapes: ['wrangler\\s+d1\\s+execute\\s+shop', '--command']
  }),

  /* -- R2 ---------------------------------------------------------- */
  exercise({
    id: 'cf-54-r2-put',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    await env.BUCKET.put(\"greeting.txt\", \"hello\");\n    return new Response(null, {status: 204});\n  }\n};", title: 'Put an object', chapter: C + 'R2', language: L, xp: 25,
    brief: 'An R2 bucket is a binding named on `env`. Write a handler that stores the string "hello" under the key `greeting.txt` in `env.BUCKET`.',
    words: ['env', 'BUCKET', 'put'], shapes: ['await\\s+env\\.BUCKET\\.put\\s*\\(']
  }),
  exercise({
    id: 'cf-55-r2-get',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    const object = await env.BUCKET.get(\"greeting.txt\");\n    return object === null ? new Response(\"missing\", {status: 404}) : new Response(object.body);\n  }\n};", title: 'Get an object', chapter: C + 'R2', language: L, xp: 25,
    brief: 'A `get` on a key that is not there returns null. Write a handler that gets `greeting.txt` from `env.BUCKET` and returns the body "missing" when the result is null.',
    words: ['env', 'BUCKET', 'get', 'null'], shapes: ['env\\.BUCKET\\.get\\s*\\(']
  }),
  exercise({
    id: 'cf-56-r2-body',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    const object = await env.BUCKET.get(\"greeting.txt\");\n    return object ? new Response(object.body) : new Response(\"missing\", {status: 404});\n  }\n};", title: 'Read the object body', chapter: C + 'R2', language: L, xp: 30,
    brief: 'An object with a body exposes a `body` property that is a stream. Write a handler that gets an object and returns a Response whose body is `object.body`.',
    words: ['body'], shapes: ["new\\s+Response\\s*\\(\\s*object\\.body\\b"]
  }),
  exercise({
    id: 'cf-57-r2-http-metadata',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    const object = await env.BUCKET.get(\"greeting.txt\");\n    if (!object) return new Response(\"missing\", {status: 404});\n    const headers = new Headers();\n    object.writeHttpMetadata(headers);\n    headers.set(\"ETag\", object.httpEtag);\n    return new Response(object.body, {headers});\n  }\n};", title: 'Copy the stored metadata into the headers', chapter: C + 'R2', language: L, xp: 35,
    brief: 'The stored HTTP metadata is copied into the response headers with `writeHttpMetadata`. Write a handler that gets an object, makes a Headers object and calls `writeHttpMetadata` on it.',
    words: ['Headers', 'writeHttpMetadata'], shapes: ['\\.writeHttpMetadata\\s*\\(']
  }),
  exercise({
    id: 'cf-58-r2-delete',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    await env.BUCKET.delete(\"old.txt\");\n    return new Response(null, {status: 204});\n  }\n};", title: 'Delete an object', chapter: C + 'R2', language: L, xp: 25,
    brief: 'Deleting an object that is not there is not an error. Write a handler that deletes the key `old.txt` from `env.BUCKET`.',
    words: ['env', 'BUCKET', 'delete'], shapes: ['env\\.BUCKET\\.delete\\s*\\(']
  }),
  exercise({
    id: 'cf-59-r2-list',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    const page = await env.BUCKET.list({prefix: \"images/\"});\n    return new Response(String(page.objects.length));\n  }\n};", title: 'List the objects', chapter: C + 'R2', language: L, xp: 30,
    brief: 'A bucket can be listed with a prefix. Write a handler that lists the objects in `env.BUCKET` whose key starts with `images/` and returns the count as the body.',
    words: ['list', 'prefix'], shapes: ['env\\.BUCKET\\.list\\s*\\(\\s*\\{[^}]*prefix']
  }),
  exercise({
    id: 'cf-60-r2-create-bucket', title: 'Create a bucket', chapter: C + 'R2', language: L, xp: 25,
    solution: "npx wrangler r2 bucket create uploads --update-config --binding BUCKET",
    brief: 'A bucket is created with a command that names it and the binding. Write the command that creates a bucket named `uploads` with the binding `BUCKET`.',
    words: ['wrangler', 'r2', 'bucket', 'create', 'uploads', '--binding', 'BUCKET'], shapes: ["wrangler\\s+r2\\s+bucket\\s+create\\s+uploads\\b", "--binding\\s+BUCKET\\b"]
  }),
  exercise({
    id: 'cf-61-r2-object-put',
    solution: "npx wrangler r2 object put uploads/notes/note.txt --file note.txt --local", title: 'Upload an object from the command line', chapter: C + 'R2', language: L, xp: 25,
    brief: 'An object can be uploaded without running any code. Write the command that uploads the local file `note.txt` to the object `notes/note.txt` in the local bucket `uploads`.',
    words: ['wrangler', 'r2', 'object', 'put', 'uploads/notes/note.txt'], shapes: ['wrangler\\s+r2\\s+object\\s+put']
  }),
  exercise({
    id: 'cf-62-r2-presigned',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    const presignedUrl = await env.SIGNER.getDownloadUrl(\"greeting.txt\");\n    return new Response(presignedUrl);\n  }\n};", title: 'Give out a presigned URL', chapter: C + 'R2', language: L, xp: 35,
    brief: 'A presigned URL authorises one operation on one object for a limited time. Write a handler that returns a Response whose body is a presigned URL string held in a variable named `presignedUrl`. For this exercise, assume a trusted signer binding provides `env.SIGNER.getDownloadUrl(key)`.',
    words: ['presignedUrl'], shapes: ['presignedUrl']
  }),
  exercise({
    id: 'cf-63-r2-no-egress', title: 'Explain the egress pricing', chapter: C + 'R2', language: L, xp: 30,
    brief: 'R2 charges for storage and for the operations, but not for the traffic out. Write a comment line that says R2 has no egress fees.',
    words: ['egress'], shapes: ['no egress fees']
  }),
  exercise({
    id: 'cf-64-r2-r2dev', title: 'Close the development URL', chapter: C + 'R2', language: L, xp: 35,
    brief: 'A bucket can have a public development URL, and leaving it on keeps a public path even after the custom domain is protected. Write a comment line that says the r2.dev URL must be disabled.',
    words: ['r2.dev'], shapes: ['r2\\.dev']
  }),

  /* -- Durable Objects --------------------------------------------- */
  exercise({
    id: 'cf-65-do-class',
    solution: "import {DurableObject} from \"cloudflare:workers\";\n\nexport class Counter extends DurableObject {\n  constructor(ctx, env) {\n    super(ctx, env);\n  }\n}", title: 'Write the Durable Object class', chapter: C + 'Durable Objects', language: L, xp: 30,
    brief: 'A Durable Object extends the base class and takes the context and the environment. Write a class `Counter` that extends `DurableObject` and calls `super(ctx, env)` in its constructor.',
    words: ['class', 'Counter', 'DurableObject', 'super'], shapes: ['class\\s+Counter\\s+extends\\s+DurableObject', 'super\\s*\\(\\s*ctx\\s*,\\s*env\\s*\\)']
  }),
  exercise({
    id: 'cf-66-do-rpc',
    solution: "import {DurableObject} from \"cloudflare:workers\";\n\nexport class Counter extends DurableObject {\n  increment() { return 1; }\n}\n\nexport default {\n  async fetch(request, env, ctx) {\n    const stub = env.COUNTER.getByName(\"room-1\");\n    return new Response(String(await stub.increment()));\n  }\n};", title: 'Call the object over RPC', chapter: C + 'Durable Objects', language: L, xp: 35,
    brief: 'A public method on the class becomes an RPC method. Write a class `Counter` with a public method `increment` that returns the number 1, and a handler that calls `stub.increment()` on the stub from `env.COUNTER.getByName("room-1")`.',
    words: ['increment', 'getByName'], shapes: ['getByName\\s*\\(\\s*[\'"]room-1[\'"]\\s*\\)', 'stub\\.increment\\s*\\(']
  }),
  exercise({
    id: 'cf-67-do-sql',
    solution: "import {DurableObject} from \"cloudflare:workers\";\n\nexport class Counter extends DurableObject {\n  count() {\n    return this.ctx.storage.sql.exec(\"SELECT count FROM visitors\").one().count;\n  }\n}", title: 'Read the state with SQL', chapter: C + 'Durable Objects', language: L, xp: 35,
    brief: 'The SQLite-backed storage is reached through `this.ctx.storage.sql`. Write a method that runs `SELECT count FROM visitors` and returns the count.',
    words: ['storage', 'sql'], shapes: ['this\\.ctx\\.storage\\.sql\\.exec\\s*\\(']
  }),
  exercise({
    id: 'cf-68-do-exec-one',
    solution: "import {DurableObject} from \"cloudflare:workers\";\n\nexport class Greetings extends DurableObject {\n  firstGreeting() {\n    return this.ctx.storage.sql.exec(\"SELECT greeting FROM messages ORDER BY id LIMIT 1\").one().greeting;\n  }\n}", title: 'Take the first row', chapter: C + 'Durable Objects', language: L, xp: 35,
    brief: 'A cursor returns the rows one at a time, and `one` takes the first. Write a method that runs a query and returns the greeting from the first row.',
    words: ['one'], shapes: ['\\.one\\s*\\(\\s*\\)']
  }),
  exercise({
    id: 'cf-69-do-websocket',
    solution: "import {DurableObject} from \"cloudflare:workers\";\n\nexport class Chat extends DurableObject {\n  async fetch(request) {\n    if (request.headers.get(\"Upgrade\")?.toLowerCase() !== \"websocket\") {\n      return new Response(\"WebSocket required\", {status: 426});\n    }\n    const [client, server] = Object.values(new WebSocketPair());\n    this.ctx.acceptWebSocket(server);\n    return new Response(null, {status: 101, webSocket: client});\n  }\n}", title: 'Accept a WebSocket', chapter: C + 'Durable Objects', language: L, xp: 40,
    brief: 'A WebSocket pair is made with `WebSocketPair` and the server side is handed to the context with `acceptWebSocket`. Write a method that creates a pair, accepts the server side and returns a Response with the client side.',
    words: ['WebSocketPair', 'acceptWebSocket'], shapes: ['new\\s+WebSocketPair\\s*\\(', 'this\\.ctx\\.acceptWebSocket\\s*\\(']
  }),
  exercise({
    id: 'cf-70-do-hibernation',
    solution: "import {DurableObject} from \"cloudflare:workers\";\n\nexport class Chat extends DurableObject {\n  webSocketMessage(ws, message) {\n    ws.send(message);\n  }\n}", title: 'Turn on WebSocket hibernation', chapter: C + 'Durable Objects', language: L, xp: 40,
    brief: 'Hibernation lets an idle object be evicted without losing the connections. Write the handler method `webSocketMessage` that takes `ws` and `message` and sends a reply with `ws.send`.',
    words: ['webSocketMessage', 'ws', 'send'], shapes: ['webSocketMessage\\s*\\(\\s*ws\\s*,\\s*message\\s*\\)', 'ws\\.send\\s*\\(']
  }),
  exercise({
    id: 'cf-71-do-attachments',
    solution: "import {DurableObject} from \"cloudflare:workers\";\n\nexport class Chat extends DurableObject {\n  attach(server, userId) {\n    server.serializeAttachment({userId});\n  }\n}", title: 'Keep state on the connection', chapter: C + 'Durable Objects', language: L, xp: 40,
    brief: 'An attachment holds per-connection state across hibernation, and it is limited to 16384 bytes. Write a handler that calls `server.serializeAttachment` with an object holding `userId`.',
    words: ['serializeAttachment', 'userId'], shapes: ['serializeAttachment\\s*\\(']
  }),
  exercise({
    id: 'cf-72-do-config', title: 'Declare the Durable Object', chapter: C + 'Durable Objects', language: L, xp: 35,
    solution: "{\n  \"durable_objects\": {\n    \"bindings\": [\n      {\n        \"name\": \"COUNTER\",\n        \"class_name\": \"Counter\"\n      }\n    ]\n  },\n  \"exports\": {\n    \"Counter\": {\n      \"type\": \"durable-object\",\n      \"storage\": \"sqlite\"\n    }\n  }\n}",
    brief: 'The config names the binding, the class and the storage backend. Write the `durable_objects` and `exports` objects for a class `Counter` with SQLite storage.',
    words: ['durable_objects', 'bindings', 'class_name', 'exports', 'durable-object', 'sqlite'], shapes: ['"class_name"\\s*:\\s*"Counter"', '"type"\\s*:\\s*"durable-object"', '"storage"\\s*:\\s*"sqlite"']
  }),
  exercise({
    id: 'cf-73-do-single-threaded',
    solution: "import {DurableObject} from \"cloudflare:workers\";\n\nexport class Counter extends DurableObject {\n  async increment() {\n    return this.ctx.storage.transaction(async txn => {\n      const count = (await txn.get(\"count\") ?? 0) + 1;\n      await txn.put(\"count\", count);\n      return count;\n    });\n  }\n}", title: 'Reason about the single thread', chapter: C + 'Durable Objects', language: L, xp: 35,
    brief: 'Use a storage transaction to make the read and write atomic even if a request overlaps another one. Write a method `increment` that reads the count, adds one and writes it back.',
    words: ['increment'], shapes: ['async\\s+increment\\s*\\(']
  }),
  exercise({
    id: 'cf-74-do-alarm',
    solution: "import {DurableObject} from \"cloudflare:workers\";\n\nexport class Reminder extends DurableObject {\n  async schedule() {\n    await this.ctx.storage.setAlarm(Date.now() + 60 * 60 * 1000);\n  }\n  async alarm() {\n    console.log(\"Reminder due\");\n  }\n}", title: 'Set an alarm', chapter: C + 'Durable Objects', language: L, xp: 35,
    brief: 'An alarm fires once at a time. Write a method that schedules an alarm for one hour from now with `setAlarm`.',
    words: ['setAlarm'], shapes: ['this\\.ctx\\.storage\\.setAlarm\\s*\\(']
  }),

  /* -- The edge: caching ------------------------------------------- */
  exercise({
    id: 'cf-75-cache-control',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    const headers = new Headers();\n    headers.set(\"cache-control\", \"public, max-age=3600\");\n    return new Response(\"Public content\", {headers});\n  }\n};", title: 'Set the cache header', chapter: C + 'CDN & caching', language: L, xp: 25,
    brief: 'A response tells the edge how long it may be kept. Write a handler that returns a Response with the header `cache-control` set to `public, max-age=3600`.',
    words: ['cache-control', 'max-age'], shapes: ['cache-control[\'"]?\\s*,\\s*[\'"]public,\\s*max-age=3600']
  }),
  exercise({
    id: 'cf-76-cf-cache-status', title: 'Read the cache status', chapter: C + 'CDN & caching', language: L, xp: 30,
    solution: "export default {\n  async fetch() {\n    const upstream = await fetch(\"https://example.com/\");\n    return new Response(upstream.headers.get(\"cf-cache-status\") ?? \"unavailable\");\n  }\n};",
    brief: 'The edge reports what it did in the `cf-cache-status` header. Write a handler that reads the `cf-cache-status` header off a fetched response and returns its value as the body.',
    words: ['cf-cache-status'], shapes: ["\\.headers\\.get\\(\\s*[\"\\']cf-cache-status[\"\\']"]
  }),
  exercise({
    id: 'cf-77-cache-api',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    const cache = await caches.open(\"course-cache\");\n    return (await cache.match(request)) ?? new Response(\"Cache miss\", {status: 404});\n  }\n};", title: 'Use the Cache API', chapter: C + 'CDN & caching', language: L, xp: 35,
    brief: 'A Worker can read and write the edge cache directly. Write a handler that opens the cache with `caches.open` and matches the request against it.',
    words: ['caches', 'open', 'match'], shapes: ['caches\\.open\\s*\\(', 'cache\\.match\\s*\\(']
  }),
  exercise({
    id: 'cf-78-s-maxage',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    return new Response(\"Public content\", {\n      headers: {\"cache-control\": \"public, max-age=60, s-maxage=3600\"}\n    });\n  }\n};", title: 'Set the edge TTL apart from the browser TTL', chapter: C + 'CDN & caching', language: L, xp: 30,
    brief: '`s-maxage` sets the shared cache time and leaves the browser time alone. Write a handler that sets the header `cache-control` to `public, max-age=60, s-maxage=3600`.',
    words: ['s-maxage'], shapes: ['s-maxage=3600']
  }),
  exercise({
    id: 'cf-79-stale-while-revalidate',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    return new Response(\"Public content\", {\n      headers: {\"cache-control\": \"public, max-age=60, stale-while-revalidate=86400\"}\n    });\n  }\n};", title: 'Serve stale while it refreshes', chapter: C + 'CDN & caching', language: L, xp: 35,
    brief: '`stale-while-revalidate` lets the edge serve the old copy while it fetches a new one. Write a handler that sets the header `cache-control` to `public, max-age=60, stale-while-revalidate=86400`.',
    words: ['stale-while-revalidate', '86400'], shapes: ['stale-while-revalidate=86400']
  }),
  exercise({
    id: 'cf-80-tiered-cache', title: 'Turn on the tiered cache', chapter: C + 'CDN & caching', language: L, xp: 30,
    brief: 'The tiered cache is switched on with an API call to the zone. Write the request that turns it on with `PATCH /zones/<zone_id>/argo/tiered_caching` and the body `{"value":"on"}`.',
    words: ['tiered_caching', 'on'], shapes: ['PATCH', '/zones/\\$\\{?ZONE_ID\\}?/argo/tiered_caching', '"value"\\s*:\\s*"on"']
  }),
  exercise({
    id: 'cf-81-cache-rules', title: 'Write a cache rule', chapter: C + 'CDN & caching', language: L, xp: 35,
    brief: 'A cache rule replaces the old page rules. Write a cache rule that matches the hostname `example.com` and the path `/static/*`, and sets the cache eligibility to eligible.',
    words: ['cache', 'eligibility'], shapes: ['"eligible_for_cache"\\s*:\\s*true', '/static/\\*']
  }),
  exercise({
    id: 'cf-82-cache-bypass', title: 'Bypass the cache for one path', chapter: C + 'CDN & caching', language: L, xp: 30,
    brief: 'Some paths must never be cached. Write a cache rule for the path `/account/*` whose cache eligibility is bypass.',
    words: ['bypass', '/account/'], shapes: ['"eligible_for_cache"\\s*:\\s*false', '/account/\\*']
  }),
  exercise({
    id: 'cf-83-early-hints', title: 'Send the early hints', chapter: C + 'CDN & caching', language: L, xp: 30,
    brief: 'Early Hints sends a `103` response with the preloads while the origin is still working. Write a comment line that says Early Hints sends the 103 response.',
    words: ['Early Hints', '103'], shapes: ['103']
  }),
  exercise({
    id: 'cf-84-compression', title: 'Compress at the edge', chapter: C + 'CDN & caching', language: L, xp: 30,
    brief: 'Cloudflare compresses on delivery and the origin does not have to. Write a comment line that says the origin does not need to compress.',
    words: ['compress'], shapes: ['origin\\s+does not need to compress']
  }),

  /* -- Security at the edge ---------------------------------------- */
  exercise({
    id: 'cf-85-waf-custom-rule', title: 'Write a WAF custom rule', chapter: C + 'Edge security', language: L, xp: 35,
    brief: 'A custom rule matches a request and then acts. Write a rule that matches a request whose path contains `/admin` and whose action is to block the request.',
    words: ['filter', 'action', 'block', '/admin'], shapes: ['"action"\\s*:\\s*"block"', '"/admin"']
  }),
  exercise({
    id: 'cf-86-rate-limit', title: 'Set a rate limit', chapter: C + 'Edge security', language: L, xp: 35,
    brief: 'A rate limiting rule counts the requests that match it. Write a rule that limits the requests to `/api/*` to 100 requests per minute per IP.',
    words: ['ratelimit', 'requests_per_period', 'period', 'mitigation_timeout'], shapes: ['"requests_per_period"\\s*:\\s*100', '"period"\\s*:\\s*60', '"mitigation_timeout"\\s*:\\s*600']
  }),
  exercise({
    id: 'cf-87-security-headers',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    return new Response(\"Hello\", {\n      headers: {\"x-content-type-options\": \"nosniff\", \"x-frame-options\": \"DENY\"}\n    });\n  }\n};", title: 'Add the security headers', chapter: C + 'Edge security', language: L, xp: 30,
    brief: 'A Worker can set the headers that tell a browser how to behave. Write a handler that sets the header `x-content-type-options` to `nosniff` and `x-frame-options` to `DENY`.',
    words: ['x-content-type-options', 'nosniff', 'x-frame-options', 'DENY'], shapes: ['x-content-type-options', 'nosniff']
  }),
  exercise({
    id: 'cf-88-bot-fight-mode', title: 'Turn on the bot fight', chapter: C + 'Edge security', language: L, xp: 30,
    brief: 'Bot Fight Mode is a single switch for the whole domain. Write the API request that turns it on with `PATCH /zones/<zone_id>/bot_management` and the body `{"fight_mode":true}`.',
    words: ['bot_management', 'fight_mode'], shapes: ['PATCH', '/zones/\\$\\{?ZONE_ID\\}?/bot_management', '"fight_mode"\\s*:\\s*true']
  }),
  exercise({
    id: 'cf-89-managed-ruleset', title: 'Choose the managed ruleset', chapter: C + 'Edge security', language: L, xp: 30,
    brief: 'The free plan includes only the Free Managed Ruleset, and the higher plans get more. Write a comment line that says the free plan has the Free Managed Ruleset.',
    words: ['Free Managed Ruleset'], shapes: ['Free Managed Ruleset']
  }),
  exercise({
    id: 'cf-90-cors',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    if (request.method === \"OPTIONS\") {\n      return new Response(null, {status: 204, headers: {\"access-control-allow-origin\": \"*\"}});\n    }\n    return new Response(\"Not found\", {status: 404});\n  }\n};", title: 'Answer a cross-origin request', chapter: C + 'Edge security', language: L, xp: 30,
    brief: 'A browser sends a preflight request before a cross-origin call. Write a handler that answers an `OPTIONS` request with the header `access-control-allow-origin` set to `*`.',
    words: ['OPTIONS', 'access-control-allow-origin'], shapes: ['request\\.method\\s*===\\s*[\'"]OPTIONS[\'"]', 'access-control-allow-origin']
  }),

  /* -- Zero Trust --------------------------------------------------- */
  exercise({
    id: 'cf-91-access-app', title: 'Protect an application with Access', chapter: C + 'Zero Trust', language: L, xp: 35,
    brief: 'An Access application puts an identity check in front of a hostname. Write the API request that creates an Access application for the hostname `admin.example.com`.',
    words: ['access', 'applications', 'admin.example.com'], shapes: ['POST', '/access/apps', 'admin\\.example\\.com']
  }),
  exercise({
    id: 'cf-92-service-token', title: 'Use a service token', chapter: C + 'Zero Trust', language: L, xp: 35,
    brief: 'A machine calls a protected application with two headers. Write a curl command that calls `https://app.example.com` with the `CF-Access-Client-Id` and `CF-Access-Client-Secret` headers.',
    words: ['CF-Access-Client-Id', 'CF-Access-Client-Secret', 'curl'], shapes: ['-H\\s+["\']CF-Access-Client-Id', '-H\\s+["\']CF-Access-Client-Secret']
  }),
  exercise({
    id: 'cf-93-service-auth-policy', title: 'Authorise the token with a policy', chapter: C + 'Zero Trust', language: L, xp: 40,
    brief: 'A policy action of Service Auth lets a token through without an identity provider login. Write the Access policy whose action is `service_auth` and whose selector uses the `service_token_tag` selector.',
    words: ['service_auth', 'service_token_tag'], shapes: ['"action"\\s*:\\s*"service_auth"', 'service_token_tag']
  }),
  exercise({
    id: 'cf-94-tunnel', title: 'Expose a service with a tunnel', chapter: C + 'Zero Trust', language: L, xp: 35,
    brief: 'The tunnel connector makes outbound connections, so the origin needs no public address. Write the command that installs the connector and runs it against the tunnel named `my-tunnel`.',
    words: ['cloudflared', 'tunnel', 'run', 'my-tunnel'], shapes: ['cloudflared\\s+tunnel\\s+run\\s+my-tunnel']
  }),
  exercise({
    id: 'cf-95-tunnel-ingress',
    solution: "ingress:\n  - hostname: app.example.com\n    service: \"http://localhost:3000\"\n  - service: http_status:404", title: 'Route the tunnel', chapter: C + 'Zero Trust', language: L, xp: 40,
    brief: 'The tunnel config lists the hostname rules and the service each one goes to. Write the `ingress` rule that sends `app.example.com` to the local service `http://localhost:3000`.',
    words: ['ingress', 'app.example.com', 'http://localhost:3000'], shapes: ["hostname\\s*:\\s*app\\.example\\.com", "service\\s*:\\s*[\"\\']?http://localhost:3000"]
  }),
  exercise({
    id: 'cf-96-gateway-dns-policy', title: 'Block a domain at the resolver', chapter: C + 'Zero Trust', language: L, xp: 35,
    brief: 'A DNS policy stops a domain before it is ever resolved. Write the policy action that blocks the domain `malware.test` with the action `block`.',
    words: ['dns', 'malware.test', 'block'], shapes: ['"action"\\s*:\\s*"block"', 'malware\\.test']
  }),
  exercise({
    id: 'cf-97-warp-policy', title: 'Route the devices through WARP', chapter: C + 'Zero Trust', language: L, xp: 35,
    brief: 'The One Client routes device traffic through Cloudflare. Write the device enrollment policy that turns the One Client on for the group `engineering`.',
    words: ['warp', 'engineering'], shapes: ['warp', 'engineering']
  }),
  exercise({
    id: 'cf-98-tunnel-authenticated-pulls', title: 'Know when origin pulls do not apply', chapter: C + 'Zero Trust', language: L, xp: 35,
    brief: 'Authenticated Origin Pulls has no effect on a tunnel hostname, because there is no inbound listener to authenticate against. Write a comment line that says Authenticated Origin Pulls has no effect for Tunnel.',
    words: ['Authenticated Origin Pulls'], shapes: ['Authenticated Origin Pulls']
  }),

  /* -- DNS and the zone -------------------------------------------- */
  exercise({
    id: 'cf-99-proxied-record',
    solution: "{\n  \"type\": \"A\",\n  \"name\": \"www.example.com\",\n  \"content\": \"203.0.113.10\",\n  \"proxied\": true\n}", title: 'Point a record at Cloudflare', chapter: C + 'DNS & the zone', language: L, xp: 30,
    brief: 'A proxied record returns the Cloudflare addresses and hides the origin. Write the DNS record that points `www.example.com` at the origin `203.0.113.10` and turns the proxy on.',
    words: ['www.example.com', '203.0.113.10', 'proxied', 'true'], shapes: ['"name"\\s*:\\s*"www\\.example\\.com"', '"content"\\s*:\\s*"203\\.0\\.113\\.10"', '"proxied"\\s*:\\s*true']
  }),
  exercise({
    id: 'cf-100-dns-only-record',
    solution: "{\n  \"type\": \"A\",\n  \"name\": \"mail.example.com\",\n  \"content\": \"203.0.113.20\",\n  \"proxied\": false\n}", title: 'Leave a record unproxied', chapter: C + 'DNS & the zone', language: L, xp: 30,
    brief: 'A DNS-only record returns the real address of the origin. Write the DNS record that points `mail.example.com` at `203.0.113.20` and turns the proxy off.',
    words: ['mail.example.com', '203.0.113.20', 'proxied', 'false'], shapes: ['"name"\\s*:\\s*"mail\\.example\\.com"', '"proxied"\\s*:\\s*false']
  }),
  exercise({
    id: 'cf-101-dns-list',
    solution: "GET /zones/$ZONE_ID/dns_records", title: 'List the records', chapter: C + 'DNS & the zone', language: L, xp: 30,
    brief: 'The DNS records of a zone are read with a GET on the zone. Write the request that lists them.',
    words: ['zones', 'dns_records', 'GET'], shapes: ['GET', '/zones/\\$\\{?ZONE_ID\\}?/dns_records']
  }),
  exercise({
    id: 'cf-102-dns-create',
    solution: "POST /zones/$ZONE_ID/dns_records\n\n{\n  \"type\": \"A\",\n  \"name\": \"api\",\n  \"content\": \"203.0.113.30\",\n  \"proxied\": true\n}", title: 'Add a record', chapter: C + 'DNS & the zone', language: L, xp: 30,
    brief: 'A record is added with a POST that carries the type, the name, the content and the proxy flag. Write the request that adds an `A` record for `api` pointing at `203.0.113.30`, proxied.',
    words: ['dns_records', 'POST', 'A', 'api', '203.0.113.30'], shapes: ['POST', '/zones/\\$\\{?ZONE_ID\\}?/dns_records', '"type"\\s*:\\s*"A"', '"proxied"\\s*:\\s*true']
  }),
  exercise({
    id: 'cf-103-zone-id',
    solution: "GET /zones?account.id=$ACCOUNT_ID", title: 'Use the zone id, not the account id', chapter: C + 'DNS & the zone', language: L, xp: 30,
    brief: 'The zone id and the account id are not the same, and using the wrong one gives an authentication error. Write the request that lists the zones of the account so the zone id can be found.',
    words: ['zones', 'GET'], shapes: ['GET', '/zones']
  }),
  exercise({
    id: 'cf-104-custom-domain-worker',
    solution: "{\n  \"pattern\": \"api.example.com/api/*\",\n  \"script\": \"my-api\"\n}", title: 'Give the Worker a domain', chapter: C + 'DNS & the zone', language: L, xp: 30,
    brief: 'A Worker route sends a hostname and a path pattern to the Worker. Write the route that sends `api.example.com/api/*` to the Worker named `my-api`.',
    words: ['pattern', 'api.example.com/api/*', 'my-api'], shapes: ['"pattern"\\s*:\\s*"api\\.example\\.com/api/\\*"', '"script"\\s*:\\s*"my-api"']
  }),
  exercise({
    id: 'cf-105-page-rules-deprecated', title: 'Migrate legacy rules', chapter: C + 'CDN & caching', language: L, xp: 30,
    brief: 'Page Rules still work but they are deprecated in favour of the modern rules. Write a comment line that says page rules are deprecated.',
    words: ['page rules', 'deprecated'], shapes: ['page rules are deprecated']
  }),

  /* -- Shipping it -------------------------------------------------- */
  exercise({
    id: 'cf-106-ci-deploy',
    solution: "- name: Deploy Worker\n  run: npx wrangler deploy\n  env:\n    CLOUDFLARE_ACCOUNT_ID: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}\n    CLOUDFLARE_API_TOKEN: ${{ secrets.CLOUDFLARE_API_TOKEN }}", title: 'Deploy from the pipeline', chapter: C + 'Shipping it', language: L, xp: 35,
    brief: 'The deploy needs the account id and the API token in the environment. Write the pipeline step that runs `wrangler deploy` with the account id and the token set as the environment variables.',
    words: ['wrangler', 'deploy', 'CLOUDFLARE_ACCOUNT_ID', 'CLOUDFLARE_API_TOKEN'], shapes: ['CLOUDFLARE_ACCOUNT_ID', 'CLOUDFLARE_API_TOKEN', 'wrangler\\s+deploy']
  }),
  exercise({
    id: 'cf-107-gitignore',
    solution: ".env", title: 'Keep the token out of the repository', chapter: C + 'Shipping it', language: L, xp: 25,
    brief: 'The token is an environment variable and it must never be committed. Write the `.gitignore` entry that keeps a `.env` file out of the repository.',
    words: ['.env'], shapes: ['^\\.env']
  }),
  exercise({
    id: 'cf-108-secrets-in-ci',
    solution: "- name: Deploy Worker\n  run: npx wrangler deploy\n  env:\n    CLOUDFLARE_API_TOKEN: ${{ secrets.CLOUDFLARE_API_TOKEN }}", title: 'Hold the token in the pipeline secret store', chapter: C + 'Shipping it', language: L, xp: 30,
    brief: 'The pipeline reads the token from its own secret store. Write the pipeline step that sets `CLOUDFLARE_API_TOKEN` from the secret named `CLOUDFLARE_API_TOKEN`.',
    words: ['secrets', 'CLOUDFLARE_API_TOKEN'], shapes: ['secrets\\.CLOUDFLARE_API_TOKEN']
  }),
  exercise({
    id: 'cf-109-rollback', title: 'Roll the deploy back', chapter: C + 'Shipping it', language: L, xp: 35,
    brief: 'A version can be deployed with a share of the traffic, which makes a rollback a traffic change rather than a rebuild. Write the command that deploys a version with the id `abc123` at ten percent of the traffic.',
    words: ['versions', 'deploy', 'version-id', 'percentage'], shapes: ['versions\\s+deploy', '--version-id\\s+abc123', '--percentage\\s+10']
  }),
  exercise({
    id: 'cf-110-preview-deploy',
    solution: "npx wrangler deploy --env preview", title: 'Open a preview deploy', chapter: C + 'Shipping it', language: L, xp: 35,
    brief: 'A preview deploy goes to a separate address so it can be checked before the production one. Write the command that deploys to the `preview` environment.',
    words: ['wrangler', 'deploy', '--env', 'preview'], shapes: ['--env\\s+preview']
  }),
  exercise({
    id: 'cf-111-logpush', title: 'Ship the logs off the edge', chapter: C + 'Shipping it', language: L, xp: 35,
    brief: 'Logpush sends the request logs to a bucket so they can be kept and searched. Write the request that enables it for the zone with the destination `r2://logs`.',
    words: ['logpush', 'r2://logs'], shapes: ['logpush', 'r2://logs']
  }),
  exercise({
    id: 'cf-112-healthcheck',
    solution: "export default {\n  async fetch(request, env, ctx) {\n    const {pathname} = new URL(request.url);\n    if (pathname === \"/health\") return new Response(\"ok\", {status: 200});\n    return new Response(\"Not found\", {status: 404});\n  }\n};", title: 'Add a health check route', chapter: C + 'Shipping it', language: L, xp: 30,
    brief: 'A health check tells the load balancer the service is alive. Write a handler that answers the path `/health` with the body "ok" and the status 200.',
    words: ['/health', 'ok'], shapes: ['pathname\\s*===\\s*[\'"]/health[\'"]', 'status\\s*:\\s*200']
  })
];

await writeTrack('cloudflare', exercises);
