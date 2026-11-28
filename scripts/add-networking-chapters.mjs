/**
 * Add the Packet Tracer / Wireshark and IPv6 chapters to the networking
 * track data file.
 *
 * Run: node scripts/add-networking-chapters.mjs
 */

import fs from 'node:fs';

const url = new URL('../docs/data/lab-track-networking.json', import.meta.url);
const payload = JSON.parse(fs.readFileSync(url, 'utf8'));

const TOOLS = 'Networking · Packet Tracer and Wireshark';
const IPV6 = 'Networking · IPv6';

/**
 * A Python exercise.
 *
 * The lab checks the answer as Python, so the rules name a function and
 * the expected text. `says` gives each rule a plain-English name for the
 * feedback panel.
 */
function ex(id, chapter, brief, mustContain, mustMatch, answer, why, says = {}) {
  const comment = '# ' + brief.split('. ')[0] + '.\n\n';
  return {
    id,
    language: 'python',
    chapter,
    xp: 20,
    brief,
    starter: { html: '', css: '', js: comment },
    mustContain,
    mustMatch,
    origin: 'Original for this site, topic list from the CCNA 200-301 packet capture and network troubleshooting objectives',
    source: 'ccna#packet-tracer-wireshark',
    says: { ...says, ...Object.fromEntries(mustMatch.map(m => [m, says[m] || 'the required code'])) }
  };
}

