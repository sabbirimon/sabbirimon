/**
 * The CCNA 200-301 exam blueprint, in both of its live versions.
 *
 * Cisco has published two live blueprints for the same exam. The v1.1
 * blueprint has six domains and is the one you can sit until the second
 * of February 2027. The v2.0 blueprint has five domains and can be sat
 * from the third of February 2027.
 *
 * Every chapter and every exercise in this track carries the objective
 * it belongs to in both versions, so the course keeps working after the
 * cutover without having to be rewritten. The v1.1 number is the one
 * shown, because that is the exam you can sit today, and the v2.0
 * number is shown beside it.
 *
 * The source documents are the PDFs Cisco publishes on its learning
 * content site:
 *
 *   v1.1  https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf
 *   v2.0  https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301_CCNA_v2.0_Exam_Topics_PDF.pdf
 */

/**
 * The date the last v1.1 exam can be sat, and the day the first v2.0
 * exam can be sat.
 */
export const BLUEPRINT_TIMELINE = {
  lastV11: 'February 2, 2027',
  firstV20: 'February 3, 2027',
  notice:
    'Cisco has published a second blueprint for the 200-301. The last exam against v1.1 can be sat on February 2, 2027, and the first against v2.0 can be sat on February 3, 2027. Everything in this course is tagged with both, so nothing here becomes wrong on that date.'
};

/**
 * The domains of the v1.1 blueprint, with the weight of each one.
 *
 * @type {Record<string, {name: string, weight: number}>}
 */
export const V11_DOMAINS = {
  '1': { name: 'Network Fundamentals', weight: 20 },
  '2': { name: 'Network Access', weight: 20 },
  '3': { name: 'IP Connectivity', weight: 25 },
  '4': { name: 'IP Services', weight: 10 },
  '5': { name: 'Security Fundamentals', weight: 15 },
  '6': { name: 'Automation and Programmability', weight: 10 }
};

/**
 * The domains of the v2.0 blueprint, with the weight of each one.
 *
 * @type {Record<string, {name: string, weight: number}>}
 */
export const V20_DOMAINS = {
  '1': { name: 'Network Infrastructure and Connectivity', weight: 25 },
  '2': { name: 'Switching and Network Access', weight: 25 },
  '3': { name: 'IP Routing', weight: 20 },
  '4': { name: 'Network Services and Security', weight: 20 },
  '5': { name: 'AI, Network Operations and Management', weight: 10 }
};

/**
 * What each chapter of the course covers, in both blueprints.
 *
 * The key is the chapter name, the same name the workbench uses. Each
 * entry names the objective in v1.1 and the objective in v2.0, and says
 * what the v2.0 blueprint does with the material.
 *
 * @type {Record<string, {v11: string, v20: string, note?: string}>}
 */
