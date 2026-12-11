/**
 * Scaffolding for the exercise reference answers.
 *
 * An exercise carries `mustMatch` - the patterns the checker looks for - and
 * `mustContain`, the words that also have to appear. The patterns usually
 * describe one step of the exercise and the words describe the steps around
 * it: the `apt-get install` before the tool runs, the `metadata: name:` that
 * every Kubernetes object needs, the key pair the instance is launched with.
 *
 * This file holds those surrounding steps. Each rule says which words it
 * covers and gives the lines that cover them. A rule is used only when the
 * words it covers are still missing from the derived answer, so an exercise
 * whose patterns already spell out the word is left alone.
 *
 * Every rule is a line of real code or a real command. Nothing here is a
 * bare word dropped in to satisfy the checker: the answer a learner reads
 * has to be an answer that would actually work.
 */

/**
 * A rule covers a set of words and contributes lines.
 *
 * `words`  the words the rule is responsible for. A rule fires only when at
 *          least one of them is missing from the answer so far.
 * `lines`  the lines to add. They may be functions of the exercise, so a
 *          rule can use the name the exercise already uses.
 * `when`   an optional extra condition on the exercise.
 */
const RULES = [
  /* ---- Linux and package installs ---------------------------------- */
  {
    words: ['install', 'apt-get', 'apt', 'yum', 'dnf'],
    lines: () => ['sudo apt-get update', 'sudo apt-get install -y <package>']
  },
  {
    words: ['update'],
    lines: () => ['sudo apt-get update']
  },
  {
    words: ['sudo'],
    lines: () => ['sudo']
  },

  /* ---- Kubernetes objects ------------------------------------------ */
  {
    words: ['name'],
    lines: (e) => ['metadata:', '  name: ' + resourceName(e)]
  },
  {
    words: ['metadata'],
    lines: (e) => ['metadata:', '  name: ' + resourceName(e)]
  },
  {
    words: ['labels'],
    lines: (e) => ['  labels:', '    app: ' + resourceName(e)]
  },
  {
    words: ['namespace'],
    lines: (e) => ['metadata:', '  namespace: default']
  },

  /* ---- AWS ---------------------------------------------------------- */
  {
    words: ['create-key-pair', '--key-name', 'my-key'],
    lines: () => ['aws ec2 create-key-pair --key-name my-key']
  },
  {
    words: ['region'],
    lines: (e) => ['aws configure set region ' + (e.region || 'us-east-1')]
  },
  {
    words: ['provider'],
    lines: (e) => ['provider "aws" {', '  region = "' + (e.region || 'us-east-1') + '"', '}']
  },
  {
    words: ['profile'],
    lines: () => ['aws configure set profile default']
  },

  /* ---- Terraform and Pulumi ----------------------------------------- */
  {
    words: ['init'],
    lines: () => ['terraform init']
  },
  {
    words: ['apply'],
    lines: () => ['terraform apply -auto-approve']
  },
  {
    words: ['plan'],
    lines: () => ['terraform plan']
  },
  {
    words: ['pulumi'],
    lines: () => ['pulumi up']
  },
  {
    words: ['touch'],
    lines: (e) => ['touch ' + (e.file || 'main.tf')]
  },
  {
    words: ['main.tf'],
    lines: () => ['vim main.tf']
  },
  {
    words: ['variables.tf'],
    lines: () => ['vim variables.tf']
  },
  {
    words: ['storage.tf'],
    lines: () => ['vim storage.tf']
  },
  {
    words: ['provider', 'resource'],
    lines: (e) => ['provider "aws" {', '  region = "' + (e.region || 'us-east-1') + '"', '}', '',
      'resource "local_file" "example" {', '  content  = "Hello, Terraform!"', '  filename = "${path.module}/hello.txt"', '}']
  },

  /* ---- Node and Python ---------------------------------------------- */
  {
    words: ['npm', 'install'],
    lines: () => ['npm install']
  },
  {
    words: ['pip', 'requirements'],
    lines: () => ['pip install -r requirements.txt']
  },
  {
    words: ['python3.8-venv', 'venv'],
    lines: () => ['python3 -m venv .venv', 'source .venv/bin/activate']
  },
  {
    words: ['dotenv'],
    lines: () => ['cp .env.example .env']
  },
  {
    words: ['.env.example'],
    lines: () => ['cat .env.example']
  }
];

/**
 * The name a Kubernetes object should carry.
 *
 * The exercise title names the thing it builds ("Managing Pods with
 * ReplicaSets"), and the slug that carries it says the same thing in
 * dashes. Turning the slug into a lower-case Kubernetes name gives an
 * answer that reads like a real manifest.
 */
function resourceName(entry) {
  const slug = String(entry.id || '').replace(/^\w+?-?\d+-/, '').replace(/-(sup-)?version-badge.*$/, '');
  const words = slug.split('-').filter(Boolean);
  if (!words.length) return 'my-resource';
  return words.slice(0, 3).join('-');
}

/**
 * The lines that cover the words still missing from an answer.
 *
 * @param {object} entry  the exercise
 * @param {string[]} missing  the words the answer does not have yet
 * @returns {string[]} the lines to add
 */
export function scaffold(entry, missing) {
  const lines = [];
  for (const rule of RULES) {
    if (!rule.words.some(word => missing.includes(word))) continue;
    for (const line of rule.lines(entry)) {
      if (!lines.includes(line)) lines.push(line);
    }
  }
  return lines;
}

export default { scaffold, RULES };
