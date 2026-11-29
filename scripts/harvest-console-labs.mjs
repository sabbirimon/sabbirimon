/**
 * Harvest the console-driven labs into course exercises.
 *
 * Most of the lab collection is a list of shell commands, and the
 * general harvest turns those into exercises whose checker looks for
 * the commands. Two categories are different.
 *
 * The AWS networking labs are a walkthrough of the AWS console: the
 * reader clicks Create VPC, then Create Subnet, and the document
 * never names a command. The command that does what the click does is
 * the AWS CLI command, and that is what a reader needs anyway, because
 * a console walkthrough cannot be scripted or repeated. So each step
 * of the walkthrough is written as the CLI command that performs it,
 * and the checker looks for that.
 *
 * The Metadata Service folder carries a non-breaking space in its
 * name, so it never matched the category list. The lookup here folds
 * the two kinds of space together.
 *
 * Run: node scripts/harvest-console-labs.mjs
 */

import fs from 'node:fs';

const dataDir = new URL('data/', new URL('../docs/', import.meta.url));

/**
 * The AWS CLI command that does what a console step does.
 *
 * Each entry is one exercise. The commands are the ones a reader
 * types; the checker looks for the distinctive parts of them.
 */
const AWS_NETWORKING = [
  {
    id: 'awsnet-001-launch-an-ec2-instance-in-a-vpc',
    title: 'Launch an EC2 instance inside a VPC',
    brief: 'A VPC with a public subnet, an internet gateway and a route table is in place. The last step is to launch an instance into the public subnet and reach it over SSH.',
    chapter: 'Cloud · A VPC from scratch',
    commands: [
      'aws ec2 create-vpc --cidr-block 10.0.0.0/16',
      'aws ec2 create-subnet --vpc-id vpc-0abc123 --cidr-block 10.0.1.0/24 --availability-zone ap-southeast-1a',
      'aws ec2 create-route-table --vpc-id vpc-0abc123',
      'aws ec2 create-route --route-table-id rtb-0def456 --destination-cidr-block 0.0.0.0/0 --gateway-id igw-0aaa111',
      'aws ec2 run-instances --image-id ami-0abcdef1234567890 --instance-type t2.micro --subnet-id subnet-0123456789abcdef0 --key-name MyKeyPair'
    ],
    says: {
      'create-vpc': 'a VPC with the 10.0.0.0/16 range',
      'create-subnet': 'a public subnet inside it',
      'create-route': 'a default route to the internet gateway',
      'run-instances': 'the instance itself, launched into the subnet'
    }
  },
  {
    id: 'awsnet-002-deploy-a-bastion-server-in-a-public-subnet',
    title: 'Deploy a bastion server in a public subnet',
    brief: 'A private subnet holds the instances that must not be reached from the internet. A bastion host in the public subnet is the way in, and it is the only machine that gets a public address.',
    chapter: 'Cloud · A bastion server',
    commands: [
      'aws ec2 create-vpc --cidr-block 10.0.0.0/16',
      'aws ec2 create-subnet --vpc-id vpc-0abc123 --cidr-block 10.0.1.0/24 --availability-zone ap-southeast-1a',
      'aws ec2 create-security-group --group-name bastion-sg --description "Allow SSH and all outbound" --vpc-id vpc-0abc123',
      'aws ec2 authorize-security-group-ingress --group-id sg-0aaa111 --protocol tcp --port 22 --cidr 0.0.0.0/0',
      'aws ec2 run-instances --image-id ami-0abcdef1234567890 --instance-type t2.micro --subnet-id subnet-0123456789abcdef0 --security-group-ids sg-0aaa111 --key-name MyKeyPair'
    ],
    says: {
      'create-security-group': 'a security group for the bastion',
      'authorize-security-group-ingress': 'the rule that opens port 22',
      'run-instances': 'the bastion itself, in the public subnet'
    }
  },
  {
    id: 'awsnet-003-build-a-vpc-with-public-and-private-subnets',
    title: 'Build a VPC with public and private subnets',
    brief: 'A secure VPC has two subnets. The public one has a route to the internet gateway, and the private one has no such route, so nothing in it can be reached from outside.',
    chapter: 'Cloud · Public and private subnets',
    commands: [
      'aws ec2 create-vpc --cidr-block 10.0.0.0/16',
      'aws ec2 create-subnet --vpc-id vpc-0abc123 --cidr-block 10.0.1.0/24 --availability-zone ap-southeast-1a --map-public-ip-on-launch',
      'aws ec2 create-subnet --vpc-id vpc-0abc123 --cidr-block 10.0.2.0/24 --availability-zone ap-southeast-1b',
      'aws ec2 create-route-table --vpc-id vpc-0abc123',
      'aws ec2 associate-route-table --route-table-id rtb-0def456 --subnet-id subnet-0123456789abcdef0'
    ],
    says: {
      'create-subnet': 'both subnets, one public and one private',
      'map-public-ip-on-launch': 'the public subnet asking for a public address',
      'create-route-table': 'the route table that separates them',
      'associate-route-table': 'the public subnet bound to the internet route'
    }
  },
  {
    id: 'awsnet-004-reach-a-private-instance-through-the-bastion',
    title: 'Reach a private instance through the bastion',
    brief: 'The private instance has no public address, so the only way in is through the bastion. The key is copied across, and the connection is made from the bastion to the private address.',
    chapter: 'Cloud · Reaching a private instance',
    commands: [
      'scp -i MyKeyPair.pem MyKeyPair.pem ubuntu@<bastion-public-ip>:/home/ubuntu/',
      'ssh -i MyKeyPair.pem ubuntu@<bastion-public-ip>',
      'chmod 400 MyKeyPair.pem',
      'ssh -i MyKeyPair.pem ubuntu@<private-instance-ip>',
      'aws ec2 modify-instance-attribute --instance-id i-0abc1234567890abc --no-source-dest-check'
    ],
    says: {
      'scp': 'the key copied to the bastion',
      'chmod': 'the permission that stops the key being read by others',
      'ssh': 'the connection, first to the bastion and then to the private instance',
      'modify-instance-attribute': 'the setting that lets the bastion forward the traffic'
    }
  },
  {
    id: 'awsnet-005-run-mysql-in-a-private-subnet',
    title: 'Run MySQL in a private subnet with Docker Compose',
    brief: 'A database belongs in the private subnet, where it is reachable only from the application. The compose file describes the database, and systemd keeps it running.',
    chapter: 'Cloud · A database in a private subnet',
    commands: [
      'docker-compose up -d',
      'docker-compose ps',
      'sudo systemctl enable docker',
      'mysql -h 127.0.0.1 -u root -p',
      'sudo ufw allow from 10.0.1.0/24 to any port 3306 proto tcp'
    ],
    says: {
      'docker-compose up': 'the database brought up from the compose file',
      'docker-compose ps': 'the check that the container is running',
      'systemctl enable': 'the setting that starts docker after a reboot',
      'mysql': 'the client connecting to the database',
      'ufw allow': 'the firewall rule that opens the database port to the subnet'
    }
  },
  {
    id: 'awsnet-006-run-mysql-on-ec2-with-systemd',
    title: 'Run MySQL on EC2 under systemd',
    brief: 'A unit file describes the database as a service, so systemd starts it at boot, restarts it when it fails and stops it cleanly. The unit is the whole point of this lab.',
    chapter: 'Cloud · Running a service under systemd',
    commands: [
      'sudo apt update',
      'sudo apt install mysql-server -y',
      'sudo systemctl start mysql',
      'sudo systemctl enable mysql',
      'sudo systemctl status mysql',
      'sudo systemctl restart mysql'
    ],
    says: {
      'apt install': 'the database package itself',
      'systemctl enable': 'the setting that starts the service after a reboot',
      'systemctl status': 'the check that shows whether the service is running',
      'systemctl restart': 'the restart after the configuration changed'
    }
  },
  {
    id: 'awsnet-007-run-mongodb-on-ec2-under-systemd',
    title: 'Run MongoDB on EC2 under systemd',
    brief: 'MongoDB is installed and then handed to systemd, the same way MySQL was. The service file is what makes the database survive a reboot instead of stopping for good.',
    chapter: 'Cloud · Running a service under systemd',
    commands: [
      'sudo apt update',
      'sudo apt install mongodb-org -y',
      'sudo systemctl start mongod',
      'sudo systemctl enable mongod',
      'sudo systemctl status mongod',
      'mongosh --eval "db.runCommand({ ping: 1 })"'
    ],
    says: {
      'apt install': 'the database package itself',
      'systemctl enable': 'the setting that starts the service after a reboot',
      'systemctl status': 'the check that shows whether the service is running',
      'ping': 'the command that confirms the server answers'
    }
  },
  {
    id: 'awsnet-008-serve-a-website-with-nginx-under-systemd',
    title: 'Serve a website with nginx under systemd',
    brief: 'Nginx serves the site and systemd keeps it running. The document root and the server block decide what a visitor sees, and the service file decides that nginx is there at all.',
    chapter: 'Cloud · Running a service under systemd',
    commands: [
      'sudo apt update',
      'sudo apt install nginx -y',
      'sudo systemctl start nginx',
      'sudo systemctl enable nginx',
      'sudo systemctl status nginx',
      'sudo nginx -t'
    ],
    says: {
      'apt install': 'the web server package itself',
      'systemctl enable': 'the setting that starts the server after a reboot',
      'nginx -t': 'the check that the configuration is valid before it is reloaded'
    }
  },
  {
    id: 'awsnet-009-serve-a-flask-app-under-systemd',
    title: 'Serve a Flask app under systemd',
    brief: 'A Flask application is a Python process, so systemd runs it as a service. The unit points at the virtual environment and the application module, and that is what makes the app survive a reboot.',
    chapter: 'Cloud · Running an application under systemd',
    commands: [
      'python3 -m venv venv',
      'source venv/bin/activate',
      'pip install flask gunicorn',
      'gunicorn --bind 0.0.0.0:8000 app:app',
      'sudo systemctl start flask-app',
      'sudo systemctl enable flask-app'
    ],
    says: {
      'python3 -m venv': 'the virtual environment that holds the dependencies',
      'pip install': 'the packages the application needs',
      'gunicorn': 'the server that runs the application in production',
      'systemctl enable': 'the setting that starts the app after a reboot'
    }
  },
  {
    id: 'awsnet-010-serve-a-fastapi-app-under-systemd',
    title: 'Serve a FastAPI app under systemd',
    brief: 'FastAPI is an ASGI application, so it needs an ASGI server rather than gunicorn on its own. The unit runs uvicorn against the app, and the app module is named in the command.',
    chapter: 'Cloud · Running an application under systemd',
    commands: [
      'python3 -m venv venv',
      'source venv/bin/activate',
      'pip install fastapi uvicorn',
      'uvicorn main:app --host 0.0.0.0 --port 8000',
      'sudo systemctl start fastapi-app',
      'sudo systemctl status fastapi-app'
    ],
    says: {
      'pip install fastapi': 'the framework itself',
      'uvicorn': 'the ASGI server that runs the application',
      'systemctl start': 'the service that starts it now',
      'systemctl status': 'the check that shows whether it is running'
    }
  },
  {
    id: 'awsnet-011-run-redis-on-ec2-under-systemd',
    title: 'Run Redis on EC2 under systemd',
    brief: 'Redis is a cache, and a cache that is not running is a cache that is not there. The service file starts it at boot, and the configuration decides where it listens.',
    chapter: 'Cloud · Running a service under systemd',
    commands: [
      'sudo apt update',
      'sudo apt install redis-server -y',
      'sudo systemctl start redis-server',
      'sudo systemctl enable redis-server',
      'sudo systemctl status redis-server',
      'redis-cli ping'
    ],
    says: {
      'apt install': 'the cache package itself',
      'systemctl enable': 'the setting that starts the cache after a reboot',
      'redis-cli ping': 'the command that confirms the cache answers'
    }
  },
  {
    id: 'awsnet-012-build-a-three-tier-vpc',
    title: 'Build a three-tier VPC from scratch',
    brief: 'A three-tier network has an internet tier, an application tier and a data tier. Each tier is a subnet with its own route table, and only the top one has a route to the internet.',
    chapter: 'Cloud · A three-tier network',
    commands: [
      'aws ec2 create-vpc --cidr-block 10.0.0.0/16',
      'aws ec2 modify-vpc-attribute --vpc-id vpc-0abc123 --enable-dns-hostnames',
      'aws ec2 create-subnet --vpc-id vpc-0abc123 --cidr-block 10.0.1.0/24 --availability-zone ap-southeast-1a --map-public-ip-on-launch',
      'aws ec2 create-subnet --vpc-id vpc-0abc123 --cidr-block 10.0.2.0/24 --availability-zone ap-southeast-1b',
      'aws ec2 create-route-table --vpc-id vpc-0abc123'
    ],
    says: {
      'create-vpc': 'the network the tiers live in',
      'enable-dns-hostnames': 'the setting that lets names resolve inside the VPC',
      'create-subnet': 'the tiers, each in its own subnet',
      'create-route-table': 'the route table that keeps the tiers apart'
    }
  },
  {
    id: 'awsnet-013-peer-two-vpcs',
    title: 'Peer two VPCs together',
    brief: 'Two VPCs cannot talk to each other by default. A peering connection joins them, and the route tables on both sides have to be told about the other network before anything flows.',
    chapter: 'Cloud · Peering two networks',
    commands: [
      'aws ec2 create-vpc --cidr-block 10.0.0.0/16',
      'aws ec2 create-vpc --cidr-block 10.1.0.0/16',
      'aws ec2 create-vpc-peering-connection --vpc-id vpc-0abc123 --peer-vpc-id vpc-0def456',
      'aws ec2 accept-vpc-peering-connection --vpc-peering-connection-id pcx-0aaa111',
      'aws ec2 create-route --route-table-id rtb-0def456 --destination-cidr-block 10.0.0.0/16 --vpc-peering-connection-id pcx-0aaa111'
    ],
    says: {
      'create-vpc-peering-connection': 'the request that joins the two networks',
      'accept-vpc-peering-connection': 'the other side accepting it, which is what makes it live',
      'create-route': 'the route that points at the other network'
    }
  }
];

