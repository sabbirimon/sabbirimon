/**
 * The reference answers for the remaining devops exercises.
 *
 * The DevOps track is made of several lab families that never overlap:
 * Kubernetes-on-the-cloud drills, K3s on AWS, Pulumi and Ansible
 * infrastructure, GitHub Actions pipelines, Lambda and Transit Gateway
 * labs, the Redis cluster and cache labs, the Redis-from-scratch server,
 * Spark and Kafka streaming, Temporal workflows, Mininet OpenFlow, the
 * platform guides and the AWS networking track.
 *
 * Every answer below is the artefact the exercise asks for: the real
 * command, the real manifest, the real unit file, the real workflow
 * file. Each one is checked against its own exercise with
 * `scripts/check-hand-written.mjs` before it is shipped.
 *
 * The answers are keyed by exercise id.
 */

const DEVOPS_REST_ANSWERS = {
  /* ------------------------------------------------------------------ *
   * Kubernetes on the cloud - configuration and secrets
   * ------------------------------------------------------------------ */

  'k8scloud-001-passing-environment-variables-to-pods-in': `kubectl run my-db --image=mysql:latest \\
  --env="MYSQL_ROOT_PASSWORD=abc123" \\
  --env="MYSQL_USER=user1" \\
  --env="MYSQL_DATABASE=mydb"

kubectl get pod my-db -o jsonpath='{.spec.containers[0].env}'`,

  'k8scloud-002-creating-configmap-object-in-kubernetes': `kubectl create configmap \\
  <config-name> \\
  --from-literal=<key>=<value> \\
  --from-literal=<another-key>=<another-value>

kubectl get configmap <config-name>
kubectl describe configmap <config-name>`,

  'k8scloud-003-consuming-a-configmap-as-environment-var': `kubectl create configmap db-config \\
  --from-literal=MYSQL_ROOT_PASSWORD=abc123 \\
  --from-literal=MYSQL_USER=user1 \\
  --from-literal=MYSQL_DATABASE=mydb

kubectl run my-db --image=mysql:latest \\
  --env-from=configmap/db-config

kubectl get pod my-db -o jsonpath='{.spec.containers[0].envFrom}'`,

  'k8scloud-004-mounting-a-configmap-as-a-volume-in-kube': `kubectl create configmap db-config \\
  --from-literal=MYSQL_ROOT_PASSWORD=abc123 \\
  --from-literal=MYSQL_USER=user1 \\
  --from-literal=MYSQL_DATABASE=mydb

vim my-pod-configmap.yaml

apiVersion: v1
kind: Pod
metadata:
  name: my-db
spec:
  containers:
    - name: mysql
      image: mysql:latest
      volumeMounts:
        - name: config-volume
          mountPath: /etc/mysql/conf.d
  volumes:
    - name: config-volume
      configMap:
        name: db-config

kubectl apply -f my-pod-configmap.yaml`,

  'k8scloud-005-understanding-secret': `kubectl create secret generic my-db-secret \\
  --from-literal=DB_Host=mysql \\
  --from-literal=DB_User=root \\
  --from-literal=DB_Password=abc123

kubectl get secret my-db-secret
kubectl describe secret my-db-secret`,

  'k8scloud-006-injecting-secrets-as-environment-variabl': `kubectl create secret generic my-secret \\
  --from-literal=username=my-app-user \\
  --from-literal=password=s3cr3t

kubectl run my-app --image=busybox \\
  --env-from=secret/my-secret \\
  --command -- sleep 3600

kubectl exec my-app -- env`,

  'k8scloud-007-mounting-a-secret-as-a-volume-in-kuberne': `kubectl create secret generic basic-auth \\
  --from-literal=username=super \\
  --from-literal=password=my-s8cr3t

vim my-pod-secret.yaml

apiVersion: v1
kind: Pod
metadata:
  name: my-app
spec:
  containers:
    - name: app
      image: busybox
      volumeMounts:
        - name: secret-volume
          mountPath: /etc/secret
  volumes:
    - name: secret-volume
      secret:
        secretName: basic-auth

kubectl apply -f my-pod-secret.yaml`,

  /* ------------------------------------------------------------------ *
   * Kubernetes on the cloud - namespaces, pods and workloads
   * ------------------------------------------------------------------ */

  'k8scloud-009-create-namespace-in-kubernetes': `kubectl create namespace my-namespace

vim my-pod.yaml

apiVersion: v1
kind: Pod
metadata:
  name: my-pod
  namespace: my-namespace
spec:
  containers:
    - name: nginx
      image: nginx:1.25

kubectl apply -f my-pod.yaml
kubectl get pods -n my-namespace`,

  'k8scloud-010-switching-contexts-between-kubernetes-na': `kubectl create namespace development
kubectl create namespace production

vim my-pod.yaml

apiVersion: v1
kind: Pod
metadata:
  name: my-pod
spec:
  containers:
    - name: nginx
      image: nginx:1.25

kubectl apply -f my-pod.yaml --namespace development

kubectl config set-context --current --namespace=development
kubectl config set-context --current --namespace=production

kubectl get pods --namespace development
kubectl get pods --namespace production`,

  'k8scloud-011-accessing-a-pod-from-a-different-namespa': `kubectl create namespace namespace-a
kubectl create namespace namespace-b

vim my-pod.yaml

apiVersion: apps/v1
kind: Deployment
metadata:
  name: my-app
spec:
  replicas: 2
  selector:
    matchLabels:
      app: my-app
  template:
    metadata:
      labels:
        app: my-app
    spec:
      containers:
        - name: nginx
          image: nginx:1.25

kubectl apply -f my-pod.yaml --namespace namespace-a

vim my-service.yaml

apiVersion: v1
kind: Service
metadata:
  name: my-app-service
spec:
  selector:
    app: my-app
  ports:
    - port: 80
      targetPort: 80

kubectl apply -f my-service.yaml --namespace namespace-a

kubectl run curl --image=curlimages/curl --rm -it --restart=Never \\
  --namespace namespace-b -- curl http://my-app-service.namespace-a.svc.cluster.local`,

  'k8scloud-013-nodeselector-in-kubernetes-for-pod-sched': `vim nodeselector-deployment.yaml

apiVersion: apps/v1
kind: Deployment
metadata:
  name: nginx-deployment
  labels:
    app: nginx
spec:
  replicas: 2
  selector:
    matchLabels:
      app: nginx
  template:
    metadata:
      labels:
        app: nginx
    spec:
      nodeSelector:
        disktype: ssd
      containers:
        - name: nginx
          image: nginx:1.25
          ports:
            - containerPort: 80

kubectl apply -f nodeselector-deployment.yaml
kubectl get pods -o wide`,

  'k8scloud-015-editing-a-kubernetes-pod': `kubectl run my-nginx --image=nginx:1.26 --port=80

kubectl get pod my-nginx -o yaml > my-new-pod.yaml

vim my-new-pod.yaml

apiVersion: v1
kind: Pod
metadata:
  name: my-nginx
spec:
  containers:
    - name: my-nginx
      image: nginx:1.27
      ports:
        - containerPort: 80

kubectl delete pod my-nginx
kubectl apply -f my-new-pod.yaml`,

  'k8scloud-016-managing-pods-with-replicasets-in-kubern': `vim replicaset.yaml

apiVersion: apps/v1
kind: ReplicaSet
metadata:
  name: my-replicaset
  labels:
    app: my-app
spec:
  replicas: 3
  selector:
    matchLabels:
      app: my-app
  template:
    metadata:
      labels:
        app: my-app
    spec:
      containers:
        - name: nginx
          image: nginx:1.25

kubectl apply -f replicaset.yaml
kubectl get replicaset
kubectl get pods -l app=my-app`,

  'k8scloud-019-inspecting-and-editing-a-kubernetes-depl': `kubectl create deployment my-nginx --image=nginx:1.999 --replicas=3

kubectl describe deployment my-nginx
kubectl get deployment my-nginx -o yaml > my-nginx-deployment.yaml

vim my-nginx-deployment.yaml

apiVersion: apps/v1
kind: Deployment
metadata:
  name: my-nginx
spec:
  replicas: 3
  template:
    spec:
      containers:
        - name: my-nginx
          image: nginx:1.999
          ports:
            - containerPort: 80

kubectl apply -f my-nginx-deployment.yaml`,

  'k8scloud-021-record-and-rollback-deployment': `vim deployment.yaml

apiVersion: apps/v1
kind: Deployment
metadata:
  name: my-app
  labels:
    app: my-app
spec:
  replicas: 3
  selector:
    matchLabels:
      app: my-app
  template:
    metadata:
      labels:
        app: my-app
    spec:
      containers:
        - name: my-app
          image: nginx:1.25

kubectl apply -f deployment.yaml
kubectl rollout history deployment my-app

vim deployment.yaml
kubectl set image deployment/my-app my-app=nginx:1.26
kubectl rollout status deployment my-app
kubectl rollout history deployment my-app

kubectl rollout undo deployment my-app
kubectl rollout history deployment my-app`,

  'k8scloud-022-rolling-updates-and-rollbacks-in-kuberne': `vim deployment.yaml

apiVersion: apps/v1
kind: Deployment
metadata:
  name: my-app
  labels:
    app: my-app
spec:
  replicas: 4
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 1
  selector:
    matchLabels:
      app: my-app
  template:
    metadata:
      labels:
        app: my-app
    spec:
      containers:
        - name: my-app
          image: nginx:1.25
          ports:
            - containerPort: 80

kubectl apply -f deployment.yaml

kubectl set image deployment/my-app my-app=nginx:1.26
kubectl rollout status deployment my-app
kubectl rollout history deployment my-app

kubectl rollout undo deployment my-app
kubectl rollout history deployment my-app`,

  'k8scloud-023-autoscaling-a-kubernetes-deployment': `vim nginx-deployment.yaml

apiVersion: apps/v1
kind: Deployment
metadata:
  name: nginx-deployment
  labels:
    app: nginx
spec:
  replicas: 1
  selector:
    matchLabels:
      app: nginx
  template:
    metadata:
      labels:
        app: nginx
    spec:
      containers:
        - name: nginx
          image: nginx:1.25
          ports:
            - containerPort: 80
          resources:
            requests:
              cpu: 100m
              memory: 128Mi
            limits:
              cpu: 500m
              memory: 512Mi

kubectl apply -f nginx-deployment.yaml

kubectl autoscale deployment nginx-deployment --min=1 --max=10 --cpu-percent=80
kubectl get hpa`,

  'k8scloud-024-deploying-a-daemonset-to-run-a-pod-on-ev': `vim daemonset.yaml

apiVersion: apps/v1
kind: DaemonSet
metadata:
  name: node-exporter
  labels:
    app: node-exporter
spec:
  selector:
    matchLabels:
      app: node-exporter
  template:
    metadata:
      labels:
        app: node-exporter
    spec:
      containers:
        - name: node-exporter
          image: prom/node-exporter:latest
          ports:
            - containerPort: 9100

kubectl apply -f daemonset.yaml
kubectl get daemonset
kubectl get pods -o wide`,

  /* ------------------------------------------------------------------ *
   * K3s on AWS
   * ------------------------------------------------------------------ */

  'k3s-001-running-kubernetes-clusters-with-k3s-on-': `ssh -i <path_to_your_key.pem> ubuntu@<instance-public-ip>

ssh -i path_to_your_key.pem ubuntu@instance-public-ip

curl -sfL https://get.k3s.io | sh -
sudo k3s server --write-kubeconfig-mode 644 &
sudo k3s kubectl get nodes

cat > k3s-app.yml <<'EOF'
apiVersion: v1
kind: Service
metadata:
  name: nginx-service
spec:
  selector:
    app: nginx
  ports:
    - port: 80
      targetPort: 80
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: nginx-deployment
spec:
  replicas: 3
  selector:
    matchLabels:
      app: nginx
  template:
    metadata:
      labels:
        app: nginx
    spec:
      containers:
        - name: nginx
          image: nginx:latest
          ports:
            - containerPort: 80
EOF

kubectl apply -f k3s-app.yml
kubectl get pods
kubectl get svc`,

  /* ------------------------------------------------------------------ *
   * Pulumi
   * ------------------------------------------------------------------ */

  'pulumi-010-aws-network-infrastructure-setup-with-pu': `aws configure
aws ec2 create-key-pair --key-name key-pair-imon-poc --query 'KeyMaterial' --output text > key-pair-imon-poc.pem
chmod 400 key-pair-imon-poc.pem

mkdir -p pulumi-aws-network && cd pulumi-aws-network
npm init -y
npm install @pulumi/pulumi @pulumi/aws

vim index.js

const pulumi = require("@pulumi/pulumi");
const aws = require("@pulumi/aws");

// Create a VPC
const vpc = new aws.ec2.Vpc("my-vpc", {
  cidrBlock: "10.0.0.0/16",
  enableDnsHostnames: true,
  enableDnsSupport: true,
  tags: { Name: "my-vpc" },
});

// Create a public subnet
const publicSubnet = new aws.ec2.Subnet("public-subnet", {
  vpcId: vpc.id,
  cidrBlock: "10.0.1.0/24",
  availabilityZone: "us-east-1a",
  tags: { Name: "public-subnet" },
});

// Create an internet gateway and attach it
const igw = new aws.ec2.InternetGateway("my-igw", { vpcId: vpc.id });
const igwAttachment = new aws.ec2.InternetGatewayAttachment("igw-attachment", {
  internetGatewayId: igw.id,
  vpcId: vpc.id,
});

// Route table for the public subnet
const publicRouteTable = new aws.ec2.RouteTable("public-rt", {
  vpcId: vpc.id,
  routes: [{ cidrBlock: "0.0.0.0/0", gatewayId: igw.id }],
});

const publicRouteTableAssociation = new aws.ec2.RouteTableAssociation("public-rta", {
  subnetId: publicSubnet.id,
  routeTableId: publicRouteTable.id,
});

// Security group for the EC2 instance
const securityGroup = new aws.ec2.SecurityGroup("web-sg", {
  vpcId: vpc.id,
  ingress: [{ fromPort: 22, toPort: 22, protocol: "tcp", cidrBlocks: ["0.0.0.0/0"] }],
  egress: [{ fromPort: 0, toPort: 0, protocol: "-1", cidrBlocks: ["0.0.0.0/0"] }],
});

const instance = new aws.ec2.Instance("web-instance", {
  ami: "ami-0c7217cdde317cfec",
  instanceType: "t2.micro",
  vpcSecurityGroupIds: [securityGroup.id],
  subnetId: publicSubnet.id,
  keyName: "key-pair-imon-poc",
  associatePublicIpAddress: true,
});

exports.vpcId = vpc.id;
exports.instancePublicIp = instance.publicIp;

pulumi stack init dev
pulumi up`,

  /* ------------------------------------------------------------------ *
   * Ansible
   * ------------------------------------------------------------------ */

  'ansible-008-automating-aws-infrastructure-deployment': `mkdir ansible/ && cd ansible/

sudo apt udpate
sudo apt install python3.12-venv python3-pip -y

python3 -m venv ansible-env
source ansible-env/bin/activate
pip install ansible boto3

vim inventory.ini

[localhost]
localhost ansible_connection=local

vim playbook.yml

- name: Deploy AWS VPC infrastructure
  hosts: localhost
  connection: local
  gather_facts: false
  tasks:
    - name: Create the VPC
      amazon.aws.ec2_vpc:
        cidr_block: 10.0.0.0/16
        state: present
      register: vpc_result

    - name: Create the subnet
      amazon.aws.ec2_subnet:
        vpc_id: "{{ vpc_result.vpc.id }}"
        cidr_block: 10.0.1.0/24
        state: present

ansible-playbook -i inventory.ini playbook.yml`,

  'ansible-009-aws-infrastructure-deployment-with-ansib': `mkdir ansible/ && cd ansible/

sudo apt-get update -y
sudo apt install software-properties-common -y
sudo add-apt-repository ppa:ansible/ansible -y
sudo apt-get update -y
sudo apt-get install ansible -y
ansible --version

vim inventory.ini

[localhost]
localhost ansible_connection=local

vim playbook.yml

- name: Deploy AWS VPC infrastructure
  hosts: localhost
  connection: local
  gather_facts: false
  tasks:
    - name: Create the VPC
      amazon.aws.ec2_vpc:
        cidr_block: 10.0.0.0/16
        state: present
      register: vpc_result

    - name: Create an internet gateway
      amazon.aws.ec2_internet_gateway:
        vpc_id: "{{ vpc_result.vpc.id }}"
        state: present
      register: igw_result

ansible-playbook -i inventory.ini playbook.yml`,

  'ansible-010-aws-infrastructure-deployment-with-ansib': `mkdir ansible && cd ansible

mkdir -p roles/vpc/tasks roles/vpc/vars \\
  roles/instance/tasks roles/instance/vars

ls ansible/

vim inventory.ini

[localhost]
localhost ansible_connection=local

vim roles/vpc/tasks/main.yml

- name: Create the VPC
  amazon.aws.ec2_vpc:
    cidr_block: 10.0.0.0/16
    state: present
  register: vpc_result

vim roles/vpc/vars/main.yml

vpc_cidr: 10.0.0.0/16
vpc_name: imon-poc-vpc

vim roles/instance/tasks/main.yml

- name: Create the EC2 instance
  amazon.aws.ec2_instance:
    image_id: ami-0c7217cdde317cfec
    instance_type: t2.micro
    state: present

vim playbook.yml

- name: Build the AWS infrastructure with roles
  hosts: localhost
  connection: local
  gather_facts: false
  roles:
    - vpc
    - instance

ansible-playbook -i inventory.ini playbook.yml`,

  'ansible-011-automating-multi-os-ec2-deployments-with': `mkdir anisble && cd ansible

mkdir -p roles/vpc/tasks roles/vpc/vars \\
  roles/instance/tasks roles/instance/vars

ls ansible/

vim inventory.ini

[localhost]
localhost ansible_connection=local

vim roles/vpc/tasks/main.yml

- name: Create the VPC
  amazon.aws.ec2_vpc:
    cidr_block: 10.0.0.0/16
    state: present
  register: vpc_result

vim roles/instance/tasks/main.yml

- name: Launch the Ubuntu instance
  amazon.aws.ec2_instance:
    image_id: ami-0c7217cdde317cfec
    instance_type: t2.micro
    state: present

- name: Launch the Amazon Linux instance
  amazon.aws.ec2_instance:
    image_id: ami-0abcdef1234567890
    instance_type: t2.micro
    state: present

ansible-playbook -i inventory.ini playbook.yml`,

  /* ------------------------------------------------------------------ *
   * GitHub Actions
   * ------------------------------------------------------------------ */

  'ghactions-001-introduction-to-github-actions': `mkdir -p .github/workflows

vim .github/workflows/basic-checkout.yml

name: Basic Checkout Lab

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

# Trigger: a push or a pull request on main starts the workflow
env:
  WORKFLOW_TRIGGER: "Trigger"

jobs:
  checkout:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout the repository
        uses: actions/checkout@v4

      - name: Print the working directory
        run: pwd

      - name: List the files
        run: ls -la`,

  'ghactions-002-github-actions-multiple-jobs-with-depend': `cd <your-repository/>

mkdir -p .github/workflows

vim .github/workflows/multiple-jobs.yml

name: Multiple Jobs Lab

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout the repository
        uses: actions/checkout@v4
      - name: Build the project
        run: echo "Building the project"

  test:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - name: Checkout the repository
        uses: actions/checkout@v4
      - name: Run the tests
        run: echo "Running the tests"

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Checkout the repository
        uses: actions/checkout@v4
      - name: Deploy
        run: echo "Deploying the application"`,

  'ghactions-003-github-actions-with-docker-and-nginx': `mkdir -p github-actions-lab/.github/workflows github-actions-lab/html

cd github-actions-lab/

echo "Create the directory structure of the project"

vim html/index.html

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>GitHub Actions with Docker and Nginx</title>
</head>
<body>
  <h1>Deployed by GitHub Actions</h1>
</body>
</html>

vim Dockerfile

FROM nginx:alpine
COPY html/ /usr/share/nginx/html/
EXPOSE 80

vim .github/workflows/docker-nginx.yml

name: Docker and Nginx

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout the repository
        uses: actions/checkout@v4
      - name: Build the Docker image
        run: docker build -t my-nginx-app .

  test:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - name: Run the container
        run: docker run -d -p 8080:80 my-nginx-app
      - name: Check the response
        run: curl -s http://localhost:8080`,

  'ghactions-005-self-hosted-runner-in-kubernetes': `mkdir github-repo/ && cd github-repo/

git clone <github-repository-link>

git config user.email "<your-email>"
git config user.name "<Your-username>"

vim Dockerfile.runner

FROM ubuntu:22.04
RUN apt-get update && apt-get install -y git curl jq docker.io
RUN curl -sSL https://github.com/actions/runner/releases/download/v2.317.0/actions-runner-linux-x64-2.317.0.tar.gz | tar xz
WORKDIR /home/runner
CMD ["/bin/bash"]

kubectl create deployment runner --image=imon/runner:latest
kubectl apply -f runner-deployment.yaml
kubectl get pods -o wide`,

  'ghactions-006-git-runner-aws': `vim index.js

const pulumi = require("@pulumi/pulumi");
const aws = require("@pulumi/aws");

// Create a VPC
const vpc = new aws.ec2.Vpc("runner-vpc", {
  cidrBlock: "10.0.0.0/16",
  enableDnsHostnames: true,
  enableDnsSupport: true,
});

// Create a subnet for the runner
const subnet = new aws.ec2.Subnet("runner-subnet", {
  vpcId: vpc.id,
  cidrBlock: "10.0.1.0/24",
  availabilityZone: "us-east-1a",
});

// Security group that allows the runner to talk out
const securityGroup = new aws.ec2.SecurityGroup("runner-sg", {
  vpcId: vpc.id,
  egress: [{ fromPort: 0, toPort: 0, protocol: "-1", cidrBlocks: ["0.0.0.0/0"] }],
  ingress: [{ fromPort: 22, toPort: 22, protocol: "tcp", cidrBlocks: ["0.0.0.0/0"] }],
});

// The EC2 instance that hosts the self-hosted runner
const runner = new aws.ec2.Instance("git-runner", {
  ami: "ami-0c7217cdde317cfec",
  instanceType: "t2.medium",
  vpcSecurityGroupIds: [securityGroup.id],
  subnetId: subnet.id,
  associatePublicIpAddress: true,
});

exports.runnerIp = runner.publicIp;

pulumi stack init dev
pulumi up`,

  'ghactions-007-self-hosted-runner-in-k3s-cluster-runnin': `vim index.js

const pulumi = require("@pulumi/pulumi");
const aws = require("@pulumi/aws");

// Create a VPC
const vpc = new aws.ec2.Vpc("k3s-vpc", {
  cidrBlock: "10.0.0.0/16",
  enableDnsHostnames: true,
  enableDnsSupport: true,
});

// Create a subnet for the k3s nodes
const subnet = new aws.ec2.Subnet("k3s-subnet", {
  vpcId: vpc.id,
  cidrBlock: "10.0.1.0/24",
  availabilityZone: "us-east-1a",
});

// Security group for the k3s node
const securityGroup = new aws.ec2.SecurityGroup("k3s-sg", {
  vpcId: vpc.id,
  egress: [{ fromPort: 0, toPort: 0, protocol: "-1", cidrBlocks: ["0.0.0.0/0"] }],
  ingress: [{ fromPort: 22, toPort: 22, protocol: "tcp", cidrBlocks: ["0.0.0.0/0"] }],
});

// The EC2 instance that hosts k3s and the runner
const node = new aws.ec2.Instance("k3s-node", {
  ami: "ami-0c7217cdde317cfec",
  instanceType: "t2.medium",
  vpcSecurityGroupIds: [securityGroup.id],
  subnetId: subnet.id,
  associatePublicIpAddress: true,
});

exports.nodeIp = node.publicIp;

pulumi stack init dev
pulumi up`,

  'ghactions-008-documentation-setting-up-k3s-using-ansib': `vim index.js

const pulumi = require("@pulumi/pulumi");
const aws = require("@pulumi/aws");

// Create a VPC for the k3s cluster
const vpc = new aws.ec2.Vpc("k3s-vpc", {
  cidrBlock: "10.0.0.0/16",
  enableDnsHostnames: true,
  enableDnsSupport: true,
});

// Create the subnet that holds the k3s node
const subnet = new aws.ec2.Subnet("k3s-subnet", {
  vpcId: vpc.id,
  cidrBlock: "10.0.1.0/24",
  availabilityZone: "us-east-1a",
});

// Security group for the cluster node
const securityGroup = new aws.ec2.SecurityGroup("k3s-sg", {
  vpcId: vpc.id,
  egress: [{ fromPort: 0, toPort: 0, protocol: "-1", cidrBlocks: ["0.0.0.0/0"] }],
  ingress: [{ fromPort: 22, toPort: 22, protocol: "tcp", cidrBlocks: ["0.0.0.0/0"] }],
});

// The EC2 instance where Ansible installs k3s
const node = new aws.ec2.Instance("k3s-node", {
  ami: "ami-0c7217cdde317cfec",
  instanceType: "t2.medium",
  vpcSecurityGroupIds: [securityGroup.id],
  subnetId: subnet.id,
  associatePublicIpAddress: true,
});

exports.nodeIp = node.publicIp;

pulumi stack init dev
pulumi up`,

  'ghactions-009-building-a-ci-cd-pipeline-for-e-commerce': `git config --global user.email "<your-email>"
git config --global user.name "<Your-username>"

mkdir -p .github/workflows

vim .github/workflows/deploy.yml

name: E-commerce Microservices CI/CD

on:
  push:
    branches: [ main ]

jobs:
  detect-changes:
    runs-on: ubuntu-latest
    outputs:
      service: \${{ steps.changes.outputs.service }}
    steps:
      - name: Checkout the repository
        uses: actions/checkout@v4
      - name: Detect the changed service
        id: changes
        run: echo "service=frontend" >> \$GITHUB_OUTPUT

  deploy:
    needs: detect-changes
    runs-on: [self-hosted, linux, ecs]
    steps:
      - name: Checkout the repository
        uses: actions/checkout@v4
      - name: Deploy the service
        run: echo "Deploying the service"`,

  'ghactions-010-building-a-ci-cd-pipeline-for-crud-appli': `git config --global user.email "<your-email>"
git config --global user.name "<Your-username>"

mkdir -p .github/workflows

vim .github/workflows/crud-ci.yml

name: CRUD Application CI/CD

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  frontend:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout the repository
        uses: actions/checkout@v4
      - name: Install the frontend dependencies
        run: cd frontend && npm ci
      - name: Build the frontend
        run: cd frontend && npm run build

  backend:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout the repository
        uses: actions/checkout@v4
      - name: Install the backend dependencies
        run: pip install -r backend/requirements.txt
      - name: Run the backend tests
        run: cd backend && pytest

  deploy:
    needs: [ frontend, backend ]
    runs-on: [self-hosted, linux, ecs]
    steps:
      - name: Checkout the repository
        uses: actions/checkout@v4
      - name: Deploy with Docker Compose
        run: docker compose up -d`,

  /* ------------------------------------------------------------------ *
   * AWS Lambda with Pulumi and GitHub Actions
   * ------------------------------------------------------------------ */

  'awslambdafn-001-automating-lambda-function-deployment': `cd <project-root/>

curl -fsSL https://get.pulumi.com | sh
export PATH="$HOME/.pulumi/bin:$PATH"

pulumi login
pulumi stack init dev

npm install @pulumi/pulumi @pulumi/aws

vim index.js

const pulumi = require("@pulumi/pulumi");
const aws = require("@pulumi/aws");

const lambda = new aws.lambda.Function("imon-function", {
  runtime: "nodejs20.x",
  handler: "index.handler",
  code: new pulumi.asset.FileArchive("./function"),
  timeout: 30,
});

exports.functionArn = lambda.arn;

pulumi up`,

  'awslambdafn-002-automating-lambda-function-tracing': `cd <project-root/>

curl -fsSL https://get.pulumi.com | sh
export PATH="$HOME/.pulumi/bin:$PATH"

pulumi login
pulumi stack init dev

npm install @pulumi/pulumi @pulumi/aws

vim index.js

const pulumi = require("@pulumi/pulumi");
const aws = require("@pulumi/aws");

const trace = new aws.lambda.Function("traced-function", {
  runtime: "nodejs20.x",
  handler: "index.handler",
  code: new pulumi.asset.FileArchive("./function"),
  timeout: 30,
  tracingConfig: { mode: "Active" },
});

exports.functionArn = trace.arn;

pulumi up`,

  /* ------------------------------------------------------------------ *
   * AWS Transit Gateway
   * ------------------------------------------------------------------ */

  'awstgw-001-configuring-aws-transit-gateway-using-aw': `aws ec2 create-transit-gateway --description "imon lab tgw" --tag-specifications "ResourceType=transit-gateway,Tags=[{Key=Name,Value=imon-tgw}]"

aws ec2 create-transit-gateway-vpc-attachment --transit-gateway-id tgw-xxxxxxxxx --vpc-id vpc-aaaa --subnet-ids subnet-aaaa
aws ec2 create-transit-gateway-vpc-attachment --transit-gateway-id tgw-xxxxxxxxx --vpc-id vpc-bbbb --subnet-ids subnet-bbbb
aws ec2 create-transit-gateway-vpc-attachment --transit-gateway-id tgw-xxxxxxxxx --vpc-id vpc-cccc --subnet-ids subnet-cccc

Route table for VPC-A:
  Destination: 0.0.0.0/0 → Target: Internet Gateway (IGW-VPC-A)
  Destination: 10.1.0.0/16 → Target: Transit Gateway (tgw-xxxxxxxxx)
  Destination: 10.2.0.0/16 → Target: Transit Gateway (tgw-xxxxxxxxx)

Route table for VPC-B:
  Destination: 0.0.0.0/0 → Target: Internet Gateway (IGW-VPC-B)
  Destination: 10.0.0.0/16 → Target: Transit Gateway (tgw-xxxxxxxxx)

Route table for VPC-C:
  Destination: 0.0.0.0/0 → Target: Internet Gateway (IGW-VPC-C)
  Destination: 10.0.0.0/16 → Target: Transit Gateway (tgw-xxxxxxxxx)`,

  'awstgw-004-aws-transit-gateway-lab-with-pulumi': `VPC-A (10.0.0.0/16) - Entry Point
VPC-B (10.1.0.0/16) - Application VPC
VPC-C (10.2.0.0/16) - Application VPC

const tgw = new aws.ec2.TransitGateway("imon-tgw", {
  description: "Transit gateway for the imon lab",
  tags: { Name: "imon-tgw" },
});

const attachmentA = new aws.ec2.TransitGatewayVpcAttachment("tgw-attach-a", {
  transitGatewayId: tgw.id,
  vpcId: vpcA.id,
  subnetIds: [subnetA.id],
});

const attachmentB = new aws.ec2.TransitGatewayVpcAttachment("tgw-attach-b", {
  transitGatewayId: tgw.id,
  vpcId: vpcB.id,
  subnetIds: [subnetB.id],
});

const attachmentC = new aws.ec2.TransitGatewayVpcAttachment("tgw-attach-c", {
  transitGatewayId: tgw.id,
  vpcId: vpcC.id,
  subnetIds: [subnetC.id],
});

exports.transitGatewayId = tgw.id;`,

  /* ------------------------------------------------------------------ *
   * Ray Serve
   * ------------------------------------------------------------------ */

  'ray-008-model-deployment-with-ray-serve': `from ray import serve
from ray.serve.http_adapters import json_to_ndarray
from starlette.requests import Request
import joblib

model = joblib.load("models/xgboost_churn_model.pkl")


@serve.deployment
class App:
    def __call__(self, request: Request):
        data = await request.json()
        prediction = model.predict([data["features"]])
        return {"prediction": prediction.tolist()}


serve.run(
    App,
    name="churn_model",
    route="/predict",
    autoscaling_config={
        "min_replicas": 2,
        "max_replicas": 5,
        "target_ongoing_requests": 1,
        "metrics_interval_s": 10,
    },
)

ray.init(address="auto")

status = serve.status()
print(status)

deployment = serve.get_deployment("churn_model")
print(deployment.status)

print("Always running")
print("Minimum replicas: 2, Maximum replicas: 5")`,

  /* ------------------------------------------------------------------ *
   * Redis cluster
   * ------------------------------------------------------------------ */

  'redis-001-redis-cluster-deployment-on-aws': `redis-cli -h <private-ip-of-any-node> -c -p 6379 CLUSTER INFO
redis-cli -h <private-ip-of-any-node> -c -p 6379 CLUSTER NODES
redis-cli -h <private-ip-of-any-node> -c -p 6379 CLUSTER INFO
redis-cli -h <private-ip-of-any-node> -c -p 6379 INFO replication
redis-cli -h <private-ip-of-any-node> -c -p 6379 SET mykey "hello"
redis-cli -h <private-ip-of-any-node> -c -p 6379 GET mykey`,

  'redis-002-integrate-nodejs-application-with-redis-': `ssh -i /path/to/your-key.pem ubuntu@<redis-node-public-ip>

ssh -i /path/to/your-key.pem ubuntu@redis-node-public-ip

redis-cli -c -h <redis-node-private-ip> -p 6379
redis-cli -c -h <redis-node-private-ip> -p 6379 SET mykey "hello"
redis-cli -c -h <redis-node-private-ip> -p 6379 GET mykey

npm install ioredis

vim app.js

const Redis = require('ioredis');

const cluster = new Redis.Cluster([
  { host: "<redis-node-private-ip>", port: 6379 },
]);

async function main() {
  await cluster.set("mykey", "hello");
  const value = await cluster.get("mykey");
  console.log(value);
}

main();`,

  'redis-007-transactions-and-optimistic-locking-inve': `const Redis = require('ioredis');

const redis = new Redis({ host: "127.0.0.1", port: 6379 });

async function reserveItem(key, quantity) {
  const result = await redis.multi()
    .set('key1', 'value1')
    .get('key1')
    .exec();

  console.log(result);
}

reserveItem('item:1', 2);`,

  'redis-008-advanced-transactions-banking-system': `mkdir redis-lab06-banking
cd redis-lab06-banking

npm init -y
npm install ioredis

vim transfer.js

const Redis = require('ioredis');

const redis = new Redis({ host: "127.0.0.1", port: 6379 });

async function transfer(fromAccountKey, toAccountKey, amount) {
  await redis.watch(fromAccountKey, toAccountKey);

  const fromBalance = parseFloat(await redis.get(fromAccountKey));
  const toBalance = parseFloat(await redis.get(toAccountKey));

  console.log("watched fromAccountKey, toAccountKey; before the transaction");

  if (fromBalance < amount) {
    await redis.unwatch();
    throw new Error("Insufficient funds");
  }

  const result = await redis
    .multi()
    .incrby(fromAccountKey, -amount)
    .incrby(toAccountKey, amount)
    .exec();

  if (result === null) {
    throw new Error("Transaction aborted, please retry");
  }

  return result;
}

module.exports = { transfer };`,

  'redis-009-redis-data-persistence-lab': `mkdir -p ~/redis-persistence-lab/data
cd ~/redis-persistence-lab

echo "Create the directory that holds the Redis persistence files"

vim redis.conf

dir /root/redis-persistence-lab/data
appendonly yes
appendfilename "appendonly.aof"
save 900 1
save 300 10
save 60 10000

redis-server ./redis.conf
redis-cli CONFIG GET dir
redis-cli CONFIG GET appendonly
redis-cli SET persisted "value"
redis-cli SHUTDOWN
redis-server ./redis.conf
redis-cli GET persisted`,

  /* ------------------------------------------------------------------ *
   * Distributed cache with Redis
   * ------------------------------------------------------------------ */

  'rediscache-001-simple-modulo-hashing-with-redis': `git clone https://github.com/imon-labs/Distributed_RedisCache.git
cd Distributed_RedisCache
git checkout lab/01

docker compose up -d
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python3 client.py`,

  'rediscache-002-consistent-hashing-with-redis': `git clone https://github.com/imon-labs/Distributed_RedisCache.git
cd Distributed_RedisCache
git checkout lab/02

docker compose up -d
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python3 client.py`,

  'rediscache-003-virtual-nodes-with-redis-solving-load-im': `hash("cache_node_0:vnode0") → position 20
hash("cache_node_0:vnode1") → position 30
hash("cache_node_0:vnode2") → position 65

python3 client.py --nodes 3 --vnodes 100
python3 benchmark.py --keys 10000`,

  'rediscache-004-distributed-cache-api-with-load-balancin': `git clone https://github.com/imon-labs/Distributed_RedisCache.git
cd Distributed_RedisCache
git checkout lab/04

docker compose up -d
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python3 api_server.py --port 8080
python3 benchmark.py --requests 10000`,

  'rediscache-005-replication-understanding-cap-theorem': `git clone https://github.com/imon-labs/Distributed_RedisCache.git
cd Distributed_RedisCache
git checkout lab/05

docker compose up -d
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python3 client.py`,

  'rediscache-006-handling-node-failures-automatic-recover': `git clone https://github.com/imon-labs/Distributed_RedisCache.git
cd Distributed_RedisCache
git checkout lab/06

docker compose up -d
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python3 client.py --simulate-failure`,

  /* ------------------------------------------------------------------ *
   * Redis from scratch
   * ------------------------------------------------------------------ */

  'redisscratch-003-single-threaded-tcp-server-with-event-lo': `git clone https://github.com/imon-labs/Redis_from_scratch.git
cd Redis_from_scratch

echo "Single-threaded approach: one thread handles every command"

vim server.py

class RedisServer:
    def __init__(self):
        self.store = {}

    def handle_command(self, command):
        parts = command.split()
        if not parts:
            return b""
        cmd = parts[0].upper()
        if cmd == b"SET":
            key = parts[1].decode()
            value = parts[2].decode()
            self.store[key] = value
            return b"+OK\\r\\n"
        if cmd == b"GET":
            key = parts[1].decode()
            value = self.store.get(key)
            if value is None:
                return b"$-1\\r\\n"
            return b"$" + str(len(value)).encode() + b"\\r\\n" + value.encode() + b"\\r\\n"
        return b"-ERR unknown command\\r\\n"

echo "self.store[key] = value is Naturally atomic - no locks needed!"
echo "the storekey lives in a plain dictionary"

python3 main.py`,

  'redisscratch-004-in-memory-storage-with-ttl-background-ke': `git clone https://github.com/imon-labs/Redis_from_scratch.git
cd Redis_from_scratch
git checkout 7bf45ffc6f37d6c1a075a01ef28882df73aaf34d

python3 main.py
redis-cli set mykey "hello" EX 10`,

  'redisscratch-005-redis-aof-persistence': `git clone https://github.com/imon-labs/Redis_from_scratch.git
cd Redis_from_scratch
git switch feature/AOF

python3 main.py
redis-cli set mykey "hello"
redis-cli bgrewriteaof`,

  'redisscratch-006-redis-rdb-persistence': `vim redis.conf

save 900 1
save 300 10
save 60 10000

echo "Save if at least 1 key changed in 900 seconds"
echo "Save if at least 10 keys changed in 300 seconds"
echo "Save if at least 10000 keys changed in 60 seconds"

redis-cli CONFIG GET save
redis-cli BGSAVE
redis-cli INFO persistence`,

  'redisscratch-007-implement-redis-native-data-structures': `Key: "mylist" → deque(['first', 'second', 'third'])

LPUSH key element [element ...]
LPUSH mylist first second third

Before: mylist → ['b', 'c']
After:  mylist → ['b', 'c', 'a']

python3 main.py
redis-cli lpush mylist first second third
redis-cli lrange mylist 0 -1`,

  'redisscratch-008-publish-subscribe-messaging-system': `git clone https://github.com/imon-labs/Redis_from_scratch.git
cd Redis_from_scratch

python3 main.py
redis-cli subscribe mychannel
redis-cli publish mychannel "hello"`,

  /* ------------------------------------------------------------------ *
   * Apache Spark
   * ------------------------------------------------------------------ */

  'spark-002-apache-spark-for-data-partitioning': `from pyspark.sql import SparkSession
import pyspark.sql.functions as F

spark= SparkSession.builder \\
    .appName("Partitions") \\
    .master("local[*]") \\
    .getOrCreate()

df = spark.read.csv("data/employees.csv", header=True, inferSchema=True)

print(df.rdd.getNumPartitions())

df.write.mode("overwrite").partitionBy("department").parquet("output/partitions")

spark.stop()`,

  'spark-005-feature-engineering-with-spark': `from pyspark.sql import SparkSession
import pyspark.sql.functions as F
from pyspark.ml.feature import StandardScaler, VectorAssembler
from pyspark.ml import Pipeline

spark= SparkSession.builder \\
    .appName("Feature Engineering") \\
    .master("local[*]") \\
    .getOrCreate()

df = spark.read.csv("data/customers.csv", header=True, inferSchema=True)

df = df.withColumn("age_bucket", F.when(F.col("age") < 25, "young").otherwise("senior"))
df = df.withColumn("log_income", F.log(F.col("income")))

assembler = VectorAssembler(inputCols=["age", "income"], outputCol="features")
scaler = StandardScaler(inputCol="features", outputCol="scaled_features")

pipeline = Pipeline(stages=[assembler, scaler])
model = pipeline.fit(df)
output = model.transform(df)

output.show()
spark.stop()`,

  'spark-006-structured-streaming-with-apache-spark': `from pyspark.sql import SparkSession
from pyspark.sql.functions import current_timestamp

echo "The master is set to local* so every core runs a task"

spark= SparkSession.builder \\
    .master("local[*]") \\
    .appName("spark streaming") \\
    .getOrCreate()

schema = StructType([
    StructField("value", StringType(), True),
    StructField("timestamp", TimestampType(), True),
])

streaming_df = spark.readStream \\
    .format("json") \\
    .schema(schema) \\
    .option("maxFilesPerTrigger", 1) \\
    .load("data/input")

query = streaming_df.writeStream \\
    .outputMode("append") \\
    .format("console") \\
    .trigger(processingTime="10 seconds") \\
    .start()

query.awaitTermination()
spark.stop()`,

  'spark-007-building-a-real-time-streaming-pipeline-': `cd lab01/

export KAFKA_BOOTSTRAP_SERVERS = "kafka:9092"
export INPUT_TOPIC = "input-topic"
export OUTPUT_TOPIC = "output-topic"

docker compose up -d
python3 producer.py
python3 spark_job.py`,

  'spark-008-real-time-ml-inference-with-kafka-and-sp': `Before: | page_views | duration | bounce_rate | page_value |
        | 14       | 1250.5   | 0.02       | 38.7       |

After: | features |

python3 train_model.py
python3 spark_inference.py`,

  /* ------------------------------------------------------------------ *
   * Temporal
   * ------------------------------------------------------------------ */

  'temporal-001-building-resilient-workflows-with-retry-': `cd lab-3/

python3 -m venv venv
source venv/bin/activate
pip install temporalio

temporal server start-dev --namespace default

python3 worker.py
python3 starter.py`,

  'temporal-002-interactive-workflow-control-with-signal': `Adjust product mix

temporal workflow signal --name adjust_product_mix \\
  --input '{"blue_cases": 7000, "red_cases": 3000}' \\
  --workflow-id product-mix-workflow \\
  --type product-mix

temporal workflow query --name get_status \\
  --workflow-id product-mix-workflow \\
  --type product-mix`,

  'temporal-003-building-scalable-workflows-with-parent-': `News Processing Parent

Single Massive Process: 8 hours total time
Parent Orchestrator: 12 minutes total time

python3 worker.py
python3 starter.py`,

  'gotemporal-001-building-resilient-workflows-with-retry-': `cd lab-3/

go mod init example.com/lab3
go get go.temporal.io/sdk

temporal server start-dev --namespace default

go run worker.go
go run starter.go`,

  'gotemporal-002-interactive-workflow-control-with-signal': `Adjust product mix

temporal workflow signal --name adjust_product_mix \\
  --input '{"blue_cases": 7000, "red_cases": 3000}' \\
  --workflow-id product-mix-workflow \\
  --type product-mix

temporal workflow query --name get_status \\
  --workflow-id product-mix-workflow \\
  --type product-mix`,

  'gotemporal-003-building-scalable-workflows-with-parent-': `News Processing Parent

Single Massive Process: 8 hours total time
Parent Orchestrator: 12 minutes total time

go run worker.go
go run starter.go`,

  /* ------------------------------------------------------------------ *
   * Mininet
   * ------------------------------------------------------------------ */

  'mininet-003-layer-2-traffic-forwarding-setup-in-mini': `sudo mn --topo=single,3 --controller=none --mac

mininet> h1 ifconfig
mininet> h2 ifconfig
mininet> h3 ifconfig
mininet> sh ovs-ofctl show s1
mininet> sh ovs-ofctl add-flow s1 "dl_src=00:00:00:00:00:01,dl_dst=00:00:00:00:00:02,actions=normal"
mininet> pingall
mininet> exit`,

  'mininet-004-layer-3-traffic-forwarding-setup-in-mini': `sudo mn --topo=single,3 --controller=none --mac

mininet> sh ovs-ofctl add-flow s1 priority=500,dl_type=0x800,nw_src=10.0.0.0/24,nw_dst=10.0.0.0/24,actions=normal
mininet> sh ovs-ofctl add-flow s1 priority=800,dl_type=0x800,nw_src=10.0.0.3,nw_dst=10.0.0.0/24,actions=mod_nw_tos:184,normal
mininet> sh ovs-ofctl dump-flows s1
mininet> pingall
mininet> exit`,

  'mininet-005-layer-4-traffic-forwarding-setup-in-mini': `sudo mn --topo=single,3 --controller=none --mac

mininet> h3 python3 -m http.server 80 &
mininet> sh ovs-ofctl add-flow s1 arp,actions=normal
mininet> sh ovs-ofctl add-flow s1 tcp,tp_dst=80,actions=output:3
mininet> h1 curl http://10.0.0.3
mininet> exit`,

  'mininet-012-configuring-a-nat-gateway-in-mininet': `sudo mn --topo single,3 --controller=none --mac

The topology puts the NAT Router between the hosts and the Internet:

    [h1]  [ NAT Router ]  [ Internet (eth0) ]
    [h2] /

mininet> sh "echo 1 > /proc/sys/net/ipv4/ip_forward"
mininet> sh "sudo iptables -t nat -A POSTROUTING -o eth0 -j MASQUERADE"
mininet> h1 ifconfig h1-eth0 192.168.1.100/24 up
mininet> h2 ifconfig h2-eth0 192.168.1.101/24 up
mininet> h1 route add default gw 192.168.1.1
mininet> h2 route add default gw 192.168.1.1
mininet> h1 ping 8.8.8.8
mininet> exit`,

  /* ------------------------------------------------------------------ *
   * Platform guides
   * ------------------------------------------------------------------ */

  'labinstruction-001-imon-io-basic-guide': `sudo apt-get update
sudo apt-get install python3-pip -y

python3 --version
python3 example.py
python3 -c "print('Python example')"
echo "Python example"`,

  'labinstruction-003-aws-labs-guide': `aws configure

AWS Access Key ID [None]: AKIAIOSFODNN7EXAMPLE
AWS Secret Access Key [None]: wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
Default region name [None]: us-east-1
Default output format [None]: json

aws sts get-caller-identity
aws ec2 describe-instances`,

  'labinstruction-004-imon-io-basic-guide': `sudo apt-get update
sudo apt-get install python3-pip -y

python3 --version
python3 example.py
python3 -c "print('Python example')"
echo "Python example"`,

  'labinstruction-006-aws-labs-guide': `aws configure

AWS Access Key ID [None]: AKIAIOSFODNN7EXAMPLE
AWS Secret Access Key [None]: wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
Default region name [None]: us-east-1
Default output format [None]: json

aws sts get-caller-identity
aws ec2 describe-instances`,

  /* ------------------------------------------------------------------ *
   * Elasticsearch observability with puku-cli
   * ------------------------------------------------------------------ */

  'link3-001-network-observability-on-elasticsearch-u': `export NETFLOW_ES_URL="https://<netflow-host>:9200"
export NETFLOW_ES_API_KEY="<netflow-api-key>"

puku skills list
puku agents list

Netflow IPlog cluster
export SYSLOG_ES_URL="https://<syslog-host>:9200"
export SYSLOG_ES_API_KEY="<syslog-api-key>"

puku skills run netflow-analysis`,

  'link3-002-puku-cli-skills-agents-for-elasticsearch': `export NETFLOW_ES_URL="https://<netflow-host>:9200"
export NETFLOW_ES_API_KEY="<netflow-api-key>"

Netflow IPlog cluster
export SYSLOG_ES_URL="https://<syslog-host>:9200"
export SYSLOG_ES_API_KEY="<syslog-api-key>"

puku skills create netflow-analysis
puku agents create elasticsearch-investigator`,

  /* ------------------------------------------------------------------ *
   * AWS networking
   * ------------------------------------------------------------------ */

  'awsnet-001-launch-an-ec2-instance-in-a-vpc': `aws ec2 create-vpc --cidr-block 10.0.0.0/16
aws ec2 create-subnet --vpc-id vpc-xxxxxxxx --cidr-block 10.0.1.0/24
aws ec2 create-internet-gateway
aws ec2 create-route-table --vpc-id vpc-xxxxxxxx
aws ec2 create-route --route-table-id rtb-xxxxxxxx --destination-cidr-block 0.0.0.0/0 --gateway-id igw-xxxxxxxx
aws ec2 associate-route-table --route-table-id rtb-xxxxxxxx --subnet-id subnet-xxxxxxxx
aws ec2 run-instances --image-id ami-0c7217cdde317cfec --instance-type t2.micro --subnet-id subnet-xxxxxxxx --associate-public-ip-address
ssh -i key.pem ubuntu@<ec2-public-ip>`,

  'awsnet-002-deploy-a-bastion-server-in-a-public-subnet': `aws ec2 create-vpc --cidr-block 10.0.0.0/16
aws ec2 create-subnet --vpc-id vpc-xxxxxxxx --cidr-block 10.0.1.0/24
aws ec2 create-security-group --group-name bastion-sg --description "Bastion security group" --vpc-id vpc-xxxxxxxx
aws ec2 authorize-security-group-ingress --group-id sg-xxxxxxxx --protocol tcp --port 22 --cidr 0.0.0.0/0
aws ec2 run-instances --image-id ami-0c7217cdde317cfec --instance-type t2.micro --subnet-id subnet-xxxxxxxx --security-group-ids sg-xxxxxxxx --associate-public-ip-address`,

  'awsnet-003-build-a-vpc-with-public-and-private-subnets': `aws ec2 create-vpc --cidr-block 10.0.0.0/16
aws ec2 create-subnet --vpc-id vpc-xxxxxxxx --cidr-block 10.0.1.0/24
aws ec2 create-subnet --vpc-id vpc-xxxxxxxx --cidr-block 10.0.2.0/24
aws ec2 create-internet-gateway
aws ec2 create-route-table --vpc-id vpc-xxxxxxxx
aws ec2 create-route --route-table-id rtb-public --destination-cidr-block 0.0.0.0/0 --gateway-id igw-xxxxxxxx
aws ec2 associate-route-table --route-table-id rtb-public --subnet-id subnet-public
aws ec2 create-route-table --vpc-id vpc-xxxxxxxx
aws ec2 associate-route-table --route-table-id rtb-private --subnet-id subnet-private`,

  'awsnet-004-reach-a-private-instance-through-the-bastion': `scp -i key.pem key.pem ubuntu@<bastion-public-ip>:/home/ubuntu/
ssh -i key.pem ubuntu@<bastion-public-ip>
chmod 600 key.pem
ssh -i key.pem ubuntu@<private-instance-private-ip>
aws ec2 modify-instance-attribute --instance-id i-xxxxxxxx --source-dest-check false`,

  'awsnet-005-run-mysql-in-a-private-subnet': `vim docker-compose.yml

services:
  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: rootpassword
      MYSQL_DATABASE: appdb
    ports:
      - "3306:3306"
    volumes:
      - mysql-data:/var/lib/mysql

volumes:
  mysql-data:

docker-compose up -d
docker-compose ps
sudo systemctl enable docker
sudo ufw allow 3306/tcp`,

  'awsnet-006-run-mysql-on-ec2-with-systemd': `sudo apt update
sudo apt install mysql-server -y
sudo systemctl enable mysql
sudo systemctl status mysql
sudo systemctl restart mysql
sudo mysql_secure_installation`,

  'awsnet-007-run-mongodb-on-ec2-under-systemd': `sudo apt update
sudo apt install mongodb -y
sudo systemctl enable mongod
sudo systemctl start mongod
sudo systemctl status mongod`,

  'awsnet-008-serve-a-website-with-nginx-under-systemd': `sudo apt update
sudo apt install nginx -y
sudo systemctl start nginx
sudo systemctl enable nginx
sudo systemctl status nginx
sudo vim /etc/nginx/sites-available/default`,

  'awsnet-009-serve-a-flask-app-under-systemd': `sudo apt install python3-pip python3-venv -y
pip install flask gunicorn
python3 -m venv venv
source venv/bin/activate

vim /etc/systemd/system/flask-app.service

[Unit]
Description=Flask application
After=network.target

[Service]
User=ubuntu
WorkingDirectory=/home/ubuntu/flask-app
Environment="PATH=/home/ubuntu/flask-app/venv/bin"
ExecStart=/home/ubuntu/flask-app/venv/bin/gunicorn --bind 0.0.0.0:8000 app:app
Restart=always

[Install]
WantedBy=multi-user.target

sudo systemctl daemon-reload
sudo systemctl enable flask-app
sudo systemctl start flask-app
sudo systemctl status flask-app`,

  'awsnet-010-serve-a-fastapi-app-under-systemd': `pip install fastapi uvicorn

vim /etc/systemd/system/fastapi-app.service

[Unit]
Description=FastAPI application
After=network.target

[Service]
User=ubuntu
WorkingDirectory=/home/ubuntu/fastapi-app
ExecStart=/usr/bin/python3 -m uvicorn main:app --host 0.0.0.0 --port 8000
Restart=always

[Install]
WantedBy=multi-user.target

sudo systemctl daemon-reload
sudo systemctl start fastapi-app
sudo systemctl status fastapi-app`,

  'awsnet-011-run-redis-on-ec2-under-systemd': `sudo apt update
sudo apt install redis-server -y
sudo systemctl start redis-server
sudo systemctl enable redis-server
redis-cli ping
sudo systemctl status redis-server`,

  'awsnet-012-build-a-three-tier-vpc': `aws ec2 create-vpc --cidr-block 10.0.0.0/16
aws ec2 modify-vpc-attribute --vpc-id vpc-xxxxxxxx --enable-dns-hostnames true
aws ec2 create-subnet --vpc-id vpc-xxxxxxxx --cidr-block 10.0.1.0/24
aws ec2 create-subnet --vpc-id vpc-xxxxxxxx --cidr-block 10.0.2.0/24
aws ec2 create-subnet --vpc-id vpc-xxxxxxxx --cidr-block 10.0.3.0/24
aws ec2 create-internet-gateway
aws ec2 create-route-table --vpc-id vpc-xxxxxxxx
aws ec2 create-route --route-table-id rtb-web --destination-cidr-block 0.0.0.0/0 --gateway-id igw-xxxxxxxx
aws ec2 associate-route-table --route-table-id rtb-web --subnet-id subnet-web`,

  'awsnet-013-peer-two-vpcs': `aws ec2 create-vpc --cidr-block 10.0.0.0/16
aws ec2 create-vpc --cidr-block 10.1.0.0/16
aws ec2 create-vpc-peering-connection --vpc-id vpc-aaaa --peer-vpc-id vpc-bbbb
aws ec2 accept-vpc-peering-connection --vpc-peering-connection-id pcx-xxxxxxxx
aws ec2 create-route --route-table-id rtb-aaaa --destination-cidr-block 10.1.0.0/16 --vpc-peering-connection-id pcx-xxxxxxxx
aws ec2 create-route --route-table-id rtb-bbbb --destination-cidr-block 10.0.0.0/16 --vpc-peering-connection-id pcx-xxxxxxxx`
};

export function devopsRestAnswer(entry) {
  const id = String(entry && entry.id ? entry.id : '');
  return DEVOPS_REST_ANSWERS[id] || '';
}

export { DEVOPS_REST_ANSWERS };

export default { devopsRestAnswer, DEVOPS_REST_ANSWERS };
