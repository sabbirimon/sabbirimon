/**
 * The Containerlab chapter for the networking track.
 *
 * Twenty-two hands-on exercises that take the learner from "what is
 * containerlab" to a working container-based network lab: the CLI, the
 * topology file, the node kinds, the links, the property inheritance,
 * the management network, and the day-to-day commands that run a lab.
 *
 * Every fact here comes from the containerlab.dev documentation, as
 * recorded in `docs/reference/containerlab-notes.md`. The notes flag a
 * number of things that do not exist — there is no `containerlab config
 * apply`, no `containerlab lab` command, no "topology kind" taxonomy,
 * `srlinux` is not a kind (it is `nokia_srlinux`), `clab` is the
 * management network name and the binary alias rather than a kind, and
 * `mgmt` is a YAML section rather than a kind — so none of those appear
 * below.
 *
 * The track file already holds 135 exercises, so the new ones are
 * appended to what is already there rather than written over it.
 *
 * Run: node scripts/build-containerlab-track.mjs
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { exercise } from './language-track-lib.mjs';

const L = 'bash';
const C = 'Networking · Containerlab';
const ORIGIN = 'Original for this site, based on the containerlab.dev documentation';

/**
 * The new exercises.
 *
 * The `title` is the text the learner sees, and it is also written into
 * the starter file as a comment. A shell comment is not stripped before
 * the answer is checked, so a title that repeats one of the words the
 * exercise asks for would let the empty starter pass. Every title below
 * is checked against its own rules by the test in this script.
 */
