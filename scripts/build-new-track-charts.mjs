/**
 * The charts for the four newest tracks.
 *
 * A chart is attached to a material block by its title, so the entry
 * key here has to be a title that appears exactly once in the chapter
 * module. The numbers are facts the chapter already states, so a chart
 * never contradicts the paragraph beside it.
 *
 * Run: node scripts/build-new-track-charts.mjs
 *
 * The script writes into docs/course-charts-data.js, which is the
 * source of truth: scripts/charts.mjs add copies the charts into the
 * chapter modules, and scripts/charts-from-chapters.mjs reads them back.
 */

import { readFileSync, writeFileSync } from 'node:fs';

const FILE = new URL('../docs/course-charts-data.js', import.meta.url);

/** The colours the chart renderer uses. */
const C = {
  blue: '#65b2ff',
  lime: '#95ffa4',
  orange: '#ffb86c',
  violet: '#b9a6ff',
  cyan: '#63f2f1',
  pink: '#f92672'
};

/** The charts of the Data Engineering track. */
const DATA_ENGINEERING = {
  'Why the partition matters': {
    kind: 'meters',
    title: 'How much of a table a one-week query reads',
    caption: 'A table partitioned by date and queried over the last week reads one partition, not the whole table.',
    data: [
      { label: 'Read by the query', value: 1, max: 100, color: C.lime },
      { label: 'Skipped by the query', value: 99, max: 100, color: C.blue }
    ]
  },
  'The star schema': {
    kind: 'bar',
    title: 'The tables in a star schema',
    caption: 'One fact table holds the measures and each dimension holds one descriptive attribute.',
    data: [
      { label: 'Fact table', value: 1, color: C.orange },
      { label: 'Dimension tables', value: 4, color: C.blue }
    ]
  },
  'Slowly changing dimensions': {
    kind: 'bar',
    title: 'What each type does to the old row',
    caption: 'Type 1 loses the history and type 2 keeps it, which is why a report can still be right about last year.',
    data: [
      { label: 'Type 1 — rows kept', value: 1, color: C.pink },
      { label: 'Type 2 — rows kept', value: 2, color: C.lime }
    ]
  },
  'The DAG': {
    kind: 'bar',
    title: 'How a task failure spreads',
    caption: 'A failed task stops everything downstream of it and leaves everything else running.',
    data: [
      { label: 'Tasks stopped', value: 1, color: C.pink },
      { label: 'Tasks unaffected', value: 1, color: C.lime }
    ]
  },
  'Staging, intermediate and mart': {
    kind: 'bar',
    title: 'The three layers and what each one does',
    caption: 'The mart is the only layer a consumer may depend on, and that is what keeps a source change contained.',
    data: [
      { label: 'Staging', value: 1, color: C.blue },
      { label: 'Intermediate', value: 2, color: C.violet },
      { label: 'Mart', value: 3, color: C.orange }
    ]
  },
  'Materialisation': {
    kind: 'bar',
    title: 'What each materialisation costs',
    caption: 'A view is cheap to write and expensive to read; a table is the other way round.',
    data: [
      { label: 'View — write cost', value: 1, color: C.lime },
      { label: 'View — read cost', value: 3, color: C.pink },
      { label: 'Table — write cost', value: 3, color: C.pink },
      { label: 'Table — read cost', value: 1, color: C.lime }
    ]
  },
  'Tests': {
    kind: 'bar',
    title: 'The two tests that belong on every key',
    caption: 'Unique and not-null catch the mistakes that break every join downstream.',
    data: [
      { label: 'unique', value: 1, color: C.blue },
      { label: 'not_null', value: 1, color: C.blue },
      { label: 'Business rules', value: 3, color: C.orange }
    ]
  },
  'The producer and the consumer': {
    kind: 'bar',
    title: 'How the parallelism scales',
    caption: 'Every partition in a consumer group is read by exactly one consumer, so the ceiling is the partition count.',
    data: [
      { label: 'Partitions', value: 6, color: C.violet },
      { label: 'Consumers', value: 3, color: C.cyan },
      { label: 'Partitions per consumer', value: 2, color: C.orange }
    ]
  },
  'Late data and the watermark': {
    kind: 'bar',
    title: 'What the allowed lateness buys',
    caption: 'A five-minute allowance keeps almost everything and costs five minutes of waiting.',
    data: [
      { label: 'No allowance — records kept', value: 90, color: C.pink },
      { label: 'Five minutes — records kept', value: 99, color: C.lime },
      { label: 'No allowance — wait', value: 0, color: C.pink },
      { label: 'Five minutes — wait', value: 5, color: C.orange }
    ]
  },
  'The small-file problem': {
    kind: 'bar',
    title: 'Ten thousand tiny files against one large one',
    caption: 'The listing and metadata cost dominates the read, which is why compaction exists.',
    data: [
      { label: 'Ten thousand small files', value: 10000, color: C.pink },
      { label: 'One compacted file', value: 1, color: C.lime }
    ]
  },
  'What a full refresh costs': {
    kind: 'bar',
    title: 'What each nightly load writes',
    caption: 'A full refresh writes every row every night; an incremental load writes only what changed.',
    data: [
      { label: 'Full refresh — rows written', value: 100, color: C.pink },
      { label: 'Incremental — rows written', value: 2, color: C.lime }
    ]
  },
  'When a run fails': {
    kind: 'bar',
    title: 'The order of the recovery',
    caption: 'Find the cause, fix it, run the missing window, and only then carry on.',
    data: [
      { label: 'Diagnose', value: 1, color: C.blue },
      { label: 'Fix the cause', value: 2, color: C.orange },
      { label: 'Run the missing window', value: 3, color: C.violet },
      { label: 'Carry on', value: 4, color: C.lime }
    ]
  }
};

