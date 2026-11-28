/**
 * The AWS VPC simulator exercises.
 *
 * These sit in the DevOps Lab under the chapter "AWS and the VPC
 * simulator". They are learning labs: the code is checked in the
 * browser and nothing here touches a real AWS account, so nothing you
 * write can provision a billable resource or need a credential.
 *
 * The exercises follow the simulator. Each one asks for the part of a
 * network that the simulator draws, so what you write here is the same
 * shape you build on the canvas.
 */

export const awsSimulatorExercises = [
  {
    id: 'awssim-001-create-a-vpc-and-two-subnets',
    language: 'bash',
    chapter: 'AWS and the VPC simulator',
    xp: 20,
    brief: 'Learning lab only: nothing here runs a real AWS account, and no command you write creates a billable resource. The VPC is the private network and a subnet is a slice of it. A real setup almost always has two: one public, which routes to the internet gateway, and one private, which routes to the NAT gateway. Create a VPC on 10.0.0.0/16 and two subnets on it, one public on 10.0.1.0/24 and one private on 10.0.2.0/24. Each subnet needs the id of the VPC it belongs to, so create the VPC first and use its id on the next line.',
    starter: {
      html: '',
      css: '',
      js: '# Create the VPC, then the two subnets inside it.\n# The subnet commands need the id of the VPC from the first line.\n\n'
    },
    mustContain: [
      'create-vpc',
      '10.0.0.0/16',
      'create-subnet',
      '10.0.1.0/24',
      '10.0.2.0/24'
    ],
    mustMatch: [
      'aws\\s+ec2\\s+create-vpc[\\s\\S]*--cidr-block\\s+10\\.0\\.0\\.0/16',
      'aws\\s+ec2\\s+create-subnet[\\s\\S]*--vpc-id[\\s\\S]*--cidr-block\\s+10\\.0\\.1\\.0/24',
      'aws\\s+ec2\\s+create-subnet[\\s\\S]*--vpc-id[\\s\\S]*--cidr-block\\s+10\\.0\\.2\\.0/24'
    ],
    says: {
      'aws\\s+ec2\\s+create-vpc[\\s\\S]*--cidr-block\\s+10\\.0\\.0\\.0/16': 'the command that creates the VPC on 10.0.0.0/16',
      'aws\\s+ec2\\s+create-subnet[\\s\\S]*--vpc-id[\\s\\S]*--cidr-block\\s+10\\.0\\.1\\.0/24': 'the command that creates the public subnet',
      'aws\\s+ec2\\s+create-subnet[\\s\\S]*--vpc-id[\\s\\S]*--cidr-block\\s+10\\.0\\.2\\.0/24': 'the command that creates the private subnet'
    },
    title: 'Create a VPC and two subnets'
  },
  {
    id: 'awssim-002-attach-the-internet-gateway-and-a-nat-gateway',
    language: 'bash',
    chapter: 'AWS and the VPC simulator',
    xp: 20,
    brief: 'Learning lab only: nothing here runs a real AWS account, and no command you write creates a billable resource. The internet gateway is the door to the public internet and it belongs to the VPC, not to a subnet. The NAT gateway is different: it is created inside the private subnet, so it takes a subnet id rather than a VPC id. That asymmetry is the whole reason a NAT gateway costs more and takes longer to set up than an internet gateway. Create the internet gateway, attach it to the VPC, then create the NAT gateway in the private subnet.',
    starter: {
      html: '',
      css: '',
      js: '# The internet gateway belongs to the VPC.\n# The NAT gateway belongs to the private subnet.\n\n'
    },
    mustContain: [
      'create-internet-gateway',
      'attach-internet-gateway',
      '--vpc-id',
      'create-nat-gateway',
      '--subnet-id'
    ],
    mustMatch: [
      'aws\\s+ec2\\s+create-internet-gateway',
      'aws\\s+ec2\\s+attach-internet-gateway[\\s\\S]*--vpc-id',
      'aws\\s+ec2\\s+create-nat-gateway[\\s\\S]*--subnet-id'
    ],
    says: {
      'aws\\s+ec2\\s+create-internet-gateway': 'the command that creates the internet gateway',
      'aws\\s+ec2\\s+attach-internet-gateway[\\s\\S]*--vpc-id': 'the command that attaches it to the VPC',
      'aws\\s+ec2\\s+create-nat-gateway[\\s\\S]*--subnet-id': 'the command that creates the NAT gateway in the private subnet'
    },
    title: 'Attach the internet gateway and a NAT gateway'
  },
  {
    id: 'awssim-003-write-the-route-tables-and-the-default-routes',
    language: 'bash',
    chapter: 'AWS and the VPC simulator',
    xp: 25,
    brief: 'Learning lab only: nothing here runs a real AWS account, and no command you write creates a billable resource. A route table decides where traffic goes next, and a subnet uses the table that is associated with it. The public subnet routes 0.0.0.0/0 to the internet gateway. The private subnet routes 0.0.0.0/0 to the NAT gateway, which is what lets an instance in the private subnet reach out without letting anything in. Write one create-route-table for each subnet and one create-route for each table, so the two subnets leave the VPC by different doors.',
    starter: {
      html: '',
      css: '',
      js: '# One route table per subnet, and one default route in each.\n# The public table sends 0.0.0.0/0 to the internet gateway.\n# The private table sends 0.0.0.0/0 to the NAT gateway.\n\n'
    },
    mustContain: [
      'create-route-table',
      'create-route',
      '--route-table-id',
      '--destination-cidr-block',
      '0.0.0.0/0',
      '--gateway-id'
    ],
    mustMatch: [
      'aws\\s+ec2\\s+create-route-table[\\s\\S]*--vpc-id',
      'aws\\s+ec2\\s+create-route[\\s\\S]*--route-table-id[\\s\\S]*--destination-cidr-block\\s+0\\.0\\.0\\.0/0[\\s\\S]*--gateway-id'
    ],
    says: {
      'aws\\s+ec2\\s+create-route-table[\\s\\S]*--vpc-id': 'the commands that create a route table for each subnet',
      'aws\\s+ec2\\s+create-route[\\s\\S]*--route-table-id[\\s\\S]*--destination-cidr-block\\s+0\\.0\\.0\\.0/0[\\s\\S]*--gateway-id': 'the commands that send the default route out of each table'
    },
    title: 'Write the route tables and the default routes'
  },
  {
    id: 'awssim-004-open-the-ports-with-security-groups',
    language: 'bash',
    chapter: 'AWS and the VPC simulator',
    xp: 25,
    brief: 'Learning lab only: nothing here runs a real AWS account, and no command you write creates a billable resource. A security group is a set of rules attached to an instance, and it filters traffic in both directions. This is the gate most often left shut. The web tier needs port 80 open from anywhere so the load balancer can reach it. The database needs port 5432 open only from the app security group, never from 0.0.0.0/0. Opening the database to the world is the mistake that turns one leaked credential into an open database. Write the two rules so each port is open to exactly who should reach it.',
    starter: {
      html: '',
      css: '',
      js: '# The web tier: port 80 from anywhere.\n# The database: port 5432 from the app security group only, never from 0.0.0.0/0.\n\n'
    },
    mustContain: [
      'authorize-security-group-ingress',
      '--protocol',
      '--port',
      '--cidr',
      '5432'
    ],
    mustMatch: [
      'authorize-security-group-ingress[\\s\\S]*--port\\s+80[\\s\\S]*--cidr\\s+0\\.0\\.0\\.0/0',
      'authorize-security-group-ingress[\\s\\S]*--port\\s+5432[\\s\\S]*--source-security-group'
    ],
    says: {
      'authorize-security-group-ingress[\\s\\S]*--port\\s+80[\\s\\S]*--cidr\\s+0\\.0\\.0\\.0/0': 'the rule that lets the load balancer reach the web tier',
      'authorize-security-group-ingress[\\s\\S]*--port\\s+5432[\\s\\S]*--source-security-group': 'the rule that opens the database to the app tier and to nobody else'
    },
    title: 'Open the ports with security groups'
  },
  {
    id: 'awssim-005-choose-the-ec2-instance-and-its-key-pair',
    language: 'bash',
    chapter: 'AWS and the VPC simulator',
    xp: 20,
    brief: 'Learning lab only: nothing here runs a real AWS account, and no command you write creates a billable resource. An instance needs three things chosen before it starts: the image it runs, the size it runs as, and the key pair it uses to log in. Get the key pair wrong and there is no way in, so it is the one choice worth being careful about. Write the run-instances command for an app server in the private subnet, using a t3.micro so the cost stays small, the standard Amazon Linux image, and a key pair you created earlier.',
    starter: {
      html: '',
      css: '',
      js: '# Start the app server in the private subnet.\n# The image, the size and the key pair all have to be named.\n\n'
    },
    mustContain: [
      'run-instances',
      '--image-id',
      '--instance-type',
      't3.micro',
      '--key-name',
      '--subnet-id'
    ],
    mustMatch: [
      'aws\\s+ec2\\s+run-instances[\\s\\S]*--image-id[\\s\\S]*--instance-type[\\s\\S]*t3\\.micro[\\s\\S]*--subnet-id'
    ],
    says: {
      'aws\\s+ec2\\s+run-instances[\\s\\S]*--image-id[\\s\\S]*--instance-type[\\s\\S]*t3\\.micro[\\s\\S]*--subnet-id': 'the command that starts the instance in the private subnet'
    },
    title: 'Choose the EC2 instance and its key pair'
  },
  {
    id: 'awssim-006-point-the-cli-at-a-local-emulator',
    language: 'bash',
    chapter: 'AWS and the VPC simulator',
    xp: 20,
    brief: 'Learning lab only: nothing here runs a real AWS account, and no command you write creates a billable resource. When you want to run code that talks to the AWS APIs without an account, LocalStack and localemu both give you the same API on your own machine. The only thing that changes is the endpoint: the CLI takes --endpoint-url and everything else stays the same. That is what makes the code you write locally the code you run in production. Write the command that creates a bucket against the local endpoint, and the one that lists the buckets that are there.',
    starter: {
      html: '',
      css: '',
      js: '# Point the CLI at the local emulator instead of AWS.\n# Create a bucket, then list what is there.\n\n'
    },
    mustContain: [
      '--endpoint-url',
      'http://localhost:4566',
      's3',
      'mb',
      'ls'
    ],
    mustMatch: [
      'aws[\\s\\S]*--endpoint-url[\\s\\S]*http://localhost:4566[\\s\\S]*s3[\\s\\S]*mb',
      'aws[\\s\\S]*--endpoint-url[\\s\\S]*http://localhost:4566[\\s\\S]*s3[\\s\\S]*ls'
    ],
    says: {
      'aws[\\s\\S]*--endpoint-url[\\s\\S]*http://localhost:4566[\\s\\S]*s3[\\s\\S]*mb': 'the command that creates the bucket against the local endpoint',
      'aws[\\s\\S]*--endpoint-url[\\s\\S]*http://localhost:4566[\\s\\S]*s3[\\s\\S]*ls': 'the command that lists the buckets'
    },
    title: 'Point the CLI at a local emulator'
  },
  {
    id: 'awssim-007-read-the-cost-of-the-network-you-built',
    language: 'bash',
    chapter: 'AWS and the VPC simulator',
    xp: 25,
    brief: 'Learning lab only: nothing here runs a real AWS account, and no command you write creates a billable resource. A NAT gateway is the single most expensive thing in a small network, and it is charged per hour for as long as it exists, whether or not anyone uses it. It also charges for every gigabyte that passes through it. The other two surprises are data transfer out of the region and storage that is never deleted. Write the commands that show the running bill for the resources in the account, and the budget alarm that would tell you when the number is moving the wrong way.',
    starter: {
      html: '',
      css: '',
      js: '# Show what is running and what it costs.\n# Then set the alarm that catches it before the bill does.\n\n'
    },
    mustContain: [
      'describe-instances',
      'describe-nat-gateways',
      'cost-explorer',
      'create-budget',
      'budget'
    ],
    mustMatch: [
      'aws\\s+ec2\\s+describe-instances',
      'aws\\s+ec2\\s+describe-nat-gateways',
      'aws\\s+ce\\s+get-cost-and-usage|cost-explorer',
      'aws\\s+budgets\\s+create-budget'
    ],
    says: {
      'aws\\s+ec2\\s+describe-instances': 'the command that shows the running instances',
      'aws\\s+ec2\\s+describe-nat-gateways': 'the command that shows the NAT gateways, the biggest cost in the network',
      'aws\\s+budgets\\s+create-budget': 'the command that sets the budget alarm'
    },
    title: 'Read the cost of the network you built'
  }
];

export default awsSimulatorExercises;
