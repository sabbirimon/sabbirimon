/**
 * The track registry.
 *
 * Every course on the site is a track: a lab page, a set of chapters, a
 * question bank and an exam paper. The registry is the one place that
 * says which tracks exist, what they are called and where they live, so
 * the catalog, the course page, the exam page and the service worker all
 * read the same list instead of each keeping its own.
 *
 * A track is data, not code. Adding one is a matter of adding an entry
 * here and the files it points at.
 */

/**
 * The tracks.
 *
 * `id`       the key used in URLs, in local storage and in the catalog
 * `title`    the name shown to a learner
 * `subject`  the one-line summary shown on the catalog card
 * `lab`      the page the track's exercises run on
 * `chapters` the module file that holds the chapter material
 * `quiz`     the course quiz bank in `course-quiz.js`
 * `exam`     the exam track key in `exams/cases.js`
 * `accent`   the colour the track uses in the catalog
 */
export const TRACKS = [
  {
    id: 'code',
    editor: 'solution.js',
    title: 'Code Lab',
    subject: 'HTML, CSS and JavaScript',
    lab: 'lab.html',
    chapters: 'lab-chapters.js',
    quiz: 'code',
    exam: 'code',
    accent: 'mint',
    summary: 'Build real pages in the browser. HTML for structure, CSS for layout, JavaScript for behaviour.'
  },
  {
    id: 'ai',
    editor: 'model.py',
    title: 'AI Lab',
    subject: 'Python, machine learning and system design',
    lab: 'ai-lab.html',
    chapters: 'ai-lab-chapters.js',
    quiz: 'ai',
    exam: 'ai',
    accent: 'violet',
    summary: 'Train, evaluate and ship a model. Python for the work, system design for the service around it.'
  },
  {
    id: 'ml-engineering',
    editor: 'train.py',
    title: 'ML Engineering Lab',
    subject: 'Fine-tuning, the MLOps pipeline and model deployment',
    lab: 'ml-engineering.html',
    chapters: 'ml-chapters.js',
    quiz: 'ml-engineering',
    exam: 'ml-engineering',
    accent: 'violet',
    summary: 'The training bench. Build the tensor machinery, fine-tune a model, orchestrate the pipeline and put it behind a service.'
  },
  {
    id: 'llm-engineering',
    editor: 'agent.py',
    title: 'LLM Engineering Lab',
    subject: 'The Claude API, embeddings, retrieval and agent loops',
    lab: 'llm-engineering.html',
    chapters: 'llm-chapters.js',
    quiz: 'llm-engineering',
    exam: 'llm-engineering',
    accent: 'violet',
    summary: 'The application bench. Call the Claude API, build the retrieval layer and write an agent loop that terminates.'
  },
  {
    id: 'circuits',
    editor: 'circuit.py',
    title: 'Circuits & Signals',
    subject: 'Electronics, logic and oscilloscope measurements',
    lab: 'circuits.html',
    chapters: 'circuits-chapters.js',
    quiz: 'circuits',
    exam: 'circuits',
    accent: 'amber',
    summary: 'Work with real circuits. Ohm’s law, filters, logic gates and what a scope trace is telling you.'
  },
  {
    id: 'systems',
    editor: 'notes.md',
    title: 'Systems Lab',
    subject: 'Networking, cloud usage, device support, defensive security and digital signals',
    lab: 'systems.html',
    chapters: 'systems-chapters.js',
    quiz: 'systems',
    exam: 'systems',
    accent: 'sky',
    summary: 'Keep systems running. Networks, cloud cost, hardware faults and the security work that protects them.'
  },
  {
    id: 'networking',
    editor: 'config.cli',
    title: 'Networking Lab',
    subject: 'CCNA routing, switching, services and troubleshooting',
    lab: 'networking.html',
    chapters: 'networking-chapters.js',
    quiz: 'networking',
    exam: 'networking',
    accent: 'teal',
    summary: 'The CCNA path. Layers, addressing, routing, switching, services, security and how to fault-find it.'
  },
  {
    id: 'support',
    editor: 'worklog.md',
    title: 'Device Support Lab',
    subject: 'A+ hardware, boot, storage, power and troubleshooting',
    lab: 'support.html',
    chapters: 'support-chapters.js',
    quiz: 'support',
    exam: 'support',
    accent: 'rose',
    summary: 'The A+ path. Hardware, firmware, storage, power, cabling and the diagnostic workflow that finds the fault.'
  },
  {
    id: 'sql',
    editor: 'query.sql',
    title: 'SQL Lab',
    subject: 'Queries, joins, aggregates and schema design',
    lab: 'sql.html',
    chapters: 'sql-chapters.js',
    quiz: 'sql',
    exam: 'sql',
    accent: 'sky',
    summary: 'Ask a database the right question. SELECT, joins, aggregation, subqueries and how to shape a schema.'
  },
  {
    id: 'typescript',
    editor: 'solution.ts',
    title: 'TypeScript Lab',
    subject: 'Types, interfaces, generics and safe application code',
    lab: 'typescript.html',
    chapters: 'typescript-chapters.js',
    quiz: 'typescript',
    exam: 'typescript',
    accent: 'sky',
    summary: 'JavaScript with a type system. Interfaces, unions, generics and the compiler settings that catch bugs early.'
  },
  {
    id: 'node',
    editor: 'server.js',
    title: 'Node.js Lab',
    subject: 'Server-side JavaScript, modules, HTTP and Express',
    lab: 'node.html',
    chapters: 'node-chapters.js',
    quiz: 'node',
    exam: 'node',
    accent: 'mint',
    summary: 'Run JavaScript on a server. Modules, the event loop, HTTP, Express and working with files and databases.'
  },
  {
    id: 'react',
    editor: 'component.tsx',
    title: 'React Lab',
    subject: 'Components, state, effects and modern React',
    lab: 'react.html',
    chapters: 'react-chapters.js',
    quiz: 'react',
    exam: 'react',
    accent: 'sky',
    summary: 'Build an interface out of components. State, effects, lists, forms and the hooks that manage them.'
  },
  {
    id: 'django',
    editor: 'views.py',
    title: 'Django Lab',
    subject: 'Models, views, templates, forms and the admin site',
    lab: 'django.html',
    chapters: 'django-chapters.js',
    quiz: 'django',
    exam: 'django',
    accent: 'mint',
    summary: 'Build a web application on a framework that does the plumbing. Models, views, URLs and the admin site.'
  },
  {
    id: 'devops',
    editor: 'pipeline.yaml',
    title: 'DevOps Lab',
    subject: 'Docker, Kubernetes, CI, Terraform, Ansible and the cloud',
    lab: 'devops.html',
    chapters: 'devops-chapters.js',
    quiz: 'devops',
    exam: 'devops',
    accent: 'violet',
    summary: 'Ship and run it. Containers, orchestration, pipelines, infrastructure as code and the three clouds.'
  },
  {
    id: 'python',
    editor: 'analysis.py',
    title: 'Python & Data Lab',
    subject: 'Python, NumPy, pandas, Matplotlib and machine learning',
    lab: 'python.html',
    chapters: 'python-chapters.js',
    quiz: 'python',
    exam: 'python',
    accent: 'violet',
    summary: 'The data workbench. Python for the analysis, NumPy and pandas for the numbers, Matplotlib for the picture.'
  },
  {
    id: 'mobile',
    editor: 'screen.swift',
    title: 'Mobile Lab',
    subject: 'Swift, Kotlin, Flutter and React Native',
    lab: 'mobile.html',
    chapters: 'mobile-chapters.js',
    quiz: 'mobile',
    exam: 'mobile',
    accent: 'amber',
    summary: 'Build for a phone in your hand. Swift and Kotlin natively, Flutter and React Native across both.'
  },
  {
    id: 'php',
    editor: 'index.php',
    title: 'PHP Lab',
    subject: 'PHP syntax, forms, sessions and databases',
    lab: 'php.html',
    chapters: 'php-chapters.js',
    quiz: 'php',
    exam: 'php',
    accent: 'mint',
    summary: 'The server-side language the web was built on. Syntax, superglobals, sessions and a MySQL round trip.'
  },
  {
    id: 'java',
    editor: 'Main.java',
    title: 'Java & Kotlin Lab',
    subject: 'Java classes, collections, streams and Kotlin syntax',
    lab: 'java.html',
    chapters: 'java-chapters.js',
    quiz: 'java',
    exam: 'java',
    accent: 'rose',
    summary: 'Strongly typed code on the JVM. Classes, collections, streams, and the Kotlin that replaced half of them.'
  },
  {
    id: 'systems-c',
    editor: 'main.c',
    title: 'C & C++ Lab',
    subject: 'Pointers, memory, structs, compilation and the standard library',
    lab: 'c.html',
    chapters: 'c-chapters.js',
    quiz: 'c',
    exam: 'c',
    accent: 'teal',
    summary: 'Close to the machine. Pointers, memory, structs, the compiler and what the standard library gives you.'
  },
  {
    id: 'frontend',
    editor: 'styles.css',
    title: 'Frontend Lab',
    subject: 'CSS frameworks, jQuery, Sass, Tailwind and browser APIs',
    lab: 'frontend.html',
    chapters: 'frontend-chapters.js',
    quiz: 'frontend',
    exam: 'frontend',
    accent: 'amber',
    summary: 'The front of the front end. Bootstrap, Tailwind, Sass, jQuery and the browser APIs underneath.'
  },
  {
    id: 'tooling',
    editor: 'script.sh',
    title: 'Tooling Lab',
    subject: 'Git, Bash, regex, testing, CI and the developer workflow',
    lab: 'tooling.html',
    chapters: 'tooling-chapters.js',
    quiz: 'tooling',
    exam: 'tooling',
    accent: 'sky',
    summary: 'The work around the work. Version control, the shell, regular expressions, testing and pipelines.'
  },
  {
    id: 'linux',
    editor: 'script.sh',
    title: 'Linux Lab',
    subject: 'Ubuntu, the shell, permissions, packages, services and the open source workflow',
    lab: 'linux.html',
    chapters: 'linux-chapters.js',
    quiz: 'linux',
    exam: 'linux',
    accent: 'amber',
    summary: 'The Linux path. The shell, the filesystem, permissions, packages, systemd, networking on the command line and keeping a server safe.'
  },
  {
    id: 'cloudflare',
    editor: 'worker.js',
    title: 'Cloudflare Lab',
    subject: 'Workers, Wrangler, KV, D1, R2, Durable Objects, caching, Zero Trust and DNS',
    lab: 'cloudflare.html',
    chapters: 'cloudflare-chapters.js',
    quiz: 'cloudflare',
    exam: 'cloudflare',
    accent: 'amber',
    summary: 'The edge bench. Run code on the edge, keep state in the products that own it, cache properly, secure the zone and ship it from a pipeline.'
  },
  {
    id: 'data-engineering',
    editor: 'pipeline.py',
    title: 'Data Engineering Lab',
    subject: 'Warehouses, pipelines, dbt, streaming, lakehouse and data quality',
    lab: 'data-engineering.html',
    chapters: 'data-engineering-chapters.js',
    quiz: 'data-engineering',
    exam: 'data-engineering',
    accent: 'sky',
    summary: 'The data bench. Land the raw files, model them, keep them fresh and prove the numbers are right.'
  },
  {
    id: 'cloud',
    editor: 'main.tf',
    title: 'Cloud Lab',
    subject: 'AWS, Azure and GCP: networking, identity, compute, storage, data and the bill',
    lab: 'cloud.html',
    chapters: 'cloud-chapters.js',
    quiz: 'cloud',
    exam: 'cloud',
    accent: 'amber',
    summary: 'The three clouds as one course. The network, the identity, the compute, the storage, the data and the bill, side by side.'
  },
  {
    id: 'kubernetes',
    editor: 'deployment.yaml',
    title: 'Kubernetes & Containers Lab',
    subject: 'Containers, workloads, configuration, storage, scheduling and operations',
    lab: 'kubernetes.html',
    chapters: 'kubernetes-chapters.js',
    quiz: 'kubernetes',
    exam: 'kubernetes',
    accent: 'teal',
    summary: 'The cluster bench. Build the image, describe the workload, schedule it, configure it and run it day to day.'
  },
  {
    id: 'security',
    editor: 'response.py',
    title: 'Cybersecurity Lab',
    subject: 'Threats, cryptography, access control, network defence, endpoints and response',
    lab: 'security.html',
    chapters: 'security-chapters.js',
    quiz: 'security',
    exam: 'security',
    accent: 'rose',
    summary: 'The defensive bench. Know the attack, know the control, and know what to do when it happens anyway.'
  }
];

/** The track ids, in catalog order. */
export const TRACK_IDS = TRACKS.map(track => track.id);

/**
 * Find one track by its id.
 *
 * Returns null for an unknown id rather than throwing, so a stale URL
 * cannot break a page.
 */
export function trackById(id) {
  const key = String(id || '');
  return TRACKS.find(track => track.id === key) || null;
}

/**
 * The tracks that appear on the catalog page.
 *
 * The first four are the original workbenches and are shown first; the
 * rest follow in the order they were declared.
 */
export function catalogTracks() {
  return TRACKS;
}
