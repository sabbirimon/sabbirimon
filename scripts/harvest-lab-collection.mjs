/**
 * Harvest the lab collection into course exercises.
 *
 * The labs are markdown documents. Each one explains a task, gives the
 * commands that do it, and states the outcome. That is exactly the
 * shape of a lab exercise, so each document becomes one exercise whose
 * checker looks for the commands the document names.
 *
 * The source is read-only. Everything written here goes into the
 * track data files, which are the files the site actually loads.
 *
 * Run: node scripts/harvest-lab-collection.mjs [source-directory]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// The folder the collection is read from. The first argument that is
// not a flag names the folder, so the script can be run with flags of
// its own.
const SOURCE = process.argv.slice(2).find(arg => !arg.startsWith('--'))
  || path.join(process.env.HOME || '', 'Downloads', 'poridhi-labs-main', 'Poridhi Labs');

const docs = new URL('../docs/', import.meta.url);
const dataDir = new URL('data/', docs);

/**
 * Which lab category becomes which track, and what its chapters are
 * called on the site.
 *
 * The name of the category in the collection is not the name a learner
 * sees, and the chapters come from the catalog file where one exists,
 * because that file already groups the labs into modules.
 */
const CATEGORIES = {
  // Containers and orchestration
  'Kubernetes Labs': { track: 'devops', prefix: 'k8s', course: 'Kubernetes' },
  'Kubernetes Tasks': { track: 'devops', prefix: 'k8stask', course: 'Kubernetes' },
  'Kubernetes Kustomize Labs': { track: 'devops', prefix: 'kustomize', course: 'Kubernetes' },
  'kubernetes with new cloud': { track: 'devops', prefix: 'k8scloud', course: 'Kubernetes' },
  'Kubernetes Microservices': { track: 'devops', prefix: 'k8smicro', course: 'Kubernetes' },
  'K8s Ingress & Gateway Labs': { track: 'devops', prefix: 'k8singress', course: 'Kubernetes' },
  'K3S in AWS Labs': { track: 'devops', prefix: 'k3s', course: 'Kubernetes' },
  'Helm Labs': { track: 'devops', prefix: 'helm', course: 'Kubernetes' },
  'Nomad Labs': { track: 'devops', prefix: 'nomad', course: 'Orchestration' },
  'Containerd Labs': { track: 'devops', prefix: 'containerd', course: 'Containers' },
  'Docker Labs (New)': { track: 'devops', prefix: 'docker', course: 'Containers' },
  'Docker Labs': { track: 'devops', prefix: 'dockerold', course: 'Containers' },
  'Dockyard Project Labs': { track: 'devops', prefix: 'dockyard', course: 'Containers' },

  // Infrastructure as code
  'Terraform Labs': { track: 'devops', prefix: 'terraform', course: 'Infrastructure as code' },
  'Pulumi Labs': { track: 'devops', prefix: 'pulumi', course: 'Infrastructure as code' },
  'Vault Labs': { track: 'devops', prefix: 'vault', course: 'Secrets' },

  // Automation and delivery
  'Ansible Labs': { track: 'devops', prefix: 'ansible', course: 'Automation' },
  'ArgoCD Labs': { track: 'devops', prefix: 'argocd', course: 'CI/CD' },
  'Jenkins Labs': { track: 'devops', prefix: 'jenkins', course: 'CI/CD' },
  'Github Action Labs': { track: 'devops', prefix: 'ghactions', course: 'CI/CD' },
  'CRIU-Checkpoint-restoring-labs': { track: 'devops', prefix: 'criu', course: 'Operations' },
  'VxLAN Labs': { track: 'devops', prefix: 'vxlan', course: 'Networking' },

  // Observability
  'Observability and Monitoring': { track: 'devops', prefix: 'observability', course: 'Observability' },
  'Monitoring': { track: 'devops', prefix: 'monitoring', course: 'Observability' },

  // Cloud
  'AWS networking lab': { track: 'devops', prefix: 'awsnet', course: 'Cloud' },
  'AWS EKS Labs': { track: 'devops', prefix: 'awseks', course: 'Cloud' },
  'AWS IAM Labs': { track: 'devops', prefix: 'awssiam', course: 'Cloud' },
  'AWS Lambda Labs': { track: 'devops', prefix: 'awslambda', course: 'Cloud' },
  'AWS Lambda function': { track: 'devops', prefix: 'awslambdafn', course: 'Cloud' },
  'AWS LoadBalancer Labs': { track: 'devops', prefix: 'awslb', course: 'Cloud' },
  'AWS Transit Gateway Labs': { track: 'devops', prefix: 'awstgw', course: 'Cloud' },
  'AWS Client VPN': { track: 'devops', prefix: 'awsvpn', course: 'Cloud' },
  'K3s Ray Cluster on AWS': { track: 'devops', prefix: 'ray', course: 'Cloud' },
  'System Design Labs Using AWS': { track: 'devops', prefix: 'sysdesignaws', course: 'System design' },

  // Data services
  'Redis Labs': { track: 'devops', prefix: 'redis', course: 'Data services' },
  'Redis Distributed Cache': { track: 'devops', prefix: 'rediscache', course: 'Data services' },
  'Redis From Scratch': { track: 'devops', prefix: 'redisscratch', course: 'Data services' },
  'Kafka Labs': { track: 'devops', prefix: 'kafka', course: 'Data services' },
  'RabbitMQ Labs': { track: 'devops', prefix: 'rabbitmq', course: 'Data services' },
  'Spark Labs': { track: 'devops', prefix: 'spark', course: 'Data services' },
  'Temporal Labs': { track: 'devops', prefix: 'temporal', course: 'Data services' },
  'Go Temporal Labs': { track: 'devops', prefix: 'gotemporal', course: 'Data services' },
  'Socket Labs': { track: 'devops', prefix: 'socketlabs', course: 'Networking' },
  'Rate Limiting Labs': { track: 'devops', prefix: 'ratelimit', course: 'Networking' },
  'MiniNet': { track: 'devops', prefix: 'mininet', course: 'Networking' },

  // Linux and the shell
  'Linux Labs': { track: 'tooling', prefix: 'linux', course: 'Linux' },
  'Bash Script Labs': { track: 'tooling', prefix: 'bash', course: 'Shell' },
  'Systemd Labs': { track: 'tooling', prefix: 'systemd', course: 'Linux' },
  'SSH Labs': { track: 'tooling', prefix: 'ssh', course: 'Linux' },
  'SSH Tunnel Labs': { track: 'tooling', prefix: 'sshtunnel', course: 'Linux' },

  // Languages and frameworks
  'NodeJS Labs': { track: 'node', prefix: 'node', course: 'Node.js' },
  'Golang Labs': { track: 'node', prefix: 'go', course: 'Go' },
  'gRPC Labs (Python)': { track: 'python', prefix: 'grpcpy', course: 'gRPC' },
  'Building an ORM': { track: 'node', prefix: 'orm', course: 'Building an ORM' },
  'Building an Web Framework': { track: 'node', prefix: 'webframework', course: 'Building a web framework' },
  'Merkle Tree labs': { track: 'node', prefix: 'merkle', course: 'Algorithms' },
  'Full-stack-app': { track: 'node', prefix: 'fullstack', course: 'Full stack' },
  'Strapi': { track: 'node', prefix: 'strapi', course: 'Full stack' },

  // Databases
  'PostgreSQL labs': { track: 'sql', prefix: 'postgres', course: 'PostgreSQL' },
  'MySQL-Lab': { track: 'sql', prefix: 'mysql', course: 'MySQL' },
  'DB Replication': { track: 'sql', prefix: 'replication', course: 'Replication' },
  'Metadata Service For File Sync': { track: 'sql', prefix: 'metadatasync', course: 'Data services' },

  // Networking and security
  'Security Labs': { track: 'networking', prefix: 'security', course: 'Networking · Security' },
  'CN Fundamentals': { track: 'networking', prefix: 'cnetwork', course: 'Networking · The protocol stack' },
  'Dynamic BGP VPN with IPsec': { track: 'networking', prefix: 'bgpipsec', course: 'Networking · Routing' },

  // AI and machine learning. The training half belongs to the ML bench
  // and the application half to the LLM bench.
  'AI-Engineering': { track: 'ml-engineering', prefix: 'aieng', course: 'AI engineering' },
  'MLOps Lab': { track: 'ml-engineering', prefix: 'mlops', course: 'MLOps' },
  'MLOps-e2e': { track: 'ml-engineering', prefix: 'mlopse2e', course: 'MLOps' },
  'LLMOps Labs': { track: 'llm-engineering', prefix: 'llmops', course: 'LLMOps' },
  'Field_Nation_mlops_embedding_Labs': { track: 'llm-engineering', prefix: 'embeddings', course: 'Embeddings' },
  'Claude Labs': { track: 'llm-engineering', prefix: 'claude', course: 'Claude' },
  'Claude Code Labs': { track: 'llm-engineering', prefix: 'claudecode', course: 'Claude Code' },
  'Claude Certified Architect Labs': { track: 'llm-engineering', prefix: 'claudearch', course: 'Claude architecture' },
  'Harness Agent Labs': { track: 'llm-engineering', prefix: 'harnessagent', course: 'Agents' },
  'Tensorcode Labs': { track: 'llm-engineering', prefix: 'tensorcode', course: 'Agents' },

  // System design
  'System Design Labs': { track: 'devops', prefix: 'sysdesign', course: 'System design' },
  'E-commerce Microservices Docs': { track: 'devops', prefix: 'ecom', course: 'System design' },
  'Custom Labs': { track: 'devops', prefix: 'custom', course: 'Custom' },
  'Hackathon Docs': { track: 'devops', prefix: 'hackathon', course: 'Custom' },
  'Lab Instruction': { track: 'devops', prefix: 'labinstruction', course: 'Custom' },
  'Link3 Puku-CLI Labs': { track: 'devops', prefix: 'link3', course: 'Custom' },
  'Puku-CLI Labs': { track: 'devops', prefix: 'pukucli', course: 'Custom' }
};

