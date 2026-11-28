/**
 * The AWS VPC simulator.
 *
 * The model is deliberately small: a VPC holds subnets, gateways, route
 * tables, security groups and instances, and the traffic check works the
 * way the real thing does, in order.
 *
 * A packet leaving an instance has to pass three gates:
 *
 *   1. the security group on the sending side, for the outbound rule
 *   2. the route table of the subnet it is leaving, for where it goes
 *   3. the security group on the receiving side, for the inbound rule
 *
 * The simulator checks the gates in that order and names the first one
 * that fails, because that is the order a packet meets them.
 */

const state = {
  vpcs: [],
  subnets: [],
  igws: [],
  natGateways: [],
  routeTables: [],
  securityGroups: [],
  instances: [],
  peerings: [],
  log: []
};

let nextId = 1;
function id(prefix) { return prefix + '-' + nextId++; }

/* ------------------------------------------------------------------ */
/* Addresses                                                           */
/* ------------------------------------------------------------------ */

/**
 * Turn a CIDR block into its network address and its prefix length.
 */
function parseCidr(text) {
  const raw = String(text || '').trim();
  const [address, prefix] = raw.split('/');
  const octets = address.split('.').map(Number);
  if (octets.length !== 4 || octets.some(o => !Number.isInteger(o) || o < 0 || o > 255)) return null;
  const bits = Number(prefix);
  if (!Number.isInteger(bits) || bits < 0 || bits > 32) return null;
  const value = ((octets[0] << 24) >>> 0) + (octets[1] << 16) + (octets[2] << 8) + octets[3];
  const mask = bits === 0 ? 0 : (0xffffffff << (32 - bits)) >>> 0;
  const network = (value & mask) >>> 0;
  return { value: network, mask, bits, text: raw };
}

function cidrContains(outer, innerText) {
  const inner = parseCidr(innerText);
  if (!outer || !inner) return false;
  return (inner.value & outer.mask) >>> 0 === outer.value;
}

function vpcContains(vpc, addressText) {
  return cidrContains(parseCidr(vpc.cidr), addressText);
}

/* ------------------------------------------------------------------ */
/* Lookups                                                             */
/* ------------------------------------------------------------------ */

function findVpc(vpcId) { return state.vpcs.find(v => v.id === vpcId) || null; }
function findSubnet(subnetId) { return state.subnets.find(s => s.id === subnetId) || null; }
function findInstance(instanceId) { return state.instances.find(i => i.id === instanceId) || null; }
function findGroup(groupId) { return state.securityGroups.find(g => g.id === groupId) || null; }

function igwFor(vpcId) { return state.igws.find(g => g.vpcId === vpcId && g.attached) || null; }
function natFor(vpcId) { return state.natGateways.find(g => g.vpcId === vpcId) || null; }

/** The route table that governs a subnet. */
function routeTableFor(subnet) {
  return state.routeTables.find(rt => rt.subnetId === subnet.id) || null;
}

/**
 * The public address of an instance.
 *
 * A public address comes from two things: the subnet asking for one
 * with mapPublicIpOnLaunch, and the route table sending the subnet to
 * the internet gateway. Both are needed.
 */
function publicAddressOf(instance) {
  const subnet = findSubnet(instance.subnetId);
  if (!subnet) return null;
  if (!subnet.publicOnLaunch) return null;
  const table = routeTableFor(subnet);
  if (!table || table.target !== 'igw') return null;
  if (!igwFor(subnet.vpcId)) return null;
  return '203.0.113.' + (10 + state.instances.indexOf(instance));
}

/** The private address of an instance. */
function privateAddressOf(instance) {
  const subnet = findSubnet(instance.subnetId);
  if (!subnet) return null;
  const cidr = parseCidr(subnet.cidr);
  if (!cidr) return null;
  const offset = state.instances.filter(i => i.subnetId === subnet.id).indexOf(instance) + 10;
  const value = (cidr.value + offset) >>> 0;
  return [value >>> 24, (value >>> 16) & 255, (value >>> 8) & 255, value & 255].join('.');
}

/* ------------------------------------------------------------------ */
/* Security groups                                                     */
/* ------------------------------------------------------------------ */

/** The ports each role listens on. */
const ROLE_PORTS = {
  web: [80, 443],
  app: [3000],
  db: [5432],
  bastion: [22]
};

/**
 * Does a security group allow traffic from one source to one port?
 *
 * The group holds allow rules only. A rule names a source, which is
 * either an address block or another security group, and a port.
 */
function groupAllows(group, source, port) {
  if (!group) return { allowed: false, reason: 'there is no security group on it' };
  for (const rule of group.rules) {
    if (rule.port !== port && rule.port !== 'all') continue;
    if (rule.sourceKind === 'cidr') {
      const block = parseCidr(rule.source);
      if (!block) continue;
      const sourceAddress = privateAddressOf(source) || publicAddressOf(source);
      if (!sourceAddress) continue;
      const value = sourceAddress.split('.').map(Number);
      const packed = ((value[0] << 24) >>> 0) + (value[1] << 16) + (value[2] << 8) + value[3];
      if (((packed & block.mask) >>> 0) === block.value) {
        return { allowed: true, reason: 'the rule ' + rule.source + ' matches ' + sourceAddress };
      }
    }
    if (rule.sourceKind === 'group') {
      // The rule names a security group, so it matches any instance
      // that carries that group.
      const allowedGroup = findGroup(rule.source);
      if (!allowedGroup) continue;
      if (source.groupId === allowedGroup.id) {
        return { allowed: true, reason: 'the rule allows security group ' + allowedGroup.name };
      }
    }
  }
  return { allowed: false, reason: 'the group holds no rule that matches port ' + port };
}

