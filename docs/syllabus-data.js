/**
 * The per-course syllabus.
 *
 * Every course on the site has a chapter bank that says what each
 * chapter teaches, and a course card that says the name, the level and
 * the rough hours. Neither of those is a syllabus: a syllabus is the
 * plan — what the course covers, in what order, how long each part
 * takes, what you must already know to start, and what you can do at
 * the end.
 *
 * This file holds the parts a syllabus needs that the course data does
 * not already carry:
 *
 *   prerequisites  what a learner should know before starting
 *   hours         the estimated time for each module, in hours
 *   outcome       what a learner can do when the course is finished
 *   assessment    how the work is checked
 *   materials     the books, papers and tools worth reading
 *
 * The chapters themselves are not listed here. They are read from each
 * track's own chapter bank, so the syllabus cannot drift away from the
 * material it describes.
 */

/**
 * The syllabus notes for each track.
 *
 * `hours` is the estimated study time for each module, in hours. The
 * modules are named by the module they belong to in
 * `docs/learning-modules.js`, so the two agree about the shape of the
 * course. A module with no entry here is given a share of the course
 * total, which is enough for a reader who wants the shape.
 *
 * `level` is the entry level the course assumes.
 */
export const SYLLABUS_NOTES = {
  code: {
    level: 'Beginner',
    hours: { 'Web fundamentals': 6, 'HTML & accessible forms': 14, 'CSS & layout': 14, 'JavaScript': 26, 'Web projects': 10, 'Quiz & Q&A': 4 },
    prerequisites: [
      'A browser and a text editor. That is the whole list.',
      'Nothing about programming is assumed — the first module starts from what a web page is.'
    ],
    outcome: 'You can write a page from scratch: mark it up so it is accessible, style it so it holds together at every width, and make it behave the way a person expects a button to behave.',
    assessment: 'Every lesson is checked in the browser as you write it. The module quizzes close each part, and the practical exam asks you to build a small site end to end.',
    materials: [
      { name: 'MDN Web Docs', note: 'The reference for HTML, CSS and the browser APIs. Read it when the specification and a tutorial disagree.' },
      { name: 'web.dev', note: 'Modern CSS, performance and accessibility, with runnable examples.' }
    ]
  },

  ai: {
    level: 'Beginner to Intermediate',
    hours: { 'Python & model fundamentals': 8, 'Data & APIs': 10, 'Model quality & safety': 12, 'AI systems': 10 },
    prerequisites: [
      'Some Python — you should be comfortable with functions, lists and dictionaries.',
      'No machine learning background. The course builds the ideas from the arithmetic up.'
    ],
    outcome: 'You can take a problem, get the data into shape, fit a model, say honestly how good it is, and describe the service that would put it in front of a user.',
    assessment: 'Written exercises checked as you go, three model-evaluation exercises where the answer is a measured number, and a practical exam that asks you to design an AI system end to end.',
    materials: [
      { name: 'scikit-learn documentation', note: 'The estimators, their parameters and the metrics they report.' },
      { name: 'Google Machine Learning Crash Course', note: 'Free and short. A good second opinion on the ideas the course teaches.' }
    ]
  },

  'ml-engineering': {
    level: 'Intermediate',
    hours: { 'Training a model': 18, 'The MLOps pipeline': 22 },
    prerequisites: [
      'Python, and enough of it to write a class and read a traceback.',
      'Some machine learning — you should know what a training loop and a gradient are.',
      'Docker basics help, but the container labs teach what they need.'
    ],
    outcome: 'You can train a model, orchestrate the pipeline that trains it, put it behind a service, and keep track of every run you have ever done.',
    assessment: 'Each lab is checked in the browser against the shape of the code the task needs. The module quizzes close each part, and the practical exam asks you to take a tuned model to production and say what you would monitor.',
    materials: [
      { name: 'PyTorch tutorials', note: 'The tensor and autograd labs are written against these.' },
      { name: 'MLflow and Airflow documentation', note: 'The two tools the pipeline modules use most.' }
    ]
  },

  'llm-engineering': {
    level: 'Intermediate',
    hours: { 'The Claude API': 14, 'Retrieval and the Claude API': 14, 'Agents': 10 },
    prerequisites: [
      'Python, and enough of it to write a class and read a traceback.',
      'An API key for the Anthropic API. The labs that call Claude need one; the rest do not.',
      'No machine learning background. The course starts from a single API call and builds up.'
    ],
    outcome: 'You can build applications on top of a large language model — retrieval, tool use and agent loops — and know when a prompt, a retrieval step or an agent is the right answer.',
    assessment: 'Each lab is checked in the browser against the shape of the code the task needs. The module quizzes close each part, and the practical exam asks you to ground an answer in retrieved documents and bound an agent loop.',
    materials: [
      { name: 'Anthropic documentation', note: 'The Claude API, the SDK, the tool-use reference and the prompting guide.' },
      { name: 'Chroma documentation', note: 'The vector store the retrieval labs use.' },
      { name: 'Claude Code documentation', note: 'The coding agent whose anatomy the agent labs rebuild by hand.' }
    ]
  },

  circuits: {
    level: 'Beginner',
    hours: { 'Circuit fundamentals': 8, 'Analog electronics': 14, 'Digital electronics': 10, 'Signal measurement': 6 },
    prerequisites: [
      'Arithmetic, and the idea of what a fraction is.',
      'Nothing about electronics. The first chapter is Ohm’s law and it is treated as new.'
    ],
    outcome: 'You can work out what a circuit does before you build it: the current through a branch, the voltage across a divider, the truth table of a gate, and what the oscilloscope will show you.',
    assessment: 'The circuits are simulated, so every measurement is a real number from the model. The practical exam asks you to read a waveform and say what is wrong with it.',
    materials: [
      { name: 'EveryCircuit', note: 'A free browser simulator. The labs are written to match it, so you can rebuild them yourself.' },
      { name: 'Falstad circuit simulator', note: 'Worth trying the same circuits in a second simulator to see the same answers.' }
    ]
  },

  systems: {
    level: 'Intermediate',
    hours: { 'Networks & support': 10, 'Cloud & service design': 14, 'Security operations': 8, 'Signals & computing': 8 },
    prerequisites: [
      'Some networking — you should know what an IP address and a subnet are.',
      'A rough idea of what a cloud provider sells.',
      'The ability to read a bill.'
    ],
    outcome: 'You can size a service, cost it, find the bottleneck, and say which of the numbers in front of you is the one that matters.',
    assessment: 'Every model is a simulation with a measurable answer, so the check is a number you either got right or did not. The practical exam asks you to size and cost a service.',
    materials: [
      { name: 'The AWS and Google Cloud pricing calculators', note: 'Use them against the pricing labs to see your own numbers.' },
      { name: 'RFCs for the protocols covered', note: 'The authoritative text, and the place to look when a summary disagrees.' }
    ]
  },

  networking: {
    level: 'Beginner to Intermediate',
    hours: { 'The protocol stack': 10, 'Routing and switching': 22, 'Securing the network': 24, 'The cloud network': 8 },
    prerequisites: [
      'Nothing. The course starts at the layer 1 cable and works up.',
      'A terminal is helpful for the labs, but every lab is runnable in the browser.'
    ],
    outcome: 'You can configure and troubleshoot a routed and switched network to the CCNA standard: the addressing, the routing, the switching, the services, the security and the packet capture.',
    assessment: 'Configuration exercises checked against the commands and settings the task needs, a chapter quiz for each module, and a practical exam built to the CCNA 200-301 blueprint.',
    materials: [
      { name: 'Cisco CCNA 200-301 exam blueprint', note: 'Free from Cisco. The course is mapped to it, chapter by chapter.' },
      { name: 'containerlab.dev', note: 'The container labs run on it, so you can rebuild the topologies yourself.' },
      { name: 'Wireshark display filters reference', note: 'The reference sheet for the capture labs.' }
    ]
  },

  support: {
    level: 'Beginner',
    hours: { 'The toolkit': 8, 'On the bench': 18, 'The diagnostic workflow': 12 },
    prerequisites: [
      'You can use a computer and open a case. That is enough.',
      'Nothing about hardware is assumed — the first chapter is what the parts inside a case are for.'
    ],
    outcome: 'You can take a device apart, identify the parts, find the fault with a method rather than a guess, and describe the fix in language a customer understands.',
    assessment: 'Scenario exercises where the answer is the right diagnostic step in the right order, plus a practical exam that walks through three faults on the bench.',
    materials: [
      { name: 'CompTIA A+ objectives (220-1201 and 220-1202)', note: 'Free from CompTIA. The course is mapped to them.' },
      { name: 'The motherboard test cards', note: 'Printable POST cards. Genuinely useful on the bench.' }
    ]
  },

  sql: {
    level: 'Beginner to Intermediate',
    hours: { 'Foundations': 10, 'Working with data': 18, 'Advanced': 14 },
    prerequisites: [
      'Nothing about databases. The course installs PostgreSQL and MySQL and teaches the query language from the first SELECT.',
      'A terminal. Every lab runs against a database on your own machine.'
    ],
    outcome: 'You can ask a database the right question, shape a schema that holds together under change, read the plan when a query is slow, and run a migration without losing the data.',
    assessment: 'Exercises checked against the SQL the task needs, a chapter quiz for each module, and a practical exam that covers querying, schema design and performance.',
    materials: [
      { name: 'PostgreSQL documentation', note: 'The reference for types, constraints and the query plan.' },
      { name: 'Use The Index, Luke', note: 'Free, and the clearest explanation of how indexes actually get used.' }
    ]
  },

  typescript: {
    level: 'Intermediate',
    hours: { 'Foundations': 8, 'Working with types': 16, 'Advanced': 8 },
    prerequisites: [
      'JavaScript, and comfort with functions and objects.',
      'A Node.js project to type-check in.'
    ],
    outcome: 'You can write code that catches its own mistakes before it runs: typed models, narrow unions, generic containers and an async layer that does not lose type information.',
    assessment: 'Type-level exercises checked against the compiler errors they should produce, a chapter quiz for each module, and a practical exam that asks you to type a real module.',
    materials: [
      { name: 'The TypeScript handbook', note: 'The official guide, and the reference for every utility type.' },
      { name: 'tsconfig reference', note: 'Every compiler option, and what turning it on actually does.' }
    ]
  },

  node: {
    level: 'Intermediate',
    hours: { 'Foundations': 10, 'Working on the server': 20, 'Advanced': 18 },
    prerequisites: [
      'JavaScript, and the event loop understood well enough to be surprised by it once.',
      'A terminal and Node.js installed.'
    ],
    outcome: 'You can build a server that holds up: modules that load cleanly, HTTP handled properly, an ORM on top of a real database, and a container image that runs the same in production.',
    assessment: 'Exercises checked against the code the task needs, a chapter quiz for each module, and a practical exam that asks you to build and deploy a small service.',
    materials: [
      { name: 'Node.js documentation', note: 'The API reference and the guides on the event loop and streams.' },
      { name: 'The Express guide', note: 'Short, and it covers the patterns the labs use.' }
    ]
  },

  react: {
    level: 'Intermediate',
    hours: { 'Foundations': 8, 'Working with React': 20, 'Advanced': 10 },
    prerequisites: [
      'JavaScript, including destructuring, spread and modules.',
      'Some HTML and CSS, because React renders into them.'
    ],
    outcome: 'You can build a component tree that stays correct as it grows: state in the right place, effects that clean up after themselves, forms that validate, and a list that renders a thousand rows without complaining.',
    assessment: 'Exercises checked against the JSX and hooks the task needs, a chapter quiz for each module, and a practical exam that asks you to build a small application.',
    materials: [
      { name: 'React documentation', note: 'The official guide, including the thinking in React page.' },
      { name: 'The React DevTools', note: 'Worth installing — the profiler is the fastest way to find the re-render you did not expect.' }
    ]
  },

  django: {
    level: 'Intermediate',
    hours: { 'Foundations': 10, 'Working with Django': 22, 'Advanced': 12 },
    prerequisites: [
      'Python, including classes.',
      'Some SQL — the ORM is easier to use once you know what it is generating.'
    ],
    outcome: 'You can build a Django site from the model up: a schema with real constraints, views and templates that handle the awkward cases, forms that validate, and an admin that the team can actually use.',
    assessment: 'Exercises checked against the Django code the task needs, a chapter quiz for each module, and a practical exam that asks you to add a feature to a real project.',
    materials: [
      { name: 'Django documentation', note: 'The tutorial is the best single starting point, then the topic guides.' },
      { name: 'Django REST Framework documentation', note: 'The reference for the API half of the course.' }
    ]
  },

  devops: {
    level: 'Intermediate to Advanced',
    hours: { 'Foundations': 16, 'Working with delivery': 26, 'Advanced': 34 },
    prerequisites: [
      'Linux command line — you should be comfortable in a shell.',
      'One programming language well enough to write a small service.',
      'Some networking, because every deployment crosses a network.'
    ],
    outcome: 'You can take a service from a repository to production and keep it there: containers built properly, pipelines that are trustworthy, infrastructure described in code, and enough observability to know when it breaks.',
    assessment: 'Configuration and code exercises checked against the settings the task needs, a chapter quiz for each module, and a practical exam that asks you to ship a change and explain how you would know it failed.',
    materials: [
      { name: 'Docker documentation', note: 'The image reference and the Dockerfile best practices.' },
      { name: 'Kubernetes documentation', note: 'The concepts page first, then the tasks for each object type.' },
      { name: 'Terraform registry', note: 'Provider docs for every resource the labs use.' }
    ]
  },

  python: {
    level: 'Beginner to Intermediate',
    hours: { 'Foundations': 12, 'Working with the language': 18, 'Advanced': 16 },
    prerequisites: [
      'Nothing. The course starts at the first statement.',
      'A terminal and Python 3 installed.'
    ],
    outcome: 'You can write Python that other people can read: clean data structures, useful functions, modules that separate concerns, and a working grip of NumPy, pandas and Matplotlib.',
    assessment: 'Exercises checked against the code the task needs, a chapter quiz for each module, and a practical exam that asks you to load, clean and plot a dataset.',
    materials: [
      { name: 'The Python tutorial', note: 'The official introduction, and the best reference for the language rules.' },
      { name: 'pandas user guide', note: 'The reference for reshaping and grouping.' }
    ]
  },

  mobile: {
    level: 'Intermediate',
    hours: { 'Foundations': 10, 'Working with apps': 22, 'Advanced': 10 },
    prerequisites: [
      'One language well enough to write a small program — Swift, Kotlin or Dart.',
      'An editor and the platform SDK. The labs give you the commands.'
    ],
    outcome: 'You can build an app that runs on a phone: a native iOS app, an Android app, and a cross-platform Flutter and React Native app, each with a real screen and real state.',
    assessment: 'Exercises checked against the code the task needs, a chapter quiz for each module, and a practical exam that asks you to build a small app with two screens.',
    materials: [
      { name: 'Apple Developer documentation', note: 'SwiftUI and the iOS SDK, from Apple.' },
      { name: 'Android developer guides', note: 'The Android docs and Jetpack Compose tutorials.' },
      { name: 'Flutter documentation', note: 'The widget guide is the part worth reading closely.' }
    ]
  },

  php: {
    level: 'Beginner to Intermediate',
    hours: { 'Foundations': 10, 'Working with PHP': 18, 'Advanced': 10 },
    prerequisites: [
      'Any programming language — the syntax is the new part.',
      'PHP installed and a server running. The labs give you the commands.'
    ],
    outcome: 'You can build a PHP application end to end: forms that validate, sessions that hold state, a database behind them, and an object-oriented structure that survives the next feature.',
    assessment: 'Exercises checked against the PHP the task needs, a chapter quiz for each module, and a practical exam that asks you to add a feature to a working site.',
    materials: [
      { name: 'PHP manual', note: 'The authoritative reference. The function list is the useful part.' },
      { name: 'PHP: The Right Way', note: 'Free, and opinionated about the things that go wrong.' }
    ]
  },

  java: {
    level: 'Beginner to Intermediate',
    hours: { 'Foundations': 10, 'Working with Java': 20, 'Advanced': 10 },
    prerequisites: [
      'Any programming language. The syntax is the new part.',
      'A JDK and an IDE. The labs give you the commands.'
    ],
    outcome: 'You can write Java that is worth maintaining: collections chosen for the job, exceptions handled deliberately, streams that read clearly, and Kotlin for the parts where it saves you the ceremony.',
    assessment: 'Exercises checked against the Java the task needs, a chapter quiz for each module, and a practical exam that asks you to build a small program with a data model.',
    materials: [
      { name: 'The Java Language Specification', note: 'The rules, when the tutorial and the spec disagree.' },
      { name: 'Kotlin docs', note: 'The language reference and the coroutines guide.' }
    ]
  },

  'systems-c': {
    level: 'Intermediate',
    hours: { 'Foundations': 8, 'Working with C': 16, 'Advanced': 10 },
    prerequisites: [
      'Some programming, and the idea of what a compiler does.',
      'A C toolchain. The labs give you the commands for macOS and Linux.'
    ],
    outcome: 'You can write C and C++ that do not corrupt memory: pointers that mean something, structs laid out on purpose, memory freed exactly once, and a build you can reproduce.',
    assessment: 'Exercises checked against the C the task needs, a chapter quiz for each module, and a practical exam that asks you to fix a program that leaks or overruns.',
    materials: [
      { name: 'Beej’s Guide to C Programming', note: 'Free, well written, and good about the parts beginners get wrong.' },
      { name: 'Valgrind documentation', note: 'The leak checker you will use for the memory module.' }
    ]
  },

  frontend: {
    level: 'Intermediate',
    hours: { 'Foundations': 8, 'Working on the front end': 18, 'Advanced': 10 },
    prerequisites: [
      'HTML and CSS — the course assumes you can already build a page.',
      'A little JavaScript.'
    ],
    outcome: 'You can build a front end that holds up outside a tutorial: a modern CSS layout, a framework that does not fight you, and the browser APIs you need when there is no library.',
    assessment: 'Exercises checked against the CSS, the markup and the JavaScript the task needs, a chapter quiz for each module, and a practical exam that asks you to style and enhance a real page.',
    materials: [
      { name: 'MDN CSS reference', note: 'Every property, with the browser support notes.' },
      { name: 'Tailwind CSS documentation', note: 'The official docs and the utility reference.' }
    ]
  },

  tooling: {
    level: 'Beginner to Intermediate',
    hours: { 'Foundations': 10, 'Working with code': 14, 'Advanced': 8 },
    prerequisites: [
      'Some programming, and a terminal you are not afraid of.',
      'Git installed. The first chapter is how Git thinks.'
    ],
    outcome: 'You can work in a team without friction: a Git history that reads well, a shell you are fast in, regular expressions that do what you meant, a test suite that catches the bug, and a pipeline that runs on every push.',
    assessment: 'Command-line exercises checked against the command and its effect, a chapter quiz for each module, and a practical exam that asks you to fix a repository.',
    materials: [
      { name: 'Pro Git', note: 'Free and complete. The reference for every Git operation.' },
      { name: 'The Git reference manual', note: 'The precise answer when the prose version is unclear.' }
    ]
  },

  linux: {
    level: 'Beginner to Intermediate',
    hours: { 'Getting on the machine': 8, 'Files, users and packages': 12, 'Running services': 16 },
    prerequisites: [
      'A computer you are allowed to break, or a virtual machine.',
      'Nothing about Linux. The first chapter is what Linux is.'
    ],
    outcome: 'You can work on a Linux machine without fear: move around the filesystem, manage users and permissions, install and manage packages, run and supervise services, and find out what a system is doing when it misbehaves.',
    assessment: 'Command-line exercises checked against the command and its effect, a chapter quiz for each module, and a practical exam that asks you to set up and secure a machine.',
    materials: [
      { name: 'The Ubuntu server guide', note: 'The canonical install and configuration walkthrough.' },
      { name: 'The Linux man pages', note: 'On your own machine — "man" is the reference that never goes out of date.' }
    ]
  },

  cloudflare: {
    level: 'Intermediate',
    hours: { 'The edge runtime': 10, 'State on the edge': 12, 'Serving and securing': 14 },
    prerequisites: [
      'JavaScript, comfortably.',
      'Some HTTP and DNS. The labs build on both.'
    ],
    outcome: 'You can build and run an edge application: Workers with a Wrangler-driven workflow, state in KV, D1, R2 and Durable Objects, and the caching and security layers in front of it.',
    assessment: 'Configuration and code exercises checked against the settings the task needs, a chapter quiz for each module, and a practical exam that asks you to ship a Worker with a database behind it.',
    materials: [
      { name: 'Cloudflare Workers documentation', note: 'The runtime docs and the Wrangler CLI reference.' },
      { name: 'The Workers pricing page', note: 'Read it before designing — the edge is cheap in ways that surprise people.' }
    ]
  },

  'data-engineering': {
    level: 'Intermediate',
    hours: { 'Storing the data': 18, 'Moving the data': 20, 'Keeping it honest': 17 },
    prerequisites: [
      'SQL — the whole course is built on it.',
      'Some Python, for the transformation and orchestration tasks.'
    ],
    outcome: 'You can move data from where it is produced to where it is useful, and know it arrived intact: a warehouse modelled for the questions it answers, pipelines that are idempotent, transformations that are tested, and quality checks that fail loudly.',
    assessment: 'SQL, dbt and pipeline exercises checked against the artefact the task needs, a chapter quiz for each module, and a practical exam that asks you to design a warehouse and the pipeline that fills it.',
    materials: [
      { name: 'dbt documentation', note: 'The models, the tests and the materialisations.' },
      { name: 'Apache Airflow documentation', note: 'The DAGs, the operators and the scheduler.' },
      { name: 'The Data Engineering Cookbook', note: 'Free, and full of practical patterns.' }
    ]
  },

  cloud: {
    level: 'Beginner to Intermediate',
    hours: { 'The shared ground': 8, 'Identity and compute': 20, 'Data and the bill': 22 },
    prerequisites: [
      'Some networking — the cloud is a network you do not own.',
      'Nothing about AWS, Azure or GCP specifically. The concepts are shared; the console names differ.'
    ],
    outcome: 'You can build a cloud architecture that spans providers without being confused by it, and you can read a bill and tell which line item is your fault.',
    assessment: 'Architecture and configuration exercises checked against the settings the task needs, a chapter quiz for each module, and a practical exam that asks you to design a multi-region deployment and cost it.',
    materials: [
      { name: 'The AWS, Azure and GCP architecture centres', note: 'Each has a free well-architected guide and a reference architecture library.' },
      { name: 'The pricing calculators for all three', note: 'Use them on the billing labs. The numbers will surprise you.' }
    ]
  },

  kubernetes: {
    level: 'Intermediate to Advanced',
    hours: { 'The container': 20, 'Configuration and storage': 14, 'Scheduling and operations': 21 },
    prerequisites: [
      'Docker, and the vocabulary — image, container, registry.',
      'Linux command line. Every lab runs kubectl.'
    ],
    outcome: 'You can run a Kubernetes cluster with confidence: workloads scheduled properly, configuration and secrets handled correctly, storage that persists, and an eye on the cluster when something goes wrong.',
    assessment: 'Manifest and command exercises checked against the resources the task needs, a chapter quiz for each module, and a practical exam that asks you to deploy and operate a service.',
    materials: [
      { name: 'Kubernetes documentation', note: 'The concepts section, then the tasks for each object.' },
      { name: 'The kubectl cheat sheet', note: 'Print it. You will use it every day.' }
    ]
  },

  security: {
    level: 'Beginner to Intermediate',
    hours: { 'Threats and cryptography': 22, 'Access control': 8, 'Defence and response': 20 },
    prerequisites: [
      'Some networking and some operating systems.',
      'Nothing about security assumed — the course starts at what a threat is.'
    ],
    outcome: 'You can defend a system: cryptography you actually understand, access control that follows least privilege, defences that stop the common attacks, and a response plan for the day they do not.',
    assessment: 'Scenario exercises checked against the correct control or step, a chapter quiz for each module, and a practical exam that walks through an incident and a defence.',
    materials: [
      { name: 'The CompTIA Security+ objectives', note: 'Free from CompTIA. The course is mapped to them.' },
      { name: 'NIST SP 800-61', note: 'The incident handling guide, and the reference for the response module.' }
    ]
  }
};

/**
 * The default level for a track with no note.
 *
 * Every track has a note, so this is only a safety net for a track
 * added before its syllabus is written.
 */
export const DEFAULT_LEVEL = 'Beginner';

/**
 * The estimated hours for a module with no entry in the notes.
 *
 * The modules of a course share its total study time in proportion to
 * how many chapters each one holds, so a module with more chapters gets
 * more time. A reader who wants the shape gets it; a reader who wants
 * the exact number should read the notes.
 */
export function spreadHours(modules, total) {
  const weight = modules.reduce((sum, module) => sum + Math.max(1, module.chapters.length), 0);
  if (!weight) return modules.map(() => 0);
  return modules.map(module => Math.max(1, Math.round((total * Math.max(1, module.chapters.length) / weight) * 10) / 10));
}