/**
 * The module folder names, for the categories whose labs are grouped
 * into modules.
 *
 * The folder names are numbered and shortened, so the name the site
 * shows is written out here. A folder that is not listed keeps its
 * own name.
 */
const MODULE_NAMES = {
  '01. Installation and HCL Basics': 'HCL basics',
  '02. Update and Destroy Infra': 'Updating and destroying',
  '03. Providers in Terraform': 'Providers',
  '04. Input Variables and Variable Blocks': 'Input variables',
  '05. Using variables in terraform': 'Using variables',
  '06. Resource Dependencies and Interpolation in Terraform': 'Dependencies and interpolation',
  '07. Output variables in terraform': 'Output variables',
  '08. Understanding terraform states': 'Understanding state',
  '09. Managing Terraform State': 'Managing state',
  '10. Exploring Terraform Commands': 'Terraform commands',
  '11. Lifecycles Rules in Terraform': 'Lifecycle rules',
  '12. Datasources in terraform': 'Data sources',
  '13. Meta-Arguments (Count and ForEach) in Terraform': 'Count and for_each',
  '14. Creating an S3 Bucket in AWS with Terraform': 'A bucket in AWS',
  '15. IAM Role and Policy in AWS with Terraform': 'Roles and policies',
  '16. Remote state and backend and state command': 'Remote state',
  '17. Deploying an EC2 Instance on AWS using Terraform': 'A machine in AWS',
  '18. Terraform provisioners': 'Provisioners',
  '19. Terraform import': 'Import',
  '20. Terraform taints': 'Taints',
  '21. Debugging in terraform': 'Debugging',
  '22. Terraform Modules with the Local Provider': 'Modules',
  '23. Multi-Environment Infrastructure with Terraform Modules': 'Environments',
  '24. AWS Network Infrastructure Using Terraform Registry Modules': 'Registry modules',
  '25. Exploring and Using Terraform Built-In Functions': 'Built-in functions',
  '26. Securing Private Subnet Access with a Bastion Server in a VPC with Terraform': 'A bastion server',
  '27. AWS 3-tier architecture': 'Three-tier architecture',
  '28. VPC peering': 'VPC peering',
  '29. Automating AWS VPC Deployment with EC2 using GitHub Actions and Terraform Cloud': 'Automation',
  '30. ALB using terraform': 'A load balancer',
  '31. Autoscaling using terraform': 'Autoscaling',
  '32. Deploying a Simple AWS Lambda Function Using Terraform': 'A function',
  '33. Terraform s3 Backend With DynamoDB Locking': 'Locked remote state',

  /*
   * The folders that hold the networking and security labs. Their names
   * are the names of the source folders, which say nothing to a reader
   * of the course, so each one is filed under the chapter that teaches
   * the same subject.
   */
  'DOM XSS Labs': 'Security',
  'Kubernetes Cluster Exploitation': 'Security',
  'Others': 'Security',
  'Pre Security Module': 'Security',
  'Reflected XSS Labs': 'Security',
  'Stored XSS Labs': 'Security',

  /*
   * The CN Fundamentals labs are numbered folders with no name of their
   * own, so each one is filed by the subject it teaches.
   */
  'Lab 01': 'Switching',
  'Lab 02': 'Switching',
  'Lab 03': 'Switching',
  'Lab 04': 'Switching',
  'Lab 05': 'IP addressing',
  'Lab 06': 'Switching',
  'Lab 07': 'IP addressing',
  'Lab 08': 'Containerlab'
};