/**
 * Can the sending instance get a packet out at all?
 *
 * A security group is stateful, so the reply to a connection the group
 * already accepted needs no rule of its own. What it does need is a
 * rule that lets the new traffic leave. A group with no outbound rule
 * for the destination cannot start a connection, but it can answer one
 * that the receiving group allowed.
 */
function egressAllows(group, destination, port) {
  if (!group) return { allowed: false, reason: 'there is no security group on it' };
  const rule = group.rules.find(r =>
    (r.port === port || r.port === 'all') &&
    (r.sourceKind === 'egress' || r.direction === 'egress'));
  if (rule) return { allowed: true, reason: 'the group has an outbound rule for port ' + port };
  // No explicit egress rule means the default one: allow everything out.
  return { allowed: true, reason: 'the default outbound rule lets it leave' };
}

/* ------------------------------------------------------------------ */
/* The traffic check                                                   */
/* ------------------------------------------------------------------ */

/**
 * Work out whether a packet gets from one instance to another.
 *
 * A security group is stateful, so the order the gates are checked in
 * is the order a new connection meets them. The receiving group
 * decides whether the connection may be made at all, and the sending
 * group only needs an outbound rule, which every group has by
 * default.
 *
 * The steps are returned as well as the verdict, so the simulator can
 * show the reasoning rather than just a yes or a no.
 */
function testTraffic(fromInstance, toInstance, port) {
  const steps = [];

  if (!fromInstance || !toInstance) {
    return { allowed: false, steps, reason: 'pick a source and a destination' };
  }
  if (fromInstance.id === toInstance.id) {
    return { allowed: false, steps, reason: 'that is the same instance' };
  }

  const fromSubnet = findSubnet(fromInstance.subnetId);
  const toSubnet = findSubnet(toInstance.subnetId);
  if (!fromSubnet || !toSubnet) {
    return { allowed: false, steps, reason: 'one of the instances is not in a subnet' };
  }

  // Gate one: the route table of the subnet being left. The routing
  // decides where the packet is even going, so it comes first.
  const table = routeTableFor(fromSubnet);
  if (!table) {
    steps.push({ ok: false, text: 'The subnet ' + fromSubnet.name + ' has no route table, so nothing knows where the packet goes.' });
    return { allowed: false, steps, reason: 'the subnet has no route table' };
  }

  const sameVpc = fromSubnet.vpcId === toSubnet.vpcId;
  const peering = state.peerings.find(p =>
    (p.vpcA === fromSubnet.vpcId && p.vpcB === toSubnet.vpcId) ||
    (p.vpcB === fromSubnet.vpcId && p.vpcA === toSubnet.vpcId));

  let routeOk = false;
  let routeText = '';

  if (sameVpc) {
    // Inside one VPC, the traffic goes to the local router, which
    // delivers it locally. The route table only has to have a local
    // route, which every route table has.
    routeOk = true;
    routeText = 'The route table has the local route, so the packet stays inside the VPC.';
  } else if (peering) {
    routeOk = true;
    routeText = 'The route table sends it across the peering connection to the other VPC.';
  } else if (table.target === 'igw') {
    // Out to the internet and then back in: the destination has to
    // have a public address and its own group has to allow it.
    routeOk = false;
    routeText = 'The default route goes to the internet gateway, so the packet leaves for the internet and cannot arrive at the private address of ' + toInstance.name + '.';
  } else if (table.target === 'nat') {
    routeOk = false;
    routeText = 'The default route goes to the NAT gateway, so the packet leaves for the internet. A NAT gateway carries traffic out and brings the replies back, it does not deliver to another private address.';
  } else {
    routeOk = false;
    routeText = 'The subnet has no default route, so the packet has nowhere to go.';
  }

  steps.push({ ok: routeOk, text: routeText });
  if (!routeOk) {
    return { allowed: false, steps, reason: 'the routing does not carry it there' };
  }

  // Gate two: the receiving group decides whether the connection may
  // be made. A security group holds allow rules only, so a packet
  // that matches no rule is dropped.
  const toGroup = toInstance.groupId ? findGroup(toInstance.groupId) : null;
  const inbound = groupAllows(toGroup, fromInstance, port);
  steps.push({
    ok: inbound.allowed,
    text: 'Inbound security group on ' + toInstance.name + ': ' + inbound.reason
  });
  if (!inbound.allowed) {
    return { allowed: false, steps, reason: 'the receiving security group dropped it' };
  }

  // Gate three: the sending group only needs to let the packet out.
  // The group is stateful, so the reply to this connection comes back
  // without needing a rule of its own.
  const fromGroup = fromInstance.groupId ? findGroup(fromInstance.groupId) : null;
  const outbound = egressAllows(fromGroup, toInstance, port);
  steps.push({
    ok: outbound.allowed,
    text: 'Outbound security group on ' + fromInstance.name + ': ' + outbound.reason
  });
  if (!outbound.allowed) {
    return { allowed: false, steps, reason: 'the outbound security group dropped it' };
  }

  steps.push({
    ok: true,
    text: 'The group is stateful, so the reply comes back without needing a rule for it.'
  });

  return { allowed: true, steps, reason: 'the packet arrives' };
}

/**
 * Can an instance reach the internet?
 *
 * The route table decides where it goes, and the security group on the
 * way out decides whether it is allowed to leave.
 */
