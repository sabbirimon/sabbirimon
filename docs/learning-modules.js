// Shared chapter placement for the catalog and four interactive workbenches.
export const levels = ['Foundation', 'Intermediate', 'Advanced'];
const curriculum = {
  code: [
    ['Web fundamentals', ['Markup basics','Styling basics','Logic basics']],
    ['HTML & accessible forms', ['HTML · Elements','HTML · Structure'], ['HTML · Forms','HTML · Semantic HTML','HTML · Tables & media'], ['HTML · Form engineering']],
    ['CSS & layout', ['CSS · Selectors','CSS · Properties','CSS · Box Model'], ['CSS · Layout','CSS · Flexbox','CSS · Grid']],
    ['JavaScript', ['JavaScript · The Basics','JavaScript · Variables & types','JavaScript · Operators','JavaScript · Strings'], ['JavaScript · Arrays','JavaScript · Objects','JavaScript · Functions'], ['JavaScript · Conditions & loops','JavaScript · The DOM','JavaScript · Events','JavaScript · Timers & storage','JavaScript · Error handling']],
    ['Web projects', [], ['Challenges · Freeform']],
    ['Quiz & Q&A', [], ['JavaScript · Quiz']]
  ],
  ai: [
    ['Python & model fundamentals', ['Python practice studio'], ['Python for models']],
    ['Data & APIs', ['Working with data'], ['Working with APIs']],
    ['Model quality & safety', [], ['AI safety'], ['Model evaluation studio']],
    ['AI systems', [], ['System design']]
  ],
  circuits: [
    ['Circuit fundamentals', ['Voltage, current and resistance','Kirchhoff’s laws','The voltage divider']],
    ['Analog electronics', ['Diodes and rectification','LEDs and light'], ['Capacitors and the RC circuit','Inductors and the RL circuit','RLC, resonance and filters'], ['Analog measurement bench']],
    ['Digital electronics', ['Digital logic and gates'], ['Combinational design','Sequential logic']],
    ['Signal measurement', [], ['Signals in the real world']]
  ],
  systems: [
    ['Networks & support', ['Networking · CCNA foundations','Device support · A+ foundations']],
    ['Cloud & service design', ['Cloud usage'], ['System design'], ['Capacity engineering']],
    ['Security operations', [], ['Defensive cybersecurity']],
    ['Signals & computing', ['Electronics'], ['Digital signals','Model evaluation']]
  ]
};

/**
 * The modules for the tracks that read their own data file.
 *
 * The first band is the foundation, the second is the working material
 * and the third is the advanced part. A chapter that is not listed here
 * still browses: it lands in Additional studies until an editor assigns
 * it a level.
 */