/** The charts of the Cloud track. */
const CLOUD = {
  'The three clouds, the same seven things': {
    kind: 'bar',
    title: 'The same idea under three names',
    caption: 'One course covers the concept; the three clouds only change the words you look up.',
    data: [
      { label: 'AWS', value: 1, color: C.orange },
      { label: 'Azure', value: 1, color: C.blue },
      { label: 'GCP', value: 1, color: C.lime }
    ]
  },
  'Public and private, and the NAT gateway': {
    kind: 'bar',
    title: 'Who can reach whom',
    caption: 'A public instance is reachable from the internet; a private one reaches it only through the NAT gateway.',
    data: [
      { label: 'Public instance — inbound from the internet', value: 1, color: C.pink },
      { label: 'Private instance — inbound from the internet', value: 0, color: C.lime },
      { label: 'Private instance — outbound through the NAT', value: 1, color: C.lime }
    ]
  },
  'The route table decides the path': {
    kind: 'bar',
    title: 'How the most specific route wins',
    caption: 'A /24 route beats the default route, and that is how traffic is kept inside the network.',
    data: [
      { label: '10.0.2.0/24 — prefix length', value: 24, color: C.blue },
      { label: '0.0.0.0/0 — prefix length', value: 0, color: C.orange }
    ]
  },
  'The security group is the stateful firewall': {
    kind: 'bar',
    title: 'What a stateful rule saves you',
    caption: 'An allowed reply comes back automatically, so you never write the return rule.',
    data: [
      { label: 'Rules you write for a request', value: 1, color: C.blue },
      { label: 'Rules you would write without state', value: 2, color: C.orange }
    ]
  },
  'The load balancer and the health check': {
    kind: 'bar',
    title: 'A health check that returns 404',
    caption: 'The load balancer believes every instance is broken and takes all of them out of service.',
    data: [
      { label: 'Instances in rotation', value: 0, color: C.pink },
      { label: 'Instances out of service', value: 3, color: C.orange }
    ]
  },
  'Users, roles and the difference between them': {
    kind: 'bar',
    title: 'What each identity carries',
    caption: 'A person has credentials; a role has permissions and borrows a credential for a limited time.',
    data: [
      { label: 'User — stored credentials', value: 1, color: C.pink },
      { label: 'Role — stored credentials', value: 0, color: C.lime },
      { label: 'Role — short-lived credentials', value: 1, color: C.lime }
    ]
  },
  'The least-privilege policy': {
    kind: 'bar',
    title: 'A wildcard policy against a scoped one',
    caption: 'The wildcard is the same as having no policy, and it is the commonest thing to find in a review.',
    data: [
      { label: 'Wildcard — actions granted', value: 100, color: C.pink },
      { label: 'Scoped — actions granted', value: 3, color: C.lime }
    ]
  },
  'The instance and what it costs': {
    kind: 'bar',
    title: 'What you pay for in each state',
    caption: 'You pay for the hours it runs, not the hours you use it; a stopped instance keeps its disk.',
    data: [
      { label: 'Running — billed hours', value: 1, color: C.pink },
      { label: 'Stopped — billed hours', value: 0, color: C.lime },
      { label: 'Running — disk retained', value: 1, color: C.orange },
      { label: 'Stopped — disk retained', value: 1, color: C.orange }
    ]
  },
  'The instance types and the burst credit': {
    kind: 'bar',
    title: 'The three instance families',
    caption: 'The burstable family runs at its baseline once the credits are gone, which is the surprise.',
    data: [
      { label: 'General purpose', value: 2, color: C.blue },
      { label: 'Compute optimised', value: 3, color: C.orange },
      { label: 'Memory optimised', value: 2, color: C.violet },
      { label: 'Burstable — baseline', value: 1, color: C.pink }
    ]
  },
  'The autoscaling group': {
    kind: 'bar',
    title: 'The floor and the ceiling',
    caption: 'The minimum matters as much as the target: two instances survive the first one failing.',
    data: [
      { label: 'Minimum instances', value: 2, color: C.lime },
      { label: 'Target CPU per cent', value: 50, color: C.orange }
    ]
  },
  'Spot instances': {
    kind: 'bar',
    title: 'What the notice gives you',
    caption: 'Two minutes is enough to checkpoint and move on, and a system that ignores it loses work.',
    data: [
      { label: 'Notice in minutes', value: 2, color: C.pink },
      { label: 'Price against on-demand per cent', value: 70, color: C.lime }
    ]
  },
  'The serverless function': {
    kind: 'bar',
    title: 'What a function is billed on',
    caption: 'Requests and running time are billed; the time it exists is not.',
    data: [
      { label: 'Requests', value: 1, color: C.blue },
      { label: 'Running time', value: 1, color: C.orange },
      { label: 'Idle time', value: 0, color: C.lime }
    ]
  },
  'The bucket and its two halves': {
    kind: 'bar',
    title: 'What an object store has and has not',
    caption: 'There is no directory and no rename, so a rename is a copy and a delete.',
    data: [
      { label: 'Flat key namespace', value: 1, color: C.blue },
      { label: 'Directories', value: 0, color: C.pink },
      { label: 'Rename', value: 0, color: C.pink }
    ]
  },
  'Private by default, and how it stops being': {
    kind: 'bar',
    title: 'The three things that can open a bucket',
    caption: 'The public access block is the safety net, and it should be on before the bucket is used.',
    data: [
      { label: 'Public access block', value: 1, color: C.lime },
      { label: 'Bucket policy', value: 1, color: C.orange },
      { label: 'Object ACL', value: 1, color: C.pink }
    ]
  },
  'Versioning and the deleted object': {
    kind: 'bar',
    title: 'What a delete does with versioning on',
    caption: 'The delete writes a marker and the old version is still there.',
    data: [
      { label: 'Versions kept after a delete', value: 1, color: C.lime },
      { label: 'Versions kept without versioning', value: 0, color: C.pink }
    ]
  },
  'The managed database': {
    kind: 'bar',
    title: 'Why memory is the thing that runs out first',
    caption: 'A query that spills to disk is a query that is a hundred times slower.',
    data: [
      { label: 'Query in memory', value: 1, color: C.lime },
      { label: 'Query spilling to disk', value: 100, color: C.pink }
    ]
  },
  'The read replica': {
    kind: 'bar',
    title: 'What the replica does and does not give you',
    caption: 'It takes the read load off the primary, and it lags, so a write-then-read can miss its own write.',
    data: [
      { label: 'Reads served by the replica', value: 1, color: C.lime },
      { label: 'Read-your-write guaranteed', value: 0, color: C.pink }
    ]
  },
  'The budget is the first control': {
    kind: 'bar',
    title: 'What a budget alert does',
    caption: 'It notifies you when the spend crosses the threshold; it does not stop anything by itself.',
    data: [
      { label: 'Notifies', value: 1, color: C.lime },
      { label: 'Caps the spend', value: 0, color: C.pink },
      { label: 'Blocks new resources', value: 0, color: C.pink }
    ]
  },
  'The instance-hour': {
    kind: 'bar',
    title: 'The instance-hours you pay for',
    caption: 'The hours it runs, not the hours it is used.',
    data: [
      { label: 'Hours billed while running', value: 24, color: C.pink },
      { label: 'Hours actually used', value: 6, color: C.lime }
    ]
  }
};