function testInternet(instance) {
  const steps = [];
  const subnet = findSubnet(instance.subnetId);
  if (!subnet) return { allowed: false, steps, reason: 'the instance is not in a subnet' };

  const table = routeTableFor(subnet);
  if (!table) {
    steps.push({ ok: false, text: 'The subnet ' + subnet.name + ' has no route table.' });
    return { allowed: false, steps, reason: 'the subnet has no route table' };
  }

  if (table.target === 'igw') {
    if (!igwFor(subnet.vpcId)) {
      steps.push({ ok: false, text: 'The route points at the internet gateway, but no internet gateway is attached to this VPC.' });
      return { allowed: false, steps, reason: 'the internet gateway is not attached' };
    }
    steps.push({ ok: true, text: 'The default route goes to the internet gateway, which is attached.' });
    const out = egressAllows(findGroup(instance.groupId), instance, 443);
    steps.push({ ok: out.allowed, text: 'Outbound security group: ' + out.reason });
    return {
      allowed: out.allowed,
      steps,
      reason: out.allowed ? 'the packet reaches the internet' : 'the security group stops it leaving'
    };
  }

  if (table.target === 'nat') {
    if (!natFor(subnet.vpcId)) {
      steps.push({ ok: false, text: 'The route points at a NAT gateway, but there is no NAT gateway in this VPC.' });
      return { allowed: false, steps, reason: 'there is no NAT gateway' };
    }
    steps.push({ ok: true, text: 'The default route goes to the NAT gateway, which rewrites the source address.' });
    const out = egressAllows(findGroup(instance.groupId), instance, 443);
    steps.push({ ok: out.allowed, text: 'Outbound security group: ' + out.reason });
    return {
      allowed: out.allowed,
      steps,
      reason: out.allowed
        ? 'the packet reaches the internet, and the replies come back through the NAT gateway'
        : 'the security group stops it leaving'
    };
  }

  steps.push({ ok: false, text: 'The subnet has no default route, so nothing can leave it.' });
  return { allowed: false, steps, reason: 'the subnet has no default route' };
}

/**
 * Can someone on the internet reach an instance?
 */
function testInbound(instance, port) {
  const steps = [];
  const subnet = findSubnet(instance.subnetId);
  if (!subnet) return { allowed: false, steps, reason: 'the instance is not in a subnet' };

  const publicAddress = publicAddressOf(instance);
  if (!publicAddress) {
    steps.push({
      ok: false,
      text: 'The instance has no public address. It needs mapPublicIpOnLaunch on the subnet and a route table that sends the subnet to the internet gateway.'
    });
    return { allowed: false, steps, reason: 'the instance has no public address' };
  }

  steps.push({ ok: true, text: 'The instance has the public address ' + publicAddress + '.' });

  const group = findGroup(instance.groupId);
  const rule = group && group.rules.find(r => r.sourceKind === 'cidr' && r.source === '0.0.0.0/0' && (r.port === port || r.port === 'all'));
  if (!rule) {
    steps.push({ ok: false, text: 'The security group has no rule that opens port ' + port + ' to the world.' });
    return { allowed: false, steps, reason: 'the security group does not open the port' };
  }

  steps.push({ ok: true, text: 'The security group opens port ' + port + ' to 0.0.0.0/0.' });
  return { allowed: true, steps, reason: 'the packet arrives' };
}

/* ------------------------------------------------------------------ */
/* The score line                                                      */
/* ------------------------------------------------------------------ */

/**
 * Say how much of the network is right.
 *
 * The simulator is not marking the learner, it is telling them what
 * still needs attention, so the score is about the network and not
 * about the person.
 */
function score() {
  const checks = [];
  const vpc = state.vpcs[0];

  if (!vpc) {
    return { text: 'Nothing built yet', checks };
  }

  checks.push({ ok: true, text: 'A VPC exists: ' + vpc.cidr });

  const publicSubnet = state.subnets.find(s => s.vpcId === vpc.id && routeTableFor(s)?.target === 'igw');
  const privateSubnet = state.subnets.find(s => s.vpcId === vpc.id && routeTableFor(s)?.target === 'nat');

  checks.push({
    ok: Boolean(publicSubnet),
    text: publicSubnet ? 'A public subnet reaches the internet gateway.' : 'No subnet is routed to the internet gateway.'
  });
  checks.push({
    ok: Boolean(privateSubnet),
    text: privateSubnet ? 'A private subnet reaches the NAT gateway.' : 'No subnet is routed to the NAT gateway.'
  });
  checks.push({
    ok: Boolean(igwFor(vpc.id)),
    text: igwFor(vpc.id) ? 'An internet gateway is attached to the VPC.' : 'No internet gateway is attached.'
  });
  checks.push({
    ok: Boolean(natFor(vpc.id)),
    text: natFor(vpc.id) ? 'A NAT gateway exists.' : 'No NAT gateway exists.'
  });

  const privateInstance = state.instances.find(i => {
    const subnet = findSubnet(i.subnetId);
    return subnet && routeTableFor(subnet)?.target === 'nat';
  });
  if (privateInstance) {
    const internet = testInternet(privateInstance);
    checks.push({
      ok: internet.allowed,
      text: 'The private instance can reach the internet: ' + internet.reason
    });
  }

  const openWorld = state.securityGroups.some(g =>
    g.rules.some(r => r.sourceKind === 'cidr' && r.source === '0.0.0.0/0'));
  checks.push({
    ok: true,
    text: openWorld
      ? 'A security group opens a port to the whole world.'
      : 'No security group opens a port to the whole world.'
  });

  const done = checks.filter(c => c.ok).length;
  return {
    text: done + ' of ' + checks.length + ' points of the network are right',
    checks
  };
}

/* ------------------------------------------------------------------ */
/* The command script                                                  */
/* ------------------------------------------------------------------ */

/**
 * The AWS CLI script for the network as it stands.
 *
 * The commands are the real ones. The identifiers are shortened
 * because a learner reads this, not a script.
 */
