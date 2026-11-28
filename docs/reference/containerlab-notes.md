# Containerlab — Reference Notes for a CCNA-Level Networking Lab Course

Research notes compiled from the official documentation at <https://containerlab.dev>.
Every fact below was taken from a page that was actually read; anything I could not
confirm is called out explicitly in **§9 Unconfirmed / Ambiguous**.

**Documentation snapshot:** the site was serving release-notes content for **0.83**
(`https://containerlab.dev/rn/0.83/`) as the "latest" at the time of reading, but the
`version` command page still shows `0.69.3` in its sample output. Version numbers in
this document are therefore illustrative only.

---

## 1. What containerlab is

Containerlab is a single-binary command-line tool that lets you build a virtual
network lab out of containers. You describe the lab you want in a YAML file — which
devices ("nodes") to run, what container image each device runs, and which interface
of which device is cabled to which interface of which other device — and containerlab
starts the containers, plugs virtual Ethernet cables ("veth" pairs) between them,
gives every node an address on a shared management network so you can SSH into it,
and later tears it all down. The kind of device a node emulates is chosen by a
"kind" key: the same YAML file can hold a Nokia SR Linux router, an Arista cEOS
switch, a Juniper cRPD router, a plain Linux box, or a Linux bridge acting as a
switch. Because the lab is defined in a file rather than clicked together in a GUI,
it can be committed to git, shared with a classmate, or launched automatically in CI
with a single command. The docs put it this way: *"Containerlab provides a CLI for
orchestrating and managing container-based networking labs."* Docker is the only
additional software required for container-based labs; a newer experimental runtime
called Clabernetes (`c9s`) runs the same topologies on Kubernetes.

---

## 2. The CLI commands

Containerlab is invoked as `containerlab <command>` and is usually shortened to
`clab`. Many commands have a short alias. The `containerlab` binary also has
**global flags** that apply across commands, most importantly `-t/--topo`.

### Global flags

| Flag | Description | Default |
|---|---|---|
| `-t`, `--topo` | Topology definition file. A directory is searched for `.clab.yml`/`.clab.yaml`; `-` reads from stdin. Remote Git, HTTP(S) and S3 sources are supported. | Auto-detected in cwd; error if multiple match |
| `-n`, `--name` | Lab name override, or select an already-deployed lab by name. | Topology-defined name |
| `-r`, `--runtime` | Lab runtime: `docker` (default), experimental `podman`, or `c9s` (Clabernetes). | `docker` |
| `--timeout` | Timeout for API calls to the container runtime / Kubernetes API. Accepts units such as `s`, `m`. | 2 minutes |
| `--log-level` | `trace`, `debug`, `info`, `warning`, `error`, `fatal`. | `info` |
| `-d`, `--debug` | Shorthand for debug logging; takes precedence over `--log-level`. | off |
| `--namespace` | Existing namespace for `c9s` deployments. | `c9s-<lab-name>` |
| `--vars` | Load JSON/YAML template variables. By default containerlab looks beside the topology for files with a `_vars` suffix. | automatic `_vars` lookup |

Flags can also be set via environment variables: `CLAB_` + command path + uppercase
flag name with hyphens replaced by underscores. E.g. `CLAB_DEPLOY_MAX_WORKERS`,
`CLAB_INSPECT_ALL=1`, `CLAB_TOPO=...`. CLI flags take precedence.

### Command table

| Command | Alias | What it does | Most useful flags |
|---|---|---|---|
| `containerlab deploy` | `dep`, `apply` | Creates the lab: starts the containers, wires the links, assigns management addresses, applies startup configs. | `-t/--topo`, `-c/--reconfigure` (destroy + clean redeploy), `--dry-run` (print plan only), `--max-workers`, `--node-filter`, `--skip-post-deploy`, `--export-rendered <path>`, `--restore-all [dir]`, `--restore node=path` |
| `containerlab destroy` | `des` | Tears the lab down. | `-t/--topo`, `-c/--cleanup` (also delete the lab directory), `--graceful`, `--keep-mgmt-net`, `-a/--all` (all labs on host), `-y/--yes` (skip prompt), `--node-filter` |
| `containerlab inspect` | — | Shows deployed labs / nodes. | `--all`, `-n/--name`, `-f/--format json\|csv`, `--details` (full `docker inspect` output), `-w/--wide` |
| `containerlab inspect interfaces` | `int`, `intf` | Lists interfaces of deployed nodes. | `-n/--node`, `-f/--format table\|json` |
| `containerlab graph` | — | Renders the topology as an interactive HTML graph (or DOT/Mermaid/Draw.io). | `-t/--topo`, `--srv ":50080"`, `--offline`, `--dot`, `--mermaid`, `--mermaid-direction TB\|TD\|BT\|RL\|LR`, `--drawio`, `--template`, `--static-dir`, `--node-filter` |
| `containerlab validate` | `val` | Validates a topology file without deploying anything. | `-t/--topo` |
| `containerlab exec` | — | Runs a shell command inside the nodes of a lab. | `--cmd`, `--label key=value` (filter), `-f/--format plain\|json` |
| `containerlab logs` | — | Streams container logs. | `-n/--node` (required), `--tail N` (default `-1`), `-f/--follow`, `--timestamps` |
| `containerlab capture` | — | Packet-captures lab interfaces into a pcap file. | `--target <node>:<iface>[,<iface>]` (repeatable), `--duration`, `--packet-limit`, `--snap-length`, `-w/--write`, `--list`, `-f/--format` |
| `containerlab save` | — | Saves the running configuration of lab nodes into the lab directory. | `--node-filter`, `--copy <dir>` (also copies to a directory) |
| `containerlab generate` | `gen` | Generates a topology file (e.g. a CLOS fabric) from CLI flags. | `--name`, `--nodes "4:ixrd3,2:arista_ceos"`, `--kind`, `--image kind=image`, `--license kind=path`, `--node-prefix`, `--group-prefix`, `--network`, `--ipv4-subnet`, `--ipv6-subnet`, `--file`, `--deploy`, `--max-workers` |
| `containerlab start` | — | Starts stopped nodes and restores their dataplane links. | `-t/--topo` or `--name`, `-n/--node` (repeatable / comma-separated) |
| `containerlab stop` | — | Stops nodes but keeps dataplane links (veths are parked in a dedicated namespace). | `-t/--topo` or `--name`, `-n/--node` |
| `containerlab restart` | — | Lifecycle-aware stop-then-start of nodes. | `-t/--topo` or `--name`, `-n/--node` |
| `containerlab redeploy` | `rdep` | Destroy + deploy in one step. | `-t/--topo`, `-c/--cleanup`, `-g/--graph`, `--graceful`, `--network`, `-4/--ipv4-subnet`, `-6/--ipv6-subnet`, `--max-workers`, `--keep-mgmt-net`, `--skip-post-deploy` |
| `containerlab events` | `ev` | Streams containerlab lifecycle + interface events (netlink based). | `--format plain\|json`, `--initial-state`, `--interface-stats`, `--interface-stats-interval` |
| `containerlab version` | — | Prints version / commit / date / release-notes link. | `-s/--short`, `-j/--json` |
| `containerlab completions` | — | Shell completion scripts. | — |
| `containerlab tools ...` | — | Sub-commands for lab surgery and impairments (see below). | varies |

