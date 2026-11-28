/**
 * The charts for the course material.
 *
 * Each entry is keyed by the title of the material block it belongs to,
 * and the key is the name of the chapter module it goes in. The chart
 * renderer draws the numbers, so a lesson that talks about a ratio, a
 * budget or a distribution can show it as well as describe it.
 *
 * The charts are drawn from facts the course already states, so they
 * never contradict the text beside them.
 */

/**
 * The charts of one track.
 *
 * The outer key is the chapter module file, the inner key is the title
 * of the material block, and the value is the chart.
 */
export const COURSE_CHARTS = {
  // The Linux bench ---------------------------------------------------
  'linux-chapters.js': {
    'What the open source model actually means': {
      kind: 'bar',
      title: 'The licences you will meet',
      caption: 'The permissive licences put no condition on the code you write; the copyleft ones require you to publish the source of anything derived from them.',
      data: [
        { label: 'MIT', value: 4, color: '#95ffa4' },
        { label: 'Apache 2.0', value: 3, color: '#95ffa4' },
        { label: 'BSD', value: 2, color: '#95ffa4' },
        { label: 'LGPL', value: 1, color: '#ffb86c' },
        { label: 'GPL', value: 1, color: '#f92672' }
      ]
    },
    'What Ubuntu adds': {
      kind: 'bar',
      title: 'How long each Ubuntu release is supported',
      caption: 'Even-year releases are the long term support ones. Odd-year releases get nine months, which is enough to try something and not enough to run a server on.',
      data: [
        { label: '24.04 LTS', value: 60, color: '#65b2ff' },
        { label: '22.04 LTS', value: 60, color: '#65b2ff' },
        { label: '20.04 LTS', value: 60, color: '#65b2ff' },
        { label: '26.04 LTS', value: 60, color: '#a7ff80' },
        { label: '25.10', value: 9, color: '#ffb86c' }
      ]
    },
    'The three ways you will meet a Linux machine': {
      kind: 'meters',
      title: 'How heavy each form is',
      caption: 'A container is the lightest because it shares the kernel. A virtual machine carries its own, which is why it can boot a different operating system.',
      data: [
        { label: 'Container', value: 100, max: 400, color: '#95ffa4' },
        { label: 'Virtual machine', value: 400, max: 400, color: '#ffb86c' },
        { label: 'Physical server', value: 400, max: 400, color: '#65b2ff' }
      ]
    },
    'Find out what you are running on': {
      kind: 'bar',
      title: 'What each command tells you',
      caption: 'Four commands cover the questions you ask about a machine you have just been given.',
      data: [
        { label: 'uname -a', value: 1, color: '#65b2ff' },
        { label: 'cat /etc/os-release', value: 1, color: '#65b2ff' },
        { label: 'whoami', value: 1, color: '#95ffa4' },
        { label: 'id', value: 1, color: '#95ffa4' }
      ]
    },
    'Paths are absolute or relative': {
      kind: 'bar',
      title: 'Where each path starts',
      caption: 'An absolute path is written from the root and works from anywhere. A relative path depends on where you are, which is why it fails in a script.',
      data: [
        { label: 'Absolute path', value: 1, color: '#95ffa4' },
        { label: 'Relative path', value: 0, color: '#f92672' }
      ]
    },
    'Setting the permissions': {
      kind: 'bar',
      title: 'The numeric permissions, digit by digit',
      caption: 'Each digit is the sum of read (4), write (2) and execute (1), for the owner, the group and everyone else in that order.',
      data: [
        { label: '4 — read', value: 4, color: '#65b2ff' },
        { label: '2 — write', value: 2, color: '#ffb86c' },
        { label: '1 — execute', value: 1, color: '#95ffa4' }
      ]
    },
    'The directory permissions that catch people out': {
      kind: 'pie',
      title: 'What a 700 directory allows',
      caption: 'A mode of 700 is private to the owner, which is why ~/.ssh is set that way: the key inside is protected even when the key file itself is readable.',
      data: [
        { label: 'The owner', value: 100, color: '#95ffa4' },
        { label: 'The group', value: 0, color: '#2a3049' },
        { label: 'Everyone else', value: 0, color: '#2a3049' }
      ]
    },
    'Where a package comes from': {
      kind: 'bar',
      title: 'Where a package can come from',
      caption: 'The repository is the normal answer. The others are for the software that is not in it, and each one needs a different level of trust.',
      data: [
        { label: 'Ubuntu repository', value: 90, color: '#95ffa4' },
        { label: 'PPA', value: 60, color: '#65b2ff' },
        { label: 'Snap store', value: 50, color: '#ffb86c' },
        { label: 'Flatpak remote', value: 50, color: '#b9a6ff' },
        { label: 'Built from source', value: 20, color: '#f92672' }
      ]
    },
    'Snap, flatpak and the difference': {
      kind: 'meters',
      title: 'How each format carries the dependencies',
      caption: 'A Debian package lists what it needs. A snap and a flatpak carry everything with them, which is why they are bigger and why they behave the same on another machine.',
      data: [
        { label: 'apt package', value: 1, max: 3, color: '#ffb86c' },
        { label: 'snap', value: 3, max: 3, color: '#95ffa4' },
        { label: 'flatpak', value: 3, max: 3, color: '#65b2ff' }
      ]
    },
    'Signals are how you ask a process to stop': {
      kind: 'bar',
      title: 'The signals you will send',
      caption: 'SIGTERM asks politely and can be caught. SIGKILL cannot be caught or ignored, which is why it is the last resort and not the first.',
      data: [
        { label: 'SIGTERM (15)', value: 15, color: '#95ffa4' },
        { label: 'SIGINT (2)', value: 2, color: '#65b2ff' },
        { label: 'SIGHUP (1)', value: 1, color: '#ffb86c' },
        { label: 'SIGKILL (9)', value: 9, color: '#f92672' }
      ]
    },
    'systemd runs the services': {
      kind: 'bar',
      title: 'The commands that run a service',
      caption: 'The same four verbs apply to every unit: start it, stop it, ask it to reload, and see what it is doing.',
      data: [
        { label: 'status', value: 1, color: '#65b2ff' },
        { label: 'start', value: 1, color: '#95ffa4' },
        { label: 'stop', value: 1, color: '#ffb86c' },
        { label: 'restart', value: 1, color: '#b9a6ff' },
        { label: 'enable', value: 1, color: '#63f2f1' }
      ]
    },
    'Reading the routes': {
      kind: 'bar',
      title: 'What each route field tells you',
      caption: 'The destination and the mask say which addresses the route covers; the gateway says where the traffic goes; the metric breaks a tie between two routes to the same place.',
      data: [
        { label: 'Destination', value: 1, color: '#65b2ff' },
        { label: 'Gateway', value: 1, color: '#95ffa4' },
        { label: 'Flags', value: 1, color: '#ffb86c' },
        { label: 'Metric', value: 1, color: '#b9a6ff' }
      ]
    },
    'The space has gone somewhere': {
      kind: 'pie',
      title: 'Where the space on a full disk usually is',
      caption: 'Logs, caches and old images are the three that fill a disk without anybody noticing, and all three are safe to clear.',
      data: [
        { label: 'Logs', value: 40, color: '#f92672' },
        { label: 'Caches', value: 30, color: '#ffb86c' },
        { label: 'Old images', value: 20, color: '#65b2ff' },
        { label: 'Real data', value: 10, color: '#95ffa4' }
      ]
    },
    'Pipes are the point': {
      kind: 'line',
      title: 'What a pipeline does to a stream',
      caption: 'Each stage reads the previous stage’s output and writes its own. The exit status of the whole pipeline is the one of the last stage, unless pipefail is set.',
      data: [
        { label: 'read', group: 'bytes', value: 1000 },
        { label: 'grep', group: 'bytes', value: 120 },
        { label: 'sort', group: 'bytes', value: 120 },
        { label: 'head', group: 'bytes', value: 10 },
        { label: 'read', group: 'lines', value: 100 },
        { label: 'grep', group: 'lines', value: 12 },
        { label: 'sort', group: 'lines', value: 12 },
        { label: 'head', group: 'lines', value: 1 }
      ]
    },
    'The updates and the unattended ones': {
      kind: 'bar',
      title: 'How long the security update takes to arrive',
      caption: 'The delay is the time between the fix being published upstream and it reaching your machine, which is what the unattended upgrades are there to shorten.',
      data: [
        { label: 'Upstream publishes', value: 0, color: '#65b2ff' },
        { label: 'Ubuntu builds it', value: 2, color: '#ffb86c' },
        { label: 'Your machine installs it', value: 3, color: '#95ffa4' }
      ]
    },
    'Least privilege, in practice': {
      kind: 'bar',
      title: 'The three checks before an account is made',
      caption: 'The habit is to ask whether the account is needed, what it is allowed to reach, and when it stops being needed.',
      data: [
        { label: 'Is it needed?', value: 1, color: '#95ffa4' },
        { label: 'What can it reach?', value: 1, color: '#65b2ff' },
        { label: 'When does it end?', value: 1, color: '#ffb86c' }
      ]
    }
  },

  // The networking bench ----------------------------------------------
  'networking-chapters.js': {
    'Seven layers, three jobs': {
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
    },
    'The TCP/IP model you actually configure': {
      kind: 'pie',
      title: 'The TCP/IP model, four layers',
      caption: 'The TCP/IP model is what a device is configured in. It maps onto the seven-layer model, but it is the four-layer version you meet on an interface, a route and a DNS query.',
      data: [
        { label: 'Application', value: 1, color: '#65b2ff' },
        { label: 'Transport', value: 1, color: '#a7ff80' },
        { label: 'Internet', value: 1, color: '#ffb86c' },
        { label: 'Network access', value: 1, color: '#b9a6ff' }
      ]
    },
    'Network, broadcast and hosts': {
      kind: 'bar',
      title: 'How a /24 splits',
      caption: '256 addresses: one is the network, one is the broadcast, and the other 254 are usable hosts.',
      data: [
        { label: 'Network address', value: 1, color: '#65b2ff' },
        { label: 'Usable hosts', value: 254, color: '#95ffa4' },
        { label: 'Broadcast address', value: 1, color: '#f92672' }
      ]
    },
    'Splitting a network': {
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
    },
    'IPv6 is a different length': {
      kind: 'meters',
      title: 'Address bits, IPv4 against IPv6',
      caption: 'IPv6 is four times longer in bits. That is why the prefix length, not the number of hosts, is what you do arithmetic on.',
      data: [
        { label: 'IPv4', value: 32, max: 128, color: '#65b2ff' },
        { label: 'IPv6', value: 128, max: 128, color: '#95ffa4' }
      ]
    },
    'The longest prefix wins': {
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
    },
    'Static routes and administrative distance': {
      kind: 'bar',
      title: 'Administrative distance of the common sources',
      caption: 'When two routes cover the same address, the lower distance wins. A directly connected route is always the shortest distance of all.',
      data: [
        { label: 'Connected', value: 0, color: '#95ffa4' },
        { label: 'Static', value: 1, color: '#65b2ff' },
        { label: 'OSPF', value: 110, color: '#ffb86c' },
        { label: 'BGP', value: 20, color: '#b9a6ff' }
      ]
    },
    'VLANs split one switch into several': {
      kind: 'bar',
      title: 'How many VLANs a switch carries',
      caption: 'The number of VLANs is limited by the number of ports on the switch, because one port can only be in one VLAN at a time.',
      data: [
        { label: 'Usable VLAN IDs (1–4094)', value: 4094, color: '#65b2ff' },
        { label: 'Ports on a 48-port switch', value: 48, color: '#ffb86c' }
      ]
    },
    'Spanning tree stops the loops': {
      kind: 'pie',
      title: 'What happens when a loop appears',
      caption: 'A broadcast frame circulates for ever and the storm takes the switch down. Spanning tree puts one port in each loop into blocking state so it cannot happen.',
      data: [
        { label: 'Blocked ports', value: 1, color: '#95ffa4' },
        { label: 'Forwarding ports', value: 3, color: '#65b2ff' }
      ]
    },
    'DHCP hands out the settings': {
      kind: 'bar',
      title: 'The four steps of a DHCP lease',
      caption: 'DISCOVER, OFFER, REQUEST, ACK. The client broadcasts to find a server, and the server broadcasts the answer.',
      data: [
        { label: 'DISCOVER', value: 1, color: '#65b2ff' },
        { label: 'OFFER', value: 1, color: '#ffb86c' },
        { label: 'REQUEST', value: 1, color: '#b9a6ff' },
        { label: 'ACK', value: 1, color: '#95ffa4' }
      ]
    },
    'DNS turns names into addresses': {
      kind: 'line',
      title: 'The records a name can point to',
      caption: 'The type of record decides the answer. The number of seconds beside it is the time to live, which is how long the answer may be cached.',
      data: [
        { label: 'A', group: 'address', value: 1 },
        { label: 'AAAA', group: 'address', value: 2 },
        { label: 'CNAME', group: 'alias', value: 3 },
        { label: 'MX', group: 'mail', value: 4 },
        { label: 'TXT', group: 'other', value: 5 }
      ]
    },
    'NAT lets many hosts share one address': {
      kind: 'meters',
      title: 'Addresses before and after NAT',
      caption: 'The inside hosts each need their own address. The outside sees one public address, which is why the port is part of the translation.',
      data: [
        { label: 'Public addresses before', value: 1, max: 1, color: '#f92672' },
        { label: 'Public addresses after', value: 1, max: 1, color: '#95ffa4' },
        { label: 'Private hosts behind', value: 50, max: 50, color: '#65b2ff' }
      ]
    },
    'Signal is measured in dBm': {
      kind: 'line',
      title: 'Signal strength against distance',
      caption: 'The reading is logarithmic, so a change of ten in the number is a change of ten times in the power. The usable range of a good access point is roughly −50 dBm to −70 dBm.',
      data: [
        { label: '1 m', value: -35, group: 'signal' },
        { label: '5 m', value: -48, group: 'signal' },
        { label: '10 m', value: -55, group: 'signal' },
        { label: '20 m', value: -62, group: 'signal' },
        { label: '50 m', value: -72, group: 'signal' },
        { label: 'usable', value: -70, group: 'threshold', color: '#f92672' },
        { label: 'unusable', value: -80, group: 'threshold', color: '#f92672' }
      ]
    },
    'Two bands, two jobs': {
      kind: 'meters',
      title: 'The 2.4 GHz and 5 GHz bands',
      caption: 'The lower band reaches further and goes through walls; the higher band carries more and is crowded less, but it does not travel as well.',
      data: [
        { label: '2.4 GHz — range', value: 100, max: 100, color: '#ffb86c' },
        { label: '2.4 GHz — throughput', value: 40, max: 100, color: '#ffb86c' },
        { label: '5 GHz — range', value: 55, max: 100, color: '#65b2ff' },
        { label: '5 GHz — throughput', value: 100, max: 100, color: '#65b2ff' }
      ]
    },
    'The address is longer and the prefix is longer': {
      kind: 'meters',
      title: 'Address bits, IPv4 against IPv6',
      caption: 'An IPv6 address is written as eight groups of four hex digits, and the prefix is usually /64.',
      data: [
        { label: 'IPv4', value: 32, max: 128, color: '#65b2ff' },
        { label: 'IPv6', value: 128, max: 128, color: '#95ffa4' }
      ]
    },
    'Types of IPv6 address': {
      kind: 'pie',
      title: 'The kinds of IPv6 address',
      caption: 'Global unicast is the one you route. The link-local and unique-local kinds exist so a network keeps working before it has been given a public address.',
      data: [
        { label: 'Global unicast', value: 1, color: '#95ffa4' },
        { label: 'Link-local', value: 1, color: '#ffb86c' },
        { label: 'Unique local', value: 1, color: '#65b2ff' },
        { label: 'Multicast', value: 1, color: '#b9a6ff' }
      ]
    },
    'SLAAC and DHCPv6': {
      kind: 'bar',
      title: 'How a host gets an IPv6 address',
      caption: 'SLAAC lets the host build its own address from the router advertisements, which is the default. DHCPv6 hands one out instead, in one of two forms.',
      data: [
        { label: 'SLAAC (default)', value: 90, color: '#95ffa4' },
        { label: 'DHCPv6 stateless', value: 40, color: '#65b2ff' },
        { label: 'DHCPv6 stateful', value: 20, color: '#ffb86c' }
      ]
    },
    'ICMPv6 does more than ping': {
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
    },
    'The address is private or global': {
      kind: 'pie',
      title: 'The IPv6 address ranges you will meet',
      caption: 'Global unicast is routable on the internet. The other two are not, and a packet from them should never be routed.',
      data: [
        { label: 'Global unicast (2000::/3)', value: 1, color: '#95ffa4' },
        { label: 'Unique local (fc00::/7)', value: 1, color: '#65b2ff' },
        { label: 'Link-local (fe80::/10)', value: 1, color: '#ffb86c' }
      ]
    },
    'Make the wire worse on purpose': {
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

  // The circuits bench -------------------------------------------------
  'circuits-chapters.js': {
    'Ohm’s law': {
      kind: 'line',
      title: 'Current against voltage for three resistors',
      caption: 'The straight line through the origin is the whole law. The steeper the line, the smaller the resistance.',
      data: [
        { label: '0 V', group: '10 Ω', value: 0 },
        { label: '1 V', group: '10 Ω', value: 0.1 },
        { label: '2 V', group: '10 Ω', value: 0.2 },
        { label: '3 V', group: '10 Ω', value: 0.3 },
        { label: '0 V', group: '47 Ω', value: 0 },
        { label: '1 V', group: '47 Ω', value: 0.021 },
        { label: '2 V', group: '47 Ω', value: 0.043 },
        { label: '3 V', group: '47 Ω', value: 0.064 },
        { label: '0 V', group: '100 Ω', value: 0 },
        { label: '1 V', group: '100 Ω', value: 0.01 },
        { label: '2 V', group: '100 Ω', value: 0.02 },
        { label: '3 V', group: '100 Ω', value: 0.03 }
      ]
    },
    'Why a resistor needs a rating': {
      kind: 'bar',
      title: 'Power dissipated at 5 V',
      caption: 'A quarter-watt resistor is fine up to about 14 V. Past that it gets hot enough to change its value or fail.',
      data: [
        { label: '100 Ω', value: 0.25, color: '#95ffa4' },
        { label: '220 Ω', value: 0.114, color: '#95ffa4' },
        { label: '470 Ω', value: 0.053, color: '#65b2ff' },
        { label: '1 kΩ', value: 0.025, color: '#65b2ff' },
        { label: '10 kΩ', value: 0.0025, color: '#ffb86c' }
      ]
    },
    'Choosing a resistor to limit current': {
      kind: 'line',
      title: 'The current that a series resistor allows',
      caption: 'The smaller the series resistor, the larger the current. Pick the value so the current sits at the rating of the part you are protecting.',
      data: [
        { label: '100 Ω', value: 45, group: 'mA at 5 V' },
        { label: '220 Ω', value: 20, group: 'mA at 5 V' },
        { label: '470 Ω', value: 9.4, group: 'mA at 5 V' },
        { label: '1 kΩ', value: 4.5, group: 'mA at 5 V' },
        { label: '4.7 kΩ', value: 1, group: 'mA at 5 V' },
        { label: '100 Ω', value: 180, group: 'mA at 18 V' },
        { label: '220 Ω', value: 80, group: 'mA at 18 V' },
        { label: '470 Ω', value: 37, group: 'mA at 18 V' },
        { label: '1 kΩ', value: 17, group: 'mA at 18 V' },
        { label: '4.7 kΩ', value: 3.7, group: 'mA at 18 V' }
      ]
    },
    'Series and parallel': {
      kind: 'bar',
      title: 'Two 1 kΩ resistors, four ways',
      caption: 'In series the values add. In parallel the smaller of two equal resistors is half of one, so four in parallel is a quarter.',
      data: [
        { label: 'One', value: 1000, color: '#65b2ff' },
        { label: 'Two in series', value: 2000, color: '#95ffa4' },
        { label: 'Two in parallel', value: 500, color: '#ffb86c' },
        { label: 'Four in parallel', value: 250, color: '#b9a6ff' }
      ]
    },
    'The formula': {
      kind: 'line',
      title: 'The output of a voltage divider',
      caption: 'As the lower resistor gets smaller the output falls. With equal resistors the output is half the input.',
      data: [
        { label: '1 kΩ', value: 5, group: 'V out with 10 kΩ above' },
        { label: '2.2 kΩ', value: 3.44, group: 'V out with 10 kΩ above' },
        { label: '4.7 kΩ', value: 2.04, group: 'V out with 10 kΩ above' },
        { label: '10 kΩ', value: 1.25, group: 'V out with 10 kΩ above' },
        { label: '1 kΩ', value: 5, group: 'V out with 1 kΩ above' },
        { label: '2.2 kΩ', value: 1.39, group: 'V out with 1 kΩ above' },
        { label: '4.7 kΩ', value: 0.6, group: 'V out with 1 kΩ above' },
        { label: '10 kΩ', value: 0.25, group: 'V out with 1 kΩ above' }
      ]
    },
    'The time constant': {
      kind: 'line',
      title: 'The charge of a capacitor over time',
      caption: 'After one time constant the capacitor has reached about 63 per cent of the supply; after five it is within one per cent.',
      data: [
        { label: '0 τ', value: 0, group: 'RC' },
        { label: '1 τ', value: 63, group: 'RC' },
        { label: '2 τ', value: 86, group: 'RC' },
        { label: '3 τ', value: 95, group: 'RC' },
        { label: '4 τ', value: 98, group: 'RC' },
        { label: '5 τ', value: 99, group: 'RC' }
      ]
    },
    'Choosing a time constant': {
      kind: 'bar',
      title: 'Common RC time constants',
      caption: 'The product of the resistance and the capacitance is the time constant, and it decides how fast the circuit responds.',
      data: [
        { label: '1 kΩ × 1 µF', value: 1, color: '#65b2ff' },
        { label: '10 kΩ × 1 µF', value: 10, color: '#95ffa4' },
        { label: '1 kΩ × 10 µF', value: 10, color: '#95ffa4' },
        { label: '10 kΩ × 10 µF', value: 100, color: '#ffb86c' }
      ]
    },
    'Resonance': {
      kind: 'line',
      title: 'The response of an RLC circuit at resonance',
      caption: 'The peak sits at the resonant frequency, and its height is the Q of the circuit. A higher Q means a narrower and taller peak.',
      data: [
        { label: '100 Hz', value: 10, group: 'Q = 5' },
        { label: '500 Hz', value: 45, group: 'Q = 5' },
        { label: '1000 Hz', value: 100, group: 'Q = 5' },
        { label: '1500 Hz', value: 45, group: 'Q = 5' },
        { label: '2000 Hz', value: 10, group: 'Q = 5' },
        { label: '100 Hz', value: 4, group: 'Q = 20' },
        { label: '500 Hz', value: 18, group: 'Q = 20' },
        { label: '1000 Hz', value: 20, group: 'Q = 20' },
        { label: '1500 Hz', value: 18, group: 'Q = 20' },
        { label: '2000 Hz', value: 4, group: 'Q = 20' }
      ]
    },
    'Damping and Q': {
      kind: 'meters',
      title: 'How damping changes the response',
      caption: 'More resistance means more damping: the peak is lower and wider, and in the limit the circuit stops ringing altogether.',
      data: [
        { label: 'Q = 0.5 (overdamped)', value: 0.5, max: 20, color: '#95ffa4' },
        { label: 'Q = 5', value: 5, max: 20, color: '#65b2ff' },
        { label: 'Q = 20 (ringing)', value: 20, max: 20, color: '#f92672' }
      ]
    }
  },

  // The device support bench -------------------------------------------
  'support-chapters.js': {
    'The rails a power supply must deliver': {
      kind: 'bar',
      title: 'The rails a modern ATX supply delivers',
      caption: 'The 12 V rail carries almost all of the power, because that is what the processor and the graphics card run on.',
      data: [
        { label: '+12 V', value: 12, color: '#65b2ff' },
        { label: '+5 V', value: 5, color: '#95ffa4' },
        { label: '+3.3 V', value: 3.3, color: '#a7ff80' },
        { label: '-12 V', value: 12, color: '#ffb86c' },
        { label: '+5 V standby', value: 5, color: '#b9a6ff' }
      ]
    },
    'What the symptoms are telling you': {
      kind: 'bar',
      title: 'What each symptom usually points at',
      caption: 'The pattern of the fault narrows the search far faster than the fault itself does.',
      data: [
        { label: 'No power at all', value: 90, color: '#f92672' },
        { label: 'Power on, no display', value: 80, color: '#ffb86c' },
        { label: 'Restarts under load', value: 70, color: '#ffb86c' },
        { label: 'Fans loud, machine hot', value: 60, color: '#95ffa4' },
        { label: 'Random restarts', value: 50, color: '#b9a6ff' }
      ]
    },
    'Heat, dust and airflow': {
      kind: 'meters',
      title: 'Where the air has to go',
      caption: 'A case needs a path in at the front and a path out at the back. Blocked intakes raise every temperature inside.',
      data: [
        { label: 'Intake at the front', value: 100, max: 100, color: '#65b2ff' },
        { label: 'Exhaust at the back', value: 100, max: 100, color: '#95ffa4' },
        { label: 'Intake blocked by dust', value: 40, max: 100, color: '#f92672' }
      ]
    },
    'The copper types': {
      kind: 'bar',
      title: 'The cable categories you will be asked about',
      caption: 'Cat5e carries a gigabit to 100 metres. Cat6 and Cat6a are the ones a modern installation runs.',
      data: [
        { label: 'Cat5e', value: 1, color: '#95ffa4' },
        { label: 'Cat6', value: 10, color: '#65b2ff' },
        { label: 'Cat6a', value: 10, color: '#b9a6ff' },
        { label: 'Cat7', value: 10, color: '#ffb86c' }
      ]
    },
    'T568A and T568B': {
      kind: 'pie',
      title: 'The two pinouts',
      caption: 'The two orders differ on the transmit pair. Both are wired to the same standard, so the pair has to match at both ends.',
      data: [
        { label: 'T568B', value: 50, color: '#65b2ff' },
        { label: 'T568A', value: 50, color: '#ffb86c' }
      ]
    },
    'The printer classes': {
      kind: 'bar',
      title: 'The printer classes and what they are for',
      caption: 'The class decides the technology, which decides what the page can look like and what it costs to run.',
      data: [
        { label: 'Inkjet', value: 60, color: '#65b2ff' },
        { label: 'Laser', value: 80, color: '#95ffa4' },
        { label: 'Thermal', value: 90, color: '#ffb86c' },
        { label: 'Dot matrix', value: 40, color: '#b9a6ff' }
      ]
    },
    'Battery health and charging': {
      kind: 'meters',
      title: 'Charge cycles against the health of the cell',
      caption: 'A lithium cell loses capacity as it is cycled. The health figure is the capacity it has left against the capacity it was sold with.',
      data: [
        { label: 'New', value: 100, max: 100, color: '#95ffa4' },
        { label: 'After 200 cycles', value: 92, max: 100, color: '#65b2ff' },
        { label: 'After 500 cycles', value: 84, max: 100, color: '#ffb86c' },
        { label: 'After 1000 cycles', value: 72, max: 100, color: '#f92672' }
      ]
    },
    'Channels and why they matter': {
      kind: 'meters',
      title: 'How the channels multiply the bandwidth',
      caption: 'Dual channel doubles the bus width and so doubles the bandwidth. It does not make the memory faster, it makes more of it reachable at once.',
      data: [
        { label: 'Single channel', value: 1, max: 8, color: '#ffb86c' },
        { label: 'Dual channel', value: 2, max: 8, color: '#95ffa4' },
        { label: 'Quad channel', value: 4, max: 8, color: '#65b2ff' }
      ]
    },
    'The three captures worth knowing': {
      kind: 'bar',
      title: 'The captures worth knowing',
      caption: 'Three packets tell you most of what is wrong: who asked, who answered, and who did not.',
      data: [
        { label: 'DNS query', value: 1, color: '#65b2ff' },
        { label: 'TCP handshake', value: 2, color: '#95ffa4' },
        { label: 'HTTP request', value: 3, color: '#ffb86c' },
        { label: 'TLS handshake', value: 4, color: '#b9a6ff' },
        { label: 'ARP request', value: 5, color: '#63f2f1' }
      ]
    },
    'The layered method': {
      kind: 'bar',
      title: 'The layers of the diagnostic method',
      caption: 'Each layer assumes the one below it works. Skipping a layer means the answer is a guess.',
      data: [
        { label: 'Power', value: 1, color: '#f92672' },
        { label: 'Hardware', value: 2, color: '#ffb86c' },
        { label: 'Firmware', value: 3, color: '#65b2ff' },
        { label: 'Operating system', value: 4, color: '#95ffa4' },
        { label: 'Software', value: 5, color: '#b9a6ff' }
      ]
    }
  },

  // The DevOps bench ---------------------------------------------------
  'devops-chapters.js': {
    'An image is a recipe, a container is a running copy': {
      kind: 'bar',
      title: 'Image, container and volume compared',
      caption: 'The image is read-only and shared. The container is the running instance. The volume is the part that outlives it.',
      data: [
        { label: 'Image', value: 1, color: '#65b2ff' },
        { label: 'Container', value: 1, color: '#95ffa4' },
        { label: 'Volume', value: 1, color: '#ffb86c' }
      ]
    },
    'Layers and the cache': {
      kind: 'bar',
      title: 'How much a layer costs to rebuild',
      caption: 'A layer is only rebuilt when the instruction before it changed. That is why the dependency install goes near the top of the file and the source goes near the bottom.',
      data: [
        { label: 'Base image', value: 100, color: '#65b2ff' },
        { label: 'Dependencies', value: 100, color: '#ffb86c' },
        { label: 'Source code', value: 100, color: '#95ffa4' },
        { label: 'Copy source', value: 5, color: '#a7ff80' }
      ]
    },
    'The lifecycle': {
      kind: 'pie',
      title: 'The states a container passes through',
      caption: 'A container is created, started, stopped and removed. Removing it is what actually frees the disk.',
      data: [
        { label: 'Running', value: 1, color: '#95ffa4' },
        { label: 'Paused', value: 1, color: '#ffb86c' },
        { label: 'Exited', value: 1, color: '#65b2ff' },
        { label: 'Removed', value: 1, color: '#2a3049' }
      ]
    },
    'The service types': {
      kind: 'bar',
      title: 'The Kubernetes service types',
      caption: 'ClusterIP is internal only, NodePort opens a port on every node, LoadBalancer asks the cloud for one, and ExternalName is a name and nothing else.',
      data: [
        { label: 'ClusterIP', value: 1, color: '#65b2ff' },
        { label: 'NodePort', value: 1, color: '#ffb86c' },
        { label: 'LoadBalancer', value: 1, color: '#95ffa4' },
        { label: 'ExternalName', value: 1, color: '#b9a6ff' }
      ]
    },
    'The three signals': {
      kind: 'pie',
      title: 'The three signals of observability',
      caption: 'Metrics say what is happening now, logs say what happened, and traces say how one request travelled through the system.',
      data: [
        { label: 'Metrics', value: 1, color: '#65b2ff' },
        { label: 'Logs', value: 1, color: '#95ffa4' },
        { label: 'Traces', value: 1, color: '#ffb86c' }
      ]
    },
    'The three kinds of metric': {
      kind: 'bar',
      title: 'The three kinds of metric',
      caption: 'A counter only goes up, a gauge goes up and down, and a histogram counts events into buckets of time.',
      data: [
        { label: 'Counter', value: 1, color: '#65b2ff' },
        { label: 'Gauge', value: 1, color: '#95ffa4' },
        { label: 'Histogram', value: 1, color: '#ffb86c' }
      ]
    },
    'What running well means': {
      kind: 'meters',
      title: 'The targets a service is held to',
      caption: 'Availability is a budget over a month, and the latency target is the number that is not crossed.',
      data: [
        { label: 'Availability target', value: 99.9, max: 100, color: '#95ffa4' },
        { label: 'p95 latency target', value: 200, max: 1000, color: '#65b2ff' },
        { label: 'Error budget left', value: 70, max: 100, color: '#ffb86c' }
      ]
    },
    'The stages': {
      kind: 'bar',
      title: 'The stages of a pipeline',
      caption: 'Each stage should take minutes, not hours, so a failure is found while the author is still looking at it.',
      data: [
        { label: 'Build', value: 3, color: '#65b2ff' },
        { label: 'Test', value: 5, color: '#95ffa4' },
        { label: 'Security scan', value: 4, color: '#ffb86c' },
        { label: 'Deploy to staging', value: 6, color: '#b9a6ff' },
        { label: 'Deploy to production', value: 8, color: '#f92672' }
      ]
    },
    'The shared responsibility model': {
      kind: 'meters',
      title: 'Who is responsible for what',
      caption: 'The provider keeps the hardware and the platform running. You keep the data, the configuration and the access.',
      data: [
        { label: 'Provider: hardware', value: 100, max: 100, color: '#65b2ff' },
        { label: 'Provider: patching the platform', value: 100, max: 100, color: '#95ffa4' },
        { label: 'You: the data', value: 100, max: 100, color: '#ffb86c' },
        { label: 'You: the configuration', value: 100, max: 100, color: '#b9a6ff' }
      ]
    },
    'Availability and failure': {
      kind: 'meters',
      title: 'Availability against downtime',
      caption: 'Each extra nine costs a lot of availability. The difference between 99.9 and 99.99 is nearly an hour a month.',
      data: [
        { label: '99% — 7 h 12 m a month', value: 99, max: 100, color: '#f92672' },
        { label: '99.9% — 43 m a month', value: 99.9, max: 100, color: '#ffb86c' },
        { label: '99.99% — 4 m a month', value: 99.99, max: 100, color: '#95ffa4' },
        { label: '99.999% — 26 s a month', value: 99.999, max: 100, color: '#65b2ff' }
      ]
    },
    'Latency and throughput': {
      kind: 'line',
      title: 'Latency against concurrency',
      caption: 'Adding workers helps until the queue is gone and the database is the bottleneck. After that, more concurrency only adds waiting.',
      data: [
        { label: '1 worker', value: 100, group: 'ms per request' },
        { label: '4 workers', value: 30, group: 'ms per request' },
        { label: '16 workers', value: 22, group: 'ms per request' },
        { label: '64 workers', value: 45, group: 'ms per request' },
        { label: '256 workers', value: 120, group: 'ms per request' }
      ]
    },
    'Consistency and availability': {
      kind: 'meters',
      title: 'The trade the CAP theorem names',
      caption: 'When the network is split you must choose: keep answering and risk being wrong, or stop answering and be right.',
      data: [
        { label: 'Consistency under partition', value: 100, max: 100, color: '#65b2ff' },
        { label: 'Availability under partition', value: 0, max: 100, color: '#f92672' }
      ]
    }
  },

  // The Python bench ---------------------------------------------------
  'python-chapters.js': {
    'Integers and decimals': {
      kind: 'bar',
      title: 'What the two number types get wrong',
      caption: 'The floating point number cannot hold 0.1 exactly, so the error accumulates. The Decimal type holds the number as written.',
      data: [
        { label: '0.1 + 0.2 with float', value: 0.30000000000000004, color: '#f92672' },
        { label: '0.1 + 0.2 with Decimal', value: 0.3, color: '#95ffa4' }
      ]
    },
    'The summary statistics': {
      kind: 'bar',
      title: 'The summary statistics of one array',
      caption: 'The mean moves with the outliers; the median does not. That difference is why a median is often the safer summary.',
      data: [
        { label: 'Mean', value: 50.5, color: '#65b2ff' },
        { label: 'Median', value: 50.5, color: '#95ffa4' },
        { label: 'Minimum', value: 1, color: '#ffb86c' },
        { label: 'Maximum', value: 100, color: '#b9a6ff' }
      ]
    },
    'Broadcasting': {
      kind: 'meters',
      title: 'How the shapes are matched',
      caption: 'The smaller shape is repeated across the larger one until the two agree. A dimension of one is the one that repeats.',
      data: [
        { label: 'Column of 3 rows', value: 3, max: 6, color: '#65b2ff' },
        { label: 'Row of 6 columns', value: 6, max: 6, color: '#95ffa4' },
        { label: 'Result', value: 6, max: 6, color: '#ffb86c' }
      ]
    },
    'Grouping and summarising': {
      kind: 'bar',
      title: 'Sales by region',
      caption: 'A groupby followed by an aggregate turns a table of rows into one number per group.',
      data: [
        { label: 'North', value: 4200, color: '#65b2ff' },
        { label: 'South', value: 3800, color: '#95ffa4' },
        { label: 'East', value: 5100, color: '#ffb86c' },
        { label: 'West', value: 2900, color: '#b9a6ff' }
      ]
    },
    'The common plots': {
      kind: 'bar',
      title: 'The plots you will make most',
      caption: 'Which plot you reach for is decided by the question: a comparison, a distribution, a relationship or a part of a whole.',
      data: [
        { label: 'Bar — comparison', value: 1, color: '#65b2ff' },
        { label: 'Histogram — distribution', value: 2, color: '#95ffa4' },
        { label: 'Scatter — relationship', value: 3, color: '#ffb86c' },
        { label: 'Line — over time', value: 4, color: '#b9a6ff' },
        { label: 'Pie — share', value: 5, color: '#63f2f1' }
      ]
    },
    'The string methods': {
      kind: 'bar',
      title: 'The string methods you will use daily',
      caption: 'Most of the work on a string is done by one of these five.',
      data: [
        { label: 'strip()', value: 1, color: '#65b2ff' },
        { label: 'split()', value: 1, color: '#95ffa4' },
        { label: 'replace()', value: 1, color: '#ffb86c' },
        { label: 'join()', value: 1, color: '#b9a6ff' },
        { label: 'startswith()', value: 1, color: '#63f2f1' }
      ]
    }
  },

  // The SQL bench ------------------------------------------------------
  'sql-chapters.js': {
    'The three levels of replication': {
      kind: 'bar',
      title: 'The three levels of replication',
      caption: 'Asynchronous does not wait, synchronous waits for one standby, and quorum waits for a majority. The trade is speed against the guarantee.',
      data: [
        { label: 'Asynchronous — speed', value: 100, max: 100, color: '#95ffa4' },
        { label: 'Synchronous — guarantee', value: 50, max: 100, color: '#ffb86c' },
        { label: 'Quorum — guarantee', value: 90, max: 100, color: '#65b2ff' }
      ]
    },
    'The MySQL types worth knowing': {
      kind: 'bar',
      title: 'The types worth knowing',
      caption: 'The size of the type decides the storage and the index, so the smallest type that holds the data is the right one.',
      data: [
        { label: 'TINYINT', value: 1, color: '#65b2ff' },
        { label: 'INT', value: 4, color: '#95ffa4' },
        { label: 'BIGINT', value: 8, color: '#ffb86c' },
        { label: 'DECIMAL(10,2)', value: 10, color: '#b9a6ff' },
        { label: 'VARCHAR(255)', value: 255, color: '#63f2f1' },
        { label: 'DATETIME', value: 8, color: '#f92672' }
      ]
    },
    'The server and the client are two things': {
      kind: 'bar',
      title: 'Where the pieces live',
      caption: 'The server is the database itself. The client is the program that talks to it, and it may be on a different machine entirely.',
      data: [
        { label: 'Server', value: 1, color: '#95ffa4' },
        { label: 'Client library', value: 1, color: '#65b2ff' },
        { label: 'Client program', value: 1, color: '#ffb86c' },
        { label: 'psql', value: 1, color: '#b9a6ff' }
      ]
    },
    'The statement you use to see everything': {
      kind: 'bar',
      title: 'The statements that show you the state',
      caption: 'These three answer most of the questions asked of a database that is misbehaving.',
      data: [
        { label: 'SHOW DATABASES', value: 1, color: '#65b2ff' },
        { label: 'SHOW TABLES', value: 1, color: '#95ffa4' },
        { label: 'SHOW CREATE TABLE', value: 1, color: '#ffb86c' },
        { label: 'EXPLAIN', value: 1, color: '#b9a6ff' }
      ]
    }
  },

  // The React bench ----------------------------------------------------
  'react-chapters.js': {
    'The three kinds of state': {
      kind: 'pie',
      title: 'The three kinds of state',
      caption: 'Local state belongs to one component, lifted state belongs to the nearest common parent, and server state belongs to the server and is fetched.',
      data: [
        { label: 'Local', value: 1, color: '#65b2ff' },
        { label: 'Lifted', value: 1, color: '#95ffa4' },
        { label: 'Server', value: 1, color: '#ffb86c' }
      ]
    },
    'The three moments': {
      kind: 'bar',
      title: 'The three moments of a component',
      caption: 'Mount, update and unmount. The cleanup runs on unmount, and on every update that depends changed.',
      data: [
        { label: 'Mount', value: 1, color: '#65b2ff' },
        { label: 'Update', value: 1, color: '#95ffa4' },
        { label: 'Unmount', value: 1, color: '#ffb86c' }
      ]
    },
    'The rules of hooks': {
      kind: 'bar',
      title: 'The rules of hooks',
      caption: 'Two rules, and both of them exist so the order of the calls can be the same on every render.',
      data: [
        { label: 'Only at the top level', value: 1, color: '#95ffa4' },
        { label: 'Only in a function component', value: 1, color: '#ffb86c' }
      ]
    },
    'The three ways': {
      kind: 'bar',
      title: 'The three ways to render conditionally',
      caption: 'Only one of the three can return nothing. The other two return markup with a hole in it.',
      data: [
        { label: 'Ternary', value: 1, color: '#65b2ff' },
        { label: 'Logical AND', value: 1, color: '#95ffa4' },
        { label: 'Early return', value: 1, color: '#ffb86c' }
      ]
    },
    'Choosing a key': {
      kind: 'meters',
      title: 'How good each key is',
      caption: 'An id from the data survives every change to the list. An index does not, and neither does the value itself.',
      data: [
        { label: 'A stable id', value: 100, max: 100, color: '#95ffa4' },
        { label: 'The index', value: 30, max: 100, color: '#ffb86c' },
        { label: 'The value', value: 10, max: 100, color: '#f92672' }
      ]
    },
    'Choosing': {
      kind: 'pie',
      title: 'Where state should live',
      caption: 'The rule is to keep the state as low in the tree as it can be while still reaching everything that needs it.',
      data: [
        { label: 'Local state', value: 60, color: '#95ffa4' },
        { label: 'Context', value: 25, color: '#65b2ff' },
        { label: 'A store', value: 15, color: '#ffb86c' }
      ]
    }
  },

  // The TypeScript bench -----------------------------------------------
  'typescript-chapters.js': {
    'What strict turns on': {
      kind: 'bar',
      title: 'What strict mode turns on',
      caption: 'Each flag closes a hole that let a value of the wrong type through. Together they stop most of the bugs a plain JavaScript program hides.',
      data: [
        { label: 'noImplicitAny', value: 1, color: '#65b2ff' },
        { label: 'strictNullChecks', value: 1, color: '#95ffa4' },
        { label: 'strictFunctionTypes', value: 1, color: '#ffb86c' },
        { label: 'strictPropertyInitialization', value: 1, color: '#b9a6ff' },
        { label: 'noUncheckedIndexedAccess', value: 1, color: '#63f2f1' }
      ]
    },
    'The primitive types': {
      kind: 'bar',
      title: 'The primitive types and what they hold',
      caption: 'The type is not decoration. It decides what the compiler will let you do and what it will catch.',
      data: [
        { label: 'string', value: 1, color: '#65b2ff' },
        { label: 'number', value: 1, color: '#95ffa4' },
        { label: 'boolean', value: 1, color: '#ffb86c' },
        { label: 'bigint', value: 1, color: '#b9a6ff' },
        { label: 'symbol', value: 1, color: '#63f2f1' },
        { label: 'undefined', value: 1, color: '#f92672' }
      ]
    },
    'A promise is a value that will arrive': {
      kind: 'bar',
      title: 'The three states of a promise',
      caption: 'A promise is in exactly one of these three states, and it moves from the first to one of the other two and never back.',
      data: [
        { label: 'Pending', value: 1, color: '#ffb86c' },
        { label: 'Fulfilled', value: 1, color: '#95ffa4' },
        { label: 'Rejected', value: 1, color: '#f92672' }
      ]
    },
    'The resolution modes': {
      kind: 'bar',
      title: 'The resolution modes of an import',
      caption: 'The mode decides how the compiler finds a file and which files it will look at.',
      data: [
        { label: 'node', value: 1, color: '#65b2ff' },
        { label: 'node16', value: 1, color: '#95ffa4' },
        { label: 'nodenext', value: 1, color: '#ffb86c' },
        { label: 'bundler', value: 1, color: '#b9a6ff' }
      ]
    },
    'When to stop being generic': {
      kind: 'meters',
      title: 'How far to take a generic',
      caption: 'A generic earns its place when two or more types really do share the code. One type does not need the machinery.',
      data: [
        { label: 'One type — no generic', value: 100, max: 100, color: '#95ffa4' },
        { label: 'Two types — a generic', value: 60, max: 100, color: '#65b2ff' },
        { label: 'Many types — a generic', value: 30, max: 100, color: '#ffb86c' }
      ]
    }
  },

  // The Node bench -----------------------------------------------------
  'node-chapters.js': {
    'The event loop': {
      kind: 'bar',
      title: 'The phases of the event loop',
      caption: 'Each phase has its own queue of callbacks and the loop moves through them in order, once per turn.',
      data: [
        { label: 'Timers', value: 1, color: '#65b2ff' },
        { label: 'Pending callbacks', value: 1, color: '#95ffa4' },
        { label: 'Poll', value: 1, color: '#ffb86c' },
        { label: 'Check', value: 1, color: '#b9a6ff' },
        { label: 'Close callbacks', value: 1, color: '#63f2f1' }
      ]
    },
    'The semver range': {
      kind: 'bar',
      title: 'The range operators',
      caption: 'The character before the version says how much may change: the patch, the minor or anything at all.',
      data: [
        { label: '^1.2.3 — patch and minor', value: 1, color: '#65b2ff' },
        { label: '~1.2.3 — patch only', value: 1, color: '#95ffa4' },
        { label: '1.2.3 — exactly', value: 1, color: '#f92672' },
        { label: '* — anything', value: 1, color: '#ffb86c' }
      ]
    },
    'The goroutines and the channels': {
      kind: 'bar',
      title: 'The pieces of a Go program',
      caption: 'A goroutine is cheap, and a channel is how two of them pass work to each other.',
      data: [
        { label: 'goroutine', value: 1, color: '#65b2ff' },
        { label: 'channel', value: 1, color: '#95ffa4' },
        { label: 'select', value: 1, color: '#ffb86c' },
        { label: 'sync.WaitGroup', value: 1, color: '#b9a6ff' }
      ]
    },
    'The multi-stage build': {
      kind: 'meters',
      title: 'What each stage leaves behind',
      caption: 'The compiler stage throws the source away, so the image that is sent does not carry a compiler or the source tree.',
      data: [
        { label: 'Builder image', value: 800, max: 800, color: '#f92672' },
        { label: 'Final image', value: 100, max: 800, color: '#95ffa4' }
      ]
    },
    'The worker pool': {
      kind: 'line',
      title: 'How a pool drains a queue',
      caption: 'Fixed workers take the work off the queue at the rate they can manage it, and the queue is what tells you when they are too few.',
      data: [
        { label: 't=0', value: 100, group: 'queued' },
        { label: 't=1', value: 80, group: 'queued' },
        { label: 't=2', value: 60, group: 'queued' },
        { label: 't=3', value: 40, group: 'queued' },
        { label: 't=4', value: 20, group: 'queued' },
        { label: 't=5', value: 0, group: 'queued' }
      ]
    }
  },

  // The PHP bench ------------------------------------------------------
  'php-chapters.js': {
    'PHP runs on the server': {
      kind: 'line',
      title: 'The round trip of a page request',
      caption: 'The request goes to the server, the script runs, and the response comes back. Nothing the browser draws is drawn by the script.',
      data: [
        { label: 'Request', value: 1, group: 'ms' },
        { label: 'PHP runs', value: 12, group: 'ms' },
        { label: 'Database', value: 8, group: 'ms' },
        { label: 'Response', value: 2, group: 'ms' }
      ]
    },
    'The comparison operators': {
      kind: 'bar',
      title: 'The comparison operators',
      caption: 'The loose ones compare after converting, which is why "10 apples" == 10 is true and is almost never what you meant.',
      data: [
        { label: '== loose', value: 1, color: '#f92672' },
        { label: '=== strict', value: 1, color: '#95ffa4' },
        { label: '!= loose', value: 1, color: '#f92672' },
        { label: '!== strict', value: 1, color: '#95ffa4' },
        { label: '<> loose', value: 1, color: '#f92672' }
      ]
    },
    'The superglobals': {
      kind: 'bar',
      title: 'The superglobals and what they hold',
      caption: 'Each one is a different kind of input, and each one needs to be read in a different way.',
      data: [
        { label: '$_GET', value: 1, color: '#65b2ff' },
        { label: '$_POST', value: 1, color: '#95ffa4' },
        { label: '$_SERVER', value: 1, color: '#ffb86c' },
        { label: '$_SESSION', value: 1, color: '#b9a6ff' },
        { label: '$_COOKIE', value: 1, color: '#63f2f1' },
        { label: '$_FILES', value: 1, color: '#f92672' }
      ]
    },
    'The session id and the fixation attack': {
      kind: 'bar',
      title: 'The parts of a session',
      caption: 'The identifier is what the browser carries; the data stays on the server. That is why the identifier must be replaced at sign-in.',
      data: [
        { label: 'Session identifier', value: 1, color: '#65b2ff' },
        { label: 'Session data on the server', value: 1, color: '#95ffa4' },
        { label: 'Cookie', value: 1, color: '#ffb86c' }
      ]
    },
    'Why the parameters matter': {
      kind: 'bar',
      title: 'What a prepared statement changes',
      caption: 'The values never become part of the SQL text, so a quote in the input is just a character.',
      data: [
        { label: 'Statement is parsed once', value: 1, color: '#95ffa4' },
        { label: 'Values are bound', value: 1, color: '#65b2ff' },
        { label: 'Input is treated as data', value: 1, color: '#a7ff80' }
      ]
    },
    'The functions that reshape an array': {
      kind: 'bar',
      title: 'The functions that reshape an array',
      caption: 'These take an array and give back an array in a different shape or order.',
      data: [
        { label: 'array_map()', value: 1, color: '#65b2ff' },
        { label: 'array_filter()', value: 1, color: '#95ffa4' },
        { label: 'array_reduce()', value: 1, color: '#ffb86c' },
        { label: 'array_merge()', value: 1, color: '#b9a6ff' },
        { label: 'array_slice()', value: 1, color: '#63f2f1' }
      ]
    }
  },

  // The Java bench -----------------------------------------------------
  'java-chapters.js': {
    'The eight primitive types': {
      kind: 'bar',
      title: 'The primitive types and their sizes',
      caption: 'The size is fixed for each primitive, which is why an int is the same on every machine.',
      data: [
        { label: 'byte', value: 8, color: '#65b2ff' },
        { label: 'short', value: 16, color: '#95ffa4' },
        { label: 'int', value: 32, color: '#ffb86c' },
        { label: 'long', value: 64, color: '#b9a6ff' },
        { label: 'float', value: 32, color: '#63f2f1' },
        { label: 'double', value: 64, color: '#f92672' }
      ]
    },
    'The interfaces you will use': {
      kind: 'meters',
      title: 'How the collections compare',
      caption: 'The choice is between the order, the lookup speed and whether duplicates are allowed.',
      data: [
        { label: 'List — order kept', value: 100, max: 100, color: '#65b2ff' },
        { label: 'Set — no duplicates', value: 100, max: 100, color: '#95ffa4' },
        { label: 'Map — lookup by key', value: 100, max: 100, color: '#ffb86c' },
        { label: 'Queue — first in first out', value: 100, max: 100, color: '#b9a6ff' }
      ]
    },
    'An exception is an object': {
      kind: 'bar',
      title: 'The hierarchy of exceptions',
      caption: 'A catch for Exception catches nearly everything; a catch for a specific type catches only what you meant.',
      data: [
        { label: 'Throwable', value: 1, color: '#2a3049' },
        { label: 'Error', value: 1, color: '#f92672' },
        { label: 'Exception', value: 1, color: '#ffb86c' },
        { label: 'RuntimeException', value: 1, color: '#65b2ff' },
        { label: 'IOException', value: 1, color: '#95ffa4' }
      ]
    },
    'Arrays are fixed, lists are not': {
      kind: 'bar',
      title: 'What a fixed size costs',
      caption: 'A fixed array cannot grow, so a new value means a new array and a copy of everything in the old one.',
      data: [
        { label: 'An array of 4', value: 4, color: '#65b2ff' },
        { label: 'An array of 16', value: 16, color: '#95ffa4' },
        { label: 'An array of 64', value: 64, color: '#ffb86c' },
        { label: 'A list of 64', value: 64, color: '#b9a6ff' }
      ]
    }
  },

  // The C bench --------------------------------------------------------
  'c-chapters.js': {
    'The types you will use': {
      kind: 'bar',
      title: 'The types and how many bytes they take',
      caption: 'sizeof is a compile-time constant, so asking for it costs nothing at run time.',
      data: [
        { label: 'char', value: 1, color: '#65b2ff' },
        { label: 'short', value: 2, color: '#95ffa4' },
        { label: 'int', value: 4, color: '#ffb86c' },
        { label: 'long', value: 8, color: '#b9a6ff' },
        { label: 'double', value: 8, color: '#63f2f1' }
      ]
    },
    'An array is a run of memory': {
      kind: 'meters',
      title: 'How the memory is laid out',
      caption: 'The elements sit next to each other, so the address of one plus its index times the size gives the next.',
      data: [
        { label: 'One int', value: 4, max: 40, color: '#65b2ff' },
        { label: 'An array of ten ints', value: 40, max: 40, color: '#95ffa4' }
      ]
    },
    'A string is a char array with a zero at the end': {
      kind: 'bar',
      title: 'The bytes of a short string',
      caption: 'The four letters take four bytes and the terminator takes a fifth. That is why the length is one more than the number of letters.',
      data: [
        { label: 'H', value: 1, color: '#65b2ff' },
        { label: 'e', value: 1, color: '#95ffa4' },
        { label: 'l', value: 1, color: '#ffb86c' },
        { label: 'l', value: 1, color: '#b9a6ff' },
        { label: 'o', value: 1, color: '#63f2f1' },
        { label: '\\0', value: 1, color: '#f92672' }
      ]
    },
    'malloc gives you a block of memory': {
      kind: 'bar',
      title: 'The allocation functions and what they give back',
      caption: 'calloc zeroes the memory before handing it over, which saves a loop but costs a pass over the block.',
      data: [
        { label: 'malloc — uninitialised', value: 1, color: '#f92672' },
        { label: 'calloc — zeroed', value: 1, color: '#95ffa4' },
        { label: 'realloc — resized', value: 1, color: '#65b2ff' },
        { label: 'free — released', value: 1, color: '#ffb86c' }
      ]
    },
    'A pointer is an address': {
      kind: 'meters',
      title: 'What a pointer points at',
      caption: 'The pointer holds the address; the size it prints is the size of the address, not of the thing it points at.',
      data: [
        { label: 'Address of an int', value: 4, max: 8, color: '#65b2ff' },
        { label: 'Address of a pointer', value: 8, max: 8, color: '#ffb86c' }
      ]
    }
  },

  // The Django bench ----------------------------------------------------
  'django-chapters.js': {
    'The field types': {
      kind: 'bar',
      title: 'The field types and what they map to',
      caption: 'The Django type decides the column type and the validator that runs when the form is checked.',
      data: [
        { label: 'CharField', value: 1, color: '#65b2ff' },
        { label: 'TextField', value: 1, color: '#95ffa4' },
        { label: 'IntegerField', value: 1, color: '#ffb86c' },
        { label: 'BooleanField', value: 1, color: '#b9a6ff' },
        { label: 'DateTimeField', value: 1, color: '#63f2f1' },
        { label: 'ForeignKey', value: 1, color: '#f92672' }
      ]
    },
    'What on_delete means': {
      kind: 'pie',
      title: 'What happens to the rows that point at a deleted one',
      caption: 'The choice decides whether the child rows are deleted, kept and made null, or refused outright.',
      data: [
        { label: 'CASCADE — delete them', value: 40, color: '#f92672' },
        { label: 'PROTECT — refuse', value: 25, color: '#ffb86c' },
        { label: 'SET_NULL — keep them', value: 25, color: '#65b2ff' },
        { label: 'SET_DEFAULT', value: 10, color: '#95ffa4' }
      ]
    },
    'The order matters': {
      kind: 'bar',
      title: 'The order the middleware runs in',
      caption: 'The request goes down the list and the response comes back up it, so the first middleware is the outermost one.',
      data: [
        { label: '1 — Security', value: 1, color: '#65b2ff' },
        { label: '2 — Session', value: 2, color: '#95ffa4' },
        { label: '3 — Common', value: 3, color: '#ffb86c' },
        { label: '4 — Csrf', value: 4, color: '#b9a6ff' },
        { label: '5 — Authentication', value: 5, color: '#63f2f1' },
        { label: '6 — Message', value: 6, color: '#f92672' }
      ]
    },
    'The two kinds of test': {
      kind: 'bar',
      title: 'The two kinds of test',
      caption: 'A unit test checks one piece in isolation; a functional test checks the whole request through the stack.',
      data: [
        { label: 'Unit', value: 1, color: '#65b2ff' },
        { label: 'Functional', value: 1, color: '#95ffa4' }
      ]
    },
    'The serializer': {
      kind: 'bar',
      title: 'What a serializer does for a model',
      caption: 'The serializer is the mirror of the model: it decides which fields cross the boundary and in what form.',
      data: [
        { label: 'Fields', value: 1, color: '#65b2ff' },
        { label: 'Validation', value: 1, color: '#95ffa4' },
        { label: 'Conversion', value: 1, color: '#ffb86c' },
        { label: 'Nested objects', value: 1, color: '#b9a6ff' }
      ]
    }
  },

  // The frontend bench --------------------------------------------------
  'frontend-chapters.js': {
    'The breakpoints': {
      kind: 'bar',
      title: 'The breakpoints and what they cover',
      caption: 'Below the smallest breakpoint the layout is one column; between them the grid has more columns.',
      data: [
        { label: 'xs — under 576', value: 1, color: '#65b2ff' },
        { label: 'sm — 576 and up', value: 2, color: '#95ffa4' },
        { label: 'md — 768 and up', value: 3, color: '#ffb86c' },
        { label: 'lg — 992 and up', value: 4, color: '#b9a6ff' },
        { label: 'xl — 1200 and up', value: 5, color: '#63f2f1' }
      ]
    },
    'The grid': {
      kind: 'meters',
      title: 'The columns at each breakpoint',
      caption: 'Bootstrap is a twelve-column grid. How many of those columns a row uses is what decides the layout.',
      data: [
        { label: 'xs — 1 column', value: 1, max: 12, color: '#65b2ff' },
        { label: 'sm — 6 columns', value: 6, max: 12, color: '#95ffa4' },
        { label: 'md — 6 columns', value: 6, max: 12, color: '#95ffa4' },
        { label: 'lg — 12 columns', value: 12, max: 12, color: '#ffb86c' },
        { label: 'xl — 12 columns', value: 12, max: 12, color: '#ffb86c' }
      ]
    },
    'The spacing and the type scale': {
      kind: 'bar',
      title: 'The spacing scale',
      caption: 'Tailwind uses one scale for every gap, margin and padding, so the page has a rhythm without anybody setting it by hand.',
      data: [
        { label: '1 — 0.25rem', value: 1, color: '#65b2ff' },
        { label: '2 — 0.5rem', value: 2, color: '#95ffa4' },
        { label: '4 — 1rem', value: 4, color: '#ffb86c' },
        { label: '8 — 2rem', value: 8, color: '#b9a6ff' },
        { label: '16 — 4rem', value: 16, color: '#63f2f1' }
      ]
    },
    'Custom properties': {
      kind: 'bar',
      title: 'What a custom property buys you',
      caption: 'A custom property holds a value that can be changed at run time, and it is inherited by everything below it.',
      data: [
        { label: 'Reused', value: 1, color: '#95ffa4' },
        { label: 'Changed at run time', value: 1, color: '#65b2ff' },
        { label: 'Inherited', value: 1, color: '#ffb86c' },
        { label: 'Falls back', value: 1, color: '#b9a6ff' }
      ]
    },
    'The package manager': {
      kind: 'bar',
      title: 'The package managers',
      caption: 'They install the same packages; they differ in the lock file they write and in how they resolve a version.',
      data: [
        { label: 'npm', value: 1, color: '#f92672' },
        { label: 'pnpm', value: 1, color: '#95ffa4' },
        { label: 'yarn', value: 1, color: '#65b2ff' }
      ]
    }
  },

  // The tooling bench ---------------------------------------------------
  'tooling-chapters.js': {
    'Three places a file can be': {
      kind: 'bar',
      title: 'The three places a file can be',
      caption: 'Working is what you are changing now, the index is what you have staged, and the repository is what has been committed.',
      data: [
        { label: 'Working directory', value: 1, color: '#65b2ff' },
        { label: 'Index (staged)', value: 1, color: '#ffb86c' },
        { label: 'Repository (committed)', value: 1, color: '#95ffa4' }
      ]
    },
    'Measuring coverage': {
      kind: 'meters',
      title: 'What the coverage figure means',
      caption: 'The number is the share of lines that ran at least once. It says nothing about whether the assertions were right.',
      data: [
        { label: 'Lines covered', value: 82, max: 100, color: '#95ffa4' },
        { label: 'Branches covered', value: 74, max: 100, color: '#65b2ff' },
        { label: 'Functions covered', value: 91, max: 100, color: '#ffb86c' }
      ]
    },
    'The characters you will use most': {
      kind: 'bar',
      title: 'The characters you will use most',
      caption: 'These six cover most of the patterns you will write in a shell or an editor.',
      data: [
        { label: '. — any character', value: 1, color: '#65b2ff' },
        { label: '* — zero or more', value: 1, color: '#95ffa4' },
        { label: '+ — one or more', value: 1, color: '#ffb86c' },
        { label: '^ — start of line', value: 1, color: '#b9a6ff' },
        { label: '$ — end of line', value: 1, color: '#63f2f1' },
        { label: '[] — one of', value: 1, color: '#f92672' }
      ]
    },
    'The exit status': {
      kind: 'bar',
      title: 'The exit statuses you will meet',
      caption: 'Zero means success. Anything else means failure, and the number says which failure it was.',
      data: [
        { label: '0 — success', value: 0, color: '#95ffa4' },
        { label: '1 — general failure', value: 1, color: '#ffb86c' },
        { label: '2 — misuse of the command', value: 2, color: '#f92672' },
        { label: '127 — command not found', value: 127, color: '#b9a6ff' },
        { label: '130 — interrupted', value: 130, color: '#63f2f1' }
      ]
    }
  },

  // The mobile bench ----------------------------------------------------
  'mobile-chapters.js': {
    'The types you will meet first': {
      kind: 'bar',
      title: 'The Swift types you will meet first',
      caption: 'Swift has no implicit conversion, so the type on the right of the assignment is always checked.',
      data: [
        { label: 'Int', value: 1, color: '#65b2ff' },
        { label: 'Double', value: 1, color: '#95ffa4' },
        { label: 'String', value: 1, color: '#ffb86c' },
        { label: 'Bool', value: 1, color: '#b9a6ff' },
        { label: 'Array', value: 1, color: '#63f2f1' },
        { label: 'Dictionary', value: 1, color: '#f92672' }
      ]
    },
    'Optionals: the value or nothing': {
      kind: 'bar',
      title: 'The ways to unwrap an optional',
      caption: 'Each of these asks the same question in a different way: is there a value here?',
      data: [
        { label: 'if let', value: 1, color: '#95ffa4' },
        { label: 'guard let', value: 1, color: '#65b2ff' },
        { label: '?? — default', value: 1, color: '#ffb86c' },
        { label: '! — force', value: 1, color: '#f92672' }
      ]
    },
    'The activity and the composable screen': {
      kind: 'bar',
      title: 'The parts of an Android screen',
      caption: 'The activity hosts the screen and the composable draws it. The state lives above both.',
      data: [
        { label: 'Activity', value: 1, color: '#65b2ff' },
        { label: 'Composable', value: 1, color: '#95ffa4' },
        { label: 'State', value: 1, color: '#ffb86c' },
        { label: 'ViewModel', value: 1, color: '#b9a6ff' }
      ]
    },
    'Flexbox is the layout model': {
      kind: 'bar',
      title: 'The flexbox properties',
      caption: 'The direction decides the main axis, and the justify and align properties place things on the two axes.',
      data: [
        { label: 'flexDirection', value: 1, color: '#65b2ff' },
        { label: 'justifyContent', value: 1, color: '#95ffa4' },
        { label: 'alignItems', value: 1, color: '#ffb86c' },
        { label: 'flex', value: 1, color: '#b9a6ff' },
        { label: 'gap', value: 1, color: '#63f2f1' }
      ]
    }
  },

  // The AI bench --------------------------------------------------------
  'ai-chapters.js': {
    'The four strategies': {
      kind: 'meters',
      title: 'How each release strategy moves the traffic',
      caption: 'Each one trades speed of rollback against the cost of running two versions at once.',
      data: [
        { label: 'Recreate', value: 100, max: 100, color: '#f92672' },
        { label: 'Rolling', value: 50, max: 100, color: '#ffb86c' },
        { label: 'Blue-green', value: 100, max: 100, color: '#65b2ff' },
        { label: 'Canary', value: 10, max: 100, color: '#95ffa4' }
      ]
    },
    'Choosing the weights': {
      kind: 'pie',
      title: 'A canary at ten per cent',
      caption: 'The new version carries a tenth of the traffic and the old version carries the rest. If the error rate stays flat, the weight goes up.',
      data: [
        { label: 'Canary', value: 10, color: '#95ffa4' },
        { label: 'Stable', value: 90, color: '#65b2ff' }
      ]
    },
    'The stages': {
      kind: 'bar',
      title: 'The stages of the machine learning lifecycle',
      caption: 'Each stage feeds the next, and the loop runs again when the data drifts.',
      data: [
        { label: 'Collect', value: 1, color: '#65b2ff' },
        { label: 'Prepare', value: 2, color: '#95ffa4' },
        { label: 'Train', value: 3, color: '#ffb86c' },
        { label: 'Evaluate', value: 4, color: '#b9a6ff' },
        { label: 'Deploy', value: 5, color: '#63f2f1' },
        { label: 'Monitor', value: 6, color: '#f92672' }
      ]
    },
    'What an embedding is': {
      kind: 'meters',
      title: 'What the embedding measures',
      caption: 'The distance between two vectors stands for the similarity of the two texts. Closer means more alike.',
      data: [
        { label: 'Cat — cat', value: 0.12, max: 2, color: '#95ffa4' },
        { label: 'Cat — kitten', value: 0.31, max: 2, color: '#a7ff80' },
        { label: 'Cat — dog', value: 0.78, max: 2, color: '#ffb86c' },
        { label: 'Cat — car', value: 1.64, max: 2, color: '#f92672' }
      ]
    },
    'The three kinds of evaluation': {
      kind: 'pie',
      title: 'The three kinds of evaluation',
      caption: 'Each answers a different question. A change can improve one of them and make another worse.',
      data: [
        { label: 'Offline — the dataset', value: 1, color: '#65b2ff' },
        { label: 'Online — the live traffic', value: 1, color: '#95ffa4' },
        { label: 'Human — the judgement', value: 1, color: '#ffb86c' }
      ]
    },
    'How the weights move': {
      kind: 'line',
      title: 'The loss over the training steps',
      caption: 'The loss falls quickly at first and then flattens. When it stops falling, more training is only costing time.',
      data: [
        { label: '0', value: 2.4, group: 'training loss' },
        { label: '100', value: 1.6, group: 'training loss' },
        { label: '200', value: 1.1, group: 'training loss' },
        { label: '300', value: 0.8, group: 'training loss' },
        { label: '400', value: 0.62, group: 'training loss' },
        { label: '500', value: 0.55, group: 'training loss' },
        { label: '0', value: 2.5, group: 'validation loss' },
        { label: '100', value: 1.7, group: 'validation loss' },
        { label: '200', value: 1.25, group: 'validation loss' },
        { label: '300', value: 1.0, group: 'validation loss' },
        { label: '400', value: 0.9, group: 'validation loss' },
        { label: '500', value: 0.95, group: 'validation loss' }
      ]
    },
    'The hub and the spokes': {
      kind: 'pie',
      title: 'The shape of a model hub',
      caption: 'The hub serves the same model to many spokes, so the weights are downloaded once and the adapters stay on the spoke.',
      data: [
        { label: 'Hub — shared weights', value: 1, color: '#65b2ff' },
        { label: 'Spokes — local adapters', value: 4, color: '#95ffa4' }
      ]
    },
    'Low-rank adaptation': {
      kind: 'meters',
      title: 'How many parameters each method trains',
      caption: 'The adapter trains a small pair of matrices instead of the whole weight, which is what makes it cheap.',
      data: [
        { label: 'Full fine-tune', value: 100, max: 100, color: '#f92672' },
        { label: 'LoRA', value: 2, max: 100, color: '#95ffa4' },
        { label: 'Adapters', value: 4, max: 100, color: '#65b2ff' }
      ]
    },
    'The agent loop': {
      kind: 'line',
      title: 'One turn of the agent loop',
      caption: 'The model is called, it asks for a tool, the tool runs, and the result goes back in. The loop ends when the model stops asking.',
      data: [
        { label: 'Think', value: 1, group: 'turn' },
        { label: 'Call a tool', value: 1, group: 'turn' },
        { label: 'Run the tool', value: 1, group: 'turn' },
        { label: 'Read the result', value: 1, group: 'turn' },
        { label: 'Answer', value: 1, group: 'turn' }
      ]
    }
  },

  // The AI lab ----------------------------------------------------------
  'ai-lab-chapters.js': {
    'Compare operating points': {
      kind: 'meters',
      title: 'Two thresholds on the same model',
      caption: 'A lower threshold catches more of the real cases and false alarms with them. The cut is a choice, not a measurement.',
      data: [
        { label: 'Precision at 0.5', value: 91, max: 100, color: '#95ffa4' },
        { label: 'Recall at 0.5', value: 88, max: 100, color: '#65b2ff' },
        { label: 'Precision at 0.8', value: 97, max: 100, color: '#a7ff80' },
        { label: 'Recall at 0.8', value: 62, max: 100, color: '#ffb86c' }
      ]
    },
    'Cost and latency budgets': {
      kind: 'meters',
      title: 'A budget you can hold a request to',
      caption: 'The budget is a limit on both the money and the time. A request that breaks either of them is a failure, not a slow success.',
      data: [
        { label: 'Latency budget used', value: 45, max: 100, color: '#95ffa4' },
        { label: 'Cost budget used', value: 30, max: 100, color: '#65b2ff' },
        { label: 'Token budget used', value: 70, max: 100, color: '#ffb86c' }
      ]
    },
    'Scaling out': {
      kind: 'meters',
      title: 'How the options compare',
      caption: 'Each one buys headroom in a different place, and each one costs something different to operate.',
      data: [
        { label: 'Scale up — bigger machines', value: 40, max: 100, color: '#f92672' },
        { label: 'Scale out — more machines', value: 90, max: 100, color: '#95ffa4' },
        { label: 'Partition the data', value: 70, max: 100, color: '#65b2ff' }
      ]
    },
    'Consistency': {
      kind: 'meters',
      title: 'The consistency models',
      caption: 'The stronger the guarantee, the more the system has to wait for. That is the whole trade.',
      data: [
        { label: 'Eventual', value: 100, max: 100, color: '#95ffa4' },
        { label: 'Read your writes', value: 70, max: 100, color: '#65b2ff' },
        { label: 'Strong', value: 30, max: 100, color: '#f92672' }
      ]
    },
    'The body is JSON': {
      kind: 'bar',
      title: 'The parts of a response',
      caption: 'The status says whether it worked, the body says what it said, and the headers say how to read it.',
      data: [
        { label: 'Status code', value: 1, color: '#65b2ff' },
        { label: 'Headers', value: 1, color: '#95ffa4' },
        { label: 'Body', value: 1, color: '#ffb86c' },
        { label: 'Time taken', value: 1, color: '#b9a6ff' }
      ]
    }
  },

  // The code bench ------------------------------------------------------
  'lab-chapters.js': {
    'The box model can be changed': {
      kind: 'meters',
      title: 'What goes into the box',
      caption: 'The width you set is the content box unless you change the box sizing, which is why padding makes the element grow.',
      data: [
        { label: 'Content', value: 200, max: 400, color: '#65b2ff' },
        { label: 'Padding', value: 40, max: 400, color: '#95ffa4' },
        { label: 'Border', value: 4, max: 400, color: '#ffb86c' },
        { label: 'Margin', value: 40, max: 400, color: '#b9a6ff' }
      ]
    },
    'The last rule wins': {
      kind: 'bar',
      title: 'The order of the cascade',
      caption: 'Later rules win, but only when they are equally specific. That is where the !important habit starts.',
      data: [
        { label: 'Origin and importance', value: 1, color: '#f92672' },
        { label: 'Specificity', value: 1, color: '#ffb86c' },
        { label: 'Source order', value: 1, color: '#95ffa4' }
      ]
    },
    'Display decides how a box behaves': {
      kind: 'bar',
      title: 'The display values you will use',
      caption: 'The value decides how the box is laid out and whether the children can sit beside it.',
      data: [
        { label: 'block', value: 1, color: '#65b2ff' },
        { label: 'inline', value: 1, color: '#95ffa4' },
        { label: 'inline-block', value: 1, color: '#ffb86c' },
        { label: 'flex', value: 1, color: '#b9a6ff' },
        { label: 'grid', value: 1, color: '#63f2f1' },
        { label: 'none', value: 1, color: '#f92672' }
      ]
    },
    'Grow, shrink and basis share one line': {
      kind: 'bar',
      title: 'The flexbox properties',
      caption: 'The direction decides the main axis; the two distribution properties place the children on the two axes.',
      data: [
        { label: 'flex-direction', value: 1, color: '#65b2ff' },
        { label: 'justify-content', value: 1, color: '#95ffa4' },
        { label: 'align-items', value: 1, color: '#ffb86c' },
        { label: 'flex', value: 1, color: '#b9a6ff' },
        { label: 'gap', value: 1, color: '#63f2f1' }
      ]
    },
    'The parent is the flex container': {
      kind: 'bar',
      title: 'The flexbox properties',
      caption: 'The direction decides the main axis; the two distribution properties place the children on the two axes.',
      data: [
        { label: 'flex-direction', value: 1, color: '#65b2ff' },
        { label: 'justify-content', value: 1, color: '#95ffa4' },
        { label: 'align-items', value: 1, color: '#ffb86c' },
        { label: 'flex', value: 1, color: '#b9a6ff' },
        { label: 'gap', value: 1, color: '#63f2f1' }
      ]
    }
  },

  // The added web chapters ---------------------------------------------
  'lab-chapters-js.js': {
    'grid-template-columns sets the columns': {
      kind: 'bar',
      title: 'The grid properties',
      caption: 'The template defines the tracks and the placement properties put the items into them.',
      data: [
        { label: 'grid-template-columns', value: 1, color: '#65b2ff' },
        { label: 'grid-template-rows', value: 1, color: '#95ffa4' },
        { label: 'grid-area', value: 1, color: '#ffb86c' },
        { label: 'gap', value: 1, color: '#b9a6ff' }
      ]
    },
    'setTimeout runs once, later': {
      kind: 'bar',
      title: 'The timers you will use',
      caption: 'A timeout runs once after a delay and an interval keeps running until you clear it.',
      data: [
        { label: 'setTimeout', value: 1, color: '#65b2ff' },
        { label: 'setInterval', value: 1, color: '#95ffa4' },
        { label: 'clearTimeout', value: 1, color: '#ffb86c' },
        { label: 'clearInterval', value: 1, color: '#b9a6ff' }
      ]
    },
    'Three ways to declare a name': {
      kind: 'bar',
      title: 'The kinds of scope',
      caption: 'A var is function-scoped and a let or const is block-scoped, which is why a loop variable behaves differently.',
      data: [
        { label: 'Global', value: 1, color: '#65b2ff' },
        { label: 'Function', value: 1, color: '#95ffa4' },
        { label: 'Block', value: 1, color: '#ffb86c' },
        { label: 'Module', value: 1, color: '#b9a6ff' }
      ]
    }
  }
};

/**
 * The charts of every track, flattened.
 *
 * A chapter module asks for the charts of its own file, so a track never
 * has to know about another track's material.
 *
 * @param {string} file the chapter module file name
 * @returns {object} a map of material block title to chart
 */
export function chartsFor(file) {
  return COURSE_CHARTS[file] || {};
}
