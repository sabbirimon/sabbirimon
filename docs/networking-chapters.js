/**
 * The Networking Lab chapters.
 *
 * The CCNA path in eight chapters. Each chapter carries a goal, the
 * study material with worked examples, the exam instructions and the
 * outcome, so the panel above the rail teaches before the task is
 * attempted.
 */

import { BLUEPRINT_TIMELINE, BLUEPRINT_DELTA, CHAPTER_BLUEPRINT } from './networking-blueprint.js';

/** The course card the catalog shows for this track. */
export const NETWORKING_COURSE = {
  name: 'The Network Path: CCNA',
  level: 'Intermediate',
  hours: 'About 45 hours',
  free: true,
  noticeTitle: 'What changed for February 2027',
  notice: BLUEPRINT_TIMELINE.notice,
  topics: [
    'The OSI and TCP/IP stacks',
    'IPv4 and IPv6 addressing and subnetting',
    'Static routes, OSPF and BGP',
    'VLANs, trunks and spanning tree',
    'DHCP, DNS and NAT',
    'Access lists and device security',
    'Wireless networks and site surveys',
    'Layered fault finding'
  ],
  outcome: 'Configure and troubleshoot a routed and switched network, and know where to look first when something breaks.',
  needs: 'No prior networking experience needed. Cisco Packet Tracer and Wireshark are both free, and the lab tells you exactly where to get them.',
  tools: [
    {
      name: 'Cisco Packet Tracer',
      purpose: 'A virtual network you can build, cable, configure and break on purpose. This is where you practise the CLI commands the course asks for instead of only reading them.',
      download: 'https://www.netacad.com/courses/cybersecurity/13-2-1-packet-tracer',
      linkText: 'Free from Cisco NetAcad',
      tutorial: [
        'Install it, then open the app and choose File > New. The empty floor is your workspace.',
        'Drag a router and a switch from the lower-left device box onto the floor. Click a device to see its ports.',
        'Connect two devices with the lightning-bolt cable tool: click the first port, then the port on the second device.',
        'Click the device, go to the CLI tab, and press Enter. You are now at the prompt.',
        'To check your work, hover a link between two devices to see it come up green.'
      ],
      code: 'Router> enable\nRouter# configure terminal\nRouter(config)# interface GigabitEthernet0/0\nRouter(config-if)# ip address 192.0.2.1 255.255.255.224\nRouter(config-if)# no shutdown'
    },
    {
      name: 'Wireshark',
      purpose: 'A packet capture you can read. It shows what actually crossed the wire, which is the only way to confirm what a protocol is really doing.',
      download: 'https://www.wireshark.org/download.html',
      linkText: 'Free from wireshark.org',
      tutorial: [
        'Install it and let it install Npcap, which is the piece that captures packets. Without Npcap you cannot record.',
        'Open Wireshark and pick the interface your traffic goes through — usually Wi-Fi or Ethernet.',
        'Type "http" into the display filter box and press Enter. Only matching packets stay on screen.',
        'Click a packet and read the three panes: summary, hex bytes, and the decoded protocol.',
        'To capture your own traffic, open a terminal, run ping or curl, and switch back to Wireshark.'
      ],
      code: 'Filter box examples:\n  ip.addr == 192.0.2.10     one host\n  tcp.port == 443          HTTPS traffic\n  icmp                     ping replies\n  ipv6                     IPv6 traffic only'
    },
    {
      name: 'The command line',
      purpose: 'ping, traceroute, ipconfig and dig. The tools you reach for first when something breaks, and the ones the exam asks about.',
      download: 'https://www.netacad.com/resources/cheat-sheets',
      linkText: 'Cisco network cheat sheets',
      tutorial: [
        'Open a terminal and run "ipconfig" (Windows) or "ifconfig" (macOS, Linux) to see your own addresses.',
        'Run "ping 1.1.1.1" to test the path by address, with no names involved.',
        'Run "traceroute 1.1.1.1" to see every hop the packet takes.',
        'Run "dig example.com" to ask the resolver directly what it knows.',
        'Compare "ping example.com" with "ping 1.1.1.1" to separate a DNS fault from a network fault.'
      ],
      code: 'ping 1.1.1.1        reachability by address\ntraceroute 1.1.1.1  the path hop by hop\ndig example.com     what the resolver says\nipconfig /all      every adapter and its settings'
    },
    {
      name: 'Containerlab',
      purpose: 'A whole network built from containers, described in a YAML file you keep in git. Where Packet Tracer draws a diagram, containerlab runs the devices, so the traffic on the wire is genuine and Wireshark sees the real packets.',
      download: 'https://containerlab.dev/manual/install/',
      linkText: 'Install guide at containerlab.dev',
      tutorial: [
        'Install Docker first, then install containerlab with the official one-line script.',
        'Check it worked with "containerlab version" — the binary is usually shortened to "clab".',
        'Create a folder for your lab and write a topology file ending in ".clab.yml".',
        'Run "clab validate -t lab.clab.yml" before deploying; it catches the mistakes in the file.',
        'Deploy with "sudo clab deploy -t lab.clab.yml", then "clab inspect" to see what came up.',
        'Tear it down with "sudo clab destroy -t lab.clab.yml --cleanup" when you are finished.'
      ],
      code: 'name: ccna-lab\ntopology:\n  nodes:\n    r1:\n      kind: nokia_srlinux\n      image: ghcr.io/nokia/srlinux:24.10\n  links:\n    - endpoints: ["r1:e1-1", "r2:e1-1"]\n\nclab validate -t lab.clab.yml\nsudo clab deploy -t lab.clab.yml\nclab inspect interfaces'
    }
  ]
};