### `containerlab tools` sub-commands

From the command-reference navigation:

- `tools disable-tx-offload` — disables TX checksum offload on a container's `eth0`. Flags: `-c/--container` (**required**).
- `tools veth create` — creates a veth pair outside the topology file. Flags: `-a/--a-endpoint`, `-b/--b-endpoint`, `-m/--mtu` (default `9500`).
- `tools vxlan create` / `tools vxlan delete` — VXLAN tunnel helpers.
- `tools cert ca/create`, `tools cert sign` — certificate-authority helpers.
- `tools netem set` / `reset` / `show` — link impairments (delay, jitter, loss, rate, corruption).
- `tools api-server start` / `stop` / `status` — the containerlab API server.
- `tools sshx attach` / `detach` / `reattach` / `list` — SSH session multiplexer.
- `tools gotty attach` / `detach` / `reattach` / `list` — gotty terminal sharing.
- `tools snapshot save` — snapshots running vrnetlab VMs to `{output-dir}/{nodename}.tar`.

`tools netem set` flags (impairments are **replaced** on each invocation, not added):

| Flag | Description | Default |
|---|---|---|
| `-n/--node` | Topology node (with `-t`/`--name`) or container name. | required |
| `-i/--interface` | Interface to impair. | required |
| `--delay` | e.g. `50ms`, `3s`. | `0s` |
| `--jitter` | Requires `--delay`. | `0s` |
| `--loss` | Packet-loss percentage. | `0` |
| `--rate` | Egress rate limit in kbit/s (`100` = 100 kbit/s). | `0` |
| `--corruption` | Percent chance of corruption. | not stated on the page |

### Note on `config apply` and `lab`

There is **no `containerlab config apply` command** in the docs, and **no `containerlab
lab` command**. What does exist:

- `containerlab apply` — an **alias of `containerlab deploy`**; the docs state
  *"Aliases: `dep`, `apply`. `apply` behaves identically and accepts the same flags."*
- `containerlab inspect --all` — the "list my labs" command.
- `containerlab lab` does not appear in the command-reference navigation at all.

### Note on `-o` / `--output-dir`

There is **no `-o` / `--output-dir` global flag** for `deploy`. The closest things are:
`--export-rendered <path>` (write the rendered topology YAML), `--export-template`
(Go template for `topology-data.json`), `generate --file <path>` (where to write a
generated topology), `tools snapshot save --output-dir` (default `./snapshots`), and
`save --copy <dir>` (where to copy saved configs).

---

## 3. The node kinds

A "kind" tells containerlab what a node is emulating and therefore how to start it,
how to name its interfaces, and how to reach its CLI. The `kind` value goes in the
node's `kind:` key.

### The kinds the docs give concrete detail for

| `kind` | Emulates | Image (as stated in docs) | Interface naming | Notes |
|---|---|---|---|---|
| `linux` | A plain Linux container (clients, traffic generators) | Example uses `alpine:latest`; the page does **not** state an automatic default | `eth1`, `eth2`, … data; `eth0` = mgmt | After a restart all non-`eth0` interfaces are lost and must be recreated manually |
| `bridge` | A Linux bridge (an L2 switch) | No image (not a container) | Bridge endpoint interfaces are user-chosen (e.g. `eth1`) and must not clash with existing root-namespace interfaces | For a **host** bridge it must already exist; for a **container-namespace** bridge containerlab creates it. Namespaced form: node name `<bridge-name>|<node-name>`, endpoint `<bridge-name>|<node-name>:<interface>` |
| `ovs-bridge` | An Open vSwitch bridge | No image | Node name = the existing OVS bridge name; each endpoint uses `bridge:interface` syntax, e.g. `myovs:ovsp1` | Supports stretched L2 domains via VXLAN |
| `host` | The machine running containerlab | No image | Not stated | Used to run commands on the containerlab host itself, e.g. `exec: [ip link set dev enp0s3 up]` |
| `nokia_srlinux` | Nokia SR Linux (containerized) | `ghcr.io/nokia/srlinux` (no pinned default tag stated; the quickstart uses `ghcr.io/nokia/srlinux:24.10` and the kinds page uses `ghcr.io/nokia/srlinux:24.10`) | Accepts `ethernet-L/P`, `ethernet-L/P/C`, `eL-P`, `eL-P/C` — e.g. `e1-1`, `ethernet-1/1`, `ethernet-1/3/1`. Container-internal names are `eL-P` / `eL-P-C` (e.g. `e1-3-1`) | `type` sets chassis: `ixs-a1`; `ixr-d1/d2/d3/d2l/d3l/d4/d5`, `ixr-h2..h6`, `ixr-h4-32d`, `ixr-h5-32d/64d/64o`, `ixr-6e/10e/18e`, `ixr-x1b/x3b/x4`; `sxr-1x-44s`, `sxr-1d-32d`, `sxr-1-32d`. Default when omitted: `ixr-d2l` |
| `nokia_srsim` | Nokia SR OS / SR-SIM (containerized simulator) | `nokia_srsim:25.7.R1` | SR OS names: `L/xX/M/cC/P`, `L/xX/M/P`, `L/M/cC/P`, `L/M/P` — e.g. `1/1/c1/1`. Inside the container: `e` prefix and `/`→`-`, e.g. `e1-1-1`; mgmt is `eth0` | Needs an SR-SIM license (`license:` directive). Without `type`, SR-SIM starts as `SR-1`. Creds `admin` / `NokiaSros1!` |
| `nokia_sros` | Nokia SR OS, **VM** flavour (vrnetlab) | Example: `vrnetlab/nokia_sros:20.10.R1` | `1/1/X` (e.g. `1/1/1`); inside the container `eth0` = mgmt, `eth1`→`1/1/1`, `eth2`+ → later ports | The docs recommend SR-SIM instead |
| `arista_ceos` | Arista cEOS (containerized EOS) | `ceos:4.32.0F` | Linux names `eth1`, `eth2`…; cEOS-facing `Ethernet1/1`-style. Also accepts `et1` (= `Ethernet1`). Underscore form `eth1_1` maps to `Ethernet1/1` | The cEOS image is not publicly downloadable — you must `docker import` it. For cEOS ≥ 4.28.0F an explicit JSON mapping can redefine the names, written to `/mnt/flash/EosIntfMapping.json` |
| `juniper_crpd` | Juniper cRPD (containerized routing platform) | `crpd:24.2R1.14` (the kinds page); the nodes page example uses `crpd:24.4R1.9` — **the two pages disagree** | `eth0` = mgmt; `eth1` = first data interface (IP addressing must be configured manually) | |
| `juniper_csrx` | Juniper cSRX firewall | `csrx:24.4R1.9` | `eth0` = mgmt (appears as `fxp0` in Junos); `eth1`→`ge-0/0/0`, `eth2`→`ge-0/0/1`, `eth3`→`ge-0/0/2` | Comes up with SSH enabled, `root` login allowed, NETCONF enabled, `root` password pre-provisioned |
| `sonic-vs` | Containerized SONiC | Not stated | `eth0` = mgmt; `eth1` = first front-panel port = SONiC `Ethernet0`; `eth2` = `Ethernet4` (four-port increment) | SONiC does not rename `ethN`. Reach it with `docker exec -it <c> vtysh` |
| `sonic-vm` | SONiC, **VM** flavour (vrnetlab) | Not stated | `eth0` = mgmt; `eth1` = `Ethernet0`; `eth2` = `Ethernet4` | VM kinds |
| `cisco_xrd` | Cisco XRd (IOS-XR, control-plane form) | Not stated | `eth0` = mgmt; `Gi0-0-0-N` maps to `Gi0/0/0/N` | The vrouter form is unsupported (needs PCI devices). Mgmt defaults `clab:clab@123`; gNMI on 9339, NETCONF on 830 |
| `cisco_iol` | Cisco IOL / IOS-on-Linux | `vrnetlab/cisco_iol:17.12.01` | `Ethernet0/X` or `e0/X`; mgmt on `Ethernet0/0` (changeable with `mgmt-intf`), data ports start at `e0/1`. Linux mapping: `eth0`→`Ethernet0/0`, `eth1`→`Ethernet0/1`, … Numbering runs in groups of four (`e0/3`, then `e1/0`, `e1/1`) | IOL supports L3; IOL-L2 adds virtual-switch/L2 |
| `frr` | FRRouting (alias `frrouting`) | `quay.io/frrouting/frr:containerlab-10.7.1` (containerlab-native images start at FRR 10.7.1) | `eth0` = mgmt, `eth1`, `eth2`… = data | Plain release tags omit SSH; use `docker exec` then |
| `ext-container` | A container managed **outside** containerlab | No image | Interfaces named as inside the external container (e.g. `eth1`) | The node name must match the runtime container name. Containerlab may add/remove its interfaces but never creates/starts/stops/deletes the container |
| `generic_vm` | Generic VM | Not stated | — | |
| `k8s-kind` | Kubernetes in Docker | — | — | Listed as a "service" packaging |

