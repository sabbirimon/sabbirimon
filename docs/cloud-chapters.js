/**
 * The Cloud Lab chapters.
 *
 * The course is organised around the concepts the three clouds share — the network, the identity, the compute, the storage, the data and the bill — rather than around the services, because the services change and the concepts do not.
 *
 * Every chapter carries a goal, the study material with worked
 * examples, the exam instructions and the outcome, so the panel
 * above the rail teaches before the task is attempted.
 */

/** The course card the catalog shows for this track. */
export const CLOUD_COURSE = {
  name: 'The Cloud Bench: AWS, Azure and GCP',
  level: 'Intermediate',
  hours: 'About 50 hours',
  free: true,
  topics: [
    'The shared vocabulary: what the three clouds call the same thing',
    'The virtual network: the VPC, the subnet, the gateway and the route',
    'Routing, security groups, the load balancer and the DNS name',
    'Hybrid and multi-cloud: the VPN, the peering and the resolver',
    'Identity: the user, the role, the policy and the boundary',
    'Federation, OIDC, MFA and the service account',
    'Compute: the instance, the autoscaling group and the spot fleet',
    'Serverless: the function, the container service and the composed service',
    'Storage: the bucket, the policy, the lifecycle and the versioning',
    'Shared filesystems, the archive tier and the object stores',
    'Data: the managed database, the replica, the cache and the queue',
    'Analytics warehouses and the data services',
    'The bill: budgets, tags, alarms and the cost of an instance-hour',
    'Drift, backups, health checks and leaving the cloud'
  ],
  outcome: 'You can put an application on any of the three clouds, know which service each piece belongs in, and read the bill well enough to know what it is charging you for.',
  needs: 'You need to know the shell and the basics of networking. Every command in this course is safe to read before you run it; the free tiers are enough to follow along.',
  tools: [
    {
      name: 'AWS CLI',
      purpose: 'The command line for AWS. Almost every question you have about AWS can be answered with it, and the answer includes the exact command to fix it.',
      download: 'https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html',
      linkText: 'The AWS CLI docs',
      tutorial: [
        'Install it and run "aws configure" to set the region and the credentials.',
        'Check it works with "aws sts get-caller-identity".',
        'Find what is running with "aws ec2 describe-instances".',
        'Read the help before you run anything unfamiliar: "aws ec2 create-vpc help".'
      ],
      code: 'aws configure\naws sts get-caller-identity\naws ec2 describe-instances --output table\naws ec2 create-vpc --help'
    },
    {
      name: 'Azure CLI',
      purpose: 'The command line for Azure. It works with a subscription rather than with an account, and every resource has a resource group above it.',
      download: 'https://learn.microsoft.com/cli/azure/install-azure-cli',
      linkText: 'The Azure CLI docs',
      tutorial: [
        'Install it and run "az login" to sign in.',
        'List the subscriptions with "az account list".',
        'Set the default with "az account set --subscription <id>".',
        'See the resource groups with "az group list".'
      ],
      code: 'az login\naz account list\naz account set --subscription 00000000-0000-0000-0000-000000000000\naz group list'
    },
    {
      name: 'gcloud',
      purpose: 'The command line for Google Cloud. It works with projects, and the project is what everything belongs to.',
      download: 'https://cloud.google.com/sdk/docs/install',
      linkText: 'The gcloud docs',
      tutorial: [
        'Install the SDK and run "gcloud init".',
        'List the projects with "gcloud projects list".',
        'Set the active project with "gcloud config set project".',
        'See the resources with "gcloud compute instances list".'
      ],
      code: 'gcloud init\ngcloud projects list\ngcloud config set project my-project\ngcloud compute instances list'
    },
    {
      name: 'Terraform',
      purpose: 'The tool that describes the infrastructure in code, so the network that exists and the network that is written cannot drift apart.',
      download: 'https://developer.hashicorp.com/terraform/downloads',
      linkText: 'The Terraform docs',
      tutorial: [
        'Install it and run "terraform init" in a directory with a configuration.',
        'Run "terraform plan" and read the diff before anything is created.',
        'Run "terraform apply" and confirm when it asks.',
        'Run "terraform show" to see what is actually deployed.'
      ],
      code: 'terraform init\nterraform plan\nterraform apply\nterraform show\nterraform plan -refresh-only'
    }
  ]
};