export const NETWORKING_CHAPTERS = {
  'Networking · The protocol stack': {
    goal: 'See how a message travels, and know which layer owns which job.',
    material: [
      {
        title: 'Seven layers, three jobs',
        body: 'Every layer does one of three things. It carries bits, it moves frames between neighbours, or it carries messages between programs. The layer number tells you who is responsible for what, and when a message will not arrive, the layer tells you where to look.',
        code: '7  Application  — the message itself\n6  Presentation — encoding and encryption\n5  Session  — starting, keeping and closing a conversation\n4  Transport  — ports, segments, reliability\n3  Network  — addresses and routing between networks\n2  Data link — frames between neighbours, MAC addresses\n1  Physical  — voltage, light and radio on the wire',
        chart: {
          kind: 'bar',
          title: 'What each layer of the OSI model does',
          caption: 'The names are the textbook ones; the three jobs underneath them are what the layers are actually for.',
          data: [
            { label: 'Application', value: 7, color: '#65b2ff' },
            { label: 'Presentation', value: 6, color: '#63f2f1' },
            { label: 'Session', value: 5, color: '#95ffa4' },
            { label: 'Transport', value: 4, color: '#a7ff80' },
            { label: 'Network', value: 3, color: '#ffb86c' },
            { label: 'Data link', value: 2, color: '#b9a6ff' },
            { label: 'Physical', value: 1, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The TCP/IP model you actually configure',
        body: 'Real equipment speaks TCP/IP, not OSI. The four layers map onto the seven: network access covers layers 1 and 2, internet is layer 3, transport is layer 4 and application is layers 5 to 7. When a manual says "layer 3 problem", it means routing.',
        code: 'Application      — HTTP, DNS, SSH\nTransport        — TCP, UDP\nInternet        — IP, ICMP, routing\nNetwork access  — Ethernet, Wi-Fi, cabling',
        chart: {
          kind: 'pie',
          title: 'The TCP/IP model, four layers',
          caption: 'The TCP/IP model is what a device is configured in. It maps onto the seven-layer model, but it is the four-layer version you meet on an interface, a route and a DNS query.',
          data: [
            { label: 'Application', value: 1, color: '#65b2ff' },
            { label: 'Transport', value: 1, color: '#a7ff80' },
            { label: 'Internet', value: 1, color: '#ffb86c' },
            { label: 'Network access', value: 1, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'Encapsulation',
        body: 'Data travels down the sender\'s stack and up the receiver\'s. Each layer adds its own header, and each layer removes it on the way back. That is encapsulation, and it is why a web page is bigger than the text it carries.',
        code: 'Ethernet header | IP header | TCP header | HTTP request | payload\n     layer 2      |   layer 3 |   layer 4  |   layer 7'
      },
      {
        title: 'Ports and sockets',
        body: 'An IP address gets a packet to a host. A port gets it to the right program on that host. The pair, with the protocol, is a socket: TCP 443 to 198.51.100.10 is one socket, and UDP 443 to the same address is a different one.',
        code: 'TCP 443   198.51.100.10   web server\nUDP 53     198.51.100.10   resolver\nTCP 22     198.51.100.10   remote shell'
      }
    ],
    exam: 'Be able to name the seven layers, say which layer owns addressing and which owns ports, and explain what encapsulation adds to a message.',
    outcome: 'You can point at the layer that owns a problem and say what you would check there.'
  },

  'Networking · IP addressing': {
    goal: 'Turn an address and a prefix into a network, a broadcast and a count of usable hosts.',
    material: [
      {
        title: 'An address is four octets',
        body: 'An IPv4 address is four numbers from 0 to 255. A prefix length says how many leading bits belong to the network: /24 gives the first three octets, /16 gives the first two.',
        code: '192.0.2.66\n\\-- network --\\  \\- host -/\n192.0.2.0/24  ->  network 192.0.2.0,  broadcast 192.0.2.255'
      },
      {
        title: 'Network, broadcast and hosts',
        body: 'The network address has every host bit at zero and the broadcast address has every host bit at one. Everything between them is a usable host. Two addresses are always reserved, so a /27 gives 30 usable hosts, not 32.',
        code: '/27 -> 5 host bits -> 32 addresses -> 30 usable\n192.0.2.64   network\n192.0.2.65   first host\n192.0.2.94   last host\n192.0.2.95   broadcast',
        chart: {
          kind: 'bar',
          title: 'How a /24 splits',
          caption: '256 addresses: one is the network, one is the broadcast, and the other 254 are usable hosts.',
          data: [
            { label: 'Network address', value: 1, color: '#65b2ff' },
            { label: 'Usable hosts', value: 254, color: '#95ffa4' },
            { label: 'Broadcast address', value: 1, color: '#f92672' }
          ]
        }
      },
      {
        title: 'Splitting a network',
        body: 'To make subnets, borrow bits from the host part and add them to the prefix. To make a bigger network, the other way: give back host bits. Each borrowed bit doubles the number of subnets.',
        code: '192.0.2.0/24 -> 4 subnets needs 2 bits -> /26\n  /26 = 64 addresses, 62 usable, 4 subnets\n192.0.2.0/24 -> 2 subnets needs 1 bit  -> /25',
        chart: {
          kind: 'bar',
          title: 'Hosts per subnet as the prefix gets longer',
          caption: 'Each extra bit in the prefix halves the number of addresses. This is why /24 is the last prefix a network of any size keeps.',
          data: [
            { label: '/24', value: 254, color: '#95ffa4' },
            { label: '/25', value: 126, color: '#a7ff80' },
            { label: '/26', value: 62, color: '#ffb86c' },
            { label: '/27', value: 30, color: '#63f2f1' },
            { label: '/28', value: 14, color: '#b9a6ff' },
            { label: '/29', value: 6, color: '#f92672' }
          ]
        }
      },
      {
        title: 'Addresses you will meet',
        body: 'Three ranges are private and never routed on the internet. 127.0.0.0/8 is loopback. 169.254.0.0/16 is link-local, and a host that has it is telling you it could not reach a DHCP server.',
        code: 'Private:   10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16\nLoopback:  127.0.0.0/8\nLink-local: 169.254.0.0/16\nPublic:    everything else'
      },
      {
        title: 'IPv6 is a different length',
        body: 'IPv6 has eight groups of sixteen bits, written as eight groups of hexadecimal digits. :: stands for a run of zero groups, so 2001:db8::1 is the same as 2001:0db8:0000:0000:0000:0000:0000:0001.',
        code: '2001:db8::1\n8 groups x 16 bits = 128 bits\n::  replaces one or more groups of zeros',
        chart: {
          kind: 'meters',
          title: 'Address bits, IPv4 against IPv6',
          caption: 'IPv6 is four times longer in bits. That is why the prefix length, not the number of hosts, is what you do arithmetic on.',
          data: [
            { label: 'IPv4', value: 32, max: 128, color: '#65b2ff' },
            { label: 'IPv6', value: 128, max: 128, color: '#95ffa4' }
          ]
        }
      },
    ],
    exam: 'Given an address and a prefix, work out the network address, the broadcast address and the number of usable hosts. Say which ranges are private.',
    outcome: 'You can size and split a network without a calculator on paper.'
  },

  'Networking · Routing': {
    goal: 'Know how a router decides where a packet goes, and which protocol tells it.',
    material: [
      {
        title: 'The longest prefix wins',
        body: 'A router keeps a routing table of prefixes. It looks for every prefix that contains the destination and picks the longest one, because the longest prefix is the most specific. A default route of 0.0.0.0/0 matches everything and is used only when nothing more specific does.',
        code: 'Destination 10.1.2.0/24  ->  next hop 192.0.2.1\nDestination 10.0.0.0/8    ->  next hop 192.0.2.2\nDestination 0.0.0.0/0     ->  next hop 192.0.2.254\n\n10.1.2.0/24 is the longest match, so it is used.',
        chart: {
          kind: 'line',
          title: 'Two routes to the same destination',
          caption: 'The router picks the most specific one, so 10.1.1.0/24 beats 10.0.0.0/8 no matter what the administrative distance says.',
          data: [
            { label: '10.0.0.0/8', value: 8, group: 'prefix', color: '#65b2ff' },
            { label: '10.1.0.0/16', value: 16, group: 'prefix', color: '#ffb86c' },
            { label: '10.1.1.0/24', value: 24, group: 'prefix', color: '#95ffa4' },
            { label: '10.1.1.0/8', value: 8, group: 'admin distance', color: '#b9a6ff' },
            { label: '10.1.0.0/8', value: 8, group: 'admin distance', color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'Static routes and administrative distance',
        body: 'A static route is one you write yourself. When two routes cover the same prefix, the one with the lower administrative distance wins. A static route has a distance of 1, which beats every dynamic protocol.',
        code: 'Static route          1\nOSPF                   110\nEIGRP                  90\nExternal BGP             20',
        chart: {
          kind: 'bar',
          title: 'Administrative distance of the common sources',
          caption: 'When two routes cover the same address, the lower distance wins. A directly connected route is always the shortest distance of all.',
          data: [
            { label: 'Connected', value: 0, color: '#95ffa4' },
            { label: 'Static', value: 1, color: '#65b2ff' },
            { label: 'OSPF', value: 110, color: '#ffb86c' },
            { label: 'BGP', value: 20, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'OSPF is a link-state protocol',
        body: 'Every router in an area learns the whole map of that area and works out the shortest path itself. Neighbours are formed by exchanging hello packets, then database description, link state request and link state update packets, and only then is the adjacency FULL.',
        code: 'Hello -> Database Description -> Link State Request -> Link State Update -> FULL\nAreas: area 0 is the backbone, every other area attaches to it.\nCost:  reference bandwidth / link bandwidth, so a 100 Mbps link costs 1'
      },
      {
        title: 'BGP is between organisations',
        body: 'BGP exchanges routes between autonomous systems, which are organisations with their own ASN. It runs over TCP port 179 and is a path vector: the route carries the whole list of ASes it passed through.',
        code: 'AS 64512  ->  AS 64513  ->  AS 64514\nBGP over TCP 179, eBGP between ASes, iBGP inside one.'
      },
      {
        title: 'The two families',
        body: 'RIP and EIGRP are distance vector: a router tells its neighbours what it knows and trusts their reports. OSPF and IS-IS are link state: every router has the whole map. EIGRP keeps a copy of every route it can reach, which is why it is called an advanced distance vector protocol.',
        code: 'Distance vector:  RIP, EIGRP\nLink state:       OSPF, IS-IS'
      }
    ],
    exam: 'Explain longest prefix match, name the administrative distances, and say how OSPF and BGP differ.',
    outcome: 'You can read a routing table and say why the router chose that entry.'
  },

  'Networking · Switching': {
    goal: 'Put ports in the right VLAN, keep the tree stable and learn where frames go.',
    material: [
      {
        title: 'VLANs split one switch into several',
        body: 'A VLAN is a broadcast domain that spans switches. A port is either an access port, carrying one VLAN untagged, or a trunk port, carrying several tagged. The native VLAN on a trunk is the one that travels untagged.',
        code: 'Access port:  one VLAN, untagged. Used for a host.\nTrunk port:   many VLANs, tagged. Used between switches.\nVLAN ids:     1 to 4094',
        chart: {
          kind: 'bar',
          title: 'How many VLANs a switch carries',
          caption: 'The number of VLANs is limited by the number of ports on the switch, because one port can only be in one VLAN at a time.',
          data: [
            { label: 'Usable VLAN IDs (1–4094)', value: 4094, color: '#65b2ff' },
            { label: 'Ports on a 48-port switch', value: 48, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'Spanning tree stops the loops',
        body: 'Two switches with two links between them make a loop, and a loop makes a storm. Spanning tree picks one root bridge, gives each switch a root port with the lowest cost, and puts every other port into blocking. STP converges slowly; Rapid STP converges much faster.',
        code: 'Port states:  blocking, listening, learning, forwarding, disabled\nRoot bridge:  lowest bridge ID\nRoot port:    lowest root path cost',
        chart: {
          kind: 'pie',
          title: 'What happens when a loop appears',
          caption: 'A broadcast frame circulates for ever and the storm takes the switch down. Spanning tree puts one port in each loop into blocking state so it cannot happen.',
          data: [
            { label: 'Blocked ports', value: 1, color: '#95ffa4' },
            { label: 'Forwarding ports', value: 3, color: '#65b2ff' }
          ]
        }
      },
      {
        title: 'The switch learns by watching',
        body: 'A switch forwards by MAC address. It learns from the source address of every frame it receives, and sends unknown destinations out every port except the one they arrived on. That last one is called flooding.',
        code: 'Frame arrives on Gi0/1, source aa:bb:cc:dd:ee:01\n  -> table: aa:bb:cc:dd:ee:01 -> Gi0/1\n  -> destination unknown?  flood out every other port'
      },
      {
        title: 'ARP is the bridge between the two',
        body: 'A host knows an IP address and needs a MAC address. It broadcasts an ARP request and the owner answers with its MAC address. The mapping is cached in the ARP table, which is why a stale table gives strange faults.',
        code: 'Who has 192.0.2.10?  Tell 192.0.2.1\n192.0.2.10 is at aa:bb:cc:dd:ee:10'
      },
      {
        title: 'Port security and link aggregation',
        body: 'Port security limits how many MAC addresses a port may learn, and the default action is to shut the port down. Link aggregation does the opposite: it bundles several links into one logical link so you get more bandwidth and one failure domain.',
        code: 'port-security maximum 2\nport-security violation shutdown\n\ninterface port-channel 1\n  switchport mode trunk'
      },
      {
        title: 'How the frame moves through the switch',
        body: 'Every frame that arrives is checked against the source MAC table, then against the destination. If the destination is known the frame goes out one port; if it is not, it is flooded everywhere except the port it came in on. If the destination is on the same port the frame is dropped, because the switch never sends a frame back out the port it arrived on.',
        code: '1. Frame arrives on Gi0/1\n2. Learn: source MAC -> Gi0/1\n3. Look up destination MAC\n   a. known, same port -> drop\n   b. known, other port -> send there only\n   c. unknown -> flood out every other port'
      },
      {
        title: 'The MAC address table',
        body: 'The table is what makes a switch a switch instead of a hub. It is built automatically, it ages out, and reading it is the first thing to do when a host cannot reach anything.',
        code: 'show mac address-table\n\nVlan  Mac Address       Type       Ports\n  10  aabb.ccdd.ee01    DYNAMIC    Gi0/1\n  10  aabb.ccdd.ee02    DYNAMIC    Gi0/2\n  20  aabb.ccdd.ee03    DYNAMIC    Gi1/1\n\nAge time: 300 seconds by default',
        chart: {
          kind: 'bar',
          title: 'How long a learned address stays in the table',
          caption: 'The aging timer is what stops a table filling with addresses from machines that have gone. A static entry never ages.',
          data: [
            { label: 'Dynamic entry (default)', value: 300, color: '#65b2ff' },
            { label: 'Static entry', value: 0, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'The broadcast domain and the VLAN',
        body: 'A VLAN is one broadcast domain. A frame sent as a broadcast stays inside its VLAN and never crosses a trunk into another one, which is exactly why VLANs are used to separate departments.',
        code: 'Broadcast frames reach every port in the same VLAN only.\nUnicast frames follow the MAC table.\n\nshow vlan brief\nshow interfaces trunk'
      },
      {
        title: 'The 802.1Q tag',
        body: 'A frame that crosses a trunk carries a four-byte tag inserted after the source MAC address. The tag holds the VLAN id, and the type field changes to 0x8100 to say a tag is present. The native VLAN carries frames untagged.',
        code: '| dst MAC | src MAC | 8100 | PCP | DEI | VID | payload |\n                 4 bytes  2 bytes  1  1 bit  1 bit  12 bits\n\nVLAN id: 12 bits -> 4094 usable ids'
      },
      {
        title: 'The native VLAN and the mismatch',
        body: 'The native VLAN is the one VLAN on a trunk that travels untagged. If the two ends of a trunk disagree about the native VLAN, frames go to the wrong VLAN and the symptom is a device that works for some users and not others.',
        code: 'switchport trunk native vlan 99\nswitchport mode trunk\n\nshow interfaces trunk\n  Port  Mode  Encapsulation  Status  Native vlan\n  Gi1/1  on   802.1q         trunk   99',
      },
      {
        title: 'Configuring a VLAN end to end',
        body: 'The VLAN has to exist on the switch, the access port has to be assigned to it, and the trunk has to carry it. Missing the first step is the most common reason a port stays in VLAN 1.',
        code: 'vlan 10\n  name DATA\n  exit\n\ninterface GigabitEthernet0/1\n  switchport mode access\n  switchport access vlan 10\n\ninterface GigabitEthernet0/24\n  switchport mode trunk\n  switchport trunk allowed vlan 10,20'
      },
      {
        title: 'The voice VLAN',
        body: 'Some switches can carry a voice VLAN on the same wire as the data VLAN by tagging the voice traffic with a second priority. The host is told which VLAN to use for its voice traffic by the switch, and the traffic then crosses the trunk as ordinary tagged traffic.',
        code: 'interface GigabitEthernet0/2\n  switchport mode access\n  switchport voice vlan 110\n  switchport priority extend 0\n  switchport voice vlan priority 0\n\nshow interfaces status'
      },
      {
        title: 'Spanning tree, the numbers',
        body: 'Each switch has a bridge ID made of its priority and its MAC address. The switch with the lowest bridge ID becomes the root. Every switch then picks the port with the lowest path cost to the root as its root port, and every remaining port is blocked or made redundant.',
        code: 'Bridge ID = priority (default 32768) + MAC address\n\nPort cost is the inverse of the link speed:\n  10 Mbps -> 100      1 Gbps -> 4\n  100 Mbps -> 19     10 Gbps -> 2\n\nshow spanning-tree\nshow spanning-tree root'
      },
      {
        title: 'The choices you make',
        body: 'You can choose which switch is root by setting its priority, and you can make a port a preferred root port by setting its cost. These two commands fix a topology that converged the wrong way.',
        code: 'spanning-tree mode rapid-pvst\n\ninterface GigabitEthernet0/1\n  spanning-tree cost 4\n\nspanning-tree vlan 10 priority 24576',
      },
      {
        title: 'EtherChannel',
        body: 'Several physical links can be bundled into one logical link. The switch needs the same number of links and the same configuration on both ends for the bundle to come up, and the configuration is made on the port-channel, not on the members.',
        code: 'interface range GigabitEthernet0/1-2\n  channel-group 1 mode active\n\ninterface port-channel 1\n  switchport mode trunk\n\nshow etherchannel summary\n  1: Po1(SU)  LACP  Gi0/1(P)  Gi0/2(P)',
      },
      {
        title: 'Reading the running config',
        body: 'A switch running-config reads as a list of interfaces with their settings. Learning to read it is the difference between being able to configure a switch and being able to repair one.',
        code: 'show running-config\n\ninterface GigabitEthernet0/1\n switchport mode access\n switchport access vlan 10\n spanning-tree portfast\n shutdown\n\nThe last line is the reason a port is down.',
      },
      {
        title: 'The port states in order',
        body: 'A port moves through the states in order, and only forwarding ports carry traffic. Blocking is the state a redundant port sits in, listening is when the switch is deciding, and learning is when it is building the MAC table.',
        code: 'disabled -> blocking -> listening -> learning -> forwarding\n\nRSTP skips listening and learning on the edge ports,\nwhich is why it converges in a second rather than a minute.',
        chart: {
          kind: 'bar',
          title: 'Rough convergence time by protocol',
          caption: 'Classic STP can take tens of seconds to converge. RSTP and Rapid PVST+ converge in a few seconds, and MSTP depends on how many regions there are.',
          data: [
            { label: 'Classic STP', value: 50, color: '#f92672' },
            { label: 'Rapid STP / PVST+', value: 6, color: '#ffb86c' },
            { label: 'MSTP (typical)', value: 3, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'What a switch does with a frame it cannot use',
        body: 'A frame smaller than 64 bytes is padded, because the minimum Ethernet frame size is what gives the collision detection time to work. A frame larger than the maximum is dropped. Unknown unicast frames are flooded; broadcast and multicast are flooded within the VLAN.',
        code: 'Minimum frame: 64 bytes (60 bytes of payload + 4 of FCS)\nMaximum frame: 1518 bytes on Ethernet\nJumbo frames: up to 9000 bytes, if both ends agree'
      },
      {
        title: 'The tools you reach for',
        body: 'Most switching problems are found by looking at the table, the trunk and the counters. The counters tell you whether a port is dropping frames, which is faster than guessing from the configuration.',
        code: 'show mac address-table\nshow interfaces trunk\nshow interfaces counters errors\nshow vlan brief\nshow spanning-tree summary\nshow ip interface brief\n\nclear counters interface Gi0/1'
      }
    ],
    exam: 'Explain the difference between an access port and a trunk port, say how spanning tree blocks a loop, and describe how a switch learns MAC addresses.',
    outcome: 'You can read a running-config on a switch and say what each line does.'
  },

  'Networking · Network services': {
    goal: 'Understand how a host gets an address, finds a name, and reaches the internet.',
    material: [
      {
        title: 'DHCP hands out the settings',
        body: 'A new host has no address, so it asks for one. The client broadcasts a discover, a server offers an address, the client requests that address and the server acknowledges it. The client then asks for a router, a DNS server and a lease time.',
        code: 'DISCOVER  "Is there a server?"\nOFFER     "You can have 192.0.2.50"\nREQUEST  "I will take 192.0.2.50"\nACK       "It is yours until the lease ends"',
        chart: {
          kind: 'bar',
          title: 'The four steps of a DHCP lease',
          caption: 'DISCOVER, OFFER, REQUEST, ACK. The client broadcasts to find a server, and the server broadcasts the answer.',
          data: [
            { label: 'DISCOVER', value: 1, color: '#65b2ff' },
            { label: 'OFFER', value: 1, color: '#ffb86c' },
            { label: 'REQUEST', value: 1, color: '#b9a6ff' },
            { label: 'ACK', value: 1, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'DNS turns names into addresses',
        body: 'A resolver asks the root server, which points at the top level domain server, which points at the authoritative server for the name. The answer is cached until its time to live runs out.',
        code: 'A    -> IPv4 address\nAAAA -> IPv6 address\nCNAME -> another name\nMX    -> mail server\nTTL  -> how long to cache it',
        chart: {
          kind: 'line',
          title: 'The records a name can point to',
          caption: 'The type of record decides the answer. The number of seconds beside it is the time to live, which is how long the answer may be cached.',
          data: [
            { label: 'A', group: 'address', value: 1, color: '#65b2ff' },
            { label: 'AAAA', group: 'address', value: 2, color: '#65b2ff' },
            { label: 'CNAME', group: 'alias', value: 3, color: '#95ffa4' },
            { label: 'MX', group: 'mail', value: 4, color: '#ffb86c' },
            { label: 'TXT', group: 'other', value: 5, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'NAT lets many hosts share one address',
        body: 'Inside, hosts use private addresses. At the edge, the router replaces the private source address with its own public one and keeps a table so it can undo the change for the reply. Static NAT maps one address to one, dynamic NAT takes any free public address, and port forwarding sends a specific public port to a specific inside host.',
        code: 'Inside: 192.168.1.10:51000\nOutside: 203.0.113.5:62000\nNAT table: 192.168.1.10:51000 -> 203.0.113.5:62000',
        chart: {
          kind: 'meters',
          title: 'Addresses before and after NAT',
          caption: 'The inside hosts each need their own address. The outside sees one public address, which is why the port is part of the translation.',
          data: [
            { label: 'Public addresses before', value: 1, max: 1, color: '#f92672' },
            { label: 'Public addresses after', value: 1, max: 1, color: '#95ffa4' },
            { label: 'Private hosts behind', value: 50, max: 50, color: '#65b2ff' }
          ]
        }
      },
      {
        title: 'The ports you will meet',
        body: 'SSH is 22, DNS is 53, HTTP is 80, HTTPS is 443 and SNMP is 161. There are 1024 well-known ports, then registered ports, then the dynamic range from 49152 that clients pick from.',
        code: '20/21  FTP        22   SSH\n25     SMTP       53   DNS\n80     HTTP       443  HTTPS\n161    SNMP       3389 RDP'
      },
      {
        title: 'CDP and load balancing',
        body: 'CDP lets a device learn about its directly connected neighbours, which is useful for a first look but also gives away information. A load balancer spreads requests across a pool so no single server is overloaded, and round robin is the simplest way to do it.',
        code: 'Round robin:  request 0 -> server 0\n             request 1 -> server 1\n             request 2 -> server 0'
      }
    ],
    exam: 'Walk through the DHCP exchange, explain what NAT does, and name the port for SSH, DNS, HTTP and HTTPS.',
    outcome: 'You can explain why a host has an address, and how a name becomes one.'
  },

  'Networking · Security': {
    goal: 'Control who gets through, and keep the device itself locked down.',
    material: [
      {
        title: 'Access control lists',
        body: 'An ACL is a list of rules that permit or deny traffic. It is read from the top down and the first rule that matches decides, so the order matters and there is always an implicit deny at the end. A standard ACL looks only at the source address, an extended ACL also matches protocol, ports and destination.',
        code: 'permit ip 192.0.2.0 0.0.0.255 any\ndeny   ip any any\n\nStandard:  source only\nExtended:  source, destination, protocol, ports'
      },
      {
        title: 'Wildcard masks',
        body: 'A wildcard mask is the inverse of a subnet mask. A zero bit must match exactly and a one bit may be anything, so 0.0.0.255 means the first three octets are fixed and the last one is free.',
        code: 'Wildcard 0.0.0.255  -> 192.0.2.x   any last octet\nWildcard 0.0.255.255 -> 192.0.x.x   any last two'
      },
      {
        title: 'Secure the device, not just the network',
        body: 'Use SSH rather than Telnet, because Telnet sends the password in clear text. Give the device a local login, set an enable secret, encrypt the service passwords, and put a banner on. VTY lines give remote shell access and should allow only SSH.',
        code: 'ip domain-name example.com\ncrypto key generate rsa modulus 2048\nline vty 0 4\n  transport input ssh\n  login local\nbanner motd #Authorised access only#'
      },
      {
        title: 'Switch hardening',
        body: 'PortFast on an access port skips the listening and learning states, so a host port comes up at once. DHCP snooping trusts only the ports that lead to real servers, which stops a rogue server answering address requests. BPDU guard shuts a port that sends spanning tree packets.',
        code: 'spanning-tree portfast default\nspanning-tree bpduguard default\nip dhcp snooping vlan 10'
      },
      {
        title: 'Wireless security',
        body: 'WPA2 uses a pre-shared key, and WPA3 uses Simultaneous Authentication of Equals, which stops an attacker capturing the handshake and guessing the key offline. Change the default SSID, use WPA2 or WPA3, and never use WEP.',
        code: 'WEP    broken, never use it\nWPA    old, still weak\nWPA2   pre-shared key\nWPA3   SAE, protects against offline guessing'
      }
    ],
    exam: 'Explain how an ACL decides, say what a wildcard mask does, and list three ways to secure a network device.',
    outcome: 'You can write an ACL that permits one network and denies the rest, and harden a switch.'
  },

  'Networking · Security · Security': {
    goal: 'Find, explain and fix the security faults that live in the application and the infrastructure, not just in the network device.',
    material: [
      {
        title: 'Three kinds of cross-site scripting',
        body: 'Cross-site scripting means the browser is made to run code the attacker wrote, inside your page, with the user\'s session. Where the payload travels decides what kind it is.\n\nA DOM XSS never touches the server. The payload sits in the URL, the page reads it with `location.search` or `location.hash`, and the script writes it into the page. The server served a perfectly ordinary page, so a scan of the server response finds nothing, and the request never leaves the browser.\n\nA reflected XSS goes through the server. The payload is sent in a request, echoed back in the response body, and runs when that response is rendered. Because it needs a response, it can be found by reading the server side.\n\nA stored XSS is the same as reflected except the payload is written to the database first. It runs for every later visitor, so one poisoned comment reaches every user of the page. It is the worst of the three to clean up, because the fix is a data migration as well as a code change.\n\nThe fix is the same shape in all three: decide what the output is allowed to be, and make the page treat it as that and nothing else.',
        code: 'DOM        payload lives in the page, never sent to the server\nReflected  payload sent in the request, echoed in the response\nStored    payload saved in the database, echoed for every visitor\n\nRead the page source and it tells you which you are looking at:\n  the payload is in the URL     ->  DOM\n  the payload is in the response ->  reflected\n  the payload is in the data    ->  stored',
        chart: {
          kind: 'bar',
          title: 'Where the payload travels in each kind of XSS',
          caption: 'The three kinds differ only in the route the payload takes. DOM stays in the browser, reflected goes out and comes back, and stored is saved and replayed to every later visitor.',
          data: [
            { label: 'DOM — browser only', value: 1, color: '#65b2ff' },
            { label: 'Reflected — out and back', value: 2, color: '#ffb86c' },
            { label: 'Stored — saved and replayed', value: 3, color: '#f92672' }
          ]
        }
      },
      {
        title: 'textContent writes text, innerHTML writes markup',
        body: 'These two look alike and behave completely differently. `element.textContent = value` gives the browser a string and the browser shows the string as characters. The angle brackets in the string are shown, not obeyed.\n\n`element.innerHTML = value` gives the browser a fragment of markup and the browser parses it. If the string contains a tag, that tag is now part of the document, and a script tag in it runs.\n\nSo the rule is simple. If the value is data — a name, a comment, a query string — use `textContent`. If it is markup you built yourself, then and only then, use `innerHTML`.\n\nThe dangerous middle ground is building markup with a variable in it, where the variable came from the user. That is the bug, and it is worth grepping for in every review.',
        code: 'const value = urlParams.get("name");\n\n// Safe: the browser shows the characters, it does not obey them.\nelement.textContent = value;\n\n// Unsafe: the browser parses this as markup and runs what it finds.\nelement.innerHTML = value;\n\n// Safe way to build markup yourself:\nelement.innerHTML = "<strong>" + escapeHtml(value) + "</strong>";'
      },
      {
        title: 'Sanitising is cleaning, encoding is quoting',
        body: 'Two different jobs, often confused.\n\nEncoding answers a different question: given this value, how do I write it into this context so the browser reads it back as the original text? In an HTML body `<` becomes `&lt;`. In an HTML attribute, `"` also becomes `&quot;`. Inside a JavaScript string a quote or a backslash is escaped. The context decides the encoding, which is why one encoding cannot cover every case.\n\nSanitising answers a different question: given this value, which parts of it are allowed? A sanitiser strips what it does not recognise, or a library rewrites the dangerous parts into safe equivalents. It is what you use when the value is genuinely markup and you still want to keep some of it.\n\nFor ordinary data, encoding is the right answer and it is the one you should reach for by default. Reach for a sanitiser when the value really is markup, and then use a library rather than your own regular expression.',
        code: 'Encoding (quoting) — make the value survive a round trip:\n  HTML body      &  <  >  "  \'   ->  &amp; &lt; &gt; &quot; &#39;\n  HTML attribute &  <  >  "           ->  &amp; &lt; &gt; &quot;\n  JS string      "  \\  newline       ->  \\"  \\\\  \\n\n  URL            &  #  ?  space       ->  %26 %23 %3F %20\n\nSanitising (cleaning) — keep what is allowed, drop the rest:\n  html.parser   strips disallowed tags and attributes\n  DOMPurify     the same, in the browser',
        chart: {
          kind: 'meters',
          title: 'What each technique has to get right',
          caption: 'Encoding has to be right for one context; sanitising has to be right for the whole language. Output encoding is the fix you can rely on when the value is plain data.',
          data: [
            { label: 'HTML body encoding', value: 100, max: 100, color: '#95ffa4' },
            { label: 'HTML attribute encoding', value: 100, max: 100, color: '#95ffa4' },
            { label: 'JavaScript string encoding', value: 100, max: 100, color: '#95ffa4' },
            { label: 'URL encoding', value: 100, max: 100, color: '#95ffa4' },
            { label: 'Sanitiser — known gaps', value: 70, max: 100, color: '#ffb86c' },
            { label: 'Hand-written regex filter', value: 25, max: 100, color: '#f92672' }
          ]
        }
      },
      {
        title: 'Allowlist, never blocklist',
        body: 'A blocklist says what to remove. It is written down every attack you already know, so anything new gets through. `&lt;script&gt;` was blocked, so now block `&lt;img onerror=`, then `<svg onload=`, then a new one you have not met yet. The list is always behind the attacker.\n\nAn allowlist says what to allow, and everything else is dropped by default. The SVG sanitiser in these labs works exactly this way: `ALLOWED_SVG_ELEMENTS` names the handful of drawing elements that are permitted, and `ALLOWED_SVG_ATTRIBUTES` names the handful of attributes that may be kept on them.\n\nThat is the whole trick. `<svg>` is allowed, `<script>` is not in the list so it is removed, and an `onload` handler is not in the attribute list so it is removed too. An element the author has never heard of is dropped, because the default is no.\n\nThe same reasoning applies well beyond SVG: a firewall rule that permits port 443 and denies everything else is safer than one that denies 23, 3389 and 3306 and hopes.',
        code: 'const ALLOWED_SVG_ELEMENTS = new Set([\n  "svg", "g", "path", "circle", "rect", "line", "polyline", "polygon", "text"\n]);\n\nconst ALLOWED_SVG_ATTRIBUTES = new Set([\n  "viewBox", "width", "height", "x", "y", "cx", "cy", "r",\n  "d", "points", "fill", "stroke", "stroke-width", "transform"\n]);\n\n// Anything not in the set is dropped, so a new tag or a new event\n// handler does not get in by being unfamiliar.',
        chart: {
          kind: 'bar',
          title: 'Elements the SVG allowlist keeps and drops',
          caption: 'The allowlist is small on purpose. Everything not named is dropped, which is why a tag the author has never seen cannot get in.',
          data: [
            { label: 'Allowed', value: 9, color: '#95ffa4' },
            { label: 'Dropped', value: 1000, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The infrastructure is the attack surface',
        body: 'The application is only half the picture. The files that build and describe it are just as worth reading, because a secret written into a file is a secret that ends up in a log, a backup and a chat message.\n\nTerraform state records what the infrastructure is and how it was built. It can hold the access key, the database password and the private key path for every resource, and it is written to disk in plain text. The state file belongs in a locked bucket with encryption, and it is never committed to a repository.\n\nKubernetes manifests describe the cluster. A `deploy.yml`, a `svc.yml`, a `pv.yml` and a `pvc.yml` describe what runs, how it is reached, and where its data lives. The service file decides whether the workload is reachable from the internet: a `NodePort` or a `LoadBalancer` type publishes it, a `ClusterIP` keeps it inside the cluster.\n\nThe `.tfvars` file holds the values for one environment. It is the place a real secret should never be, because a variable file is meant to be committed so the team can share it.',
        code: 'terraform state list\nterraform show -json            what the state knows\nterraform.tfvars               values for one environment\n\nThe manifest set for one workload:\n  deploy.yml   the Deployment: image, replicas, env\n  svc.yml      the Service: ClusterIP, NodePort or LoadBalancer\n  pv.yml       the PersistentVolume: where the bytes live\n  pvc.yml      the PersistentVolumeClaim: the claim on it\n\nService types decide who can reach it:\n  ClusterIP     inside the cluster only\n  NodePort      published on every node port\n  LoadBalancer  published on a cloud load balancer'
      },
      {
        title: 'A Kubernetes Secret is base64, not encryption',
        body: 'This is the single most misunderstood thing in the platform. A `Secret` holds its value in base64, which is an encoding, not a cipher. Anyone who can read the manifest can read the value:\n\n`echo cGFzc3dvcmQ= | base64 -d` prints the password.\n\nBase64 exists so a value with newlines or quotes can live inside a YAML file. It was never meant to keep anything secret. The bytes are still there, in plain sight, and a scanner will find them in the file as easily as it finds a password typed into a README.\n\nSo a Secret protects a value from being casually read, and from showing up in some log formats. It does not protect it from anyone who can read the object, and it does not protect it from anyone who can read the repository, the backup or the state file.\n\nWhat to do instead. Encrypt the value before it goes in, with a key held outside the cluster — a sealed secret, an external secret operator, or a cloud KMS that decrypts at start-up. Turn on encryption at rest for the etcd store. Give the workload the narrowest access to the one secret it needs, rather than cluster-wide list. And rotate, because a secret that is committed once stays in the history for ever.',
        code: '# What a Secret really contains:\napiVersion: v1\nkind: Secret\nmetadata:\n  name: db-credentials\nstringData:\n  password: cGFzc3dvcmQ=      # base64, read it back with:\n\n# echo cGFzc3dvcmQ= | base64 -d\n\n# What to do instead:\n  encrypt the value before it is written, with a key outside the cluster\n  encrypt etcd at rest\n  give the workload access to one secret, not to all of them\n  rotate the value, and scrub it from the history',
        chart: {
          kind: 'meters',
          title: 'What each protection is actually worth',
          caption: 'Base64 in a manifest protects the value from nothing an attacker cannot already do. Encryption at rest with a key held elsewhere is what actually protects it.',
          data: [
            { label: 'Base64 in a Secret', value: 5, max: 100, color: '#f92672' },
            { label: 'Plain text in a tfvars', value: 0, max: 100, color: '#f92672' },
            { label: 'Sealed or external secret', value: 80, max: 100, color: '#ffb86c' },
            { label: 'Encrypted at rest in etcd', value: 90, max: 100, color: '#95ffa4' },
            { label: 'KMS key held outside the cluster', value: 100, max: 100, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'Finding what is exposed with a wordlist',
        body: 'A wordlist is a list of likely names, and a directory scanner tries them all and reports what answered. The reason it works is that people name things predictably: `/admin`, `/backup`, `/api`, `/config`, `/.git`, `/wp-login.php`. Nobody has to be clever; they just have to try the obvious names, all of them, quickly.\n\n`gobuster` does this against a directory, a subdomain list, a virtual host list or a bucket name list. The `-w` flag gives the wordlist, `-x` gives the file extensions to try, `-s` gives the status codes to report, `-t` sets how many requests run at once, and `-o` writes the result to a file.\n\nThe same idea runs in reverse for the other jobs. `subdomains.txt` is the wordlist for subdomains, `vhosts.txt` for virtual hosts, `bucket-names.txt` for cloud storage. The output is a `results.txt` you read afterwards.\n\nSet the rate honestly. `-t 50` on a target you do not own is a denial-of-service attack dressed up as recon; on your own lab it is simply fast.',
        code: 'gobuster -u http://example.com -w wordlist.txt dir\n\ngobuster -u http://example.com -w wordlist.txt -x php,html,txt dir\ngobuster -u http://example.com -w wordlist.txt -s 200,301,302,307 dir\n\ngobuster -u http://example.com -w wordlist.txt -x php,html -t 50 -o results.txt dir\n\nDNS:    gobuster -u example.com -w subdomains.txt dns\nVhosts: gobuster -u http://example.com -w vhosts.txt vhost\nBuckets gobuster -u https://s3.amazonaws.com -w bucket-names.txt s3\n\nWhat comes back:  styles.css  script.js  favicon.ico  admin  backup'
      },
      {
        title: 'Reading a capture for signs of tampering',
        body: 'A packet capture is the ground truth. When the page in front of you says one thing and the capture says another, the capture wins.\n\nCapture first, then read. `tcpdump` writes the file and `termshark` opens it. Filter at capture time with `tcp.port` to keep only the conversation you care about, and `tcp.len` to see how much payload each packet carried.\n\nWhen you turn the payload into text, the bytes are not always printable, so decode them safely. Read them big-endian, replace the bytes that cannot be decoded rather than raising an error, and turn them into hex with `binascii.hexlify` when you need to see exactly what was on the wire.\n\nWhat to look for in the capture: a request that carries a script tag the user never typed, a response with a much larger body than the page it is supposed to return, a second session cookie after the login, plaintext credentials on a port that should be encrypted, or a request to an address outside the target range.',
        code: 'tcpdump -i any -w postgres_capture.pcap "tcp.port 5432"\ntermshark -r postgres_capture.pcap\n\nFilter by port and by payload length:\n  tcp.port == 5432\n  tcp.len  > 0\n\nTurn the payload into readable text:\n  data = bytes(packet[TCP].payload)\n  text = data.decode("utf-8", errors="replace")\n  hex  = binascii.hexlify(data).decode()\n\nWhat a tampered response looks like:\n  Content-Length: 812   but the page should be 260\n  a <script> in the body that the source on disk does not contain',
        chart: {
          kind: 'bar',
          title: 'What a capture tells you that a page does not',
          caption: 'Each of these is invisible when you only look at the rendered page. The capture shows the bytes that actually crossed the wire.',
          data: [
            { label: 'Injected script in a response', value: 1, color: '#f92672' },
            { label: 'Unencrypted credentials', value: 1, color: '#f92672' },
            { label: 'Unexpected outbound request', value: 1, color: '#ffb86c' },
            { label: 'Body longer than the page', value: 1, color: '#ffb86c' },
            { label: 'Extra session cookie', value: 1, color: '#b9a6ff' },
            { label: 'Request the page never made', value: 1, color: '#65b2ff' }
          ]
        }
      },
      {
        title: 'Only on systems you own or have permission to test',
        body: 'Everything in this chapter is written for a lab you control: a container on your own machine, a k3s cluster in your own account, a Terraform stack in your own AWS account, a deliberately vulnerable image published for the exercise. Keep it that way. The techniques are the same on a system that is not yours, and the difference between the two is permission, not difficulty.\n\nBefore you test anything, get four things in writing: the exact targets, which addresses and paths are in scope, the time window, and the contact for the emergency. "Find as much as you can" is not a scope. A scope of `example.com` without `staging.example.com` is not a scope either.\n\nTwo rules follow from that. Do not touch what is out of scope, even when it is obviously interesting, because the interesting thing next door is somebody else\'s system. And do not disrupt anything — no deleting data, no stopping a service, no flooding a host. Read the data, prove the finding, leave the system running.\n\nThis is the professional standard and it is not optional: in most places, running a scanner against a system you have no permission to test is a criminal offence under computer-misuse law, quite apart from what it does to the person on the other end.',
        code: 'Before you start, in writing:\n  1. The targets        exact hosts, addresses and URLs\n  2. The scope          what is in and what is out\n  3. The window         dates and hours\n  4. The contact        who to call if something breaks\n  5. The rules          read only, no denial of service\n\nA finding you can prove is worth more than a finding you cannot:\n  how to reproduce it\n  what the impact is\n  what it should be instead'
      },
      {
        title: 'Reporting a finding honestly',
        body: 'A security test produces a report, and the report is the deliverable. The trick is not finding the fault; it is describing it so the owner can act on it.\n\nWrite what you actually did, not what would be a worse story. "Sent a marker payload in the `name` parameter and the value appeared unescaped in the response body" is a report. "Got the cookies" is a report. "Could have defaced the site" is speculation, and speculation is what makes people discount a report.\n\nKeep the evidence: the request, the response, the capture, the timestamp and the version of the software. Then give the fix in terms of the code, because the fix is the part the owner can act on this afternoon.\n\nIf the system belongs to someone else, follow their disclosure process rather than publishing. Report it privately, give them a reasonable window to fix it, and publish only after they have had that chance — or after they have said they will not fix it. A responsible disclosure timeline is normally 30 to 90 days, and it starts from the first report, not from the deadline.',
        code: 'A finding, in the order the owner needs it:\n  Summary     one sentence, no jargon\n  Target      the exact URL, host and version\n  Steps       how to reproduce it\n  Evidence    the request, the response, the capture\n  Impact      what an attacker gets, concretely\n  Fix         the change, in code\n\nDisclosure:\n  report privately      follow their process\n  give a window        30 to 90 days from the first report\n  publish afterwards   only if it is not being fixed',
        chart: {
          kind: 'pie',
          title: 'What a good report is made of',
          caption: 'The impact and the fix are the two parts the owner acts on. Everything else is the evidence that lets them believe you.',
          data: [
            { label: 'Reproduction steps', value: 25, color: '#65b2ff' },
            { label: 'Evidence', value: 20, color: '#63f2f1' },
            { label: 'Impact', value: 25, color: '#ffb86c' },
            { label: 'Fix', value: 30, color: '#95ffa4' }
          ]
        }
      }
    ],
    exam: 'Say where a DOM, a reflected and a stored XSS differ, explain why `textContent` is safe and `innerHTML` is not, describe an allowlist, say what a Kubernetes Secret really does, and list the four things you need in writing before you test anything.',
    outcome: 'You can find and fix the security faults in an application and the infrastructure around it, and you can do the testing legally, inside a scope you were given in writing.'
  },
  'Networking · Wireless': {
    goal: 'Plan where the access points go and keep the radio usable.',
    material: [
      {
        title: 'Two bands, two jobs',
        body: 'The 2.4 GHz band reaches further and goes through walls better, but it is crowded and has only fourteen channels. The 5 GHz band has more channels and more bandwidth but does not reach as far. Use 5 GHz where you can and fall back to 2.4 GHz for range.',
        code: '2.4 GHz:  14 channels, only 1, 6 and 11 do not overlap\n5 GHz:    many channels, more bandwidth, shorter range',
        chart: {
          kind: 'meters',
          title: 'The 2.4 GHz and 5 GHz bands',
          caption: 'The lower band reaches further and goes through walls; the higher band carries more and is crowded less, but it does not travel as well.',
          data: [
            { label: '2.4 GHz — range', value: 100, max: 100, color: '#ffb86c' },
            { label: '2.4 GHz — throughput', value: 40, max: 100, color: '#ffb86c' },
            { label: '5 GHz — range', value: 55, max: 100, color: '#65b2ff' },
            { label: '5 GHz — throughput', value: 100, max: 100, color: '#65b2ff' }
          ]
        }
      },
      {
        title: 'Signal is measured in dBm',
        body: 'A signal reading is negative, and a bigger negative number is a weaker signal. Around -30 dBm is excellent, -67 dBm is good for voice, -70 dBm is the usual limit for data and anything below -80 dBm is unreliable.',
        code: '-30 dBm  excellent\n-50 dBm  very good\n-67 dBm  good for voice\n-70 dBm  limit for data\n-80 dBm  unreliable',
        chart: {
          kind: 'line',
          title: 'Signal strength against distance',
          caption: 'The reading is logarithmic, so a change of ten in the number is a change of ten times in the power. The usable range of a good access point is roughly −50 dBm to −70 dBm.',
          data: [
            { label: '1 m', value: -35, group: 'signal', color: '#65b2ff' },
            { label: '5 m', value: -48, group: 'signal', color: '#65b2ff' },
            { label: '10 m', value: -55, group: 'signal', color: '#65b2ff' },
            { label: '20 m', value: -62, group: 'signal', color: '#65b2ff' },
            { label: '50 m', value: -72, group: 'signal', color: '#65b2ff' },
            { label: 'usable', value: -70, group: 'threshold', color: '#f92672' },
            { label: 'unusable', value: -80, group: 'threshold', color: '#f92672' }
          ]
        }
      },
      {
        title: 'A site survey first',
        body: 'A survey walks the area and records the signal at each point, which tells you where the access points should go and how many you need. Survey in the places people actually are, not just where the cable runs.',
        code: 'Survey steps:\n  1. Walk the area with the access point.\n  2. Record signal at each point.\n  3. Fill the gaps, move the ones that overlap too much.'
      }
    ],
    exam: 'Name the channels that do not overlap, give the dBm reading for a good data signal, and list the steps of a site survey.',
    outcome: 'You can choose a channel and a band for a room and say why.'
  },

  'Networking · Troubleshooting': {
    goal: 'Find the fault methodically instead of guessing.',
    material: [
      {
        title: 'Work up the stack',
        body: 'Test from the bottom up. If the physical layer is broken, nothing above it can work and a test higher up tells you nothing. The first layer that fails is the one to work on.',
        code: 'Physical -> Data link -> Network -> Transport -> Application\nThe lowest broken layer is where the fault is.'
      },
      {
        title: 'Separate name from address',
        body: 'When a host cannot reach a server, test the address first. If the IP address works but the name does not, the resolver is at fault. If neither works, it is the network or the host.',
        code: 'ping 203.0.113.5   works, ping example.com fails  ->  DNS problem\nboth fail                              ->  network or host problem'
      },
      {
        title: 'Read the tools',
        body: 'Ping measures reachability and the round trip time. Traceroute finds the path by letting packets expire one hop at a time. Show interface tells you the state and the counters. Logging shows what happened and when.',
        code: 'ping       reachability and round trip time\ntraceroute  the path, hop by hop\nshow ip int brief   interface state and addresses\nshow log    what happened, and when'
      },
      {
        title: 'Down means two different things',
        body: 'An interface that is administratively down has been shut by an administrator. An interface that is only down has a physical or link fault. The word administratively is the whole difference.',
        code: 'Gi0/1 is down, line protocol is down   ->  physical fault\nGi0/1 is administratively down             ->  someone shut it'
      },
      {
        title: 'Compare with the baseline',
        body: 'A baseline records how the network behaves when it is healthy. When something changes, compare the current reading with the baseline and you have the size of the change, which is usually the clue.',
        code: 'Baseline:   12 ms average, 0% loss\nNow:        180 ms average, 4% loss\nThe link is congested, or the path changed.'
      }
    ],
    exam: 'Given a symptom, name the first thing to check and say which layer it belongs to. Explain the difference between administratively down and down.',
    outcome: 'You can find a fault by method rather than by trial and error.'
  },

  'Networking · Packet Tracer and Wireshark': {
    goal: 'Build the network in a simulator, then look at the real packets on the wire.',
    material: [
      {
        title: 'What Packet Tracer is for',
        body: 'Packet Tracer is a simulator, so it is where you practise the configuration part of the course. Nothing you do in it can break a real network, which is exactly why you should break it on purpose: shut a link, remove a route, misconfigure a trunk, then find the fault.',
        code: 'Things worth breaking on purpose:\n  no shutdown missing        the link stays down\n  wrong subnet mask          hosts cannot reach each other\n  access port on a trunk     the VLAN cannot leave the switch\n  missing default route      the subnet works, the internet does not'
      },
      {
        title: 'The first build',
        body: 'A PC, a switch and a router is enough to learn the interface. Place them, cable them with the lightning-bolt tool, and then configure the router. A link turns green when both ends are up and the addressing is right.',
        code: 'Router> enable\nRouter# conf t\nRouter(config)# hostname R1\nRouter(config)# interface g0/0\nRouter(config-if)# ip address 192.0.2.1 255.255.255.224\nRouter(config-if)# no shutdown\nRouter(config)# interface g0/1\nRouter(config-if)# ip address 198.51.100.1 255.255.255.252\nRouter(config-if)# no shutdown\nRouter(config)# ip route 0.0.0.0 0.0.0.0 198.51.100.2'
      },
      {
        title: 'When the interface is down',
        body: 'The most common reason a link is dead in Packet Tracer is that someone did not type no shutdown. An interface you have configured is still administratively down until you say otherwise, and the console says so in plain words.',
        code: 'Router# show ip interface brief\nGi0/0    192.0.2.1    YES manual  up    up\nGi0/1    unassigned   YES unset   down  down'
      },
      {
        title: 'What Wireshark is for',
        body: 'Wireshark records the traffic on an interface and decodes it. Packet Tracer shows you what you configured; Wireshark shows you what actually happened. Where the two disagree, the real network is the one that counts.',
        code: 'Capture filters narrow what is recorded:\n  host 192.0.2.10      traffic to or from one host\n  tcp                   TCP only\n  arp or icmp          address resolution or ping\n\nDisplay filters narrow what is shown afterwards:\n  ip.addr == 192.0.2.10\n  tcp.port == 443\n  dns'
      },
      {
        title: 'Read a packet in three panes',
        body: 'The top pane lists the packets. The middle pane shows the decoded fields for the one you selected. The bottom pane shows the actual bytes, and clicking a byte highlights the field it belongs to. Read from the top down: the frame, then the IP header, then the transport header, then the payload.',
        code: 'Frame 12  74 bytes on wire\nEthernet II  src 00:1a:2b:3c:4d:5e  dst 00:9f:8e:7d:6c:5b\nInternet Protocol Version 4  src 192.0.2.10  dst 203.0.113.5\nTransmission Control Protocol  src 51000  dst 443'
      },
      {
        title: 'Follow a conversation',
        body: 'A conversation is every packet between two addresses. Right-click a packet and choose Follow TCP Stream to see the conversation as plain text, which is how you read an HTTP request and its response without decoding fields by hand.',
        code: 'Follow TCP Stream on a web request gives:\n  GET /index.html HTTP/1.1\n  Host: 203.0.113.5\n  ...\n  HTTP/1.1 200 OK\n  Content-Type: text/html'
      },
      {
        title: 'Read a DNS lookup',
        body: 'A DNS query is a small packet asking for a name; the answer is a bigger packet giving an address. The transaction ID matches the two, so you can pair them. A NXDOMAIN answer means the name does not exist, which is a different fault from no answer at all.',
        code: 'Standard query A example.com\n  Transaction ID 0x4a2c\nStandard query response A example.com\n  Transaction ID 0x4a2c\n  Answer: 93.184.216.34'
      },
      {
        title: 'Capture a handshake',
        body: 'A TCP connection starts with SYN, answers SYN-ACK and finishes with ACK. Filter for the handshake and you can see a port already in use, a firewall dropping the request, or a path that does not return.',
        code: 'tcp.flags.syn == 1 && tcp.flags.ack == 0   the first packet\ntcp.flags.syn == 1 && tcp.flags.ack == 1   the answer\ntcp.flags.reset == 1                     the port is closed'
      },
      {
        title: 'Take the capture to the server',
        body: 'When the client says it works and the server says it does not, the capture has to come from the server side. Filter on the server address, look for the request arriving, and then see whether the reply leaves. That single step separates a network fault from an application fault.',
        code: 'On the server:  ip.addr == 203.0.113.5\n\nIf the request arrives and no reply leaves  ->  the server is at fault\nIf no request arrives at all                ->  the network is at fault'
      }
    ],
    exam: 'Name the two tools, say what each one shows that the other cannot, and describe how you would use a display filter to find every packet to one host.',
    outcome: 'You can build a network in Packet Tracer and read the packets it produces in Wireshark, and you know which one to trust when they disagree.'
  },

  'Networking · IPv6': {
    goal: 'Configure and route IPv6, and understand how it differs from IPv4 at every layer.',
    material: [
      {
        title: 'The address is longer and the prefix is longer',
        body: 'An IPv6 address is 128 bits, written as eight groups of four hexadecimal digits. It is usually shortened: leading zeros inside a group are dropped, and one run of zero groups can be replaced with a double colon, but only once in an address.',
        code: 'Full:      2001:0db8:0000:0000:0000:ff00:0042:8329\nShort:     2001:db8::ff00:42:8329\n\nNever write the :: twice:\n  2001:db8::1::2   is invalid',
        chart: {
          kind: 'meters',
          title: 'Address bits, IPv4 against IPv6',
          caption: 'An IPv6 address is written as eight groups of four hex digits, and the prefix is usually /64.',
          data: [
            { label: 'IPv4', value: 32, max: 128, color: '#65b2ff' },
            { label: 'IPv6', value: 128, max: 128, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'The prefix length works the same way',
        body: 'IPv6 uses a prefix length just as IPv4 does, and the interface shows both the address and the prefix. The difference is that a single /64 is the normal unit of subnetting, and it is far larger than any IPv4 subnet would be.',
        code: 'Router(config-if)# ipv6 address 2001:db8:1::1/64\nRouter# show ipv6 interface brief\nGi0/0    2001:db8:1::1/64   up   up'
      },
      {
        title: 'Subnetting is prefix-length arithmetic',
        body: 'With 16 bits of subnet identifier and 64 bits of interface identifier, a /64 leaves 64 bits for hosts, which is more addresses than the entire IPv4 internet has. That is why the subnet identifier is what you plan and the interface identifier is left to the host.',
        code: '/64   16 bits of subnet, 64 bits of interface\n/48   a site, handed out to many subnets\n/56   a larger site\n/127   a point-to-point link, treated like IPv4 /31'
      },
      {
        title: 'Types of IPv6 address',
        body: 'IPv6 has several kinds of address and each does a different job. Global unicast is a public address. Link-local is an address every interface makes for itself, used by routing protocols. Unique local is the private range, like RFC1918 in IPv4.',
        code: '2001:db8::/32     global unicast, routable on the internet\nfe80::/10        link-local, every interface, used by routing protocols\nfc00::/7         unique local, the private range\nff00::/8         multicast, including all-nodes ff02::1\n::1              the loopback address',
        chart: {
          kind: 'pie',
          title: 'The kinds of IPv6 address',
          caption: 'Global unicast is the one you route. The link-local and unique-local kinds exist so a network keeps working before it has been given a public address.',
          data: [
            { label: 'Global unicast', value: 1, color: '#95ffa4' },
            { label: 'Link-local', value: 1, color: '#ffb86c' },
            { label: 'Unique local', value: 1, color: '#65b2ff' },
            { label: 'Multicast', value: 1, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'The address is not the identity',
        body: 'An IPv6 interface normally holds several addresses at once: a global address for the internet, a link-local for the local segment, and a temporary address for privacy. This is why the interface identifier is normally left blank and the address is built automatically.',
        code: 'GigabitEthernet0/0 is up:\n  inet6 2001:db8:1::1/64\n  inet6 fe80::a00:27ff:fe4e:66a1/64\n  inet6 2001:db8:1::a00:27ff:fe4e:66a1/64  temporary'
      },
      {
        title: 'SLAAC and DHCPv6',
        body: 'A router can hand out IPv6 configuration itself. SLAAC uses router advertisements to tell a host the prefix and then lets the host build its own address. DHCPv6 does it the other way round, with a server that hands out the address. Either way the router must advertise the prefix.',
        code: 'Router(config)# ipv6 unicast-routing\nRouter(config)# interface g0/0\nRouter(config-if)# ipv6 nd prefix-advertisement\n\nLink-local always exists, whether or not a global address does.',
        chart: {
          kind: 'bar',
          title: 'How a host gets an IPv6 address',
          caption: 'SLAAC lets the host build its own address from the router advertisements, which is the default. DHCPv6 hands one out instead, in one of two forms.',
          data: [
            { label: 'SLAAC (default)', value: 90, color: '#95ffa4' },
            { label: 'DHCPv6 stateless', value: 40, color: '#65b2ff' },
            { label: 'DHCPv6 stateful', value: 20, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'Routing IPv6',
        body: 'A static route works the same way but with the address family switched on. OSPF for IPv6 is OSPFv3 and EIGRP for IPv6 is EIGRPv6; both are separate protocols from their IPv4 versions, though they carry the same kind of information.',
        code: 'Router(config)# ipv6 route 2001:db8:2::/64 2001:db8:1::2\nRouter(config)# router ospfv3 1\nRouter(config-router)# address-family ipv6 unicast\nRouter(config-router-af)# network 2001:db8:1::/64'
      },
      {
        title: 'ICMPv6 does more than ping',
        body: 'ICMPv6 carries the neighbour discovery messages that replace ARP, and the router advertisements that replace DHCP in SLAAC. It is not optional and cannot be filtered the way people filter other protocols. A machine with IPv6 but no router advertisement will still have a link-local address.',
        code: 'ICMPv6 message types:\n  133  router solicitation\n  134  router advertisement\n  135  neighbour solicitation   (replaces ARP request)\n  136  neighbour advertisement  (replaces ARP reply)\n  1    echo request (ping)',
        chart: {
          kind: 'bar',
          title: 'The ICMPv6 messages that matter',
          caption: 'Neighbor discovery is built on ICMPv6, which is why the protocol is required on every IPv6 link and cannot simply be filtered.',
          data: [
            { label: 'Echo request / reply', value: 1, color: '#65b2ff' },
            { label: 'Router solicitation', value: 1, color: '#95ffa4' },
            { label: 'Router advertisement', value: 1, color: '#95ffa4' },
            { label: 'Neighbor solicitation', value: 1, color: '#ffb86c' },
            { label: 'Neighbor advertisement', value: 1, color: '#ffb86c' },
            { label: 'Redirect', value: 1, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'Dual stack and transition',
        body: 'Most networks today run both. The old transition mechanisms were tunnels, and the modern ones are translation: NAT64 lets an IPv6-only host reach an IPv4-only server through a translator. DNS64 supplies the IPv4 address for a name that has no IPv6 record.',
        code: 'IPv4 host  ->  NAT64 translator  ->  IPv6 host\n                       translates the address\n\nDNS64 asks the resolver for an IPv4 address and embeds it in an IPv6 one.'
      },
      {
        title: 'The address is private or global',
        body: 'Unlike IPv4, there is no need for NAT to hide a private address on the internet. IPv6 hosts normally have a globally routable address. What does need addressing is the inbound path: a firewall has to be told what may reach a server, because the host is directly reachable.',
        code: 'IPv6 host address: 2001:db8:1::10\nThis address is reachable from anywhere on the internet.\n\nSo the control has to come from the firewall:\n  permit tcp any host 2001:db8:1::10 eq 443',
        chart: {
          kind: 'pie',
          title: 'The IPv6 address ranges you will meet',
          caption: 'Global unicast is routable on the internet. The other two are not, and a packet from them should never be routed.',
          data: [
            { label: 'Global unicast (2000::/3)', value: 1, color: '#95ffa4' },
            { label: 'Unique local (fc00::/7)', value: 1, color: '#65b2ff' },
            { label: 'Link-local (fe80::/10)', value: 1, color: '#ffb86c' }
          ]
        }
      },
    ],
    exam: 'Write a shortened IPv6 address, name the four kinds of address and what each is for, and explain what an ICMPv6 neighbour advertisement replaces.',
    outcome: 'You can configure an IPv6 interface, subnet it, route it and read the addresses on an interface without guessing.'
  },

  'Networking · Containerlab': {
    goal: 'Build a real network out of containers, from a file, and take it apart again.',
    material: [
      {
        title: 'A lab you can keep in git',
        body: 'Containerlab builds a network lab out of containers. You describe the lab in a YAML file: which devices exist, what image each one runs, and which interface is cabled to which. Because the lab is a file, you can commit it, share it, or launch it from a pipeline with one command. There is no GUI and no click-and-drag: the file is the lab.',
        code: 'name: ccna-lab\ntopology:\n  nodes:\n    r1:\n      kind: nokia_srlinux\n      image: ghcr.io/nokia/srlinux:24.10\n    r2:\n      kind: nokia_srlinux\n      image: ghcr.io/nokia/srlinux:24.10\n  links:\n    - endpoints: ["r1:e1-1", "r2:e1-1"]'
      },
      {
        title: 'The commands you actually need',
        body: 'The binary is `containerlab`, usually shortened to `clab`. Six commands cover almost everything: deploy brings the lab up, destroy takes it down, inspect shows what is running, graph draws it, exec runs a command inside a node, and validate checks the file before you commit to it. The `-t` flag names the topology file.',
        code: 'clab deploy -t lab.clab.yml      bring the lab up\nclab destroy -t lab.clab.yml    take it down\nclab inspect                   what is running now\nclab graph -t lab.clab.yml      draw it\nclab exec --cmd "show version"  run a command\nclab validate -t lab.clab.yml   check the file first'
      },
      {
        title: 'A kind says what a node pretends to be',
        body: 'The `kind` key decides how a node is started, how its interfaces are named and how you reach its CLI. `nokia_srlinux` is a router, `cisco_iol` is an IOL switch or router, `arista_ceos` is an Arista switch, `linux` is a plain Linux box, and `frr` is the open source routing suite. Some kinds are switches rather than devices, and some need a licence you have to buy.',
        code: 'kind: nokia_srlinux   a router, free image\nkind: cisco_iol        IOL, needs a Cisco download\nkind: arista_ceos      cEOS, needs a manual docker import\nkind: linux            a plain client or traffic source\nkind: frr               open source routing, free image\nkind: bridge           a Linux bridge acting as a switch'
      },
      {
        title: 'Pin the image tag',
        body: 'The `image` key names the container image and the tag. Leave the tag off and you get `latest`, which moves under you: the lab you wrote last month may not deploy the same way today. Pin a version and the lab is reproducible, which is the whole point of keeping it in git.',
        code: 'image: ghcr.io/nokia/srlinux:24.10     pinned, good\nimage: ghcr.io/nokia/srlinux             latest, will move\n\nThe freely pullable core of the course:\n  SR Linux, plain Linux, FRR'
      },
      {
        title: 'The same cable in two vocabularies',
        body: 'A link endpoint is written `node:interface`. The interface can be given in the Linux form you see inside the container, or in the vendor form you type into the device CLI, and containerlab translates between them. On SR Linux the first data port is `e1-1` inside the container and `ethernet-1/1` in the CLI. On cEOS it is `eth1` and `Ethernet1/1`. The aliases can be mixed freely in one file.',
        code: 'links:\n  - endpoints: ["r1:ethernet-1/1", "r2:e1-1"]   both forms work\n\nSR Linux   e1-1        <->  ethernet-1/1\ncEOS      eth1        <->  Ethernet1/1\ncRPD      eth1        <->  no alias\nJuniper   eth1        <->  ge-0/0/0'
      },
      {
        title: 'The management network is not the data plane',
        body: 'Every node gets an address on a management network so you can reach its CLI. It is separate from the cables in `links`, and traffic between nodes must never be sent over it. The default management network is `clab` on 172.20.20.0/24, with `eth0` inside every container reserved for it, so data interfaces start at `eth1`.',
        code: 'mgmt:\n  network: clab\n  ipv4-subnet: 172.20.20.0/24\n  ipv6-subnet: 3fff:172:20:20::/64\n\neth0  = management, always\neth1  = first data interface'
      },
      {
        title: 'Give a link its addresses',
        body: 'A link can carry addresses for both ends. The brief form takes two lists, and the addresses line up positionally with the endpoints. The extended form attaches each address to its endpoint by name, which is clearer once a link has more than one property on it.',
        code: 'links:\n  - endpoints: ["r1:e1-1", "r2:e1-1"]\n    ipv4: ["192.0.2.1/24", "192.0.2.2/24"]\n    ipv6: ["2001:db8::1/64", "2001:db8::2/64"]'
      },
      {
        title: 'Set a property once for everybody',
        body: 'Writing the same image on every node gets old. The `defaults`, `groups` and `kinds` blocks let you set it once. The precedence runs from most specific to least: a property on the node beats the group it belongs to, which beats the kind, which beats the defaults.',
        code: 'topology:\n  defaults:\n    kind: nokia_srlinux\n    image: ghcr.io/nokia/srlinux:24.10\n  groups:\n    clients:\n      kind: linux\n      image: alpine:latest\n\nprecedence:  node -> group -> kind -> defaults'
      },
      {
        title: 'Other kinds of link',
        body: 'Most links are a veth pair, which is the default when you leave `type` off. A `mgmt-net` link attaches an interface to the management bridge. A `host` link reaches an interface on the machine running containerlab. A `vxlan` link spans two sites over a tunnel, and `macvlan` gives a container its own address on the physical network.',
        code: 'type: veth        the default, a cable between two nodes\ntype: mgmt-net    attach to the management network\ntype: host        attach to a host interface\ntype: macvlan    give the container its own LAN address\ntype: vxlan      tunnel to a remote site'
      },
      {
        title: 'There is no topology kind',
        body: 'Containerlab has no list of named topologies. A point-to-point link, a ring, a mesh and a hub-and-spoke are all built the same way: with links. One link entry is a point-to-point cable, a ring is a set of links where the last closes the loop, and a mesh is one link per peer pair. The `generate` command builds a CLOS fabric from a node count.',
        code: 'point-to-point   1 link\nstar             N links, all to the hub\nring             N links, last one closes it\nfull mesh        N x (N-1) / 2 links\n\nclab generate --name clos --nodes 8,4,2'
      },
      {
        title: 'Look at the lab',
        body: 'Three commands tell you what is really there. `inspect` lists the labs and their nodes, `inspect interfaces` lists every interface with its alias, MAC, MTU and state, and `inspect -f json` gives the same thing to a script. The interface list is how you find out what the device actually calls its ports, rather than guessing.',
        code: 'clab inspect --all              every lab on the host\nclab inspect interfaces          every port of every node\nclab inspect -f json              the same, for a script\nclab capture --list               what can be captured'
      },
      {
        title: 'Reach inside a node',
        body: 'The nodes are containers, so you can get a shell on them. `exec` runs a command inside the nodes of a lab, and `--label` picks out which one. From there you configure the routers exactly as you would on real hardware, and the whole thing is scriptable.',
        code: 'clab exec --cmd "ip -4 a show"\nclab exec --label clab-node-name=r1 --cmd "show version"\n\nssh admin@clab-ccna-lab-r1'
      },
      {
        title: 'Record the traffic',
        body: 'Because the lab is real containers on real veth pairs, a packet capture is genuine. `capture` writes a pcap file from a named interface, and it can read both ends of the same wire, which is exactly what you need to see the source MAC change. Piping into tshark means you never touch the disk.',
        code: 'clab capture -t lab.clab.yml \\\n  --target r1:e1-1 --target r2:e1-1 \\\n  --duration 30s -w lab.pcapng\n\nclab capture --name ccna-lab --target r1:e1-1 -w - | tshark -r -'
      },
      {
        title: 'Make the wire worse on purpose',
        body: 'A perfect link teaches you little. The netem tool applies delay, jitter, loss, rate limits and corruption to an interface, so you can watch what a bad link does to a protocol. This is how you learn to tell a latency problem from a loss problem from a bandwidth problem.',
        code: 'clab tools netem set -n r1 -t lab.clab.yml \\\n  -i eth1 --delay 50ms --jitter 10ms --loss 5\n\nclab tools netem show',
        chart: {
          kind: 'meters',
          title: 'The impairments you can add to a link',
          caption: 'Containerlab can delay, drop and corrupt packets on a link so you can watch what the protocols do about it.',
          data: [
            { label: 'Delay', value: 100, max: 100, color: '#65b2ff' },
            { label: 'Loss', value: 60, max: 100, color: '#ffb86c' },
            { label: 'Corruption', value: 40, max: 100, color: '#f92672' },
            { label: 'Bandwidth', value: 80, max: 100, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'Tear it down cleanly',
        body: 'A lab left running holds containers, networks and addresses. `destroy` takes the nodes down, and `--cleanup` also removes the lab directory with its saved configurations. `stop` pauses the nodes but keeps the links, so you can start them again without rebuilding the lab.',
        code: 'clab destroy -t lab.clab.yml\nclab destroy -t lab.clab.yml --cleanup   also removes the directory\nclab stop -t lab.clab.yml --node r1     pause one node\nclab save --copy ./configs               keep the settings first'
      },
      {
        title: 'Keep the configuration',
        body: 'The commands you type at a node live only in that container. `save` writes the running configuration into the lab directory, and `--copy` puts it somewhere else as well. This is how you keep a working router setup alongside the file that built the lab.',
        code: 'clab save --name ccna-lab\nclab save -t lab.clab.yml --copy ./saved-configs'
      }
    ],
    exam: 'Write a topology file with two routers and a link, say which `kind` each node uses and how the interface names map between the container and the CLI, and describe the commands that validate, deploy, inspect and destroy a lab.',
    outcome: 'You can build a container network from a file, configure the nodes inside it, capture the traffic and take it all down again.'
  },

  'Networking · AWS VPC': {
    goal: 'Build the same network you would build on a router, but inside AWS, and keep the private half private.',
    noticeTitle: 'These labs are for learning, not a live AWS account',
    notice: 'There is no real AWS account behind this chapter. Nothing here creates a VPC, an EC2 instance or any billable resource, no credentials are used, and your answers are checked in the browser. The command lines are the real ones, so that you can run the same sequence yourself later in your own account. Treat this chapter as a rehearsal of the AWS console and the CLI, not as a sandbox you can break.',
    toolsTitle: 'The simulator and the local emulators',
    tools: [
      {
        name: 'The AWS VPC simulator',
        purpose: 'A VPC you can build in your browser. Make the subnets, the gateways, the route tables and the security groups, then send packets through the result and find out whether the traffic flows, and which rule stops it when it does not. It also writes the AWS CLI script for whatever you have built, so you can see the command behind every click.',
        download: 'aws-sim.html',
        linkText: 'Open the simulator',
        tutorial: [
          'Start with the button that says "Load the broken starter". It is the network most people build by accident: an internet gateway that was never attached, a private subnet pointing at the internet gateway, and a database open to the world.',
          'Send a packet from the web server to the database. The simulator walks the three gates in order and tells you which one stopped it.',
          'Fix it one thing at a time. Attach the internet gateway, point the private subnet at the NAT gateway, and give the database a group that only admits the application tier.',
          'Send the packet again. It should arrive, and the log will say which rule let it through.',
          'Load the three tier example and then the peering example, and break each of them on purpose. That is faster than reading about what goes wrong.'
        ],
        code: 'the three gates a packet passes\n\n  1. the outbound security group\n  2. the route table of the subnet\n  3. the inbound security group\n\nthe first one that fails is the one that dropped it'
      },
      {
        name: 'LocalStack',
        purpose: 'A free AWS emulator that runs on your own machine. It gives you a local AWS API with no account and no bill, so the real AWS CLI commands in this chapter actually run somewhere. The awslocal command is a wrapper that points the ordinary CLI at it.',
        download: 'https://github.com/localstack/localstack',
        linkText: 'LocalStack on GitHub',
        tutorial: [
          'Install Docker first, then install the CLI: brew install localstack/tap/localstack-cli.',
          'Start it with localstack start -d, then check what is running with localstack status services.',
          'Install the CLI wrapper: pip install awscli-local.',
          'Try a command that touches nothing: awslocal sqs create-queue --queue-name my-queue.',
          'LocalStack is strongest on the services applications call: S3, Lambda, DynamoDB, SQS, SNS, Kinesis, API Gateway and CloudFormation. Its VPC and EC2 coverage is thin, so it is a poor place to practise the routing in this chapter.'
        ],
        code: 'brew install localstack/tap/localstack-cli\nlocalstack start -d\nlocalstack status services\n\npip install awscli-local\nawslocal s3 mb s3://my-bucket'
      },
      {
        name: 'localemu',
        purpose: 'Another free AWS emulator, Apache 2.0 licensed and built around emulating the AWS APIs themselves rather than the console. It claims support for well over a hundred services, and it works with the AWS CLI, boto3, Terraform, CDK and Pulumi, so the same code that talks to AWS talks to localemu.',
        download: 'https://github.com/localemu/localemu',
        linkText: 'localemu on GitHub',
        tutorial: [
          'Install it with pip install localemu, then start it with localemu start.',
          'Open the dashboard at http://localhost:4566/_localemu/dashboard to see the services come up.',
          'Point the AWS CLI at it with the usual endpoint flag: aws --endpoint-url=http://localhost:4566 ec2 describe-vpcs.',
          'Because it emulates the API rather than the console, you can point a Terraform file at it and read the same plan you would read against a real account.'
        ],
        code: 'pip install localemu\nlocalemu start\n\naws --endpoint-url=http://localhost:4566 ec2 describe-vpcs\naws --endpoint-url=http://localhost:4566 s3 ls'
      }
    ],
    material: [
      {
        title: 'These labs are for learning, not a live AWS account',
        body: 'There is no real AWS account behind this chapter. Nothing here creates a VPC, an EC2 instance or a billable resource, and no credentials of any kind are involved. The exercises are written and checked entirely in your browser, and what they check is that you understand the shape of the commands, the order of the steps and the reasoning behind them. The command lines are the real ones, so that if you later open your own AWS account you can run the same sequence for real. Treat this chapter as a rehearsal of the console and the CLI, not as a sandbox you can break.',
        code: 'no account      no credentials      no cost\nwhat is real:   the command syntax, the order of the steps, the reasoning\nwhat is not:    any AWS resource that exists anywhere'
      },
      {
        title: 'A VPC is a private network with a range you choose',
        body: 'A Virtual Private Cloud is an isolated network inside AWS with a CIDR block that you pick. Everything you launch into it lives in that range, and nothing outside can reach it until you say so. The address plan inside the VPC is entirely yours, so the same rules apply as on a physical network: pick the aggregate, split it into subnets, and give each subnet a job.',
        code: 'aws ec2 create-vpc --cidr-block 10.0.0.0/16 --tag-specifications \\\n  "ResourceType=vpc,Tags=[{Key=Name,Value=my-vpc}]"'
      },
      {
        title: 'Subnets, and which half is which',
        body: 'A subnet is a slice of the VPC range, and it is placed in one availability zone. The public subnet is the one whose route table sends traffic to the Internet Gateway. The private subnet is the one whose route table does not, and its instances reach the internet through a NAT gateway instead, so replies can come back without the subnet being reachable from outside.',
        code: 'public   10.0.1.0/24   route 0.0.0.0/0 -> igw\nprivate  10.0.2.0/24   route 0.0.0.0/0 -> nat\n\nAuto-assign public IPv4 on launch: the public subnet only'
      },
      {
        title: 'The route table is where the decision is written down',
        body: 'A route table says which way traffic leaves the subnet, and it has to be associated with the subnet for the rule to apply. The public table has a default route to the Internet Gateway. The private table has a default route to the NAT gateway, and for on-premises connectivity it also has a route to the Transit Gateway. A subnet with no route out is a subnet whose instances cannot be reached and cannot reach anything.',
        code: 'aws ec2 create-route --route-table-id "$RT" \\\n  --destination-cidr-block 0.0.0.0/0 --gateway-id "$IGW"\n\naws ec2 create-route-table-association \\\n  --route-table-id "$RT" --subnet-id "$SUBNET"'
      },
      {
        title: 'The internet gateway is the door, and it is attached',
        body: 'An Internet Gateway is what makes a public subnet public, and it has to be attached to the VPC before it does anything. Creating one and forgetting to attach it is the most common reason an instance has a public address and still cannot reach the internet. The default route in the public route table then points at this gateway.',
        code: 'aws ec2 create-internet-gateway --tag-specifications \\\n  "ResourceType=internet-gateway,Tags=[{Key=Name,Value=igw]"\n\naws ec2 attach-internet-gateway --vpc-id "$VPC" \\\n  --internet-gateway-id "$IGW"'
      },
      {
        title: 'The NAT gateway is how the private side gets out',
        body: 'A private subnet needs to reach package mirrors and the database in another tier, but it must not be reachable. A NAT gateway sits in the public subnet, rewrites the source address of the traffic leaving the private subnet, and forwards the replies back through itself. The private subnet points its default route at the NAT gateway and never at the internet gateway.',
        code: 'aws ec2 create-nat-gateway --subnet-id "$PUBLIC_SUBNET" \\\n  --allocation-id "$EIP_ID" --connectivity-type public\n\nprivate route: 0.0.0.0/0 -> $NAT_GATEWAY_ID'
      },
      {
        title: 'The bastion host is the one door in',
        body: 'A bastion host is the only machine the outside world is allowed to reach. You SSH to it from your laptop, and from it you SSH to the private instances. The private instance security group admits the bastion security group rather than an address range, so the rule follows the bastion even if the bastion is replaced. The private instance never needs a public address at all.',
        code: 'bastion security group:   tcp 22 from 0.0.0.0/0\nprivate security group:   tcp 22 from sg-bastion\n\nssh -i key.pem ubuntu@<bastion-public-ip>\nssh -i key.pem ubuntu@<private-private-ip>'
      },
      {
        title: 'Security groups are the stateful firewall',
        body: 'A security group is attached to an instance and holds allow rules only. There is no deny rule, because a packet that matches no rule is dropped. The group remembers what it saw going out and lets the reply come back, which is why an outbound rule to the world needs no matching inbound rule for the response.',
        code: 'aws ec2 authorize-security-group-ingress --group-id "$SG" \\\n  --protocol tcp --port 22 --cidr 0.0.0.0/0\n\naws ec2 authorize-security-group-ingress --group-id "$PRIVATE_SG" \\\n  --protocol tcp --port 22 --source-group "$BASTION_SG"'
      },
      {
        title: 'Three tiers, three sets of rules',
        body: 'The three tier shape puts a load balancer in the public tier, the application in the middle tier and the database in the back tier. Each tier gets its own route table and its own security group, and the rules between them are one direction only: the public tier may call the application, the application may call the database, and the database may call nothing.',
        code: 'public    load balancer   0.0.0.0/0 -> app\napp       3000 from lb   -> db\ndb        5432 from app   -> nothing'
      },
      {
        title: 'Peering joins two VPCs, if both sides agree',
        body: 'A peering connection joins two VPCs so that instances can address each other across their private addresses. The connection has to be accepted on the other side, and then both route tables need the matching route. Half of the configuration is the classic mistake: the peering is up, the routes are missing, and traffic still does not flow.',
        code: 'aws ec2 create-vpc-peering-connection --vpc-id "$A" --peer-vpc-id "$B"\naws ec2 accept-vpc-peering-connection --vpc-peering-connection-id "$PCID"\n\naws ec2 create-route --route-table-id "$RT_A" \\\n  --destination-cidr-block 10.0.2.0/24 --vpc-peering-connection-id "$PCID"'
      },
      {
        title: 'Let a service run itself',
        body: 'The database and the web server in these labs are systemd services, and a unit file is the description of one. The unit says what to run, as which user, from which directory, and what has to happen first. `enable` asks the machine to start it at boot, and `status` tells you whether it is actually running rather than whether it was running when you last looked.',
        code: '[Unit]\nDescription=MySQL\nAfter=network.target\n\n[Service]\nExecStart=/usr/sbin/mysqld\nUser=mysql\n\n[Install]\nWantedBy=multi-user.target\n\nsystemctl enable mysql\nsystemctl status mysql'
      },
      {
        title: 'The same network, written as code',
        body: 'Every resource in this chapter can be built from the CLI, but a CLI build cannot be reviewed and cannot be repeated. Terraform and Pulumi write the same VPC, subnet, gateway and security group as a file, so the network is versioned, the change is a diff, and a second stack can be built from the same description.',
        code: 'const vpc = new aws.ec2.Vpc("my-vpc", { cidrBlock: "10.0.0.0/16" });\nconst subnet = new aws.ec2.Subnet("public-subnet", {\n  vpcId: vpc.id, cidrBlock: "10.0.1.0/24",\n  availabilityZone: "ap-southeast-1a", mapPublicIpOnLaunch: true\n});'
      }
    ],
    exam: 'Draw a VPC with a public and a private subnet, say which route table each one uses and what its default route points at, explain what the bastion host is for, and write the security group rules that let the bastion reach the private instance and nobody else.',
    outcome: 'You can build a VPC on AWS with public and private subnets, route them correctly, and reach the private half only through a bastion.'
  },

  'Networking · The February 2027 blueprint': {
    goal: 'Know exactly what changes on February 3, 2027, and what does not.',
    material: [
      {
        title: 'Two blueprints, one exam number',
        body: 'Cisco publishes two live blueprints for the 200-301 at the same time. The v1.1 blueprint has six domains and is the one you can sit until the second of February 2027. The v2.0 blueprint has five domains and can be sat from the third of February 2027. It is the same exam number, so a booking made now sits against whichever blueprint is live on the day.',
        code: 'v1.1   six domains   last exam: February 2, 2027\nv2.0   five domains  first exam: February 3, 2027',
        chart: {
          kind: 'bar',
          title: 'How the weight moves between the two blueprints',
          caption: 'The v2.0 blueprint is less about theory and more about how networks are built, operated and secured.',
          data: [
            { label: 'Foundations → Infrastructure', value: 20, color: '#65b2ff' },
            { label: 'Access → Switching', value: 20, color: '#63f2f1' },
            { label: 'Connectivity → Routing', value: 25, color: '#95ffa4' },
            { label: 'Services + Security', value: 10, color: '#ffb86c' },
            { label: 'Automation → AI and Ops', value: 10, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'What v2.0 adds',
        body: 'These are the objectives that do not exist in v1.1. Nothing in them is optional after February 3, 2027, so they are worth learning now while the rest of the course is fresh.',
        code: BLUEPRINT_DELTA.added
          .map((item) => item.v20.padEnd(5) + '  ' + item.what)
          .join('\n'),
        chart: {
          kind: 'meters',
          title: 'The weight of the new v2.0 material',
          caption: 'Most of what v2.0 adds sits in two domains: the network infrastructure domain and the network services and security domain.',
          data: [
            { label: 'AI and network operations', value: 10, max: 100, color: '#f92672' },
            { label: 'Infrastructure and virtualisation', value: 25, max: 100, color: '#65b2ff' },
            { label: 'Services and security', value: 20, max: 100, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'What v2.0 drops',
        body: 'These are the objectives v1.1 has and v2.0 does not. You can stop revising them on the day the new blueprint opens, but nothing you have already learnt is wasted: most of the dropped theory still shows up as part of a working objective elsewhere.',
        code: BLUEPRINT_DELTA.dropped
          .map((item) => item.v11.padEnd(5) + '  ' + item.what)
          .join('\n')
      },
      {
        title: 'How the same material moves',
        body: 'Most chapters do not change what they teach. They change which objective number the material sits under. The table below is the whole map, read straight from the blueprint file, so it cannot drift away from the objectives printed beside each lesson.',
        code: Object.entries(CHAPTER_BLUEPRINT)
          .map(([chapter, line]) => {
            const label = chapter.replace('Networking · ', '');
            return label.padEnd(30) + line.v11.padEnd(14) + line.v20;
          })
          .join('\n')
      },
      {
        title: 'What to do about it',
        body: 'If you are sitting the exam before February 3, 2027, study v1.1. The objective number beside every lesson in this course is the v1.1 number first and the v2.0 number second, so you can read either. If you are sitting it after, study v2.0, and treat the v1.1 number as a pointer to where in the course the material lives.',
        code: 'Before February 3, 2027   read the v1.1 objective\nAfter February 3, 2027    read the v2.0 objective\nBoth                      the lessons are the same'
      }
    ],
    exam: 'Name the six v1.1 domains and the five v2.0 domains, say which objectives v2.0 adds and which it drops, and say where the wireless, IPv6 and container material ends up under the new blueprint.',
    outcome: 'You can sit the 200-301 against either blueprint and still know where every objective lives.'
  }
};