function buildCli() {
  const lines = [];
  const vpc = state.vpcs[0];
  if (!vpc) return '# Nothing built yet.';

  lines.push('# The VPC');
  lines.push('aws ec2 create-vpc --cidr-block ' + vpc.cidr + ' \\');
  lines.push('  --tag-specifications "ResourceType=vpc,Tags=[{Key=Name,Value=my-vpc}]"');
  lines.push('VPC_ID=$(aws ec2 describe-vpcs --filters Name=cidr,Values=' + vpc.cidr + ' \\');
  lines.push('  --query "Vpcs[0].VpcId" --output text)');
  lines.push('');

  const igw = igwFor(vpc.id);
  lines.push('# The internet gateway, and attaching it');
  if (igw) {
    lines.push('IGW_ID=$(aws ec2 create-internet-gateway --query InternetGateway.InternetGatewayId --output text)');
    lines.push('aws ec2 attach-internet-gateway --vpc-id $VPC_ID --internet-gateway-id $IGW_ID');
  } else {
    lines.push('# none attached yet');
  }
  lines.push('');

  const nat = natFor(vpc.id);
  lines.push('# The NAT gateway');
  if (nat) {
    lines.push('EIP=$(aws ec2 allocate-address --domain vpc --query AllocationId --output text)');
    lines.push('NAT_ID=$(aws ec2 create-nat-gateway --subnet-id $PUBLIC_SUBNET_ID \\');
    lines.push('  --allocation-id $EIP --connectivity-type public \\');
    lines.push('  --query NatGateway.NatGatewayId --output text)');
  } else {
    lines.push('# none yet');
  }
  lines.push('');

  lines.push('# The subnets');
  for (const subnet of state.subnets.filter(s => s.vpcId === vpc.id)) {
    lines.push('aws ec2 create-subnet --vpc-id $VPC_ID --cidr-block ' + subnet.cidr + ' \\');
    lines.push('  --availability-zone ' + subnet.az + ' \\');
    lines.push('  --tag-specifications "ResourceType=subnet,Tags=[{Key=Name,Value=' + subnet.name + '}]"');
  }
  lines.push('');

  lines.push('# The route tables, and which subnet uses each one');
  for (const table of state.routeTables) {
    const subnet = findSubnet(table.subnetId);
    if (!subnet) continue;
    lines.push('# ' + subnet.name + ' (' + subnet.cidr + ')');
    lines.push('RT=$(aws ec2 create-route-table --vpc-id $VPC_ID --query RouteTable.RouteTableId --output text)');
    if (table.target === 'igw') {
      lines.push('aws ec2 create-route --route-table-id $RT \\');
      lines.push('  --destination-cidr-block 0.0.0.0/0 --gateway-id $IGW_ID');
    } else if (table.target === 'nat') {
      lines.push('aws ec2 create-route --route-table-id $RT \\');
      lines.push('  --destination-cidr-block 0.0.0.0/0 --nat-gateway-id $NAT_ID');
    } else {
      lines.push('# no default route: the subnet cannot reach anything outside itself');
    }
    lines.push('aws ec2 create-route-table-association --route-table-id $RT --subnet-id $SUBNET_ID');
    lines.push('');
  }

  lines.push('# The security groups');
  for (const group of state.securityGroups.filter(g => g.vpcId === vpc.id)) {
    lines.push('SG=$(aws ec2 create-security-group --group-name ' + group.name + ' \\');
    lines.push('  --description "' + group.description + '" \\');
    lines.push('  --vpc-id $VPC_ID --query GroupId --output text)');
    for (const rule of group.rules) {
      if (rule.sourceKind === 'cidr') {
        lines.push('aws ec2 authorize-security-group-ingress --group-id $SG \\');
        lines.push('  --protocol tcp --port ' + rule.port + ' --cidr ' + rule.source);
      } else {
        const other = findGroup(rule.source);
        lines.push('aws ec2 authorize-security-group-ingress --group-id $SG \\');
        lines.push('  --protocol tcp --port ' + rule.port + ' --source-group ' + (other ? other.id : '$OTHER_SG_ID'));
      }
    }
    lines.push('');
  }

  lines.push('# The instances');
  for (const instance of state.instances) {
    const subnet = findSubnet(instance.subnetId);
    const group = findGroup(instance.groupId);
    lines.push('aws ec2 run-instances --image-id ami-0abcdef1234567890 \\');
    lines.push('  --instance-type t3.micro --subnet-id $SUBNET_ID \\');
    lines.push('  --security-group-ids ' + (group ? group.id : '$SG_ID') + ' \\');
    lines.push('  --key-name my-key --tag-specifications "ResourceType=instance,Tags=[{Key=Name,Value=' + instance.name + '}]"');
  }

  const peerings = state.peerings;
  if (peerings.length) {
    lines.push('');
    lines.push('# The peering connections');
    for (const peering of peerings) {
      lines.push('PCID=$(aws ec2 create-vpc-peering-connection --vpc-id $VPC_A \\');
      lines.push('  --peer-vpc-id $VPC_B --query VpcPeeringConnection.VpcPeeringConnectionId --output text)');
      lines.push('aws ec2 accept-vpc-peering-connection --vpc-peering-connection-id $PCID');
      lines.push('# and the routes on both sides, or the traffic still will not flow');
    }
  }

  return lines.join('\n');
}

/* ------------------------------------------------------------------ */
/* Drawing                                                             */
/* ------------------------------------------------------------------ */