export const CHAPTER_BLUEPRINT = {
  'Networking · The protocol stack': {
    v11: '1.1',
    v20: '1.1',
    note: 'v2.0 keeps the layering inside Network Infrastructure and Connectivity and drops the standalone theory domain.'
  },
  'Networking · IP addressing': {
    v11: '1.2, 1.3',
    v20: '1.3',
    note: 'v2.0 moves address configuration troubleshooting into its own objective and adds IPv6 prefix sizing.'
  },
  'Networking · Routing': {
    v11: '3.1, 3.2',
    v20: '3.1, 3.2',
    note: 'The same material, moved into the IP Routing domain.'
  },
  'Networking · Switching': {
    v11: '2.1, 2.2, 2.3',
    v20: '2.1, 2.2, 2.3',
    note: 'The same material, moved into Switching and Network Access.'
  },
  'Networking · Network services': {
    v11: '4.1, 4.2, 4.3',
    v20: '4.1, 4.3',
    note: 'v2.0 drops NTP configuration as a named objective and keeps DHCP, DNS and NAT.'
  },
  'Networking · Security': {
    v11: '6.1, 6.2, 6.3',
    v20: '4.4, 4.5',
    note: 'v2.0 moves access control and device security into Network Services and Security, and adds RA guard.'
  },
  'Networking · Security · Security': {
    v11: '5.1, 5.2, 5.3',
    v20: '4.6',
    note: 'The web security material moves into Network Services and Security, and v2.0 drops the security-program elements and the threat definitions.'
  },
  'Networking · Wireless': {
    v11: '2.4',
    v20: '1.5',
    note: 'v2.0 adds the wireless band, channel, RF and interference objectives, and drops wireless GUI configuration.'
  },
  'Networking · Troubleshooting': {
    v11: '3.3, 2.4',
    v20: '1.3, 1.7',
    note: 'v2.0 splits troubleshooting across IPv4 address configuration and DHCPv4 relay troubleshooting.'
  },
  'Networking · Packet Tracer and Wireshark': {
    v11: '2.4',
    v20: '1.2, 1.5',
    note: 'v2.0 adds hypervisors, virtual machines and containers, and the wireless RF objectives.'
  },
  'Networking · IPv6': {
    v11: '1.3, 3.2',
    v20: '1.4, 3.2',
    note: 'v2.0 adds IPv6 prefix sizing and modified EUI-64 troubleshooting as a named objective.'
  },
  'Networking · The February 2027 blueprint': {
    v11: 'all',
    v20: 'all',
    note: 'This chapter is about the difference between the two blueprints, so it belongs to both of them.'
  },
  'Networking · Containerlab': {
    v11: '6.2',
    v20: '5.2',
    note: 'v2.0 folds container work into AI, Network Operations and Management.'
  },
  'Networking · AWS VPC': {
    v11: '3.1, 3.2, 2.3',
    v20: '1.1, 3.1, 2.3',
    note: 'v2.0 folds the VPC material into Network Infrastructure and Connectivity, because the same routing and subnetting ideas are examined on the AWS console.'
  }
};

/**
 * The objective each exercise belongs to, in both blueprints.
 *
 * The key is the exercise id. The value names the v1.1 objective and
 * the v2.0 objective, and says what changed when the two are not the
 * same thing.
 *
 * @type {Record<string, {v11: string, v20: string, note?: string}>}
 */