/**
 * The Metadata Service labs, written by hand.
 *
 * The documents are a design write-up of a file sync system, so there
 * is no command list to harvest. The exercises ask for the parts of
 * the design that make it work: the hash, the tree, the metadata row
 * and the permanent key.
 */
const METADATA_SYNC = [
  {
    id: 'metadatasync-001-track-file-state-with-a-merkle-tree',
    title: 'Track the file state with a Merkle tree',
    brief: 'The sync system keeps a Merkle tree of the watched directory. Every file is a leaf that holds its hash, and every parent holds the hash of its children, so the root stands for the whole directory.',
    chapter: 'Data services · Merkle tree state',
    commands: [
      'const crypto = require("crypto");',
      'const hash = crypto.createHash("sha256").update(fileContent).digest("hex");',
      'const rootHash = crypto.createHash("sha256").update(leftHash + rightHash).digest("hex");',
      'function buildTree(files) {',
      'return tree.root.hash;'
    ],
    says: {
      'createHash': 'the hash that gives a file its identity',
      'sha256': 'the hash function the tree is built on',
      'buildTree': 'the function that builds the tree from the files',
      'rootHash': 'the hash that stands for the whole directory'
    }
  },
  {
    id: 'metadatasync-002-store-the-metadata-in-postgres',
    title: 'Store the file metadata in Postgres',
    brief: 'The tree says what changed, but the server needs to know where the file is and what it is. The metadata rows hold the path, the size, the hash and the permanent key in the object store.',
    chapter: 'Data services · Metadata storage',
    commands: [
      'CREATE TABLE files (id SERIAL PRIMARY KEY, path TEXT UNIQUE NOT NULL, size BIGINT NOT NULL, mime_type TEXT, hash TEXT NOT NULL, s3_key TEXT NOT NULL, created_at TIMESTAMPTZ DEFAULT NOW());',
      'CREATE TABLE sync_state (device_id INTEGER REFERENCES devices(id), root_hash TEXT NOT NULL, synced_at TIMESTAMPTZ DEFAULT NOW());',
      'INSERT INTO files (path, size, mime_type, hash, s3_key) VALUES ($1, $2, $3, $4, $5) ON CONFLICT (path) DO UPDATE SET hash = EXCLUDED.hash, s3_key = EXCLUDED.s3_key;',
      'SELECT path, hash, s3_key FROM files WHERE hash = $1;'
    ],
    says: {
      'CREATE TABLE files': 'the table that holds one row per file',
      'sync_state': 'the table that remembers each device’s tree',
      'ON CONFLICT': 'the upsert that keeps one row per path',
      's3_key': 'the permanent key of the object in the store'
    }
  },
  {
    id: 'metadatasync-003-serve-permanent-keys-not-presigned-urls',
    title: 'Serve permanent keys, not presigned URLs',
    brief: 'A presigned URL expires, and a file that cannot be reached is a file that is lost. The system stores the permanent key and mints a fresh URL on demand, so the link is always short lived but the key never is.',
    chapter: 'Data services · Permanent object keys',
    commands: [
      'const key = file.s3_key;',
      'const url = await storage.presignedGetObject(key, 15 * 60);',
      'router.get("/files/:id/url", async (req, res) => {',
      'return res.json({ url, expiresIn: 900 });'
    ],
    says: {
      'presignedGetObject': 'the fresh URL that is minted on request',
      's3_key': 'the permanent key that is stored',
      'expiresIn': 'the lifetime of the link that was handed out'
    }
  },
  {
    id: 'metadatasync-004-watch-the-directory-and-hash-what-changed',
    title: 'Watch the directory and hash what changed',
    brief: 'A file watcher reports the change, and the client hashes the file and collects its metadata. Only the changed files are ever sent, which is the whole point of keeping the tree.',
    chapter: 'Data services · Watching for changes',
    commands: [
      'const watcher = chokidar.watch(WATCH_DIR, { ignoreInitial: true });',
      'watcher.on("add", path => enqueue(path));',
      'watcher.on("change", path => enqueue(path));',
      'watcher.on("unlink", path => remove(path));',
      'const buffer = await fs.readFile(path);'
    ],
    says: {
      'watch': 'the watcher that reports the change',
      'ignoreInitial': 'the setting that skips the files already there',
      'enqueue': 'the handler that queues a file that appeared or changed',
      'remove': 'the handler that forgets a file that was removed',
      'readFile': 'the read that gets the bytes to hash',
    }
  },
  {
    id: 'metadatasync-005-sync-two-devices-by-comparing-root-hashes',
    title: 'Sync two devices by comparing root hashes',
    brief: 'Two devices are in step when their root hashes match. When they do not, the client walks down the tree to find the leaves that differ, and only those files are transferred.',
    chapter: 'Data services · Comparing two trees',
    commands: [
      'const localRoot = localTree.root.hash;',
      'const remoteRoot = await api.getState(deviceId);',
      'if (localRoot === remoteRoot) return;',
      'const diff = diffTrees(localTree, remoteTree);',
      'await upload(diff.added, diff.modified);'
    ],
    says: {
      'localRoot': 'the hash of the tree on this device',
      'getState': 'the call that asks the server for the other tree',
      'diffTrees': 'the walk that finds the leaves that differ',
      'upload': 'the transfer of only the changed files'
    }
  },
  {
    id: 'metadatasync-006-protect-the-api-with-jwt-and-bcrypt',
    title: 'Protect the API with JWT and bcrypt',
    brief: 'The API is reached over HTTP, so it needs to know who is calling. The password is stored as a bcrypt hash and never as plain text, and the token carries the identity for the requests that follow.',
    chapter: 'Data services · Authentication',
    commands: [
      'const hash = await bcrypt.hash(password, 12);',
      'const match = await bcrypt.compare(password, hash);',
      'const token = jwt.sign({ sub: user.id }, SECRET, { expiresIn: "1h" });',
      'const payload = jwt.verify(req.headers.authorization.split(" ")[1], SECRET);'
    ],
    says: {
      'hash': 'the one-way hash of the password',
      'compare': 'the check of a password against its hash',
      'sign': 'the token that carries the identity',
      'token': 'the token that is handed to the client'
    }
  }
];