### Full kind index (from `/manual/kinds/`)

The kinds index table gives the kind name, what it emulates, and whether it is
packaged as a **container**, a **VM**, or **N/A**. It does **not** give default
images — each kind has its own page for that.

| Platform / what it emulates | Kind name | Packaging |
|---|---|---|
| Nokia SR Linux | `nokia_srlinux` | container |
| Nokia SR OS (VM) | `nokia_sros` | VM |
| Nokia SR OS (SRsim) | `nokia_srsim` | container |
| Arista cEOS | `arista_ceos` | container |
| Arista vEOS | `arista_veos` | VM |
| Juniper cRPD | `juniper_crpd` | container |
| Juniper cSRX | `juniper_csrx` | container |
| Juniper vMX | `juniper_vmx` | VM |
| Juniper vQFX | `juniper_vqfx` | VM |
| Juniper vSRX | `juniper_vsrx` | VM |
| Juniper vJunos-router | `juniper_vjunosrouter` | VM |
| Juniper vJunos-switch | `juniper_vjunosswitch` | VM |
| Juniper vJunosEvolved | `juniper_vjunosevolved` | VM |
| Juniper cJunosEvolved | `juniper_cjunosevolved` | VM |
| Cisco XRd | `cisco_xrd` | container |
| Cisco XRd vRouter | `cisco_xrd_vrouter` | VM |
| Cisco XRv | `cisco_xrv` | VM |
| Cisco XRv9k | `cisco_xrv9k` | VM |
| Cisco CSR1000v | `cisco_csr1000v` | VM |
| Cisco Nexus 9000v | `cisco_n9kv` | VM |
| Cisco 8000 | `cisco_c8000` | VM+ |
| Cisco 8000v | `cisco_c8000v` | VM |
| Cisco Catalyst 9000v | `cisco_cat9kv` | VM |
| Cisco IOL | `cisco_iol` | container |
| Cisco FTDv | `cisco_ftdv` | VM |
| Nvidia Cumulus VX | `nvidia_cumulusvx` | VM |
| ALE OmniSwitch vAOS | `ale_vaos` | VM |
| Aruba ArubaOS-CX | `aruba_aoscx` | VM |
| SONiC (VS) | `sonic-vs` | container |
| SONiC VM | `sonic-vm` | VM |
| Dell FTOS10v | `dell_ftosv` | VM |
| Dell SONiC | `dell_sonic` | VM |
| Mikrotik RouterOS | `mikrotik_ros` | VM |
| Mikrotik RouterOS CHR | `mikrotik_chr` | VM |
| Huawei VRP | `huawei_vrp` | VM |
| IPInfusion OcNOS | `ipinfusion_ocnos` | VM |
| Palo Alto PAN-OS | `paloalto_panos` | VM |
| Fortinet Fortigate | `fortinet_fortigate` | VM |
| Fortinet FortiProxy | `fortinet_fortiproxy` | VM |
| Check Point Cloudguard | `checkpoint_cloudguard` | VM |
| Ciena SAOS 10 | `ciena_saos` | VM |
| 6WIND VSR | `6wind_vsr` | container |
| Keysight ixia-c-one | `keysight_ixia-c-one` | container |
| Spirent TestCenter | `spirent_stc` | container |
| Arrcus ArcOS | `arrcus_arcos` | container |
| FD.io VPP | `fdio_vpp` | container |
| RARE/freeRtr | `rare` | container |
| FRRouting | `frr` | container |
| VyOS Networks VyOS | `vyosnetworks_vyos` | VM |
| PLVision SONiC | `plvision_sonic` | VM |
| Generic VM | `generic_vm` | VM |
| Linux container | `linux` | container |
| Ostinato | `linux` | container *(the kinds index literally lists `linux` for Ostinato — this looks like a docs typo)* |
| FreeBSD | `freebsd` | VM |
| OpenWRT | `openwrt` | VM |
| OpenBSD | `openbsd` | VM |
| Kubernetes in Docker | `k8s-kind` | service |
| Linux bridge | `bridge` | N/A (no image) |
| veesix osvbng | `veesix_osvbng` | container |
| Openvswitch bridge | `ovs-bridge` | N/A (no image) |
| External container | `ext-container` | container |
| Host | `host` | N/A (no image) |