export const EXERCISE_BLUEPRINT = {
  // The protocol stack.
  'ccna-layers-01-osi': { v11: '1.1.a', v20: '1.1.a' },
  'ccna-layers-02-tcpip': { v11: '1.1.b', v20: '1.1.b' },
  'ccna-layers-03-encapsulation': { v11: '1.1.c', v20: '1.1.c' },
  'ccna-layers-04-port-vs-socket': { v11: '1.1.d', v20: '1.1.d' },

  // IP addressing.
  'ccna-ip-01-classful': { v11: '1.2.a', v20: '1.3.a' },
  'ccna-ip-02-network-broadcast': { v11: '1.2.b', v20: '1.3.b' },
  'ccna-ip-03-broadcast': { v11: '1.2.c', v20: '1.3.c' },
  'ccna-ip-04-usable-hosts': { v11: '1.2.d', v20: '1.3.d' },
  'ccna-ip-05-subnet-mask': { v11: '1.3.a', v20: '1.3.e' },
  'ccna-ip-06-divide': { v11: '1.3.b', v20: '1.3.f' },
  'ccna-ip-07-private-ranges': { v11: '1.4.a', v20: '1.3.g' },
  'ccna-ip-08-loopback': { v11: '1.4.b', v20: '1.3.h' },
  'ccna-ip-09-public-private': { v11: '1.4.c', v20: '1.3.i' },
  'ccna-ip-10-ipv6-short': { v11: '1.3.b', v20: '1.4.a' },

  // Routing.
  'ccna-routing-01-longest-prefix': { v11: '3.1.a', v20: '3.1.a' },
  'ccna-routing-02-static-route': { v11: '3.2.a', v20: '3.2.a' },
  'ccna-routing-03-default-route': { v11: '3.2.b', v20: '3.2.b' },
  'ccna-routing-04-administrative-distance': { v11: '3.2.c', v20: '3.2.c' },
  'ccna-routing-05-ospf-area': { v11: '3.2.d', v20: '3.2.d' },
  'ccna-routing-06-neighbor-state': { v11: '3.2.e', v20: '3.2.e' },
  'ccna-routing-07-bgp-as': { v11: '3.2.f', v20: '3.2.f' },
  'ccna-routing-08-eigrp-mask': { v11: '3.1.b', v20: '3.1.b' },
  'ccna-routing-09-metric': { v11: '3.2.g', v20: '3.2.g' },
  'ccna-routing-10-forwarding-table': { v11: '3.1.c', v20: '3.1.c' },

  // Switching.
  'ccna-switching-01-vlan-range': { v11: '2.1.a', v20: '2.1.a' },
  'ccna-switching-02-access-trunk': { v11: '2.1.b', v20: '2.1.b' },
  'ccna-switching-03-vlan-database': { v11: '2.1.c', v20: '2.1.c' },
  'ccna-switching-04-stp-root': { v11: '2.2.a', v20: '2.2.a' },
  'ccna-switching-05-stp-cost': { v11: '2.2.b', v20: '2.2.b' },
  'ccna-switching-06-etherchannel': { v11: '2.2.c', v20: '2.2.c' },
  'ccna-switching-07-mac-table': { v11: '2.3.a', v20: '2.3.a' },
  'ccna-switching-08-arp-table': { v11: '2.3.b', v20: '2.3.b' },
  'ccna-switching-09-port-security': { v11: '2.4.a', v20: '2.4.a' },
  'ccna-switching-10-stp-convergence': { v11: '2.2.d', v20: '2.2.d' },

  // Network services.
  'ccna-services-01-dhcp-discover': { v11: '4.1.a', v20: '4.1.a' },
  'ccna-services-02-dns-record': { v11: '4.2.a', v20: '4.3.a' },
  'ccna-services-03-dns-record-types': { v11: '4.2.b', v20: '4.4.a', note: 'v2.0 names DNS record types as an objective of its own.' },
  'ccna-services-04-nat': { v11: '4.3.a', v20: '4.1.b' },
  'ccna-services-05-nat-table': { v11: '4.3.b', v20: '4.1.c' },
  'ccna-services-06-port-forwarding': { v11: '4.3.c', v20: '4.1.d' },
  'ccna-services-07-dns-resolution': { v11: '4.2.c', v20: '4.3.b' },
  'ccna-services-08-cdp': { v11: '2.7.a', v20: '2.5.a' },
  'ccna-services-09-service-port': { v11: '1.1.e', v20: '1.1.e' },
  'ccna-services-10-load-balancer': { v11: '4.4.a', v20: '4.5.a' },

  // Security.
  'ccna-security-01-acl-action': { v11: '6.1.a', v20: '4.4.b' },
  'ccna-security-02-standard-extended': { v11: '6.1.b', v20: '4.4.c' },
  'ccna-security-03-wildcard': { v11: '6.1.c', v20: '4.4.d' },
  'ccna-security-04-ssh-telnet': { v11: '6.3.a', v20: '4.6.a' },
  'ccna-security-05-vty': { v11: '6.3.b', v20: '4.6.b' },
  'ccna-security-06-portfast': { v11: '2.4.b', v20: '2.4.b' },
  'ccna-security-07-dhcp-snooping': { v11: '2.4.c', v20: '2.4.c' },
  'ccna-security-08-password-policy': { v11: '6.3.c', v20: '4.6.c' },
  'ccna-security-09-wlan-security': { v11: '5.3.a', v20: '4.7.a' },
  'ccna-security-10-ios-security': { v11: '6.3.d', v20: '4.6.d' },

  // Wireless.
  'ccna-wireless-01-ssid': { v11: '2.4.a', v20: '1.5.a' },
  'ccna-wireless-02-channels': { v11: '2.4.b', v20: '1.5.b' },
  'ccna-wireless-03-signal': { v11: '2.4.c', v20: '1.5.c' },
  'ccna-wireless-04-bandwidth': { v11: '2.4.d', v20: '1.5.d' },
  'ccna-wireless-05-site-survey': { v11: '2.4.e', v20: '1.5.e' },

  // Troubleshooting.
  'ccna-troubleshoot-01-ping': { v11: '3.4.a', v20: '1.3.j' },
  'ccna-troubleshoot-02-traceroute': { v11: '3.4.b', v20: '1.3.k' },
  'ccna-troubleshoot-03-dns-check': { v11: '4.2.d', v20: '4.3.c' },
  'ccna-troubleshoot-04-interface-down': { v11: '2.7.b', v20: '2.5.b' },
  'ccna-troubleshoot-05-cpu': { v11: '3.4.c', v20: '5.1.a' },
  'ccna-troubleshoot-06-log': { v11: '3.4.d', v20: '5.1.b' },
  'ccna-troubleshoot-07-latency-loss': { v11: '3.4.e', v20: '5.1.c' },
  'ccna-troubleshoot-08-config-review': { v11: '3.4.f', v20: '5.1.d' },
  'ccna-troubleshoot-09-layer-check': { v11: '2.7.c', v20: '1.3.l' },
  'ccna-troubleshoot-10-baseline': { v11: '3.4.g', v20: '5.1.e' },

  // Packet Tracer and Wireshark.
  'ccna-tools-01-capture-filter': { v11: '2.4.a', v20: '1.5.a' },
  'ccna-tools-02-display-filter': { v11: '2.4.b', v20: '1.5.b' },
  'ccna-tools-03-tcp-port-filter': { v11: '2.4.c', v20: '1.5.c' },
  'ccna-tools-04-tcp-handshake': { v11: '2.4.d', v20: '1.5.d' },
  'ccna-tools-05-dns-transaction': { v11: '2.4.e', v20: '4.3.d' },
  'ccna-tools-06-nxdomain': { v11: '2.4.f', v20: '4.4.e' },
  'ccna-tools-07-packet-tracer-interface': { v11: '2.4.g', v20: '1.2.a', note: 'v2.0 names hypervisors, virtual machines and containers as an objective.' },
  'ccna-tools-08-three-panes': { v11: '2.4.h', v20: '1.2.b' },
  'ccna-tools-09-follow-stream': { v11: '2.4.i', v20: '1.2.c' },
  'ccna-tools-10-server-side-capture': { v11: '2.4.j', v20: '1.2.d' },

  // IPv6.
  'ccna-ipv6-01-shorten': { v11: '1.3.c', v20: '1.4.a' },
  'ccna-ipv6-02-compress': { v11: '1.3.c', v20: '1.4.a' },
  'ccna-ipv6-03-colon-count': { v11: '1.3.c', v20: '1.4.b' },
  'ccna-ipv6-04-host-bits': { v11: '1.3.d', v20: '1.4.c', note: 'v2.0 names IPv6 prefix sizing as an objective.' },
  'ccna-ipv6-05-link-local': { v11: '1.4.a', v20: '1.4.d' },
  'ccna-ipv6-06-unique-local': { v11: '1.4.b', v20: '1.4.e' },
  'ccna-ipv6-07-global-unicast': { v11: '1.4.c', v20: '1.4.f' },
  'ccna-ipv6-08-loopback': { v11: '1.4.d', v20: '1.4.g' },
  'ccna-ipv6-09-multicast': { v11: '1.4.e', v20: '1.4.h' },
  'ccna-ipv6-10-prefix-advertisement': { v11: '1.4.f', v20: '1.4.i' },
  'ccna-ipv6-11-unicast-routing': { v11: '3.3.a', v20: '3.3.a' },
  'ccna-ipv6-12-ospfv3': { v11: '3.3.b', v20: '3.3.b' },
  'ccna-ipv6-13-static-route': { v11: '3.3.c', v20: '3.3.c' },
  'ccna-ipv6-14-neighbour-discovery': { v11: '3.3.d', v20: '3.3.d' },
  'ccna-ipv6-15-icmpv6-required': { v11: '3.3.e', v20: '3.3.e' },
  'ccna-ipv6-16-nat64': { v11: '3.4.a', v20: '3.4.a' },
  'ccna-ipv6-17-no-nat': { v11: '3.4.b', v20: '3.4.b' },
  'ccna-ipv6-18-eui64': { v11: '1.4.g', v20: '1.4.j', note: 'v2.0 names modified EUI-64 troubleshooting as an objective.' },
  'ccna-ipv6-19-dual-stack': { v11: '3.4.c', v20: '3.4.c' },
  'ccna-ipv6-20-privacy-address': { v11: '3.4.d', v20: '3.4.d' },

  // Containerlab.
  'ccna-containerlab-01-what-it-is': { v11: '6.2.a', v20: '1.2.a' },
  'ccna-containerlab-02-the-clab-alias': { v11: '6.2.a', v20: '1.2.a' },
  'ccna-containerlab-03-topology-file-name': { v11: '6.2.a', v20: '1.2.a' },
  'ccna-containerlab-04-nodes-and-links': { v11: '6.2.b', v20: '1.2.b' },
  'ccna-containerlab-05-node-kind-srlinux': { v11: '6.2.b', v20: '1.2.b' },
  'ccna-containerlab-06-other-kinds': { v11: '6.2.b', v20: '1.2.b' },
  'ccna-containerlab-07-pin-the-image-tag': { v11: '6.2.c', v20: '1.2.c' },
  'ccna-containerlab-08-link-types': { v11: '6.2.c', v20: '1.2.c' },
  'ccna-containerlab-09-addresses-on-a-wire': { v11: '6.2.d', v20: '1.2.d' },
  'ccna-containerlab-10-inheritance': { v11: '6.2.d', v20: '1.2.d' },
  'ccna-containerlab-11-management-network': { v11: '6.2.e', v20: '1.2.e' },
  'ccna-containerlab-12-check-the-file': { v11: '6.3.a', v20: '5.3.a' },
  'ccna-containerlab-13-bring-the-lab-up': { v11: '6.3.b', v20: '5.3.b' },
  'ccna-containerlab-14-take-the-lab-apart': { v11: '6.3.b', v20: '5.3.b' },
  'ccna-containerlab-15-clear-the-directory': { v11: '6.3.b', v20: '5.3.b' },
  'ccna-containerlab-16-look-at-the-lab': { v11: '6.3.c', v20: '5.3.c' },
  'ccna-containerlab-17-draw-the-lab': { v11: '6.3.d', v20: '5.3.d' },
  'ccna-containerlab-18-run-a-command-inside': { v11: '6.3.e', v20: '5.3.e' },
  'ccna-containerlab-19-record-and-keep': { v11: '6.3.f', v20: '5.3.f' },
  'ccna-containerlab-20-lifecycle': { v11: '6.3.g', v20: '5.3.g' },
  'ccna-containerlab-21-generate-a-fabric': { v11: '6.2.e', v20: '5.2.a' },
  'ccna-containerlab-22-slow-the-link-down': { v11: '6.2.f', v20: '5.2.b' },

  // The containerlab switching labs, taken from the containerlab.net
  // scenario set. They build the same VLAN and broadcast domain ideas
  // with Linux namespaces instead of with switches.
  'cnetwork-001-virtual-local-area-network-vlan': { v11: '2.1.a', v20: '2.1.a' },
  'cnetwork-002-a-network-topology-using-linux-network-n': { v11: '2.1.b', v20: '2.1.b' },
  'cnetwork-003-understanding-ethernet-broadcast-domains': { v11: '2.3.a', v20: '2.3.a' },
  'cnetwork-004-ethernet-broadcast-domains-using-linux-v': { v11: '2.3.b', v20: '2.3.b' },
  'cnetwork-005-configuring-multiple-ip-subnets-over-a-s': { v11: '1.3.a', v20: '1.3.e', note: 'v2.0 moves subnet sizing into the IPv4 address configuration troubleshooting objective.' },
  'cnetwork-006-setting-up-a-vlan-using-linux-virtualiza': { v11: '2.1.c', v20: '2.1.c' },
  'cnetwork-007-observing-address-resolution-protocol-ar': { v11: '2.3.c', v20: '2.3.c' },
  'cnetwork-008-multi-tenant-vxlan': { v11: '2.1.d', v20: '2.1.d' },
  'cnetwork-020-linux-network-namespaces': { v11: '2.1.b', v20: '2.1.b' },
  'cnetwork-021-linux-bridge-backbone': { v11: '2.2.a', v20: '2.2.a' },
  'cnetwork-022-veth-pairs-and-bridge-enslavement': { v11: '2.2.b', v20: '2.2.b' },
  'cnetwork-023-namespace-addressing-and-default-gateway': { v11: '1.3.a', v20: '1.3.a' },
  'cnetwork-024-inter-rack-routing-and-masquerade': { v11: '3.1.a', v20: '3.1.a' },
  'cnetwork-025-collision-and-broadcast-domain': { v11: '2.3.a', v20: '2.3.a' },

  // The containerlab BGP and IPsec labs, which build a hybrid cloud
  // link between a site and AWS.
  'bgpipsec-001-configuring-ipsec-tunnels-for-site-to-si': { v11: '3.4.a', v20: '3.4.a' },
  'bgpipsec-002-setting-up-dynamic-bgp-vpn-with-ipsec': { v11: '3.2.f', v20: '3.2.f' },

  // The web security labs from the IMON lab set. They sit in the
  // security chapter, which the v1.1 blueprint puts under 5.1 to 5.3
  // and the v2.0 blueprint puts under 4.6.
  'security-001-dom-based-cross-site-scripting-dom-xss': { v11: '5.1.a', v20: '4.6' },
  'security-002-k3s-cluster-deployment-on-aws': { v11: '6.2.b', v20: '1.2.b' },
  'security-003-deploying-a-vulnerable-application-in-k8': { v11: '6.2.b', v20: '1.2.b' },
  'security-004-k8s-cluster-credentials-exploitation': { v11: '5.2.a', v20: '4.6' },
  'security-005-deploying-and-exposing-an-nginx-service': { v11: '6.2.b', v20: '1.2.b' },
  'security-006-deploying-a-mysql-in-k8s-cluster': { v11: '6.2.b', v20: '1.2.b' },
  'security-007-listing-and-decoding-secrets-across-name': { v11: '5.2.b', v20: '4.6' },
  'security-008-ethical-login-testing-with-python-and-cs': { v11: '5.1.b', v20: '4.6' },
  'security-009-kubernetes-cluster-exploitation': { v11: '5.2.c', v20: '4.6' },
  'security-010-payment-status-application': { v11: '5.1.c', v20: '4.6' },
  'security-011-gobuster-a-tool-for-offensive-security': { v11: '5.3.b', v20: '4.6' },
  'security-012-exploring-offensive-security': { v11: '5.3.c', v20: '4.6' },
  'security-013-pre-security-lab-from-tryhackme': { v11: '5.3.d', v20: '4.6' },
  'security-014-tcp-ip-protocol-analysis': { v11: '1.1.b', v20: '1.1.b' },
  'security-015-cross-site-scripting-xss': { v11: '5.1.d', v20: '4.6' },
  'security-016-reflected-xss-in-aws': { v11: '5.1.e', v20: '4.6' },
  'security-017-reflected-xss-attack-simulation-in-kuber': { v11: '5.1.f', v20: '4.6' },
  'security-018-reflected-xss-via-html-encoded-attribute': { v11: '5.1.g', v20: '4.6' },
  'security-019-reflected-xss-in-js-string-with-html-enc': { v11: '5.1.h', v20: '4.6' },
  'security-020-bypassing-html-encoding': { v11: '5.1.i', v20: '4.6' },
  'security-021-bypassing-html-encoding-in-aws': { v11: '5.1.j', v20: '4.6' },
  'security-022-bypassing-html-encoding-in-kubernetes': { v11: '5.1.k', v20: '4.6' },
  'security-023-svg-based-xss-vulnerabilities': { v11: '5.1.l', v20: '4.6' },
  'security-024-stored-xss-attack': { v11: '5.2.d', v20: '4.6' },
  'security-025-stored-xss-attack-in-aws': { v11: '5.2.e', v20: '4.6' },
  'security-026-stored-xss-attack-simulation-in-kubernet': { v11: '5.2.f', v20: '4.6' },

  // The February 2027 blueprint chapter.
  'ccna-blueprint-01-two-blueprints': { v11: 'all', v20: 'all', note: 'This exercise is about both blueprints at once.' },
  'ccna-blueprint-02-what-is-added': { v11: 'all', v20: 'all', note: 'This exercise is about both blueprints at once.' },
  'ccna-blueprint-03-what-is-dropped': { v11: 'all', v20: 'all', note: 'This exercise is about both blueprints at once.' },
  'ccna-blueprint-04-where-it-moved': { v11: 'all', v20: 'all', note: 'This exercise is about both blueprints at once.' },
  'ccna-blueprint-05-which-one-to-study': { v11: 'all', v20: 'all', note: 'This exercise is about both blueprints at once.' },

  // The AWS VPC labs. They examine the same subnetting and routing
  // ideas as the rest of the track, but on the AWS console, so they
  // sit under the routing and switching objectives.
  'awsnet-001-vpc-public-subnet-and-ec2': { v11: '3.1.a', v20: '3.1.a' },
  'awsnet-002-bastion-host-in-a-public-subnet': { v11: '3.2.a', v20: '3.2.a' },
  'awsnet-003-public-and-private-subnets': { v11: '1.3.a', v20: '1.3.e' },
  'awsnet-004-ssh-through-a-bastion-to-a-private-instance': { v11: '5.3.a', v20: '4.4.a' },
  'awsnet-005-mysql-in-a-private-subnet-with-compose': { v11: '4.1.a', v20: '4.1.a' },
  'awsnet-006-mysql-on-ec2-with-systemd': { v11: '4.1.a', v20: '4.1.a' },
  'awsnet-007-mongodb-on-ec2-with-systemd': { v11: '4.1.a', v20: '4.1.a' },
  'awsnet-008-nginx-on-ec2-with-systemd': { v11: '4.1.a', v20: '4.1.a' },
  'awsnet-009-flask-app-on-ec2-with-systemd': { v11: '4.1.a', v20: '4.1.a' },
  'awsnet-010-fastapi-app-on-ec2-with-systemd': { v11: '4.1.a', v20: '4.1.a' },
  'awsnet-011-redis-on-ec2-with-systemd': { v11: '4.1.a', v20: '4.1.a' },
  'awsnet-012-three-tier-vpc-from-scratch': { v11: '2.3.a', v20: '2.3.a' },
  'awsnet-013-vpc-peering-between-two-vpcs': { v11: '3.2.a', v20: '3.2.a' }
};

