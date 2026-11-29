/**
 * The Node.js Lab chapters.
 *
 * The Node.js path, with the chapters the exercises use: the runtime
 * and its server, the packages in node_modules, and the harvested Go,
 * ORM, framework, algorithm and full stack labs.
 *
 * Every chapter carries a goal, the study material with worked
 * examples, the exam instructions and the outcome, so the panel
 * above the rail teaches before the task is attempted.
 */

/** The course card the catalog shows for this track. */
export const NODE_COURSE = {
  name: 'The Node Bench: Server-Side JavaScript',
  level: 'Intermediate',
  hours: 'About 55 hours',
  free: true,
  topics: [
    'The runtime, the event loop and the modules',
    'npm, package.json and node_modules',
    'The file system and the path module',
    'Streams, buffers and the binary data',
    'The HTTP server and the request cycle',
    'Express, middleware and routing',
    'Errors, async patterns and the promise helpers',
    'Testing with the built-in runner',
    'Containers, deployment and the process manager',
    'Databases, ORMs and the full stack'
  ],
  outcome: 'Run JavaScript on a server: read the request, do the work, talk to the database and put it into a container.',
  needs: 'You need JavaScript already. Node is free, runs on any machine, and every example here works in one file.',
  tools: [
    {
      name: 'Node.js',
      purpose: 'The runtime itself. It is the browser\'s JavaScript engine without the browser, so everything you know about the language applies, with a few dozen new APIs for the server.',
      download: 'https://nodejs.org/en/download',
      linkText: 'Get it from nodejs.org',
      tutorial: [
        'Install the LTS build and check it with "node --version".',
        'Run a file with "node server.js", and try it with "node -e \\"console.log(1 + 1)\\"".',
        'Run the file with the inspector with "node --inspect server.js" and open the printed address.',
        'Start an interactive session with "node" and type JavaScript at the prompt.',
        'Check what is installed globally with "npm list -g --depth=0".'
      ],
      code: 'node --version\nnode server.js\nnode -e "console.log(1 + 1)"\nnode --inspect server.js\n\nnpm init -y      # a package.json\nnpm install express'
    },
    {
      name: 'npm',
      purpose: 'The package manager and the registry. It installs the libraries, writes the package.json and produces a lock file so every machine installs the same versions.',
      download: 'https://docs.npmjs.com/getting-started',
      linkText: 'Docs at docs.npmjs.com',
      tutorial: [
        'Run "npm init -y" to make a package.json.',
        'Install a library with "npm install express" and a development tool with "npm install -D vitest".',
        'Look at what is in node_modules with "npm ls --depth=0".',
        'Run "npm run dev" to run a script named dev in the package.json.',
        'Use "npm ci" on a build server, because it installs exactly what the lock file says.'
      ],
      code: 'npm init -y\nnpm install express\nnpm install -D vitest\nnpm run dev\nnpm ci          # exactly the lock file\nnpm outdated'
    },
    {
      name: 'Docker',
      purpose: 'The way to ship a Node application. The container image holds the runtime, the code and the dependencies, so the thing that runs on the server is exactly the thing you tested.',
      download: 'https://docs.docker.com/get-docker/',
      linkText: 'Install at docs.docker.com',
      tutorial: [
        'Install Docker Desktop, or the engine on a server.',
        'Write a Dockerfile and build it with "docker build -t myapp ."',
        'Run it with "docker run -p 3000:3000 myapp" and open the port.',
        'Check the logs with "docker logs -f <id>" and stop it with "docker stop <id>".',
        'Write a compose file with a service per container and run "docker compose up".'
      ],
      code: 'FROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nCMD ["node", "server.js"]\n\ndocker build -t myapp .\ndocker run -p 3000:3000 myapp'
    }
  ]
};

