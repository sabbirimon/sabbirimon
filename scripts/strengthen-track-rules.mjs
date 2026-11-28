/**
 * Strengthen the new exercise rules.
 *
 * A rule that only asks for the word "return" and the function name
 * accepts an answer that does not carry the value the task asks for,
 * so the literal the answer must contain is named as a rule too.
 *
 * Run: node scripts/strengthen-track-rules.mjs
 */

import fs from 'node:fs';

const TRACKS = [
  {
    file: new URL('../docs/data/lab-track-networking.json', import.meta.url),
    rules: {
      'ccna-tools-01-capture-filter': ['host '],
      'ccna-tools-02-display-filter': ['ip.addr'],
      'ccna-tools-03-tcp-port-filter': ['tcp.port', '443'],
      'ccna-tools-04-tcp-handshake': ['tcp.flags.syn', 'tcp.flags.ack'],
      'ccna-tools-05-dns-transaction': ['transaction'],
      'ccna-tools-06-nxdomain': ['NXDOMAIN'],
      'ccna-tools-07-packet-tracer-interface': ['up'],
      'ccna-tools-08-three-panes': ['bytes'],
      'ccna-tools-09-follow-stream': ['Follow TCP Stream'],
      'ccna-tools-10-server-side-capture': ['server'],
      'ccna-ipv6-01-shorten': ['lstrip'],
      'ccna-ipv6-02-compress': ['::'],
      'ccna-ipv6-03-colon-count': ['8'],
      'ccna-ipv6-04-host-bits': ['128'],
      'ccna-ipv6-05-link-local': ['fe80'],
      'ccna-ipv6-06-unique-local': ['fc00', 'fd00'],
      'ccna-ipv6-07-global-unicast': ['2000'],
      'ccna-ipv6-08-loopback': ['::1'],
      'ccna-ipv6-09-multicast': ['ff02::1'],
      'ccna-ipv6-10-prefix-advertisement': ['ipv6 nd prefix-advertisement'],
      'ccna-ipv6-11-unicast-routing': ['ipv6 unicast-routing'],
      'ccna-ipv6-12-ospfv3': ['router ospfv3'],
      'ccna-ipv6-13-static-route': ['ipv6 route'],
      'ccna-ipv6-14-neighbour-discovery': ['ARP'],
      'ccna-ipv6-15-icmpv6-required': ['False'],
      'ccna-ipv6-16-nat64': ['NAT64'],
      'ccna-ipv6-17-no-nat': ['False'],
      'ccna-ipv6-18-eui64': ['eui-64'],
      'ccna-ipv6-19-dual-stack': ['and'],
      'ccna-ipv6-20-privacy-address': ['temporary']
    }
  },
  {
    file: new URL('../docs/data/lab-track-support.json', import.meta.url),
    rules: {
      'aplus-tools-01-capture-filter': ['host '],
      'aplus-tools-02-arp-filter': ['arp'],
      'aplus-tools-03-dhcp-filter': ['dhcp'],
      'aplus-tools-04-dns-filter': ['dns'],
      'aplus-tools-05-self-assigned': ['169.254'],
      'aplus-tools-06-arp-no-reply': ['and'],
      'aplus-tools-07-ipconfig': ['ipconfig'],
      'aplus-tools-08-tracert': ['tracert'],
      'aplus-tools-09-cpu-z-memory': ['2'],
      'aplus-tools-10-temperature-rise': ['-'],
      'aplus-tools-11-bootable-usb': ['Memtest86'],
      'aplus-tools-12-crystaldiskinfo': ['CrystalDiskInfo'],
      'aplus-tools-13-multimeter-rails': ['10.8', '13.2'],
      'aplus-tools-14-cable-tester': ['OK'],
      'aplus-tools-15-fact-not-guess': ['reads']
    }
  }
];

for (const track of TRACKS) {
  const payload = JSON.parse(fs.readFileSync(track.file, 'utf8'));
  let changed = 0;
  for (const exercise of payload.exercises) {
    const words = track.rules[exercise.id];
    if (!words) continue;
    exercise.mustContain = [...new Set([...(exercise.mustContain || []), ...words])];
    // A rule that names a literal is shown with that literal, so the
    // feedback names the thing that is missing.
    exercise.says = exercise.says || {};
    for (const word of words) {
      if (!exercise.says[word]) exercise.says[word] = word;
    }
    changed++;
  }
  fs.writeFileSync(track.file, JSON.stringify(payload, null, 2) + '\n');
  console.log('strengthened ' + changed + ' exercises in ' + track.file.pathname.split('/').pop());
}