/** The charts of the Kubernetes track. */
const KUBERNETES = {
  'The image and the layer': {
    kind: 'bar',
    title: 'How a change moves through the layers',
    caption: 'Each layer is cached, so only the layers that changed are rebuilt and pushed.',
    data: [
      { label: 'Base layers rebuilt', value: 0, color: C.lime },
      { label: 'Application layer rebuilt', value: 1, color: C.orange }
    ]
  },
  'The order that makes the build fast': {
    kind: 'bar',
    title: 'Copy order in a Dockerfile',
    caption: 'The dependency layer is copied before the source, so a source change does not invalidate the install.',
    data: [
      { label: 'Dependency layer', value: 1, color: C.blue },
      { label: 'Source layer', value: 2, color: C.orange }
    ]
  },
  'The multi-stage build': {
    kind: 'bar',
    title: 'What ends up in the final image',
    caption: 'The builder stage is left behind, so the compiler never ships.',
    data: [
      { label: 'Stages in the build', value: 2, color: C.violet },
      { label: 'Stages in the final image', value: 1, color: C.lime }
    ]
  },
  'Running as a normal user': {
    kind: 'bar',
    title: 'Who the process runs as',
    caption: 'A container that runs as root is a container where a shell is one escalation away from the host.',
    data: [
      { label: 'Non-root user', value: 1, color: C.lime },
      { label: 'Root user', value: 1, color: C.pink }
    ]
  },
  'The tag and the digest': {
    kind: 'bar',
    title: 'What a deployment actually pins',
    caption: 'A tag is a name that can be moved; a digest is the content itself.',
    data: [
      { label: 'Tag — mutable', value: 1, color: C.pink },
      { label: 'Digest — immutable', value: 1, color: C.lime }
    ]
  },
  'The deployment and the label': {
    kind: 'bar',
    title: 'The objects a Deployment owns',
    caption: 'The Deployment owns a ReplicaSet, and the ReplicaSet owns the pods.',
    data: [
      { label: 'Deployment', value: 1, color: C.violet },
      { label: 'ReplicaSet', value: 1, color: C.blue },
      { label: 'Pods', value: 3, color: C.orange }
    ]
  },
  'The service and the stable name': {
    kind: 'bar',
    title: 'The three ways a service can be reached',
    caption: 'Only the LoadBalancer type gets a public address, and the NodePort type opens a port on every node.',
    data: [
      { label: 'ClusterIP — inside the cluster', value: 1, color: C.blue },
      { label: 'NodePort — on every node', value: 1, color: C.orange },
      { label: 'LoadBalancer — public address', value: 1, color: C.lime }
    ]
  },
  'The rolling update': {
    kind: 'bar',
    title: 'The default rolling-update settings',
    caption: 'A quarter may be unavailable at once and a quarter may run above the desired count.',
    data: [
      { label: 'maxUnavailable per cent', value: 25, color: C.orange },
      { label: 'maxSurge per cent', value: 25, color: C.blue }
    ]
  },
  'The ConfigMap': {
    kind: 'bar',
    title: 'The two ways a ConfigMap reaches a pod',
    caption: 'A mounted volume updates in place; an environment variable does not.',
    data: [
      { label: 'Volume — updates in place', value: 1, color: C.lime },
      { label: 'Environment — updates in place', value: 0, color: C.pink }
    ]
  },
  'The Secret': {
    kind: 'bar',
    title: 'What a Secret is, and is not',
    caption: 'Base64 is not encryption, so the value needs encryption at rest and tight RBAC.',
    data: [
      { label: 'Encoded in base64', value: 1, color: C.orange },
      { label: 'Encrypted at rest by default', value: 0, color: C.pink }
    ]
  },
  'The quota and the limit range': {
    kind: 'bar',
    title: 'What each one does',
    caption: 'A LimitRange sets the defaults; a ResourceQuota caps the total the namespace may use.',
    data: [
      { label: 'LimitRange — sets defaults', value: 1, color: C.blue },
      { label: 'ResourceQuota — sets a ceiling', value: 1, color: C.pink }
    ]
  },
  'The claim and the class': {
    kind: 'bar',
    title: 'How a claim gets its storage',
    caption: 'The class names the provisioner and the tier, and the binder matches the claim to a volume.',
    data: [
      { label: 'Claim', value: 1, color: C.blue },
      { label: 'Storage class', value: 1, color: C.violet },
      { label: 'Bound volume', value: 1, color: C.lime }
    ]
  },
  'The access mode': {
    kind: 'bar',
    title: 'The three access modes',
    caption: 'ReadWriteOnce is a node-level restriction, which is why a database pod needs to stay on one node.',
    data: [
      { label: 'ReadWriteOnce — one node', value: 1, color: C.orange },
      { label: 'ReadWriteMany — many nodes', value: 1, color: C.lime },
      { label: 'ReadOnlyMany — many nodes, read only', value: 1, color: C.blue }
    ]
  },
  'The scheduler and the requests': {
    kind: 'bar',
    title: 'What the scheduler reads',
    caption: 'The requests are the reserved amount; the limits are the cap the eviction acts on.',
    data: [
      { label: 'CPU request', value: 1, color: C.blue },
      { label: 'Memory request', value: 1, color: C.violet },
      { label: 'CPU limit', value: 1, color: C.orange },
      { label: 'Memory limit', value: 1, color: C.pink }
    ]
  },
  'The taint and the toleration': {
    kind: 'bar',
    title: 'How a taint keeps pods off a node',
    caption: 'The taint is the refusal and the toleration is the pass for the pods that belong there.',
    data: [
      { label: 'Ordinary pods on the tainted node', value: 0, color: C.pink },
      { label: 'Tolerating pods on the tainted node', value: 1, color: C.lime }
    ]
  },
  'Reading why a pod will not start': {
    kind: 'bar',
    title: 'The common reasons a pod is pending',
    caption: 'The events at the bottom of the describe output name the reason.',
    data: [
      { label: 'Not enough CPU on any node', value: 1, color: C.orange },
      { label: 'Not enough memory on any node', value: 1, color: C.orange },
      { label: 'Node selector matches nothing', value: 1, color: C.pink },
      { label: 'Image could not be pulled', value: 1, color: C.blue }
    ]
  },
  'The drain': {
    kind: 'bar',
    title: 'What a drain does in order',
    caption: 'It cordons the node, evicts the pods and honours the disruption budgets on the way.',
    data: [
      { label: 'Cordon', value: 1, color: C.blue },
      { label: 'Evict the pods', value: 2, color: C.orange },
      { label: 'Check the budgets', value: 3, color: C.pink }
    ]
  },
  'The upgrade': {
    kind: 'bar',
    title: 'The order of a cluster upgrade',
    caption: 'The control plane goes first, then the nodes, one at a time, so the API stays available.',
    data: [
      { label: 'Control plane', value: 1, color: C.violet },
      { label: 'First node', value: 2, color: C.blue },
      { label: 'Remaining nodes', value: 3, color: C.orange }
    ]
  }
};