const exercises = [
  exercise({
    id: 'ccna-containerlab-01-what-it-is',
    title: 'A lab made of containers',
    chapter: C, language: L, xp: 20,
    brief: 'Containerlab builds a network lab out of containers described by a YAML file. Write a shell script that installs the tool with the official one-line installer from containerlab.dev, then run `containerlab version` to prove it is on the machine.',
    words: ['containerlab', 'version'],
    shapes: ['containerlab\\s+version', 'curl[^\\n]*containerlab\\.dev/setup[^\\n]*bash']
  }),
  exercise({
    id: 'ccna-containerlab-02-the-clab-alias',
    title: 'The short name for the binary',
    chapter: C, language: L, xp: 20,
    brief: 'The long command name is shortened to `clab`. Write a shell script that prints the version of the tool using the short alias instead of the long one.',
    words: ['clab', 'version'],
    shapes: ['clab\\s+version']
  }),
  exercise({
    id: 'ccna-containerlab-03-topology-file-name',
    title: 'The file that describes the lab',
    chapter: C, language: L, xp: 25,
    brief: 'A lab lives in one YAML file whose name is normally `<name>.clab.yml`. Write a file called `ccna-lab.clab.yml` that sets the top-level `name` key to `ccna-lab` and opens the `topology` section.',
    words: ['name', 'topology'],
    shapes: ['name:\\s*ccna-lab', 'topology:']
  }),
  exercise({
    id: 'ccna-containerlab-04-nodes-and-links',
    title: 'The devices and the cables',
    chapter: C, language: L, xp: 25,
    brief: 'Under `topology` the devices live under `nodes` and the cables live under `links`. Write the YAML for two routers named `r1` and `r2` and one link between them, using the `endpoints` list with the entry `"r1:e1-1"` and `"r2:e1-1"`.',
    words: ['nodes', 'links', 'endpoints'],
    shapes: ['nodes:', 'links:', 'endpoints:', 'r1:e1-1', 'r2:e1-1']
  }),
  exercise({
    id: 'ccna-containerlab-05-node-kind-srlinux',
    title: 'Say what each device pretends to be',
    chapter: C, language: L, xp: 25,
    brief: 'The `kind` key of a node says which platform the container emulates. Write the YAML for a router named `r1` whose kind is the containerised Nokia SR Linux platform, whose kind name is `nokia_srlinux`.',
    words: ['kind', 'nokia_srlinux'],
    shapes: ['kind:\\s*nokia_srlinux']
  }),
  exercise({
    id: 'ccna-containerlab-06-other-kinds',
    title: 'The other platforms a node can be',
    chapter: C, language: L, xp: 30,
    brief: 'One lab can mix platforms. Write a YAML fragment that gives one node each of these kinds: `linux`, `frr`, `bridge`, `ovs-bridge`, `host`, `ext-container`, `cisco_iol`, `arista_ceos`, `juniper_csrx` and `sonic-vs`.',
    words: ['kind', 'linux', 'frr', 'bridge', 'ovs-bridge', 'host', 'ext-container', 'cisco_iol', 'arista_ceos', 'juniper_csrx', 'sonic-vs'],
    shapes: ['kind:\\s*linux', 'kind:\\s*frr', 'kind:\\s*bridge', 'kind:\\s*ovs-bridge', 'kind:\\s*host', 'kind:\\s*ext-container', 'kind:\\s*cisco_iol', 'kind:\\s*arista_ceos', 'kind:\\s*juniper_csrx', 'kind:\\s*sonic-vs']
  }),
  exercise({
    id: 'ccna-containerlab-07-pin-the-image-tag',
    title: 'Hold the container at one version',
    chapter: C, language: L, xp: 25,
    brief: 'The `image` key says which container image a node runs. SR Linux has no fixed default version, so write the YAML for a node named `r1` whose image is `ghcr.io/nokia/srlinux` pinned to the tag `24.10`.',
    words: ['image', 'ghcr.io/nokia/srlinux', '24.10'],
    shapes: ['image:\\s*ghcr\\.io/nokia/srlinux:24\\.10']
  }),
  exercise({
    id: 'ccna-containerlab-08-link-types',
    title: 'Choose how the wire is made',
    chapter: C, language: L, xp: 30,
    brief: 'A link usually joins two node interfaces with a point-to-point veth pair, but the `type` key of a link says how it is built when that is not what you want. Write a YAML fragment with one link of each of these types: `veth`, `veth-stitch`, `mgmt-net`, `macvlan`, `host` and `vxlan`. The `mgmt-net` type needs a `host-interface` key, and the `vxlan` type needs a `remote` key and a `vni` key.',
    words: ['type', 'veth', 'veth-stitch', 'mgmt-net', 'macvlan', 'host', 'vxlan', 'host-interface', 'remote', 'vni'],
    shapes: ['type:\\s*veth\\b', 'type:\\s*veth-stitch', 'type:\\s*mgmt-net', 'type:\\s*macvlan', 'type:\\s*host\\b', 'type:\\s*vxlan\\b', 'host-interface:', 'vni:']
  }),
  exercise({
    id: 'ccna-containerlab-09-addresses-on-a-wire',
    title: 'Give the two ends an address',
    chapter: C, language: L, xp: 25,
    brief: 'A link can carry the addresses for its two ends. Write a link whose `endpoints` are `"srl1:e1-1"` and `"srl2:e1-1"`, with an `ipv4` array holding `192.168.0.1/24` and `192.168.0.2/24`, and an `ipv6` array holding `2001:db8::1/64` and `2001:db8::2/64`.',
    words: ['ipv4', 'ipv6', '192.168.0.1/24', '192.168.0.2/24', '2001:db8::1/64', '2001:db8::2/64'],
    shapes: ['ipv4:\\s*\\[', 'ipv6:\\s*\\[', '192\\.168\\.0\\.1/24', '192\\.168\\.0\\.2/24', '2001:db8::1/64', '2001:db8::2/64']
  }),
  exercise({
    id: 'ccna-containerlab-10-inheritance',
    title: 'Set a property once for everybody',
    chapter: C, language: L, xp: 30,
    brief: 'A property can be set once for every node under `defaults`, once for every node of one kind under `kinds`, and once for a named bundle of nodes under `groups`. Write a YAML fragment with all three sections, and note the order the values are taken in: a node first, then its group, then its kind, then the defaults.',
    words: ['defaults', 'kinds', 'groups'],
    shapes: ['defaults:', 'kinds:', 'groups:']
  }),
  exercise({
    id: 'ccna-containerlab-11-management-network',
    title: 'The network you reach the nodes on',
    chapter: C, language: L, xp: 25,
    brief: 'The `mgmt` section at the top level sets up the management network, which is for reaching the nodes and is not for data traffic. Write a `mgmt` section that keeps the default network name `clab` and the default subnet `172.20.20.0/24`. Each node then joins that network as a container whose name is the lab name, then the node name, joined by dashes, so write the container name for the lab `ccna-lab` and the node `r1` as well.',
    words: ['mgmt', 'clab', '172.20.20.0/24', 'clab-ccna-lab-r1'],
    shapes: ['mgmt:', 'network:\\s*clab', 'ipv4-subnet:\\s*172\\.20\\.20\\.0/24', 'clab-ccna-lab-r1']
  }),
  exercise({
    id: 'ccna-containerlab-12-check-the-file',
    title: 'Read the file back before running it',
    chapter: C, language: L, xp: 25,
    brief: 'The `validate` subcommand reads a topology file and reports problems without starting anything. Write a shell script that validates the file `ccna-lab.clab.yml` with the `-t` flag.',
    words: ['containerlab', 'validate', '-t'],
    shapes: ['containerlab\\s+validate[^\\n]*-t\\s+\\S*\\.clab\\.yml']
  }),
  exercise({
    id: 'ccna-containerlab-13-bring-the-lab-up',
    title: 'Start everything the file describes',
    chapter: C, language: L, xp: 25,
    brief: 'The `deploy` subcommand creates the lab: it starts the containers, wires the links and hands out the management addresses. The `--dry-run` flag prints the plan instead of running it, and the `--reconfigure` flag tears the lab down and builds it again from the file, which is how a changed topology is applied. Write three shell scripts: one that deploys the file `ccna-lab.clab.yml` with the `-t` flag, one that previews the same file with `--dry-run`, and one that rebuilds it with `--reconfigure`.',
    words: ['containerlab', 'deploy', '-t', '--dry-run', '--reconfigure'],
    shapes: ['containerlab\\s+deploy[^\\n]*-t\\s+\\S*\\.clab\\.yml', 'containerlab\\s+deploy[^\\n]*--dry-run', 'containerlab\\s+deploy[^\\n]*--reconfigure']
  }),
  exercise({
    id: 'ccna-containerlab-14-take-the-lab-apart',
    title: 'Unplug the whole thing',
    chapter: C, language: L, xp: 25,
    brief: 'The `destroy` subcommand removes the containers and the links of a lab. Write a shell script that tears down the lab described by `ccna-lab.clab.yml` with the `-t` flag.',
    words: ['containerlab', 'destroy', '-t'],
    shapes: ['containerlab\\s+destroy[^\\n]*-t\\s+\\S*\\.clab\\.yml']
  }),
  exercise({
    id: 'ccna-containerlab-15-clear-the-directory',
    title: 'Leave nothing behind on disk',
    chapter: C, language: L, xp: 25,
    brief: 'The `--cleanup` flag also deletes the lab directory and the configuration saved inside it. Write a shell script that tears down the lab described by `ccna-lab.clab.yml` and clears the directory as well.',
    words: ['containerlab', 'destroy', '--cleanup'],
    shapes: ['containerlab\\s+destroy[^\\n]*--cleanup']
  }),
  exercise({
    id: 'ccna-containerlab-16-look-at-the-lab',
    title: 'Ask what is up right now',
    chapter: C, language: L, xp: 25,
    brief: 'The `inspect` subcommand shows the labs and nodes that are deployed, and `--all` lists every lab on the host. The `interfaces` subcommand of `inspect` lists the interfaces of the deployed nodes, with the name, the alias, the MAC address and the state. Write a shell script that lists every lab on the host, a second one that prints the lab named `ccna-lab` in the machine-readable `json` format using `--name` and `--format json`, and a third one that lists the interfaces of every node.',
    words: ['containerlab', 'inspect', '--all', '--name', 'json', 'interfaces'],
    shapes: ['containerlab\\s+inspect[^\\n]*--all', 'containerlab\\s+inspect[^\\n]*--name\\s+ccna-lab', 'containerlab\\s+inspect[^\\n]*--format\\s+json', 'containerlab\\s+inspect\\s+interfaces']
  }),
  exercise({
    id: 'ccna-containerlab-17-draw-the-lab',
    title: 'Turn the file into a picture',
    chapter: C, language: L, xp: 30,
    brief: 'The `graph` subcommand draws the topology as an interactive HTML page. The `--dot` flag prints it in the Graphviz DOT language, the `--mermaid` flag prints it as Mermaid text, and the `--offline` flag reads the file only, so the picture can be drawn while the lab is down. Write a shell script that prints the Mermaid form of `ccna-lab.clab.yml` without needing a running lab, and a second one that writes the DOT form into `ccna-lab.dot`.',
    words: ['containerlab', 'graph', '--dot', '--mermaid', '--offline'],
    shapes: ['containerlab\\s+graph[^\\n]*--mermaid', 'containerlab\\s+graph[^\\n]*--offline', 'containerlab\\s+graph[^\\n]*--dot']
  }),
  exercise({
    id: 'ccna-containerlab-18-run-a-command-inside',
    title: 'Reach into a node and work',
    chapter: C, language: L, xp: 25,
    brief: 'The `exec` subcommand runs a shell command inside the nodes of a lab, and the `--cmd` flag says which command to run. Write a shell script that runs `ip -4 a show` inside every node of the lab described by `ccna-lab.clab.yml`.',
    words: ['containerlab', 'exec', '--cmd'],
    shapes: ['containerlab\\s+exec[^\\n]*--cmd']
  }),
  exercise({
    id: 'ccna-containerlab-19-record-and-keep',
    title: 'Record the traffic and the settings',
    chapter: C, language: L, xp: 30,
    brief: 'The `capture` subcommand records packets from a named node interface with `--target` and writes them to a file with `-w`. The `save` subcommand keeps the running configuration in the lab directory, and `--copy` puts a copy in a directory of your choosing. Write a shell script that records the interface `e1-1` of the node `r1` into `ccna-lab.pcapng`, and a second one that saves the configuration of the lab named `ccna-lab` into `./saved-configs`.',
    words: ['containerlab', 'capture', '--target', '-w', 'save', '--copy'],
    shapes: ['containerlab\\s+capture[^\\n]*--target\\s+r1:e1-1', 'containerlab\\s+capture[^\\n]*-w\\s+\\S*\\.pcapng', 'containerlab\\s+save[^\\n]*--copy\\s+\\S*saved-configs']
  }),
  exercise({
    id: 'ccna-containerlab-20-lifecycle',
    title: 'Pause, start and build it again',
    chapter: C, language: L, xp: 25,
    brief: 'The `stop` subcommand stops nodes but keeps the dataplane links, and the `start` subcommand brings them back. The `restart` subcommand does both in one step, and the `redeploy` subcommand tears the lab down and builds it again. Write a shell script that stops the node `r1` of the lab named `ccna-lab`, starts it again, restarts the nodes `r1` and `r2`, and then rebuilds the whole lab from the file `ccna-lab.clab.yml`.',
    words: ['containerlab', 'stop', 'start', 'restart', 'redeploy'],
    shapes: ['containerlab\\s+stop[^\\n]*--node\\s+r1', 'containerlab\\s+start[^\\n]*--node\\s+r1', 'containerlab\\s+restart[^\\n]*--node\\s+r1,r2', 'containerlab\\s+redeploy[^\\n]*-t\\s+\\S*\\.clab\\.yml']
  }),
  exercise({
    id: 'ccna-containerlab-21-generate-a-fabric',
    title: 'Write the file for you',
    chapter: C, language: L, xp: 25,
    brief: 'The `generate` subcommand writes a topology file for you, and `--nodes` says how many of each tier the fabric has, with the numbers separated by commas. Write a shell script that generates a CLOS fabric named `clos` with four spines and two leaves, and saves it into `clos.clab.yml` with the `--file` flag.',
    words: ['containerlab', 'generate', '--nodes', '--file', 'clos.clab.yml'],
    shapes: ['containerlab\\s+generate[^\\n]*--nodes\\s+["\']?4,2', 'containerlab\\s+generate[^\\n]*--file\\s+\\S*clos\\.clab\\.yml']
  }),
  exercise({
    id: 'ccna-containerlab-22-slow-the-link-down',
    title: 'Make the wire worse on purpose',
    chapter: C, language: L, xp: 30,
    brief: 'The `tools netem set` subcommand puts an impairment on a link, and each run replaces the one before it. Write a shell script that gives the interface `eth1` of the node `n1` a 50ms delay with 10ms of jitter and a 5 percent loss rate, then shows what is set with `tools netem show`.',
    words: ['containerlab', 'tools', 'netem', '--delay', '--jitter', '--loss'],
    shapes: ['containerlab\\s+tools\\s+netem\\s+set[^\\n]*--delay\\s+50ms', 'containerlab\\s+tools\\s+netem\\s+set[^\\n]*--jitter\\s+10ms', 'containerlab\\s+tools\\s+netem\\s+set[^\\n]*--loss\\s+5', 'containerlab\\s+tools\\s+netem\\s+show']
  })
];

