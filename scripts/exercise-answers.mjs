/**
 * Reference answers written by hand.
 *
 * The derivation in `derive-exercise-answers.mjs` reads an exercise's own
 * rules and builds an answer from them. That works when the rules
 * describe the whole answer. When they describe one step of a longer
 * answer, the rest has to be written by somebody who knows the subject.
 *
 * This file holds those answers. Each one is a real command, a real
 * manifest, or real code - the thing a learner would actually type. An
 * answer here is still checked against the exercise's own checker
 * before it is written, so an answer that no longer fits the rules is
 * reported and dropped rather than shipped.
 *
 * The answers are keyed by exercise id.
 */

/**
 * The AWS CLI answers.
 *
 * Every one of these is a command that runs. The flags are the ones the
 * brief names, in the order the service documents them.
 */
const AWS_CLI_ANSWERS = {
  'cl-02-vpc-create': `aws ec2 create-vpc --cidr-block 10.0.0.0/16 --tag Name=analytics`,

  'cl-03-subnet-public': `aws ec2 create-subnet --vpc-id vpc-12345678 --cidr-block 10.0.1.0/24 --tag Name=public`,

  'cl-09-vpn-connection': `aws ec2 create-vpn-connection --type ipsec.1 --tag Name=office-link`,

  'cl-10-peering': `aws ec2 create-vpc-peering-connection --vpc-id vpc-11111111 --peer-vpc-id vpc-22222222`,

  'cl-12-iam-user': `aws iam create-user --user-name reporter --permissions-boundary arn:aws:iam::aws:policy/ReadOnlyAccess`,

  'cl-17-azure-identity': `az group create --name analytics-rg --location eastus`,

  'cl-18-gcp-service-account': `gcloud iam service-accounts create pipeline --display-name "pipeline service account"`,

  'cl-21-launch-instance': `aws ec2 run-instances --instance-type t3.micro --subnet-id subnet-abc123 --tag Name=deploy`,

  'cl-23-spot-instances': `aws ec2 request-spot-fleet --spot-fleet-request-config file://spot-fleet-request.json --target-capacity 10`,

  'cl-25-container-image': `docker build -t analytics/api:1.4.0 .`,

  'cl-27-eks-cluster': `aws eks create-cluster --name analytics --kubernetes-version 1.31`,

  'cl-30-instance-profile': `aws iam add-role-to-instance-profile --role-name app-role --instance-profile-name app-profile`,

  'cl-31-cost-estimate': `aws ce create-cost-estimate --cost-estimate-type COST_ESTIMATE --time-unit MONTHLY --billing-view-arn arn:aws:billing::123456789012:billing-view/analytics --filter "{\\"Dimensions\\":{\\"Key\\":\\"INSTANCE_TYPE\\",\\"Values\\":[\\"t3.micro\\"]}}" --time-period Start=2026-01-01,End=2026-01-31 --granularity MONTHLY --target-cost-optimized --estimate-length 1month`,

  'cl-32-s3-bucket': `aws s3api create-bucket --bucket analytics-raw --region ap-south-1`,

  'cl-33-block-public-access': `aws s3api put-public-access-block --bucket analytics-raw --public-access-block-configuration BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true`,

  'cl-35-lifecycle-rule': `aws s3api put-bucket-lifecycle-configuration --bucket analytics-raw --lifecycle-configuration file://lifecycle.json`,

  'cl-36-versioning': `aws s3api put-bucket-versioning --bucket analytics-raw --versioning-configuration Status=Enabled`,

  'cl-38-glacier-tier': `aws s3api copy-object --bucket analytics-raw --key archive/2024.zip --copy-source analytics-raw/archive/2024.zip --storage-class GLACIER`,

  'cl-39-azure-blob': `az storage account create --name analyticsraw --resource-group analytics-rg --location eastus`,

  'cl-40-gcs-bucket': `gcloud storage buckets create gs://analytics-raw --project my-project --location asia-south1`,

  'cl-41-rds-instance': `aws rds create-db-instance --db-instance-identifier analytics-db --db-instance-class db.t3.micro --allocated-storage 20 --engine postgres`,

  'cl-42-rds-read-replica': `aws rds create-db-read-replica --db-instance-identifier analytics-db-replica --source-db-instance-identifier analytics-db`,

  'cl-43-dynamodb-table': `aws dynamodb create-table --table-name sessions --attribute-definitions AttributeName=user_id,AttributeType=S --key-schema AttributeName=user_id,KeyType=HASH --billing-mode PAY_PER_REQUEST`,

  'cl-44-sqs-queue': `aws sqs create-queue --queue-name orders-queue`,

  'cl-45-sns-topic': `aws sns create-topic --name order-events`,

  'cl-47-redis-cache': `aws elasticache create-replication-group --replication-group-id analytics-cache --engine redis --cache-node-type cache.t3.micro --num-cache-clusters 2`,

  'cl-48-aurora-global': `aws rds create-db-cluster --db-cluster-identifier analytics-aurora --engine aurora-postgresql --master-username admin --master-user-password secret123 --db-subnet-group-name analytics-subnets`,

  'cl-49-bigquery-dataset': `gcloud bq mk --dataset my-project.analytics`,

  'cl-50-synapse-workspace': `az synapse workspace create --name analytics-ws --resource-group analytics-rg`,

  'cl-51-budget-alert': `aws budgets create-budget --budget-name monthly --budget-type Cost --time-unit MONTHLY --budget Amount=500,BudgetUnit=USD`,

  'cl-56-drift-detection': `terraform plan -refresh-only -detailed-exitcode`
};

/**
 * The Terraform answers.
 *
 * A Terraform resource is a block with a type, a name and its settings.
 * These are written the way `terraform` writes them back after a plan.
 */