**Kinds that do NOT exist** (verified by 404 on the docs site and absent from the
kinds index): `vr-srlinux`, `srlinux`, `clab`, `mgmt`, `vr-srlinux`.

- `srlinux` is **not** the kind — it is `nokia_srlinux`.
- `vr-srlinux` → the VR/VM SR Linux equivalent is `nokia_sros` (or `nokia_srsim`).
- `clab` is **not** a node kind. `clab` is the **name of the default management
  network** (`docker network named clab`) and also the short alias for the
  containerlab binary.
- `mgmt` is **not** a node kind either. `mgmt` is the **top-level YAML section**
  that configures the management network(s). The special link endpoint
  `mgmt-net:<interface>` attaches a node interface to the management bridge.

---

## 4. The topology kinds

**Important correction for the course author:** containerlab does **not** have a
"topology kind" taxonomy. There is no `topology:` key that takes a value of
`mesh`, `ring`, `star`, `linear`, `hub-and-spoke`, `point-to-point`, `multi-host`,
or `tunnel`. Those are gNS3 / EVE-NG / Cisco CML concepts. I checked the topology
definition page, the kinds index, every kind page, and the lab-examples index — no
such taxonomy appears anywhere.

What containerlab actually has is a **`links` list**, where each link is a
point-to-point veth connection between exactly two node interfaces, and each link
has an optional `type`. That is how you build a mesh, a ring, a star, etc. — by
listing the links. The closest thing to a named topology is the `containerlab
generate` command, which builds a **CLOS** fabric (leaf/spine/super-spine) from
`--nodes 8,4,2`.

### Link types (the closest analogue to "topology kinds")

| Link `type` | Produces |
|---|---|
| *(omitted / `veth`)* | A point-to-point veth pair between two node interfaces — the default and by far the most common |
| `veth-stitch` | A veth pair where each endpoint is described by node + interface but the interface names are given in the *vendor* form (e.g. `1/1/c1/1` on both sides) |
| `mgmt-net` | Attaches one extra node interface to the management network's bridge. Requires `host-interface`; optional `network` selects which mgmt network (must use the `bridge` driver) |
| `macvlan` | Attaches a node interface to a host interface via a macvlan. Modes: `private`, `vepa`, `bridge`, `passthru`, `source`; default `bridge` |
| `host` | Attaches a node interface directly to a host interface in the root namespace |
| `vxlan` | A VXLAN tunnel to a remote VTEP. Fields: `remote`, `vni`, `dst-port`, `src-port` |
| `vxlan-stitched` | Same as `vxlan` but stitched (the heading says `vxlan-stitched` while the YAML example says `type: vxlan-stitch` — **the docs disagree with themselves**) |
| `dummy` | A dummy interface on a node |

### How the popular topologies are actually built

| Topology you'd want | How containerlab expresses it |
|---|---|
| point-to-point | One `links` entry with two endpoints |
| multi-host | A `bridge` node with one link per member (or a `host` node) |
| mesh / full mesh | One `links` entry per peer pair |
| ring | One `links` entry per adjacent pair, last one closing the loop |
| star / hub-and-spoke | One `links` entry per spoke, all terminating on the hub node |
| linear | A chain of `links` entries |
| CLOS | `containerlab generate --nodes 8,4,2` or a hand-written spine/leaf file |
| tunnel | A `vxlan` link type, or `tools vxlan create` |

---

## 5. The topology file format

A topology file is YAML, conventionally named `<name>.clab.yml` (or `.clab.yaml`).

### Top-level structure

```yaml
name: <lab-name>          # optional; identifies the lab
prefix: <container-prefix> # optional; see "Container naming" below
mgmt: {...}               # optional; management network configuration
topology:
  defaults: {...}         # properties applied to every node
  kinds: {...}            # properties applied to every node of a kind
  groups: {...}           # named property bundles
  nodes: {...}            # the devices
  links: [...]            # the cabling
settings: {...}           # global settings incl. certificate-authority
```

### Property inheritance

The documented precedence is:

```
node -> group -> kind -> defaults
```

### Container naming

- Default: `clab-<lab-name>-<node-name>`
- With `prefix: myprefix`: `<prefix>-<lab-name>-<node-name>`
- With `prefix: "__lab-name"`: `<lab-name>-<node-name>`
- With `prefix: ""`: `<node-name>`

The lab directory is always `clab-<lab-name>`.

### Minimal deployable file

This is the smallest file that will deploy. It is valid YAML and is assembled from
the syntax documented on `/manual/topo-def-file/` and `/manual/nodes/`:

```yaml
name: ccna01
topology:
  nodes:
    r1:
      kind: nokia_srlinux
      image: ghcr.io/nokia/srlinux
    r2:
      kind: nokia_srlinux
      image: ghcr.io/nokia/srlinux
  links:
    - endpoints: ["r1:e1-1", "r2:e1-1"]
```

Note: `kind` may be inherited from `topology.defaults`, and `image` may be omitted
entirely — in which case the runtime's own default applies (an omitted tag means
`latest`).

### Worked example — 4 nodes, specific interfaces

Two SR Linux routers and two Linux clients. This mirrors the structure of the
official `clos01` example but is written from the documented link syntax.

```yaml
name: ccna-four-node
topology:
  nodes:
    r1:
      kind: nokia_srlinux
      type: ixr-d2l
      image: ghcr.io/nokia/srlinux
    r2:
      kind: nokia_srlinux
      type: ixr-d2l
      image: ghcr.io/nokia/srlinux
    client1:
      kind: linux
      image: alpine:latest
    client2:
      kind: linux
      image: alpine:latest
  links:
    - endpoints: ["r1:e1-1", "r2:e1-1"]
    - endpoints: ["r1:e1-2", "client1:eth1"]
    - endpoints: ["r2:e1-2", "client2:eth1"]
```

### Worked example — using `defaults`, `groups`, and `kinds`