const trackModules = {
  linux: [
    ['Getting on the machine', ['Linux · What Linux is'], ['Linux · The shell']],
    ['Files, users and packages', ['Linux · Files and permissions', 'Linux · Users and groups', 'Linux · Packages']],
    ['Running services', ['Linux · Processes and services', 'Linux · Networking'], ['Linux · Storage', 'Linux · Staying safe', 'Linux · The shell in earnest']]
  ],
  networking: [
    ['The protocol stack', ['Networking · The protocol stack', 'Networking · IP addressing']],
    ['Routing and switching', ['Networking · Routing', 'Networking · Switching'], ['Networking · Network services']],
    ['Securing the network', ['Networking · Security', 'Networking · Security · Security'], ['Networking · Wireless', 'Networking · Troubleshooting', 'Networking · IPv6', 'Networking · Packet Tracer and Wireshark', 'Networking · Containerlab']],
    ['The cloud network', ['Networking · AWS VPC', 'Networking · The February 2027 blueprint']]
  ],
  support: [
    ['The toolkit', ['Device support · The toolkit', 'Device support · Booting and firmware']],
    ['On the bench', ['Device support · Power and cooling', 'Device support · Storage and memory', 'Device support · Memory', 'Device support · Cabling and networking basics'], ['Device support · Displays and printers', 'Device support · Mobile and laptops']],
    ['The diagnostic workflow', ['Device support · The tools on the bench'], ['Device support · The diagnostic workflow']]
  ],
  sql: [
    ['Foundations', ['PostgreSQL']],
    ['Working with data', ['MySQL', 'Queries and filters', 'Joins'], ['Aggregation', 'Subqueries, CTEs and views', 'Data services · Metadata storage', 'Data services · Permanent object keys', 'Data services · Authentication', 'Data services · Watching for changes']],
    ['Advanced', ['Transactions and locking', 'Replication', 'Schema design', 'Performance and the plan', 'Data services · Merkle tree state', 'Data services · Comparing two trees']]
  ],
  typescript: [
    ['Foundations', ['TypeScript · Basics', 'TypeScript · Types']],
    ['Working with types', ['TypeScript · Generics', 'TypeScript · Functions'], ['TypeScript · Classes', 'TypeScript · Modules']],
    ['Advanced', ['TypeScript · Async']]
  ],
  node: [
    ['Foundations', ['Node.js', 'Node.js · node_modules']],
    ['Working on the server', ['Building an ORM', 'Building a web framework', 'Algorithms'], ['Full stack']],
    ['Advanced', ['Go', 'Go · Docker-Go-Labs', 'Go · Framework Labs', 'Go · Go gRPC Labs', 'Go · VM-LaunchPad']]
  ],
  react: [
    ['Foundations', ['React · Components', 'React · JSX', 'React · Props']],
    ['Working with React', ['React · State', 'React · Events', 'React · Conditional Rendering', 'React · Lists'], ['React · Forms', 'React · Lifecycle', 'React · Hooks']],
    ['Advanced', ['React · Styling', 'React · State Management']]
  ],
  django: [
    ['Foundations', ['Django · Setup', 'Django · Apps', 'Django · Models']],
    ['Working with Django', ['Django · ORM', 'Django · Views', 'Django · Templates', 'Django · URLs'], ['Django · Forms', 'Django · Middleware']],
    ['Advanced', ['Django · Admin', 'Django · Testing', 'Django · REST framework']]
  ],
  devops: [
    ['Foundations', ['Containers', 'Containers · Docker in Action', 'Containers · Docker Deep Dive']],
    ['Working with delivery', ['CI/CD', 'Automation', 'Secrets', 'Infrastructure as code'], ['Orchestration', 'Kubernetes', 'Custom', 'Custom · Group01']],
    ['Advanced', ['Kubernetes · old_labs', 'Kubernetes · Old Labs', 'Kubernetes · Configuration, Secrets & Runtime Settings', 'Kubernetes · Labels, Namespaces & Access Boundaries', 'Kubernetes · Scheduling & Workload Placement', 'Kubernetes · kubernetes Workload Fundamentals And Lifecycle', 'Custom · Docker', 'Custom · Kubernetes'], ['Observability', 'Observability · Distributed Log collecting', 'Observability · Grafana Git Sync', 'Observability · K8s-monitoring-grafana', 'Observability · Loki Labs', 'Observability · Prometheus Labs', 'Observability · Tempo for K8s', 'Networking', 'AWS and the VPC simulator', 'Operations', 'Operations · Container-snapshoot-labs', 'Cloud', 'Cloud · XGBoost', 'Cloud · A VPC from scratch', 'Cloud · Public and private subnets', 'Cloud · A bastion server', 'Cloud · Reaching a private instance', 'Cloud · A database in a private subnet', 'Cloud · A three-tier network', 'Cloud · Peering two networks', 'Cloud · Running a service under systemd', 'Cloud · Running an application under systemd', 'System design', 'System design · Design Problems', 'System design · Introduction', 'System design · Merkle tree file sync', 'Data services']]
  ],
  python: [
    ['Foundations', ['Python · Basics', 'Python · Strings', 'Python · Booleans']],
    ['Working with the language', ['Python · Conditionals', 'Python · Loops', 'Python · Lists', 'Python · Dictionaries'], ['Python · Functions', 'Python · Modules', 'Python · Classes and objects', 'Python · Files']],
    ['Advanced', ['Data · NumPy', 'Data · pandas', 'Data · Matplotlib', 'gRPC']]
  ],
  mobile: [
    ['Foundations', ['Mobile · Swift basics', 'Mobile · Swift concurrency']],
    ['Working with apps', ['Mobile · SwiftUI', 'Mobile · Android', 'Mobile · Android architecture', 'Mobile · Flutter'], ['Mobile · Flutter in depth', 'Mobile · Layout and devices', 'Mobile · Data and the network']],
    ['Advanced', ['Mobile · React Native', 'Mobile · React Native in depth', 'Mobile · Testing and release']]
  ],
  php: [
    ['Foundations', ['PHP · Basics', 'PHP · Control flow', 'PHP · Loops']],
    ['Working with PHP', ['PHP · Arrays', 'PHP · Functions', 'PHP · Superglobals'], ['PHP · Sessions and cookies', 'PHP · Files', 'PHP · JSON and dates']],
    ['Advanced', ['PHP · Databases', 'PHP · Object oriented PHP']]
  ],
  java: [
    ['Foundations', ['Java · Basics', 'Java · Control flow', 'Java · Loops']],
    ['Working with Java', ['Java · Arrays and lists', 'Java · Methods', 'Java · Classes', 'Java · Exceptions'], ['Java · Collections', 'Java · Strings', 'Java · Files']],
    ['Advanced', ['Java · Generics', 'Kotlin · Basics']]
  ],
  'systems-c': [
    ['Foundations', ['C · Basics']],
    ['Working with C', ['C · Arrays and strings', 'C · Pointers']],
    ['Advanced', ['C · Structs', 'C · Memory', 'C++ · Basics']]
  ],
  frontend: [
    ['Foundations', ['Frontend · Modern CSS', 'Frontend · Forms']],
    ['Working on the front end', ['Frontend · Sass', 'Frontend · Bootstrap', 'Frontend · Tailwind']],
    ['Advanced', ['Frontend · jQuery', 'Frontend · Browser APIs', 'Frontend · Build tools']]
  ],
  tooling: [
    ['Foundations', ['Tooling · The shell', 'Tooling · Version control']],
    ['Working with code', ['Tooling · Regular expressions'], ['Tooling · Testing', 'bashTesting']],
    ['Advanced', ['Tooling · Pipelines']]
  ],
  'ml-engineering': [
    ['Training a model', ['AI engineering', 'AI engineering · Minitorch Labs']],
    ['The MLOps pipeline', ['MLOps', 'MLOps · Airflow Labs', 'MLOps · Data Engineering'], ['MLOps · Docker For MlOps', 'MLOps · Docker and Containerization'], ['MLOps · MLOps Deployment Strategies', 'MLOps · MLflow Labs']]
  ],
  'llm-engineering': [
    ['The Claude API', ['LLMOps', 'Claude']],
    ['Retrieval and the Claude API', ['Embeddings'], ['Claude architecture']],
    ['Agents', ['Claude Code', 'Agents']]
  ],
  cloudflare: [
    ['The edge runtime', ['Cloudflare · Workers', 'Cloudflare · Configuration'], ['Cloudflare · Wrangler']],
    ['State on the edge', ['Cloudflare · Workers KV', 'Cloudflare · D1'], ['Cloudflare · R2', 'Cloudflare · Durable Objects']],
    ['Serving and securing', ['Cloudflare · CDN & caching', 'Cloudflare · DNS & the zone'], ['Cloudflare · Edge security', 'Cloudflare · Zero Trust', 'Cloudflare · Shipping it']]
  ],
  'data-engineering': [
    ['Storing the data', ['Data Engineering · Warehousing'], ['Data Engineering · Transformation']],
    ['Moving the data', [], ['Data Engineering · Pipelines', 'Data Engineering · Streaming']],
    ['Keeping it honest', [], ['Data Engineering · Operations']]
  ],
  cloud: [
    ['The shared ground', [], ['Cloud · Networking']],
    ['Identity and compute', ['Cloud · Identity'], ['Cloud · Compute']],
    ['Data and the bill', ['Cloud · Storage', 'Cloud · Data'], ['Cloud · Operations']]
  ],
  kubernetes: [
    ['The container', ['Kubernetes · Containers'], ['Kubernetes · Workloads']],
    ['Configuration and storage', [], ['Kubernetes · Configuration', 'Kubernetes · Storage']],
    ['Scheduling and operations', [], ['Kubernetes · Scheduling', 'Kubernetes · Operations']]
  ],
  security: [
    ['Threats and cryptography', [], ['Security · Threats', 'Security · Cryptography', 'Security · Data']],
    ['Access control', ['Security · Access'], []],
    ['Defence and response', ['Security · Network'], ['Security · Endpoint', 'Security · Response']]
  ]
};