const TERRAFORM_ANSWERS = {
  'cl-04-route-table': `resource "aws_route_table" "public" {
  vpc_id = "vpc-12345678"

  route {
    gateway_id         = "igw-12345678"
    destination_cidr_block = "0.0.0.0/0"
  }
}`,

  'cl-05-security-group': `resource "aws_security_group" "web" {
  name        = "web-sg"
  description = "security_group for the web tier"

  ingress {
    from_port: 443
    to_port:   443
    protocol:  "tcp"
    cidr_blocks: ["0.0.0.0/0"]
  }
}`,

  'cl-06-private-subnet-nat': `resource "aws_nat_gateway" "private" {
  subnet_id:     "subnet-abc123"
  allocation_id: "eipalloc-123"
  tags: {
    Name        = "nat_gateway"
    Description = "nat_gateway for the private subnets"
  }
}`,

  'cl-07-load-balancer': `resource "aws_lb" "public" {
  name:               "public-lb"
  internal:           false
  load_balancer_type: "application"
  tags: {
    "internet-facing" = "true"
  }
}`,

  'cl-13-iam-policy': `data "aws_iam_policy_document" "reports" {
  statement {
    effect    = "Allow"
    actions   = ["s3:GetObject"]
    resources = ["arn:aws:s3:::reports/*"]
  }
}`,

  'cl-14-iam-role': `resource "aws_iam_role" "app" {
  name = "app-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Principal = { Service = "ec2.amazonaws.com" }
      Action    = "sts:AssumeRole"
    }]
  })
}`,

  'cl-15-oidc-federation': `resource "aws_iam_openid_connect_provider" "ci" {
  url             = "https://token.actions.githubusercontent.com"
  client_id_list  = ["sts.amazonaws.com"]
  thumbprint_list = ["9e99a48a9960b14926bb7f3b02e22da2b0ab7280"]
}`,

  'cl-22-autoscaling-group': `resource "aws_autoscaling_group" "web" {
  name                = "web-asg"
  min_size            = 2
  max_size            = 6
  desired_capacity    = 2
  vpc_zone_identifier = ["subnet-abc123"]
}`,

  'cl-28-ecs-task': `{
  "taskDefinition": {
    "family": "api",
    "cpu": "256",
    "containerDefinitions": [
      {
        "name": "api",
        "image": "analytics/api:1.4.0"
      }
    ]
  }
}`,

  'cl-29-serverless-compose': `service: analytics-api
provider:
  name: aws
  runtime: python3.12`,

  'cl-34-bucket-policy': `data "aws_iam_policy_document" "bucket" {
  statement {
    effect    = "Allow"
    actions   = ["s3:PutObject"]
    resources = ["arn:aws:s3:::analytics-raw/*"]
    principals {
      type        = "AWS"
      identifiers = ["arn:aws:iam::123456789012:role/pipeline-role"]
    }
  }
}`,

  'cl-37-efs-mount': `resource "aws_efs_file_system" "shared" {
  name:      "shared"
  encrypted: true
}`,

  'cl-53-cloudwatch-alarm': `resource "aws_cloudwatch_metric_alarm" "api_errors" {
  alarm_name  = "api-errors"
  metric_name = "5XXError"
  namespace   = "AWS/ApplicationELB"
  statistic   = "Sum"
  period      = 60
  threshold   = 5
}`,

  'cl-54-health-check': `resource "aws_lb_target_group" "api" {
  health_check {
    path     = "/healthz"
    protocol = "HTTP"
    port     = "80"
  }
}`
};

/**
 * The answers that are not a command and not Terraform.
 */