/** The words a learner must use in their answer for a rule to pass. */
const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'have', 'has', 'are', 'was',
  'will', 'you', 'your', 'into', 'when', 'then', 'than', 'them', 'they', 'their',
  'there', 'here', 'what', 'which', 'while', 'would', 'could', 'should', 'about',
  'each', 'other', 'some', 'such', 'only', 'also', 'both', 'more', 'most', 'over',
  'under', 'after', 'before', 'between', 'during', 'using', 'use', 'used', 'make',
  'made', 'take', 'takes', 'need', 'needs', 'want', 'give', 'gives', 'let', 'run',
  'runs', 'get', 'gets', 'set', 'sets', 'put', 'puts', 'does', 'did', 'done'
]);

/** The markdown files that are indexes rather than labs. */
/**
 * The markdown files that are indexes rather than labs.
 *
 * A README is only skipped when it sits at the top of a category. In
 * a lab folder the README is the lab itself.
 */
const SKIP = /catalog|contributing|license/i;

/**
 * Read a lab document.
 *
 * The documents are markdown with fenced code blocks. The parts that
 * matter are the headings, the commands and the prose.
 */
function readLab(file) {
  const text = fs.readFileSync(file, 'utf8');
  const lines = text.split('\n');
  const commands = [];
  const headings = [];
  const paragraphs = [];
  let inCode = false;
  let code = [];

  for (const line of lines) {
    if (/^```/.test(line)) {
      if (inCode) {
        commands.push(code.join('\n'));
        code = [];
      }
      inCode = !inCode;
      continue;
    }
    if (inCode) { code.push(line); continue; }
    const heading = line.match(/^(#{1,4})\s+(.+?)\s*$/);
    if (heading) { headings.push(heading[2]); continue; }
    const paragraph = line.trim();
    if (paragraph && !paragraph.startsWith('![') && !paragraph.startsWith('|')) {
      paragraphs.push(paragraph);
    }
  }
  return { commands: commands.filter(c => c.trim()), headings, paragraphs };
}

/**
 * The commands a learner has to write.
 *
 * Only the commands that change something are worth checking. A
 * command that just prints something is not the answer to the task.
 */
function usefulCommands(commands) {
  const useful = [];
  for (const block of commands) {
    for (const line of block.split('\n')) {
      const command = cleanCommand(line);
      if (!command) continue;
      // A command that only reads the state is not the task.
      if (/^(kubectl\s+(get|describe|logs|top|version|api-resources|explain|cluster-info)\b)/.test(command)) continue;
      if (command.length < 6) continue;
      // A bare English word is a label in the script, not a command.
      // "Configuration" and "Verify installation" are prose; only a
      // word that names a program can be the answer to the task.
      if (!/^[a-z][\w.-]*(\s|$)/.test(command)) continue;
      if (!/[a-z]/.test(command.split(/\s+/)[0])) continue;
      useful.push(command);
    }
  }
  return useful;
}

/**
 * One line of a code block, turned into a command.
 *
 * The documents carry the shell prompt in the line, and they carry
 * the output of a command in the same block as the command. The prompt
 * is taken off and the output is left out, so that what is checked is
 * the command and not the machine it was typed on.
 */
function cleanCommand(line) {
  let text = line.trim();
  if (!text) return '';

  // A shell comment. The documents are full of them, and they are prose
  // ("# Create the main directory structure"), never the answer. This
  // has to be checked before the prompt is taken off, because a prompt
  // line can also carry a comment after it.
  if (text.startsWith('#')) return '';

  // The prompt. A line that starts with a user and a host is a command
  // that was typed, so the prompt is taken off the front of it.
  text = text.replace(/^[\w.-]+@[\w.-]+[:~][^\s]*\s*[#$]\s*/, '');
  // The prompt on its own line, with the command on the next one.
  text = text.replace(/^[#$]\s+/, '');
  if (text.startsWith('#')) return '';
  if (/^\$/.test(text)) text = text.replace(/^\$\s*/, '');

  // The output of a command. A line that carries no command of its
  // own, but holds the drawing of a folder tree, is not a command.
  if (/[│├└─]/.test(text)) return '';
  // A line of output rather than a command.
  if (/^(total\s|drwx|-rw-|[-rwx]{3}[-rwx]{3}\s)/.test(text)) return '';
  // A table of output.
  if (/^[+\-=]{10,}$/.test(text)) return '';

  return text.trim();
}

/**
 * The words the answer must contain.
 *
 * They come from the commands themselves, because the commands are
 * what the task is really about.
 *
 * Only tokens that look like command syntax are taken. A flag, a
 * subcommand, a path or a value is a thing the learner typed. An
 * English word is not: the checker strips comments, so a rule that
 * asks for a word of English prose can never be satisfied.
 */
function keywords(commands) {
  const found = new Set();
  for (const command of commands) {
    // Only the first word of a line is the command itself. The words
    // after it are its arguments, and they are checked by the pattern
    // rules rather than one word at a time.
    const parts = command.split(/\s+/);
    const commandWord = tokenWord(parts[0] || '');
    for (const token of [commandWord, ...parts.slice(1)]) {
      const word = tokenWord(token);
      if (!word) continue;
      if (word.length < 4) continue;
      if (STOP_WORDS.has(word.toLowerCase())) continue;
      if (/^https?:/.test(word)) continue;
      // A flag, a path, a key=value pair or a dotted name is syntax.
      const looksLikeSyntax = /^--?[A-Za-z][\w-]*$/.test(word)
        || /^[\w.-]*\/[\w./-]+$/.test(word)
        || /^[A-Za-z][\w.-]*=/.test(word)
        || /^[A-Za-z][\w.-]*\.[A-Za-z][\w.-]*$/.test(word)
        || /^[A-Z][A-Z0-9_]{2,}$/.test(word);
      if (!looksLikeSyntax) continue;
      found.add(word);
    }
  }
  return [...found].slice(0, 12);
}

/**
 * One word out of a token of a command.
 *
 * A token is the piece between two spaces, so it can hold the name of a
 * call and what the call is given: `bytes(1024);` is one token. Taking
 * the brackets off that token glues the name to its argument and gives
 * `bytes1024;`, which is a word no answer can ever contain. The name is
 * taken on its own here, and the punctuation that follows it is dropped.
 */
function tokenWord(token) {
  let text = String(token || '');
  // The name of a call: the run of word characters before the first
  // bracket or parenthesis.
  const name = /^[\w.$@]+/.exec(text);
  if (name) text = name[0];
  else text = text.replace(/[^\w.$@-]/g, '');
  return text;
}

/** A name that is safe to use in an id and in a link. */
function slug(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60);
}

/**
 * The title of a lab.
 *
 * The first heading is the title, unless it is a placeholder.
 */
function labTitle(headings, fallback) {
  for (const heading of headings) {
    if (heading.length > 3 && heading.length < 120) {
      return heading.replace(/^\[NOT DONE\]\s*/i, '').trim();
    }
  }
  return fallback.replace(/[-_]/g, ' ').trim();
}

/** The prose that explains the task, as one paragraph. */
function labBrief(paragraphs, title) {
  const usable = paragraphs.filter(paragraph => {
    if (paragraph.length < 40 || paragraph.length > 700) return false;
    if (paragraph.startsWith('!')) return false;
    if (isCodeLike(paragraph)) return false;
    if (isFiller(paragraph)) return false;
    return true;
  });

  if (usable.length) {
    return usable[0].replace(/\s+/g, ' ').trim();
  }

  // No paragraph long enough, so the shorter sentences are joined.
  const sentences = paragraphs
    .filter(paragraph => paragraph.length > 25 && paragraph.length < 300 && !isCodeLike(paragraph) && !isFiller(paragraph))
    .slice(0, 3)
    .map(paragraph => paragraph.replace(/\s+/g, ' ').trim());
  if (sentences.length) return sentences.join(' ');
  return 'Complete the ' + title + ' task and show the result.';
}

/**
 * Whether a line of a document is really code.
 *
 * Some documents put a block of code outside a fence, so the lines are
 * checked before one of them is used as the brief.
 */
function isCodeLike(text) {
  if (/[│├└─]/.test(text)) return true;
  if (/^(const|let|var|function|class|import|export|require|return|if|for|while)\b/.test(text)) return true;
  if (/[{};]\s*$/.test(text) && /[()=]/.test(text)) return true;
  if (/^\s*[\w.-]+:\s/.test(text) && text.includes('\n') === false && /[a-z]+:\s*[^\s:]+/i.test(text) && !/\s\w+\s/.test(text)) return true;
  if (/^[\w.-]+\/[^\s]+\s*$/.test(text)) return true;
  if (/^#{1,6}\s/.test(text)) return true;
  return false;
}

/**
 * The licence text and the other parts of a document that are not the
 * task. A brief taken from these says nothing about what to do.
 */
function isFiller(text) {
  if (/permission is hereby granted|free of charge|copyright \(c\)|redistribution and use|the software is provided|mit licence|apache licence|this is free and unencumbered software/i.test(text)) return true;
  if (/^\s*[-*]\s*$/.test(text)) return true;
  if (/table of contents/i.test(text)) return true;
  // A sentence that was cut in half by the line it was on.
  if (!/[.!?:]$/.test(text) && text.length < 200) return true;
  // A line that ends in the middle of a word.
  if (/\b(and|or|the|a|an|is|are|to|of|in|that|which|with|for|it|its|be|as|on|by|from)\s*$/i.test(text)) return true;
  return false;
}

/**
 * The chapter a lab belongs to.
 *
 * A category that groups its labs into modules uses the module folder
 * name as the chapter. A category that keeps its labs in one flat list
 * uses the category's own course name.
 */
function chapterFor(settings, moduleName) {
  if (!moduleName) return settings.course;
  const named = MODULE_NAMES[moduleName] || moduleName.replace(/^\d+[.\s-]*/, '').trim();
  return settings.course + ' · ' + named;
}

/**
 * The lab documents of a category.
 *
 * The collection nests its labs to different depths. Some categories
 * keep their markdown files directly, some put each lab in a folder,
 * and some group the labs into modules that hold a folder each. The
 * walk is recursive so a lab is found wherever it sits.
 *
 * The folder that holds a lab gives the lab its title. The folder
 * above it gives the lab its chapter.
 */
function labDocuments(directory) {
  const found = [];

  const walk = (current, module, titleHint) => {
    const entries = fs.readdirSync(current).sort();

    // The markdown files in this folder.
    const documents = [];
    for (const entry of entries) {
      const full = path.join(current, entry);
      if (fs.statSync(full).isDirectory()) continue;
      if (!entry.endsWith('.md')) continue;
      if (SKIP.test(entry)) continue;
      documents.push({ file: full, name: entry.replace(/\.md$/, '') });
    }

    // The folders in this folder.
    const folders = [];
    for (const entry of entries) {
      const full = path.join(current, entry);
      if (fs.statSync(full).isDirectory()) folders.push({ name: entry, path: full });
    }

    // A folder that holds markdown files is a lab folder, and the
    // folder name is the title of the lab. A folder that holds only
    // folders is a module, and the walk goes on inside it.
    for (const folder of folders) {
      const inner = fs.readdirSync(folder.path).sort();
      const innerFiles = inner.filter(entry => entry.endsWith('.md') && !SKIP.test(entry));
      const innerFolders = inner.filter(entry => fs.statSync(path.join(folder.path, entry)).isDirectory());

      if (innerFiles.length) {
        // The README of a lab folder is the lab. So is any other
        // markdown file beside it.
        for (const entry of innerFiles) {
          found.push({
            file: path.join(folder.path, entry),
            module,
            titleHint: folder.name
          });
        }
        // A lab folder can still hold a nested folder, which is a
        // lab of its own.
        for (const entry of innerFolders) {
          walk(path.join(folder.path, entry), module, entry);
        }
        continue;
      }

      if (innerFolders.length) {
        // A folder of folders is a module.
        walk(folder.path, module || folder.name, titleHint);
      }
    }

    // The markdown files in this folder. When the folder is a module,
    // a README is the index of the module and is not a lab. When the
    // folder is a category, a README is a lab.
    for (const document of documents) {
      if (module && /^readme$/i.test(document.name)) continue;
      found.push({
        file: document.file,
        module,
        titleHint: titleHint || document.name
      });
    }
  };

  walk(directory, '', '');
  return found;
}

/**
 * Walk a category and turn each document into an exercise.
 */
function harvest(category, settings) {
  const directory = path.join(SOURCE, category);
  if (!fs.existsSync(directory)) return [];
  const exercises = [];
  let counter = 0;

  for (const { file, module, titleHint, fileHint } of labDocuments(directory)) {
    const lab = readLab(file);
    const commands = usefulCommands(lab.commands);
    if (!commands.length) continue;

    counter++;
    const title = labTitle(lab.headings, titleHint);
    const id = settings.prefix + '-' + String(counter).padStart(3, '0') + '-' + slug(title).slice(0, 40);
    const brief = labBrief(lab.paragraphs, title);
    const words = keywords(commands);
    const chapter = chapterFor(settings, module);

    // The rules are the commands a learner must write. The first
    // command is the one that does the task; the rest are the ones
    // that follow it.
    const mustMatch = [];
    for (const command of commands.slice(0, 3)) {
      const pattern = command
        .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        .replace(/\s+/g, '\\s+');
      mustMatch.push(pattern);
    }

    const mustContain = words.slice(0, 6);

    exercises.push({
      id,
      language: 'bash',
      chapter,
      xp: 20,
      brief,
      starter: {
        html: '',
        css: '',
        js: '# ' + title + '\n# Write the commands that complete this lab.\n\n'
      },
      mustContain,
      mustMatch,
      // The commands of the lab, in the order they were found. They are
      // the answer to the exercise: every rule was made out of them,
      // and every word the exercise asks for is a word in them. The
      // name says where they come from, because `commands` is the
      // field the site reads as "this exercise already has an answer".
      labCommands: commands,
      // Every code block of the lab, including the ones that are not
      // commands. A word the exercise asks for is often in a comment
      // or in a line the command filter threw away, and the answer
      // has to hold it.
      labBlocks: lab.commands,
      origin: 'Adapted from the IMON Labs collection, ' + category,
      source: 'imon-labs#' + slug(category),
      says: Object.fromEntries(mustMatch.map(pattern => [pattern, 'the command that does the task']))
    });
  }

  return exercises;
}

// The tracks are grouped so that every track's exercises land in one
// file. The file is read, merged and written back.
const byTrack = new Map();

for (const [category, settings] of Object.entries(CATEGORIES)) {
  const exercises = harvest(category, settings);
  if (!exercises.length) {
    console.log('no labs found in ' + category);
    continue;
  }
  const existing = byTrack.get(settings.track) || [];
  existing.push(...exercises);
  byTrack.set(settings.track, existing);
  console.log(category + ': ' + exercises.length + ' labs');
}

/**
 * The commands of every lab in the collection, in harvest order.
 *
 * The answer of a harvested exercise is the commands of the lab it came
 * from. The rules of the exercise were made out of those commands, so
 * the commands themselves satisfy every rule - and they hold the words
 * the exercise asks for, which a rule rebuilt out of a regular
 * expression does not always do.
 *
 * The key is the exercise id, and the value is the list of commands.
 */
export function labCommands() {
  const commands = new Map();
  for (const [category, settings] of Object.entries(CATEGORIES)) {
    for (const entry of harvest(category, settings)) {
      commands.set(entry.id, entry);
    }
  }
  return commands;
}

export { harvest, CATEGORIES };

// The file is written only when this script is run on its own. When it
// is imported, the caller decides what to do with the harvest.
const runOnItsOwn = process.argv[1]
  && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (runOnItsOwn) {
  // A harvested exercise carries this source tag, so a re-run can clear
  // the old harvest out before the new one is written. The exercises
  // that were written by hand are never touched.
  const HARVESTED = 'imon-labs#';

  for (const [track, exercises] of byTrack.entries()) {
    const file = new URL('lab-track-' + track + '.json', dataDir);
    const existing = fs.existsSync(file)
      ? JSON.parse(fs.readFileSync(file, 'utf8'))
      : { track, exercises: [] };

    // The old harvest is dropped so a re-run does not leave a stale
    // copy of every lab behind.
    const kept = existing.exercises.filter(e => !String(e.source || '').startsWith(HARVESTED));
    const ids = new Set(kept.map(e => e.id));
    // The commands of the lab are only needed while the answer is
    // being written, so they are not kept in the file the site reads.
    const added = exercises.filter(e => !ids.has(e.id)).map(({ labCommands, labBlocks, ...rest }) => rest);
    existing.exercises = [...kept, ...added];
    fs.writeFileSync(file, JSON.stringify(existing, null, 2) + '\n');
    console.log('wrote ' + added.length + ' exercises to ' + file.pathname.split('/').pop()
      + ' (' + existing.exercises.length + ' in total)');
  }
}