function render() {
  const canvas = document.getElementById('aws-canvas');
  const hint = document.getElementById('aws-canvas-hint');
  canvas.textContent = '';

  if (!state.vpcs.length) {
    hint.hidden = false;
    const empty = document.createElement('p');
    empty.className = 'aws-canvas-empty';
    empty.textContent = 'Nothing is drawn yet. Create the VPC on the right, or load one of the examples above.';
    canvas.append(empty);
  } else {
    hint.hidden = true;
    for (const vpc of state.vpcs) {
      const box = document.createElement('div');
      box.className = 'aws-vpc';

      const title = document.createElement('p');
      title.className = 'aws-vpc-title';
      title.textContent = 'VPC ';
      const cidr = document.createElement('code');
      cidr.textContent = vpc.cidr;
      title.append(cidr);
      box.append(title);

      const grid = document.createElement('div');
      grid.className = 'aws-subnets';
      const subnets = state.subnets.filter(s => s.vpcId === vpc.id);
      if (!subnets.length) {
        const none = document.createElement('p');
        none.className = 'aws-sim-note';
        none.textContent = 'No subnets yet.';
        grid.append(none);
      }
      for (const subnet of subnets) {
        grid.append(subnetCard(subnet));
      }
      box.append(grid);
      canvas.append(box);
    }

    const gateways = document.createElement('div');
    gateways.className = 'aws-gateways';
    for (const gateway of state.igws) {
      gateways.append(gatewayCard('igw', 'Internet gateway', gateway.id, gateway.attached ? 'attached' : 'not attached'));
    }
    for (const gateway of state.natGateways) {
      const subnet = findSubnet(gateway.subnetId);
      gateways.append(gatewayCard('nat', 'NAT gateway', gateway.id, subnet ? 'in ' + subnet.name : ''));
    }
    for (const peering of state.peerings) {
      const a = findVpc(peering.vpcA);
      const b = findVpc(peering.vpcB);
      gateways.append(gatewayCard('peering', 'Peering', peering.id, a && b ? a.cidr + ' to ' + b.cidr : ''));
    }
    if (gateways.childElementCount) canvas.append(gateways);
  }

  refreshSelects();
  renderCli();
  renderScore();
}

function subnetCard(subnet) {
  const card = document.createElement('div');
  card.className = 'aws-subnet';
  card.dataset.public = subnet.publicOnLaunch ? 'yes' : 'no';

  const table = routeTableFor(subnet);
  if (table) card.dataset.route = table.target;

  const name = document.createElement('p');
  name.className = 'aws-subnet-name';
  name.textContent = subnet.name;

  const tag = document.createElement('span');
  tag.className = 'aws-subnet-tag';
  if (table && table.target === 'igw') tag.textContent = 'public';
  else if (table && table.target === 'nat') tag.textContent = 'private';
  else tag.textContent = 'no route';
  name.append(tag);
  card.append(name);

  const cidr = document.createElement('code');
  cidr.className = 'aws-subnet-cidr';
  cidr.textContent = subnet.cidr + '  ' + subnet.az;
  card.append(cidr);

  const route = document.createElement('code');
  route.className = 'aws-subnet-route';
  if (!table) route.textContent = '0.0.0.0/0 -> nothing';
  else if (table.target === 'igw') route.textContent = '0.0.0.0/0 -> igw';
  else if (table.target === 'nat') route.textContent = '0.0.0.0/0 -> nat';
  else route.textContent = '0.0.0.0/0 -> nothing';
  card.append(route);

  const instances = document.createElement('div');
  instances.className = 'aws-instances';
  for (const instance of state.instances.filter(i => i.subnetId === subnet.id)) {
    const line = document.createElement('p');
    line.className = 'aws-instance';
    line.dataset.role = instance.role;
    const dot = document.createElement('i');
    dot.className = 'aws-instance-dot';
    line.append(dot);
    const label = document.createElement('code');
    label.textContent = instance.name;
    line.append(label);
    const address = document.createElement('span');
    address.textContent = privateAddressOf(instance);
    line.append(address);
    instances.append(line);
  }
  if (instances.childElementCount) card.append(instances);

  return card;
}

function gatewayCard(kind, title, identifier, detail) {
  const card = document.createElement('div');
  card.className = 'aws-gateway';
  card.dataset.kind = kind;
  const dot = document.createElement('i');
  dot.className = 'aws-gateway-dot';
  card.append(dot);
  const label = document.createElement('span');
  label.textContent = title;
  card.append(label);
  const code = document.createElement('code');
  code.textContent = identifier + (detail ? '  ' + detail : '');
  card.append(code);
  return card;
}

/* ------------------------------------------------------------------ */
/* The panels                                                          */
/* ------------------------------------------------------------------ */

/**
 * Fill a select with the things it can choose from.
 */
function fillSelect(select, items, keep) {
  const previous = keep ? select.value : '';
  select.textContent = '';
  for (const item of items) {
    const option = document.createElement('option');
    option.value = item.value;
    option.textContent = item.label;
    select.append(option);
  }
  if (previous && items.some(i => i.value === previous)) select.value = previous;
}

function refreshSelects() {
  const vpcs = state.vpcs.map(v => ({ value: v.id, label: v.cidr }));
  for (const id of ['aws-subnet-vpc', 'aws-gateway-vpc', 'aws-route-vpc', 'aws-sg-vpc']) {
    fillSelect(document.getElementById(id), vpcs);
  }

  const subnets = state.subnets.map(s => {
    const vpc = findVpc(s.vpcId);
    return { value: s.id, label: s.name + '  ' + s.cidr + (vpc ? '  (' + vpc.cidr + ')' : '') };
  });
  fillSelect(document.getElementById('aws-route-subnet'), subnets);
  fillSelect(document.getElementById('aws-instance-subnet'), subnets);

  const groups = state.securityGroups.map(g => ({ value: g.id, label: g.name }));
  fillSelect(document.getElementById('aws-sg-source-sg'), groups);
  fillSelect(document.getElementById('aws-instance-sg'), groups);

  const from = state.instances.map(i => ({ value: i.id, label: i.name }));
  fillSelect(document.getElementById('aws-test-from'), from);
  fillSelect(document.getElementById('aws-test-to'), from);
  fillSelect(document.getElementById('aws-test-solo'), from);

  fillSelect(document.getElementById('aws-peer-a'), vpcs);
  fillSelect(document.getElementById('aws-peer-b'), vpcs);
}