```yaml
name: ccna-groups
topology:
  defaults:
    kind: nokia_srlinux
    image: ghcr.io/nokia/srlinux
  groups:
    spines:
      type: ixrd3l
    clients:
      kind: linux
      image: alpine
  nodes:
    spine1:
      group: spines
    spine2:
      group: spines
    client1:
      group: clients
    client2:
      group: clients
  links:
    - endpoints: ["spine1:e1-1", "client1:eth1"]
    - endpoints: ["spine1:e1-2", "client2:eth1"]
```

### Worked example — assigning IP addresses to a link

Brief form (arrays are positional, matching endpoint order):

```yaml
links:
  - endpoints: ["srl1:e1-1", "srl2:e1-1"]
    ipv4: ["192.168.0.1/24", "192.168.0.2/24"]
    ipv6: ["2001:db8::1/64", "2001:db8::2/64"]
```

Extended form (per-endpoint):

```yaml
links:
  - type: veth
    endpoints:
      - node: srl1
        interface: e1-2
        ipv4: 192.168.0.1/24
        ipv6: 2001:db8::1/64
      - node: srl2
        interface: e1-2
        ipv4: 192.168.0.2/24
        ipv6: 2001:db8::2/64
```

### Extended `veth` link form

```yaml
links:
  - type: veth
    endpoints:
      - node: r1
        interface: e1-1
        mac: aa:bb:cc:dd:ee:01
        ipv4: 10.0.0.1/24
      - node: r2
        interface: e1-1
        mac: aa:bb:cc:dd:ee:02
        ipv4: 10.0.0.2/24
    mtu: 1500
```

### Node properties you will actually use

From `/manual/nodes/`:

| Property | Purpose / allowed values |
|---|---|
| `kind` | Required (directly or via inheritance). Using a property the kind doesn't support is an error. |
| `type` | Chassis/model, interpreted per kind |
| `image` | `[registry]/repository[:tag]`. Omitted registry → `docker.io`; omitted repository → `library`; omitted tag → `latest`. |
| `image-pull-policy` | `IfNotPresent` (default), `Never`, `Always` |
| `startup-config` | Path, inline content, or a remote URL (HTTPS/HTTP/S3/FTP/SFTP/SCP). Magic path `__clabNodeName__.cfg` expands per node. |
| `enforce-startup-config` / `suppress-startup-config` | Override / skip a saved config in the lab directory |
| `license` | Path, inline content, or remote URL |
| `group` | Membership in a `topology.groups` bundle |
| `mgmt-ipv4` / `mgmt-ipv6` | Static management address (must be inside the mgmt subnet) |
| `mgmt-net` | Which named management network to join (required when there are several) |
| `dns` | `servers`, `search`, `options` |
| `env` / `env-files` | Environment variables; `__IMPORT_ENVS: true` imports the shell env |
| `labels` | Merged node → kind → defaults; also exposed as `CLAB_LABEL_*` env vars |
| `binds` / `volumes` | Bind mounts / named volumes. Magic paths `__clabNodeDir__` and `__clabDir__`. |
| `ports` | `host:container[/protocol]`, e.g. `80:8080`, `55555:43555/udp`, `8022:22/ts` (Tailscale) |
| `user`, `hostname`, `entrypoint`, `cmd` | Standard container overrides |
| `credentials` | `username`, `password`, `identity-file` (selected whole, not merged) |
| `exec` | Commands run in the container after start |
| `restart-policy` | `no`, `on-failure`, `always`, `unless-stopped` |
| `link-apply-mode` | `live`, `restart`, `recreate` |
| `auto-remove` | Delete the node if it fails or stops |
| `startup-delay` | Delay startup by N seconds |
| `memory`, `cpu`, `cpu-set`, `shm-size`, `devices`, `cap-add`, `privileged`, `cgroupns-mode`, `pid-mode`, `tmpfs`, `security-opts`, `sysctls` | Docker resource/security knobs |
| `network-mode` | `host`, `none` (no `eth0`), `container:<name>` (share a netns) |
| `stages` | Per-stage control: `create`, `create-links`, `configure`, `healthy`, `exit`. Supports `wait-for` and `exec` (targets `container`/`host`, phases `on-enter`/`on-exit`). |
| `healthcheck` | `test`, `start-period`, `retries`, `interval`, `timeout` |
| `certificate` | `issue: true`, `key-size`, `validity-duration`, `sans` |
| `aliases` | Extra DNS aliases for the node |

### Management network (`mgmt` top-level section)

The management network is for administering nodes (SSH, NETCONF, gNMI) — **not** for
data-plane traffic.

Defaults: network name `clab`, IPv4 `172.20.20.0/24` (gw `172.20.20.1`), IPv6
`3fff:172:20:20::/64` (gw `3fff:172:20:20::1`). MTU inherited from the host's
`docker0`.

```yaml
name: srl02
mgmt:
  network: custom_mgmt
  ipv4-subnet: 172.100.100.0/24
  ipv6-subnet: 3fff:172:100:100::/80
topology:
  nodes:
    r1:
      kind: nokia_srlinux
```

Multiple management networks:

```yaml
mgmt:
  - network: net1
    ipv4-subnet: 172.31.10.0/24
  - network: net2
    driver: macvlan
    macvlan-parent: eth1
    ipv4-subnet: 172.31.20.0/24
topology:
  nodes:
    r1:
      mgmt-net: net1
    r2:
      mgmt-net: net2
```

---

## 6. Interface naming conventions

### The general rule

A link endpoint is written `"<node-name>:<interface-name>"`. The interface name may
be given in **Linux form** (what you see inside the container: `eth1`) **or** in the
**vendor's own form** (what you type into the device CLI: `e1-1`,
`Ethernet1/1`, `ge-0/0/0`, `1/1/c1/1`). Containerlab translates between them. The
docs state: *"An endpoint may use either a Linux interface name or a kind-supported
interface alias. No extra syntax distinguishes the two."*

The mapping is generally **sequential**: the first data interface declared for a
node is `eth1` inside the container, `eth2` is the second, etc., and `eth0` is
always reserved for management.

### Per-kind reference table