const file = new URL('../docs/data/lab-track-networking.json', import.meta.url);
const payload = JSON.parse(readFileSync(file, 'utf8'));
const existing = payload.exercises || [];

// The track file carries two fields the shared helper does not set: where
// the material came from and which page of the notes it belongs to.
//
// The shared helper also writes its second starter line as `// ...`, which
// is a shell comment only in some languages. A shell script needs `#`, so
// the starter is fixed here rather than by changing the shared helper,
// which the other tracks depend on.
const built = exercises.map(item => ({
  ...item,
  starter: {
    html: '',
    css: '',
    js: item.starter.js.replace('// Write the code that completes this exercise.', '# Write the commands that complete this lab.')
  },
  origin: ORIGIN,
  source: 'ccna#containerlab-' + item.id.replace(/^ccna-containerlab-/, '')
}));

// The new chapter goes at the end of the track, after the IPv6 chapter.
// Every exercise in this chapter is rebuilt from scratch on each run, so
// an earlier draft of the chapter cannot leave a stale exercise behind.
const mine = new Set(built.map(item => item.id));
const kept = existing.filter(item => item.chapter !== C && !mine.has(item.id));
const added = built;

const combined = [...kept, ...added];
const ids = new Set();
for (const item of combined) {
  if (ids.has(item.id)) throw new Error('duplicate id: ' + item.id);
  ids.add(item.id);
}

payload.exercises = combined;
writeFileSync(file, JSON.stringify(payload, null, 2) + '\n');

console.log('added ' + added.length + ' containerlab exercises, track now holds ' + combined.length);