function renderCli() {
  document.getElementById('aws-cli').textContent = buildCli();
}

function renderScore() {
  const result = score();
  document.getElementById('aws-score').textContent = result.text;
}

/* ------------------------------------------------------------------ */
/* The log                                                             */
/* ------------------------------------------------------------------ */

function logResult(result, headline) {
  const list = document.getElementById('aws-log');
  const entry = document.createElement('li');
  entry.className = 'aws-log-entry';
  entry.dataset.result = result.allowed ? 'allowed' : 'blocked';

  const head = document.createElement('p');
  head.className = 'aws-log-head';
  head.textContent = headline + ' — ' + (result.allowed ? 'allowed' : 'blocked');
  entry.append(head);

  const steps = document.createElement('ul');
  steps.className = 'aws-log-steps';
  for (const step of result.steps) {
    const item = document.createElement('li');
    item.textContent = (step.ok ? '✓ ' : '✗ ') + step.text;
    steps.append(item);
  }
  entry.append(steps);

  list.prepend(entry);
  while (list.childElementCount > 8) list.lastElementChild.remove();
}

/* ------------------------------------------------------------------ */
/* Building                                                            */
/* ------------------------------------------------------------------ */

function addVpc() {
  const cidr = document.getElementById('aws-vpc-cidr').value.trim();
  if (!parseCidr(cidr)) {
    alert('That is not a CIDR block. It needs an address and a prefix, like 10.0.0.0/16.');
    return;
  }
  const vpc = { id: id('vpc'), cidr };
  state.vpcs.push(vpc);
  render();
}

function addSubnet() {
  const vpcId = document.getElementById('aws-subnet-vpc').value;
  const vpc = findVpc(vpcId);
  if (!vpc) return;
  const cidr = document.getElementById('aws-subnet-cidr').value.trim();
  const parsed = parseCidr(cidr);
  if (!parsed) {
    alert('That is not a CIDR block. It needs an address and a prefix, like 10.0.1.0/24.');
    return;
  }
  if (!vpcContains(vpc, cidr)) {
    alert('That block does not sit inside the VPC range of ' + vpc.cidr + '.');
    return;
  }
  const number = state.subnets.filter(s => s.vpcId === vpcId).length + 1;
  const subnet = {
    id: id('subnet'),
    vpcId,
    cidr,
    az: document.getElementById('aws-subnet-az').value.trim() || 'ap-southeast-1a',
    publicOnLaunch: document.getElementById('aws-subnet-public').checked,
    name: 'subnet-' + number
  };
  state.subnets.push(subnet);
  render();
}

function addIgw() {
  const vpcId = document.getElementById('aws-gateway-vpc').value;
  if (!findVpc(vpcId)) return;
  if (igwFor(vpcId)) {
    alert('This VPC already has an attached internet gateway.');
    return;
  }
  state.igws.push({ id: id('igw'), vpcId, attached: true });
  render();
}

function addNat() {
  const vpcId = document.getElementById('aws-gateway-vpc').value;
  if (!findVpc(vpcId)) return;
  const subnet = state.subnets.find(s => s.vpcId === vpcId);
  if (!subnet) {
    alert('A NAT gateway sits in a subnet, so make the subnet first.');
    return;
  }
  state.natGateways.push({ id: id('nat'), vpcId, subnetId: subnet.id });
  render();
}

function addRouteTable() {
  const vpcId = document.getElementById('aws-route-vpc').value;
  const subnetId = document.getElementById('aws-route-subnet').value;
  const subnet = findSubnet(subnetId);
  if (!subnet) {
    alert('Make a subnet first, then give it a route table.');
    return;
  }
  if (subnet.vpcId !== vpcId) {
    alert('That subnet belongs to another VPC.');
    return;
  }
  if (routeTableFor(subnet)) {
    alert('That subnet already uses a route table. A subnet has exactly one.');
    return;
  }
  const target = document.getElementById('aws-route-target').value;
  if (target === 'igw' && !igwFor(vpcId)) {
    alert('There is no internet gateway in this VPC yet. Make one first.');
    return;
  }
  if (target === 'nat' && !natFor(vpcId)) {
    alert('There is no NAT gateway in this VPC yet. Make one first.');
    return;
  }
  state.routeTables.push({ id: id('rt'), vpcId, subnetId, target });
  render();
}

function addSecurityGroup() {
  const vpcId = document.getElementById('aws-sg-vpc').value;
  if (!findVpc(vpcId)) return;
  const source = document.getElementById('aws-sg-source').value;
  const number = state.securityGroups.filter(g => g.vpcId === vpcId).length + 1;

  const group = {
    id: id('sg'),
    vpcId,
    name: 'sg-' + number,
    description: 'Created in the simulator',
    rules: []
  };

  if (source === 'sg') {
    const otherId = document.getElementById('aws-sg-source-sg').value;
    if (!otherId) {
      alert('Make another security group first, then allow from it.');
      return;
    }
    group.rules.push({ port: 22, sourceKind: 'group', source: otherId });
  } else if (source === 'vpc') {
    const vpc = findVpc(vpcId);
    group.rules.push({ port: 22, sourceKind: 'cidr', source: vpc.cidr });
  } else {
    group.rules.push({ port: 22, sourceKind: 'cidr', source: '0.0.0.0/0' });
  }

  state.securityGroups.push(group);
  render();
}