/** The charts of the Cybersecurity track. */
const SECURITY = {
  'The vocabulary': {
    kind: 'bar',
    title: 'The five words and how they relate',
    caption: 'An asset has a vulnerability, a threat exploits it, and a control reduces the resulting risk.',
    data: [
      { label: 'Asset — what you protect', value: 1, color: C.blue },
      { label: 'Vulnerability — the weakness', value: 1, color: C.orange },
      { label: 'Threat — the cause of harm', value: 1, color: C.pink },
      { label: 'Control — the measure', value: 1, color: C.lime },
      { label: 'Risk — what you measure', value: 1, color: C.violet }
    ]
  },
  'The scoring and the policy': {
    kind: 'bar',
    title: 'What drives the score',
    caption: 'Severity alone is an input; the asset value and the exploitability decide the order.',
    data: [
      { label: 'Severity', value: 1, color: C.orange },
      { label: 'Exploitability', value: 1, color: C.pink },
      { label: 'Asset value', value: 1, color: C.blue }
    ]
  },
  'The three primitives': {
    kind: 'bar',
    title: 'The three primitives and what each one gives',
    caption: 'Hashing checks equality, symmetric encryption hides data, asymmetric encryption signs and agrees.',
    data: [
      { label: 'Hashing — integrity', value: 1, color: C.blue },
      { label: 'Symmetric — confidentiality', value: 1, color: C.violet },
      { label: 'Asymmetric — authenticity', value: 1, color: C.lime }
    ]
  },
  'The symmetric cipher and the nonce': {
    kind: 'bar',
    title: 'Why the nonce is never reused',
    caption: 'The same key and the same nonce give the same ciphertext, and that is what breaks it.',
    data: [
      { label: 'Unique nonce — safe', value: 1, color: C.lime },
      { label: 'Reused nonce — safe', value: 0, color: C.pink }
    ]
  },
  'The key derivation function': {
    kind: 'bar',
    title: 'Why the work factor exists',
    caption: 'The factor is set so that each guess costs the attacker far more than it costs the server.',
    data: [
      { label: 'Server cost per login', value: 1, color: C.lime },
      { label: 'Attacker cost per guess', value: 100000, color: C.pink }
    ]
  },
  'The rotation': {
    kind: 'bar',
    title: 'What rotating the key bounds',
    caption: 'How much data one key ever protects, and therefore how much a leak costs.',
    data: [
      { label: 'Days one key protects', value: 90, color: C.blue },
      { label: 'Days one key protects without rotation', value: 3650, color: C.pink }
    ]
  },
  'Least privilege': {
    kind: 'bar',
    title: 'The permissions a role actually needs',
    caption: 'Every extra permission is risk with no benefit until somebody uses it.',
    data: [
      { label: 'Permissions needed', value: 3, color: C.lime },
      { label: 'Permissions granted', value: 12, color: C.pink }
    ]
  },
  'The roles and the policy': {
    kind: 'bar',
    title: 'The three parts of a policy',
    caption: 'Effect, actions and resources — and the wildcard stands in for all three at once.',
    data: [
      { label: 'Effect', value: 1, color: C.blue },
      { label: 'Actions', value: 1, color: C.violet },
      { label: 'Resources', value: 1, color: C.orange },
      { label: 'Wildcards', value: 1, color: C.pink }
    ]
  },
  'The boundary': {
    kind: 'bar',
    title: 'The boundary against what is granted',
    caption: 'A permission boundary is the ceiling on what a delegate can hand on.',
    data: [
      { label: 'Granted by the policy', value: 20, color: C.orange },
      { label: 'Allowed by the boundary', value: 5, color: C.lime }
    ]
  },
  'The firewall rule': {
    kind: 'bar',
    title: 'What a default-deny rule leaves open',
    caption: 'Nothing, which is the point: the rules that follow are the only traffic that passes.',
    data: [
      { label: 'Traffic allowed by default', value: 0, color: C.lime },
      { label: 'Rules you write explicitly', value: 4, color: C.blue }
    ]
  },
  'The segmentation': {
    kind: 'bar',
    title: 'The zones and the paths between them',
    caption: 'Segmentation limits the blast radius of a compromised host and makes lateral movement hard.',
    data: [
      { label: 'Zones', value: 3, color: C.violet },
      { label: 'Paths allowed between them', value: 2, color: C.orange },
      { label: 'Paths blocked', value: 4, color: C.lime }
    ]
  },
  'The host firewall': {
    kind: 'bar',
    title: 'Where the host firewall sits',
    caption: 'It is the last control before a host that has already been reached.',
    data: [
      { label: 'Network firewall', value: 1, color: C.blue },
      { label: 'Host firewall', value: 1, color: C.violet },
      { label: 'Application control', value: 1, color: C.orange }
    ]
  },
  'The disk encryption': {
    kind: 'bar',
    title: 'What encryption at rest does and does not cover',
    caption: 'It protects a stolen disk; it does nothing once the machine is running and unlocked.',
    data: [
      { label: 'A stolen disk — protected', value: 1, color: C.lime },
      { label: 'A running unlocked machine — protected', value: 0, color: C.pink }
    ]
  },
  'The patch': {
    kind: 'bar',
    title: 'Why the deadline is set by risk',
    caption: 'An internet-facing flaw with a known exploit does not wait for the monthly window.',
    data: [
      { label: 'Days to patch an internet-facing flaw', value: 7, color: C.pink },
      { label: 'Days to patch an internal flaw', value: 90, color: C.blue }
    ]
  },
  'The shape of an incident': {
    kind: 'bar',
    title: 'The phases in order',
    caption: 'Preparation comes first, because it is what makes the rest possible.',
    data: [
      { label: 'Preparation', value: 1, color: C.blue },
      { label: 'Detection and analysis', value: 2, color: C.violet },
      { label: 'Containment', value: 3, color: C.orange },
      { label: 'Eradication', value: 4, color: C.pink },
      { label: 'Recovery', value: 5, color: C.lime },
      { label: 'Lessons learned', value: 6, color: C.cyan }
    ]
  },
  'The evidence': {
    kind: 'bar',
    title: 'What is destroyed by a reboot',
    caption: 'A power-off takes the process list, the connections and the memory with it.',
    data: [
      { label: 'Survives a reboot', value: 1, color: C.lime },
      { label: 'Lost on a reboot', value: 3, color: C.pink }
    ]
  },
  'The baseline': {
    kind: 'bar',
    title: 'How much of the traffic is normal',
    caption: 'A baseline of ordinary behaviour is what makes an unusual use of an ordinary tool visible.',
    data: [
      { label: 'Baseline events per day', value: 100, color: C.blue },
      { label: 'Events on a quiet day', value: 20, color: C.lime },
      { label: 'Events on the day of the incident', value: 100, color: C.pink }
    ]
  }
};