/**
 * The objectives that v2.0 adds, and the ones it drops.
 *
 * The chapter on the delta reads from this, so the list stays in one
 * place and the chapter cannot drift away from it.
 */
export const BLUEPRINT_DELTA = {
  added: [
    { v20: '5.1', what: 'Agentic AI in network operations' },
    { v20: '5.2', what: 'Prompting for generative AI on the network' },
    { v20: '1.2', what: 'Hypervisors, virtual machines and containers' },
    { v20: '1.3', what: 'IPv4 address configuration troubleshooting' },
    { v20: '1.4', what: 'IPv6 prefix sizing and modified EUI-64 troubleshooting' },
    { v20: '1.5', what: 'Wireless band, channel, RF and interference' },
    { v20: '1.7', what: 'DHCPv4 relay troubleshooting' },
    { v20: '4.1', what: 'AAA as a client, with TACACS+ and RADIUS' },
    { v20: '4.2', what: 'SFTP and SCP' },
    { v20: '4.4', what: 'DNS record types' },
    { v20: '4.7', what: 'RA guard' }
  ],
  dropped: [
    { v11: '1.0', what: 'The standalone Network Fundamentals theory domain' },
    { v11: '4.7', what: 'QoS PHB' },
    { v11: '6.5', what: 'REST and JSON in depth' },
    { v11: '4.2', what: 'NTP configuration as a named objective' },
    { v11: '5.10', what: 'Wireless GUI configuration' },
    { v11: '5.2', what: 'The elements of a security program' },
    { v11: '5.1', what: 'The definitions of a threat and a vulnerability' }
  ]
};

/**
 * The blueprint line for one exercise.
 *
 * @param {string} id
 * @returns {{v11: string, v20: string, note?: string}|null}
 */
export function blueprintFor(id) {
  return EXERCISE_BLUEPRINT[id] || null;
}

/**
 * The blueprint line for one chapter.
 *
 * @param {string} chapter
 * @returns {{v11: string, v20: string, note?: string}|null}
 */
export function chapterBlueprintFor(chapter) {
  return CHAPTER_BLUEPRINT[chapter] || null;
}

/**
 * The short label shown beside a title.
 *
 * The v1.1 objective comes first, because that is the exam you can sit
 * today, and the v2.0 one comes after it.
 *
 * @param {string} id
 * @returns {string}
 */
export function blueprintLabel(id) {
  const line = EXERCISE_BLUEPRINT[id];
  if (!line) return '';
  if (line.v11 === line.v20) {
    // The blueprint chapter belongs to both blueprints, so it says so
    // rather than naming an objective that does not exist.
    return line.v11 === 'all' ? 'both blueprints' : line.v11;
  }
  return line.v11 + ' / ' + line.v20;
}