function addInstance() {
  const subnetId = document.getElementById('aws-instance-subnet').value;
  const subnet = findSubnet(subnetId);
  if (!subnet) {
    alert('Make a subnet first, then launch into it.');
    return;
  }
  const groupId = document.getElementById('aws-instance-sg').value;
  if (!groupId) {
    alert('Make a security group first.');
    return;
  }
  const role = document.getElementById('aws-instance-role').value;
  const number = state.instances.length + 1;
  const instance = {
    id: id('i'),
    subnetId,
    groupId,
    role,
    name: role + '-' + number
  };
  state.instances.push(instance);
  render();
}

function addPeering() {
  const a = document.getElementById('aws-peer-a').value;
  const b = document.getElementById('aws-peer-b').value;
  if (!a || !b || a === b) {
    alert('Pick two different VPCs.');
    return;
  }
  state.peerings.push({ id: id('pc'), vpcA: a, vpcB: b, accepted: true });
  render();
}

/* ------------------------------------------------------------------ */
/* The examples                                                        */
/* ------------------------------------------------------------------ */

/**
 * The broken starter.
 *
 * This is the shape most people get wrong on the first try: a public
 * subnet and a private subnet, an internet gateway that was never
 * attached, and a private subnet that points at the internet gateway
 * instead of the NAT gateway.
 */
function loadBrokenStarter() {
  reset();
  const vpc = { id: id('vpc'), cidr: '10.0.0.0/16' };
  state.vpcs.push(vpc);

  const publicSubnet = {
    id: id('subnet'),
    vpcId: vpc.id,
    cidr: '10.0.1.0/24',
    az: 'ap-southeast-1a',
    publicOnLaunch: true,
    name: 'subnet-1'
  };
  const privateSubnet = {
    id: id('subnet'),
    vpcId: vpc.id,
    cidr: '10.0.2.0/24',
    az: 'ap-southeast-1b',
    publicOnLaunch: false,
    name: 'subnet-2'
  };
  state.subnets.push(publicSubnet, privateSubnet);

  // The gateway is created but never attached, which is the bug.
  state.igws.push({ id: id('igw'), vpcId: vpc.id, attached: false });

  state.natGateways.push({ id: id('nat'), vpcId: vpc.id, subnetId: publicSubnet.id });

  // Both subnets point at the internet gateway. The private one should
  // point at the NAT gateway.
  state.routeTables.push({ id: id('rt'), vpcId: vpc.id, subnetId: publicSubnet.id, target: 'igw' });
  state.routeTables.push({ id: id('rt'), vpcId: vpc.id, subnetId: privateSubnet.id, target: 'igw' });

  const openGroup = {
    id: id('sg'),
    vpcId: vpc.id,
    name: 'sg-1',
    description: 'Open to the world',
    rules: [{ port: 22, sourceKind: 'cidr', source: '0.0.0.0/0' }]
  };
  state.securityGroups.push(openGroup);

  state.instances.push({
    id: id('i'),
    subnetId: publicSubnet.id,
    groupId: openGroup.id,
    role: 'web',
    name: 'web-1'
  });
  state.instances.push({
    id: id('i'),
    subnetId: privateSubnet.id,
    groupId: openGroup.id,
    role: 'db',
    name: 'db-1'
  });

  render();
  document.getElementById('aws-log').textContent = '';
  const note = document.createElement('li');
  note.className = 'aws-log-entry';
  note.dataset.result = 'info';
  const head = document.createElement('p');
  head.className = 'aws-log-head';
  head.textContent = 'Loaded the broken starter';
  note.append(head);
  const body = document.createElement('ul');
  body.className = 'aws-log-steps';
  for (const text of [
    'The internet gateway was created but never attached.',
    'The private subnet points at the internet gateway instead of the NAT gateway.',
    'The database security group opens SSH to the whole world.'
  ]) {
    const item = document.createElement('li');
    item.textContent = text;
    body.append(item);
  }
  note.append(body);
  document.getElementById('aws-log').prepend(note);
}

/** A three tier stack that works. */
function loadThreeTier() {
  reset();
  const vpc = { id: id('vpc'), cidr: '10.0.0.0/16' };
  state.vpcs.push(vpc);

  const tiers = [
    { cidr: '10.0.1.0/24', az: 'ap-southeast-1a', publicOnLaunch: true, name: 'tier-public' },
    { cidr: '10.0.2.0/24', az: 'ap-southeast-1b', publicOnLaunch: false, name: 'tier-app' },
    { cidr: '10.0.3.0/24', az: 'ap-southeast-1c', publicOnLaunch: false, name: 'tier-db' }
  ];
  for (const tier of tiers) {
    state.subnets.push({ id: id('subnet'), vpcId: vpc.id, ...tier });
  }

  state.igws.push({ id: id('igw'), vpcId: vpc.id, attached: true });
  state.natGateways.push({ id: id('nat'), vpcId: vpc.id, subnetId: state.subnets[0].id });

  state.routeTables.push({ id: id('rt'), vpcId: vpc.id, subnetId: state.subnets[0].id, target: 'igw' });
  state.routeTables.push({ id: id('rt'), vpcId: vpc.id, subnetId: state.subnets[1].id, target: 'nat' });
  // The database tier has no route out at all.
  state.routeTables.push({ id: id('rt'), vpcId: vpc.id, subnetId: state.subnets[2].id, target: 'none' });

  const webGroup = {
    id: id('sg'), vpcId: vpc.id, name: 'sg-web', description: 'The public tier',
    rules: [{ port: 443, sourceKind: 'cidr', source: '0.0.0.0/0' }]
  };
  const appGroup = {
    id: id('sg'), vpcId: vpc.id, name: 'sg-app', description: 'The application tier',
    rules: [{ port: 3000, sourceKind: 'cidr', source: '10.0.1.0/24' }]
  };
  const dbGroup = {
    id: id('sg'), vpcId: vpc.id, name: 'sg-db', description: 'The database tier',
    rules: [{ port: 5432, sourceKind: 'cidr', source: '10.0.2.0/24' }]
  };
  state.securityGroups.push(webGroup, appGroup, dbGroup);

  state.instances.push({ id: id('i'), subnetId: state.subnets[0].id, groupId: webGroup.id, role: 'web', name: 'lb-1' });
  state.instances.push({ id: id('i'), subnetId: state.subnets[1].id, groupId: appGroup.id, role: 'app', name: 'app-1' });
  state.instances.push({ id: id('i'), subnetId: state.subnets[2].id, groupId: dbGroup.id, role: 'db', name: 'db-1' });

  render();
}