/** The tracks, and the charts of each. */
const TRACKS = [
  ['data-engineering-chapters.js', DATA_ENGINEERING],
  ['cloud-chapters.js', CLOUD],
  ['kubernetes-chapters.js', KUBERNETES],
  ['security-chapters.js', SECURITY]
];

/**
 * The charts of one track, as the source text the data file holds.
 *
 * @param {string} file the chapter module file name
 * @param {object} charts the charts of the track
 * @returns {string} the charts as source text
 */
function renderCharts(file, charts) {
  const entries = Object.entries(charts).map(([title, chart]) => {
    const escaped = title.replace(/'/g, "\\'");
    const lines = [
      `    '${escaped}': {`,
      `      kind: '${chart.kind}',`,
      `      title: '${chart.title.replace(/'/g, "\\'")}',`,
      `      caption: '${chart.caption.replace(/'/g, "\\'")}',`,
      '      data: ['
    ];
    chart.data.forEach((row, index) => {
      const parts = Object.entries(row).map(([key, value]) => {
        if (typeof value === 'string') return `${key}: '${value.replace(/'/g, "\\'")}'`;
        return `${key}: ${value}`;
      });
      const comma = index === chart.data.length - 1 ? '' : ',';
      lines.push(`        { ${parts.join(', ')} }${comma}`);
    });
    lines.push('      ]');
    lines.push('    }');
    return lines.join('\n');
  });
  return `  '${file}': {\n${entries.join(',\n')}\n  }`;
}

const source = readFileSync(FILE, 'utf8');

// The banks are written into the object literal, before the closing
// brace that ends it. The tail of the file holds the helper function,
// which is left alone.
const start = source.indexOf('export const COURSE_CHARTS = {');
if (start < 0) throw new Error('the charts object was not found in course-charts-data.js');
const bodyStart = source.indexOf('\n', start) + 1;

// The end of the object literal is the `};` on a line of its own.
const lines = source.slice(bodyStart).split('\n');
let end = -1;
for (let i = 0; i < lines.length; i += 1) {
  if (lines[i] === '};') {
    end = i;
    break;
  }
}
if (end < 0) throw new Error('the end of the charts object was not found');

const head = source.slice(0, bodyStart);
const tail = lines.slice(end).join('\n');

// A track that already has charts in the file is left alone, so the
// script can be run again without duplicating anything.
const existing = lines.slice(0, end).join('\n');
const additions = TRACKS
  .filter(([file]) => !existing.includes(`'${file}':`))
  .map(([file, charts]) => renderCharts(file, charts));

if (!additions.length) {
  console.log('the charts of the new tracks are already in the file');
} else {
  const body = existing.replace(/\s+$/, '');
  const merged = body ? body + ',\n' + additions.join(',\n') : additions.join('\n');
  writeFileSync(FILE, head + merged + '\n' + tail, 'utf8');
  console.log('wrote ' + additions.length + ' chart sets to course-charts-data.js');
}