| Kind | Linux form (in container) | Vendor / alias form | Notes |
|---|---|---|---|
| `nokia_srlinux` | `e1-1`, `e1-2`, `e1-3-1` | `ethernet-1/1`, `ethernet-1/3`, `ethernet-1/3/1` | `eL-P` = slot/port, `eL-P-C` adds a breakout sub-port |
| `nokia_srsim` | `e1-1-1` (i.e. `e` + SR OS name with `/`→`-`) | `1/1/c1/1`, `1/1/1`, `2/x1/1/c1/1` | `L/xX/M/cC/P` = line card / xiom / MDA / connector / port |
| `nokia_sros` (VM) | `eth0` mgmt, `eth1`→`1/1/1`, `eth2`→… | `1/1/1`, `1/1/2` | Simple alias form is the supported one |
| `arista_ceos` | `eth1`, `eth2`, … | `Ethernet1/1`, `Ethernet1/2`; short `et1` = `Ethernet1`; underscore `eth1_1` = `Ethernet1/1` | Remappable via `/mnt/flash/EosIntfMapping.json` on cEOS ≥ 4.28.0F |
| `juniper_crpd` | `eth0` mgmt, `eth1` first data | — | IP addressing must be configured manually |
| `juniper_csrx` | `eth0` mgmt (`fxp0` in Junos), `eth1`, `eth2`, `eth3` | `ge-0/0/0`, `ge-0/0/1`, `ge-0/0/2` | |
| `sonic-vs` / `sonic-vm` | `eth0` mgmt, `eth1`, `eth2` | SONiC port `Ethernet0`, `Ethernet4`, … | Four-port increment; SONiC keeps the `ethN` name |
| `cisco_xrd` | `eth0` mgmt | `Gi0-0-0-0` → `Gi0/0/0/0` | `Gi0-0-0-N` → `Gi0/0/0/N` |
| `cisco_iol` | `eth0`→`Ethernet0/0`, `eth1`→`Ethernet0/1`, … | `Ethernet0/1`, `e0/1`, `Ethernet1/3` | Numbering runs in groups of four; mgmt is `Ethernet0/0` by default (change with `mgmt-intf`) |
| `frr` | `eth0` mgmt, `eth1`, `eth2` | — | |
| `linux` | `eth0` mgmt, `eth1`, `eth2` | — | Non-`eth0` interfaces are lost after a restart |
| `bridge` | user-chosen (e.g. `eth1`) | — | Must not clash with root-namespace interfaces. Namespaced: `<bridge>|<node>:<iface>` |
| `ovs-bridge` | user-chosen (e.g. `ovsp1`) | — | Node name is the OVS bridge name |
| `host` | host interface name (e.g. `enp0s3`) | — | Must not clash with existing host interfaces |

### Concrete endpoint-to-interface mapping

From the docs' own example topology:

```yaml
links:
  - endpoints: ["srl:e1-1", "ceos:eth1"]
```

- On the SR Linux node, `e1-1` is the **first** data interface — slot 1, port 1.
- On the cEOS node, `eth1` is the **first** data interface, which cEOS presents
  internally as `Ethernet1/1`.

So the *same* physical cable is `e1-1` at one end and `eth1` at the other, because
each is the first data interface of its own node.

### Interface aliases

The docs show that aliases can be mixed freely with Linux names in the same file:

```yaml
links:
  - endpoints: ["srl:ethernet-1/1", "ceos:Ethernet1/1"]
  - endpoints: ["srl:e1-2", "ceos:eth2"]
```

### Interface discovery at runtime

```sh
containerlab inspect interfaces
containerlab inspect interfaces --node clab-<lab>-<node>
containerlab inspect interfaces --format json
```

Columns: `Container Name | Name | Alias | MAC | Index | MTU | Type | State`.

`containerlab capture --list` lists capturable interfaces with the peer node and
peer interface; a host peer is reported as `host`, a management-network peer as
`mgmt-net`.

---

## 7. Step-by-step worked example

### Prerequisites

```bash
# install containerlab (from the official quickstart)
curl -sL https://containerlab.dev/setup | sudo -E bash -s "all"

# verify
containerlab version
```

### Step 1 — Create the lab directory and topology file

```bash
mkdir -p ~/clabs/ccna-lab
cd ~/clabs/ccna-lab
```

Write `ccna-lab.clab.yml`:

```yaml
name: ccna-lab
topology:
  nodes:
    r1:
      kind: nokia_srlinux
      type: ixr-d2l
      image: ghcr.io/nokia/srlinux
    r2:
      kind: nokia_srlinux
      type: ixr-d2l
      image: ghcr.io/nokia/srlinux
    client1:
      kind: linux
      image: alpine:latest
  links:
    - endpoints: ["r1:e1-1", "r2:e1-1"]
    - endpoints: ["r1:e1-2", "client1:eth1"]
```

### Step 2 — Validate before deploying

```bash
containerlab validate -t ccna-lab.clab.yml
```

### Step 3 — Dry run

```bash
containerlab deploy -t ccna-lab.clab.yml --dry-run
```

### Step 4 — Deploy

```bash
sudo containerlab deploy -t ccna-lab.clab.yml
```

Expected output shape (from the quickstart):

```text
+---+---------------------+--------------+-----------------------+---------------+---------+-----------------+----------------------+
| # |        Name         | Container ID |         Image         |     Kind      |  State  |  IPv4 Address   |     IPv6 Address     |
+---+---------------------+--------------+-----------------------+---------------+---------+-----------------+----------------------+
| 1 | clab-ccna-lab-r1    | ...          | ghcr.io/nokia/srlinux | nokia_srlinux | running | 172.20.20.10/24 | 3fff:172:20:20::a/64 |
| 2 | clab-ccna-lab-r2    | ...          | ghcr.io/nokia/srlinux | nokia_srlinux | running | 172.20.20.11/24 | 3fff:172:20:20::b/64 |
| 3 | clab-ccna-lab-client1| ...         | alpine:latest          | linux          | running | 172.20.20.12/24 | 3fff:172:20:20::c/64 |
+---+---------------------+--------------+-----------------------+---------------+---------+-----------------+----------------------+
```

Container names follow `clab-<lab-name>-<node-name>`.

### Step 5 — Inspect

```bash
# the whole lab
containerlab inspect -t ccna-lab.clab.yml

# every lab on the host
containerlab inspect --all

# machine-readable
containerlab inspect --name ccna-lab -f json

# every interface of every node
containerlab inspect interfaces
```

### Step 6 — View the graph

```bash
# interactive HTML graph on http://localhost:50080
containerlab graph -t ccna-lab.clab.yml

# on a different port
containerlab graph -t ccna-lab.clab.yml --srv ":3002"

# offline, from the file only (works even when the lab is down)
containerlab graph -t ccna-lab.clab.yml --offline --dot > ccna-lab.dot

# Mermaid, for embedding in the course notes
containerlab graph -t ccna-lab.clab.yml --mermaid
```

### Step 7 — Interact with the nodes

```bash
# SSH (SR Linux default credentials)
ssh admin@clab-ccna-lab-r1

# or exec into the container CLI
docker exec -it clab-ccna-lab-r1 sr_cli

# or run a command on every node in the lab
containerlab exec -t ccna-lab.clab.yml --cmd 'ip -4 a show'

# only on one node
containerlab exec -t ccna-lab.clab.yml --label clab-node-name=r1 --cmd 'ip -4 a show'
```