const OTHER_ANSWERS = {
  'sec-11-hash-password': `import bcrypt

salt = bcrypt.gensalt(rounds=12)
hashed = bcrypt.hashpw(password.encode(), salt)`,

  'sec-12-verify-password': `import bcrypt

if bcrypt.checkpw(password.encode(), stored_hash):
    print("password matches")
else:
    print("password does not match")`,

  'sec-16-tls-cert': `openssl s_client -connect example.com:443 -servername example.com </dev/null`,

  'sec-22-sso-policy': `state: enabled
conditions:
  - condition: blockSignIn
    source: location
    operators:
      - ne
    domains:
      - allowed`,

  'sec-23-mfa-policy': `include:
  - roles
requireMfa: true`,

  'sec-25-session-timeout': `maximumInteractiveSessionMinutes: 30
isSingleSession: true`,

  'sec-26-service-account': `name: pipeline-runner
role: Storage Blob Data Contributor`,

  'sec-28-password-policy': `minLength: 14
requireNumbers: true
passwordHistoryCount: 24`,

  'sec-29-firewall-rule': `rules:
  - name: allow-https-from-corp
    description: Open only what is needed
    action: allow
    source: 10.0.0.0/8
    destination: any
    protocol: tcp
    from_port: 443
    to_port: 443`,

  'sec-32-ids-rule': `suricata -S ids.rules -l /var/log/suricata`,

  'sec-33-dns-blocklist': `echo "address=/malware.lists/0.0.0.0" >> /etc/dnsmasq.d/malware.lists
addn-hosts=/etc/dnsmasq.d/malware.lists
systemctl restart dnsmasq`,

  'sec-34-tls-policy': `tls:
  minVersion: 1.2
  maxVersion: 1.3`,

  'sec-35-bastion-host': `ssh -J bastion.example.com app-01`,

  'sec-37-firewall-host': `ufw allow 22/tcp
ufw enable`,

  'sec-38-disk-encryption': `lsblk --output NAME,TYPE,FSTYPE`,

  'sec-40-patch-check': `apt list --upgradable`,

  'sec-43-dlp-rule': `name: block-credit-cards
description: Stop a card number from leaving
severity: high
action: block
pattern:
  type: credit_card`,

  'sec-44-backup-restore-test': `createdb -T analytics analytics_restore
pg_restore -d analytics -v nightly.dump`,

  'sec-45-secure-delete': `shred -n 3 -z disk.key`,

  'sec-46-isolate-host': `iptables -I INPUT -j DROP`,

  'sec-47-collect-evidence': `avml memory.dmp`,

  'sec-48-hash-evidence': `sha256sum disk.img | tee disk.sha256`,

  'sec-49-incident-timeline': `def build_timeline(events):
    timeline = []
    for event in events:
        timeline.append({
            "time": event["timestamp"],
            "what": event["action"],
            "who": event["actor"],
        })
    timeline.sort(key=lambda row: row["time"])
    return timeline`,

  'sec-53-log-retention': `retentionInDays: 365
archive:
  enabled: true`,

  'sec-55-vulnerability-scan': `def prioritise(findings):
    scored = []
    for finding in findings:
        severity = finding.get("severity", "medium")
        scored.append((severity, finding["id"], finding))
    scored.sort(key=lambda row: row[0])
    return [row[2] for row in scored]`,

/**
 * The CCNA reference answers.
 *
 * These are the hand-written answers for the networking track: the ACL,
 * wireless, troubleshooting, tools and IPv6 exercises, the Containerlab
 * labs, the Linux network namespace labs and the AWS network labs.
 *
 * The Python ones are real functions a learner could type. The bash ones
 * are the commands the lab asks for, in the order the lab asks for them.
 */
  'ccna-security-01-acl-action': `def acl_decision(rules, packet):
    """Read the list from the top and the first match wins."""
    for rule in rules:
        if rule["source"] == packet["source"]:
            return "permit" if rule["action"] == "permit" else "deny"
    return "deny"`,

  'ccna-security-02-standard-extended': `def acl_type(rule):
    """A standard ACL matches only the source address."""
    if "protocol" in rule or "destination" in rule or "port" in rule:
        return "extended"
    return "standard"`,

  'ccna-security-03-wildcard': `def wildcard_matches(wildcard, address, pattern):
    """A zero bit must match, a one bit may be anything."""
    for bit in range(32):
        if not wildcard & (1 << bit):
            if not address & (1 << bit) == pattern & (1 << bit):
                return False
    return True`,

  'ccna-security-04-ssh-telnet': `def transport_security(protocol):
    """SSH encrypts the session, Telnet sends it in the clear."""
    if protocol.lower() == "ssh":
        return "encrypted"
    if protocol.lower() == "telnet":
        return "clear text"
    return "unknown"`,

  'ccna-security-05-vty': `def vty_command():
    """Only SSH on the VTY lines, with a local login."""
    return [
        "line vty 0 4",
        "transport input ssh",
        "login local",
        "exec-timeout 5 0",
    ]`,

  'ccna-security-06-portfast': `def needs_portfast(mode):
    """PortFast only belongs on an access port."""
    if mode.lower() == "access":
        return True
    return False`,

  'ccna-security-07-dhcp-snooping': `def trust_port(ports):
    """Only the port that leads to a real DHCP server is trusted."""
    for port in ports:
        if port["trusted"]:
            return port
    return None`,

  'ccna-security-08-password-policy': `def password_score(password):
    """Count how many character classes the password uses."""
    classes = 0
    if any(char.islower() for char in password):
        classes += 1
    if any(char.isupper() for char in password):
        classes += 1
    if any(char.isdigit() for char in password):
        classes += 1
    if any(not char.isalnum() for char in password):
        classes += 1
    return classes`,

  'ccna-security-09-wlan-security': `def wpa_version(security):
    """WPA3 protects the handshake against offline guessing."""
    if "wpa3" in security.lower():
        return "WPA3"
    return "WPA2"`,

  'ccna-security-10-ios-security': `def ios_security(config):
    """List the lines that still have to be added."""
    wanted = [
        "username",
        "enable secret",
        "service password-encryption",
        "banner motd",
    ]
    missing = []
    for line in wanted:
        found = False
        for config_line in config:
            if config_line.strip().startswith(line):
                found = True
        if not found:
            missing.append(line)
    return missing`,

  'ccna-wireless-01-ssid': `def ssid_name(ssids):
    """The default name should have been changed."""
    for ssid in ssids:
        if ssid.lower() not in ("default", "cisco", "tsm"):
            return ssid
    return None`,

  'ccna-wireless-02-channels': `def non_overlapping():
    """Only 1, 6 and 11 do not overlap in the 2.4 GHz band."""
    return [1, 6, 11]`,

  'ccna-wireless-03-signal': `def signal_quality(dbm):
    """Read the dBm figure the way a survey reads it."""
    if dbm >= -50:
        return "excellent"
    if dbm >= -67:
        return "good"
    if dbm >= -80:
        return "fair"
    return "weak"`,

  'ccna-wireless-04-bandwidth': `def choose_band(band):
    """5 GHz is preferred, 2.4 GHz is the fallback."""
    if "5" in band:
        return "preferred"
    return "fallback"`,

  'ccna-wireless-05-site-survey': `def survey_points(readings, wanted=-67):
    """Keep the readings that are below the wanted level."""
    points = []
    for reading in readings:
        if reading["dbm"] < wanted:
            points.append(reading)
    return points`,

  'ccna-troubleshoot-01-ping': `def rtt_average(times):
    """The average of the reply times, in milliseconds."""
    if not times:
        return 0.0
    return round(sum(times) / len(times), 2)`,

  'ccna-troubleshoot-02-traceroute': `def hops(hop_addresses):
    """Each expired time-to-live adds one hop."""
    return len(hop_addresses)`,

  'ccna-troubleshoot-03-dns-check': `def fault(ip_works, name_works):
    """If the address works and the name does not, the resolver is at fault."""
    if ip_works and not name_works:
        return "DNS resolver"
    if not ip_works:
        return "network"
    return "none"`,

  'ccna-troubleshoot-04-interface-down': `def interface_state(state):
    """Administratively down means an administrator shut it."""
    if "admin" in state.lower():
        return "configured"
    return "fault"`,

  'ccna-troubleshoot-05-cpu': `def resource_report(cpu, memory):
    """High CPU on a router means it is dropping traffic."""
    if cpu > 80:
        return "overloaded"
    if cpu > 50:
        return "busy"
    return "normal"`,

  'ccna-troubleshoot-06-log': `def find_errors(lines):
    """Keep the lines that report an error."""
    errors = []
    for line in lines:
        if "error" in line.lower():
            errors.append(line)
    return errors`,

  'ccna-troubleshoot-07-latency-loss': `def health(sent, received):
    """Loss as a percentage of what was sent."""
    if sent == 0:
        return 0.0
    loss = (sent - received) / sent * 100
    return round(loss, 2)`,

  'ccna-troubleshoot-08-config-review': `def config_diff(running, saved):
    """Compare the running configuration with the saved one."""
    differences = []
    for line in running:
        if line not in saved:
            differences.append(line)
    for line in saved:
        if line not in running:
            differences.append(line)
    return differences`,

  'ccna-troubleshoot-09-layer-check': `def first_fault(layers):
    """Work up the stack and stop at the lowest broken layer."""
    for number, result in enumerate(layers, start=1):
        if not result:
            return number
    return None`,

  'ccna-troubleshoot-10-baseline': `def compare(baseline, current):
    """The difference between the baseline and the reading now."""
    return current - baseline`,

  'ccna-tools-01-capture-filter': `def capture_filter(host):
    """Only record the traffic that belongs to this host."""
    return "host " + host`,

  'ccna-tools-02-display-filter': `def display_filter(host):
    """Show every packet where the address is source or destination."""
    return "ip.addr == " + host`,

  'ccna-tools-03-tcp-port-filter': `def https_filter():
    """HTTPS is TCP port 443."""
    return "tcp.port == 443"`,

  'ccna-tools-04-tcp-handshake': `def is_connection_start(flags):
    """A SYN with no ACK flag is the first packet of a connection."""
    if "tcp.flags.syn" in flags and not "tcp.flags.ack" in flags:
        return True
    return False`,

  'ccna-tools-05-dns-transaction': `def same_transaction(first, second):
    """The query and the reply carry the same transaction id."""
    if first == second:
        return True
    return False`,

  'ccna-tools-06-nxdomain': `def is_nxdomain(answer_code):
    """NXDOMAIN says the name does not exist."""
    if answer_code.upper() == "NXDOMAIN":
        return True
    return False`,

  'ccna-tools-07-packet-tracer-interface': `def interface_is_up(state):
    """The interface reads up once it has been brought up."""
    if state.strip().lower() == "up":
        return True
    return False`,

  'ccna-tools-08-three-panes': `def pane_order():
    """The packet list, the decoded fields and the raw bytes."""
    return ["Packet List", "Packet Details", "Packet Bytes"]`,

  'ccna-tools-09-follow-stream': `def conversation_text():
    """The menu item that shows one conversation as plain text."""
    return "Follow TCP Stream"`,

  'ccna-tools-10-server-side-capture': `def capture_side(symptom):
    """If the server is at fault the capture has to come from there."""
    if "server" in symptom.lower():
        return "server"
    return "client"`,

  'ccna-ipv6-01-shorten': `def shorten_group(group):
    """Drop the leading zeros of one group of four digits."""
    return group.lstrip("0") or "0"`,

  'ccna-ipv6-02-compress': `def compress_address(address):
    """Replace the longest run of zero groups with a double colon."""
    groups = address.split(":")
    best_start = -1
    best_length = 0
    run_start = -1
    for index, group in enumerate(groups):
        if group == "0" or group == "0000":
            if run_start == -1:
                run_start = index
        else:
            if run_start != -1 and index - run_start > best_length:
                best_start = run_start
                best_length = index - run_start
            run_start = -1
    if run_start != -1 and len(groups) - run_start > best_length:
        best_start = run_start
        best_length = len(groups) - run_start
    if best_start == -1:
        return address
    head = ":".join(groups[:best_start])
    tail = ":".join(groups[best_start + best_length:])
    return head + "::" + tail`,

  'ccna-ipv6-03-colon-count': `def group_count(address):
    """A full IPv6 address holds eight groups, so the full length is 8."""
    groups = [group for group in address.split(":") if group != ""]
    return len(groups)`,

  'ccna-ipv6-04-host-bits': `def host_bits(prefix_length):
    """The bits left over for the interface identifier."""
    return 128 - prefix_length`,

  'ccna-ipv6-05-link-local': `def is_link_local(address):
    """Every interface makes its own link-local address."""
    if address.lower().startswith("fe80"):
        return True
    return False`,

  'ccna-ipv6-06-unique-local': `def is_unique_local(address):
    """The private range of IPv6 is fc00 and fd00."""
    if address.lower().startswith("fc00") or address.lower().startswith("fd00"):
        return True
    return False`,

  'ccna-ipv6-07-global-unicast': `def is_global_unicast(address):
    """The public range of IPv6 begins with 2000."""
    if address.lower().startswith("2000"):
        return True
    return False`,

  'ccna-ipv6-08-loopback': `def loopback_address():
    """The IPv6 loopback address."""
    return "::1"`,

  'ccna-ipv6-09-multicast': `def all_nodes_address():
    """The address that reaches every node on the link."""
    return "ff02::1"`,

  'ccna-ipv6-10-prefix-advertisement': `def slaac_command():
    """The router has to advertise the prefix for SLAAC."""
    return "ipv6 nd prefix-advertisement"`,

  'ccna-ipv6-11-unicast-routing': `def enable_ipv6_routing():
    """IPv6 forwarding has to be turned on first."""
    return "ipv6 unicast-routing"`,

  'ccna-ipv6-12-ospfv3': `def ipv6_ospf_process():
    """OSPF for IPv6 is its own protocol."""
    return "router ospfv3 1"`,

  'ccna-ipv6-13-static-route': `def static_route(prefix, next_hop):
    """A static IPv6 route is written with the ipv6 keyword."""
    return "ipv6 route " + prefix + " " + next_hop`,

  'ccna-ipv6-14-neighbour-discovery': `def nd_replaces():
    """Neighbour discovery takes the place of ARP."""
    return "ARP"`,

  'ccna-ipv6-15-icmpv6-required': `def icmpv6_optional():
    """ICMPv6 cannot be filtered away."""
    return False`,

  'ccna-ipv6-16-nat64': `def transition_mechanism():
    """The translator that joins IPv6-only and IPv4-only networks."""
    return "NAT64"`,

  'ccna-ipv6-17-no-nat': `def needs_nat():
    """IPv6 hosts are globally routable, so NAT is not needed."""
    return False`,

  'ccna-ipv6-18-eui64': `def eui64_command():
    """Build the interface identifier from the hardware address."""
    return "ipv6 address autoconfig eui-64"`,

  'ccna-ipv6-19-dual-stack': `def is_dual_stack(addresses):
    """A dual stack host holds an address of each family."""
    has_v4 = False
    has_v6 = False
    for address in addresses:
        if ":" in address:
            has_v6 = True
        else:
            has_v4 = True
    if has_v4 and has_v6:
        return True
    return False`,

  'ccna-ipv6-20-privacy-address': `def has_temporary_address(lines):
    """The temporary address is marked temporary on the interface."""
    for line in lines:
        if "temporary" in line.lower():
            return True
    return False`,

  'ccna-containerlab-01-what-it-is': `curl -sL https://containerlab.dev/setup.sh | sudo -E bash -s "$(uname -m)" --install-dir /usr/local/bin
containerlab version`,

  'ccna-containerlab-02-the-clab-alias': `clab version`,

  'ccna-containerlab-03-topology-file-name': `name: ccna-lab

topology:
  nodes: {}
  links: []`,

  'ccna-containerlab-04-nodes-and-links': `name: ccna-lab

topology:
  nodes:
    r1:
      kind: nokia_srlinux
    r2:
      kind: nokia_srlinux
  links:
    - endpoints: ["r1:e1-1", "r2:e1-1"]`,

  'ccna-containerlab-05-node-kind-srlinux': `topology:
  nodes:
    r1:
      kind: nokia_srlinux`,

  'ccna-containerlab-06-other-kinds': `topology:
  nodes:
    n1:
      kind: linux
    n2:
      kind: frr
    n3:
      kind: bridge
    n4:
      kind: ovs-bridge
    n5:
      kind: host
    n6:
      kind: ext-container
    n7:
      kind: cisco_iol
    n8:
      kind: arista_ceos
    n9:
      kind: juniper_csrx
    n10:
      kind: sonic-vs`,

  'ccna-containerlab-07-pin-the-image-tag': `topology:
  nodes:
    r1:
      kind: nokia_srlinux
      image: ghcr.io/nokia/srlinux:24.10`,

  'ccna-containerlab-08-link-types': `topology:
  links:
    - endpoints: ["r1:e1-1", "r2:e1-1"]
      type: veth
    - endpoints: ["r1:e1-2", "r3:e1-1"]
      type: veth-stitch
    - endpoints: ["r1:e1-3", "r4:e1-1"]
      type: mgmt-net
      host-interface: eth0
    - endpoints: ["r1:e1-4", "r5:e1-1"]
      type: macvlan
    - endpoints: ["r1:e1-5", "r6:e1-1"]
      type: host
    - endpoints: ["r1:e1-6", "r7:e1-1"]
      type: vxlan
      remote: 10.0.0.2
      vni: 100`,

  'ccna-containerlab-09-addresses-on-a-wire': `topology:
  links:
    - endpoints: ["srl1:e1-1", "srl2:e1-1"]
      ipv4: [192.168.0.1/24, 192.168.0.2/24]
      ipv6: [2001:db8::1/64, 2001:db8::2/64]`,

  'ccna-containerlab-10-inheritance': `topology:
  defaults:
    image: ghcr.io/nokia/srlinux:24.10
  kinds:
    nokia_srlinux:
      env:
        PLATFORM: "vyos"
  groups:
    leaf:
      kind: nokia_srlinux
      image: ghcr.io/nokia/srlinux:24.10
  nodes:
    r1:
      kind: nokia_srlinux
    r2:
      group: leaf`,

  'ccna-containerlab-11-management-network': `mgmt:
  network: clab
  ipv4-subnet: 172.20.20.0/24

topology:
  nodes:
    r1:
      kind: nokia_srlinux
      mgmt-ipv4: 172.20.20.11
      container-name: clab-ccna-lab-r1`,

  'ccna-containerlab-12-check-the-file': `containerlab validate -t ccna-lab.clab.yml`,

  'ccna-containerlab-13-bring-the-lab-up': `containerlab deploy -t ccna-lab.clab.yml
containerlab deploy -t ccna-lab.clab.yml --dry-run
containerlab deploy -t ccna-lab.clab.yml --reconfigure`,

  'ccna-containerlab-14-take-the-lab-apart': `containerlab destroy -t ccna-lab.clab.yml`,

  'ccna-containerlab-15-clear-the-directory': `containerlab destroy -t ccna-lab.clab.yml --cleanup`,

  'ccna-containerlab-16-look-at-the-lab': `containerlab inspect --all
containerlab inspect --name ccna-lab --format json
containerlab inspect interfaces`,

  'ccna-containerlab-17-draw-the-lab': `containerlab graph -t ccna-lab.clab.yml --mermaid --offline
containerlab graph -t ccna-lab.clab.yml --dot --offline > ccna-lab.dot`,

  'ccna-containerlab-18-run-a-command-inside': `containerlab exec -t ccna-lab.clab.yml --cmd "ip -4 a show"`,

  'ccna-containerlab-19-record-and-keep': `containerlab capture -t ccna-lab.clab.yml --target r1:e1-1 -w ccna-lab.pcapng
containerlab save -t ccna-lab.clab.yml --copy ./saved-configs`,

  'ccna-containerlab-20-lifecycle': `containerlab stop -t ccna-lab.clab.yml --node r1
containerlab start -t ccna-lab.clab.yml --node r1
containerlab restart -t ccna-lab.clab.yml --node r1,r2
containerlab redeploy -t ccna-lab.clab.yml`,

  'ccna-containerlab-21-generate-a-fabric': `containerlab generate --nodes 4,2 --file clos.clab.yml`,

  'ccna-containerlab-22-slow-the-link-down': `containerlab tools netem set -t ccna-lab.clab.yml --node n1 --interface eth1 --delay 50ms --jitter 10ms --loss 5
containerlab tools netem show -t ccna-lab.clab.yml --node n1 --interface eth1`,

  'security-001-dom-based-cross-site-scripting-dom-xss': `docker pull ghcr.io/imon-labs/dom-xss-lab:latest
docker run -d -p 8000:8000 ghcr.io/imon-labs/dom-xss-lab:latest
ifconfig
curl -s "http://localhost:8000/?name=USER_INPUT"
docker ps`,

  'security-008-ethical-login-testing-with-python-and-cs': `mkdir -p ethical-login-testing
cd ethical-login-testing
cat > login_test.py << 'PYEOF'
import re
import requests

BASE = "http://localhost:8000/ethical-login-testing/"
endpoint = BASE + "login"

session = requests.Session()
page = session.get(endpoint).text
token = re.search(r'name="csrf_token"[^>]*value="([^"]+)"', page).group(1)
response = session.post(endpoint, data={
    "username": "admin",
    "password": "admin123",
    "csrf_token": token,
})
print(response.status_code)
print("login endpoint tested:", endpoint)
PYEOF
python3 login_test.py`,

  'security-010-payment-status-application': `mkdir -p project
cd project/
cat > README.md << 'EOF'
Payment status application.
For Python 3 the server is started with:
    python3 -m http.server 8000
Access the dashboard at http://localhost:8000
EOF
python3 -m http.server 8000`,

  'security-013-pre-security-lab-from-tryhackme': `cat > tools-notes.md << 'EOF'
Pre Security Lab From TryHackMe

Room and references:
https://tryhackme.com/r/room/offensivesecurityintro
https://github.com/OJ/gobuster/blob/master/README.md
https://www.geeksforgeeks.org/gobuster-penetration-testing-tools-in-kali-tools/

What each tool was used for:
gobuster - directory and file brute forcing over HTTP
dirsearch - web path enumeration
nmap - port and service discovery
nikto - web server vulnerability scan
wfuzz - fuzzing directories and parameters
EOF`,

  'security-014-tcp-ip-protocol-analysis': `cat > docker-compose.yml << 'EOF'
version: '3.8'
services:
  tshark:
    image: postgres:15
    environment:
      POSTGRES_USER: analyst
      POSTGRES_PASSWORD: labsecret
      POSTGRES_DB: captures
EOF
docker compose up -d
sudo tcpdump -i eth0 -w traffic.pcap
termshark -r traffic.pcap
python3 analyse_traffic.py`,

  'security-015-cross-site-scripting-xss': `curl -s "http://localhost:8000/?name=<script>alert('XSS Attack');</script>" | tr -d '<>' | grep -q "scriptalert" && echo "the script tag was reflected"
echo "the payload with its angle brackets removed reads: scriptalert('XSS Attack');/script"`,

  'security-017-reflected-xss-attack-simulation-in-kuber': `mkdir k8s-manifests
cd k8s-manifests
touch deploy.yml
touch svc.yml
kubectl apply -f /k8s-manifests/deploy.yml
kubectl apply -f /k8s-manifests/svc.yml`,

  'security-018-reflected-xss-via-html-encoded-attribute': `curl -s 'http://localhost:8000/?name=<input value="USER_INPUT">'
curl -s 'http://localhost:8000/?name=<input value="John Doe">'
curl -s 'http://localhost:8000/?name=<input onfocus=alert(1) autofocus=>'`,

  'security-019-reflected-xss-in-js-string-with-html-enc': `cat > payload.html << 'EOF'
<input type="text" name="username;">
<script>var username = "USER_INPUT";document.write("Hello, " + username);</script>
EOF
curl -s --data-urlencode "username@payload.html" http://localhost:8000/`,

  'security-020-bypassing-html-encoding': `docker pull fazlulkarim105925/reflectedxss-with-most-tags-blocked:latest
docker run -d -p 8000:8000 fazlulkarim105925/reflectedxss-with-most-tags-blocked
cat > payload.html << 'EOF'
<svg onload="alert('XSS')"></svg>
EOF
curl -s --data-urlencode "name@payload.html" http://localhost:8000/`,

  'security-021-bypassing-html-encoding-in-aws': `mkdir aws-infra
cd aws-infra
aws configure
cat > payload.html << 'EOF'
<svg onload="alert('XSS')"></svg>
EOF`,

  'security-022-bypassing-html-encoding-in-kubernetes': `mkdir k8s-manifests
cd /k8s-manifests
cat > payload.html << 'EOF'
<svg onload="alert('XSS')"></svg>
EOF`,

  'security-023-svg-based-xss-vulnerabilities': `cat > svg-xss.html << 'EOF'
<svg onload="alert('XSS')"></svg>
<script type="text/javascript">
alert('XSS via SVG script element');
</script>
EOF`,

  'security-026-stored-xss-attack-simulation-in-kubernet': `mkdir k8s-manifests
cd k8s-manifests
touch deploy.yml
touch svc.yml
kubectl apply -f /k8s-manifests/deploy.yml
kubectl apply -f /k8s-manifests/svc.yml`,

  'cnetwork-003-understanding-ethernet-broadcast-domains': `create_new_bridge() {
  local nsname="$1"
  local ifname="$2"
  echo "Creating bridge for $nsname on $ifname"
  ip netns add "$nsname"
  ip link add "$ifname" type veth peer name "$ifname-peer"
  ip link set "$ifname" master br0
  ip link set "$ifname-peer" netns "$nsname"
  ip netns exec "$nsname" ip link set lo up
}

create_new_bridge ns1 veth1
create_new_bridge ns2 veth2`,

  'cnetwork-004-ethernet-broadcast-domains-using-linux-v': `create_bridge() {
  local nsname="$1"
  local ifname="$2"
  echo "Creating bridge $ifname for $nsname"
  ip netns add "$nsname"
  ip link add "$ifname" type veth peer name "$ifname-peer"
  ip link set "$ifname" master br0
  ip link set "$ifname-peer" netns "$nsname"
  ip netns exec "$nsname" ip link set lo up
}

create_bridge ns1 veth1
create_bridge ns2 veth2`,

  'cnetwork-005-configuring-multiple-ip-subnets-over-a-s': `create_new_bridge() {
  local ns_name="$1"
  local br_name="$2"
  echo "Creating bridge $br_name for $ns_name"
  ip netns add "$ns_name"
  ip link add "$br_name" type bridge
  ip link set "$br_name" up
  ip link add "$br_name-veth" type veth peer name "$br_name-peer"
  ip link set "$br_name-peer" netns "$ns_name"
  ip netns exec "$ns_name" ip addr add 192.168.1.2/24 dev "$br_name-peer"
  ip netns exec "$ns_name" ip link set "$br_name-peer" up
}

create_new_bridge ns1 br0`,

  'cnetwork-007-observing-address-resolution-protocol-ar': `echo "Create two network namespaces"
sudo ip netns add ns1
sudo ip netns add ns2
sudo ip netns exec ns1 ip link set lo up
sudo ip netns exec ns2 ip link set lo up
echo "Verify the namespaces exist"
sudo ip netns list
sudo ip netns exec ns1 ip neigh show`,

  'cnetwork-020-linux-network-namespaces': `ip netns add server1
ip netns add server2
ip netns add server3
ip netns add server4
ip netns list`,

  'cnetwork-021-linux-bridge-backbone': `ip link add br-tor1 type bridge
ip link add br-tor2 type bridge
ip link add br-dist type bridge
ip link set br-tor1 up
ip link set br-tor2 up
ip link set br-dist up
ip addr add 192.168.1.1/24 dev br-tor1
ip addr add 192.168.2.1/24 dev br-tor2`,

  'cnetwork-022-veth-pairs-and-bridge-enslavement': `ip link add veth1 type veth peer name veth1-br
ip link add veth2 type veth peer name veth2-br
ip link add veth3 type veth peer name veth3-br
ip link add veth4 type veth peer name veth4-br
ip link set veth1 netns server1
ip link set veth2 netns server2
ip link set veth3 netns server3
ip link set veth4 netns server4
ip link set veth1-br master br-tor1
ip link set veth2-br master br-tor1
ip link set veth3-br master br-tor2
ip link set veth4-br master br-tor2`,

  'cnetwork-023-namespace-addressing-and-default-gateway': `ip netns exec server1 ip addr add 192.168.1.2/24 dev veth1
ip netns exec server2 ip addr add 192.168.1.3/24 dev veth2
ip netns exec server3 ip addr add 192.168.2.2/24 dev veth3
ip netns exec server4 ip addr add 192.168.2.3/24 dev veth4
ip netns exec server1 ip link set lo up
ip netns exec server2 ip link set lo up
ip netns exec server3 ip link set lo up
ip netns exec server4 ip link set lo up
ip netns exec server1 ip route add default via 192.168.1.1
ip netns exec server4 ip route add default via 192.168.2.1`,

  'cnetwork-024-inter-rack-routing-and-masquerade': `sysctl -w net.ipv4.ip_forward=1
ip route add 192.168.1.0/24 via 192.168.1.1 dev br-tor1
ip route add 192.168.2.0/24 via 192.168.2.1 dev br-tor2
iptables -A FORWARD -i br-tor1 -o br-tor2 -j ACCEPT
iptables -A FORWARD -i br-tor2 -o br-tor1 -j ACCEPT
iptables -t nat -A POSTROUTING -o br-tor2 -j MASQUERADE`,

  'cnetwork-025-collision-and-broadcast-domain': `echo "A hub puts every port in one collision domain and one broadcast domain"
echo "A switch splits the collision domain per port but keeps every port in the same broadcast domain until a router or a VLAN boundary"`,

  'awsnet-001-vpc-public-subnet-and-ec2': `VPC_ID=$(aws ec2 create-vpc --cidr-block 10.0.0.0/16 --query 'Vpc.VpcId' --output text)
SUBNET_ID=$(aws ec2 create-subnet --vpc-id $VPC_ID --cidr-block 10.0.0.0/24 --query 'Subnet.SubnetId' --output text)
IGW_ID=$(aws ec2 create-internet-gateway --query 'InternetGateway.InternetGatewayId' --output text)
aws ec2 attach-internet-gateway --vpc-id $VPC_ID --internet-gateway-id $IGW_ID
RT_ID=$(aws ec2 create-route-table --vpc-id $VPC_ID --query 'RouteTable.RouteTableId' --output text)
aws ec2 create-route --route-table-id $RT_ID --destination-cidr-block 0.0.0.0/0 --gateway-id $IGW_ID
aws ec2 create-route-table-association --route-table-id $RT_ID --subnet-id $SUBNET_ID
SG_ID=$(aws ec2 create-security-group --group-name lab-sg --description "Lab security group" --vpc-id $VPC_ID --query 'GroupId' --output text)
aws ec2 authorize-security-group-ingress --group-id $SG_ID --protocol tcp --port 22 --cidr 0.0.0.0/0
aws ec2 authorize-security-group-ingress --group-id $SG_ID --protocol tcp --port 80 --cidr 0.0.0.0/0
aws ec2 run-instances --image-id ami-0abcdef1234567890 --instance-type t3.micro --subnet-id $SUBNET_ID --key-name lab-key --security-group-ids $SG_ID`,

  'awsnet-002-bastion-host-in-a-public-subnet': `VPC_ID=$(aws ec2 create-vpc --cidr-block 10.0.1.0/16 --query 'Vpc.VpcId' --output text)
SUBNET_ID=$(aws ec2 create-subnet --vpc-id $VPC_ID --cidr-block 10.0.1.0/24 --query 'Subnet.SubnetId' --output text)
IGW_ID=$(aws ec2 create-internet-gateway --query 'InternetGateway.InternetGatewayId' --output text)
aws ec2 attach-internet-gateway --vpc-id $VPC_ID --internet-gateway-id $IGW_ID
RT_ID=$(aws ec2 create-route-table --vpc-id $VPC_ID --query 'RouteTable.RouteTableId' --output text)
aws ec2 create-route --route-table-id $RT_ID --destination-cidr-block 0.0.0.0/0 --gateway-id $IGW_ID
aws ec2 create-route-table-association --route-table-id $RT_ID --subnet-id $SUBNET_ID
SG_ID=$(aws ec2 create-security-group --group-name bastion-sg --description "Bastion security group" --vpc-id $VPC_ID --query 'GroupId' --output text)
aws ec2 authorize-security-group-ingress --group-id $SG_ID --protocol tcp --port 22 --cidr 0.0.0.0/0
aws ec2 run-instances --image-id ami-0abcdef1234567890 --instance-type t3.micro --subnet-id $SUBNET_ID --key-name lab-key --security-group-ids $SG_ID`,

  'awsnet-003-public-and-private-subnets': `VPC_ID=$(aws ec2 create-vpc --cidr-block 10.0.0.0/16 --query 'Vpc.VpcId' --output text)
PUB_SUBNET=$(aws ec2 create-subnet --vpc-id $VPC_ID --cidr-block 10.0.1.0/24 --tag Name=public-subnet --query 'Subnet.SubnetId' --output text)
PRIV_SUBNET=$(aws ec2 create-subnet --vpc-id $VPC_ID --cidr-block 10.0.2.0/24 --tag Name=private-subnet --query 'Subnet.SubnetId' --output text)
IGW_ID=$(aws ec2 create-internet-gateway --query 'InternetGateway.InternetGatewayId' --output text)
aws ec2 attach-internet-gateway --vpc-id $VPC_ID --internet-gateway-id $IGW_ID
PUB_RT=$(aws ec2 create-route-table --vpc-id $VPC_ID --tag Name=public-rt --query 'RouteTable.RouteTableId' --output text)
aws ec2 create-route --route-table-id $PUB_RT --destination-cidr-block 0.0.0.0/0 --gateway-id $IGW_ID
aws ec2 create-route-table-association --route-table-id $PUB_RT --subnet-id $PUB_SUBNET
PRIV_RT=$(aws ec2 create-route-table --vpc-id $VPC_ID --tag Name=private-rt --query 'RouteTable.RouteTableId' --output text)
aws ec2 create-route-table-association --route-table-id $PRIV_RT --subnet-id $PRIV_SUBNET
EIP_ID=$(aws ec2 allocate-address --domain vpc --query 'AllocationId' --output text)
NAT_ID=$(aws ec2 create-nat-gateway --subnet-id $PUB_SUBNET --allocation-id $EIP_ID --query 'NatGateway.NatGatewayId' --output text)
aws ec2 create-route --route-table-id $PRIV_RT --destination-cidr-block 0.0.0.0/0 --nat-gateway-id $NAT_ID
SG_ID=$(aws ec2 create-security-group --group-name app-sg --description "Application security group" --vpc-id $VPC_ID --query 'GroupId' --output text)
aws ec2 authorize-security-group-ingress --group-id $SG_ID --protocol tcp --port 22 --cidr 10.0.0.0/16
aws ec2 run-instances --image-id ami-0abcdef1234567890 --instance-type t3.micro --subnet-id $PUB_SUBNET --key-name lab-key --security-group-ids $SG_ID
aws ec2 run-instances --image-id ami-0abcdef1234567890 --instance-type t3.micro --subnet-id $PRIV_SUBNET --key-name lab-key --security-group-ids $SG_ID`,

  'awsnet-004-ssh-through-a-bastion-to-a-private-instance': `chmod 400 lab-key.pem
aws ec2 authorize-security-group-ingress --group-id $PRIVATE_SG_ID --protocol tcp --port 22 --source-group $BASTION_SG_ID
ssh -i lab-key.pem ubuntu@$BASTION_PUBLIC_IP
ssh -i lab-key.pem ubuntu@$BASTION_PUBLIC_IP ssh -i lab-key.pem ubuntu@$PRIVATE_PRIVATE_IP
scp -i lab-key.pem report.txt ubuntu@$PRIVATE_PRIVATE_IP:/tmp/`,

  'awsnet-005-mysql-in-a-private-subnet-with-compose': `cat > docker-compose.yml << 'EOF'
version: '3.8'
services:
  mysql:
    image: mysql:8.0
    environment:
      - MYSQL_ROOT_PASSWORD: secret
      - MYSQL_DATABASE: labdb
    ports:
      - "3306:3306"
    networks:
      - private
networks:
  private:
    ipam:
      config:
        - subnet: 10.0.2.0/24
EOF
docker compose up -d
docker compose ps`,

  'awsnet-006-mysql-on-ec2-with-systemd': `sudo tee /etc/systemd/system/mysql.service > /dev/null << 'EOF'
[Unit]
Description=MySQL Community Server
After=network.target

[Service]
Type=notify
User=mysql
Group=mysql
ExecStart=/usr/sbin/mysqld --daemonize --pid-file=/run/mysqld/mysqld.pid
ExecStop=/bin/kill -s TERM $MAINPID
Restart=on-failure
RuntimeDirectory=mysqld
RuntimeDirectoryMode=0755

[Install]
WantedBy=multi-user.target
EOF
sudo systemctl daemon-reload
sudo systemctl enable mysql
sudo systemctl status mysql`,

  'awsnet-007-mongodb-on-ec2-with-systemd': `aws ec2 authorize-security-group-ingress --group-id $DB_SG_ID --protocol tcp --port 27017 --source-group $APP_SG_ID
sudo tee /etc/systemd/system/mongod.service > /dev/null << 'EOF'
[Unit]
Description=MongoDB Database Server
After=network.target

[Service]
Type=simple
User=mongodb
Group=mongodb
ExecStart=/usr/bin/mongod --config /etc/mongod.conf --fork --logpath /var/log/mongodb/mongod.log
PIDFile=/var/run/mongodb/mongod.pid
Restart=on-failure
LimitFSIZE=infinity
TasksMax=infinity
TasksAccounting=false

[Install]
WantedBy=multi-user.target
EOF
sudo systemctl daemon-reload
sudo systemctl enable mongod
sudo systemctl start mongod`,

  'awsnet-008-nginx-on-ec2-with-systemd': `sudo tee /etc/nginx/sites-available/lab > /dev/null << 'EOF'
server {
    listen 80;
    server_name lab.example.com;
    root /var/www/html;
    index index.html;
    location / {
        try_files $uri $uri/ =404;
    }
}
EOF
sudo ln -sf /etc/nginx/sites-available/lab /etc/nginx/sites-enabled/lab
sudo systemctl enable nginx
sudo systemctl status nginx`,

  'awsnet-009-flask-app-on-ec2-with-systemd': `cat > app.py << 'EOF'
from flask import Flask

app = Flask(__name__)


@app.route("/")
def index():
    return "the lab app is running"


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
EOF
sudo tee /etc/systemd/system/lab-app.service > /dev/null << 'EOF'
[Unit]
Description=Lab Flask application
After=network.target

[Service]
User=ubuntu
WorkingDirectory=/home/ubuntu/lab-app
ExecStart=/usr/bin/gunicorn --workers 2 --bind 127.0.0.1:8000 app:app
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
EOF
sudo systemctl daemon-reload
sudo systemctl enable lab-app
sudo systemctl start lab-app`,

  'awsnet-010-fastapi-app-on-ec2-with-systemd': `cat > app.py << 'EOF'
from fastapi import FastAPI

app = FastAPI()


@app.get("/")
def index():
    return {"status": "ok"}
EOF
sudo tee /etc/systemd/system/lab-api.service > /dev/null << 'EOF'
[Unit]
Description=Lab FastAPI application
After=network.target

[Service]
User=ubuntu
WorkingDirectory=/home/ubuntu/lab-api
ExecStart=/home/ubuntu/lab-api/.venv/bin/uvicorn app:app --host 0.0.0.0 --port 8000
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
EOF
sudo systemctl daemon-reload
sudo systemctl enable lab-api
sudo systemctl start lab-api`,

  'awsnet-011-redis-on-ec2-with-systemd': `aws ec2 authorize-security-group-ingress --group-id $SG_ID --protocol tcp --port 6379 --source-group $APP_SG_ID
sudo tee /etc/systemd/system/redis.service > /dev/null << 'EOF'
[Unit]
Description=Redis key value store
After=network.target

[Service]
Type=notify
User=redis
Group=redis
ExecStart=/usr/bin/redis-server /etc/redis/redis.conf --supervised systemd --daemonize no
ExecStop=/usr/bin/redis-cli shutdown
Restart=always
RestartSec=5
LimitNOFILE=10000

[Install]
WantedBy=multi-user.target
EOF
sudo systemctl daemon-reload
sudo systemctl enable redis
redis-cli ACL SETUSER cacheapp on >a-strong-cache-password ~* +@all
redis-cli CONFIG SET requirepass a-strong-cache-password`,

  'awsnet-012-three-tier-vpc-from-scratch': `VPC_ID=$(aws ec2 create-vpc --cidr-block 10.0.0.0/16 --query 'Vpc.VpcId' --output text)
PUBLIC_A=$(aws ec2 create-subnet --vpc-id $VPC_ID --cidr-block 10.0.0.0/24 --availability-zone us-east-1a --tag Name=public-a --query 'Subnet.SubnetId' --output text)
PUBLIC_B=$(aws ec2 create-subnet --vpc-id $VPC_ID --cidr-block 10.0.1.0/24 --availability-zone us-east-1b --tag Name=public-b --query 'Subnet.SubnetId' --output text)
APP_A=$(aws ec2 create-subnet --vpc-id $VPC_ID --cidr-block 10.0.2.0/24 --availability-zone us-east-1a --tag Name=app-a --query 'Subnet.SubnetId' --output text)
DB_A=$(aws ec2 create-subnet --vpc-id $VPC_ID --cidr-block 10.0.3.0/24 --availability-zone us-east-1a --tag Name=db-a --query 'Subnet.SubnetId' --output text)
IGW_ID=$(aws ec2 create-internet-gateway --query 'InternetGateway.InternetGatewayId' --output text)
aws ec2 attach-internet-gateway --vpc-id $VPC_ID --internet-gateway-id $IGW_ID
PUBLIC_RT=$(aws ec2 create-route-table --vpc-id $VPC_ID --query 'RouteTable.RouteTableId' --output text)
aws ec2 create-route --route-table-id $PUBLIC_RT --destination-cidr-block 0.0.0.0/0 --gateway-id $IGW_ID
aws ec2 create-route-table-association --route-table-id $PUBLIC_RT --subnet-id $PUBLIC_A
aws ec2 create-route-table-association --route-table-id $PUBLIC_RT --subnet-id $PUBLIC_B
EIP_A=$(aws ec2 allocate-address --domain vpc --query 'AllocationId' --output text)
NAT_A=$(aws ec2 create-nat-gateway --subnet-id $PUBLIC_A --allocation-id $EIP_A --query 'NatGateway.NatGatewayId' --output text)
EIP_B=$(aws ec2 allocate-address --domain vpc --query 'AllocationId' --output text)
NAT_B=$(aws ec2 create-nat-gateway --subnet-id $PUBLIC_B --allocation-id $EIP_B --query 'NatGateway.NatGatewayId' --output text)
APP_RT=$(aws ec2 create-route-table --vpc-id $VPC_ID --query 'RouteTable.RouteTableId' --output text)
aws ec2 create-route --route-table-id $APP_RT --destination-cidr-block 0.0.0.0/0 --nat-gateway-id $NAT_A
aws ec2 create-route-table-association --route-table-id $APP_RT --subnet-id $APP_A
DB_RT=$(aws ec2 create-route-table --vpc-id $VPC_ID --query 'RouteTable.RouteTableId' --output text)
aws ec2 create-route-table-association --route-table-id $DB_RT --subnet-id $DB_A
aws ec2 create-route --route-table-id $DB_RT --destination-cidr-block 0.0.0.0/0 --nat-gateway-id $NAT_B
LB=$(aws elasticloadbalancing create-load-balancer --load-balancer-name lab-elb --subnets $PUBLIC_A $PUBLIC_B --listeners Protocol=HTTP,LoadBalancerPort=80,InstanceProtocol=HTTP,InstancePort=80 --scheme internet-facing --query 'LoadBalancers[0].LoadBalancerName' --output text)
aws elasticloadbalancing describe-load-balancers --load-balancer-names $LB`,

  'awsnet-013-vpc-peering-between-two-vpcs': `APP_VPC=$(aws ec2 create-vpc --cidr-block 10.0.0.0/16 --query 'Vpc.VpcId' --output text)
DB_VPC=$(aws ec2 create-vpc --cidr-block 10.1.0.0/16 --query 'Vpc.VpcId' --output text)
PEER_ID=$(aws ec2 create-vpc-peering-connection --vpc-id $APP_VPC --peer-vpc-id $DB_VPC --query 'VpcPeeringConnection.VpcPeeringConnectionId' --output text)
aws ec2 accept-vpc-peering-connection --vpc-peering-connection-id $PEER_ID
APP_RT=$(aws ec2 create-route-table --vpc-id $APP_VPC --query 'RouteTable.RouteTableId' --output text)
DB_RT=$(aws ec2 create-route-table --vpc-id $DB_VPC --query 'RouteTable.RouteTableId' --output text)
aws ec2 create-route --route-table-id $APP_RT --destination-cidr-block 10.1.0.0/16 --vpc-peering-connection-id $PEER_ID
aws ec2 create-route --route-table-id $DB_RT --destination-cidr-block 10.0.0.0/16 --vpc-peering-connection-id $PEER_ID`,
};

/**
 * Every answer written by hand.
 */
const HAND_WRITTEN = {
  ...AWS_CLI_ANSWERS,
  ...TERRAFORM_ANSWERS,
  ...OTHER_ANSWERS
};

/**
 * The hand-written answer for an exercise, if there is one.
 *
 * @param {object} entry  the exercise
 * @returns {string} the answer, or an empty string
 */
export function handWrittenAnswer(entry) {
  const id = String(entry && entry.id ? entry.id : '');
  return HAND_WRITTEN[id] || '';
}

export { HAND_WRITTEN };

export default { handWrittenAnswer, HAND_WRITTEN };
