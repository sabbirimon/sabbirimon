/**
 * Add the tools-on-the-bench chapter to the device support track.
 *
 * Run: node scripts/add-support-chapters.mjs
 */

import fs from 'node:fs';

const url = new URL('../docs/data/lab-track-support.json', import.meta.url);
const payload = JSON.parse(fs.readFileSync(url, 'utf8'));

const TOOLS = 'Device support · The tools on the bench';

function ex(id, brief, mustContain, mustMatch, why, says = {}) {
  const comment = '# ' + brief.split('. ')[0] + '.\n\n';
  return {
    id,
    language: 'python',
    chapter: TOOLS,
    xp: 20,
    brief,
    starter: { html: '', css: '', js: comment },
    mustContain,
    mustMatch,
    origin: 'Original for this site, topic list from the CompTIA A+ tools and networking objectives',
    source: 'aplus#tools',
    says: { ...says, ...Object.fromEntries(mustMatch.map(m => [m, says[m] || 'the required code'])) }
  };
}

const tools = [
  ex(
    'aplus-tools-01-capture-filter',
    'A capture filter narrows what Wireshark records. Write a function `capture_filter` that takes a host address as a string and returns the capture filter string that records traffic to or from that host.',
    ['return'],
    ['def\\s+capture_filter\\s*\\([^)]*\\)\\s*:'],
    'The capture filter keyword is host, followed by the address.',
    { 'def\\s+capture_filter\\s*\\([^)]*\\)\\s*:': 'a function called capture_filter' }
  ),
  ex(
    'aplus-tools-02-arp-filter',
    'ARP maps an IP address to a hardware address on the local segment. Write a function `arp_filter` that returns the Wireshark filter that shows only address resolution traffic.',
    ['return'],
    ['def\\s+arp_filter\\s*\\([^)]*\\)\\s*:'],
    'arp',
    'The filter is the protocol name itself, arp.',
    { 'def\\s+arp_filter\\s*\\([^)]*\\)\\s*:': 'a function called arp_filter' }
  ),
  ex(
    'aplus-tools-03-dhcp-filter',
    'DHCP is how a machine asks for and receives an address. Write a function `dhcp_filter` that returns the Wireshark filter that shows only DHCP traffic.',
    ['return'],
    ['def\\s+dhcp_filter\\s*\\([^)]*\\)\\s*:'],
    'dhcp',
    'The filter is the protocol name itself, dhcp.',
    { 'def\\s+dhcp_filter\\s*\\([^)]*\\)\\s*:': 'a function called dhcp_filter' }
  ),
  ex(
    'aplus-tools-04-dns-filter',
    'DNS turns a name into an address. Write a function `dns_filter` that returns the Wireshark filter that shows only DNS traffic.',
    ['return'],
    ['def\\s+dns_filter\\s*\\([^)]*\\)\\s*:'],
    'dns',
    'The filter is the protocol name itself, dns.',
    { 'def\\s+dns_filter\\s*\\([^)]*\\)\\s*:': 'a function called dns_filter' }
  ),
  ex(
    'aplus-tools-05-self-assigned',
    'A machine that could not reach a DHCP server falls back to an address in the 169.254.0.0 range. Write a function `is_self_assigned` that takes an address as a string and returns True when it starts with 169.254.',
    ['return', 'startswith'],
    ['def\\s+is_self_assigned\\s*\\([^)]*\\)\\s*:'],
    '169.254',
    'The self-assigned range begins with 169.254.',
    { 'def\\s+is_self_assigned\\s*\\([^)]*\\)\\s*:': 'a function called is_self_assigned' }
  ),
  ex(
    'aplus-tools-06-arp-no-reply',
    'An ARP request with no ARP reply means the machine asked and nothing on the segment answered. Write a function `arp_is_unanswered` that takes the number of requests and the number of replies and returns True when there are requests but no replies.',
    ['return', 'and'],
    ['def\\s+arp_is_unanswered\\s*\\([^)]*\\)\\s*:'],
    'requests > 0 and replies == 0',
    'There must be a request for the fault to exist, and no reply for it to be unanswered.',
    { 'def\\s+arp_is_unanswered\\s*\\([^)]*\\)\\s*:': 'a function called arp_is_unanswered' }
  ),
  ex(
    'aplus-tools-07-ipconfig',
    'The fastest way to see the addressing on a machine is the ipconfig command. Write a function `ipconfig_command` that returns the command that shows every adapter and its settings on Windows.',
    ['return'],
    ['def\\s+ipconfig_command\\s*\\([^)]*\\)\\s*:'],
    'ipconfig /all',
    'The /all switch shows the full details of every adapter.',
    { 'def\\s+ipconfig_command\\s*\\([^)]*\\)\\s*:': 'a function called ipconfig_command' }
  ),
  ex(
    'aplus-tools-08-tracert',
    'A traceroute command shows every hop a packet takes. Write a function `traceroute_command` that returns the Windows command that shows the path to a host.',
    ['return'],
    ['def\\s+traceroute_command\\s*\\([^)]*\\)\\s*:'],
    'tracert',
    'The command is spelled tracert on Windows and traceroute on macOS and Linux.',
    { 'def\\s+traceroute_command\\s*\\([^)]*\\)\\s*:': 'a function called traceroute_command' }
  ),
  ex(
    'aplus-tools-09-cpu-z-memory',
    'CPU-Z reports the memory that is actually fitted. Write a function `memory_channel` that takes the channel count read from CPU-Z as a string and returns the number of channels in use.',
    ['return'],
    ['def\\s+memory_channel\\s*\\([^)]*\\)\\s*:'],
    '2',
    'Dual channel means two channels are in use, which is shown in the CPU-Z memory tab.',
    { 'def\\s+memory_channel\\s*\\([^)]*\\)\\s*:': 'a function called memory_channel' }
  ),
  ex(
    'aplus-tools-10-temperature-rise',
    'A cooler that is failing shows as a large temperature rise under load. Write a function `temperature_rise` that takes the idle and load temperatures and returns the difference between them.',
    ['return'],
    ['def\\s+temperature_rise\\s*\\([^)]*\\)\\s*:'],
    'load - idle',
    'The rise is the load temperature minus the idle temperature.',
    { 'def\\s+temperature_rise\\s*\\([^)]*\\)\\s*:': 'a function called temperature_rise' }
  ),
  ex(
    'aplus-tools-11-bootable-usb',
    'A bootable rescue USB carries the operating system image, the memory test and the imaging tool. Write a function `rescue_tools` that returns the name of the memory test carried on the stick.',
    ['return'],
    ['def\\s+rescue_tools\\s*\\([^)]*\\)\\s*:'],
    'Memtest86',
    'Memtest86 is the memory test that runs from the stick.',
    { 'def\\s+rescue_tools\\s*\\([^)]*\\)\\s*:': 'a function called rescue_tools' }
  ),
  ex(
    'aplus-tools-12-crystaldiskinfo',
    'A drive reports its own health through the S.M.A.R.T. data. Write a function `health_tool` that returns the name of the tool that reads those records.',
    ['return'],
    ['def\\s+health_tool\\s*\\([^)]*\\)\\s*:'],
    'CrystalDiskInfo',
    'CrystalDiskInfo reads the S.M.A.R.T. attributes and shows the drive health.',
    { 'def\\s+health_tool\\s*\\([^)]*\\)\\s*:': 'a function called health_tool' }
  ),
  ex(
    'aplus-tools-13-multimeter-rails',
    'A power supply test means reading each rail. Write a function `rail_reading` that takes the 12 volt rail reading and returns True when it is within 10 percent of 12.',
    ['return', 'and'],
    ['def\\s+rail_reading\\s*\\([^)]*\\)\\s*:'],
    '10.8 <= reading <= 13.2',
    'Ten percent of 12 is 1.2, so the reading must lie between 10.8 and 13.2.',
    { 'def\\s+rail_reading\\s*\\([^)]*\\)\\s*:': 'a function called rail_reading' }
  ),
  ex(
    'aplus-tools-14-cable-tester',
    'A cable tester finds a broken run in a patch lead. Write a function `cable_is_good` that takes the tester result as a string and returns True when it reads OK.',
    ['return'],
    ['def\\s+cable_is_good\\s*\\([^)]*\\)\\s*:'],
    'OK',
    'A tester reports OK when every wire is continuous end to end.',
    { 'def\\s+cable_is_good\\s*\\([^)]*\\)\\s*:': 'a function called cable_is_good' }
  ),
  ex(
    'aplus-tools-15-fact-not-guess',
    'The tools turn a guess into a fact. Write a function `is_fact` that takes a diagnosis as a string and returns True when it names a measurement rather than a part.',
    ['return', 'and'],
    ['def\\s+is_fact\\s*\\([^)]*\\)\\s*:'],
    'reads',
    'A fact names what was measured, such as the reading a supply gave, rather than naming a part.',
    { 'def\\s+is_fact\\s*\\([^)]*\\)\\s*:': 'a function called is_fact' }
  )
];

const existing = new Set(payload.exercises.map(e => e.id));
const added = tools.filter(e => !existing.has(e.id));
payload.exercises = [...payload.exercises, ...added];

fs.writeFileSync(url, JSON.stringify(payload, null, 2) + '\n');
console.log('added ' + added.length + ' exercises, track now holds ' + payload.exercises.length);