const tools = [
  ex(
    'ccna-tools-01-capture-filter',
    TOOLS,
    'A capture filter narrows what Wireshark records. Write a function `capture_filter` that takes a host address as a string and returns the capture filter string that records traffic to or from that host.',
    ['return'],
    ['def\\s+capture_filter\\s*\\([^)]*\\)\\s*:'],
    'host 192.0.2.10',
    'The capture filter keyword is host, followed by the address.',
    { 'def\\s+capture_filter\\s*\\([^)]*\\)\\s*:': 'a function called capture_filter' }
  ),
  ex(
    'ccna-tools-02-display-filter',
    TOOLS,
    'A display filter narrows what is shown after the capture. Write a function `display_filter` that takes a host address and returns the display filter that shows every packet where that address is either the source or the destination.',
    ['return', 'ip.addr'],
    ['def\\s+display_filter\\s*\\([^)]*\\)\\s*:'],
    'ip.addr == 192.0.2.10',
    'The display filter field is ip.addr, and the == operator matches either end of the packet.',
    { 'def\\s+display_filter\\s*\\([^)]*\\)\\s*:': 'a function called display_filter' }
  ),
  ex(
    'ccna-tools-03-tcp-port-filter',
    TOOLS,
    'HTTPS traffic runs on TCP port 443. Write a function `https_filter` that returns the display filter string that shows only traffic to or from that port.',
    ['return', 'tcp.port'],
    ['def\\s+https_filter\\s*\\([^)]*\\)\\s*:'],
    'tcp.port == 443',
    'The port field is tcp.port and the equality operator compares it with the number.',
    { 'def\\s+https_filter\\s*\\([^)]*\\)\\s*:': 'a function called https_filter' }
  ),
  ex(
    'ccna-tools-04-tcp-handshake',
    TOOLS,
    'A TCP connection starts with a SYN that has no ACK flag set. Write a function `is_connection_start` that takes the flags of a packet and returns True when the SYN flag is set and the ACK flag is not.',
    ['return', 'and'],
    ['def\\s+is_connection_start\\s*\\([^)]*\\)\\s*:'],
    'tcp.flags.syn == 1 && tcp.flags.ack == 0',
    'A connection starts with SYN alone; the answer comes with SYN and ACK together.',
    { 'def\\s+is_connection_start\\s*\\([^)]*\\)\\s*:': 'a function called is_connection_start' }
  ),
  ex(
    'ccna-tools-05-dns-transaction',
    TOOLS,
    'A DNS query and its reply carry the same transaction id, which is how they are paired. Write a function `same_transaction` that takes two transaction ids and returns True when they match.',
    ['return'],
    ['def\\s+same_transaction\\s*\\([^)]*\\)\\s*:'],
    'A query and its answer share a transaction id',
    'The reply carries the id of the query, so they match when the two ids are equal.',
    { 'def\\s+same_transaction\\s*\\([^)]*\\)\\s*:': 'a function called same_transaction' }
  ),
  ex(
    'ccna-tools-06-nxdomain',
    TOOLS,
    'A DNS answer of NXDOMAIN means the name does not exist, which is a different fault from no answer at all. Write a function `is_nxdomain` that takes an answer code as a string and returns True when the code is NXDOMAIN.',
    ['return'],
    ['def\\s+is_nxdomain\\s*\\([^)]*\\)\\s*:'],
    'NXDOMAIN',
    'The code is the literal string NXDOMAIN.',
    { 'def\\s+is_nxdomain\\s*\\([^)]*\\)\\s*:': 'a function called is_nxdomain' }
  ),
  ex(
    'ccna-tools-07-packet-tracer-interface',
    TOOLS,
    'A router interface that has been configured but never brought up stays administratively down until you type no shutdown. Write a function `interface_is_up` that takes the interface state as a string and returns True when it reads up.',
    ['return'],
    ['def\\s+interface_is_up\\s*\\([^)]*\\)\\s*:'],
    'up',
    'The state column reads up when the interface is administratively enabled and the line protocol is up.',
    { 'def\\s+interface_is_up\\s*\\([^)]*\\)\\s*:': 'a function called interface_is_up' }
  ),
  ex(
    'ccna-tools-08-three-panes',
    TOOLS,
    'Wireshark shows a packet in three panes: the list of packets, the decoded fields and the raw bytes. Write a function `pane_order` that returns the three pane names in the order they are stacked.',
    ['return'],
    ['def\\s+pane_order\\s*\\([^)]*\\)\\s*:'],
    'packet list, decoded fields, bytes',
    'The list is on top, the decoded fields are in the middle and the bytes are at the bottom.',
    { 'def\\s+pane_order\\s*\\([^)]*\\)\\s*:': 'a function called pane_order' }
  ),
  ex(
    'ccna-tools-09-follow-stream',
    TOOLS,
    'Following a TCP stream shows one conversation as plain text. Write a function `conversation_text` that returns the name of the Wireshark menu item that follows a TCP stream.',
    ['return'],
    ['def\\s+conversation_text\\s*\\([^)]*\\)\\s*:'],
    'Follow TCP Stream',
    'The item is called Follow TCP Stream and it is on the right-click menu.',
    { 'def\\s+conversation_text\\s*\\([^)]*\\)\\s*:': 'a function called conversation_text' }
  ),
  ex(
    'ccna-tools-10-server-side-capture',
    TOOLS,
    'When the client works and the server does not, the capture has to come from the server side. Write a function `capture_side` that takes the symptom as a string and returns the word server when the server is at fault.',
    ['return'],
    ['def\\s+capture_side\\s*\\([^)]*\\)\\s*:'],
    'server',
    'The capture belongs on the machine whose behaviour is in doubt, which is the server.',
    { 'def\\s+capture_side\\s*\\([^)]*\\)\\s*:': 'a function called capture_side' }
  )
];

