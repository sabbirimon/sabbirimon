/**
 * The Cloudflare Lab chapters.
 *
 * The course follows the shape of the platform: the runtime first, then
 * the storage products, then the tool that drives them, then the network
 * and the security layer that sits in front of all of it.
 *
 * The numbers in here are the numbers the Cloudflare documentation
 * gives, because a limit that is not in the material is a limit a
 * learner meets for the first time in production.
 */

export const CLOUDFLARE_COURSE = {
  name: 'The Cloudflare Bench',
  level: 'Intermediate',
  hours: 'About 40 hours',
  free: true,
  topics: [
    'The Workers runtime: isolates, the fetch handler and why global state does not work',
    'The Wrangler config: compatibility dates, vars, secrets and named environments',
    'Wrangler from the command line: dev, deploy, tail, types and the secret commands',
    'Workers KV: the API, the eventual consistency and when not to use it',
    'D1: the SQLite-compatible database, prepared statements and migrations',
    'R2: object storage, the Workers binding, presigned URLs and public access',
    'Durable Objects: single-threaded state, SQLite storage and WebSocket hibernation',
    'The edge: cache rules, the cache status header, tiered cache and compression',
    'Edge security: custom rules, rate limiting, managed rulesets and bot management',
    'Zero Trust: Access, service tokens, tunnels and the Gateway policy types',
    'DNS and the zone: proxied and DNS-only records, routes and the zone id',
    'Shipping it: CI deploys, secret handling and rolling a version back'
  ],
  outcome: 'You can put an application on Cloudflare and know which product each piece of it belongs in, what each one costs at the free tier, and where the edges are.',
  needs: 'You need to know JavaScript and the basics of HTTP. You do not need a Cloudflare account to follow the course, but you will want a free one to try the commands.',
  tools: [
    {
      name: 'Wrangler',
      purpose: 'The command line tool for everything on the platform. It runs your Worker locally, deploys it, creates the databases and buckets, and streams the live logs.',
      download: 'https://developers.cloudflare.com/workers/wrangler/install-wrangler/',
      linkText: 'Install from the Cloudflare docs',
      tutorial: [
        'Install it in the project with "npm install --save-dev wrangler".',
        'Run "npx wrangler login" to connect the CLI to your account.',
        'Run "npx wrangler init my-api" to scaffold a new Worker.',
        'Run "npx wrangler dev" to serve it locally on port 8787.',
        'Run "npx wrangler tail" to watch the live logs of the deployed Worker.'
      ],
      code: 'npm install --save-dev wrangler\nnpx wrangler login\nnpx wrangler init my-api\nnpx wrangler dev      -- port 8787\nnpx wrangler tail     -- live logs'
    },
    {
      name: 'The dashboard',
      purpose: 'The dashboard is where the parts of Cloudflare that are not code live: the DNS records, the zone settings, the WAF rules, the Access applications and the cache settings.',
      download: 'https://dash.cloudflare.com/',
      linkText: 'Open the Cloudflare dashboard',
      tutorial: [
        'Open the account and pick the zone you want to work on.',
        'The left-hand column is the whole product map: DNS, Security, Speed, Zero Trust and more.',
        'Use "Caching" to see the cache settings and the tiered cache switch.',
        'Use "Security" then "WAF" to see the custom rules and the managed rulesets.',
        'Use "Zero Trust" to find the Access applications and the service tokens.'
      ],
      code: 'dash.cloudflare.com\n\nDNS        the records and the proxy switch\nSecurity   the WAF, the rules and the bots\nSpeed      compression, early hints, caching\nZero Trust Access, tunnels, Gateway'
    },
    {
      name: 'The API',
      purpose: 'Everything the dashboard does is an API call, and the API is what the pipeline and any automation uses. A token with the right permissions does the same job as a browser session.',
      download: 'https://developers.cloudflare.com/api/',
      linkText: 'The Cloudflare API reference',
      tutorial: [
        'Create a token under "My Profile" then "API Tokens", with the permission groups you need.',
        'Give the token an expiry date so it cannot outlive the work.',
        'Call the API with a bearer token in the Authorization header.',
        'Check the zones with "GET /zones" before you touch a zone, so you have the right zone id.',
        'Remember that the zone id and the account id are different values.'
      ],
      code: 'curl -H "Authorization: Bearer $TOKEN" \\\n  "https://api.cloudflare.com/client/v4/zones"\n\ncurl -X PATCH \\\n  -H "Authorization: Bearer $TOKEN" \\\n  -H "Content-Type: application/json" \\\n  -d \'{"value":"on"}\' \\\n  "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/argo/tiered_caching"'
    }
  ]
};