### Step 8 — Capture traffic

```bash
# what can I capture?
containerlab capture --name ccna-lab --list

# capture both ends of the r1<->r2 link for 30 seconds
containerlab capture -t ccna-lab.clab.yml \
  --target r1:e1-1 --target r2:e1-1 --duration 30s -w ccna-lab.pcapng

# stream straight into tshark
containerlab capture --name ccna-lab --target r1:e1-1 -w - | tshark -r -
```

### Step 9 — Save the configuration

```bash
containerlab save --name ccna-lab
containerlab save -t ccna-lab.clab.yml --copy ./saved-configs
```

### Step 10 — Destroy

```bash
sudo containerlab destroy -t ccna-lab.clab.yml

# also delete the lab directory and its saved configs
sudo containerlab destroy -t ccna-lab.clab.yml --cleanup
```

### Managing the lifecycle

```bash
containerlab stop  -t ccna-lab.clab.yml --node r1
containerlab start -t ccna-lab.clab.yml --node r1
containerlab restart -t ccna-lab.clab.yml --node r1,r2
containerlab redeploy -c -t ccna-lab.clab.yml
```

---

## 8. Ten lab exercise ideas

All ten are achievable by a CCNA-level learner. Exercises 1–5 need only Docker +
containerlab and public images. Exercises 6–10 need an image you can obtain (cEOS
requires an Arista download and a manual `docker import`; IOL requires a Cisco
download).

---

### Exercise 1 — Deploy a two-node point-to-point lab

Write a topology file with two SR Linux routers connected by one link, then deploy
it and prove the link exists. Name the file `lab01-p2p.clab.yml`, use
`kind: nokia_srlinux` for both nodes, and link them with
`endpoints: ["r1:e1-1", "r2:e1-1"]`.

**Deliverables:** `lab01-p2p.clab.yml`; the output of
`containerlab validate -t lab01-p2p.clab.yml`,
`sudo containerlab deploy -t lab01-p2p.clab.yml`, and
`containerlab inspect interfaces` showing `e1-1` on both `r1` and `r2`.

---

### Exercise 2 — Find the interface names yourself

Deploy the Exercise 1 lab and, without looking at the topology file, determine the
name of the interface on `r2` that faces `r1`. Learn the difference between the
Linux-side name (`eth1`) and the SR Linux-side name (`e1-1`).

**Deliverables:** a short write-up mapping each link endpoint to the interface name
shown inside the container, with the `containerlab inspect interfaces` output that
proves it, and the same mapping as seen from the SR Linux CLI
(`show interface brief`).

---

### Exercise 3 — Configure an interface and prove reachability

Configure `192.168.1.1/24` on `r1:e1-1` and `192.168.1.2/24` on `r2:e1-1`, then
ping across the link. Use `containerlab exec` to run the configuration commands on
both routers so the whole exercise is scriptable.

**Deliverables:** `lab03-ip.clab.yml`; a shell script `lab03-configure.sh` that uses
`containerlab exec` to set the addresses; and the captured ping output from both
directions.

---

### Exercise 4 — Add a third node to an existing lab

Start from the Exercise 1 topology and add a Linux client that connects to `r1` on
`e1-2`. Redeploy with `--reconfigure` and confirm the new client got a management
address on `172.20.20.0/24`.

**Deliverables:** `lab04-three-node.clab.yml`; the terminal transcript showing
`containerlab deploy -t lab04-three-node.clab.yml --reconfigure` and the
`containerlab inspect --all` table showing three containers.

---

### Exercise 5 — Graph the lab and read the topology off the picture

Generate the HTML graph of the two-node lab and the Mermaid version, and describe in
prose what the picture shows and how it maps back to the YAML.

**Deliverables:** `ccna-lab.dot` produced by
`containerlab graph -t lab01-p2p.clab.yml --offline --dot`; a Mermaid rendering
from `containerlab graph -t lab01-p2p.clab.yml --mermaid`; and a one-paragraph
explanation of how the two link entries in the YAML became two edges in the graph.

---

### Exercise 6 — Capture and analyse traffic on a link

Deploy two Linux nodes connected by a link, assign `10.0.0.1/24` and `10.0.0.2/24`
via the link's `ipv4:` array (brief form), generate pings, and capture the traffic
from both ends of the same wire.

**Deliverables:** `lab06-capture.clab.yml` using the brief-form `ipv4:` key;
`ccna-lab.pcapng` from
`containerlab capture -t lab06-capture.clab.yml --target n1:eth1 --target n2:eth1 --duration 30s -w ccna-lab.pcapng`;
a tshark summary of the captured packets; and a note explaining why the two
endpoints see the same frames with different source/destination MAC addresses.

---

### Exercise 7 — Change a node's image version and redeploy

Deploy a lab with a pinned SR Linux image, then change the tag, redeploy with
`--reconfigure`, and show that the new version is running (`show version`).

**Deliverables:** two versions of the topology file (`lab07-v1.clab.yml` with one
tag, `lab07-v2.clab.yml` with another); the `containerlab inspect -f json` output
before and after showing the changed `image` field; and the `show version` output
from inside the node.

---

### Exercise 8 — Build a mesh and a ring from the same primitives

Write two topology files by hand: a 4-node full mesh (6 links) and a 4-node ring
(4 links). Then generate the equivalent CLOS-style fabric with
`containerlab generate` and compare.

**Deliverables:** `lab08-mesh.clab.yml`, `lab08-ring.clab.yml`, the generated CLOS
file from
`containerlab generate --name clos --nodes 4,2 --image nokia_srlinux=ghcr.io/nokia/srlinux:latest`,
and a table showing how many link entries each topology requires.

---

### Exercise 9 — Introduce latency and loss on a link, then measure the difference

Deploy two Linux nodes, ping 50 packets and record the baseline round-trip times.
Then apply a netem impairment to one end of the link and repeat the test.

**Deliverables:** `lab09-netem.clab.yml`; the baseline and impaired ping output;
the `containerlab tools netem set -n n1 -t lab09-netem.clab.yml -i eth1 --delay 50ms --jitter 10ms --loss 5`
command; and the matching `containerlab tools netem show` output.

---

### Exercise 10 — Model a switched VLAN segment with a bridge node

Use the `bridge` kind to create an L2 segment that three nodes plug into, and
demonstrate that all three can reach each other at Layer 2 without any routing.

**Deliverables:** `lab10-bridge.clab.yml` with a `kind: bridge` node and three
links into it (`endpoints: ["br-clab:eth1", "n1:eth1"]` and similar); evidence that
the three nodes can ARP for each other (`ip neigh` / `arping`); and a written
explanation of which device in this topology performs the switching and why.