export function chapterPlacement(track, chapter) {
  for (const [module, ...bands] of curriculum[track] || []) {
    const index = bands.findIndex(chapters => chapters.includes(chapter));
    if (index >= 0) return {module, level:levels[index]};
  }
  for (const [module, ...bands] of trackModules[track] || []) {
    const index = bands.findIndex(chapters => chapters.includes(chapter));
    if (index >= 0) return {module, level:levels[index]};
  }
  // Newly authored material stays browsable before an editor assigns it a level.
  return {module:'Additional studies', level:'Unclassified'};
}

export function orderedChapters(track, chapters) {
  const modules = [...(curriculum[track] || []), ...(trackModules[track] || [])];
  const sequence = modules.flatMap(([, ...bands]) => bands.flat());
  const present = new Set(chapters);
  return [...new Set([...sequence.filter(name => present.has(name)), ...chapters])];
}

export function courseModules(track, chapters) {
  const available = new Set(chapters.map(chapter => chapterPlacement(track, chapter).module));
  const named = (curriculum[track] || []).map(([name]) => name)
    .concat((trackModules[track] || []).map(([name]) => name));
  return [...named, 'Additional studies'].filter(name => available.has(name));
}

/**
 * The modules of a course, in the order the curriculum teaches them.
 *
 * Unlike `courseModules`, this does not depend on which chapters happen
 * to be present. The gate uses it, because the order is what decides
 * which module is the free one: the first module in the list is the one
 * every reader gets.
 */
export function moduleOrder(track) {
  return (curriculum[track] || []).map(([name]) => name)
    .concat((trackModules[track] || []).map(([name]) => name));
}