export const CLOUDFLARE_CHAPTERS = {
  'Cloudflare · Workers': {
    goal: 'Understand the runtime and write a Worker that answers a request.',
    material: [
      {
        title: 'Isolates, not containers',
        body: 'A Worker does not run in a container. It runs in an isolate, which is a lightweight context inside V8. The memory of one isolate is completely separate from every other one, and a single runtime instance can hold hundreds or thousands of them. An isolate starts about a hundred times faster than a Node process on a virtual machine, which is why a Worker has no cold start to speak of.',
        code: '// This is the whole Worker.\nexport default {\n  async fetch(request, env, ctx) {\n    return new Response("Hello");\n  }\n};\n\n// workerd is the runtime. It is V8 with a small set of\n// Web-standard APIs on top, and it runs at the edge.',
        video: {
          url: 'https://www.youtube.com/watch?v=WDhruDqb5nM',
          title: 'Cloudflare Workers Explained',
          author: 'Cloudflare Developers',
          caption: 'Cloudflare\'s own walk through the runtime: what an isolate is, why there is no cold start, and where the Worker sits between the visitor and the origin.'
        }
      },
      {
        title: 'The three arguments',
        body: 'The fetch handler takes the request, the environment and the execution context. The request is a standard Request object. The environment holds the bindings: your variables, your secrets, your databases, your buckets. The context is how you talk to the runtime itself, and `waitUntil` on it keeps the Worker alive after the response has gone out.',
        code: 'export default {\n  async fetch(request, env, ctx) {\n    // request: the incoming Request\n    // env:    the bindings, by name\n    // ctx:    the execution context\n    ctx.waitUntil(writeAuditLog(request));\n    return new Response("ok");\n  }\n};'
      },
      {
        title: 'There is no shared memory',
        body: 'Your Worker is served from hundreds of locations, and there is no guarantee that two requests land in the same place or the same isolate. A module-level counter is therefore not a counter: each isolate has its own copy, and most of them are thrown away shortly after. If you need a value to be the same for everyone, it has to live in a binding: KV, D1, R2 or a Durable Object.',
        code: '// This is not a counter.\nlet count = 0;\n\n// This is. The value lives in the binding, which is shared.\nexport default {\n  async fetch(request, env) {\n    const current = Number(await env.KV.get("count") || "0");\n    await env.KV.put("count", String(current + 1));\n    return new Response(String(current + 1));\n  }\n};'
      },
      {
        title: 'The limits on the free plan',
        body: 'The free plan gives you 100,000 requests a day, resetting at midnight UTC. Each request gets 10 milliseconds of CPU time and 128 MB of memory, and you may make 50 subrequests in one invocation. Exceeding the CPU or the memory limit is error 1102, and exceeding the daily request quota is error 1027. The script may be 64 MiB uncompressed, and you may declare 64 environment variables of 5 KB each.',
        code: 'Free plan, per day:\n  100,000 requests\n  10 ms CPU per request\n  128 MB memory per isolate\n  50 subrequests per invocation\n  64 MiB script\n\nErrors:\n  1102  out of CPU or memory\n  1027  out of daily requests',
        chart: {
          kind: 'meters',
          title: 'The Worker limits on the free plan',
          caption: 'The memory and the subrequests are small, but the request allowance is a hundred thousand a day and the CPU is ten milliseconds, which is far more than a request that reads a file and returns it.',
          data: [
            { label: 'Requests a day', value: 100000, max: 100000, color: '#65b2ff' },
            { label: 'CPU per request (ms)', value: 10, max: 100, color: '#95ffa4' },
            { label: 'Memory (MB)', value: 128, max: 128, color: '#ffb86c' },
            { label: 'Subrequests', value: 50, max: 50, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'Web-standard APIs on the edge',
        body: 'The runtime is not Node and it is not a browser. It has the web standards: fetch, Request, Response, Headers, URL, Streams, Web Crypto, TextEncoder and the timer APIs. It has the Cache API, HTMLRewriter and WebSockets. It also has Cloudflare-specific pieces: the bindings, the execution context, RPC between Workers, TCP sockets, and a subset of the Node APIs behind the `nodejs_compat` compatibility flag. What it does not have is the filesystem or a real socket server.',
        code: '// The APIs you can rely on:\nfetch, Request, Response, Headers, URL\ncrypto.subtle, TextEncoder, streams\ncaches, HTMLRewriter, WebSocket\nscheduler, performance, timers\nWebAssembly\n\n// The Node subset, behind a flag:\n// compatibility_flags: ["nodejs_compat"]'
      },
      {
        title: 'Streaming instead of buffering',
        body: 'A Response body can be a stream, and that is usually the right answer. `HTMLRewriter` rewrites a stream of HTML as it passes, which is how a Worker rewrites a third-party page without holding it in memory. A body that you read with `request.text()` or `request.formData()` can only be read once, so if you need it twice, clone the request first.',
        code: 'export default {\n  async fetch(request, env) {\n    const response = await fetch(request.url);\n    return new HTMLRewriter()\n      .on("a[href]", {\n        element(el) {\n          el.setAttribute("rel", "noopener");\n        }\n      })\n      .transform(response.body);\n  }\n};'
      },
      {
        title: 'The other entry points',
        body: 'A Worker can also be woken on a schedule, fed a queue of messages, or connected to a Durable Object or another Worker as a service binding. The scheduled handler takes a controller and a scheduledTime, and the free plan gives it the same 10 milliseconds of CPU as a request.',
        code: 'export default {\n  // Runs on a cron schedule from the config.\n  async scheduled(controller, env, ctx) {\n    ctx.waitUntil(doNightlyWork(env));\n  },\n\n  // Fed by a queue binding.\n  async queue(batch, env, ctx) {\n    for (const message of batch.messages) {\n      await handle(message.body);\n    }\n  }\n};'
      }
    ],
    exam: 'Write a Worker that reads a path from the request URL, reads a counter from a binding, and returns the counter incremented. Say why a module-level variable cannot be used for the counter.',
    outcome: 'You can write a Worker that answers a request correctly, and you know which state has to live in a binding rather than in memory.'
  },

  'Cloudflare · Configuration': {
    goal: 'Write the configuration that says what the Worker is and what it is allowed to touch.',
    material: [
      {
        title: 'The config file is the source of truth',
        body: 'Wrangler reads `wrangler.jsonc`, `wrangler.json` or `wrangler.toml`, and all three have been supported since Wrangler 3.91.0. Cloudflare recommends the JSON form for new projects and some newer features need it. The `$schema` key points at the schema in node_modules, which gives the editor autocomplete and catches a typo before you deploy.',
        code: '{\n  "$schema": "./node_modules/wrangler/config-schema.json",\n  "name": "imon-api",\n  "main": "src/index.js",\n  "compatibility_date": "2026-11-28"\n}'
      },
      {
        title: 'The compatibility date decides the runtime',
        body: 'The compatibility date is required, and it is the single most important line in the file. It pins the runtime behaviour, so a Worker that worked last month works the same way this month unless you move the date on purpose. Compatibility flags opt you into behaviour that is not yet on by default, and `nodejs_compat` is the one that brings in the Node API subset.',
        code: '{\n  "compatibility_date": "2026-11-28",\n  "compatibility_flags": ["nodejs_compat"]\n}\n\n// The date is a gate. Move it and the runtime changes\n// under you, which is why it belongs in the file and\n// in the commit that changes it.',
        chart: {
          kind: 'bar',
          title: 'What each part of the config is for',
          caption: 'Every key in the file answers one question: what the Worker is, when its behaviour is pinned, what it may read and where its files come from.',
          data: [
            { label: 'Name', value: 1, color: '#65b2ff' },
            { label: 'Compatibility date', value: 1, color: '#95ffa4' },
            { label: 'Bindings', value: 1, color: '#ffb86c' },
            { label: 'Vars', value: 1, color: '#b9a6ff' },
            { label: 'Assets', value: 1, color: '#63f2f1' }
          ]
        }
      },
      {
        title: 'Vars, secrets and the rule about names',
        body: 'Plaintext values go under `vars` and are visible to anyone who can read the config. Secrets are set with `wrangler secret put` and are hidden afterwards. Both are read the same way at run time, through `env.NAME`. Two rules catch people out: a var and a secret cannot share a name in one version, and the `secrets` array declares what must be present, so a deploy is rejected if one is missing rather than failing at the first request.',
        code: '{\n  "vars": { "ENVIRONMENT": "production" },\n  "secrets": ["API_TOKEN"]\n}\n\n// At run time they are the same thing:\nconst token = env.API_TOKEN;\n\n// To change a secret, set it again under a new name\n// and swap the code over, because the old name is taken.'
      },
      {
        title: 'Local values live in .dev.vars',
        body: 'Locally, Wrangler reads its values from `.dev.vars` next to the config file, or from `.env`. Use one or the other, not both. The file holds real secrets, so it must be ignored by git. `.dev.vars.<environment-name>` gives a different set of values per named environment.',
        code: '# .dev.vars  (never commit this)\nAPI_TOKEN="local-test-value"\n\n# .gitignore\n.dev.vars\n.dev.vars.*\n!.dev.vars.example'
      },
      {
        title: 'Named environments are not inherited',
        body: 'A named environment is a block under `env` in the config, and it has its own name and its own bindings. The important rule is that the bindings are not inherited from the top level: `kv_namespaces`, `r2_buckets`, `d1_databases`, `durable_objects`, `queues`, `vars` and `secrets` all have to be declared again inside each environment. That is deliberate, because it stops a staging environment from quietly using the production database.',
        code: '{\n  "name": "imon-api",\n  "d1_databases": [\n    { "binding": "DB", "database_name": "shop", "database_id": "..." }\n  ],\n  "env": {\n    "staging": {\n      "name": "imon-api-staging",\n      "vars": { "ENVIRONMENT": "staging" },\n      "d1_databases": [\n        { "binding": "DB", "database_name": "shop-staging", "database_id": "..." }\n      ]\n    }\n  }\n}'
      },
      {
        title: 'Serving assets from the Worker',
        body: 'The `assets` binding points at a folder of static files and the Worker can serve them itself. The default is that a request matching an asset is served without running the Worker at all, which is the fast path you want for a site. `run_worker_first` flips that for the paths you need to see, and `not_found_handling` decides what happens to a path that matches nothing: the same file for every path for a single page app, or a 404 page.',
        code: '{\n  "assets": {\n    "directory": "./dist",\n    "binding": "ASSETS",\n    "not_found_handling": "single-page-application",\n    "run_worker_first": ["/api/*", "!/api/docs/*"]\n  }\n}'
      },
      {
        title: 'Naming',
        body: 'The Worker name may hold letters, numbers and dashes and may not start or end with a dash. For a hostname on workers.dev it must be 63 characters or fewer. The name becomes part of the address, so `imon-api` gives you `imon-api.<account>.workers.dev`, and the name is also what the route points at.',
        code: '"name": "imon-api"\n\n// -> imon-api.<account-subdomain>.workers.dev'
      }
    ],
    exam: 'Write a config for a Worker called `imon-api` with a compatibility date of 2026-11-28, a plaintext var called ENVIRONMENT and a required secret called API_TOKEN. Say why the bindings are repeated inside a named environment.',
    outcome: 'You can write the config for a Worker, and you know which parts of it are safe to read aloud and which are not.'
  },

  'Cloudflare · Wrangler': {
    goal: 'Drive the platform from the command line.',
    material: [
      {
        title: 'The commands you will actually use',
        body: 'Wrangler is one command with subcommands under it. The four that matter day to day are `init` to scaffold, `dev` to run locally, `deploy` to publish and `tail` to watch the live logs. Everything else is a variation on those.',
        code: 'npx wrangler init my-api      # scaffold\nnpx wrangler dev              # local, port 8787\nnpx wrangler deploy           # publish\nnpx wrangler tail             # live logs\nnpx wrangler types            # write the binding types',
        chart: {
          kind: 'bar',
          title: 'The Wrangler commands',
          caption: 'Most days need three of them: dev to see the change, deploy to publish it, and tail to watch the traffic.',
          data: [
            { label: 'dev', value: 5, color: '#65b2ff' },
            { label: 'deploy', value: 5, color: '#95ffa4' },
            { label: 'tail', value: 4, color: '#ffb86c' },
            { label: 'types', value: 3, color: '#b9a6ff' },
            { label: 'secret put', value: 3, color: '#e879f9' }
          ]
        }
      },
      {
        title: 'Running it locally',
        body: '`wrangler dev` runs the Worker on port 8787 and watches the files, so a save reloads it. The default is local mode, which uses local copies of the storage bindings, so nothing you do touches the real bucket or database. The `--remote` flag runs it against a preview environment on Cloudflare instead, which is how you test the real storage behaviour.',
        code: 'npx wrangler dev                 # local storage\nnpx wrangler dev --remote        # real storage, preview env\nnpx wrangler dev --port 4000     # a different port\nnpx wrangler dev --var KEY:value  # a one-off variable'
      },
      {
        title: 'Checking before you publish',
        body: 'The `--dry-run` flag compiles and bundles the Worker and prints what it would upload, without uploading any of it. That belongs in the pipeline, before the real deploy, because it catches a build error in seconds rather than in a build system. The `--keep-vars` flag on a deploy tells Wrangler to leave the variables on the remote Worker alone rather than replacing them.',
        code: 'npx wrangler deploy --dry-run      # check only\nnpx wrangler deploy --keep-vars      # keep remote vars\nnpx wrangler deploy --strict         # fail on warnings\nnpx wrangler deploy --env staging    # a named environment'
      },
      {
        title: 'Secrets and the versions behind them',
        body: 'Setting a secret creates a new version of the Worker and deploys it straight away, so the secret is live the moment the command finishes. The `versions` variant creates the version without deploying it, which is what you want when several secrets go in together. The secret itself is shown once and never again, so it belongs in a password manager from the moment you set it.',
        code: 'npx wrangler secret put API_TOKEN        # set and deploy now\nnpx wrangler versions secret put API_TOKEN   # set, do not deploy\nnpx wrangler secret list                    # what is there, not what it is'
      },
      {
        title: 'The live logs',
        body: '`wrangler tail` streams the requests as they happen, which is the fastest way to find out why a request failed. It can filter by status, by method, by a text search and by the client address. The `json` format is what you want when the output is going into something else rather than onto your screen.',
        code: 'npx wrangler tail\nnpx wrangler tail --status error\nnpx wrangler tail --search "customer" --format json\nnpx wrangler tail --ip self          # only my own requests'
      },
      {
        title: 'The types',
        body: '`wrangler types` writes a TypeScript declaration file for your bindings, so the editor knows the type of `env.DB` instead of treating it as `any`. The `--check` flag verifies that the file is current without writing it, which is what you want in the pipeline. The `--env-interface` flag names the interface the bindings are declared in.',
        code: 'npx wrangler types worker-configuration.d.ts\nnpx wrangler types --check              # fail if it is out of date\nnpx wrangler types --include-runtime   # include the runtime types'
      },
      {
        title: 'The storage commands',
        body: 'Each storage product has its own group of commands, and they all follow the same shape: create the thing, then point the config at it. The `--binding` flag writes the binding into the config file for you, so the config and the resource never drift apart.',
        code: 'npx wrangler kv namespace create SESSIONS --binding SESSIONS\nnpx wrangler r2 bucket create uploads --binding BUCKET\nnpx wrangler d1 create shop --binding DB\n\nnpx wrangler kv key put greeting hello --local\nnpx wrangler r2 object put uploads/notes/note.txt --file note.txt\nnpx wrangler d1 execute shop --command "SELECT 1" --remote'
      },
      {
        title: 'The old KV syntax is deprecated',
        body: 'Since Wrangler 3.60.0 the KV commands use a space between the group and the action: `wrangler kv key put`. The older colon form, `wrangler kv:key put`, still runs but is deprecated and prints a warning. Everything else in the tool uses the space form too, so there is one rule: the subcommand follows the group with a space.',
        code: 'npx wrangler kv key put greeting hello     # current\nnpx wrangler kv:key put greeting hello    # deprecated'
      }
    ],
    exam: 'Say the command that checks a Worker compiles without deploying it, the command that sets a secret, and the command that streams the live logs.',
    outcome: 'You can set up a Worker, run it, publish it and watch it, without opening the dashboard.'
  },

  'Cloudflare · Workers KV': {
    goal: 'Use the key-value store, and know when not to.',
    material: [
      {
        title: 'A namespace is a binding',
        body: 'The namespace is the container and the binding is the name you reach it by. Once the binding exists, `env.SESSIONS` is the namespace and the keys are strings. A key that is not there reads as `null`, and a value can be a string, an object, an ArrayBuffer or a stream.',
        code: 'const value = await env.SESSIONS.get("session-123");\nif (value === null) {\n  return new Response("no session", { status: 404 });\n}\n\nawait env.SESSIONS.put("session-123", JSON.stringify({ user: "sabbir" }));'
      },
      {
        title: 'Reads are cached at the edge',
        body: 'A read takes an optional `cacheTtl`, which is how long the value is held at the edge before the next read goes to the store. The smallest value allowed is 30 seconds and the default is 60. A read can also ask for the value as JSON, as an ArrayBuffer or as a stream, and `getWithMetadata` returns the value together with the metadata that was stored with it.',
        code: '// The edge holds it for ten minutes.\nconst value = await env.SESSIONS.get("session-123", {\n  cacheTtl: 600,\n  type: "json"\n});\n\n// The value and its metadata together.\nconst { value, metadata } = await env.SESSIONS.getWithMetadata("session-123");',
        video: {
          url: 'https://www.youtube.com/watch?v=FH5-m0aiO5g',
          title: 'The Cloudflare Stack',
          author: 'Cloudflare Developers',
          caption: 'The shape of the platform in one sitting: Workers at the edge, KV for the reads, R2 for the files and D1 for the rows.'
        }
      },
      {
        title: 'Writes take an expiry and a metadata',
        body: 'A write takes an absolute expiry in Unix seconds or a relative one in seconds. The relative form is called `expirationTtl` and the smallest value is 60 seconds. The metadata is a JSON-serialisable object of at most 1024 bytes. `cacheTtl` is not accepted on a write, because the cache time belongs to the read.',
        code: 'await env.SESSIONS.put("session-123", value, {\n  expirationTtl: 3600,          // one hour, 60 seconds minimum\n  metadata: { version: 2 }     // 1024 bytes maximum\n});\n\n// The absolute form:\n// expiration: Math.floor(Date.now() / 1000) + 3600'
      },
      {
        title: 'The consistency is eventually consistent',
        body: 'This is the thing that catches people. A change may take up to 60 seconds or more to become visible at another location on the network, and there is no fixed upper bound. A write is generally visible at once where it happened, but that is not guaranteed. Negative lookups are cached too, so a key that was missing can stay missing for a while after you create it. KV is not a place to put a value that has to be right immediately.',
        code: '// This is fine: a cache of a page render.\nawait env.SESSIONS.put("page:home", html);\n\n// This is a bug: a value that must be correct now.\nawait env.SESSIONS.put("balance", String(balance));'
      },
      {
        title: 'Listing and deleting',
        body: 'Listing takes a prefix, a limit and a cursor, and it returns a map of keys to values. Deleting is immediate on the store but the deletion is subject to the same eventual consistency as everything else, so a read elsewhere can still see the old value for a while.',
        code: 'const { keys, list_complete, cursor } = await env.SESSIONS.list({\n  prefix: "user:",\n  limit: 100\n});\n\nawait env.SESSIONS.delete("session-123");'
      },
      {
        title: 'The limits of KV',
        body: 'A namespace holds 1 GB and an account holds 1 GB in total. A key is at most 512 bytes and may not be empty, a dot or two dots. A value is at most 25 MiB and the metadata is at most 1024 bytes. The free plan gives 100,000 reads a day and 1,000 writes a day to different keys, and writing to the same key faster than once a second gets a 429.',
        code: 'Free plan, per day:\n  100,000 reads\n  1,000 writes to different keys\n  1 write per second to the same key\n\nLimits:\n  key        512 bytes\n  value      25 MiB\n  metadata  1,024 bytes\n  namespace  1 GB (and 1 GB per account)',
        chart: {
          kind: 'meters',
          title: 'The store limits on the free plan',
          caption: 'Each store has a different currency: KV counts reads and writes, D1 counts rows and bytes, and R2 counts gigabytes and operations.',
          data: [
            { label: 'KV reads a day', value: 100000, max: 100000, color: '#65b2ff' },
            { label: 'KV writes a day', value: 1000, max: 1000, color: '#95ffa4' },
            { label: 'D1 rows read a day', value: 5000000, max: 5000000, color: '#ffb86c' },
            { label: 'D1 rows written a day', value: 100000, max: 100000, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'Which store to reach for',
        body: 'KV is for values that are read a lot and change rarely: configuration, sessions, routing metadata, feature flags. D1 is for relational data you need to query. R2 is for files. A Durable Object is for state that has to be strongly consistent and belongs to one thing. The mistake to avoid is putting a counter in KV, because the write limit and the consistency model are both wrong for it.',
        code: '// The table, from the Cloudflare docs:\n//\n// KV   eventually consistent, key lookups only\n// D1  relational, SQL, read heavy\n// R2  strongly consistent per object, files\n// DO  private and strongly consistent, one id one instance',
        chart: {
          kind: 'bar',
          title: 'What each store is for',
          caption: 'KV is fast and eventually consistent, D1 is exact and relational, R2 holds large files and Durable Objects hold one live object at a time.',
          data: [
            { label: 'KV', value: 1, color: '#65b2ff' },
            { label: 'D1', value: 1, color: '#95ffa4' },
            { label: 'R2', value: 1, color: '#ffb86c' },
            { label: 'Durable Objects', value: 1, color: '#b9a6ff' }
          ]
        }
      }
    ],
    exam: 'Write the code that stores a session with a one-hour expiry and reads it back with a ten-minute edge cache. Say why a balance would be the wrong thing to keep in KV.',
    outcome: 'You can use KV for the values that suit it and you can say out loud why a value that must be current does not belong there.'
  },

  'Cloudflare · D1': {
    goal: 'Put relational data on the edge and query it.',
    material: [
      {
        title: 'A SQLite database with a binding',
        body: 'D1 is a SQLite database that lives with the Worker. You create it once, bind it by name, and from then on `env.DB` is the database. The queries are ordinary SQLite, and the binding API is a thin wrapper around a prepared statement rather than a string you interpolate into SQL.',
        code: 'const stmt = env.DB.prepare("SELECT * FROM customers WHERE id = ?");\nconst customer = await stmt.bind(7).first();',
        video: {
          url: 'https://www.youtube.com/watch?v=egBdW6vBIhM',
          title: 'Build a Comments API with Cloudflare D1',
          author: 'Cloudflare Developers',
          caption: 'A working API built on D1, from the binding in the config to the query and the response.'
        }
      },
      {
        title: 'The four ways to run a statement',
        body: '`all` returns every row as an array of objects. `first` returns the first row, or the first column of it if you name a column, or null when there is no row. `run` is for writes and returns the full result object with the success flag and the metadata. `raw` returns the rows as arrays rather than objects, and with the column names option it puts a header row in front.',
        code: 'const rows   = await stmt.all();\nconst one    = await stmt.first();\nconst name   = await stmt.first("name");\nconst result = await stmt.run();\nconst raw    = await stmt.raw({ columnNames: true });',
        chart: {
          kind: 'bar',
          title: 'The four ways to run a statement',
          caption: 'Two of them read and two of them write. The one that returns a single row is first, because it is the most common.',
          data: [
            { label: 'first()', value: 4, color: '#65b2ff' },
            { label: 'all()', value: 3, color: '#95ffa4' },
            { label: 'run()', value: 2, color: '#ffb86c' },
            { label: 'raw()', value: 1, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'What a write gives back',
        body: 'The result of a write has a `success` flag, a `meta` object and a `results` array. The metadata is where the interesting numbers are: how many rows changed, the last row id, how long it took, how many rows were read and written, and the size of the database afterwards. The `results` array is empty for a write.',
        code: '{\n  "success": true,\n  "meta": {\n    "served_by": "d1",\n    "duration": 1,\n    "changes": 1,\n    "last_row_id": 42,\n    "rows_read": 4,\n    "rows_written": 0,\n    "size_after": 8192\n  },\n  "results": []\n}'
      },
      {
        title: 'Batching',
        body: 'Several statements can run together in one batch, and that is much faster than running them one at a time, because the database is only reached once. A batch is also transactional on the remote database: if one statement fails the whole batch fails, so a batch is the right way to move a thousand rows.',
        code: 'await env.DB.batch([\n  env.DB.prepare("INSERT INTO customers (name) VALUES (?)").bind("Ada"),\n  env.DB.prepare("INSERT INTO customers (name) VALUES (?)").bind("Grace")\n]);'
      },
      {
        title: 'Migrations are versioned files',
        body: 'A schema change is a numbered SQL file in a migrations folder. You create one with a name, you apply it, and the applied state is recorded so it never runs twice. The `--local` flag applies it to the local copy, `--remote` to the real database and `--preview` to the preview environment. Never edit an applied migration; write another one.',
        code: 'npx wrangler d1 migrations create shop "add customers table"\n# -> migrations/0001_add_customers_table.sql\n\nnpx wrangler d1 migrations apply shop --local\nnpx wrangler d1 migrations apply shop --remote\nnpx wrangler d1 migrations list shop'
      },
      {
        title: 'Strict tables',
        body: 'A SQLite table can be declared STRICT, which refuses a value of the wrong type instead of quietly storing it. The Cloudflare documentation recommends STRICT tables, and it is worth using one: it turns a data bug into an error at the point it happens rather than a strange value three screens later.',
        code: 'CREATE TABLE customers (\n  id   INTEGER PRIMARY KEY,\n  name TEXT NOT NULL,\n  email TEXT\n) STRICT;'
      },
      {
        title: 'The limits',
        body: 'A database is 500 MB on the free plan and 10 GB on the paid one, and the cap cannot be raised. A query runs for at most 30 seconds, and that limit covers a whole batch as well. A table holds at most 100 columns, a statement is at most 100 KB, a row or a string or a blob is at most 2 MB, a query binds at most 100 values and returns at most 50 MB. On the free plan a Worker invocation may run 50 queries.',
        code: 'Limits:\n  database      500 MB free, 10 GB paid\n  query time    30 seconds (and a whole batch)\n  columns       100 per table\n  statement     100,000 bytes\n  row           2 MB\n  bound values  100 per query\n  result        50 MB\n  queries       50 per invocation on free'
      },
      {
        title: 'The free tier and the type rules',
        body: 'The free plan gives 5 million rows read a day and 100,000 rows written a day, with 5 GB of storage and 10 databases. The type conversion is one-way and permanent: null stays null, a number becomes a REAL or an INTEGER, a string becomes TEXT, a boolean becomes 0 or 1, an ArrayBuffer becomes a BLOB, and `undefined` is not supported at all and raises a type error. BigInt is not supported either, so a number past the safe integer range has to be stored as text.',
        code: 'null        -> NULL\nNumber      -> REAL, or INTEGER if it has no fraction\nString      -> TEXT\nBoolean     -> INTEGER (0 or 1)\nArrayBuffer -> BLOB\nundefined   -> D1_TYPE_ERROR\nBigInt      -> not supported',
        chart: {
          kind: 'meters',
          title: 'The D1 limits on the free plan',
          caption: 'The storage is generous, the row size is not, and a statement cannot hold more than a hundred bound parameters.',
          data: [
            { label: 'Storage (GB)', value: 5, max: 10, color: '#65b2ff' },
            { label: 'Row size (KB)', value: 2, max: 2, color: '#95ffa4' },
            { label: 'Statement size (KB)', value: 100, max: 100, color: '#ffb86c' },
            { label: 'Bound parameters', value: 100, max: 100, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'Time travel',
        body: 'The remote database keeps a week of history, so you can look at what the data was at a point in the past and restore it. That is what makes a bad migration recoverable. The restore is a new operation rather than an undo, and it is not available in local development.',
        code: 'npx wrangler d1 time-travel info shop --remote\nnpx wrangler d1 time-travel restore shop --timestamp "2026-11-28 09:00:00" --remote'
      }
    ],
    exam: 'Write the code that inserts a customer and reports how many rows changed. Say the command that applies a migration to the remote database and the limit on a query.',
    outcome: 'You can model the data, write the migration, and query it from the Worker with the right method for the answer you want.'
  },

  'Cloudflare · R2': {
    goal: 'Store files and serve them without paying for the traffic out.',
    material: [
      {
        title: 'Object storage with no egress fee',
        body: 'R2 stores objects: blobs of bytes with a key, a size and some metadata. It speaks the S3 API, so the AWS SDKs work against it, and the headline number is that there is no egress charge. You pay for the storage and for the operations, and the traffic coming out is free. The free tier gives 10 GB-month of storage, a million Class A operations and ten million Class B operations.',
        code: '// The pricing, roughly:\n// Storage        $0.015 / GB-month\n// Class A ops   $4.50 / million   (writes, lists)\n// Class B ops   $0.36 / million    (reads)\n// Egress        free\n\n// Free tier, per month:\n// 10 GB-month, 1M Class A, 10M Class B',
        chart: {
          kind: 'meters',
          title: 'The R2 free tier',
          caption: 'Ten gigabytes a month of storage, a million write operations and ten million read operations. The part that matters most is not on this chart: sending the files out costs nothing at all.',
          data: [
            { label: 'Storage (GB a month)', value: 10, max: 10, color: '#65b2ff' },
            { label: 'Class A operations a month', value: 1000000, max: 1000000, color: '#95ffa4' },
            { label: 'Class B operations a month', value: 10000000, max: 10000000, color: '#ffb86c' }
          ]
        },
        video: {
          url: 'https://www.youtube.com/watch?v=TIp5sUZO4Uo',
          title: 'Getting started with R2',
          author: 'Cloudflare Developers',
          caption: 'Creating a bucket, binding it to a Worker and putting a file in it — the whole path from an empty account to a stored object.'
        }
      },
      {
        title: 'What egress costs elsewhere',
        body: 'The absence of an egress fee is only interesting next to what other providers charge. A gigabyte leaving S3 or a similar bucket is billed at a few cents, and that bill grows with the traffic. On R2 the same traffic is free, so the bill for a site that serves a lot of media is the storage and the operations, and nothing else. The number that matters when you compare two providers is the cost of the bytes that leave, because that is the part that is unbounded.',
        code: '// 100 GB of traffic out, roughly:\n// S3       about $9\n// GCS      about $12\n// R2       $0\n\n// The storage and the operation costs\n// are the same order on all three.',
        chart: {
          kind: 'bar',
          title: 'The cost of 100 GB of egress',
          caption: 'R2 charges nothing for the traffic leaving the bucket. The other two bill it by the gigabyte, and that is the bill that grows with the traffic.',
          data: [
            { label: 'R2', value: 0, color: '#95ffa4' },
            { label: 'S3', value: 9, color: '#ffb86c' },
            { label: 'GCS', value: 12, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The binding API',
        body: 'A bucket is a binding, and `env.BUCKET` is it. `put` stores, `get` reads and `delete` removes. A `get` on a key that is not there returns null rather than throwing. The object that comes back carries the body and the metadata, and the body is a stream, so a large file never has to be held in memory.',
        code: 'await env.BUCKET.put("greeting.txt", "hello");\n\nconst object = await env.BUCKET.get("greeting.txt");\nif (object === null) {\n  return new Response("missing", { status: 404 });\n}\n\nreturn new Response(object.body);'
      },
      {
        title: 'The stored HTTP metadata',
        body: 'An object can carry the HTTP metadata it was stored with: the content type, the language, the disposition and the caching headers. `writeHttpMetadata` copies that onto the response headers, and the ETag is set separately because it is not part of the HTTP metadata.',
        code: 'const object = await env.BUCKET.get("greeting.txt");\nconst headers = new Headers();\nobject.writeHttpMetadata(headers);\nheaders.set("etag", object.httpEtag);\n\nreturn new Response(object.body, { headers });'
      },
      {
        title: 'A conditional request',
        body: 'Both `put` and `get` take an `onlyIf` option, and the request headers are what it wants. That gives you conditional writes, so two Workers cannot overwrite each other, and conditional reads, so an unchanged file costs a 304 instead of the whole body.',
        code: '// Only write if the object is not already there.\nawait env.BUCKET.put("greeting.txt", body, {\n  onlyIf: request.headers\n});\n\n// A failed precondition comes back as an object with no\n// body, which maps to HTTP 412.\nif (object && !("body" in object)) {\n  return new Response("precondition failed", { status: 412 });\n}'
      },
      {
        title: 'The request body can only be read once',
        body: 'The request body is a single-use stream. If you call `request.formData()` and then reach for `request.body`, the second call throws, because the first consumed it. Clone the request when you need it twice, and mind the 128 MB memory cap, or move to a stream for anything large.',
        code: '// Wrong: the second read throws.\nconst form = await request.formData();\nconst raw  = await request.body;\n\n// Right: clone first.\nconst copy = request.clone();\nconst form = await request.formData();\nconst raw  = await copy.body;'
      },
      {
        title: 'Public access, and how to close it',
        body: 'There are two ways to make a bucket public and they are independent. The `r2.dev` development URL is a Cloudflare-managed address that is rate-limited and meant for development; it is enabled from the bucket settings and disabled by typing `disallow`. A custom domain is the production path, and it needs the zone to be in the same account as the bucket. The trap is that leaving `r2.dev` enabled keeps a second public route open even after the custom domain is protected, so it has to be switched off deliberately.',
        code: 'Bucket settings\n  -> Public Development URL -> Enable -> type allow -> Allow\n  -> to close it: type disallow -> Disallow\n\n# Do not point a CNAME at the r2.dev hostname.\n# Cloudflare calls that an unsupported access path.'
      },
      {
        title: 'Presigned URLs',
        body: 'A presigned URL authorises one operation on one object for a limited time, without exposing the API credentials. It carries AWS Signature Version 4 parameters, so a browser or a plain HTTP client can use it directly. The expiry runs from one second to seven days, and the URL is a bearer credential: anyone holding it can do the authorised operation until it expires.',
        code: '// Two headers, or the single-header form:\nCF-Access-Client-Id: <id>\nCF-Access-Client-Secret: <secret>\n\n// For R2 the signed URL is over the S3 endpoint,\n// not over a custom domain, and it needs bucket\n// CORS rules to work from a browser.'
      },
      {
        title: 'Choosing between the stores',
        body: 'R2 is for files: images, uploads, exports, logs, datasets. D1 is for rows you query. KV is for small values read often. The R2 binding cannot itself produce a presigned URL, so that is signed with `aws4fetch` or the AWS SDK against the S3 endpoint using credentials held as secrets.',
        code: '// R2  files, strongly consistent per object\n// D1  rows you query with SQL\n// KV  small values, read often, eventually consistent\n\n// The S3 endpoint for an account:\n// https://<ACCOUNT_ID>.r2.cloudflarestorage.com\n// region: "auto"',
        chart: {
          kind: 'bar',
          title: 'Choosing a store by the shape of the data',
          caption: 'A single value read often is KV, a set of rows that must be exact is D1, a file is R2, and one object with a live connection is a Durable Object.',
          data: [
            { label: 'One value, read often', value: 3, color: '#65b2ff' },
            { label: 'Related rows, exact', value: 3, color: '#95ffa4' },
            { label: 'Files and objects', value: 2, color: '#ffb86c' },
            { label: 'One live object', value: 1, color: '#b9a6ff' }
          ]
        }
      }
    ],
    exam: 'Write the code that stores a file and reads it back with the stored content type on the response. Say how a bucket is made public and how that access is closed again.',
    outcome: 'You can store and serve files, and you know which of the two public routes to close when you are finished.'
  },

  'Cloudflare · Durable Objects': {
    goal: 'Hold state that has to be correct, for one thing at a time.',
    material: [
      {
        title: 'One name, one instance',
        body: 'A Durable Object is a Worker with persistent storage attached, and it has a globally unique name. Every request for that name goes to the same instance, wherever it is running, and an instance handles its events one at a time. That is the whole idea: state that has to be strongly consistent and belongs to one thing, a room, a tenant, a user, a booking.',
        code: 'import { DurableObject } from "cloudflare:workers";\n\nexport class Counter extends DurableObject {\n  constructor(ctx, env) {\n    super(ctx, env);   // required when you extend the base class\n  }\n\n  async fetch(request) {\n    return new Response("ok");\n  }\n}\n\nexport default {\n  async fetch(request, env) {\n    const stub = env.COUNTER.getByName("room-1");\n    return new Response(await stub.increment());\n  }\n};',
        video: {
          url: 'https://www.youtube.com/watch?v=k4UXEfZf3sc',
          title: 'Durable Objects Finally Make Sense',
          author: 'Cloudflare Developers',
          caption: 'Why a Durable Object is not a database row and not a cache: it is one name, one instance, and everything that name owns.'
        }
      },
      {
        title: 'Calling it over RPC',
        body: 'A public method on the class is an RPC method and it can be called straight on the stub. The types are checked against the class, so the call reads like an ordinary method call. This is much easier than the old pattern of building a request and handling a response body.',
        code: 'const stub = env.COUNTER.getByName("room-1");\nconst value = await stub.increment();\nconst joined = await stub.add("sabbir");'
      },
      {
        title: 'The SQLite storage',
        body: 'The storage on a Durable Object can be SQLite-backed, and that is the recommended backend and the only one available on the free plan. You reach it through `this.ctx.storage.sql` and run plain SQL. The cursor you get back has `next`, `toArray`, `one` and `raw`, and you should consume it before you await anything, because a cursor does not hold a stable snapshot.',
        code: 'async count() {\n  const cursor = this.ctx.storage.sql.exec(\n    "SELECT count FROM visitors"\n  );\n  return cursor.one().count;\n}'
      },
      {
        title: 'Transactions',
        body: 'You cannot run `BEGIN TRANSACTION` or `SAVEPOINT` through the `exec` call. Instead there is a `transaction` function, synchronous or asynchronous, and on a SQLite-backed object the direct SQL calls are part of the transaction automatically. The synchronous KV API is also there on a SQLite object, backed by a hidden table that SQL cannot see.',
        code: '// Synchronous:\nthis.ctx.storage.transactionSync(() => {\n  this.ctx.storage.sql.exec("UPDATE counters SET n = n + 1");\n});\n\n// Asynchronous:\nawait this.ctx.storage.transaction(async () => {\n  await this.ctx.storage.put("key", "value");\n});'
      },
      {
        title: 'Why the single thread is a feature',
        body: 'Because one instance handles its events one at a time, a counter needs no lock and a booking needs no distributed mutex. That is the reason to reach for a Durable Object rather than KV: the consistency is exact and the ordering is guaranteed. The cost is that the work per name is serialised, so a hot key is a bottleneck by design.',
        code: '// No lock needed: the events arrive one at a time.\nasync increment() {\n  const row = this.ctx.storage.sql.exec(\n    "SELECT n FROM counters WHERE id = 1"\n  ).one();\n  const next = (row?.n ?? 0) + 1;\n  this.ctx.storage.sql.exec(\n    "UPDATE counters SET n = ? WHERE id = 1", next\n  );\n  return next;\n}'
      },
      {
        title: 'WebSockets and hibernation',
        body: 'A Durable Object is the natural home for a WebSocket, because it holds the state for one connection set. The pair is made with `WebSocketPair`, and the server side is handed to the context with `acceptWebSocket`. Hibernation is what makes it affordable: an idle object is evicted from memory, the connection stays open, and the billable duration stops accumulating while it sleeps.',
        code: 'async fetch(request) {\n  const pair = new WebSocketPair();\n  const [client, server] = Object.values(pair);\n  this.ctx.acceptWebSocket(server);      // not server.accept()\n\n  return new Response(null, { status: 101, webSocket: client });\n}\n\nasync webSocketMessage(ws, message) {\n  ws.send(`you said ${message}`);\n}'
      },
      {
        title: 'Attachments and the close codes',
        body: 'An attachment holds per-connection state across hibernation, up to 16,384 bytes, and it must survive structured cloning. The close codes 1004, 1005, 1006 and 1015 cannot be sent explicitly, because 1006 in particular is the abnormal disconnect and there is no close frame to acknowledge it.',
        code: '// Keep the state on the connection.\nserver.serializeAttachment({ userId: "u-1" });\n\n// And read it back:\nconst state = ws.deserializeAttachment();\n\n// Close codes 1004, 1005, 1006 and 1015 cannot be sent.'
      },
      {
        title: 'The configuration',
        body: 'The config names the binding, the class and the storage backend. The `exports` map is what tells the runtime that the class is a Durable Object and that its storage is SQLite. A class that is not declared here cannot be bound, and the deploy fails rather than leaving a broken object in place.',
        code: '{\n  "durable_objects": {\n    "bindings": [\n      { "name": "COUNTER", "class_name": "Counter" }\n    ]\n  },\n  "exports": {\n    "Counter": { "type": "durable-object", "storage": "sqlite" }\n  }\n}',
        chart: {
          kind: 'bar',
          title: 'Where the durable object fits against the other stores',
          caption: 'KV is eventually consistent and read often, D1 is for rows you query, and a Durable Object is for state that one name owns and that has to be exactly right.',
          data: [
            { label: 'KV: eventual, read often', value: 1, color: '#65b2ff' },
            { label: 'D1: rows you query', value: 1, color: '#ffb86c' },
            { label: 'R2: files', value: 1, color: '#b9a6ff' },
            { label: 'Durable Object: exact, one name', value: 1, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'What it costs and what it is for',
        body: 'The SQLite backend also gives point-in-time recovery, so the SQL and the KV contents can be restored to any point in the previous 30 days. The use cases are the ones where a name owns a piece of state: collaborative editing, chat, bookings, rate limiting, per-tenant settings and the WebSocket fan-out that goes with them.',
        code: '// Where a Durable Object earns its place:\n// chat rooms, collaborative documents\n// bookings and reservations\n// rate limiters\n// per-user and per-tenant state\n// WebSocket fan-out\n\n// SQLite objects support PITR back 30 days.'
      }
    ],
    exam: 'Write a Durable Object with a method that increments a counter held in its SQLite storage, and say why the counter does not need a lock.',
    outcome: 'You can put state that must be correct behind a name, and you know when that is the right tool rather than KV.'
  },

  'Cloudflare · CDN & caching': {
    goal: 'Control what the edge keeps and what it does on the way past.',
    material: [
      {
        title: 'The cache status header',
        body: 'Every response that passes through the edge carries `cf-cache-status`, and it is the first thing to look at when a page is slow. HIT means it came from the cache. MISS means it was cacheable but was not there. BYPASS means the origin made it uncacheable. DYNAMIC means it was never eligible. EXPIRED means it was cached but stale. STALE means the origin could not be reached and the old copy was served. UPDATING means the stale copy is being refreshed in the background.',
        code: 'cf-cache-status:\n  HIT         served from the cache\n  MISS        cacheable but absent\n  BYPASS      the origin made it uncacheable\n  DYNAMIC     never eligible, straight to the origin\n  EXPIRED     cached but stale, the origin answered\n  STALE       the origin was unreachable, stale served\n  UPDATING    stale served while it refreshes\n  REVALIDATED a conditional request confirmed it\n  NONE        made before the cache was consulted',
        chart: {
          kind: 'bar',
          title: 'The cache states a response can be in',
          caption: 'HIT means the edge answered, MISS means it went to the origin, DYNAMIC means it was never cached, and BYPASS means a rule sent it past the cache.',
          data: [
            { label: 'HIT', value: 1, color: '#95ffa4' },
            { label: 'MISS', value: 1, color: '#ffb86c' },
            { label: 'DYNAMIC', value: 1, color: '#65b2ff' },
            { label: 'BYPASS', value: 1, color: '#b9a6ff' },
            { label: 'STALE', value: 1, color: '#e879f9' },
            { label: 'EXPIRED', value: 1, color: '#fca5a5' }
          ]
        }
      },
      {
        title: 'Cache-Control and the two clocks',
        body: '`max-age` is the browser clock and `s-maxage` is the edge clock. They are separate, and most of the trouble with a cached site comes from confusing them. The edge TTL is what the shared cache honours and the browser TTL is what the browser of the visitor honours. `no-store` means the edge never caches it at all, and `private` means it is not stored in a shared cache.',
        code: '// One hour at the edge, one minute in the browser.\n"cache-control": "public, max-age=60, s-maxage=3600"\n\n// Never cached, anywhere.\n"cache-control": "private, no-store"',
        chart: {
          kind: 'bar',
          title: 'Two TTLs, two audiences',
          caption: 'The s-maxage is how long the edge keeps a copy and the max-age is how long the visitor keeps one. They are set separately on purpose.',
          data: [
            { label: 's-maxage (edge)', value: 1, color: '#65b2ff' },
            { label: 'max-age (browser)', value: 1, color: '#95ffa4' },
            { label: 'no-store', value: 1, color: '#ffb86c' },
            { label: 'stale-while-revalidate', value: 1, color: '#b9a6ff' },
            { label: 'stale-if-error', value: 1, color: '#e879f9' }
          ]
        }
      },
      {
        title: 'Serving stale while it refreshes',
        body: '`stale-while-revalidate` lets the edge answer with the old copy straight away and refresh it in the background, so the visitor never waits. The first request to trigger it sees `UPDATING` and the ones after it see `HIT`. The companion directive `stale-if-error` serves the stale copy when the origin answers with a 5xx, which is what keeps a site up while the origin is down.',
        code: '"cache-control": "public, max-age=60, stale-while-revalidate=86400"\n\n// And when the origin breaks:\n"cache-control": "public, max-age=60, stale-if-error=604800"\n\n// stale-if-error=0 turns it off.'
      },
      {
        title: 'The Cache API from inside a Worker',
        body: 'A Worker can read and write the edge cache directly with the standard Cache API. It is the same cache the CDN uses, so an object you put there is served to visitors. The free plan allows 50 cache calls per request and the cached object may be at most 512 MB.',
        code: 'const cache = await caches.open("my-cache");\n\nlet response = await cache.match(request);\nif (!response) {\n  response = await fetch(request);\n  await cache.put(request, response.clone());\n}\n\nreturn response;'
      },
      {
        title: 'Cache rules, and the end of the page rules',
        body: 'Page Rules are deprecated. They still work and nothing breaks, but Cloudflare now recommends the modern rules: a Cache Rule for anything about caching, a Redirect Rule for a forwarding rule, and a Configuration Rule for the settings that used to be page rule toggles. The migration is not automatic for five settings, so a zone with page rules needs them looked at by hand.',
        code: 'Page Rule                      Modern replacement\n  Cache Everything              Cache Rule: eligible for cache\n  Always Use HTTPS               Single Redirect\n  Browser Integrity, Polish     Configuration Rules\n  Forwarding rules              Redirect Rules\n\n# Not migrated automatically:\n# Disable Performance, Disable Railgun,\n# Disable Security, Response Buffering,\n# Web Application Firewall'
      },
      {
        title: 'The tiered cache',
        body: 'The tiered cache is a hierarchy of edge caches between the visitor and the origin. A lower tier that misses asks an upper tier before it goes to the origin, so a popular file is fetched from the origin far fewer times. Smart Tiered Cache picks the upper tier for you based on the measured latency to the origin, and a region hint tells it which provider and region the origin is in, which helps when anycast makes a latency probe unreliable. It is on every plan.',
        code: 'PATCH /zones/$ZONE_ID/argo/tiered_caching\n{"value": "on"}\n\n# Verify with the CacheTieredFill field in the\n# http_requests logs.'
      },
      {
        title: 'Cache Reserve',
        body: 'Cache Reserve is durable storage behind the tiered cache, built on R2, and it keeps eligible assets around far longer than the normal cache would. The default retention is 30 days and it resets on each request. It needs a paid plan, and Cloudflare recommends using it together with the tiered cache rather than on its own, because without the tier the storage operations cost more.',
        code: 'Cache Reserve\n  built on R2\n  30 day default retention, reset on each request\n  paid plan only\n\n# Use it with the tiered cache, not instead of it.'
      },
      {
        title: 'Compression',
        body: 'Cloudflare compresses on delivery, so the origin does not have to. The `Accept-Encoding` of the visitor decides between Gzip, Brotli and Zstandard, and the default differs by plan: Brotli on Pro and Business, Zstandard on Free, Gzip on Enterprise. There is a minimum size of 48 bytes for Gzip and 50 for the other two. A `no-transform` from the origin switches the whole thing off.',
        code: 'Accept-Encoding: br, gzip\n\n// The origin is asked for:\nAccept-Encoding: br, gzip\n\n// Minimum sizes:\n// 48 bytes for Gzip\n// 50 bytes for Brotli and Zstandard'
      },
      {
        title: 'Early Hints and the other performance settings',
        body: 'Early Hints sends a 103 response with the preload links while the origin is still making the main response, so the browser starts fetching the assets sooner. It is on every plan but off by default, it needs HTTP/2 or HTTP/3, and there is a caveat worth knowing: because the hints can go out before the authentication is checked, a visitor who should get a 403 can see a 103 first. Polish optimises the images from the origin and is a paid feature. Mirage, which used to do the mobile image optimisation, was deprecated on 15 September 2025 and is no longer available.',
        code: '// Early Hints: a 103 with the preloads.\nLink: </style.css>; rel=preload; as=style\n\n// Polish: paid. On Free it is not there.\n// Mirage: deprecated 15 September 2025.\n//   Use native lazy loading and srcset instead.'
      }
    ],
    exam: 'Say what `cf-cache-status` reports on a request that missed, and write the cache-control header for an asset that may be cached at the edge for an hour but in the browser for a minute.',
    outcome: 'You can read the cache status of a response and set the headers that control what the edge keeps.'
  },

  'Cloudflare · Edge security': {
    goal: 'Put the rules in front of the site.',
    material: [
      {
        title: 'The order the rules run in',
        body: 'For an HTTP request the order is: the custom rulesets first, then the rate limiting rules, then the managed rulesets. For a response the zone custom rules run before the custom errors and the response header transform rules. Bot management and DDoS protection are not in this list, because they are separate products rather than WAF rulesets, and knowing that stops you looking for the bot rule in the wrong place.',
        code: 'On the request:\n  1  http_request_firewall_custom\n  2  http_ratelimit\n  3  http_request_firewall_managed\n\nOn the response:\n  4  http_response_firewall_custom\n\n// DDoS and the bot products are separate.',
        chart: {
          kind: 'bar',
          title: 'The order the firewall runs in',
          caption: 'A custom rule runs first, then the rate limit, then the managed ruleset. The first one to stop the request ends it.',
          data: [
            { label: 'Custom rules', value: 1, color: '#65b2ff' },
            { label: 'Rate limiting', value: 2, color: '#95ffa4' },
            { label: 'Managed ruleset', value: 3, color: '#ffb86c' },
            { label: 'Response rules', value: 4, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'A custom rule',
        body: 'A custom rule matches on the things you can see in a request: the IP address, the URL path, the headers and the body. The advanced options add the WAF attack score and the malicious upload detection. The action is what happens when the rule matches: block, challenge, a redirect, a log, or a rewrite.',
        code: '{\n  "action": "block",\n  "filter": [\n    {\n      "expression": \'http.request.uri.path contains "/admin"\'\n    }\n  ]\n}'
      },
      {
        title: 'Rate limiting',
        body: 'A rate limiting rule counts the requests that match an expression over a period and acts when the count is passed. The mitigation timeout is how long the action applies for, and it is normally longer than the counting period so a client that keeps going stays limited. Advanced rate limiting, with the finer controls, is an Enterprise add-on.',
        code: '{\n  "ratelimit": {\n    "counting_expression": \'http.request.uri.path matches "^/api/.*"\',\n    "requests_per_period": 100,\n    "period": 60,\n    "mitigation_timeout": 600,\n    "counting_key": "http.request.ip"\n  }\n}'
      },
      {
        title: 'The managed rulesets',
        body: 'The managed rulesets are written by Cloudflare and updated regularly, including for attacks that have never been seen before. The free plan includes only the Free Managed Ruleset, and the higher plans get broader coverage. The behaviour of each rule can be adjusted, and the rules can be scoped to the paths that matter.',
        code: 'Free plan   -> Free Managed Ruleset only\nPro         -> a wider set of managed rulesets\nBusiness    -> a wider set again\nEnterprise  -> the full set\n\n// Adjust the behaviour per rule, or scope a\n// ruleset to a path.'
      },
      {
        title: 'Bot management comes in three levels',
        body: 'Bot Fight Mode is a single switch for the whole domain, with no rules and no scores. Super Bot Fight Mode adds the known bot patterns, the actions by bot category and the protection of static resources. Bot Management is the Enterprise version with a score for every request, custom rules on the score and analytics per endpoint. The mistake to avoid is looking for a bot rule in the WAF, because bots are not part of the WAF rulesets.',
        code: 'Bot Fight Mode        Free, one toggle\nSuper Bot Fight Mode  Pro and Business\nBot Management        Enterprise, per-request scores\n\n// A separate product from the WAF.',
        chart: {
          kind: 'bar',
          title: 'The three levels of bot protection',
          caption: 'Only the first is on the free plan, and the other two need a paid one.',
          data: [
            { label: 'Bot Fight Mode (Free)', value: 1, color: '#95ffa4' },
            { label: 'Super Bot Fight Mode (Pro)', value: 2, color: '#ffb86c' },
            { label: 'Bot Management (Enterprise)', value: 3, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'The headers a Worker can add',
        body: 'A Worker sees every request, so it can set the headers that tell the browser how to behave. The ones worth setting on a static site are `x-content-type-options` against MIME sniffing, `x-frame-options` against being framed, `referrer-policy` and `strict-transport-security`. The security headers set through the dashboard are the same idea applied to every response without a Worker.',
        code: 'const headers = new Headers();\nheaders.set("x-content-type-options", "nosniff");\nheaders.set("x-frame-options", "DENY");\nheaders.set("referrer-policy", "strict-origin-when-cross-origin");\n\nreturn new Response(body, { headers });'
      },
      {
        title: 'Cross-origin requests',
        body: 'A browser sends a preflight before a cross-origin call that is not a simple one. Answer it with the right headers and the real request follows. A Worker that serves an API usually needs to answer the `OPTIONS` method itself, and the allowed headers have to name the ones the browser is asking about.',
        code: 'if (request.method === "OPTIONS") {\n  return new Response(null, {\n    headers: {\n      "access-control-allow-origin": "*",\n      "access-control-allow-methods": "GET,POST,OPTIONS",\n      "access-control-allow-headers": "content-type"\n    }\n  });\n}'
      }
    ],
    exam: 'Say the order the WAF rulesets run in, and write a custom rule that blocks the requests to /admin.',
    outcome: 'You can write the rules that stand in front of a site and you know which product each family of rules belongs to.'
  },

  'Cloudflare · Zero Trust': {
    goal: 'Put an identity check and a private connection in front of the services.',
    material: [
      {
        title: 'What the suite is',
        body: 'Cloudflare One is the SASE platform: one control plane for the network and the security, with the authorisation decided by who the user is and what the device looks like rather than by where the packet came from. Access is the identity-aware proxy. The Secure Web Gateway filters DNS, network and HTTP traffic. The One Client is WARP, which routes device traffic privately. Browser Isolation runs the risky browsing in the cloud.',
        code: 'Access            identity-aware proxy, app access\nSecure Web Gateway  DNS, network and HTTP filtering\nOne Client (WARP) private routing for devices\nBrowser Isolation   risky browsing runs in the cloud\nTunnel             outbound-only connections to your origin\nCASB               SaaS and cloud data\nDevices            posture management\n\n# The model: assume the attacker is already inside.',
        video: {
          url: 'https://www.youtube.com/watch?v=RT5lXJvpjqQ',
          title: 'How Cloudflare secures remote workforces with Zero Trust',
          author: 'Cloudflare',
          caption: 'The suite in one demonstration: a request leaving the office, the Gateway checking it and the Access application deciding who gets in.'
        }
      },
      {
        title: 'The Gateway policy types',
        body: 'A DNS policy inspects every query and blocks a matching domain before it is even resolved, which is fast and broad. A network policy works at the packet layer on the address, the port, the protocol and the SNI, which is what you want for SSH or RDP. An HTTP policy decrypts the traffic and looks at the URLs, the headers and the files, and it needs the Cloudflare root certificate on the devices.',
        code: '1  DNS policy     the domain is blocked before resolution\n2  Network policy TCP, UDP and GRE at the packet layer\n3  HTTP policy    layer 7, decrypted, files scanned\n\n# The HTTP policies need the Cloudflare root\n# certificate installed on the devices.',
        chart: {
          kind: 'bar',
          title: 'The three kinds of Gateway policy',
          caption: 'A DNS rule decides by name, a network rule by address and port, and an HTTP rule by what the request looks like.',
          data: [
            { label: 'DNS', value: 1, color: '#65b2ff' },
            { label: 'Network', value: 2, color: '#95ffa4' },
            { label: 'HTTP', value: 3, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'The on-ramps',
        body: 'The One Client is the broadest on-ramp because it enforces all three policy types. The DNS resolver configuration is the easiest and covers unmanaged devices, but only the DNS policies. A PAC file covers the browser traffic only. An IPsec or GRE tunnel covers an office or a data centre and supports all three.',
        code: 'One Client          all three policy types\nDNS resolver config  easiest, DNS policies only\nPAC file            browser traffic only\nIPsec or GRE        offices, all three types'
      },
      {
        title: 'The Access application model',
        body: 'A self-hosted application with a public hostname is reached over the internet and the user authenticates with Access. A self-hosted application on a private network has no public DNS record at all, and the traffic has to come through Gateway. A SaaS application is connected to the single sign-on of the vendor. An Access policy is the authorisation layer that sits on top of any of them.',
        code: 'Self-hosted, public hostname   public DNS, Access login\nSelf-hosted, private network    no public DNS, via Gateway\nSaaS application                connected to the vendor SSO\nMCP server                      now a supported web app type',
        chart: {
          kind: 'bar',
          title: 'The kinds of Access application',
          caption: 'A public hostname, a private network and a third-party service each need a different kind of policy.',
          data: [
            { label: 'Self-hosted public hostname', value: 1, color: '#65b2ff' },
            { label: 'Self-hosted private network', value: 2, color: '#95ffa4' },
            { label: 'SaaS application', value: 3, color: '#ffb86c' },
            { label: 'MCP server', value: 4, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'Service tokens',
        body: 'A service token is a credential for a machine rather than a person, so a pipeline can reach a protected application without a browser. The secret is shown once and never again. The policy that allows it has to have the action set to Service Auth, otherwise Access asks for an identity provider login that a machine cannot do. Tag matching is exact and case sensitive.',
        code: 'curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/access/service_tokens" \\\n  --request POST \\\n  --header "Authorization: Bearer $TOKEN" \\\n  --json \'{"name":"CI/CD token","duration":"8760h"}\'\n\n# Then two headers on every call:\nCF-Access-Client-Id: <id>\nCF-Access-Client-Secret: <secret>'
      },
      {
        title: 'Tunnels',
        body: 'The `cloudflared` daemon makes outbound-only connections to Cloudflare, so the origin needs no public address and the firewall can block everything inbound. A tunnel is a persistent connection with a UUID, and it may have several connectors running at once, each joining the nearest data centre. The routing rules in the config file map a hostname to the service behind it.',
        code: '# config.yaml\ntunnel: <uuid>\ncredentials-file: /etc/cloudflared/<uuid>.json\ningress:\n  - hostname: app.example.com\n    service: http://localhost:3000\n  - service: http_status:404\n\n# Run it:\ncloudflared tunnel run my-tunnel'
      },
      {
        title: 'One thing the tunnel changes',
        body: 'Authenticated Origin Pulls has no effect on a hostname that goes through a tunnel. The origin pull works by Cloudflare presenting a certificate to the origin, and a tunnel has no inbound listener for that to happen against, so the traffic is authenticated with the connector credentials instead. It is an easy setting to leave on and then puzzle over.',
        code: 'Authenticated Origin Pulls: no effect for Tunnel.\n\n# There is no inbound origin listener to authenticate\n# against. The connector credentials do the job.'
      }
    ],
    exam: 'Say what a service token is for, the two headers it is sent in, and why a tunnel changes the answer about authenticated origin pulls.',
    outcome: 'You can put an Access application in front of a service and let a machine reach it with a token.'
  },

  'Cloudflare · DNS & the zone': {
    goal: 'Wire the names to the right place and know what the proxy changes.',
    material: [
      {
        title: 'Proxied and DNS-only',
        body: 'A proxied record returns the Cloudflare addresses and hides the origin address, so the traffic goes through the edge and every edge feature applies. A DNS-only record returns the real address of the origin and the traffic goes straight there, so the edge features do not apply but the origin address is visible. The switch is per record, and it is called the orange cloud in the dashboard.',
        code: 'Proxied    -> Cloudflare anycast addresses\n             -> the origin address is hidden\n             -> the edge features apply\n\nDNS-only   -> the real origin address\n             -> the edge features do not apply',
        chart: {
          kind: 'bar',
          title: 'The two kinds of DNS record',
          caption: 'A proxied record hides the origin and turns on the edge features. A DNS-only record exposes the origin and turns them off.',
          data: [
            { label: 'Proxied', value: 2, color: '#95ffa4' },
            { label: 'DNS only', value: 1, color: '#ffb86c' }
          ]
        },
        video: {
          url: 'https://www.youtube.com/watch?v=p6XyztwXbr4',
          title: 'What is DNS and how does it work?',
          author: 'Cloudflare',
          caption: 'The resolver walking the hierarchy one step at a time, which is what a proxied record hides from the visitor.'
        }
      },
      {
        title: 'The zone id is not the account id',
        body: 'The API takes two different identifiers and confusing them is the single most common cause of an authentication error that looks like a bad token. The account id names the account; the zone id names one domain inside it. The token may be perfectly valid and still fail with a 403 if the zone id is wrong, and `tokens/verify` succeeds in that case because it does not touch a zone. List the zones first and take the id from there.',
        code: 'GET https://api.cloudflare.com/client/v4/zones\n\n# Each entry carries the zone id:\n#   { "id": "<zone id>", "name": "example.com", ... }\n\n# The account id and the zone id are different values.'
      },
      {
        title: 'Reading and writing the records',
        body: 'The DNS records of a zone are read with a GET and added with a POST. The body of a POST carries the type, the name, the content, the TTL and the proxy flag. A TTL of 1 means automatic, which is what you want on a proxied record because the address changes.',
        code: 'GET  /zones/$ZONE_ID/dns_records\n\nPOST /zones/$ZONE_ID/dns_records\n{\n  "type": "A",\n  "name": "api",\n  "content": "203.0.113.30",\n  "ttl": 1,\n  "proxied": true\n}'
      },
      {
        title: 'Routes send a path to a Worker',
        body: 'A route matches a hostname and a path pattern and sends it to a Worker. The pattern uses a wildcard, and the order matters because the first matching route wins. A Worker can also have its own address on workers.dev, which is useful for testing before a route points at it.',
        code: '{\n  "pattern": "api.example.com/api/*",\n  "script": "my-api"\n}\n\n// Without a route the Worker is still reachable at:\n// my-api.<account-subdomain>.workers.dev'
      },
      {
        title: 'The proxied record and the certificate',
        body: 'When a record is proxied, Cloudflare serves the certificate for the hostname, so the TLS is handled at the edge. The origin can then be HTTP on the inside, which is simpler, but it means the connection from the edge to the origin is not encrypted unless you set it to Full or Strict. Strict is the one to pick: it verifies the origin certificate.',
        code: 'SSL/TLS mode\n  Off        the visitor to the edge is encrypted, nothing else\n  Flexible   encrypts to the edge only\n  Full       encrypts to the origin but does not verify it\n  Strict     encrypts to the origin and verifies it  <- use this'
      }
    ],
    exam: 'Say the difference between a proxied record and a DNS-only record, and say why the zone id and the account id are not interchangeable.',
    outcome: 'You can add and change the records yourself and you know what the proxy switch actually does.'
  },

  'Cloudflare · Shipping it': {
    goal: 'Put it into the pipeline and take it back out if it goes wrong.',
    material: [
      {
        title: 'The pipeline needs two things',
        body: 'A deploy needs the account id and an API token with the right permissions, and both belong in the pipeline secret store rather than in the repository. The token should have an expiry date and the narrowest permissions that still work: the Workers Scripts edit permission for the deploy, the D1 edit permission for the migrations, and the R2 edit permission for the buckets.',
        code: 'jobs:\n  deploy:\n    steps:\n      - run: npx wrangler deploy\n        env:\n          CLOUDFLARE_ACCOUNT_ID: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}\n          CLOUDFLARE_API_TOKEN: ${{ secrets.CLOUDFLARE_API_TOKEN }}'
      },
      {
        title: 'The order that avoids a broken deploy',
        body: 'Migrations first, then the Worker. If the deploy goes first and the migration fails, the new code is running against the old schema. Running the migration first is safe in the other direction, because the old code usually tolerates a column it does not read. The check that costs nothing is a dry run before the real deploy.',
        code: 'npx wrangler deploy --dry-run   # catch the build error\nnpx wrangler d1 migrations apply shop --remote\nnpx wrangler deploy               # then publish'
      },
      {
        title: 'Rolling back without a rebuild',
        body: 'Every deploy creates a version, and a version can be given a share of the traffic. That makes a rollback a traffic change rather than a rebuild, and it is much faster than rebuilding and shipping the old code again. The percentage is how much of the traffic the version takes, so ten percent is a canary and a hundred percent is the whole thing.',
        code: 'npx wrangler versions deploy --version-id abc123 --percentage 10\nnpx wrangler versions deploy --version-id abc123 --percentage 100',
        chart: {
          kind: 'line',
          title: 'A canary rollout on a version',
          caption: 'The new version takes ten per cent of the traffic while the old one keeps ninety. If nothing breaks, the share moves up; if it does, it goes back to zero without a rebuild.',
          data: [
            { label: 'Start', value: 0, group: 'New version', color: '#95ffa4' },
            { label: 'Canary', value: 10, group: 'New version', color: '#95ffa4' },
            { label: 'Half', value: 50, group: 'New version', color: '#95ffa4' },
            { label: 'All', value: 100, group: 'New version', color: '#95ffa4' },
            { label: 'Start', value: 100, group: 'Old version', color: '#ffb86c' },
            { label: 'Canary', value: 90, group: 'Old version', color: '#ffb86c' },
            { label: 'Half', value: 50, group: 'Old version', color: '#ffb86c' },
            { label: 'All', value: 0, group: 'Old version', color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'Preview environments',
        body: 'A named environment in the config deploys to its own Worker with its own address, which is how the staging environment is kept separate from production. The bindings are not inherited, so the environment block has to name its own database and its own bucket. The names of the environments are yours to choose; `production` and `preview` are common.',
        code: 'npx wrangler deploy --env preview\n\n// The Worker is then reachable at:\n// imon-api-preview.<account-subdomain>.workers.dev'
      },
      {
        title: 'The token never goes near the repository',
        body: 'The API token is a credential with a real scope, and the rules that keep a secret out of git are the same ones that keep it out of the logs. It goes in the pipeline secret store, it is not echoed, and it is given an expiry date so that a leaked token stops working on its own. The `.env` file is gitignored and the token is never written into a config file.',
        code: '# .gitignore\n.env\n.dev.vars\n\n# The token lives in the pipeline secret store,\n# with an expiry date, and it is never echoed.'
      },
      {
        title: 'Logpush',
        body: 'The request logs are the record of what the edge did. Logpush ships them to a bucket, where they can be kept for longer than the live log and queried later. The destination is written as `r2://` followed by the bucket name, and the dataset and the sampling rate are chosen to match how much you want to keep.',
        code: 'POST /zones/$ZONE_ID/logpush/encrypt\n{\n  "destination_conf": "r2://logs",\n  "dataset": "http_requests",\n  "sampling_rate": 1\n}'
      },
      {
        title: 'A health check',
        body: 'A route that answers with a status and nothing else is what a load balancer or an uptime check calls. Keep it cheap and keep it out of the cache, because a cached 200 is a health check that stopped checking anything.',
        code: 'if (new URL(request.url).pathname === "/health") {\n  return new Response("ok", {\n    status: 200,\n    headers: { "cache-control": "no-store" }\n  });\n}'
      }
    ],
    exam: 'Say the order the migration and the deploy run in and why, and say how a rollback is done without rebuilding.',
    outcome: 'You can put the deploy into the pipeline with the token held safely, and you can undo a bad deploy in minutes.'
  }
};