/** The chapter material, keyed by the chapter name the track shows. */
export const CLOUD_CHAPTERS = {
  'Cloud · Networking': {
    goal: 'Build the network the application sits in, and control what can reach what.',
    material: [
      {
        title: 'The three clouds, the same seven things',
        body: 'Every cloud is the same set of ideas with different names. A virtual network is a VPC in AWS, a virtual network in Azure and a VPC network in GCP. A subnet is a subnet in all three. The point of learning them as one course is that you learn the idea once and then look up the name, rather than learning four separate networks.',
        code: 'AWS    VPC, subnet, internet gateway, NAT gateway, route table, security group\nAzure  Virtual network, subnet, gateway, NAT gateway, route table, NSG\nGCP    VPC network, subnetwork, Cloud NAT, Cloud Router, route, firewall rule',
        chart: {
          kind: 'bar',
          title: 'The same idea under three names',
          caption: 'One course covers the concept; the three clouds only change the words you look up.',
          data: [
            { label: 'AWS', value: 1, color: '#ffb86c' },
            { label: 'Azure', value: 1, color: '#65b2ff' },
            { label: 'GCP', value: 1, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'The address plan comes before the machines',
        body: 'A virtual network is one block of addresses, carved into subnets. The carving is a design decision, not an accident: a public subnet for the things the internet reaches, private subnets for the things it does not, and enough address space left over to grow into. Understating the address space is the mistake that costs the most, because renumbering a live network is painful.',
        code: '10.0.0.0/16   the whole VPC\n10.0.1.0/24   public   — load balancer, NAT gateway\n10.0.2.0/24   private  — application instances\n10.0.3.0/24   private  — databases\n10.0.4.0/24   spare    — room to grow'
      },
      {
        title: 'Public and private, and the NAT gateway',
        body: 'An instance in a public subnet has a public address and can be reached from the internet. An instance in a private subnet cannot, which is what you want for a database. But the private instances still need to reach the internet to download packages and call APIs. The NAT gateway is the way out: it lives in a public subnet, the private route sends traffic to it, and nothing comes back in.',
        code: 'resource "aws_nat_gateway" "this" {\n  subnet_id     = aws_subnet.public.id\n  allocation_id = aws_eip.this.id\n}\n\n# and the private route table sends 0.0.0.0/0 to it\n  destination_cidr_block = "0.0.0.0/0"\n  nat_gateway_id         = aws_nat_gateway.this.id',
        chart: {
          kind: 'bar',
          title: 'Who can reach whom',
          caption: 'A public instance is reachable from the internet; a private one reaches it only through the NAT gateway.',
          data: [
            { label: 'Public instance — inbound from the internet', value: 1, color: '#f92672' },
            { label: 'Private instance — inbound from the internet', value: 0, color: '#95ffa4' },
            { label: 'Private instance — outbound through the NAT', value: 1, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'The route table decides the path',
        body: 'A route table is a list of destination and target pairs, and the most specific destination wins. A route to `10.0.2.0/24` sends that traffic inside the VPC; a route to `0.0.0.0/0` sends everything else to the internet gateway. The default route in a private subnet points at the NAT gateway rather than the internet gateway, and that one word is the difference between a private instance and a public one.',
        code: 'resource "aws_route" "private_default" {\n  route_table_id         = aws_route_table.private.id\n  destination_cidr_block = "0.0.0.0/0"\n  nat_gateway_id         = aws_nat_gateway.this.id\n}',
        chart: {
          kind: 'bar',
          title: 'How the most specific route wins',
          caption: 'A /24 route beats the default route, and that is how traffic is kept inside the network.',
          data: [
            { label: '10.0.2.0/24 — prefix length', value: 24, color: '#65b2ff' },
            { label: '0.0.0.0/0 — prefix length', value: 0, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'The security group is the stateful firewall',
        body: 'A security group is a set of rules attached to the instances. It is stateful: if you allow a request in, the reply is allowed out automatically, so you never write a return rule. It only ever denies implicitly — there is no deny rule, and a rule with a source of `0.0.0.0/0` is how a group becomes the reason for an incident.',
        code: 'resource "aws_security_group" "web" {\n  name = "web-sg"\n  ingress {\n    from_port   = 443\n    to_port     = 443\n    protocol    = "tcp"\n    cidr_blocks = ["0.0.0.0/0"]\n  }\n  egress {\n    from_port   = 0\n    to_port     = 0\n    protocol    = "-1"\n    cidr_blocks = ["0.0.0.0/0"]\n  }\n}',
        chart: {
          kind: 'bar',
          title: 'What a stateful rule saves you',
          caption: 'An allowed reply comes back automatically, so you never write the return rule.',
          data: [
            { label: 'Rules you write for a request', value: 1, color: '#65b2ff' },
            { label: 'Rules you would write without state', value: 2, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'The load balancer and the health check',
        body: 'A load balancer takes one address and spreads the traffic over several instances, so you can replace an instance without the caller noticing. Its health check is the part that matters: it decides which instances are in rotation. A health check on a path that returns 404 tells the load balancer the healthy instances are broken, and it takes all of them out of service.',
        code: 'resource "aws_lb" "public" {\n  name               = "public-lb"\n  load_balancer_type = "application"\n  internal           = false\n}\n\nhealth_check {\n  path     = "/healthz"\n  protocol = "HTTP"\n  port     = "80"\n}',
        chart: {
          kind: 'bar',
          title: 'A health check that returns 404',
          caption: 'The load balancer believes every instance is broken and takes all of them out of service.',
          data: [
            { label: 'Instances in rotation', value: 0, color: '#f92672' },
            { label: 'Instances out of service', value: 3, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'The name that points at the load balancer',
        body: 'An alias record points a DNS name at a load balancer rather than at an address, so the name survives the load balancer being replaced. A normal `A` record with an address is a trap: the moment that instance is resized the name is wrong, and nothing tells you.',
        code: 'resource "aws_route53_record" "api" {\n  name = "api.example.com"\n  type = "A"\n  alias {\n    name                   = aws_lb.public.dns_name\n    zone_id                = aws_lb.public.zone_id\n    evaluate_target_health = true\n  }\n}'
      },
      {
        title: 'Reaching the cloud from the office',
        body: 'A site-to-site VPN joins the office network to the cloud network so the office can address the cloud instances as if they were local. A peering connection joins two VPCs inside one cloud. Neither is the same as a transit gateway, which joins many of them and is where the routing starts to matter.',
        code: 'aws ec2 create-vpn-connection --type ipsec.1 \\\n  --connection-options \'{"StaticRoutesOnly":true}\' \\\n  --tag-specifications \'ResourceType="vpn-connection",Tags=[{Key=Name,Value=office-link}]\''
      },
      {
        title: 'One resolver for two networks',
        body: 'In a hybrid network the same name can mean different things inside and outside. The cloud resolver forwards the private zones to the office resolver and answers the public ones itself, so a machine in the cloud reaches the office by name without a hosts file.',
        code: 'aws route53 create-vpc-association-authorization \\\n  --vpc-id vpc-12345678 \\\n  --hosted-zone-id Z123456789\n\naws route53 create-resolver-rule \\\n  --domain-name "corp.example.com" \\\n  --rule-type FORWARD \\\n  --target-addresses Id=rt-12345678'
      }
    ],
    exam: 'Plan an address space for a VPC, create the VPC and a public and a private subnet, write the route table that sends private traffic through a NAT gateway, write a security group that opens only 443, and put a load balancer with a correct health check in front of it.',
    outcome: 'You can lay out a cloud network, explain what every route and rule is for, and put a public entry point in front of private workloads.'
  },
  'Cloud · Identity': {
    goal: 'Control who may do what, and make the machine identities as disciplined as the human ones.',
    material: [
      {
        title: 'The identity is the boundary',
        body: 'In a cloud, the security boundary is the identity, not the network. A network rule can be forgotten; an identity policy is evaluated every time a request is made and is attached to the thing that made it. That is why the identity is the first thing to design and the last thing to loosen.',
        code: 'the request arrives\n  → who is making it?  (the principal)\n  → what are they allowed to do?  (the policy)\n  → on which resource?  (the resource ARN)\n  → allowed or denied'
      },
      {
        title: 'Users, roles and the difference between them',
        body: 'A user is a person and has credentials. A role is not a person and has no credentials of its own — it is a set of permissions that something borrows for a limited time. Service roles are the reason a workload does not need a stored key, and policies attached to roles are the reason its permissions can be reviewed in one place.',
        code: 'aws iam create-user --user-name reporter \\\n  --permissions-boundary arn:aws:iam::aws:policy/ReadOnlyAccess\n\naws iam create-role --role-name app-role \\\n  --assume-role-policy-document \'{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Principal":{"Service":"ec2.amazonaws.com"},"Action":"sts:AssumeRole"}]}\'',
        chart: {
          kind: 'bar',
          title: 'What each identity carries',
          caption: 'A person has credentials; a role has permissions and borrows a credential for a limited time.',
          data: [
            { label: 'User — stored credentials', value: 1, color: '#f92672' },
            { label: 'Role — stored credentials', value: 0, color: '#95ffa4' },
            { label: 'Role — short-lived credentials', value: 1, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'The least-privilege policy',
        body: 'A policy has three parts: the effect, the actions and the resources. The commonest mistake is `Action: "*"` on `Resource: "*"`, which is the same as having no policy at all. The useful question is not "what does this role need to do?" but "what does it need to do, and to which resources?" — and the answer is usually a small list of specific actions on a specific bucket.',
        code: '{\n  "Version": "2012-10-17",\n  "Statement": [{\n    "Effect": "Allow",\n    "Action": ["s3:GetObject"],\n    "Resource": "arn:aws:s3:::reports/*"\n  }]\n}',
        chart: {
          kind: 'bar',
          title: 'A wildcard policy against a scoped one',
          caption: 'The wildcard is the same as having no policy, and it is the commonest thing to find in a review.',
          data: [
            { label: 'Wildcard — actions granted', value: 100, color: '#f92672' },
            { label: 'Scoped — actions granted', value: 3, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'Federation and OIDC',
        body: 'A CI system, a laptop and a partner application should all sign in with an identity they already have rather than with a key you stored. OpenID Connect is the protocol that turns "I am the CI system" into a token the cloud trusts. The trust policy names the issuer and the audience, and both must match exactly, because a mismatch is a way in.',
        code: 'resource "aws_iam_openid_connect_provider" "ci" {\n  url             = "https://token.actions.githubusercontent.com"\n  client_id_list  = ["sts.amazonaws.com"]\n  thumbprint_list = ["6938fd4d98bab03faadb97b34396831e3780aea1"]\n}'
      },
      {
        title: 'The second factor',
        body: 'A password is one factor. Requiring a second one changes the arithmetic for an attacker: a stolen password is no longer enough. It is worth requiring it for the accounts that can change money, change permissions or change the perimeter, and worth enforcing it centrally rather than asking people to remember to turn it on.',
        code: '{\n  "Conditions": {\n    "users": {\n      "include": [ "admin" ],\n      "requireMfa": true\n    }\n  }\n}'
      },
      {
        title: 'The secrets and the rotation',
        body: 'A password in the configuration file is in the repository, in every clone and in every build log. It belongs in the secret store, and it should rotate — not because the current value is known to be wrong, but because a password that never rotates is a password that will be leaked eventually. The rotation has to be designed so the old and the new both work during the switch.',
        code: 'def rotate_secret(secret_name, generate):\n    version = generate()\n    store.write(secret_name, version, stage="AWSCURRENT")\n    return version'
      },
      {
        title: 'The permissions nobody uses',
        body: 'Every granted permission is risk with no benefit until it is used. Access review finds the permissions that were granted for a project that has ended, the roles that were attached for an incident that is over, and the keys that were issued for a machine that was replaced. It is dull work and it is the work that keeps the boundary meaningful.',
        code: 'def unused_permissions(policies, usage):\n    granted = {a for p in policies for a in p["actions"]}\n    used = set(usage)\n    return sorted(granted - used)'
      }
    ],
    exam: 'Create a user with a permissions boundary, write a least-privilege policy for a role, attach that role to an instance through an instance profile, set up OIDC federation for the CI system, require MFA for the administrators, and write the function that finds the permissions nobody uses.',
    outcome: 'You can design an identity model where a person and a machine each have the least permission their work needs, and find the grants that were left behind.'
  },
  'Cloud · Compute': {
    goal: 'Run the application, size it to the load, and change it without stopping the service.',
    material: [
      {
        title: 'The instance and what it costs',
        body: 'An instance is billed per instance-hour, and the instance-hours you pay for are the hours it is running, not the hours you use it. A stopped instance keeps its disk, its snapshot schedule and sometimes its public address. That is why the difference between "running" and "stopped" is not a small saving.',
        code: 'aws ec2 run-instances \\\n  --image-id ami-12345678 \\\n  --instance-type t3.micro \\\n  --subnet-id subnet-abc123 \\\n  --key-name deploy \\\n  --tag-specifications \'ResourceType=instance,Tags=[{Key=Name,Value=web-1}]\'',
        chart: {
          kind: 'bar',
          title: 'What you pay for in each state',
          caption: 'You pay for the hours it runs, not the hours you use it; a stopped instance keeps its disk.',
          data: [
            { label: 'Running — billed hours', value: 1, color: '#f92672' },
            { label: 'Stopped — billed hours', value: 0, color: '#95ffa4' },
            { label: 'Running — disk retained', value: 1, color: '#ffb86c' },
            { label: 'Stopped — disk retained', value: 1, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'The instance types and the burst credit',
        body: 'The general purpose family gives you a balance of compute and memory. The compute optimised family gives you more compute for the same memory, and the memory optimised family gives you more memory. The `t` family is burstable: it has a baseline it can sustain and a credit balance that lets it burst, and it runs at the baseline once the credits run out. A workload that always bursts is cheaper on a `m` family than on a `t` family of the same size.',
        code: 't3.micro    2 vCPU, 1 GiB      baseline 10% — burstable\nm7i.large   2 vCPU, 8 GiB      sustained\nc7i.xlarge  4 vCPU, 8 GiB      sustained, compute heavy\nr7i.large   2 vCPU, 16 GiB     sustained, memory heavy',
        chart: {
          kind: 'bar',
          title: 'The three instance families',
          caption: 'The burstable family runs at its baseline once the credits are gone, which is the surprise.',
          data: [
            { label: 'General purpose', value: 2, color: '#65b2ff' },
            { label: 'Compute optimised', value: 3, color: '#ffb86c' },
            { label: 'Memory optimised', value: 2, color: '#b9a6ff' },
            { label: 'Burstable — baseline', value: 1, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The autoscaling group',
        body: 'An autoscaling group keeps a minimum number of instances running, scales out when the load rises and scales in when it falls, and replaces an instance that fails. The target is a metric and a target value: fifty per cent CPU means fifty per cent CPU. The floor matters as much as the ceiling — a minimum of two means a second instance survives the first one failing.',
        code: 'resource "aws_autoscaling_group" "web" {\n  name             = "web-asg"\n  min_size         = 2\n  max_size         = 10\n  desired_capacity = 2\n  target_group_arns = [aws_lb_target_group.web.arn]\n}',
        chart: {
          kind: 'bar',
          title: 'The floor and the ceiling',
          caption: 'The minimum matters as much as the target: two instances survive the first one failing.',
          data: [
            { label: 'Minimum instances', value: 2, color: '#95ffa4' },
            { label: 'Target CPU per cent', value: 50, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'Spot instances',
        body: 'Spot capacity is spare capacity sold at a discount, and the cloud may reclaim it with two minutes of notice. That makes it right for batch work, for a queue of jobs and for anything that can be started again, and wrong for a single instance serving a user. The interruption notice is a chance to checkpoint and move on, and a system that ignores it will lose work.',
        code: 'aws ec2 request-spot-fleet \\\n  --spot-fleet-request-config \'{"SpotFleetType":"request-fleet","TargetCapacity":10}\'',
        chart: {
          kind: 'bar',
          title: 'What the notice gives you',
          caption: 'Two minutes is enough to checkpoint and move on, and a system that ignores it loses work.',
          data: [
            { label: 'Notice in minutes', value: 2, color: '#f92672' },
            { label: 'Price against on-demand per cent', value: 70, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'The serverless function',
        body: 'A function is billed by the request and by the time it runs, not by the time it exists. That changes the design: the cost of an idle service is zero, and the cost of a service that fans out badly is enormous. The limits are what catch people — the memory, the timeout, the payload size and the number of concurrent executions.',
        code: 'def lambda_handler(event, context):\n    return {"statusCode": 200, "body": "ok"}\n\n# the timeout is set on the function, not in the code',
        chart: {
          kind: 'bar',
          title: 'What a function is billed on',
          caption: 'Requests and running time are billed; the time it exists is not.',
          data: [
            { label: 'Requests', value: 1, color: '#65b2ff' },
            { label: 'Running time', value: 1, color: '#ffb86c' },
            { label: 'Idle time', value: 0, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'The container and the registry',
        body: 'An image is built once and runs the same everywhere, which removes the "works on my machine" problem entirely. The image is built in stages so the dependency layer is cached, and it is pushed to a registry that the deployment pulls from. The tag is a name that can be moved, so a production deployment pins the digest.',
        code: 'docker build -t analytics/api:1.4.0 .\ndocker push analytics/api:1.4.0\n\n# the immutable reference\nanalytics/api@sha256:9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08'
      },
      {
        title: 'The container service',
        body: 'A managed Kubernetes service runs the control plane for you, and a managed container service runs the tasks. The difference is who owns what: with Kubernetes you own the pods, the deployments and the networking, and the cloud owns the masters; with ECS you own the tasks and the service, and the cloud owns the rest. Choose on how much of the platform you want to operate.',
        code: 'aws eks create-cluster --name analytics --kubernetes-version 1.31\naws ecs run-task --cluster analytics --task-definition api:1'
      },
      {
        title: 'The role on the instance',
        body: 'An instance that needs to reach a service should get its permissions from a role, through an instance profile, rather than from a key stored on its disk. The instance then asks for temporary credentials that expire, so a snapshot of the disk contains nothing useful.',
        code: 'aws iam create-instance-profile --instance-profile-name app-profile\naws iam add-role-to-instance-profile \\\n  --instance-profile-name app-profile \\\n  --role-name app-role'
      }
    ],
    exam: 'Launch an instance of a named type into a subnet, put it behind an autoscaling group with a floor of two, request a spot fleet for the batch work, write a serverless handler, build and push a container image and pin the deployment to its digest.',
    outcome: 'You can run an application on instances, on containers or as a function, size it to the load and understand what each of those choices costs.'
  },
  'Cloud · Storage': {
    goal: 'Store the data so that it is reachable, private, cheap and still there when you need it.',
    material: [
      {
        title: 'The bucket and its two halves',
        body: 'The object store is a flat namespace of keys and values, not a filesystem. There is no directory, only keys that happen to look like paths, and there is no rename — a rename is a copy and a delete. That is why the key design matters, and why an object store is right for data and wrong for a database.',
        code: 'aws s3api create-bucket --bucket analytics-raw --region ap-south-1\n\naws s3 cp s3://analytics-raw/2026/01/15/events.parquet \\\n  s3://analytics-raw/archive/2026/events-2026-01-15.parquet',
        chart: {
          kind: 'bar',
          title: 'What an object store has and has not',
          caption: 'There is no directory and no rename, so a rename is a copy and a delete.',
          data: [
            { label: 'Flat key namespace', value: 1, color: '#65b2ff' },
            { label: 'Directories', value: 0, color: '#f92672' },
            { label: 'Rename', value: 0, color: '#f92672' }
          ]
        }
      },
      {
        title: 'Private by default, and how it stops being',
        body: 'A bucket is private and nothing in it is readable until something says otherwise. Three things can change that: the bucket public access block, a bucket policy, and an object ACL. The public access block is the safety net that stops the other two from making the bucket public, and it should be on before the bucket is used for anything.',
        code: 'aws s3api put-public-access-block \\\n  --bucket analytics-raw \\\n  --public-access-block-configuration \\\n  "BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true"',
        chart: {
          kind: 'bar',
          title: 'The three things that can open a bucket',
          caption: 'The public access block is the safety net, and it should be on before the bucket is used.',
          data: [
            { label: 'Public access block', value: 1, color: '#95ffa4' },
            { label: 'Bucket policy', value: 1, color: '#ffb86c' },
            { label: 'Object ACL', value: 1, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The bucket policy',
        body: 'A bucket policy is attached to the bucket and grants permissions to principals. The resource is the thing being granted on, and getting it right matters: a policy that allows `s3:GetObject` on `arn:aws:s3:::analytics-raw/*` grants it on the objects but not on the bucket itself, and a policy that allows it on the bucket but not the objects lets the reader list but not read.',
        code: '{\n  "Statement": [{\n    "Effect": "Allow",\n    "Principal": {"AWS": "arn:aws:iam::123456789012:role/pipeline-role"},\n    "Action": ["s3:PutObject"],\n    "Resource": "arn:aws:s3:::analytics-raw/*"\n  }]\n}'
      },
      {
        title: 'Versioning and the deleted object',
        body: 'With versioning on, a delete writes a delete marker rather than removing anything, and the old version is still there. That is the difference between an accident and a catastrophe, and it is why versioning is worth its cost on anything you cannot recreate. The cost is that every write keeps the previous copy, which the lifecycle rule is there to bound.',
        code: 'aws s3api put-bucket-versioning \\\n  --bucket analytics-raw \\\n  --versioning-configuration Status=Enabled\n\n# and to bring an old version back\naws s3api list-object-versions --bucket analytics-raw --prefix reports/',
        chart: {
          kind: 'bar',
          title: 'What a delete does with versioning on',
          caption: 'The delete writes a marker and the old version is still there.',
          data: [
            { label: 'Versions kept after a delete', value: 1, color: '#95ffa4' },
            { label: 'Versions kept without versioning', value: 0, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The lifecycle rule',
        body: 'Objects move between storage classes as they age: standard, then infrequent access, then archive, then gone. The rule sets the transitions and the expiry. The expiry is the part that needs a decision rather than a default, because the deletion of an object is irreversible and the bill that motivated it will still be there next month.',
        code: 'aws s3api put-bucket-lifecycle-configuration \\\n  --bucket analytics-raw \\\n  --lifecycle-configuration file://lifecycle.json\n\n{\n  "Rules": [{\n    "ID": "tier-and-expire",\n    "Status": "Enabled",\n    "Transitions": [\n      {"Days": 30, "StorageClass": "STANDARD_IA"},\n      {"Days": 90, "StorageClass": "GLACIER"}\n    ],\n    "Expiration": {"Days": 365}\n  }]\n}'
      },
      {
        title: 'The shared filesystem',
        body: 'A block device can be attached to one instance at a time, which is what a database wants and what a shared application directory does not. An elastic filesystem can be mounted by many instances at once over the network, so several machines see the same files. It is the right answer for shared configuration and the wrong one for a database.',
        code: 'resource "aws_efs_file_system" "shared" {\n  name       = "shared"\n  encrypted  = true\n  throughput_mode = "generalPurpose"\n}'
      },
      {
        title: 'The archive tier',
        body: 'The archive tier is cheap per gigabyte and slow to retrieve, with a retrieval charge and a minimum storage duration. It is right for data that is genuinely cold and wrong for anything you need this afternoon. Moving an object into it is a copy, not a move: the copy takes the class and the original stays where it was until it is deleted.',
        code: 'aws s3api copy-object \\\n  --bucket analytics-raw \\\n  --key archive/2024.zip \\\n  --copy-source analytics-raw/archive/2024.zip \\\n  --metadata-directive REPLACE \\\n  --storage-class GLACIER'
      },
      {
        title: 'The same idea in the other two clouds',
        body: 'Azure calls the bucket a storage account and the object a blob; GCP calls it a bucket and the object an object. The concepts are identical: the same public access block, the same policy, the same versioning and the same lifecycle, with different names and different command lines. Learning one thoroughly and translating is faster than learning three shallowly.',
        code: 'az storage account create --name analyticsraw --resource-group analytics-rg --location eastus\n\ngcloud storage buckets create gs://analytics-raw --location=asia-south1'
      }
    ],
    exam: 'Create a bucket with the public access block on, write a bucket policy that grants one role write access to the objects, turn on versioning, write the lifecycle rule that moves objects to the archive tier and expires them, and create the shared filesystem.',
    outcome: 'You can store data in an object store that is private by default, tiered so the cold data is cheap, and recoverable when something is deleted by accident.'
  },
  'Cloud · Data': {
    goal: 'Put the data where the right queries run, and let the parts of the system that do not need to be together be apart.',
    material: [
      {
        title: 'The managed database',
        body: 'A managed database is a database the cloud patches, backs up and monitors, and the one thing it still lets you get wrong is the size. The instance class sets the memory and the compute, and memory is the one that runs out first: a query that spills to disk is a query that is a hundred times slower.',
        code: 'aws rds create-db-instance \\\n  --db-instance-identifier analytics-db \\\n  --db-instance-class db.t3.micro \\\n  --engine postgres \\\n  --allocated-storage 20 \\\n  --master-username admin \\\n  --master-user-password "$DB_PASSWORD"',
        chart: {
          kind: 'bar',
          title: 'Why memory is the thing that runs out first',
          caption: 'A query that spills to disk is a query that is a hundred times slower.',
          data: [
            { label: 'Query in memory', value: 1, color: '#95ffa4' },
            { label: 'Query spilling to disk', value: 100, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The read replica',
        body: 'A read replica is a copy that serves reads. Reporting queries, exports and analytics go to the replica so they cannot slow the application down, and they can be scaled separately. The price is that the replica lags: it is asynchronous, so a write is not immediately visible on the replica. A flow that writes and then immediately reads from the replica will sometimes miss its own write.',
        code: 'aws rds create-db-read-replica \\\n  --db-instance-identifier analytics-db-replica \\\n  --source-db-instance-identifier analytics-db \\\n  --db-instance-class db.t3.micro',
        chart: {
          kind: 'bar',
          title: 'What the replica does and does not give you',
          caption: 'It takes the read load off the primary, and it lags, so a write-then-read can miss its own write.',
          data: [
            { label: 'Reads served by the replica', value: 1, color: '#95ffa4' },
            { label: 'Read-your-write guaranteed', value: 0, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The key-value table',
        body: 'A key-value table is a hash table that scales out by splitting the key space into partitions. It is right for data you address by key — a session, a setting, a lookup — and wrong for data you want to query by anything else, because there is no join and no secondary index to speak of. Choosing it is choosing to give up the query language.',
        code: 'aws dynamodb create-table \\\n  --table-name sessions \\\n  --attribute-definitions AttributeName=user_id,AttributeType=S \\\n  --key-schema AttributeName=user_id,KeyType=HASH \\\n  --billing-mode PAY_PER_REQUEST'
      },
      {
        title: 'The queue',
        body: 'A queue holds the work between the thing that produces it and the thing that does it. The point is that the producer and the consumer no longer have to know about each other, so one can be slow or down without the other caring. The cost is that the delivery is at least once, so the consumer has to cope with the same message twice.',
        code: 'aws sqs create-queue --queue-name orders-queue\naws sns create-topic --name order-events\n\n# and the queue subscribed to the topic\naws sns subscribe --topic-arn arn:aws:sns:ap-south-1:123456789012:order-events \\\n  --protocol sqs --notification-endpoint arn:aws:sqs:ap-south-1:123456789012:orders-queue'
      },
      {
        title: 'The event from the file',
        body: 'The most common serverless pattern is a file landing in a bucket and a pipeline starting because of it. The bucket sends a notification to the queue, the queue holds it, and a worker picks it up. Doing this by polling is the version that costs money all night and misses the file half the time.',
        code: 'def notify_on_upload(bucket, key):\n    return {\n        "Events": [{\n            "Event": "s3:ObjectCreated:*",\n            "Bucket": bucket,\n            "Key": key\n        }]\n    }\n\n# aws s3api put-bucket-notification-configuration'
      },
      {
        title: 'The cache',
        body: 'A cache holds the answers to the questions that are asked most often. It is worth adding in front of a database when the read is frequent, the answer is expensive to compute and the answer is not different for every reader. It is worth adding before a page that is rendered on every request. It is not worth adding in front of a write, and a cache that is never invalidated is a bug that waits.',
        code: 'aws elasticache create-replication-group \\\n  --replication-group-id analytics-cache \\\n  --replication-group-description "Analytics cache" \\\n  --engine redis \\\n  --cache-node-type cache.t3.micro \\\n  --num-cache-clusters 2'
      },
      {
        title: 'The analytical warehouse',
        body: 'A warehouse is a different shape of database: columns instead of rows, scanned in batches instead of indexed point lookups, and priced on the data scanned rather than on the storage. The consequence is that the query that reads a whole table is expensive and the query that reads one partition of one column is cheap. Partitioning and clustering are not optimisations there, they are the difference between affordable and not.',
        code: '# a partitioned and clustered table\nCREATE TABLE events (\n  event_date DATE,\n  customer_id STRING,\n  revenue    DECIMAL(12,2)\n)\nPARTITION BY event_date\nCLUSTER BY customer_id;'
      },
      {
        title: 'The spread-out cluster',
        body: 'A serverless warehouse keeps the compute and the storage apart, so the query scales out for the length of the query and then stops costing anything. The bill is per query and per terabyte scanned, so the same query written badly costs ten times the same query written well. Partition filters and column selection are not good manners there; they are the bill.',
        code: '-- always partition-filter and select only the columns you need\nSELECT customer_id, SUM(revenue) AS revenue\nFROM `analytics.events`\nWHERE event_date BETWEEN \'2026-01-01\' AND \'2026-01-31\'\nGROUP BY customer_id'
      }
    ],
    exam: 'Create the managed database and a read replica, create the key-value table with its partition key, create the queue and the topic and subscribe one to the other, add the cache, and write the bucket notification that starts the pipeline when a file lands.',
    outcome: 'You can put each kind of data in the store that suits it, and let the parts of the system that do not need to be tightly coupled be decoupled by a queue.'
  },
  'Cloud · Operations': {
    goal: 'Know what the cloud is charging you for, catch it when it breaks, and leave when you need to.',
    material: [
      {
        title: 'The budget is the first control',
        body: 'A budget is not a limit — it is an alarm. A hard limit that stops a production system because of a traffic spike is worse than no limit, because it takes the outage away from you and gives it to an automation. The alarm should reach a person who can decide, and the cost action should be the one you have already agreed.',
        code: 'aws budgets create-budget \\\n  --budget-name monthly \\\n  --budget-type COST \\\n  --budget-limit Amount=500,Unit=USD',
        chart: {
          kind: 'bar',
          title: 'What a budget alert does',
          caption: 'It notifies you when the spend crosses the threshold; it does not stop anything by itself.',
          data: [
            { label: 'Notifies', value: 1, color: '#95ffa4' },
            { label: 'Caps the spend', value: 0, color: '#f92672' },
            { label: 'Blocks new resources', value: 0, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The tags are what make the bill readable',
        body: 'A bill divided by service tells you which service costs the most. A bill divided by tag tells you which team, environment or product costs the most, which is the question that decides whether anything is done about it. Tags have to be applied at creation, because the resource that is untagged is the one nobody can attribute.',
        code: 'def cost_by_tag(line_items, tag):\n    totals = {}\n    for item in line_items:\n        key = item["tags"].get(tag, "untagged")\n        totals[key] = totals.get(key, 0) + item["cost"]\n    return totals\n\n# "untagged" appearing at the top is the finding'
      },
      {
        title: 'The instance-hour',
        body: 'Compute is metered in instance-hours: the number of instances multiplied by the hours they run. It is why the same work can cost the same or half as much depending on how it is spread. Eight million records takes six hours on two instances and two hours on six — twelve instance-hours either way. What changes the bill is the parallelism you use to finish the window, not the amount of work.',
        code: 'instance-hours = instances × hours\n\n# and the useful number is the bill divided by the work\ncost_per_record = total_cost / records_processed',
        chart: {
          kind: 'bar',
          title: 'The instance-hours you pay for',
          caption: 'The hours it runs, not the hours it is used.',
          data: [
            { label: 'Hours billed while running', value: 24, color: '#f92672' },
            { label: 'Hours actually used', value: 6, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'The alarm that finds the broken thing',
        body: 'An alarm watches a metric and notifies when it crosses a threshold. The metric has to be one that means something to the user: the error rate, not the CPU. A CPU alarm on a service that is slow because it is waiting on a database tells you the instance is busy, which you already knew. The error rate is the one that maps to the complaint.',
        code: 'resource "aws_cloudwatch_metric_alarm" "api_errors" {\n  alarm_name          = "api-errors"\n  namespace           = "AWS/ApplicationELB"\n  metric_name         = "5XXError"\n  statistic           = "Sum"\n  comparison_operator = "GreaterThanThreshold"\n  threshold           = 5\n  evaluation_periods  = 2\n}'
      },
      {
        title: 'The health check and the deployment',
        body: 'A deployment replaces the instances behind a service. The safe version replaces them a few at a time and watches the error rate between each step, and rolls back if it rises. The unsafe version replaces them all at once, which turns a small mistake into an outage. The percentage that is replaced at once is the difference between a deployment and an incident.',
        code: 'strategy {\n  type = "rollingUpdate"\n  maxSurge         = "25%"\n  maxUnavailable = "0"\n}\n\n# maxUnavailable of 0 means the capacity never drops'
      },
      {
        title: 'The backup that has to be tested',
        body: 'A snapshot taken on a schedule proves nothing. A restore proves the snapshot was complete, that the credentials still work and that the schema has not moved on since. The test has to be on a schedule too, and it has to be a real restore into a real instance — not a check that the snapshot exists.',
        code: 'def backup_plan(rpo_minutes, retention_days):\n    return {\n        "snapshot_interval_minutes": max(rpo_minutes, 60),\n        "retention_days": retention_days,\n        "restore_test_days": [1, 15],\n        "rpo_minutes": rpo_minutes\n    }'
      },
      {
        title: 'The drift',
        body: 'Someone changes a resource in the console, and now the code and the reality disagree. The next apply overwrites the change, silently. The drift check compares the code with what is deployed without changing anything, and it is how a change made in a hurry during an incident becomes a permanent, invisible difference.',
        code: 'terraform plan -refresh-only\n\n# "Note: Objects have changed outside of Terraform" is the finding'
      },
      {
        title: 'Leaving the cloud',
        body: 'Getting out is harder than getting in, and the reason is always the same: the dependencies. A database depends on a security group, which depends on a network, which depends on a name. The exit plan starts with the dependency graph and works outward, and the last thing to go is the thing everything depended on. The single biggest cause of a cloud migration running over is not the data — it is the network rules nobody wrote down.',
        code: 'def exit_plan(service, dependencies):\n    return {\n        "order": list(reversed(dependencies)),\n        "last": service,\n        "verify": ["snapshot retained", "no active connections", "dns record removed"]\n    }'
      }
    ],
    exam: 'Set the budget and the cost alarm, tag the resources and group the bill by the tag, write the rolling update strategy, write the backup plan with the restore test, run the drift check and write the exit plan for a service with three dependencies.',
    outcome: 'You can explain what the cloud is charging you for, catch it when the service breaks, and get out again when you need to.'
  }
};