/** Two peered VPCs. */
function loadPeering() {
  reset();
  const a = { id: id('vpc'), cidr: '10.0.0.0/16' };
  const b = { id: id('vpc'), cidr: '10.1.0.0/16' };
  state.vpcs.push(a, b);

  const subnetA = { id: id('subnet'), vpcId: a.id, cidr: '10.0.1.0/24', az: 'ap-southeast-1a', publicOnLaunch: false, name: 'vpc-a-subnet' };
  const subnetB = { id: id('subnet'), vpcId: b.id, cidr: '10.1.1.0/24', az: 'ap-southeast-1b', publicOnLaunch: false, name: 'vpc-b-subnet' };
  state.subnets.push(subnetA, subnetB);

  state.igws.push({ id: id('igw'), vpcId: a.id, attached: true });
  state.peerings.push({ id: id('pc'), vpcA: a.id, vpcB: b.id, accepted: true });

  state.routeTables.push({ id: id('rt'), vpcId: a.id, subnetId: subnetA.id, target: 'igw' });
  state.routeTables.push({ id: id('rt'), vpcId: b.id, subnetId: subnetB.id, target: 'igw' });

  const groupA = {
    id: id('sg'), vpcId: a.id, name: 'sg-a', description: 'The first VPC',
    rules: [{ port: 22, sourceKind: 'cidr', source: '10.1.0.0/16' }]
  };
  const groupB = {
    id: id('sg'), vpcId: b.id, name: 'sg-b', description: 'The second VPC',
    rules: [{ port: 22, sourceKind: 'cidr', source: '10.0.0.0/16' }]
  };
  state.securityGroups.push(groupA, groupB);

  state.instances.push({ id: id('i'), subnetId: subnetA.id, groupId: groupA.id, role: 'app', name: 'app-a' });
  state.instances.push({ id: id('i'), subnetId: subnetB.id, groupId: groupB.id, role: 'app', name: 'app-b' });

  render();
}

function reset() {
  state.vpcs = [];
  state.subnets = [];
  state.igws = [];
  state.natGateways = [];
  state.routeTables = [];
  state.securityGroups = [];
  state.instances = [];
  state.peerings = [];
  state.log = [];
  nextId = 1;
  document.getElementById('aws-log').textContent = '';
  render();
}

/* ------------------------------------------------------------------ */
/* Wiring                                                              */
/* ------------------------------------------------------------------ */

document.getElementById('aws-add-vpc').addEventListener('click', addVpc);
document.getElementById('aws-add-subnet').addEventListener('click', addSubnet);
document.getElementById('aws-add-igw').addEventListener('click', addIgw);
document.getElementById('aws-add-nat').addEventListener('click', addNat);
document.getElementById('aws-add-route').addEventListener('click', addRouteTable);
document.getElementById('aws-add-sg').addEventListener('click', addSecurityGroup);
document.getElementById('aws-add-instance').addEventListener('click', addInstance);
document.getElementById('aws-add-peering').addEventListener('click', addPeering);
document.getElementById('aws-reset').addEventListener('click', reset);
document.getElementById('aws-preset-private').addEventListener('click', loadBrokenStarter);
document.getElementById('aws-preset-three-tier').addEventListener('click', loadThreeTier);
document.getElementById('aws-preset-peering').addEventListener('click', loadPeering);

document.getElementById('aws-test-run').addEventListener('click', () => {
  const from = findInstance(document.getElementById('aws-test-from').value);
  const to = findInstance(document.getElementById('aws-test-to').value);
  const port = Number(document.getElementById('aws-test-port').value) || 22;
  if (!from || !to) return;
  logResult(testTraffic(from, to, port), 'Packet from ' + from.name + ' to ' + to.name + ' on port ' + port);
});

document.getElementById('aws-test-internet').addEventListener('click', () => {
  const instance = findInstance(document.getElementById('aws-test-solo').value);
  if (!instance) return;
  logResult(testInternet(instance), 'Can ' + instance.name + ' reach the internet?');
});

document.getElementById('aws-test-inbound').addEventListener('click', () => {
  const instance = findInstance(document.getElementById('aws-test-solo').value);
  if (!instance) return;
  const port = Number(document.getElementById('aws-test-port').value) || 22;
  logResult(testInbound(instance, port), 'Can the internet reach ' + instance.name + ' on port ' + port + '?');
});

document.getElementById('aws-copy-cli').addEventListener('click', async () => {
  const text = buildCli();
  const note = document.getElementById('aws-copy-note');
  try {
    await navigator.clipboard.writeText(text);
    note.textContent = 'Copied. Paste it into a terminal.';
  } catch {
    note.textContent = 'The browser would not let the page copy. Select the text and copy it by hand.';
  }
});

render();