/** The chapter material, keyed by the chapter name the track shows. */
export const NODE_CHAPTERS = {
  'Node.js': {
    goal: 'Understand the runtime, write a server and handle a request from end to end.',
    material: [
      {
        title: 'What Node actually is',
        body: 'Node is the V8 JavaScript engine with a set of server-side APIs bolted on: the file system, the network, the crypto, the child processes. Your JavaScript runs the same way it does in the browser, with one big difference: there is no DOM, and there is a whole event loop underneath.',
        code: 'const fs = require("node:fs");\nconst os = require("node:os");\n\nconsole.log(process.version);          // v22.11.0\nconsole.log(process.platform);        // linux\nconsole.log(os.cpus().length);         // 8\nconsole.log(__dirname);               // the folder of this file\nconsole.log(__filename);'
      },
      {
        title: 'The event loop',
        body: 'JavaScript runs on one thread, so a long calculation blocks everything else. Node gets around this with the event loop and the asynchronous APIs: a request comes in, the handler starts a read, and when the read finishes the callback runs. While it waits, the loop is free to handle the next request.',
        code: 'const fs = require("node:fs");\n\n// the callback runs when the read is done, and the loop keeps working\nfs.readFile("data.json", "utf8", (err, text) => {\n  console.log(text.length);\n});\n\n// the blocking version does the same thing but stops the whole loop\nconst text = fs.readFileSync("data.json", "utf8");',
        chart: {
          kind: 'bar',
          title: 'The phases of the event loop',
          caption: 'Each phase has its own queue of callbacks and the loop moves through them in order, once per turn.',
          data: [
            { label: 'Timers', value: 1, color: '#65b2ff' },
            { label: 'Pending callbacks', value: 1, color: '#95ffa4' },
            { label: 'Poll', value: 1, color: '#ffb86c' },
            { label: 'Check', value: 1, color: '#b9a6ff' },
            { label: 'Close callbacks', value: 1, color: '#63f2f1' }
          ]
        },
        video: {
          url: 'https://www.youtube.com/watch?v=eiC58R16hb8',
          title: 'JavaScript visualized: event loop, web APIs and the task queues',
          author: 'Lydia Hallie',
          caption: 'The single clearest picture of why the order of the output is what it is, with every step drawn as it happens.'
        }
      },
      {
        title: 'The modules',
        body: 'Node uses the CommonJS module system by default: `require` loads a module and returns its exports, and `module.exports` is what it hands back. The modern system is ES modules, with `import` and `export`, which needs the file extension `.mjs` or the `type` field in the package.json. Both work, and you can mix them with care.',
        code: '// CommonJS\nconst express = require("express");\nmodule.exports = { start };\n\n// ES modules\nimport express from "express";\nexport function start() {}\n\n// package.json to turn on ES modules:\n{ "type": "module" }'
      },
      {
        title: 'The HTTP server',
        body: 'The `http` module makes a server in a few lines. The request handler is a function that gets the request and the response, and it has to end the response: by writing a body, by sending a file or by calling `end`. Nothing happens until you do.',
        code: 'const http = require("node:http");\n\nconst server = http.createServer((req, res) => {\n  if (req.url === "/health") {\n    res.writeHead(200, { "Content-Type": "application/json" });\n    res.end(JSON.stringify({ ok: true }));\n    return;\n  }\n\n  res.writeHead(404, { "Content-Type": "text/plain" });\n  res.end("Not found");\n});\n\nserver.listen(3000, () => console.log("on http://localhost:3000"));'
      },
      {
        title: 'The request and the response',
        body: 'The request carries the method, the URL, the headers and the body. The response carries the status code, the headers and the body. Reading the body is asynchronous and has to be finished before you can act on it, so it is written as a stream of chunks.',
        code: 'const http = require("node:http");\n\nhttp.createServer(async (req, res) => {\n  const chunks = [];\n  for await (const chunk of req) chunks.push(chunk);\n  const body = Buffer.concat(chunks).toString("utf8");\n\n  console.log(req.method, req.url, req.headers["content-type"]);\n\n  res.writeHead(201, { "Content-Type": "application/json" });\n  res.end(JSON.stringify({ received: body.length }));\n}).listen(3000);'
      },
      {
        title: 'The environment and the errors',
        body: 'The environment variables are in `process.env`, and they are how a deployment gives the program its configuration. An unhandled error crashes the process, so the handler is wrapped in a try and catch, and the server is told to keep running.',
        code: 'const PORT = process.env.PORT || 3000;\n\nprocess.on("uncaughtException", (err) => {\n  console.error("uncaught:", err);\n});\n\nprocess.on("unhandledRejection", (err) => {\n  console.error("unhandled rejection:", err);\n});\n\ntry {\n  await risky();\n} catch (err) {\n  console.error("failed:", err.message);\n  process.exitCode = 1;\n}'
      }
    ],
    exam: 'Write a server that answers one route with JSON and another with a 404, explain what the event loop is doing while a file is being read, and say where the configuration comes from.',
    outcome: 'You can write a Node server that handles requests, reads a body and stays up when something goes wrong.'
  },
  'Node.js · node_modules': {
    goal: 'Use npm, the module system and the packages you depend on.',
    material: [
      {
        title: 'The package.json',
        body: 'The package.json describes the project: its name, its version, the entry point and the scripts. The `dependencies` are what the code needs at runtime and the `devDependencies` are what is only needed while working on it. The `type` field decides whether the files are CommonJS or ES modules.',
        code: '{\n  "name": "imon-api",\n  "version": "1.0.0",\n  "type": "module",\n  "main": "src/server.js",\n  "scripts": {\n    "start": "node src/server.js",\n    "dev": "node --watch src/server.js",\n    "test": "node --test"\n  },\n  "dependencies": {\n    "express": "^5.0.1"\n  },\n  "devDependencies": {\n    "vitest": "^2.1.8"\n  }\n}'
      },
      {
        title: 'What is in node_modules',
        body: 'Installing a package puts it in node_modules, which is normally thousands of files and is never committed. The lock file records the exact version of everything that was installed, and it is committed, because it is what makes the build repeatable on another machine.',
        code: 'node_modules/       installed packages, never committed\npackage.json        what the project declares\npackage-lock.json   the exact versions, always committed\n\nnpm install         add and update the lock file\nnpm ci              install exactly what the lock file says\nnpm ls --depth=0    the direct dependencies'
      },
      {
        title: 'The semver range',
        body: 'A version is three numbers: major, minor and patch. The range says how much you are willing to accept. A caret allows the minor and patch to move but not the major, a tilde allows only the patch, and no symbol at all means exactly that one version. Locking to a single version is the safest choice for an application.',
        code: '"express": "^5.0.1"   >=5.0.1 <6.0.0\n"express": "~5.0.1"   >=5.0.1 <5.1.0\n"express": "5.0.1"    exactly that\n"express": ">=5.0.1"  anything from there up',
        chart: {
          kind: 'bar',
          title: 'The range operators',
          caption: 'The character before the version says how much may change: the patch, the minor or anything at all.',
          data: [
            { label: '^1.2.3 — patch and minor', value: 1, color: '#65b2ff' },
            { label: '~1.2.3 — patch only', value: 1, color: '#95ffa4' },
            { label: '1.2.3 — exactly', value: 1, color: '#f92672' },
            { label: '* — anything', value: 1, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'The packages you will actually use',
        body: 'Express is the HTTP framework, `dotenv` reads the environment file, `pg` talks to Postgres, `zod` validates the input and `nodemon` restarts the server as you change it. A package is a directory with an `index.js` and a `package.json`, and requiring it runs the main file.',
        code: 'import express from "express";\nimport "dotenv/config";\nimport { Pool } from "pg";\nimport { z } from "zod";\n\nconst app = express();\napp.use(express.json());\n\nconst schema = z.object({\n  name: z.string().min(1),\n  email: z.string().email(),\n});\n\nconst body = schema.parse(req.body);'
      },
      {
        title: 'The scripts and the binaries',
        body: 'A script in the package.json is run with `npm run name`, and a package that ships a command-line program puts it in `bin`, which npm links into `node_modules/.bin` so you can call it by name. The local one wins over a global one, which is why a project pins its own tools.',
        code: '"scripts": {\n  "start": "node src/server.js",\n  "dev": "nodemon src/server.js",\n  "test": "node --test",\n  "lint": "eslint ."\n}\n\nnpx nodemon src/server.js   # the local copy, run once\nnpm run dev                # the script'
      },
      {
        title: 'The global packages and the versions',
        body: 'A global package is installed on the machine rather than in the project, and it is the wrong place for anything a project depends on, because every project then shares one version. Tools such as the TypeScript compiler are often installed globally for convenience, but the project should have its own copy so the build is the same everywhere.',
        code: 'npm install -g typescript     on the machine\nnpm list -g --depth=0          what is installed globally\nnpm outdated                   what is behind in the project\nnpm audit                     what has a known problem\nnpm audit fix                 update what can be updated'
      },
      {
        title: 'What the 138 exercises are actually about',
        body: 'Almost every exercise in this chapter is one npm package. They are not random: they are the dependency tree of Express, and each one is a small package with one job. Learning the shape of these packages teaches you how the whole npm ecosystem is built.',
        code: 'express depends on:\n  accepts        content negotiation\n  body-parser    reads the request body\n  cookie         parses and sets cookies\n  debug          namespaced logging\n  etag           the cache validator header\n  finalhandler   the last error handler\n  type-is        "what kind of request is this?"\n  ...and about forty more'
      },
      {
        title: 'The shape of an npm package',
        body: 'A package is a directory with a package.json, a main file and a licence. The package.json says what it is called, which version it is and what it depends on. Nothing else about it is special — a package with one function in it is exactly as legitimate as a framework.',
        code: 'my-package/\n  package.json\n  index.js\n  LICENSE\n  README.md\n\n# package.json\n{\n  "name": "my-package",\n  "version": "1.0.0",\n  "main": "index.js",\n  "license": "MIT"\n}'
      },
      {
        title: 'The dependency tree',
        body: 'Installing one package installs everything it needs, recursively. That is why a project with three direct dependencies can have four hundred in node_modules, and why the tree is worth looking at before you add anything.',
        code: 'npm ls --depth=0        the direct ones\nnpm ls express           one package and what it needs\nnpm ls --all             everything, which is a lot\n\nnpm explain express     who pulled it in'
      },
      {
        title: 'The transitive dependency',
        body: 'A dependency of a dependency is transitive. It arrives without being asked for and it is the reason a small project ends up with a large tree — and the reason a vulnerability in a package you never chose still affects you.',
        code: 'npm ls --all | grep "deduped"\n\n# dedupe means two packages wanted the same version and npm shared it'
      },
      {
        title: 'The peer dependency',
        body: 'A peer dependency is a package the consumer is expected to provide. It is how a plugin says "put this next to me" without forcing a version on the consumer, and it is the usual reason npm warns about a conflicting peer.',
        code: '"peerDependencies": {\n  "react": "^18.0.0 || ^19.0.0"\n}\n\nnpm install      # the peer is not installed for you\nnpm ls react    # it has to be there'
      },
      {
        title: 'The optional dependency',
        body: 'An optional dependency is installed when it can be and skipped when the install fails. It is how a package supports several platforms without the install breaking on one of them.',
        code: '"optionalDependencies": {\n  "fsevents": "^2.3.3"\n}\n\n# macOS gets the fast watcher, Linux does not'
      },
      {
        title: 'Installing with a flag',
        body: 'The flags on install decide whether the package is a dependency, a development dependency, or only installed for one command. The rule of thumb is that a package the production server needs is a dependency, and everything else is a development dependency.',
        code: 'npm install express          a dependency\nnpm install -D vitest         a development dependency\nnpm install -g typescript    global\nnpm install --no-save x      install it now, do not record it\nnpm install --omit=dev       production only, for the image'
      },
      {
        title: 'npm ci versus npm install',
        body: '`npm install` may change the lock file; `npm ci` refuses to and installs exactly what the lock file says. A build should use `npm ci`, because it fails when the lock file and the package.json disagree rather than quietly resolving the difference.',
        code: 'npm ci\n#   installs exactly the lock file\n#   deletes node_modules first\n#   fails if package.json and the lock file disagree\n\n# the pipeline step\nnpm ci && npm test && npm run build'
      },
      {
        title: 'The lock file',
        body: 'The lock file records the exact version and the integrity hash of every package in the tree. It is committed, and it is the difference between a build that is repeatable and one that changes under you.',
        code: '{\n  "name": "imon-api",\n  "lockfileVersion": 3,\n  "packages": {\n    "node_modules/express": {\n      "version": "5.0.1",\n      "resolved": "https://registry.npmjs.org/express/-/express-5.0.1.tgz",\n      "integrity": "sha512-..."\n    }\n  }\n}'
      },
      {
        title: 'Reading a package before you install it',
        body: 'The registry page for a package shows the version, the weekly downloads, the licence and the dependencies. Checking those four things before adding a package takes a minute and saves a dependency you did not need.',
        code: 'npm view express version license dependencies\nnpm view express time.modified\nnpm view express maintainers\n\nnpm search --json "http server" | head'
      },
      {
        title: 'The registry',
        body: 'The registry is the database of packages, and npm is the client for it. A private registry works the same way and is what a company uses when a package must not leave the organisation.',
        code: 'npm config get registry\nnpm config set registry https://registry.example.com/\n\n# a scope points at a registry of its own\n"@imon": {\n  "notes-api": "^1.0.0"\n}'
      },
      {
        title: 'Publishing',
        body: 'Publishing makes a package available to everybody. The name has to be unique, the version has to be new, and the package should be marked private until it is ready — an accidental publish is public and hard to undo.',
        code: '"name": "@imon/notes-api",\n"private": false,\n"version": "1.0.0",\n"files": ["dist"],\n"publishConfig": { "access": "public" }\n\nnpm publish --dry-run\nnpm dist-tag add notes-api@1.0.0 latest'
      },
      {
        title: 'The version and the tag',
        body: 'The version is what the package.json says. The tag is the name people install by, and `latest` is the default one. A dist-tag is how a `next` release is published without touching what `npm install` gives everybody.',
        code: 'npm version patch     # 1.0.0 -> 1.0.1\nnpm version minor     # 1.0.0 -> 1.1.0\nnpm version major     # 1.0.0 -> 2.0.0\n\nnpm dist-tag ls\nnpm dist-tag add notes-api@2.0.0 next'
      },
      {
        title: 'workspaces',
        body: 'A workspace is a package inside a monorepo. One install at the root sets up all of them, and a package can depend on a sibling by name rather than by a published version.',
        code: '{\n  "name": "imon",\n  "private": true,\n  "workspaces": ["packages/*"]\n}\n\npackages/api/package.json:\n{ "name": "@imon/api", "dependencies": { "@imon/shared": "^1.0.0" } }'
      },
      {
        title: 'npm scripts and the lifecycle',
        body: 'npm runs a script before install, after install, before publish and after publish. The lifecycle scripts let a package compile itself when it is installed, which is how a package with TypeScript source works.',
        code: '"scripts": {\n  "preinstall": "node scripts/check.js",\n  "install": "node scripts/build.js",\n  "postinstall": "node scripts/after.js",\n  "prepare": "npm run build"\n}\n\n# postinstall also runs for a dependency that declares it'
      },
      {
        title: 'The bin field',
        body: 'A package that ships a command-line program declares it in `bin`, and npm links it into node_modules/.bin. That is why a locally installed tool can be run by name without a global install.',
        code: '"bin": {\n  "imon": "./bin/imon.js"\n}\n\n# then it is in node_modules/.bin and npm run puts it on the PATH\nnpx imon --help'
      },
      {
        title: 'A dependency you did not choose',
        body: 'The supply chain problem is that installing a package runs its install scripts, and that script has the same rights as your build. The mitigations are the audit, the lock file and the review of what the package does.',
        code: 'npm audit\nnpm audit fix\n\n# and check what a package would do\nnpm view <pkg> scripts\ncat node_modules/<pkg>/package.json | head -40'
      },
      {
        title: 'Buffer handling',
        body: 'Several of these packages deal with Buffers, and the modern API is the safe one. `Buffer.from` and `Buffer.alloc` take an explicit encoding; the old `new Buffer()` call is deprecated and has surprising behaviour.',
        code: '// old and deprecated\nnew Buffer("hello")\n\n// the current API\nBuffer.from("hello", "utf8")\nBuffer.alloc(1024)\nBuffer.from(arrayBuffer)\n\nbuf.toString("base64")'
      },
      {
        title: 'The packages that deal with HTTP',
        body: 'A cluster of these packages handles the details of the HTTP protocol: the content type, the content disposition, the range, the type check, the etag. Each one is small, and Express is a thin layer over them.',
        code: 'content-type    parse and set Content-Type\ncontent-disposition  the filename in an attachment\ntype-is         "is this JSON?"\nrange-parser    the bytes= range header\netag           the cache validator\nvary           the Vary header\nstatuses        404 -> "Not Found"'
      },
      {
        title: 'The packages that deal with the request',
        body: 'Another cluster reads the incoming request: the body, the cookies, the query string, the URL, the raw body before it is parsed. They are the layer between the socket and the route handler.',
        code: 'body-parser    the JSON and the form bodies\nraw-body       the body before parsing\ncookie         parse and serialise cookies\nqs             the query string, nested\nparseurl       the URL of the request\nforwarded      the X-Forwarded-For chain'
      },
      {
        title: 'The packages that deal with the response',
        body: 'A third cluster writes the outgoing response: sending a file, serving a static directory, sending an error, and the final handler that produces the response when nothing else did.',
        code: 'send           stream a file with the right headers\nserve-static   serve a directory\nhttp-errors    make an error with a status\nfinalhandler   the last resort, writes the response'
      },
      {
        title: 'The utility packages',
        body: 'The rest are small helpers with no HTTP in them at all: escaping, encoding, debug namespaces, promise helpers and the deprecation warning. They are the reason a dependency tree has four hundred packages.',
        code: 'escape-html    escape the five characters\nencodeurl      encode a URL component\ndebug          namespaced logging, off by default\ndepd           mark deprecated calls\neventemitter3 a faster EventEmitter\nms             parse "2 days" into milliseconds'
      },
      {
        title: 'The database packages',
        body: 'The database drivers follow the same shape as the HTTP packages: a pool, a query method and a way to escape the values. The SQL string helper is the one that stops the injection.',
        code: 'const pool = new Pool({ connectionString: process.env.DATABASE_URL });\n\nconst { rows } = await pool.query("SELECT * FROM topics WHERE id = $1", [id]);\n\n// never build the SQL by joining strings'
      },
      {
        title: 'The cache',
        body: 'The LRU cache keeps the most recently used items and drops the least recently used when it is full. It is a bounded map, and the bound is what makes it safe to put in front of a database.',
        code: 'import LRU from "lru-cache";\n\nconst cache = new LRU({ max: 500, ttl: 60_000 });\n\ncache.set("topic:1", topic);\ncache.get("topic:1");\ncache.get("topic:missing")   // undefined'
      },
      {
        title: 'The named placeholders',
        body: 'A named-placeholder helper writes SQL that reads like the object it comes from. The helper escapes the values itself, so it is safer than string concatenation as long as the identifiers are not user-supplied.',
        code: 'const sql = sql.format("SELECT * FROM ?? WHERE ?? = ?", ["topics", "id", id]);\n\n// the ? are values and are escaped\n// the ?? are identifiers and are quoted'
      },
      {
        title: 'The character encoding',
        body: 'The iconv package converts text between character encodings, which matters when a client sends Latin-1 or a file arrives in a different encoding. Node has UTF-8 built in, so the package is for the cases where that is not enough.',
        code: 'import iconv from "iconv-lite";\n\nconst buf = iconv.encode("caf\\u00e9", "latin1");\nconst text = iconv.decode(buf, "latin1");\n\n// Node itself\nBuffer.from("caf\\u00e9", "utf8")'
      },
      {
        title: 'The queue',
        body: 'A sequential queue runs the tasks one after another, in order. It is what you want when the tasks must not overlap — a batch of writes to a file, or a series of API calls that must not be parallel.',
        code: 'import { Seq } from "seq";\n\nconst queue = Seq();\nqueue.push(task1).push(task2);\n\n// each task starts when the one before it has finished'
      },
      {
        title: 'The CDN usage',
        body: 'Some of these packages ship a browser build as well as the Node one, so the same code can run on the server and in the browser. The package.json points at the two files with `browser` and `exports`, and the bundler picks the right one.',
        code: '"main": "index.js",\n"browser": "browser.js",\n"exports": {\n  ".": {\n    "browser": "./browser.js",\n    "default": "./index.js"\n  }\n}'
      },
      {
        title: 'Debugging the tree',
        body: 'When something breaks, the version in the tree is often not the version you expected. The three commands that answer that are `npm ls`, `npm explain` and `npm outdated`.',
        code: 'npm ls <package>\nnpm explain <package>\nnpm outdated\n\n# and when the tree is a mess\nrm -rf node_modules package-lock.json && npm install'
      },
      {
        title: 'The installation and the usage',
        body: 'Two exercises in this chapter are the same pair: how to install a package and how to use it. The pattern is the same for every one of them — install, import, call — and it is worth doing once properly rather than thirty times from memory.',
        code: 'npm install accepts\n\nimport accepts from "accepts";\n\nconst accept = accepts(req);\naccept.type("json");   // true or false\naccepts.negotiate(["json", "html"]);'
      },
      {
        title: 'The examples',
        body: 'Four exercises in this chapter are the examples in the package READMEs. Reading the examples of a small package is often the fastest way to understand it, because they are the smallest complete thing that works.',
        code: '# the four examples exercises are four READMEs:\n#   accepts, array-flatten, body-parser, bytes\n\n# read them the way you would read the code:\n#   what does it take in, what does it return, what does it throw'
      },
      {
        title: 'The methods',
        body: 'Two exercises are about the methods of a package rather than its usage. The distinction is worth making: the methods are the surface the package offers, and the usage is one way of calling them.',
        code: '# the methods exercises:\n#   which methods does the package expose?\n#   which are the ones you will actually call?\n#   which are there for compatibility?'
      },
      {
        title: 'The authentication plugins',
        body: 'The auth exercises are about how a middleware framework plugs authentication into a request. The shape is the same as any other middleware: it runs before the handler, it sets something on the request or refuses it.',
        code: 'function requireAuth(req, res, next) {\n\tconst header = req.headers.authorization;\n\tif (!header) return res.status(401).json({error: "no token"});\n\n\treq.user = verify(header);\n\tnext();\n}'
      },
      {
        title: 'The SQL string helper',
        body: 'The SQL helper escapes the values so they cannot be injected. It has two placeholder styles: a question mark for a value and a double question mark for an identifier, and the difference is what stops the injection.',
        code: 'import sqlString from "sqlstring";\n\nsqlString.escape("O\'Brien")   // \'O\\\'Brien\'\nsqlString.escapeId("my table")  // `my table`\n\n// build the SQL with the escaped values, never with the raw ones'
      },
      {
        title: 'The MySQL driver',
        body: 'The MySQL driver follows the same pattern as the Postgres one: a pool, a query method and placeholders. The difference is the placeholder character and the way the connection string is built.',
        code: 'import mysql from "mysql2/promise";\n\nconst pool = mysql.createPool({\n  host: process.env.DB_HOST,\n  user: process.env.DB_USER,\n  password: process.env.DB_PASSWORD,\n  database: "notes",\n  connectionLimit: 10,\n});\n\nconst [rows] = await pool.query("SELECT * FROM topics WHERE id = ?", [id]);'
      },
      {
        title: 'The proxy address',
        body: 'The proxy address package decides which address a request came from, and it is how an application behind a load balancer learns the client\'s address rather than the load balancer\'s.',
        code: 'import proxyAddr from "proxy-addr";\n\nconst forwarded = proxyAddr(req, trustFn);\nconst clientIp = proxyAddr(req, trustLoopback);\n\n// the trust function decides which hops to believe'
      },
      {
        title: 'The forwarded header',
        body: 'The forwarded header package parses the X-Forwarded-For chain and the other forwarding headers. The chain is only as trustworthy as the proxies in front of you, which is why the trust decision is separate.',
        code: 'import forwarded from "forwarded";\n\nconst addr = forwarded(req);\naddr.forEach((a) => console.log(a.host, a.proto, a.port));'
      },
      {
        title: 'The final handler',
        body: 'The final handler is the last thing that runs when nothing else handled the request. It turns an error into a response and it is the piece that makes an unhandled error a 500 rather than a hang.',
        code: 'import finalhandler from "finalhandler";\n\nconst handler = finalhandler(req, res, {\n  onerror: (err) => log.error(err),\n});\n\n// it writes the status and the body and ends the response'
      },
      {
        title: 'The error package',
        body: 'The http-errors package creates an error with a status attached, so the error carries the HTTP meaning and the final handler can read it.',
        code: 'import createError from "http-errors";\n\nthrow createError(404, "track not found");\nthrow createError(400, "bad slug", { properties: { field: "slug" } });\n\n// err.status is 404, err.expose is true'
      },
      {
        title: 'The status package',
        body: 'The statuses package is the mapping from a number to the phrase. It is trivial and it is in the tree because something always needs the phrase.',
        code: 'import statuses from "statuses";\n\nstatuses.message(404)   // "Not Found"\nstatuses.code("not found")   // 404\nstatuses[503]           // "Service Unavailable"'
      },
      {
        title: 'The vary package',
        body: 'The vary header says which request headers the response depends on, so a cache knows when to store a second copy. Getting it wrong is how a cache serves the wrong content to the wrong client.',
        code: 'import vary from "vary";\n\nvary(res, "Accept-Encoding");\nvary(res, "User-Agent");\n\n// the header becomes: Vary: Accept-Encoding, User-Agent'
      },
      {
        title: 'The path-to-regexp',
        body: 'The path-to-regexp package turns a path pattern into a matcher, and it is what the routers use underneath. The pattern syntax supports the parameters, the wildcards and the optional parts.',
        code: 'const { match } = require("path-to-regexp");\n\nmatch("/tracks/:id")({ path: "/tracks/42" });\n//   { path: "/tracks/42", params: { id: "42" } }'
      },
      {
        title: 'The media types',
        body: 'Three packages deal with the content type: the database of the types, the lookup, and the parsing of the header. They are layered, and the one on top is the one you call.',
        code: 'import mimeTypes from "mime-types";\n\nmimeTypes.lookup("application/json")   // "json"\nmimeTypes.contentType("file.json")     // "application/json; charset=utf-8"\nmimeTypes.extension("application/json")  // "json"'
      },
      {
        title: 'The negotiation',
        body: 'The negotiator package chooses between the types the client offered and the ones the server has. It handles the quality values, so a client that prefers JSON gets JSON.',
        code: 'import Negotiator from "negotiator";\n\nconst n = new Negotiator(req);\nconst type = n.mediaTypes(["json", "html"]);\n//   "json"    if the client prefers it\n//   false     if the client accepts none of them'
      },
      {
        title: 'The raw body and the body parser',
        body: 'The body parser is the middleware that reads the request body. The raw body package is the piece underneath it that reads the bytes off the socket with the limit and the encoding checks.',
        code: 'import express from "express";\n\napp.use(express.json({ limit: "1mb" }));\napp.use(express.urlencoded({ extended: false }));\n\n// the limit is what stops a body that never ends'
      },
      {
        title: 'The debug namespace',
        body: 'The debug package logs only when the namespace is switched on, and it is off by default. The namespace is the package name plus whatever you add, so you can switch on exactly the part you are looking at.',
        code: 'import createDebug from "debug";\n\nconst log = createDebug("notes:db");\n\nlog("querying topics");\n\n# DEBUG=notes:* node server.js\n# DEBUG=notes:db node server.js'
      },
      {
        title: 'The deprecation warning',
        body: 'The deprecation package marks a call as deprecated so the user of the package finds out at the call site rather than in the documentation.',
        code: 'import depd from "depd";\n\nconst deprecate = depd("notes");\ndeprecate("oldFunction()", "use newFunction() instead");'
      },
      {
        title: 'The array flatten',
        body: 'The array flatten package flattens a nested array. It is trivial and it is in the tree because it is used by the body parser, and reading it is a good two-minute lesson in how small these packages are.',
        code: 'import flatten from "array-flatten";\n\nflatten([1, [2, [3, [4]]]]);   // [1, 2, 3, 4]\nflatten([1, 2], [3, 4]);        // [1, 2, 3, 4]'
      },
      {
        title: 'The bytes utility',
        body: 'The bytes package works with buffers and strings without encoding them. The important distinction is between the byte count and the character count, which are different for anything that is not ASCII.',
        code: 'import bytes from "bytes";\n\nBuffer.byteLength("caf\\u00e9");   // 5\n"caf\\u00e9".length;            // 4\n\nbytes.compare(a, b)\nbytes.concat(list)'
      },
      {
        title: 'The function utilities',
        body: 'A cluster of packages exist to make JavaScript behave the way it was specified before the engine caught up: define a property, bind a function, get the intrinsic, check the prototype. They are polyfills that are now mostly built in.',
        code: 'import defineProperty from "define-properties";\nimport getIntrinsic from "get-intrinsic";\nimport hasSymbols from "has-symbols";\n\nhasSymbols()   // true on any modern engine\n\n# these are the polyfill era; the modern engine has them natively'
      },
      {
        title: 'The event helpers',
        body: 'Two packages exist for the same reason: to run a function once the first of several events happens. The callback gets called with whichever event fired first and the rest are removed.',
        code: 'import eeFirst from "ee-first";\n\nconst obj = { on: (e, cb) => emitter.on(e, cb) };\n\nawait eeFirst(obj, ["finish", "error"], callback);\n\n// the same pattern in Node:\nimport { once } from "events";\nawait once(emitter, "finish")'
      },
      {
        title: 'The destroy and unpipe',
        body: 'Two packages clean up after a stream that is not being read any more. Destroy closes the stream and the socket, and unpipe takes a source off a destination, and both are what stop a leak.',
        code: 'import destroy from "destroy";\nimport unpipe from "unpipe";\n\ndestroy(socket);\nunpipe(source, destination);\n\n// and on-finished knows when a response is done\nimport onFinished from "on-finished";\nonFinished(res, () => cleanup())'
      },
      {
        title: 'The range parser',
        body: 'The range parser reads the Range header of a request, which is how a video player asks for the second half of a file. A server that supports it can send a 206 instead of the whole thing.',
        code: 'import parseRange from "range-parser";\n\nconst range = parseRange(1000, "bytes=0-499");\n//   [{ start: 0, end: 499 }]\n\n// and the server answers:\nres.writeHead(206, { "Content-Range": "bytes 0-499/1000" });'
      },
      {
        title: 'The etag',
        body: 'The etag package generates a hash of the entity so the client can ask "do I still have this?". It is the validator behind the cache, and it saves sending the whole body again.',
        code: 'import etag from "etag";\n\nconst tag = etag(body);   // \'"1a2b3c"\'\n\n// and the server answers:\nif (req.headers["if-none-match"] === tag) {\n  res.writeHead(304).end();\n}'
      },
      {
        title: 'The freshness',
        body: 'The fresh package answers whether a cached response is still fresh, using the cache-control header and the last-modified date. It is the logic behind "does the browser need to ask again?".',
        code: 'import fresh from "fresh";\n\nfresh(req.headers, { "last-modified": lastMod, "etag": tag });\n//   true   the cache is still good\n//   false  it has to be asked again'
      },
      {
        title: 'The send and the static files',
        body: 'Two packages write a file to the response. The send package handles the single file with the right headers, and serve-static handles a directory with the caching and the range support.',
        code: 'import send from "send";\nimport serveStatic from "serve-static";\n\napp.use("/static", serveStatic("public", {\n  maxAge: "1d",\n  index: ["index.html"],\n}))'
      },
      {
        title: 'The template engines',
        body: 'The template engines are a separate group: they take a template and a context and produce the HTML. They are not part of Express itself, but they are the packages most applications add.',
        code: 'app.set("view engine", "ejs");\napp.set("views", "views");\n\napp.get("/", (req, res) => {\n  res.render("index", { title: "Notes" });\n});\n\n# and the data passed to the template is escaped by default,\n# which is what stops an injection'
      },
      {
        title: 'The test runners',
        body: 'The test runners are the packages a project depends on to check itself. Node has one built in now, and the popular third-party ones add watch mode, coverage and a nicer report.',
        code: 'node --test                    # built in\nnpx vitest                     # the popular third-party one\n\n# and the assertion library, if you want one:\nimport { describe, it, expect } from "vitest";'
      }
    ],
    exam: 'Say what node_modules holds, what the lock file is for, and what the caret in a version range allows.',
    outcome: 'You can add a dependency, run the project and build it the same way on another machine.'
  },
  Go: {
    goal: 'Write Go, from the goroutine and the struct to a service that runs.',
    material: [
      {
        title: 'The shape of a Go program',
        body: 'A Go file starts with a package declaration and then the imports. Everything starts with `func`, and there is no semicolon at the end of a line. The `main` function is the entry point and it must be in a package called `main`.',
        code: 'package main\n\nimport (\n	"fmt"\n	"os"\n)\n\nfunc main() {\n	if len(os.Args) < 2 {\n		fmt.Println("usage: greet <name>")\n		return\n	}\n	fmt.Println("Hello", os.Args[1])\n}'
      },
      {
        title: 'The types',
        body: 'Go has the basic types: `int`, `int64`, `float64`, `bool`, `string`, and the byte and rune aliases. There are no classes; a struct is the data and a method is a function with a receiver. The zero value of every type exists without being declared, which is what makes a struct safe to declare empty.',
        code: 'type Product struct {\n	Name  string\n	Price float64\n	InStock bool\n}\n\nfunc (p Product) Label() string {\n	return p.Name\n}\n\nvar p Product   // every field is the zero value\nfmt.Println(p.Name == "")   // true'
      },
      {
        title: 'The errors',
        body: 'Go has no exceptions. A function that can fail returns an error as its last value, and the caller checks it with `if err != nil`. The convention is to return the error unchanged rather than wrapping it with text, because the caller often wants to test it with `errors.Is`.',
        code: 'data, err := os.ReadFile("config.json")\nif err != nil {\n	return fmt.Errorf("read config: %w", err)\n}\n\nif errors.Is(err, fs.ErrNotExist) {\n	// the file is simply not there\n}'
      },
      {
        title: 'The goroutines and the channels',
        body: 'A goroutine is a lightweight thread, started with `go`. A channel is the pipe between them, and a channel operation blocks until the other side is ready, which is how Go avoids the shared-state problem. The `select` statement waits on several channels at once.',
        code: 'go func() {\n	results <- fetch("https://example.com")\n}()\n\nselect {\ncase r := <-results:\n	fmt.Println(r)\ncase <-time.After(2 * time.Second):\n	fmt.Println("timed out")\n}',
        chart: {
          kind: 'bar',
          title: 'The pieces of a Go program',
          caption: 'A goroutine is cheap, and a channel is how two of them pass work to each other.',
          data: [
            { label: 'goroutine', value: 1, color: '#65b2ff' },
            { label: 'channel', value: 1, color: '#95ffa4' },
            { label: 'select', value: 1, color: '#ffb86c' },
            { label: 'sync.WaitGroup', value: 1, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'The HTTP server in Go',
        body: 'The standard library has an HTTP server, and a handler is a function that takes a writer and a request. The `net/http` package routes with a mux, and there is no framework needed for a service of any ordinary size.',
        code: 'mux := http.NewServeMux()\nmux.HandleFunc("GET /tracks", func(w http.ResponseWriter, r *http.Request) {\n	w.Header().Set("Content-Type", "application/json")\n	json.NewEncoder(w).Encode(tracks)\n})\n\nhttp.ListenAndServe(":8080", mux)'
      },
      {
        title: 'The modules and the build',
        body: 'A Go project is a module, and `go.mod` names it and its dependencies. `go mod init` creates the file, `go get` adds a dependency and `go mod tidy` removes the ones that are not used. The build produces a single static binary with no runtime to install, which is why Go deploys so cleanly.',
        code: 'go mod init github.com/imon/api\ngo get github.com/go-chi/chi/v5\ngo mod tidy\n\ngo build -o bin/api ./cmd/api\n./bin/api\n\ngo test ./...\ngo vet ./...'
      },
      {
        title: 'The slices',
        body: 'A slice is a view into an array: a pointer, a length and a capacity. Appending past the capacity copies the whole thing, which is why appending to a slice you did not mean to grow is a subtle bug.',
        code: 's := []int{1, 2, 3}\ns = append(s, 4)          // may or may not copy\n\nb := make([]int, 0, 100)   // room for 100, length 0\nb = append(b, x)\n\ns2 := s[1:3]   // a view, shares the same array'
      },
      {
        title: 'The maps',
        body: 'A map is a hash table, and reading a missing key gives the zero value rather than an error — which is why the comma-ok form exists. The comma-ok form is the only way to tell "not there" from "there and it is empty".',
        code: 'm := map[string]int{"a": 1}\n\nv := m["missing"]   // 0, and no error\nv, ok := m["missing"]  // 0, false\n\ndelete(m, "a")\nfor k, v := range m { ... }'
      },
      {
        title: 'The pointers',
        body: 'A pointer is an address. Go passes copies, so a function that has to change the caller\'s value takes a pointer to it. The exception is a slice, a map, a channel and a function, which are already reference types.',
        code: 'func setName(p *Product) {\n	p.Name = "new"\n}\n\np := &Product{}\nsetName(p)\n\n// the pointer is not needed for a slice\nfunc add(s []int) { s[0] = 99 }   // this changes the caller\'s slice'
      },
      {
        title: 'The interfaces',
        body: 'An interface is a set of methods, and any type with those methods satisfies it implicitly. The interface is defined by the consumer, not the producer, which is why the standard library interfaces are small.',
        code: 'type Reader interface {\n	Read(p []byte) (int, error)\n}\n\n// os.File, strings.Reader and bytes.Buffer all satisfy it\n\nfunc readAll(r Reader) { ... }'
      },
      {
        title: 'The defer',
        body: 'A deferred call runs when the function returns, not when the statement is reached. The arguments are evaluated at the moment of the defer, so `defer f(x)` captures the value of x now, while `defer f()` evaluates it later.',
        code: 'defer file.Close()          // runs at the end\ndefer fmt.Println(i)        // prints the value of i now\ndefer fmt.Println()          // prints at the end\n\n// and the order is LIFO\ndefer fmt.Println("first")\ndefer fmt.Println("second")\n// second, then first'
      },
      {
        title: 'The goroutine',
        body: 'A goroutine is a function that runs concurrently with the one that started it. It is cheap — a few kilobytes of stack — so the idiom is to start one per connection rather than to pool them.',
        code: 'go handle(conn)\n\n// it starts and the caller carries on\n// and it is not waited for unless something waits for it'
      },
      {
        title: 'How the scheduler runs them',
        body: 'The runtime has a small number of OS threads and many goroutines. A goroutine that blocks on a channel or a syscall hands its thread to another goroutine, so the thread count stays small while the goroutine count is large.',
        code: 'GOMAXPROCS   the OS threads to use\nGOMAXPROCS=1  a single thread, still many goroutines\n\nruntime.NumGoroutine()   how many are running\nruntime.Gosched()        yield'
      },
      {
        title: 'The unbuffered channel',
        body: 'An unbuffered channel has no space, so a send blocks until a receiver takes the value. That makes the handoff itself the synchronisation point, and it is why an unbuffered channel is a way to pass work without a lock.',
        code: 'ch := make(chan int)\n\ngo func() { ch <- 42 }()   // blocks until someone reads\n\nv := <-ch   // the handoff happens here'
      },
      {
        title: 'The buffered channel',
        body: 'A buffered channel has room, so the sender does not block until the buffer is full. The buffer size is the number of items that can be in flight, and it is the knob that controls how much work is outstanding.',
        code: 'ch := make(chan int, 100)\n\nch <- 1   // does not block\n\n// the buffer decouples the producer from the consumer'
      },
      {
        title: 'The channel directions',
        body: 'A channel can be declared as send-only or receive-only, and the compiler enforces it. A function that only sends is given a send-only channel, so it cannot accidentally drain the queue.',
        code: 'func produce(out chan<- int) { out <- 1 }\nfunc consume(in <-chan int) { v := <-in }\n\nch := make(chan int)\ngo produce(ch)\nconsume(ch)'
      },
      {
        title: 'Closing a channel',
        body: 'The sender closes the channel and the receiver notices. A closed channel returns the zero value immediately, which is why a `for range` over it ends rather than blocking forever. Closing a channel twice panics.',
        code: 'ch := make(chan int)\ngo func() {\n	defer close(ch)\n	for i := 0; i < 10; i++ {\n		ch <- i\n	}\n}()\n\nfor v := range ch { fmt.Println(v) }   // ends when closed'
      },
      {
        title: 'The select',
        body: 'A select waits on several channel operations at once and takes the first that becomes ready. It is how a goroutine handles a timeout, a cancellation and a result in one place, and the default case makes it non-blocking.',
        code: 'select {\ncase v := <-results:\n	return v\ncase <-ctx.Done():\n	return ctx.Err()\ncase <-time.After(2 * time.Second):\n	return errors.New("timeout")\ndefault:\n	return nil   // nothing was ready\n}'
      },
      {
        title: 'The WaitGroup',
        body: 'A WaitGroup counts the goroutines that are running and waits for the count to reach zero. Add before you start the goroutine and Done at the end of it, and the count going negative is a panic.',
        code: 'var wg sync.WaitGroup\n\nfor _, item := range items {\n	wg.Add(1)\n	go func(i Item) {\n		defer wg.Done()\n		process(i)\n	}(item)\n}\n\nwg.Wait()'
      },
      {
        title: 'The mutex',
        body: 'A mutex protects a shared variable. The `sync.Mutex` is not reentrant, so a function that locks must not call another that locks, and the `defer Unlock` is what makes the unlock happen on every path out.',
        code: 'var mu sync.Mutex\n\nmu.Lock()\nvalue++\nmu.Unlock()\n\n// in a function:\nmu.Lock()\ndefer mu.Unlock()'
      },
      {
        title: 'The RWMutex',
        body: 'A RWMutex allows many readers or one writer, and it is only worth it when the reads are frequent and the writes are rare. Holding the read lock for a long time starves the writer.',
        code: 'var mu sync.RWMutex\n\nmu.RLock()\nvalue := m[k]\nmu.RUnlock()\n\nmu.Lock()\nm[k] = value\nmu.Unlock()'
      },
      {
        title: 'sync.Once',
        body: 'A Once runs its function exactly once, however many goroutines call it. It is how a lazily initialised value is set up safely without a lock around every read.',
        code: 'var once sync.Once\n\nfunc setup() {\n\tonce.Do(func() {\n\t\tpool = NewPool()\n\t})\n}\n\n// safe to call from many goroutines'
      },
      {
        title: 'sync.Cond',
        body: 'A condition variable lets goroutines wait for something to become true. It is used with a mutex, and the `Wait` call releases the lock and takes it back, which is the part that is easy to get wrong.',
        code: 'mu.Lock()\nfor !ready {\n\tcond.Wait()   // releases mu, waits, takes mu back\n}\nmu.Unlock()\n\n// the writer:\nmu.Lock()\nready = true\ncond.Broadcast()\nmu.Unlock()'
      },
      {
        title: 'sync.Pool',
        body: 'A pool holds objects that can be reused, and it is emptied at every garbage collection. It is for the short-lived objects in a hot path — buffers, encoders — and not for anything that has to stay alive.',
        code: 'var bufPool = sync.Pool{\n\tNew: func() any { return new(bytes.Buffer) },\n}\n\nbuf := bufPool.Get().(*bytes.Buffer)\nbuf.Reset()\n// use it\nbufPool.Put(buf)'
      },
      {
        title: 'The context',
        body: 'A context carries a deadline, a cancellation signal and values across the call chain. It is passed as the first argument to every function that does I/O, and the rule is that the callee never creates the context — it only receives and forwards one.',
        code: 'ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)\ndefer cancel()\n\nfunc handler(w http.ResponseWriter, r *http.Request) {\n	ctx := r.Context()\n\t// the request is cancelled when the client goes away\n}'
      },
      {
        title: 'The deadline and the values',
        body: 'A context can carry a deadline and a value, and both are read through methods. The value key has to be a type of its own, which is how two packages avoid colliding on the same key.',
        code: 'ctx, cancel := context.WithTimeout(ctx, time.Second)\ndefer cancel()\n\ndeadline, ok := ctx.Deadline()\n\ntype ctxKey string\nctx = context.WithValue(ctx, ctxKey("user"), userID)\nid := ctx.Value(ctxKey("user"))'
      },
      {
        title: 'context.AfterFunc',
        body: 'AfterFunc runs a function when the context is cancelled, and it returns a stop function so the caller can cancel it. It is the way to clean up a resource when the work it belongs to is abandoned.',
        code: 'stop := context.AfterFunc(ctx, func() {\n\tconn.Close()\n})\ndefer stop()\n\n// stop() returns true if it prevented the function from running'
      },
      {
        title: 'The pipeline pattern',
        body: 'A pipeline is a chain of stages connected by channels. Each stage reads from its input channel and writes to its output one, and the stages run concurrently, so the slow one sets the throughput.',
        code: 'gen := func() <-chan int { ... }(out chan int)\n\nsquare := func(in <-chan int, out chan int) { ... }\n\nout := make(chan int)\ngo square(in, out)\ngo square(out, out2)'
      },
      {
        title: 'Fan-out and fan-in',
        body: 'Fan-out sends the same work to several goroutines and fan-in collects the results back into one channel. Together they are how one slow input is turned into many parallel operations without the caller managing any of it.',
        code: '// fan-out\nfor i := 0; i < 5; i++ {\n\tgo func() { results <- work() }()\n}\n\n// fan-in\nfor i := 0; i < 5; i++ {\n\tgo func() { results <- work() }()\n}\n// results is one channel, five writers'
      },
      {
        title: 'The bounded worker pool',
        body: 'A worker pool is a fixed number of workers reading from one channel. The bound is the point: it caps the concurrency, so the downstream service sees a steady rate rather than a spike.',
        code: 'jobs := make(chan Job, 100)\nresults := make(chan Result, 100)\n\nfor w := 1; w <= 10; w++ {\n\tgo func() {\n\t\tfor job := range jobs {\n\t\t\tresults <- process(job)\n\t\t}\n\t}()\n}\n\nfor _, j := range items { jobs <- j }\nclose(jobs)'
      },
      {
        title: 'The race detector',
        body: 'The race detector finds the data races that the compiler cannot. It is a build flag rather than a setting, and it is the only way to be sure that two goroutines are not touching the same variable.',
        code: 'go test -race ./...\ngo run -race ./cmd/api\n\n# it reports both goroutines and the line each one was on'
      },
      {
        title: 'The atomic operations',
        body: 'The atomic operations do a read or a write without a lock. A counter incremented from many goroutines needs one, and it is much cheaper than a mutex for a single value.',
        code: 'var count atomic.Int64\n\ncount.Add(1)\nv := count.Load()\ncount.Store(0)\ncount.CompareAndSwap(1, 2)'
      },
      {
        title: 'The graceful shutdown',
        body: 'A server that is killed mid-request drops the connection. The graceful shutdown listens for the interrupt signal, stops accepting new work, waits for the in-flight requests and then closes — and that is what the `http.Server` methods are for.',
        code: 'srv := &http.Server{Addr: ":8080", Handler: mux}\n\ngo srv.ListenAndServe()\n\n<-sigChan\nctx, cancel := context.WithTimeout(context.Background(), 15*time.Second)\ndefer cancel()\nsrv.Shutdown(ctx)'
      },
      {
        title: 'The containers are processes',
        body: 'The first seven exercises are about what a container actually is: a process, with the kernel features used to isolate it. Everything else in the chapter builds on that idea.',
        code: 'a container is a normal process\nthe isolation comes from the kernel:\n  namespaces   what it can see\n  cgroups      how much it can use\n  chroot       which filesystem it sees'
      },
      {
        title: 'The namespaces',
        body: 'A namespace gives a process its own view of a kernel resource. The pid namespace gives it its own process list starting at one, the mount namespace its own filesystem view, and the network namespace its own interfaces.',
        code: 'unshare --pid --fork --mount-proc sleep 100\nunshare --net ip link\nunshare --uts hostname\n\nlsns --target $$'
      },
      {
        title: 'The filesystem isolation',
        body: 'Chroot changes the root of the filesystem view, and pivot_root replaces it properly so the old root is gone. Chroot is enough to confuse a program that uses absolute paths, and pivot_root is enough to actually contain it.',
        code: 'chroot /var/lib/notes chroot\npivot_root new_root put_old\n\nunshare --mount chroot /var/lib/notes /bin/sh'
      },
      {
        title: 'Mounting proc, sys and dev',
        body: 'A container needs `/proc` for the process list, `/sys` for the kernel state and `/dev` for the devices. Mounting them into the new root is a required step in building a container by hand, and getting the flags wrong is what causes the classic "no such file or directory" on `/proc`.',
        code: 'mount -t proc proc $ROOT/proc\nmount -t sysfs sys $ROOT/sys\nmount --bind /dev $ROOT/dev\nmount -t tmpfs tmpfs $ROOT/dev/shm'
      },
      {
        title: 'The cgroups',
        body: 'A cgroup limits what a group of processes may use. The memory limit is a hard cap and the CPU limit is a share of the time, and the accounting is what the container runtime reads to decide whether to kill a container.',
        code: 'mkdir /sys/fs/cgroup/notes\n\n# the memory limit\necho $((128 * 1024 * 1024)) > /sys/fs/cgroup/notes/memory.max\n\n# the cpu share\necho 50000 > /sys/fs/cgroup/notes/cpu.weight\n\ncat /sys/fs/cgroup/notes/memory.current'
      },
      {
        title: 'The pid limit and the cleanup',
        body: 'A cgroup has to be cleaned up or the limits stay applied to everything that starts afterwards. The reliable pattern is to kill everything in the group first and then remove it, and to make sure the cleanup happens even when the process fails.',
        code: 'echo 100 > /sys/fs/cgroup/notes/pids.max\n\n# the cleanup, and it has to happen on every path\nkill $(cat /sys/fs/cgroup/notes/cgroup.procs) 2>/dev/null\nrmdir /sys/fs/cgroup/notes'
      },
      {
        title: 'The user namespace',
        body: 'A user namespace maps the users inside the container onto the users outside it. It is what lets a process inside appear as root without being root on the host, and it is the last of the isolation pieces.',
        code: 'unshare --user --map-root-user id\n#   uid=0(root) gid=0(root)\n\ncat /proc/self/uid_map\n#   0 1000 1'
      },
      {
        title: 'The CNI plugin',
        body: 'The CNI is the plugin that puts a container on a network. The runtime calls it with four arguments — the container id, the namespace, the network name and the configuration — and the plugin sets up the interface and returns the result.',
        code: 'CNI_COMMAND=ADD\nCNI_CONTAINERID=abc123\nCNI_NETNS=/var/run/netns/cni-abc123\nCNI_IFNAME=eth0\nCNI_PATH=/opt/cni/bin\n\n./cnictl add eth0 net1'
      },
      {
        title: 'The IPAM',
        body: 'IPAM is the part that hands out the addresses. A file-based one keeps a small JSON file of the allocations, which is enough for a lab and shows exactly what the real ones do with a database instead.',
        code: '{\n  "cni.dev/allocations": [\n    {\n      "containerID": "abc123",\n      "ip": "10.244.1.7/24",\n      "gateway": "10.244.1.1"\n    }\n  ]\n}'
      },
      {
        title: 'The network namespace and the veth pair',
        body: 'A veth pair is two ends of a virtual cable. One end goes in the container namespace and the other on the bridge, and the pair is how a container reaches the network.',
        code: 'ip netns add cni-abc123\n\nip link add veth0 type veth peer name veth1\nip link set veth1 netns cni-abc123\n\nip addr add 10.244.1.7/24 dev veth1\nip netns exec cni-abc123 ip link set veth1 up'
      },
      {
        title: 'The bridge',
        body: 'A Linux bridge is a software switch. The veth ends and the physical interface are all ports on it, and the bridge is what makes the containers on it able to reach each other.',
        code: 'ip link add name br0 type bridge\nip link set br0 up\n\nip link set veth0 master br0\nip addr add 10.244.1.0/24 dev br0'
      },
      {
        title: 'The routing and the NAT',
        body: 'To leave the bridge the traffic has to be routed, so IP forwarding is switched on and a masquerade rule rewrites the source address on the way out. Without the rule the outside world cannot answer the container.',
        code: 'sysctl -w net.ipv4.ip_forward=1\n\niptables -t nat -A POSTROUTING -s 10.244.1.0/24 ! -o br0 -j MASQUERADE\niptables -A FORWARD -i br0 -o eth0 -j ACCEPT'
      },
      {
        title: 'The DNS',
        body: 'The DNS inside the container is a resolver that points at the cluster DNS, and the resolver is configured with the cluster domain and the service domain. It is the last piece that makes the container a first-class member of the cluster network.',
        code: 'cat /etc/resolv.conf\n#   nameserver 10.96.0.10\n#   search default.svc.cluster.local svc.cluster.local cluster.local\n\nip netns exec cni-abc123 ping notes.default.svc.cluster.local'
      },
      {
        title: 'The VXLAN overlay',
        body: 'VXLAN carries the pod traffic over the physical network in an encapsulated packet. It is what lets pods on different machines reach each other while the machines stay on one flat layer-2 network.',
        code: 'ip link add vxlan0 type vxlan id 100 \\\n  dstport 4789 \\\n  local 192.168.1.10 \\\n  remote 192.168.1.11 \\\n  dev eth0\n\nip addr add 10.244.2.0/24 dev vxlan0'
      },
      {
        title: 'The CNI in Kubernetes',
        body: 'The plugin that runs in Kubernetes is the same contract: the runtime calls it and it returns the interfaces and the routes. The difference is the configuration, which comes from the cluster network and the pod spec rather than from a file.',
        code: 'cniVersion: 0.4.0\nname: "mycni"\ntype: "mycni"\n\nipam:\n  type: "host-local"\n  subnet: "10.244.1.0/24"\n  dataDir: "/run/cni/ipam"'
      }
    ],
    exam: 'Write a Go program that reads a file, handles the error and serves it over HTTP, and say how a goroutine and a channel work together.',
    outcome: 'You can write Go with its own conventions and build a binary that runs anywhere.'
  },
  'Go · Docker-Go-Labs': {
    goal: 'Run Go in a container, with the database beside it.',
    material: [
      {
        title: 'The multi-stage build',
        body: 'A Go build produces a static binary with nothing in it but the program. The Dockerfile therefore compiles in one stage and copies the binary into a tiny second stage, so the image that ships has no compiler and no source in it. The result is a few megabytes rather than a few hundred.',
        code: 'FROM golang:1.23 AS build\nWORKDIR /src\nCOPY go.mod go.sum ./\nRUN go mod download\nCOPY . .\nRUN CGO_ENABLED=0 go build -o /out/api ./cmd/api\n\nFROM alpine:3.20\nRUN adduser -D app\nCOPY --from=build /out/api /usr/local/bin/api\nUSER app\nEXPOSE 8080\nENTRYPOINT ["api"]',
        chart: {
          kind: 'meters',
          title: 'What each stage leaves behind',
          caption: 'The compiler stage throws the source away, so the image that is sent does not carry a compiler or the source tree.',
          data: [
            { label: 'Builder image', value: 800, max: 800, color: '#f92672' },
            { label: 'Final image', value: 100, max: 800, color: '#95ffa4' }
          ]
        },
        video: {
          url: 'https://www.youtube.com/watch?v=Gjnup-PuquQ',
          title: 'Docker in 100 seconds',
          author: 'Fireship',
          caption: 'What an image and a container actually are, which is the vocabulary the multi-stage build is written in.'
        }
      },
      {
        title: 'The database beside it',
        body: 'A container that needs a database needs two containers, and compose is how they are described in one file. The service names become the hostnames, so the API reaches the database at `db:5432` rather than at localhost. The health check tells compose when the database is ready.',
        code: 'services:\n  db:\n    image: postgres:16-alpine\n    environment:\n      POSTGRES_DB: shop\n      POSTGRES_USER: shop\n      POSTGRES_PASSWORD: secret\n    healthcheck:\n      test: ["CMD-SHELL", "pg_isready -U shop"]\n      interval: 5s\n\n  api:\n    build: .\n    environment:\n      DATABASE_URL: postgres://shop:secret@db:5432/shop\n    depends_on:\n      db:\n        condition: service_healthy'
      },
      {
        title: 'Running the REST API with Postgres',
        body: 'The API connects with the `pg` driver, using the connection string from the environment. The pool is created once and closed when the server stops, and every handler uses it. The Docker port mapping is what makes the service reachable from outside the container.',
        code: 'pool, err := pgxpool.New(ctx, os.Getenv("DATABASE_URL"))\nif err != nil {\n	log.Fatalf("connect: %v", err)\n}\ndefer pool.Close()\n\nhttp.HandleFunc("GET /products", func(w http.ResponseWriter, r *http.Request) {\n	rows, err := pool.Query(r.Context(), "SELECT id, name FROM products")\n	if err != nil {\n		http.Error(w, "database error", http.StatusInternalServerError)\n		return\n	}\n	defer rows.Close()\n	// ... write the rows out\n})'
      },
      {
        title: 'The container in the container',
        body: 'A container is just a process with its own view of the filesystem, its own network stack and its own list of processes. Docker uses namespaces for the isolation and cgroups for the limits. A container shares the kernel of the host, which is why it starts instantly and why it cannot run a different operating system.',
        code: 'docker run --rm --name web nginx:alpine\ndocker exec -it web sh\ndocker ps\ndocker stats\n\ndocker run --rm -it --pid=host alpine ps aux'
      },
      {
        title: 'The isolation',
        body: 'The mount namespace gives a container its own filesystem, so a path inside it is a different path outside it. The process namespace gives it its own process list, so a process inside cannot see the host\'s. The network namespace gives it its own interfaces and its own address, which is why a container talks to another container by its service name.',
        code: 'docker run --rm -it --network=host alpine ip addr\ndocker run --rm -it --pid=host alpine ps\n\n# a container with its own mount\ndocker run --rm -v /host/data:/data alpine ls /data'
      },
      {
        title: 'The limits',
        body: 'The cgroups control subsystem caps the memory and the CPU of a container. The memory limit is enforced by the kernel and an over-limit process is killed rather than swapped. The `--memory` and `--cpus` flags set the limits, and `--pids` caps the number of processes so a fork bomb cannot take the host down.',
        code: 'docker run --rm \\\n  --memory=256m \\\n  --memory-swap=256m \\\n  --cpus=0.5 \\\n  --pids=100 \\\n  alpine sleep 60\n\ndocker stats'
      }
    ],
    exam: 'Write a multi-stage Dockerfile that produces a small image, and say what the three namespaces give a container.',
    outcome: 'You can containerise a Go service and run it beside its database with one compose command.'
  },
  'Go · Framework Labs': {
    goal: 'Build a Go web service with a router, middleware and a resource layer.',
    material: [
      {
        title: 'The router',
        body: 'A router maps a method and a path to a handler. The standard library has one, and it now supports the method in the pattern, so `GET /tracks` and `POST /tracks` are different routes. A router is a map from a path pattern to a handler, and matching walks the patterns in order.',
        code: 'mux := http.NewServeMux()\nmux.HandleFunc("GET /tracks", listTracks)\nmux.HandleFunc("GET /tracks/{id}", getTrack)\nmux.HandleFunc("POST /tracks", createTrack)\n\n// the value from the pattern:\nr.PathValue("id")'
      },
      {
        title: 'The context',
        body: 'The `context.Context` carries a deadline, a cancellation signal and values across the call chain without threading them through every signature. Every function that does I/O should take a context as its first argument, and the handler takes it from the request.',
        code: 'func FetchTrack(ctx context.Context, id string) (Track, error) {\n	req, err := http.NewRequestWithContext(ctx, "GET",\n		"https://api.example.com/tracks/"+id, nil)\n	if err != nil {\n		return Track{}, err\n	}\n	// ...\n}'
      },
      {
        title: 'The resource management',
        body: 'A handler that reads and writes rows has to get a connection, do the work and release it. The defer statement runs at the end of the function, which means the connection is returned even when the handler returns early. This is the pattern the whole CRUD layer follows.',
        code: 'func (s *Store) Create(ctx context.Context, t Track) (Track, error) {\n	row := s.db.QueryRowContext(ctx,\n		"INSERT INTO tracks (name, slug) VALUES ($1, $2) RETURNING id",\n		t.Name, t.Slug)\n	defer row.Close()\n\n	if err := row.Scan(&t.ID); err != nil {\n		return Track{}, fmt.Errorf("scan: %w", err)\n	}\n	return t, nil\n}'
      },
      {
        title: 'The dynamic routes',
        body: 'A route with a variable part is written with braces, and the value comes back from the request. The `chi` router adds patterns with regular expressions, URL parameters with types, and route groups, which is why a service of any size reaches for it.',
        code: 'r := chi.NewRouter()\nr.Get("/tracks/{id}", getTrack)\nr.Get("/tracks/{id}/lessons/{lessonID}", getLesson)\n\nid := chi.URLParam(r, "id")'
      },
      {
        title: 'The middleware pipeline',
        body: 'A middleware is a handler that takes the next handler and calls it. It can do something before, something after, or refuse the request entirely. The order matters, because the middleware runs first is the one that wraps everything after it.',
        code: 'func Logging(next http.Handler) http.Handler {\n	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n		start := time.Now()\n		next.ServeHTTP(w, r)\n		log.Printf("%s %s %s", r.Method, r.URL.Path, time.Since(start))\n	})\n}\n\nr.Use(Logging)\nr.Use(RequestID)'
      },
      {
        title: 'The route groups',
        body: 'A group applies middleware to a set of routes without repeating it. The authenticated routes go in one group with the auth middleware, and the public ones stay outside it. It is how the shape of the API stays readable as it grows.',
        code: 'r.Route("/admin", func(r chi.Router) {\n	r.Use(RequireAuth, RequireAdmin)\n	r.Get("/users", listUsers)\n	r.Post("/users", createUser)\n})\n\nr.Route("/public", func(r chi.Router) {\n	r.Get("/tracks", listTracks)\n})'
      }
    ],
    exam: 'Write a router with a method and a path parameter, say what a context carries, and describe how a middleware wraps the next handler.',
    outcome: 'You can build a Go service with routing, middleware and a resource layer that releases what it takes.'
  },
  'Go · Go gRPC Labs': {
    goal: 'Define a service contract and call it over gRPC.',
    material: [
      {
        title: 'The contract',
        body: 'A gRPC service is defined in a protobuf file, which is compiled into Go code. The file names the messages with their fields and the service with its methods, and the field numbers are the wire format, so they can never be reused once published.',
        code: 'syntax = "proto3";\npackage tracks;\n\nmessage Track {\n  string id = 1;\n  string name = 2;\n  int32 lesson_count = 3;\n}\n\nmessage GetTrackRequest {\n  string id = 1;\n}\n\nservice TrackService {\n  rpc GetTrack(GetTrackRequest) returns (Track);\n}'
      },
      {
        title: 'The generated code',
        body: 'The protobuf compiler generates the message types with the marshalling code and the client and server stubs. The generated files are committed, and the compiler is run with a make target so the code and the contract never drift apart.',
        code: 'protoc --go_out=. --go-grpc_out=. proto/tracks.proto\n\n// the generated server interface:\ntype TrackServiceServer interface {\n	GetTrack(context.Context, *GetTrackRequest) (*Track, error)\n	mustEmbedUnimplementedTrackServiceServer()\n}'
      },
      {
        title: 'The unary call',
        body: 'A unary call is one request and one response, and it is the simplest shape. The server implements the interface, the client calls the method and gets a reply. The context carries the deadline and the cancellation all the way down.',
        code: 'func (s *server) GetTrack(ctx context.Context, req *pb.GetTrackRequest) (*pb.Track, error) {\n	if req.GetId() == "" {\n		return nil, status.Error(codes.InvalidArgument, "id is required")\n	}\n	return &pb.Track{Id: req.GetId(), Name: "SQL"}, nil\n}\n\n// the client:\nconn, err := grpc.NewClient(addr, grpc.WithTransportCredentials(insecure.NewCredentials()))\nclient := pb.NewTrackServiceClient(conn)\ntrack, err := client.GetTrack(ctx, &pb.GetTrackRequest{Id: "1"})'
      },
      {
        title: 'The streams',
        body: 'A server stream is one request and many responses, a client stream is many requests and one response, and a bidirectional stream is both. A stream handler reads from the request stream in a loop and writes to the response stream, and it has to watch the context so it stops when the caller goes away.',
        code: 'func (s *server) ListTracks(req *pb.ListRequest, stream pb.TrackService_ListTracksServer) error {\n	for _, t := range s.tracks {\n		if err := stream.Send(&pb.Track{Id: t.ID, Name: t.Name}); err != nil {\n			return err\n		}\n	}\n	return nil\n}\n\n// the client walks the stream:\nstream, err := client.ListTracks(ctx, &pb.ListRequest{})\nfor {\n	track, err := stream.Recv()\n	if err == io.EOF {\n		break\n	}\n	if err != nil {\n		return err\n	}\n	// ...\n}'
      },
      {
        title: 'The deadlines and the errors',
        body: 'A gRPC call should always have a deadline, otherwise a stuck server holds the call open forever. The status code carries the kind of failure: `InvalidArgument`, `NotFound`, `AlreadyExists`, `PermissionDenied`, `Unavailable`. The client decides what to retry and the server decides what to report.',
        code: 'ctx, cancel := context.WithTimeout(parent, 3*time.Second)\ndefer cancel()\n\ntrack, err := client.GetTrack(ctx, req)\nif status.Code(err) == codes.NotFound {\n	return nil, errNotFound\n}\nif status.Code(err) == codes.Unavailable {\n	// safe to retry\n}'
      },
      {
        title: 'The interceptors and the security',
        body: 'An interceptor is the gRPC equivalent of a middleware, and there is one for unary calls and one for streams. TLS secures the connection, and the metadata carries the authentication token. The gRPC gateway maps the same service onto REST, so the contract can be exposed both ways.',
        code: 'func authInterceptor(ctx context.Context, method string, req, reply any,\n	cc *grpc.ClientConn, invoker grpc.UnaryInvoker,\n	opts ...grpc.CallOption) error {\n	token := metadata.FromOutgoingContext(ctx).Get("authorization")[0]\n	if token == "" {\n		return status.Error(codes.Unauthenticated, "no token")\n	}\n	return invoker(ctx, method, req, reply, cc, opts...)\n}\n\n// REST over the same service:\nruntime.NewServeMux(runtime.WithMarshalerOption(runtime.MIMEWildcard, &runtime.JSONPb{}))'
      }
    ],
    exam: 'Define a service in a protobuf file, say the difference between a unary call and a stream, and explain what a deadline is for.',
    outcome: 'You can define a contract, generate the code and call the service from Go with a client and a server.'
  },
  'Go · VM-LaunchPad': {
    goal: 'Run Go on a cloud machine and keep it running.',
    material: [
      {
        title: 'The concurrency patterns',
        body: 'A Go service usually does many things at once: it accepts a request, calls three other services and writes the result. The patterns for this are a worker pool, a fan-out with a wait group, and a channel as a pipeline between the stages. The wait group is how you know when the parallel work has all finished.',
        code: 'var wg sync.WaitGroup\nresults := make(chan Result, len(ids))\n\nfor _, id := range ids {\n	wg.Add(1)\n	go func(id string) {\n		defer wg.Done()\n		res, err := fetch(ctx, id)\n		if err != nil {\n			return\n		}\n		results <- res\n	}(id)\n}\n\nwg.Wait()\nclose(results)\n\nfor r := range results {\n	// ...\n}'
      },
      {
        title: 'The worker pool',
        body: 'A worker pool is a fixed set of workers reading from one channel. It bounds the number of things happening at once, which is what stops a burst of traffic from opening a thousand connections. The pool size is usually a small multiple of the number of cores.',
        code: 'jobs := make(chan Job, 100)\nresults := make(chan Result, 100)\n\nfor i := 0; i < runtime.NumCPU()*2; i++ {\n	go func() {\n		for job := range jobs {\n			results <- process(job)\n		}\n	}()\n}\n\nfor _, job := range allJobs {\n	jobs <- job\n}\nclose(jobs)',
        chart: {
          kind: 'line',
          title: 'How a pool drains a queue',
          caption: 'Fixed workers take the work off the queue at the rate they can manage it, and the queue is what tells you when they are too few.',
          data: [
            { label: 't=0', value: 100, group: 'queued', color: '#65b2ff' },
            { label: 't=1', value: 80, group: 'queued', color: '#65b2ff' },
            { label: 't=2', value: 60, group: 'queued', color: '#65b2ff' },
            { label: 't=3', value: 40, group: 'queued', color: '#65b2ff' },
            { label: 't=4', value: 20, group: 'queued', color: '#65b2ff' },
            { label: 't=5', value: 0, group: 'queued', color: '#65b2ff' }
          ]
        }
      },
      {
        title: 'The context and the shutdown',
        body: 'A service has to stop cleanly. A context with a cancel is passed down from the main function, and when the signal arrives the cancel is called, the handlers finish and the server shuts down. Without this, a deploy kills the requests that are in flight.',
        code: 'ctx, stop := signal.NotifyContext(context.Background(),\n	os.Interrupt, syscall.SIGTERM)\ndefer stop()\n\ngo func() {\n	<-ctx.Done()\n	shutdownCtx, cancel := context.WithTimeout(context.Background(), 10*time.Second)\n	defer cancel()\n	srv.Shutdown(shutdownCtx)\n}()\n\nif err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {\n	log.Fatal(err)\n}'
      },
      {
        title: 'The virtual machine',
        body: 'A cloud instance is just a Linux machine with a public address. The steps are the same as for any server: install the runtime, copy the binary, put it behind a proxy and keep it running. The build happens on your machine and only the binary goes over, which is why a static Go binary is so convenient.',
        code: 'GOOS=linux GOARCH=amd64 go build -o bin/api ./cmd/api\n\nscp bin/api ubuntu@203.0.113.10:/home/ubuntu/api\nssh ubuntu@203.0.113.10\nchmod +x api\n./api'
      },
      {
        title: 'The process manager',
        body: 'A process manager keeps the program running: it restarts it when it crashes and it starts it again after a reboot. `systemd` is the usual one on a Linux server, and a unit file describes the service, the user it runs as and how to restart it.',
        code: '# /etc/systemd/system/api.service\n[Unit]\nDescription=IMON API\nAfter=network.target\n\n[Service]\nUser=api\nWorkingDirectory=/srv/api\nExecStart=/srv/api/api\nRestart=always\nRestartSec=5\n\n[Install]\nWantedBy=multi-user.target'
      },
      {
        title: 'The proxy and the health check',
        body: 'The instance should sit behind a proxy such as nginx or Caddy, which terminates TLS and forwards the traffic. The proxy talks to the instance on the local port, so the application itself does not handle certificates. A health endpoint is what the proxy and the load balancer use to decide whether to send traffic to that instance.',
        code: '# /etc/nginx/sites-available/api\nserver {\n  listen 443 ssl;\n  server_name api.imon.world;\n  location / {\n    proxy_pass http://127.0.0.1:8080;\n    proxy_set_header Host $host;\n    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n  }\n}\n\n# the health endpoint in Go:\nmux.HandleFunc("GET /healthz", func(w http.ResponseWriter, r *http.Request) {\n	w.WriteHeader(http.StatusOK)\n	w.Write([]byte("ok"))\n})'
      }
    ],
    exam: 'Write a worker pool with a bounded job channel, say how a service shuts down cleanly on a signal, and name what the proxy is for.',
    outcome: 'You can build a concurrent Go service and run it on a cloud instance behind a proxy, with the process manager keeping it alive.'
  },
  'Building an ORM': {
    goal: 'Write a small object relational mapper, and see what the real ones are doing.',
    material: [
      {
        title: 'The tables',
        body: 'An ORM maps a class to a table and its attributes to columns. The schema is created with a migration rather than by hand, and the primary key is the identity of the row. The mapping is usually declared with decorators or a base class, so the model reads like the data it holds.',
        code: 'class Product(Base):\n    __tablename__ = "products"\n\n    id = Column(Integer, primary_key=True)\n    name = Column(String(120), nullable=False)\n    price = Column(Numeric(10, 2), default=0)\n\n    def __repr__(self):\n        return f"<Product {self.name}>"'
      },
      {
        title: 'The session and the unit of work',
        body: 'The session holds the objects that have been loaded and tracks which of them have changed. Nothing reaches the database until the session is flushed or committed, and then it works out what to do: an insert for a new object, an update for a changed one and nothing for an unchanged one. That tracking is the whole trick of an ORM.',
        code: 'session = Session()\n\nproduct = Product(name="Shirt", price=1200)\nsession.add(product)\n\nproduct.price = 1100      # the session notices the change\n\nsession.commit()          # now the database is told\nsession.rollback()        # or throw it away'
      },
      {
        title: 'The queries',
        body: 'A query is built with a session method and a filter, and it returns a query object that is lazy until it is used. `filter` keeps the rows that match, `all` runs it, `first` takes one, `order_by` sorts and `limit` takes a number. The filter is an expression that the ORM turns into SQL.',
        code: 'products = session.query(Product).filter(\n    Product.price > 100,\n    Product.name.like("%shirt%")\n).order_by(Product.price.desc()).limit(10).all()\n\none = session.query(Product).filter_by(slug="shirt").first()'
      },
      {
        title: 'The update and the delete',
        body: 'An update can be done on one object, which is then saved, or on a whole query, which issues a single statement and does not touch the objects. The bulk form is far faster on a large table because it does not load the rows into memory first.',
        code: '# one row\nproduct = session.get(Product, 7)\nproduct.price = 999\nsession.commit()\n\n# many rows, one statement\nsession.query(Product).filter(\n    Product.stock == 0\n).update({"in_stock": False})\nsession.commit()\n\n# delete\nsession.query(Product).filter_by(slug="old").delete()'
      },
      {
        title: 'The relations',
        body: 'A foreign key becomes a relationship, and the ORM loads the related rows for you. The relationship has a direction, and the lazy option says whether the related rows are loaded when the parent is loaded or when they are first used. The lazy choice is a performance decision, and the wrong one causes the N+1 query.',
        code: 'class Author(Base):\n    __tablename__ = "authors"\n    id = Column(Integer, primary_key=True)\n    books = relationship("Book", back_populates="author")\n\nclass Book(Base):\n    id = Column(Integer, primary_key=True)\n    author_id = Column(Integer, ForeignKey("authors.id"))\n    author = relationship("Author", back_populates="books")\n\n# avoid the N+1:\nsession.query(Book).options(joinedload(Book.author)).all()'
      },
      {
        title: 'The framework around it',
        body: 'An ORM on its own is a library. In a web application it needs a session per request, a way to create the tables and a way to change them. That is what an ORM toolkit adds: the session is opened and closed around the request, the models are declared, and the migrations are generated from the model definitions.',
        code: 'class Base(DeclarativeBase):\n    pass\n\nengine = create_engine("sqlite:///shop.db", echo=True)\nSession = sessionmaker(bind=engine)\n\n# the migration is generated from the models:\nalembic revision --autogenerate -m "add price"\nalembic upgrade head\n\n# and the session is closed after the request:\n@app.get("/products")\ndef list_products():\n    with Session() as session:\n        return session.query(Product).all()'
      }
    ],
    exam: 'Write a model, create a row, update it and delete it through the session, and say what the session is tracking.',
    outcome: 'You understand what an ORM does for you, which makes the queries it generates much easier to reason about.'
  },
  'Building a web framework': {
    goal: 'Write the routing, the templating and the request handling of a web framework.',
    material: [
      {
        title: 'The request and the response objects',
        body: 'A framework turns a socket into a request object, hands it to a handler and turns the result back into bytes. The request has the method, the path, the headers, the query string and the body, and the response has the status, the headers and the body. Everything else is built on top of those two.',
        code: 'class Request:\n    def __init__(self, method, path, headers, body):\n        self.method = method\n        self.path = path\n        self.headers = headers\n        self.body = body\n        self.query = parse_qs(path.split("?")[1] if "?" in path else "")\n\nclass Response:\n    def __init__(self, body=b"", status=200, headers=None):\n        self.body = body if isinstance(body, bytes) else body.encode()\n        self.status = status\n        self.headers = headers or {}\n\n    def render(self):\n        status_text = {200: "OK", 404: "Not Found", 500: "Internal Server Error"}\n        head = f"HTTP/1.1 {self.status} {status_text.get(self.status, "OK")}\\r\\n"\n        for k, v in self.headers.items():\n            head += f"{k}: {v}\\r\\n"\n        head += f"Content-Length: {len(self.body)}\\r\\n\\r\\n"\n        return head.encode() + self.body'
      },
      {
        title: 'The routing',
        body: 'The router matches a path against a list of routes and returns the handler. A route is a pattern and a handler, and a pattern may have a variable part in braces. The router has to answer three questions: does the method match, does the path match, and what are the values of the variables.',
        code: 'class Router:\n    def __init__(self):\n        self.routes = []\n\n    def add(self, method, pattern, handler):\n        parts = pattern.strip("/").split("/")\n        self.routes.append((method, parts, handler))\n\n    def resolve(self, method, path):\n        segments = path.strip("/").split("/")\n        for route_method, parts, handler in self.routes:\n            if route_method != method or len(parts) != len(segments):\n                continue\n            params = {}\n            for part, segment in zip(parts, segments):\n                if part.startswith("{") and part.endswith("}"):\n                    params[part[1:-1]] = segment\n                elif part != segment:\n                    break\n            else:\n                return handler, params\n        return None, {}'
      },
      {
        title: 'The duplicate routes',
        body: 'Two routes with the same method and the same pattern are a mistake, and the framework should say so at startup rather than at the first request. The check compares the pattern as a string, which is why a variable route and a literal route with the same name are both caught.',
        code: 'def add(self, method, pattern, handler):\n    key = (method, pattern)\n    if key in self.seen:\n        raise ValueError(f"duplicate route: {method} {pattern}")\n    self.seen.add(key)\n    self.routes.append((method, pattern.strip("/").split("/"), handler))'
      },
      {
        title: 'The class based views',
        body: 'A framework that puts the request, the response and the routing in the same style is easier to extend. A base class handles the common parts and the subclass fills in the parts that differ: the methods it allows, what it does before the handler runs and what it does after.',
        code: 'class View:\n    methods = ["GET"]\n\n    def dispatch(self, request, **params):\n        if request.method not in self.methods:\n            return Response("Method not allowed", status=405)\n        self.prepare(request, **params)\n        result = self.handle(request, **params)\n        return self.finalize(request, result)\n\n    def handle(self, request, **params):\n        raise NotImplementedError\n\n    def prepare(self, request, **params):\n        pass\n\n    def finalize(self, request, result):\n        return result'
      },
      {
        title: 'The test client',
        body: 'A framework that cannot be tested without starting a server is a framework that will not be tested. The test client builds a request object, runs it through the whole stack and returns the response, so a test asserts on the status, the body and the headers without a socket anywhere.',
        code: 'class Client:\n    def __init__(self, app):\n        self.app = app\n\n    def get(self, path, **headers):\n        return self.app.handle(Request("GET", path, headers, b""))\n\n    def post(self, path, data=None, **headers):\n        body = urlencode(data or {}).encode()\n        headers["Content-Type"] = "application/x-www-form-urlencoded"\n        return self.app.handle(Request("POST", path, headers, body))\n\n    def test(self):\n        assert self.get("/").status == 200\n        assert self.post("/items", {"name": "Go"}).status == 201'
      },
      {
        title: 'The templates',
        body: 'A template engine takes a template and a context and produces the page. The template language has tags for printing a value, for looping and for branching, and a template can extend another one and fill in its blocks. The rendering has to escape the values, or a value from a user becomes a script.',
        code: 'def render(template, context):\n    out = []\n    for part in template.split("{{"):\n        if "}}" not in part:\n            out.append(part)\n            continue\n        expr, rest = part.split("}}", 1)\n        value = context.get(expr.strip(), "")\n        out.append(html.escape(str(value)))\n        out.append(render(rest, context))\n    return "".join(out)\n\nTEMPLATE = "<h1>{{ title }}</h1>"\nrender(TEMPLATE, {"title": "<script>alert(1)</script>"})'
      }
    ],
    exam: 'Write a router that matches a path with a variable and returns the handler and its parameters, and explain why the template engine escapes the values.',
    outcome: 'You can write the core of a web framework and understand exactly what the frameworks you use are doing for you.'
  },
  Algorithms: {
    goal: 'Build the data structures that make a system verifiable and fast.',
    material: [
      {
        title: 'What a Merkle tree is',
        body: 'A Merkle tree hashes the leaves in pairs, then hashes the pairs, and keeps going until there is one hash left. That top hash is the root, and it commits to every leaf below it. Change one leaf and the root changes, and the path of the change can be proved with the sibling hashes along the way.',
        code: 'func MerkleRoot(leaves [][]byte) []byte {\n	if len(leaves) == 0 {\n		return nil\n	}\n	level := leaves\n	for len(level) > 1 {\n		next := make([][]byte, 0, (len(level)+1)/2)\n		for i := 0; i < len(level); i += 2 {\n			left := level[i]\n			right := left\n			if i+1 < len(level) {\n				right = level[i+1]\n			}\n			next = append(next, hashPair(left, right))\n		}\n		level = next\n	}\n	return level[0]\n}'
      },
      {
        title: 'The hash pair',
        body: 'The pair hash has to be unambiguous, so the two halves are prefixed with a byte that says which side they are on. Without the prefix, a pair of hashes could be swapped and produce the same result, which would break the proof.',
        code: 'func hashPair(left, right []byte) []byte {\n	h := sha256.New()\n	h.Write([]byte{0x01})\n	h.Write(left)\n	h.Write([]byte{0x02})\n	h.Write(right)\n	return h.Sum(nil)\n}'
      },
      {
        title: 'The proof',
        body: 'A proof of inclusion is the sibling hash at every level from the leaf up to the root. The verifier hashes the leaf with the sibling at level one, then that result with the sibling at level two, and so on, and compares the final result with the root it was given. The proof is a few hundred bytes whatever the size of the tree.',
        code: 'func VerifyProof(leaf []byte, proof [][]byte, root []byte) bool {\n	current := leaf\n	for _, sibling := range proof {\n		current = hashPair(current, sibling)\n	}\n	return bytes.Equal(current, root)\n}\n\n// the proof is built alongside the tree:\nfunc BuildProof(leaves [][]byte, index int) [][]byte { /* ... */ }'
      },
      {
        title: 'The caching',
        body: 'Rebuilding the tree for every request is wasteful when the data barely changes. The service keeps the leaves, the root and the tree together, and rebuilds only when a leaf is added or removed. The cache is the difference between a service that holds a thousand files and one that holds a million.',
        code: 'type Tree struct {\n	mu     sync.RWMutex\n	leaves [][]byte\n	root   []byte\n	dirty  bool\n}\n\nfunc (t *Tree) Root() []byte {\n	t.mu.Lock()\n	defer t.mu.Unlock()\n	if t.dirty {\n		t.root = MerkleRoot(t.leaves)\n		t.dirty = false\n	}\n	return t.root\n}'
      },
      {
        title: 'The use in a directory',
        body: 'A file index that publishes a Merkle root lets a client hold only the root and ask for the proof of any file it wants to check. The server sends the file and its proof, and the client verifies the file against the root it already has. That is how a large set of files is checked for tampering without downloading all of it.',
        code: '# the client asks for one file and its proof:\nGET /files/42/proof\n\n# the response carries the file, the sibling hashes and the path:\n{\n  "file": "...",\n  "leaf_hash": "a3f2...",\n  "proof": ["9b1c...", "7de4..."],\n  "root": "4f8a..."\n}\n\n# the client verifies locally:\nVerifyProof(leafHash, proof, root) == root'
      },
      {
        title: 'The properties',
        body: 'The tree is tamper-evident, which means any change to a leaf changes the root. It is also efficient: a proof is logarithmic in the number of leaves, so a million files need about twenty sibling hashes. And it is composable, because a tree of trees gives the same property over the leaves of both.',
        code: 'tamper-evident   one changed leaf changes the root\nefficient        proof size is O(log n) hashes\ncomposable       hash the roots of two trees\norder sensitive  the position of a leaf matters'
      }
    ],
    exam: 'Build a Merkle root from a list of leaves, write a function that verifies an inclusion proof against a root, and say what property the tree gives you.',
    outcome: 'You can build and verify a Merkle tree, which is the technique behind tamper-evident file indexes and many blockchain designs.'
  },
  'Full stack': {
    goal: 'Put the front end and the back end together and ship the result.',
    material: [
      {
        title: 'The shape of the application',
        body: 'A full stack application is a front end that talks to a back end over HTTP, and both are usually in their own container. The front end is built into static files and served by nginx or a CDN, the back end runs the API, and they are joined by a URL that is set at build time or at run time.',
        code: '# the front end calls the API through the environment:\nconst API = import.meta.env.VITE_API_URL;\n\nconst res = await fetch(`${API}/api/tracks`);\nconst tracks = await res.json();\n\n# the backend serves the API and the CORS header:\nconst res = await fetch("http://localhost:3000/api/tracks", {\n  headers: { "Content-Type": "application/json" },\n});'
      },
      {
        title: 'The Dockerfile',
        body: 'The Dockerfile has one job: reproduce the build exactly. The build stage installs the dependencies and builds the code, and the runtime stage copies only what is needed. Copying the lock file before the source means the dependency install is cached and only re-runs when the dependencies actually change.',
        code: 'FROM node:22-alpine AS build\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\n\nFROM nginx:alpine\nCOPY --from=build /app/dist /usr/share/nginx/html\nCOPY nginx.conf /etc/nginx/conf.d/default.conf\nEXPOSE 80'
      },
      {
        title: 'The compose file',
        body: 'Compose describes the whole application: the front end, the API and the database, with the environment each one needs and the order they start in. The service names become the hostnames, so the API reaches the database at `db:5432` inside the network and the front end reaches the API at `api:3000`.',
        code: 'services:\n  db:\n    image: postgres:16-alpine\n    environment:\n      POSTGRES_DB: shop\n      POSTGRES_PASSWORD: secret\n    volumes:\n      - pgdata:/var/lib/postgresql/data\n\n  api:\n    build: ./api\n    environment:\n      DATABASE_URL: postgres://postgres:secret@db:5432/shop\n    depends_on:\n      - db\n\n  web:\n    build: ./web\n    environment:\n      VITE_API_URL: http://localhost:3000\n    ports:\n      - "8080:80"\n\nvolumes:\n  pgdata:'
      },
      {
        title: 'The Makefile',
        body: 'A Makefile names the commands so that everyone runs the same one. The targets are usually the build, the test, the run and the deploy, and the variable at the top is where the configuration lives. It saves a lot of typing and, more importantly, saves a lot of mistakes.',
        code: '.PHONY: build run test lint deploy\n\nIMAGE := imon/fullstack\nTAG   := latest\n\nbuild:\n	docker build -t $(IMAGE):$(TAG) .\n\nrun:\n	docker compose up --build\n\ntest:\n	docker compose run --rm api npm test\n\ndeploy:\n	docker buildx build --platform linux/amd64 -t $(IMAGE):$(TAG) --push .'
      },
      {
        title: 'The registry and the cluster',
        body: 'A registry is where the images are stored so they can be pulled by a server. A container registry service holds them, and a cluster scheduler puts the pods on the nodes. The image is tagged with the commit hash so a running pod can always be traced back to the exact code that built it.',
        code: '# tag the image with the commit and push it:\ndocker tag $IMAGE:$SHA $REGISTRY/$IMAGE:$SHA\ndocker push $REGISTRY/$IMAGE:$SHA\n\n# the deployment names that image:\napiVersion: apps/v1\nkind: Deployment\nspec:\n  replicas: 3\n  template:\n    spec:\n      containers:\n        - name: api\n          image: registry.example.com/imon/api:4f8a91c\n          ports:\n            - containerPort: 3000'
      },
      {
        title: 'The production concerns',
        body: 'A full stack application in production needs the environment outside the image: the secrets, the logs, the health checks and the scaling. The secrets come from a secret manager and are read at run time, the logs go to a collector, the health endpoint tells the platform whether the pod is alive, and the replicas are scaled on the CPU.',
        code: 'env:\n  - name: DATABASE_URL\n    valueFrom:\n      secretKeyRef:\n        name: imon-secrets\n        key: database-url\n\nlivenessProbe:\n  httpGet:\n    path: /healthz\n    port: 3000\n  initialDelaySeconds: 5\n\nresources:\n  requests: { cpu: "100m", memory: "128Mi" }\n  limits:   { cpu: "500m", memory: "512Mi" }'
      }
    ],
    exam: 'Write a Dockerfile and a compose file for a front end, an API and a database, and say where the secrets and the configuration come from in production.',
    outcome: 'You can build a full stack application, run it locally with one command and put it into a container registry.'
  }
};