---

## 9. Unconfirmed / ambiguous — read this before writing the course

1. **There is no "topology kind" taxonomy in containerlab.** The requested
   `point-to-point`, `multi-host`, `mesh`, `hub-and-spoke`, `linear`, `ring`,
   `star`, `custom`, `tunnel` list does not exist in the docs. §4 explains how to
   achieve each of these with `links` entries instead. Do not present them as
   containerlab features.

2. **There is no `containerlab config apply` command.** `apply` is an *alias of
   `deploy`*, and the docs explicitly say so. There is no `config` command group in
   the command reference.

3. **There is no `containerlab lab` command.** The "list labs" command is
   `containerlab inspect --all`.

4. **There is no `-o` / `--output-dir` global flag.** Closest equivalents are
   listed in §2.

5. **Kinds `vr-srlinux`, `srlinux`, `clab`, and `mgmt` do not exist.**
   `srlinux` → `nokia_srlinux`; the VM SR Linux kind is `nokia_sros` /
   `nokia_srsim`; `clab` is the default management *network* name and the binary
   alias; `mgmt` is the top-level *YAML section* for management networks.

6. **The cRPD image tag differs between pages.** The `crpd` kind page says
   `crpd:24.2R1.14`; the `nodes` page example says `crpd:24.4R1.9`. The
   `csrx` page says `csrx:24.4R1.9`.

7. **SR Linux has no pinned default tag in the docs.** The kinds page shows
   `ghcr.io/nokia/srlinux` (which resolves to `latest`); the quickstart uses
   `ghcr.io/nokia/srlinux:24.10`. The docs say to pin to a tag matching the SR
   Linux release from the `srlinux-container-image` repository. **Pin explicitly
   in course material** — `latest` will move.

8. **The docs are internally inconsistent about `vxlan-stitched`.** The section
   heading says `vxlan-stitched` but the YAML example says `type: vxlan-stitch`.

9. **The kinds index lists `linux` as the kind for "Ostinato"**, which is almost
   certainly a docs typo (Ostinato has its own page at
   `/manual/kinds/ostinato/`).

10. **Several kinds' pages do not state a default image at all** — `sonic-vs`,
    `sonic-vm`, `cisco_xrd`, `nokia_cumulusvx`, `generic_vm`, `host`, `bridge`,
    `ovs-bridge`, `ext-container`. In the table in §3 these are marked
    "Not stated". Do not invent tags for them.

11. **`containerlab deploy` needs `sudo`** in the quickstart and most examples,
    because it manipulates Docker networks and the host's `veth` interfaces.
    `inspect`, `graph`, `exec`, and `validate` do not.

12. **Container image availability varies.** SR Linux and FRR are publicly
    pullable. **Arista cEOS is not** — you must obtain the release archive from
    Arista and `docker import cEOS64-lab-4.32.0F.tar.xz ceos:4.32.0F`. SR-SIM and
    most vendor kinds require a license and a vendor download. For a course, plan
    on **SR Linux + plain Linux + FRR** as the freely available core, and treat
    everything else as an optional extension.

13. **Version numbers in the docs are inconsistent.** The site's "latest" release
    notes are 0.83 while the `version` command page still shows `0.69.3` in its
    sample output. Do not pin course material to a specific containerlab version
    without checking <https://containerlab.dev/rn/>.

14. **The `nodes` page states the page "does not document a node property named
    `shell`"** — a node property named `shell` is not available.

---

## 10. Sources read

All URLs below were fetched and read for this document:

- <https://containerlab.dev/> — home / intro
- <https://containerlab.dev/quickstart/> — quick start
- <https://containerlab.dev/manual/topo-def-file/> — topology definition file
- <https://containerlab.dev/manual/nodes/> — node properties
- <https://containerlab.dev/manual/kinds/> — kinds index
- <https://containerlab.dev/manual/kinds/srl/>
- <https://containerlab.dev/manual/kinds/sros/>
- <https://containerlab.dev/manual/kinds/vr-sros/>
- <https://containerlab.dev/manual/kinds/ceos/>
- <https://containerlab.dev/manual/kinds/crpd/>
- <https://containerlab.dev/manual/kinds/csrx/>
- <https://containerlab.dev/manual/kinds/sonic-vs/>
- <https://containerlab.dev/manual/kinds/sonic-vm/>
- <https://containerlab.dev/manual/kinds/xrd/>
- <https://containerlab.dev/manual/kinds/cisco_iol/>
- <https://containerlab.dev/manual/kinds/frr/>
- <https://containerlab.dev/manual/kinds/bridge/>
- <https://containerlab.dev/manual/kinds/ovs-bridge/>
- <https://containerlab.dev/manual/kinds/host/>
- <https://containerlab.dev/manual/kinds/linux/>
- <https://containerlab.dev/manual/kinds/ext-container/>
- <https://containerlab.dev/manual/network/> — management network
- <https://containerlab.dev/manual/config-mgmt/>
- <https://containerlab.dev/manual/multi-node/>
- <https://containerlab.dev/cmd/deploy/>
- <https://containerlab.dev/cmd/destroy/>
- <https://containerlab.dev/cmd/inspect/>
- <https://containerlab.dev/cmd/inspect/interfaces/>
- <https://containerlab.dev/cmd/graph/>
- <https://containerlab.dev/cmd/validate/>
- <https://containerlab.dev/cmd/exec/>
- <https://containerlab.dev/cmd/logs/>
- <https://containerlab.dev/cmd/capture/>
- <https://containerlab.dev/cmd/save/>
- <https://containerlab.dev/cmd/generate/>
- <https://containerlab.dev/cmd/start/>
- <https://containerlab.dev/cmd/stop/>
- <https://containerlab.dev/cmd/restart/>
- <https://containerlab.dev/cmd/redeploy/>
- <https://containerlab.dev/cmd/events/>
- <https://containerlab.dev/cmd/version/>
- <https://containerlab.dev/cmd/completion/>
- <https://containerlab.dev/cmd/tools/disable-tx-offload/>
- <https://containerlab.dev/cmd/tools/veth/create/>
- <https://containerlab.dev/cmd/tools/netem/set/>
- <https://containerlab.dev/cmd/tools/snapshot/save/>
- <https://containerlab.dev/lab-examples/lab-examples/>
- <https://containerlab.dev/lab-examples/min-clos/>
- <https://github.com/srl-labs/containerlab/blob/main/lab-examples/clos01/clos01.clab.yml>
- <https://containerlab.dev/sitemap.xml>