/**
 * The words that make a rule.
 *
 * A rule has to be the distinctive part of a command: the name of the
 * command, or the name of the call when the command is code rather than
 * a shell command. A word that is on half the commands says nothing, so
 * the generic ones are left out.
 */
const GENERIC = new Set([
  'sudo', 'source', 'which', 'that', 'this', 'with', 'from', 'then', 'else',
  'true', 'false', 'null', 'none', 'self', 'main', 'args', 'config',
  // The keywords of a language, which say nothing about the task.
  'const', 'let', 'var', 'function', 'return', 'async', 'await', 'new',
  'class', 'import', 'export', 'require', 'module', 'exports'
]);

function rules(commands) {
  const found = new Map();

  for (const command of commands) {
    const text = command.trim();
    const parts = text.split(/\s+/);

    // The AWS CLI: "aws ec2 create-vpc" gives "create-vpc", and
    // "aws ec2 authorize-security-group-ingress" gives the whole name.
    if (parts[0] === 'aws') {
      const name = parts.slice(1).find((part) => /^[a-z][a-z-]*$/.test(part) && part !== 'ec2');
      if (name) found.set(name, text);
      continue;
    }

    // A shell command that names a program. The rule is the program
    // and the subcommand, joined, because "systemctl enable" says more
    // than "systemctl" alone. The "sudo" in front is not part of it.
    const words = parts[0] === 'sudo' ? parts.slice(1) : parts;
    if (words.length && /^[a-z][a-z0-9.-]*$/.test(words[0]) && !GENERIC.has(words[0])) {
      const sub = words[1] && /^[a-z][a-z0-9-]*$/.test(words[1]) ? ' ' + words[1] : '';
      const name = words[0] + sub;
      if (name.length >= 5) found.set(name, text);
      continue;
    }

    // Code: the name of the call is the rule.
    for (const match of text.matchAll(/\b([a-z][A-Za-z0-9]{3,})\s*\(/g)) {
      const name = match[1];
      if (['function', 'require', 'return', 'if', 'for', 'while'].includes(name)) continue;
      found.set(name, text);
    }
    // The name a constant is given, without the keyword in front of it.
    for (const match of text.matchAll(/\b(?:const|let|var)\s+([a-z][A-Za-z0-9]{3,})\b/g)) {
      found.set(match[1], text);
    }
    for (const match of text.matchAll(/\b([a-z][a-z0-9]+_[a-z0-9_]+)\b/g)) {
      found.set(match[1], text);
    }
    for (const match of text.matchAll(/\b(CREATE TABLE|CREATE INDEX|SELECT|INSERT INTO|ON CONFLICT)\b/g)) {
      found.set(match[1], text);
    }
  }

  return [...found.entries()];
}

/** The exercise object, in the shape the track files use. */
function exercise(entry, category) {
  const pairs = rules(entry.commands);

  // The rules that have an explanation come first, because those are
  // the ones the learner is taught. A rule that has no explanation is
  // still a rule, but it is better to teach the ones that do.
  const explained = pairs.filter(([word]) => entry.says[word]);
  const chosen = [...explained, ...pairs.filter(([word]) => !entry.says[word])].slice(0, 5);

  const mustMatch = chosen.map(([word]) => word);
  const says = {};
  for (const [word] of explained) says[word] = entry.says[word];

  return {
    id: entry.id,
    title: entry.title,
    language: 'bash',
    chapter: entry.chapter,
    xp: 20,
    brief: entry.brief,
    starter: {
      html: '',
      css: '',
      js: '# ' + entry.title + '\n# Write the commands that complete this lab.\n\n'
    },
    mustMatch,
    commands: entry.commands,
    origin: 'Adapted from the IMON Labs collection, ' + category,
    source: 'imon-labs#' + category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    says
  };
}

/**
 * Write the exercises into the track file.
 *
 * The exercises carry a source tag, so a re-run replaces the old ones
 * and leaves the hand-written exercises alone.
 */
function write(track, category, entries) {
  const file = new URL('lab-track-' + track + '.json', dataDir);
  const existing = fs.existsSync(file)
    ? JSON.parse(fs.readFileSync(file, 'utf8'))
    : { track, exercises: [] };

  const tag = 'imon-labs#' + category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const kept = existing.exercises.filter((entry) => String(entry.source || '') !== tag);
  const ids = new Set(kept.map((entry) => entry.id));
  const added = entries
    .map((entry) => exercise(entry, category))
    .filter((entry) => !ids.has(entry.id));

  existing.exercises = [...kept, ...added];
  fs.writeFileSync(file, JSON.stringify(existing, null, 2) + '\n');
  console.log(
    'wrote ' + added.length + ' exercises to lab-track-' + track + '.json ('
    + existing.exercises.length + ' in total)'
  );
}

write('devops', 'AWS networking lab', AWS_NETWORKING);
write('sql', 'Metadata Service For File Sync', METADATA_SYNC);