const ipv6 = [
  ex(
    'ccna-ipv6-01-shorten',
    IPV6,
    'An IPv6 address is written as eight groups of four hexadecimal digits, and leading zeros inside a group can be dropped. Write a function `shorten_group` that takes a four-character group such as 0db8 and returns it without its leading zeros.',
    ['return', 'lstrip'],
    ['def\\s+shorten_group\\s*\\([^)]*\\)\\s*:'],
    'db8',
    'A group is shortened by removing the leading zeros, and lstrip does exactly that.',
    { 'def\\s+shorten_group\\s*\\([^)]*\\)\\s*:': 'a function called shorten_group' }
  ),
  ex(
    'ccna-ipv6-02-compress',
    IPV6,
    'One run of zero groups in an IPv6 address can be replaced with a double colon, but only once. Write a function `compress_address` that takes a full address and returns it with its longest run of zero groups replaced by a double colon.',
    ['return'],
    ['def\\s+compress_address\\s*\\([^)]*\\)\\s*:'],
    '::',
    'The double colon is the shorthand for a run of zero groups, and it may appear only once.',
    { 'def\\s+compress_address\\s*\\([^)]*\\)\\s*:': 'a function called compress_address' }
  ),
  ex(
    'ccna-ipv6-03-colon-count',
    IPV6,
    'A full IPv6 address has eight groups separated by seven colons. Write a function `group_count` that takes an address and returns the number of groups it holds.',
    ['return'],
    ['def\\s+group_count\\s*\\([^)]*\\)\\s*:'],
    '8',
    'An IPv6 address is 128 bits, which is eight groups of 16 bits.',
    { 'def\\s+group_count\\s*\\([^)]*\\)\\s*:': 'a function called group_count' }
  ),
  ex(
    'ccna-ipv6-04-host-bits',
    IPV6,
    'A /64 subnet leaves 64 bits for the interface identifier. Write a function `host_bits` that takes a prefix length and returns the number of bits left for host addresses.',
    ['return'],
    ['def\\s+host_bits\\s*\\([^)]*\\)\\s*:'],
    '128 - prefix',
    'The address is 128 bits, so the host bits are the prefix length taken away from 128.',
    { 'def\\s+host_bits\\s*\\([^)]*\\)\\s*:': 'a function called host_bits' }
  ),
  ex(
    'ccna-ipv6-05-link-local',
    IPV6,
    'Every IPv6 interface makes a link-local address for itself. Write a function `is_link_local` that takes an address as a string and returns True when it starts with fe80.',
    ['return', 'startswith'],
    ['def\\s+is_link_local\\s*\\([^)]*\\)\\s*:'],
    'fe80::/10',
    'The link-local range is fe80::/10, so the address begins with fe80.',
    { 'def\\s+is_link_local\\s*\\([^)]*\\)\\s*:': 'a function called is_link_local' }
  ),
  ex(
    'ccna-ipv6-06-unique-local',
    IPV6,
    'Unique local addresses are the private range of IPv6. Write a function `is_unique_local` that takes an address and returns True when it starts with fc00 or fd00.',
    ['return', 'or'],
    ['def\\s+is_unique_local\\s*\\([^)]*\\)\\s*:'],
    'fc00::/7',
    'The unique local range covers fc00::/7, which begins with fc or fd.',
    { 'def\\s+is_unique_local\\s*\\([^)]*\\)\\s*:': 'a function called is_unique_local' }
  ),
  ex(
    'ccna-ipv6-07-global-unicast',
    IPV6,
    'A global unicast address is the public range of IPv6 and begins with 2000. Write a function `is_global_unicast` that takes an address and returns True when it starts with 2000.',
    ['return', 'startswith'],
    ['def\\s+is_global_unicast\\s*\\([^)]*\\)\\s*:'],
    '2000::/3',
    'The global unicast range is 2000::/3, so the address begins with 2 in the first hex digit.',
    { 'def\\s+is_global_unicast\\s*\\([^)]*\\)\\s*:': 'a function called is_global_unicast' }
  ),
  ex(
    'ccna-ipv6-08-loopback',
    IPV6,
    'The IPv6 loopback address is the equivalent of 127.0.0.1 in IPv4. Write a function `loopback_address` that returns the IPv6 loopback address.',
    ['return'],
    ['def\\s+loopback_address\\s*\\([^)]*\\)\\s*:'],
    '::1',
    'The loopback address is ::1, which is the all-zero address with a one in the last group.',
    { 'def\\s+loopback_address\\s*\\([^)]*\\)\\s*:': 'a function called loopback_address' }
  ),
  ex(
    'ccna-ipv6-09-multicast',
    IPV6,
    'The all-nodes multicast address reaches every node on the link. Write a function `all_nodes_address` that returns the IPv6 all-nodes multicast address.',
    ['return'],
    ['def\\s+all_nodes_address\\s*\\([^)]*\\)\\s*:'],
    'ff02::1',
    'The all-nodes address is ff02::1, in the link-local multicast range.',
    { 'def\\s+all_nodes_address\\s*\\([^)]*\\)\\s*:': 'a function called all_nodes_address' }
  ),
  ex(
    'ccna-ipv6-10-prefix-advertisement',
    IPV6,
    'For a host to build its own address with SLAAC, the router must advertise the prefix. Write a function `slaac_command` that returns the interface command that advertises the prefix.',
    ['return', 'prefix-advertisement'],
    ['def\\s+slaac_command\\s*\\([^)]*\\)\\s*:'],
    'ipv6 nd prefix-advertisement',
    'The command is ipv6 nd prefix-advertisement, given in interface configuration mode.',
    { 'def\\s+slaac_command\\s*\\([^)]*\\)\\s*:': 'a function called slaac_command' }
  ),
  ex(
    'ccna-ipv6-11-unicast-routing',
    IPV6,
    'Routing IPv6 needs to be turned on before a router will forward packets. Write a function `enable_ipv6_routing` that returns the global configuration command that enables it.',
    ['return', 'ipv6 unicast-routing'],
    ['def\\s+enable_ipv6_routing\\s*\\([^)]*\\)\\s*:'],
    'ipv6 unicast-routing',
    'The command is ipv6 unicast-routing.',
    { 'def\\s+enable_ipv6_routing\\s*\\([^)]*\\)\\s*:': 'a function called enable_ipv6_routing' }
  ),
  ex(
    'ccna-ipv6-12-ospfv3',
    IPV6,
    'OSPF for IPv6 is a separate protocol called OSPFv3. Write a function `ipv6_ospf_process` that returns the global command that starts an OSPFv3 process with process id 1.',
    ['return', 'router ospfv3'],
    ['def\\s+ipv6_ospf_process\\s*\\([^)]*\\)\\s*:'],
    'router ospfv3 1',
    'The process is started with router ospfv3 followed by the process id.',
    { 'def\\s+ipv6_ospf_process\\s*\\([^)]*\\)\\s*:': 'a function called ipv6_ospf_process' }
  ),
  ex(
    'ccna-ipv6-13-static-route',
    IPV6,
    'A static IPv6 route is written with the ipv6 keyword. Write a function `static_route` that takes a destination prefix and a next hop address and returns the static route command for them.',
    ['return', 'ipv6 route'],
    ['def\\s+static_route\\s*\\([^)]*\\)\\s*:'],
    'ipv6 route 2001:db8:2::/64 2001:db8:1::2',
    'The command is ipv6 route, then the destination prefix, then the next hop address.',
    { 'def\\s+static_route\\s*\\([^)]*\\)\\s*:': 'a function called static_route' }
  ),
  ex(
    'ccna-ipv6-14-neighbour-discovery',
    IPV6,
    'Neighbour discovery replaces ARP in IPv6. Write a function `nd_replaces` that returns the IPv4 protocol that neighbour discovery replaces.',
    ['return'],
    ['def\\s+nd_replaces\\s*\\([^)]*\\)\\s*:'],
    'ARP',
    'ARP is how IPv4 maps an address to a hardware address, and neighbour discovery does the same job in IPv6.',
    { 'def\\s+nd_replaces\\s*\\([^)]*\\)\\s*:': 'a function called nd_replaces' }
  ),
  ex(
    'ccna-ipv6-15-icmpv6-required',
    IPV6,
    'ICMPv6 carries the neighbour discovery messages that IPv6 depends on. Write a function `icmpv6_optional` that returns False, because ICMPv6 cannot be filtered away the way other protocols are.',
    ['return', 'False'],
    ['def\\s+icmpv6_optional\\s*\\([^)]*\\)\\s*:'],
    'False',
    'ICMPv6 is not optional in IPv6, so the answer is False.',
    { 'def\\s+icmpv6_optional\\s*\\([^)]*\\)\\s*:': 'a function called icmpv6_optional' }
  ),
  ex(
    'ccna-ipv6-16-nat64',
    IPV6,
    'A NAT64 translator lets an IPv6-only host reach an IPv4-only server. Write a function `transition_mechanism` that returns the name of that translation technology.',
    ['return'],
    ['def\\s+transition_mechanism\\s*\\([^)]*\\)\\s*:'],
    'NAT64',
    'NAT64 translates between IPv6 and IPv4, and DNS64 supplies the address for names that have no IPv6 record.',
    { 'def\\s+transition_mechanism\\s*\\([^)]*\\)\\s*:': 'a function called transition_mechanism' }
  ),
  ex(
    'ccna-ipv6-17-no-nat',
    IPV6,
    'IPv6 hosts normally have a globally routable address, so NAT is not needed to hide them. Write a function `needs_nat` that returns False for the IPv6 case.',
    ['return', 'False'],
    ['def\\s+needs_nat\\s*\\([^)]*\\)\\s*:'],
    'False',
    'The address is globally routable, so there is nothing for NAT to hide.',
    { 'def\\s+needs_nat\\s*\\([^)]*\\)\\s*:': 'a function called needs_nat' }
  ),
  ex(
    'ccna-ipv6-18-eui64',
    IPV6,
    'A router can build the interface identifier from the hardware address using the modified EUI-64 format. Write a function `eui64_command` that returns the interface command that asks for it.',
    ['return', 'eui-64'],
    ['def\\s+eui64_command\\s*\\([^)]*\\)\\s*:'],
    'ipv6 address eui-64 2001:db8:1::/64',
    'The keyword is eui-64, given after the prefix.',
    { 'def\\s+eui64_command\\s*\\([^)]*\\)\\s*:': 'a function called eui64_command' }
  ),
  ex(
    'ccna-ipv6-19-dual-stack',
    IPV6,
    'A dual stack host has both an IPv4 and an IPv6 address. Write a function `is_dual_stack` that takes a list of addresses and returns True when it holds one of each family.',
    ['return', 'and'],
    ['def\\s+is_dual_stack\\s*\\([^)]*\\)\\s*:'],
    'True',
    'A dual stack host carries both an IPv4 and an IPv6 address at the same time.',
    { 'def\\s+is_dual_stack\\s*\\([^)]*\\)\\s*:': 'a function called is_dual_stack' }
  ),
  ex(
    'ccna-ipv6-20-privacy-address',
    IPV6,
    'IPv6 hosts also hold a temporary address for privacy, marked as temporary on the interface. Write a function `has_temporary_address` that takes the interface lines as a list and returns True when one of them is marked temporary.',
    ['return', 'temporary'],
    ['def\\s+has_temporary_address\\s*\\([^)]*\\)\\s*:'],
    'temporary',
    'The interface marks the temporary address with the word temporary.',
    { 'def\\s+has_temporary_address\\s*\\([^)]*\\)\\s*:': 'a function called has_temporary_address' }
  )
];

// The new chapters go at the end of the track, after troubleshooting,
// because they are the practical tools that tie the course together.
const existing = new Set(payload.exercises.map(e => e.id));
const added = [...tools, ...ipv6].filter(e => !existing.has(e.id));
payload.exercises = [...payload.exercises, ...added];

fs.writeFileSync(url, JSON.stringify(payload, null, 2) + '\n');
console.log('added ' + added.length + ' exercises, track now holds ' + payload.exercises.length);
