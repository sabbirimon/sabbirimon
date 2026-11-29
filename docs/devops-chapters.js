/**
 * The DevOps Lab chapters.
 *
 * The shipping path: containers, orchestration, pipelines,
 * infrastructure as code and the cloud. The track also holds the labs
 * that were harvested from the IMON collection, so their chapter
 * names are kept exactly as they arrived — including the
 * near-duplicates and the typos. Each chapter carries a goal, the study
 * material with worked examples, the exam instructions and the
 * outcome, so the panel above the rail teaches before the task is
 * attempted.
 */

/** The course card the catalog shows for this track. */
export const DEVOPS_COURSE = {
  name: 'The Shipping Bench: Containers, Kubernetes & Cloud',
  level: 'Intermediate',
  hours: 'About 60 hours',
  free: true,
  topics: [
    'Images, containers and the Dockerfile',
    'Volumes, networks and the container lifecycle',
    'Kubernetes objects and the workload lifecycle',
    'Configuration, secrets and runtime settings',
    'Labels, namespaces and access boundaries',
    'Scheduling and workload placement',
    'Pipelines, triggers, matrices and artifacts',
    'Infrastructure as code with Terraform',
    'Ansible playbooks and roles',
    'Cloud storage, compute and managed databases',
    'Observability: metrics, logs and traces',
    'System design for the service around the model'
  ],
  outcome: 'Ship and run it: package a service as a container, run it under Kubernetes, describe the infrastructure as code, and see what the running system is doing.',
  needs: 'Docker and Kubernetes are free. Minikube or kind runs a real Kubernetes cluster on your own machine, which is where every exercise in this course runs. Cloud chapters use the free tier of one of the three clouds.',
  tools: [
    {
      name: 'Kubernetes',
      purpose: 'The orchestrator. It decides which machine each container runs on, restarts the ones that fail and rolls out new versions without stopping the service. Everything in the middle of this course happens here.',
      download: 'https://kubernetes.io/docs/setup/production-environment/',
      linkText: 'The setup guide at kubernetes.io',
      tutorial: [
        'Install minikube or kind, which give you a real Kubernetes cluster on your own machine.',
        'Start the cluster with "minikube start" and check it with "kubectl cluster-info".',
        'Check the nodes with "kubectl get nodes -o wide". You should see one node in the Ready state.',
        'Run "kubectl create namespace practice" to make a namespace for the work you are about to do.',
        'Every command in this course can be run with "kubectl --help" beside it.'
      ],
      code: 'minikube start\nkubectl cluster-info\nkubectl get nodes -o wide\nkubectl create namespace practice\nkubectl config set-context --current --namespace=practice'
    },
    {
      name: 'Docker',
      purpose: 'The packaging tool. It builds an image with your service and everything it needs, and runs it in a container that is the same on your machine and on the server.',
      download: 'https://www.docker.com/products/docker-desktop/',
      linkText: 'Free from docker.com',
      tutorial: [
        'Install Docker Desktop and start it. The whale in the corner of the menu bar means the daemon is running.',
        'Open a terminal and run "docker run hello-world" to pull an image and run it once.',
        'Build an image with "docker build -t notes:latest ." from a folder that holds a Dockerfile.',
        'List what you have with "docker images" and run it with "docker run -p 8080:8080 notes:latest".',
        'Run "docker ps" to see the running containers and "docker logs <id>" to read their output.'
      ],
      code: 'docker build -t notes:latest .\ndocker images\ndocker run -d -p 8080:8080 notes:latest\ndocker ps\ndocker logs <id>\ndocker stop <id>'
    },
    {
      name: 'Terraform',
      purpose: 'The infrastructure as code tool. It writes down the servers, networks and databases you want, and then makes them match what you wrote — so the whole environment is a file you can read and change.',
      download: 'https://developer.hashicorp.com/terraform/downloads',
      linkText: 'Free from terraform.io',
      tutorial: [
        'Install Terraform and run "terraform version" to check it is there.',
        'Make a folder and write a main.tf with a provider block and one resource.',
        'Run "terraform init" to download the provider plugin. It has to be done before anything else works.',
        'Run "terraform plan" and read what it says it would create. Nothing has changed yet.',
        'Run "terraform apply" to make it real, and "terraform destroy" to take it all back down.'
      ],
      code: 'terraform init      download the provider\nterraform plan      what would change\nterraform apply     make it so\nterraform destroy  take it away\nterraform fmt      format the files'
    },
    {
      name: 'AWS VPC simulator',
      purpose: 'A browser-only AWS builder. You draw a VPC with subnets, gateways and security groups, send packets through it and watch which of the three gates stops the traffic. The page writes the matching AWS CLI script for whatever you built. There is no AWS account, no credentials and no billable resource — it is a model of the network, not a real one.',
      download: 'aws-sim.html',
      linkText: 'Open the simulator',
      tutorial: [
        'Open the simulator and add a VPC with two subnets, one public and one private.',
        'Attach an internet gateway to the public subnet and a NAT gateway to the private one, then give each a route table.',
        'Open the security groups and check the outbound rules on the public subnet and the inbound rules on the private one.',
        'Send a packet from the instance and watch which gate lets it through and which one stops it. That is the same chain you have to get right in the exam.',
        'Copy the CLI script the page writes at the end. It is the shape a real deployment would take.'
      ],
      code: 'aws ec2 create-vpc --cidr-block 10.0.0.0/16\naws ec2 create-subnet --vpc-id vpc-... \\\n  --cidr-block 10.0.1.0/24\naws ec2 create-route-table --vpc-id vpc-...\naws ec2 create-nat-gateway --subnet-id subnet-...\n\n# none of this is deployed here: the simulator only writes it'
    },
    {
      name: 'LocalStack',
      purpose: 'A free local emulator for the AWS services an application actually calls — S3, Lambda, DynamoDB, SQS and the rest. You write the same code you would write against AWS and run it on your own machine, with no account and no cost.',
      download: 'https://github.com/localstack/localstack',
      linkText: 'LocalStack on GitHub',
      tutorial: [
        'Install the CLI with "brew install localstack/tap/localstack-cli", then start it with "localstack start -d".',
        'Check what is running with "localstack status services". The community edition covers the common services.',
        'Point your code at the local endpoint with "aws --endpoint-url http://localhost:4566 s3 mb s3://demo-bucket".',
        'Run your application against that endpoint. The API calls are the same ones you would make against AWS.',
        'Stop it with "localstack stop" when you are done, so nothing is left listening.'
      ],
      code: 'localstack start -d\nlocalstack status services\n\naws --endpoint-url=http://localhost:4566 s3 mb s3://demo-bucket\naws --endpoint-url=http://localhost:4566 lambda list-functions\n\nlocalstack stop'
    },
    {
      name: 'localemu',
      purpose: 'A smaller, lighter AWS emulator. Where LocalStack covers a lot of services, localemu covers a useful subset and starts faster, which makes it a good second tool for learning one service well.',
      download: 'https://github.com/localemu/localemu',
      linkText: 'localemu on GitHub',
      tutorial: [
        'Read the README for the install command that matches your machine — it is a single binary.',
        'Start it with "localemu up" and leave it running in its own terminal.',
        'Point the AWS CLI at it with "aws --endpoint-url http://localhost:4566 s3 ls".',
        'Try the services this course touches: S3 for storage, SQS for queues, DynamoDB for the database.',
        'Stop it with "localemu down" when the session is over.'
      ],
      code: 'localemu up\n\naws --endpoint-url=http://localhost:4566 s3 ls\naws --endpoint-url=http://localhost:4566 sqs list-queues\n\nlocalemu down'
    }
  ]
};

/** The chapter material, keyed by the chapter name the track shows. */
export const DEVOPS_CHAPTERS = {
  'Containers': {
    goal: 'Package a service and run it the same way everywhere.',
    material: [
      {
        title: 'An image is a recipe, a container is a running copy',
        body: 'An image is an immutable set of layers describing a filesystem and a command to run. A container is a running instance of that image. Starting a container from an image is fast, because the layers are shared and only the top one is written.',
        code: 'docker images                 what recipes you have\ndocker ps                     what is running\ndocker ps -a                  what ran, including stopped\n\ndocker run hello-world        pull, create, start\ndocker run -d hello-world     detached, so the shell comes back',
        chart: {
          kind: 'bar',
          title: 'Image, container and volume compared',
          caption: 'The image is read-only and shared. The container is the running instance. The volume is the part that outlives it.',
          data: [
            { label: 'Image', value: 1, color: '#65b2ff' },
            { label: 'Container', value: 1, color: '#95ffa4' },
            { label: 'Volume', value: 1, color: '#ffb86c' }
          ]
        },
        video: {
          url: 'https://www.youtube.com/watch?v=Gjnup-PuquQ',
          title: 'Docker in 100 seconds',
          author: 'Fireship',
          caption: 'The difference between the image on disk and the container that runs it, shown with one command each.'
        }
      },
      {
        title: 'The Dockerfile',
        body: 'A Dockerfile is the recipe written out. Each instruction is a layer, and the order matters: put the things that change least at the top, so a small change only rebuilds the last layer.',
        code: 'FROM python:3.12-slim\nWORKDIR /app\n\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\n\nCOPY . .\nCMD ["python", "server.py"]'
      },
      {
        title: 'Layers and the cache',
        body: 'Each instruction in a Dockerfile makes a layer, and a layer is reused if the instruction and everything before it is unchanged. That is why copying the requirements file before the source is worth doing — the dependency layer is then cached.',
        code: '# bad: the dependency layer is rebuilt every time\nCOPY . .\nRUN pip install -r requirements.txt\n\n# good: only the last layer changes when the source changes\nCOPY requirements.txt .\nRUN pip install -r requirements.txt\nCOPY . .',
        chart: {
          kind: 'bar',
          title: 'How much a layer costs to rebuild',
          caption: 'A layer is only rebuilt when the instruction before it changed. That is why the dependency install goes near the top of the file and the source goes near the bottom.',
          data: [
            { label: 'Base image', value: 100, color: '#65b2ff' },
            { label: 'Dependencies', value: 100, color: '#ffb86c' },
            { label: 'Source code', value: 100, color: '#95ffa4' },
            { label: 'Copy source', value: 5, color: '#a7ff80' }
          ]
        }
      },
      {
        title: 'Ports and volumes',
        body: 'A container has its own network, so a port on the host has to be mapped to a port in the container. A volume keeps data alive when the container is replaced, which is what a database needs.',
        code: 'docker run -p 8080:8080 notes:latest      host 8080 -> container 8080\ndocker run -p 127.0.0.1:8080:8080 notes   only from this machine\n\ndocker run -v notes-data:/var/lib/notes notes:latest\ndocker volume ls'
      },
      {
        title: 'The lifecycle',
        body: 'A container is created, started, stopped and removed, and the states are visible in `docker ps`. Stopping a container keeps its filesystem, removing it throws the filesystem away.',
        code: 'docker create --name notes notes:latest\ndocker start notes\ndocker stop notes\ndocker rm notes\n\ndocker ps -a --filter "status=exited"',
        chart: {
          kind: 'pie',
          title: 'The states a container passes through',
          caption: 'A container is created, started, stopped and removed. Removing it is what actually frees the disk.',
          data: [
            { label: 'Running', value: 1, color: '#95ffa4' },
            { label: 'Paused', value: 1, color: '#ffb86c' },
            { label: 'Exited', value: 1, color: '#65b2ff' },
            { label: 'Removed', value: 1, color: '#2a3049' }
          ]
        }
      }
    ],
    exam: 'Build an image from a Dockerfile, run it with a port mapping, and say what the difference is between an image and a container.',
    outcome: 'You can package a service as an image and run it anywhere the same way.'
  },

  'Containers · Docker Deep Dive': {
    goal: 'Go past the first run: networking, storage and debugging.',
    material: [
      {
        title: 'How the network is wired',
        body: 'A container is on a bridge network by default, and the host reaches it through that bridge. A user-defined network gives the containers on it their own DNS, so they can find each other by name.',
        code: 'docker network create notes-net\ndocker run --name api --network notes-net notes:latest\ndocker run --name db --network notes-net postgres:16\n\n# now "db" resolves from inside "api"\ndocker network inspect notes-net'
      },
      {
        title: 'Named volumes and bind mounts',
        body: 'A named volume is managed by Docker and is the right answer for database data. A bind mount maps a path on the host into the container, which is the right answer for source code during development.',
        code: '# a named volume, managed by docker\ndocker volume create notes-data\ndocker run -v notes-data:/var/lib/notes notes:latest\n\n# a bind mount, a path on the host\ndocker run -v "$PWD/src:/app/src" notes:latest'
      },
      {
        title: 'Looking inside a container',
        body: 'A running container has a shell, so you can go in and look. `exec` starts a second process inside a container that is already running, which is how you read a log or check a file without restarting anything.',
        code: 'docker exec -it notes sh\ndocker exec notes ls -la /app\ndocker exec notes cat /var/log/app.log\ndocker exec -u root notes apt-get update'
      },
      {
        title: 'The build context and .dockerignore',
        body: 'The build context is everything sent to the daemon, and it is usually much bigger than the image needs. A `.dockerignore` file says what to leave out, and it makes the build faster and the image smaller.',
        code: '# .dockerignore\nnode_modules\n.git\n__pycache__\n*.log\n\n# what the context is\ndocker build -t notes:latest .\n# the context is the current folder unless you name another one'
      },
      {
        title: 'Reading the image history',
        body: 'Every layer in an image is recorded, and the history tells you what each one was and how big it was. It is how you find the layer that made the image twenty times too big.',
        code: 'docker history notes:latest\n\n# the common mistake: copying everything, then deleting\nCOPY . .\nRUN rm -rf /app/node_modules\n# better: never put it in\nCOPY package.json package-lock.json ./\nRUN npm ci --omit=dev'
      },
      {
        title: 'Health checks and restart policy',
        body: 'A health check is a command run inside the container to see whether it is actually working. A restart policy decides what happens when it stops: `unless-stopped` brings it back after a crash and after a reboot.',
        code: 'docker run -d --restart unless-stopped \\\n  --health-cmd "curl -f http://localhost:8080/health || exit 1" \\\n  --health-interval 30s notes:latest\n\ndocker ps        # the health column shows healthy or unhealthy'
      }
    ],
    exam: 'Put two containers on a user-defined network and find one by name, inspect the image history, and say what a health check is for.',
    outcome: 'You can build an image that is small and debuggable, and wire several containers together.'
  },

  'Containers · Docker in Action': {
    goal: 'Use Docker for the job it does well: running the same thing everywhere.',
    material: [
      {
        title: 'Running a database in a container',
        body: 'A database in a container is quick to start and quick to throw away, which is exactly what a development environment wants. The data goes in a volume so it survives the container being replaced.',
        code: 'docker run -d --name notes-db \\\n  -e POSTGRES_PASSWORD=secret \\\n  -e POSTGRES_DB=notes \\\n  -v notes-db:/var/lib/postgresql/data \\\n  postgres:16\n\ndocker exec -it notes-db psql -U postgres -d notes'
      },
      {
        title: 'Connecting the containers',
        body: 'A container reaches another by its name on a shared network, not by `localhost` — inside the first container, `localhost` is that container. The port mapping is only for the outside world.',
        code: 'docker network create notes-net\n\ndocker run -d --name notes-db --network notes-net postgres:16\ndocker run -d --name notes-api --network notes-net -p 8080:8080 notes:latest\n\n# inside notes-api:\n#   host = notes-db      port = 5432'
      },
      {
        title: 'Composing several containers',
        body: 'Docker Compose writes down several containers and how they fit together, so one command starts the lot. The file is a list of services, each with its image and its settings.',
        code: 'services:\n  db:\n    image: postgres:16\n    environment:\n      POSTGRES_PASSWORD: secret\n      POSTGRES_DB: notes\n    volumes:\n      - db-data:/var/lib/postgresql/data\n\n  api:\n    image: notes:latest\n    ports:\n      - "8080:8080"\n    depends_on:\n      - db\n\nvolumes:\n  db-data:'
      },
      {
        title: 'Running the compose file',
        body: 'Compose has its own lifecycle commands. `up` starts everything and stays in the foreground, `-d` detaches it, and `down` takes it all down again and removes the containers.',
        code: 'docker compose up -d\ndocker compose ps\ndocker compose logs -f api\ndocker compose exec api sh\ndocker compose down\ndocker compose down -v      also removes the volumes'
      },
      {
        title: 'Tags and registries',
        body: 'A tag is a name for an image, and `latest` is just a tag that happens to be the default. Pushing to a registry shares the image with a server, and the tag has to mean something.',
        code: 'docker tag notes:latest registry.example.com/notes:1.4.0\ndocker login registry.example.com\ndocker push registry.example.com/notes:1.4.0\n\n# never rely on latest in production'
      }
    ],
    exam: 'Write a compose file with a database and an application, name the host the application uses to reach the database, and say why `latest` is a bad tag.',
    outcome: 'You can run a whole stack of containers from one file and know how they find each other.'
  },

  'Kubernetes': {
    goal: 'Run containers at scale and let the cluster do the work.',
    material: [
      {
        title: 'The declarative idea',
        body: 'You do not tell Kubernetes what to do; you tell it what you want and it works out the steps. The state you declare is the state you get, and the controller keeps making it true.',
        code: 'kubectl apply -f deployment.yaml\nkubectl apply -f service.yaml\n\nkubectl get all\nkubectl describe deployment notes',
        video: {
          url: 'https://www.youtube.com/watch?v=PziYflu8cB8',
          title: 'Kubernetes explained in 100 seconds',
          author: 'Fireship',
          caption: 'The control plane and the node, in the order the pieces talk to each other.'
        }
      },
      {
        title: 'A deployment and a pod',
        body: 'A Pod is the smallest thing Kubernetes runs, and it holds one or more containers that share a network. A Deployment manages a set of identical pods and keeps the number of them matching what you asked for.',
        code: 'apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: notes\nspec:\n  replicas: 3\n  selector:\n    matchLabels:\n      app: notes\n  template:\n    metadata:\n      labels:\n        app: notes\n    spec:\n      containers:\n        - name: notes\n          image: notes:1.4.0\n          ports:\n            - containerPort: 8080'
      },
      {
        title: 'A service',
        body: 'The address of a pod changes when it is replaced, so a Service gives a set of pods one stable name and address. The label selector is what ties the two together.',
        code: 'apiVersion: v1\nkind: Service\nmetadata:\n  name: notes\nspec:\n  type: ClusterIP\n  selector:\n    app: notes\n  ports:\n    - port: 80\n      targetPort: 8080'
      },
      {
        title: 'Rolling the version',
        body: 'A rolling update replaces the pods a few at a time, so the service never goes down. The rollout status tells you whether it worked and the history keeps the old version.',
        code: 'kubectl set image deployment/notes notes=notes:1.5.0\nkubectl rollout status deployment/notes\nkubectl rollout undo deployment/notes\nkubectl rollout history deployment/notes'
      },
      {
        title: 'Reading what is happening',
        body: '`get` shows the current state and `describe` shows the events, which is where the reason for a failure usually is. `logs` reads what a pod printed.',
        code: 'kubectl get pods\nkubectl get pods -o wide\nkubectl describe pod notes-7d9f8c-abcde\nkubectl logs deployment/notes\nkubectl logs -f deployment/notes'
      }
    ],
    exam: 'Write a deployment and a service that point at each other, roll a new version out and read the status of the rollout.',
    outcome: 'You can put a service into a cluster and change it without taking it down.'
  },

  'Kubernetes · old_labs': {
    goal: 'The earlier hands-on Kubernetes exercises, kept as they were.',
    material: [
      {
        title: 'Creating a pod by hand',
        body: 'The first exercise in any Kubernetes course is to make a pod from an image and watch it start. It looks pointless next to a deployment, but it is how you see the pieces separately.',
        code: 'kubectl run notes --image=notes:1.4.0 --restart=Never\nkubectl get pod notes -o wide\nkubectl describe pod notes\nkubectl logs notes'
      },
      {
        title: 'Labels and annotations',
        body: 'A label is a key and a value that the selector machinery uses, so its values have to be short and simple. An annotation is for everything else, because it can hold any string.',
        code: 'kubectl label pod notes tier=backend\nkubectl get pods --selector tier=backend\nkubectl annotate pod notes description="the notes service"\n\nkubectl get pod notes --show-labels'
      },
      {
        title: 'Scaling and deleting',
        body: 'A pod is not managed by a deployment, so changing the replica count on it does nothing. Deleting a pod makes the controller create a new one, which is the simplest demonstration of a self-healing cluster.',
        code: 'kubectl delete pod notes\nkubectl get pods    # a new one appears\n\n# with a deployment, the count is what you asked for\nkubectl scale deployment/notes --replicas=5\nkubectl scale deployment/notes --replicas=3'
      },
      {
        title: 'Namespaces and context',
        body: 'The context says which cluster you are talking to and which namespace you are in. Changing the context is how you move between a local cluster and a real one without changing a single command.',
        code: 'kubectl config get-contexts\nkubectl config use-context minikube\nkubectl config set-context --current --namespace=practice\n\nkubectl get pods -A'
      },
      {
        title: 'Applying a manifest',
        body: 'A manifest is the same file whether you run it once or apply it ten times. `apply` creates what is missing and changes what is different, and `diff` shows you what it would do before it does it.',
        code: 'kubectl apply -f pod.yaml\nkubectl diff -f pod.yaml\nkubectl apply -f .\n\nkubectl delete -f pod.yaml'
      }
    ],
    exam: 'Create a pod by hand, label it, and delete it and watch what the cluster does.',
    outcome: 'You have seen the smallest piece of Kubernetes on its own and know what the controller does when it disappears.'
  },

  'Kubernetes · Configuration, Secrets & Runtime Settings': {
    goal: 'Give a workload its settings without rebuilding the image.',
    material: [
      {
        title: 'A ConfigMap holds settings',
        body: 'A ConfigMap holds key and value pairs that are not secret. It can be mounted as files in a pod or read as environment variables, and it means a change of configuration does not need a change of image.',
        code: 'apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: notes-config\ndata:\n  LOG_LEVEL: "info"\n  PORT: "8080"\n\nkubectl apply -f configmap.yaml\nkubectl get configmap notes-config -o yaml'
      },
      {
        title: 'A Secret holds credentials',
        body: 'A Secret is the same shape as a ConfigMap but is meant for passwords and keys. The values are base64 encoded, which is encoding and not encryption — so the encryption at rest has to be switched on in the cluster.',
        code: 'kubectl create secret generic db-credentials \\\n  --from-literal=username=notes \\\n  --from-literal=password=secret-value\n\nkubectl get secret db-credentials -o jsonpath="{.data.password}" | base64 -d'
      },
      {
        title: 'Reading them in a pod',
        body: 'A secret can come in as environment variables or as files in a volume. Environment variables are read once when the pod starts, so a mounted secret updates without a restart.',
        code: 'env:\n  - name: DB_PASSWORD\n    valueFrom:\n      secretKeyRef:\n        name: db-credentials\n        key: password\n\nvolumes:\n  - name: secrets\n    secret:\n      secretName: db-credentials\nvolumeMounts:\n  - name: secrets\n    mountPath: /var/run/secrets'
      },
      {
        title: 'Runtime settings on the pod',
        body: 'The pod specification is where the runtime settings live: how much memory and CPU a container may use, where it mounts things and what it needs to run. The requests and limits are the important pair.',
        code: 'resources:\n  requests:\n    memory: "128Mi"\n    cpu: "100m"\n  limits:\n    memory: "512Mi"\n    cpu: "500m"\n\n# requests are what it reserves, limits are what it may use'
      }
    ],
    exam: 'Create a ConfigMap and a Secret, mount one of them into a pod, and say what the difference is between a request and a limit.',
    outcome: 'You can change how a workload behaves without rebuilding the image, and keep the credentials out of it.'
  },

  'Kubernetes · Labels, Namespaces & Access Boundaries': {
    goal: 'Organise a cluster and keep the teams apart inside it.',
    material: [
      {
        title: 'Namespaces',
        body: 'A namespace splits one cluster into several virtual ones, each with its own names and its own resource quotas. It is the first boundary you put in place and the one that costs the least.',
        code: 'kubectl create namespace practice\nkubectl get namespaces\n\nkubectl -n practice get pods\nkubectl get pods --all-namespaces'
      },
      {
        title: 'Labels and selectors',
        body: 'A label is a key and a value attached to an object, and a selector picks objects by their labels. Selectors are how a service finds its pods and how a deployment knows which ones it owns.',
        code: 'metadata:\n  labels:\n    app: notes\n    tier: backend\n    version: "1.4.0"\n\nselector:\n  matchLabels:\n    app: notes\n    tier: backend'
      },
      {
        title: 'Resource quotas and limits',
        body: 'A quota caps how much of the cluster a namespace may use, so one team cannot take it all. A limit range puts a default ceiling on each object created in a namespace.',
        code: 'apiVersion: v1\nkind: ResourceQuota\nmetadata:\n  name: practice-quota\n  namespace: practice\nspec:\n  hard:\n    requests.cpu: "4"\n    requests.memory: 8Gi\n    pods: "20"'
      },
      {
        title: 'Service accounts and RBAC',
        body: 'A service account is the identity a pod runs as. RBAC says what that identity may do, and the rule is the classic shape: a verb on a resource in a namespace.',
        code: 'apiVersion: rbac.authorization.k8s.io/v1\nkind: Role\nmetadata:\n  name: notes-reader\n  namespace: practice\nrules:\n  - apiGroups: [""]\n    resources: ["pods", "services"]\n    verbs: ["get", "list", "watch"]'
      }
    ],
    exam: 'Create a namespace, label the objects in it and write a role that lets a service account read them.',
    outcome: "You can organise a cluster so that the teams in it cannot get in each other's way."
  },

  'Kubernetes · Scheduling & Workload Placement': {
    goal: 'Decide which machine each workload runs on, and why.',
    material: [
      {
        title: 'The scheduler',
        body: "The scheduler looks at every pod that has no node yet and finds the one that fits. It scores each node against the pod's requirements and its own taints and labels, and picks the best.",
        code: 'kubectl get pods -o wide          the NODE column says where\nkubectl describe pod notes | grep -A 3 "Events"\nkubectl get nodes -o wide'
      },
      {
        title: 'Node selectors and affinity',
        body: 'A node selector says "this pod only goes on nodes with these labels" and it is hard: no match means the pod stays pending. Affinity is the soft version, and it is what most things use.',
        code: 'nodeSelector:\n  disktype: ssd\n\naffinity:\n  nodeAffinity:\n    requiredDuringSchedulingIgnoredDuringExecution:\n      nodeSelectorTerms:\n        - matchExpressions:\n            - key: topology.kubernetes.io/zone\n              operator: In\n              values: ["zone-a"]'
      },
      {
        title: 'Taints and tolerations',
        body: 'A taint repels pods from a node and a toleration lets a particular pod ignore one taint. Together they keep the dedicated nodes for the workloads that belong on them.',
        code: 'kubectl taint nodes node-1 dedicated=notes:NoSchedule\n\ntolerations:\n  - key: dedicated\n    operator: Equal\n    value: notes\n    effect: NoSchedule'
      },
      {
        title: 'Topology spread',
        body: 'Spread constraints keep replicas apart, so losing one node does not take the whole service with it. The pod anti-affinity rule is the older way of saying the same thing.',
        code: 'topologySpreadConstraints:\n  - maxSkew: 1\n    topologyKey: kubernetes.io/hostname\n    whenUnsatisfiable: DoNotSchedule\n    labelSelector:\n      matchLabels:\n        app: notes'
      }
    ],
    exam: 'Read the node a pod landed on, write a node selector and a toleration, and say what a taint does.',
    outcome: 'You can say where a workload should run and how to keep it spread across the cluster.'
  },

  'Kubernetes · kubernetes Workload Fundamentals And Lifecycle': {
    goal: 'Know the objects a workload is made of and how they come and go.',
    material: [
      {
        title: 'Pod, ReplicaSet, Deployment',
        body: 'A Deployment owns a ReplicaSet, which owns the Pods. You almost never write a ReplicaSet yourself; the Deployment is the thing you touch, and it keeps the pod count where you asked for it.',
        code: 'kubectl get deployment\nkubectl get replicaset\nkubectl get pods --show-labels\n\nkubectl scale deployment/notes --replicas=3'
      },
      {
        title: 'Jobs and CronJobs',
        body: 'A Job runs a pod until it finishes and then stops. A CronJob runs a job on a schedule. A Job that has finished stays in the history until you clean it up.',
        code: 'apiVersion: batch/v1\nkind: CronJob\nmetadata:\n  name: nightly-report\nspec:\n  schedule: "0 2 * * *"\n  jobTemplate:\n    spec:\n      template:\n        spec:\n          containers:\n            - name: report\n              image: notes:1.4.0\n              restartPolicy: OnFailure'
      },
      {
        title: 'The pod lifecycle',
        body: 'A pod moves through Pending, then Running, then Succeeded or Failed, then it is gone. The phase and the conditions tell you which part of the journey it is on, and the events explain it.',
        code: 'kubectl get pod notes -o jsonpath="{.status.phase}"\nkubectl describe pod notes\n\n# Pending  -> no node yet\n# Running  -> the containers are up\n# Succeeded-> it finished successfully\n# Failed   -> it finished with an error'
      },
      {
        title: 'Probes',
        body: 'A liveness probe asks whether the container should be restarted, a readiness probe asks whether it should receive traffic, and a startup probe gives a slow application time to come up before the liveness probe starts.',
        code: 'livenessProbe:\n  httpGet:\n    path: /health\n    port: 8080\n  initialDelaySeconds: 10\nreadinessProbe:\n  httpGet:\n    path: /ready\n    port: 8080\nstartupProbe:\n  httpGet:\n    path: /health\n    port: 8080\n  failureThreshold: 30'
      },
      {
        title: 'Rolling back',
        body: 'A bad rollout is undone with `rollout undo`, which goes back to the previous revision. The revision history keeps the last few, so you can go back further than one.',
        code: 'kubectl rollout history deployment/notes\nkubectl rollout undo deployment/notes\nkubectl rollout undo deployment/notes --to-revision=3\nkubectl rollout restart deployment/notes'
      }
    ],
    exam: 'Say what a Deployment owns, describe the pod phases and explain what each of the three probes is for.',
    outcome: 'You know the objects a workload is made of and can tell a failing pod from a failing application.'
  },

  'Kubernetes · Old Labs': {
    goal: 'The earlier orchestration exercises, kept as they were.',
    material: [
      {
        title: 'Cleaning up after yourself',
        body: 'The cluster keeps everything you create, and the earlier exercises leave pods and deployments behind. Deleting by label is the way to clear a lab without touching anything else.',
        code: 'kubectl get pods --show-labels\nkubectl delete pods -l app=notes\nkubectl delete deployment notes\nkubectl delete all -l app=notes'
      },
      {
        title: 'Running a job to completion',
        body: 'A Job is the simplest thing that runs and stops. It is worth doing once because it separates the two lifecycles — the pod that ends, and the pod that is supposed to stay.',
        code: 'kubectl create job report --image=notes:1.4.0 -- /bin/sh -c "echo done"\nkubectl get jobs\nkubectl logs job/report'
      },
      {
        title: 'Reading a namespace',
        body: 'The whole state of a namespace can be listed at once, and the output is worth knowing by heart because it is what you read when something has gone wrong.',
        code: 'kubectl get all -n practice\nkubectl describe all -n practice | head -40\nkubectl get events -n practice --sort-by=.lastTimestamp'
      },
      {
        title: 'The events at the end',
        body: 'The events are the last thing in the describe output and they are usually the answer. They say what the scheduler did, what the image puller did and what the readiness probe did, each with the time it happened.',
        code: 'Events:\n  Type     Reason     From               Message\n  ----     ------     ----               -------\n  Normal   Scheduled  default-scheduler  Successfully assigned practice/notes to node-1\n  Normal   Pulled     kubelet             Container image "notes:1.4.0" already present\n  Warning   BackOff   kubelet             Back-off restarting failed container'
      },
      {
        title: 'Getting a shell in a pod',
        body: 'A running pod can be given a shell, and that is where you look when the application log does not say enough. The container has to have a shell in it, or the command fails.',
        code: 'kubectl exec -it notes-7d9f8c-abcde -- sh\nkubectl exec -it notes-7d9f8c-abcde -- printenv | grep DB\n\n# a pod that will not start cannot be exec-ed into:\n# kubectl exec --help'
      }
    ],
    exam: 'Delete the resources an earlier exercise left behind, run a Job to completion and read the events of a namespace.',
    outcome: 'You can tidy a cluster up and read its state when something has gone wrong.'
  },

  'Orchestration': {
    goal: 'Understand what an orchestrator actually does.',
    material: [
      {
        title: 'The jobs an orchestrator does',
        body: 'An orchestrator decides where each workload runs, keeps the number of copies right, replaces the ones that fail and rolls out new versions. All of that is the same four jobs, whatever the tool is called.',
        code: 'scheduling    which machine\nself-healing   replace what died\nscaling        how many copies\nrolling update change the version'
      },
      {
        title: 'Declarative versus imperative',
        body: 'An imperative tool is told what to do. A declarative tool is told what should be true and works out the steps. The whole reason the declarative style won is that it can be repeated safely.',
        code: '# imperative: do these three things\ncreate pod\nattach volume\nstart it\n\n# declarative: this pod should exist\napiVersion: v1\nkind: Pod\nmetadata:\n  name: notes\nspec:\n  containers:\n    - name: notes\n      image: notes:1.4.0'
      },
      {
        title: 'The control loop',
        body: 'A controller watches the desired state and the actual state and keeps reconciling them. That loop is the whole idea, and every operator in an orchestrator is one of them.',
        code: 'desired state  "three pods"\nactual state   "one pod"\n\ncontroller notices, creates two, watches again'
      },
      {
        title: 'Which one to use',
        body: 'Docker Compose runs containers on one machine. Kubernetes runs them across many and heals them. A managed service runs them for you and you only manage the configuration.',
        code: 'Compose        one machine, you restart what dies\nKubernetes     many machines, it restarts what dies\nManaged (EKS)  Kubernetes, somebody else runs the machines'
      }
    ],
    exam: 'Name the four jobs an orchestrator does, say what a control loop is and how Compose differs from Kubernetes.',
    outcome: 'You know what an orchestrator is for and why the declarative style is the one that won.'
  },

  'Infrastructure as code': {
    goal: 'Write the environment down instead of clicking it into existence.',
    material: [
      {
        title: 'The idea',
        body: 'Infrastructure as code means the servers, networks and databases are described in files that live in version control. The description is then applied, so the same description gives the same environment every time.',
        code: '# before: click through a console, and nothing is recorded\n# after:\nresource "aws_instance" "notes" {\n  ami           = "ami-0c55b159cbfafe1f0"\n  instance_type = "t3.micro"\n  tags = {\n    Name = "notes"\n  }\n}'
      },
      {
        title: 'The workflow',
        body: 'Four commands do all the work. `init` downloads the provider, `plan` shows what would change, `apply` makes it so and `destroy` takes it away. You should always read the plan before you apply.',
        code: 'terraform init\nterraform plan -out=tfplan\nterraform show tfplan\nterraform apply tfplan\n\nterraform destroy'
      },
      {
        title: 'Variables and outputs',
        body: 'A variable takes an input and an output gives a value back for the next piece. The state file remembers what was created, and it is the one file that must never be committed.',
        code: 'variable "region" {\n  type    = string\n  default = "eu-west-1"\n}\n\noutput "notes_public_ip" {\n  value = aws_instance.notes.public_ip\n}\n\n# terraform.tfvars holds the values for your own environment'
      },
      {
        title: 'State and drift',
        body: 'The state file records what Terraform thinks it made. If something is changed outside Terraform, the two disagree, and that is drift. A plan will show it and an apply will put it right.',
        code: 'terraform state list\nterraform refresh\n\n# remote state, with locking so two people do not fight\ngit:  commit the code, not the state\ns3:   a remote state file with a lock'
      },
      {
        title: 'Modules',
        body: 'A module is a reusable piece of infrastructure. It takes inputs and gives outputs, and calling one is how you stop repeating the same resource block in every environment.',
        code: 'module "network" {\n  source = "./modules/network"\n  cidr   = "10.0.0.0/16"\n}\n\nmodule "database" {\n  source      = "./modules/db"\n  subnet_ids  = module.network.private_subnet_ids\n  environment = var.environment\n}'
      }
    ],
    exam: 'Write a Terraform resource, say what the four commands do and why the state file must not be committed.',
    outcome: 'You can describe an environment as code and apply it without clicking.'
  },

  'Secrets': {
    goal: 'Keep credentials out of the code and out of the images.',
    material: [
      {
        title: 'Where a secret should live',
        body: "A secret belongs in the platform that is built for it — a secret manager, a vault, or the cluster's own encrypted secrets. It does not belong in the repository, in the image, or in an environment variable that ends up in a log.",
        code: 'not in git          never\nnot in the image    never\nnot in a log line   never\nin a secret store  yes'
      },
      {
        title: 'A Kubernetes Secret',
        body: 'A Secret holds the value base64 encoded, which is encoding and not encryption. The encryption at rest has to be switched on for the cluster, and access is controlled by RBAC.',
        code: 'kubectl create secret generic db-credentials \\\n  --from-literal=username=notes \\\n  --from-literal=password="$(cat password.txt)"\n\nkubectl get secret db-credentials -o yaml'
      },
      {
        title: 'External secret managers',
        body: 'A secret manager holds the value outside the cluster and an operator syncs it in. The application then asks for the secret the way it would ask for anything else, and the value never appears in a manifest.',
        code: 'apiVersion: external-secrets.io/v1\nkind: ExternalSecret\nmetadata:\n  name: db-credentials\nspec:\n  refreshInterval: 1h\n  secretStoreRef:\n    name: vault\n    kind: ClusterSecretStore\n  target:\n    name: db-credentials\n  data:\n    - secretKey: password\n      remoteRef:\n        key: notes/db\n        property: password'
      },
      {
        title: 'Rotating them',
        body: 'A secret that never changes is a secret that will eventually leak. Rotation means issuing a new value, replacing the old one everywhere it was used, and then revoking the old one — in that order.',
        code: '1. issue the new value in the store\n2. roll the workload so it reads the new one\n3. wait for the old pods to go\n4. revoke the old value'
      }
    ],
    exam: 'Create a Kubernetes secret without putting the value in the repository, and say what base64 is and is not.',
    outcome: 'You know where a credential belongs and how to change one without leaving the old one working.'
  },

  'Automation': {
    goal: 'Make the machine do the same thing every time.',
    material: [
      {
        title: 'Configuration management',
        body: 'Ansible and Puppet and Chef all do the same thing: they describe the state a machine should be in and make it so. The difference is mostly in how the description is written and whether it is pushed or pulled.',
        code: '# Ansible: push, over ssh\nansible all -m ping\nansible-playbook site.yml\n\n# Puppet and Chef: pull, the machine asks for its own config'
      },
      {
        title: 'An Ansible playbook',
        body: 'A playbook is a list of plays, and a play maps a group of machines to a set of tasks. A task calls a module, and the modules are the ones that actually change the machine.',
        code: '- name: Install and run the notes service\n  hosts: notes\n  become: true\n  tasks:\n    - name: Install nginx\n      apt:\n        name: nginx\n        state: present\n\n    - name: Copy the config\n      copy:\n        src: notes.conf\n        dest: /etc/nginx/sites-available/notes\n      notify: Reload nginx'
      },
      {
        title: 'Idempotence',
        body: 'A good task can be run twice and the second run changes nothing. That is what makes an automated change safe to repeat, and it is why the modules are written to check the current state first.',
        code: '# idempotent: sets the state, whatever it was\n- name: Ensure the service is running\n  service:\n    name: notes\n    state: started\n    enabled: true\n\n# not idempotent: appends every time\n- name: Add a line\n  shell: echo "line" >> /etc/notes.conf'
      },
      {
        title: 'Roles and variables',
        body: 'A role is a directory of tasks, handlers, templates and defaults for one thing. The templates are the interesting part: they are the configuration files filled in with the values of the machine you are on.',
        code: 'roles/\n  notes/\n    tasks/main.yml\n    handlers/main.yml\n    templates/notes.conf.j2\n    defaults/main.yml\n\n# in the template:\nupstream notes { server {{ notes_port }}; }'
      },
      {
        title: 'Cron and systemd timers',
        body: 'A recurring job is either a line in the crontab or a systemd timer. The timer is the better of the two, because it can log, it can run a job that failed, and it does not need the machine to be up.',
        code: '# /etc/systemd/system/notes-backup.timer\n[Timer]\nOnCalendar=*-*-* 03:00:00\nPersistent=true\n\nsystemctl enable --now notes-backup.timer'
      }
    ],
    exam: 'Write an Ansible play with two tasks, say what idempotent means and why a timer is better than a cron entry.',
    outcome: 'You can describe the state of a machine and let the tool make it so, repeatedly and safely.'
  },

  'CI/CD': {
    goal: 'Get the code from a commit to a running service, the same way every time.',
    material: [
      {
        title: 'The pipeline',
        body: 'A pipeline is a chain of stages: build, test, package, deploy. Each stage takes the output of the one before it, and a failure stops the chain. The definition lives in the repository, so it is reviewed like code.',
        code: 'build  ->  test  ->  package  ->  deploy\n\n# every commit goes through the same chain',
        video: {
          url: 'https://www.youtube.com/watch?v=scEDHsr3APg',
          title: 'CI/CD explained in 100 seconds',
          author: 'Fireship',
          caption: 'What a pipeline actually runs, and what each stage is for.'
        }
      },
      {
        title: 'The stages',
        body: 'Build turns the source into an artifact. Test checks it. Package makes it into something shippable — usually an image. Deploy puts it where it runs. The artifact should be built once and promoted, not rebuilt at each stage.',
        code: 'build   compile, bundle\ntest    unit, integration, security\npackage docker build, push to the registry\ndeploy  apply to the cluster',
        chart: {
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
        }
      },
      {
        title: 'Triggers',
        body: 'A pipeline starts on an event: a push, a pull request, a tag, a schedule. Narrow triggers keep the runs down, and the pull request run is what stops a broken change from reaching the branch.',
        code: 'on:\n  push:\n    branches: [main]\n  pull_request:\n    branches: [main]'
      },
      {
        title: 'Environments and approvals',
        body: 'The environments are the stages of the deployment — staging, production. A protection rule can require an approval before the production stage, which is the human gate in an otherwise automatic chain.',
        code: 'environments:\n  production:\n    url: https://notes.example.com\n\n# with a required reviewer:\n#   deployment protection rule -> required reviewers'
      },
      {
        title: 'Rolling back a release',
        body: 'The release is not the end of the story. A deployment that turns out to be wrong has to be undone, and that has to be as quick and as boring as the deployment itself.',
        code: 'kubectl rollout undo deployment/notes\n\n# or, if the artifact itself was bad:\nkubectl set image deployment/notes notes=notes:1.3.2'
      }
    ],
    exam: 'Name the four stages of a pipeline, say what should be built once and promoted, and describe how a rollback works.',
    outcome: 'You can describe how a change reaches production and how you undo it when it goes wrong.'
  },

  'Operations': {
    goal: 'Keep a running system healthy and be ready when it is not.',
    material: [
      {
        title: 'What running well means',
        body: 'A service is healthy when it does what it should, quickly, and stays that way. The measures are the golden signals: latency, traffic, errors and saturation. Every other metric is a detail underneath one of them.',
        code: 'latency      how long a request takes\ntraffic      how much work is arriving\nerrors       how much is failing\nsaturation   how close to the limit you are',
        chart: {
          kind: 'meters',
          title: 'The targets a service is held to',
          caption: 'Availability is a budget over a month, and the latency target is the number that is not crossed.',
          data: [
            { label: 'Availability target', value: 99.9, max: 100, color: '#95ffa4' },
            { label: 'p95 latency target', value: 200, max: 1000, color: '#65b2ff' },
            { label: 'Error budget left', value: 70, max: 100, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'The runbook',
        body: 'A runbook is the document that says what to do when a thing breaks. It should name the alert, the first three checks and the safe fix, because it is written at three in the morning by someone tired.',
        code: '# Notes service is returning 5xx\n1. check the error rate:  kubectl logs deployment/notes | tail -100\n2. check the recent deploy: kubectl rollout history deployment/notes\n3. if the deploy is the cause: kubectl rollout undo deployment/notes'
      },
      {
        title: 'Health checks',
        body: 'A liveness probe asks whether to restart the container and a readiness probe asks whether to send it traffic. Getting them the wrong way round is a common way to cause an outage rather than fix one.',
        code: 'liveness:  /health   the process is alive\nreadiness: /ready    it can serve right now\n\n# if readiness fails, the pod stays up but gets no traffic'
      },
      {
        title: 'Backups and restores',
        body: 'A backup that has not been restored is a hope, not a backup. The restore has to be run on a schedule against a copy, and the time it takes has to be written down.',
        code: '# the schedule that matters\nRPO  how much data you can afford to lose\nRTO  how long you can afford to be down\n\npg_dump -Fc notes > notes.dump\npg_restore -d notes_restored notes.dump    # the real test'
      }
    ],
    exam: 'Name the four golden signals, write a runbook for one alert and say why a backup is not proven until it is restored.',
    outcome: 'You can tell whether a service is healthy and know what to do when it is not.'
  },

  'Operations · Container-snapshoot-labs': {
    goal: 'Snapshot a container that has gone wrong, before you replace it.',
    material: [
      {
        title: 'Why snapshot',
        body: 'A container that is misbehaving holds the evidence: the logs, the files it wrote, the state of the process. If you delete it and replace it, that is gone. A snapshot lets you look at the broken one later.',
        code: 'kubectl get pods\nkubectl describe pod notes-7d9f8c-abcde\nkubectl logs notes-7d9f8c-abcde --previous   # the container before the crash'
      },
      {
        title: 'Committing the state',
        body: 'A container can be committed to an image, which saves its filesystem exactly as it is. The image is then a thing you can start and poke at without disturbing the live pod.',
        code: 'docker ps -a\ndocker commit notes-container notes-debug:latest\ndocker run -it --entrypoint sh notes-debug:latest'
      },
      {
        title: 'Copying files out',
        body: 'The files a container wrote can be copied out without stopping it. That is usually enough: the log file, the configuration it generated, the dump it made on its way down.',
        code: 'kubectl cp notes-7d9f8c-abcde:/var/log/app.log ./app.log\nkubectl exec notes-7d9f8c-abcde -- ls -la /var/log'
      },
      {
        title: 'The previous container',
        body: 'A pod that restarts keeps the old container around for a while, and its log is still there. `--previous` reads the log of the container that died rather than the one that is running now, which is usually the one you want.',
        code: 'kubectl logs notes-7d9f8c-abcde --previous\nkubectl logs notes-7d9f8c-abcde --previous --tail=50\n\n# the current one is empty because the new container has not printed yet'
      },
      {
        title: 'Dumping the state of a pod',
        body: 'The cluster can write the full state of a pod to a file: the manifests, the logs and the status. It is the thing to attach to a ticket when you need somebody else to look at it.',
        code: 'kubectl debug -it notes-7d9f8c-abcde --image=busybox --target=notes\n\nkubectl get events -n practice -o wide > events.txt\nkubectl describe pod notes-7d9f8c-abcde > pod-state.txt'
      }
    ],
    exam: 'Save the state of a broken container before you replace it, and say what the previous log is for.',
    outcome: 'You can keep the evidence of a failure instead of deleting it with the pod.'
  },

  'Networking': {
    goal: 'Let the pods talk to each other, and to the outside, correctly.',
    material: [
      {
        title: 'The service types',
        body: 'A ClusterIP service is only reachable inside the cluster. A NodePort opens a port on every node. A LoadBalancer gets a real address from the cloud. An Ingress is a router in front of many services and handles the TLS.',
        code: 'ClusterIP    inside the cluster only\nNodePort     a port on every node\nLoadBalancer a real external address\nIngress      a router in front of many services',
        chart: {
          kind: 'bar',
          title: 'The Kubernetes service types',
          caption: 'ClusterIP is internal only, NodePort opens a port on every node, LoadBalancer asks the cloud for one, and ExternalName is a name and nothing else.',
          data: [
            { label: 'ClusterIP', value: 1, color: '#65b2ff' },
            { label: 'NodePort', value: 1, color: '#ffb86c' },
            { label: 'LoadBalancer', value: 1, color: '#95ffa4' },
            { label: 'ExternalName', value: 1, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'The pod network',
        body: 'Every pod gets an address on a virtual network that spans the cluster, and the pod network is usually an overlay: a tunnel over the real network. The pod can talk to any other pod directly, and to the world through the node.',
        code: 'kubectl get pods -o wide    the IP column is the pod address\nkubectl get services\nkubectl get networkpolicy'
      },
      {
        title: 'Ingress',
        body: 'An Ingress is one rule for many services, and it needs a controller behind it. The host in the rule decides where the traffic goes, and the path decides which service.',
        code: 'apiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata:\n  name: notes\n  annotations:\n    nginx.ingress.kubernetes.io/rewrite-target: /\nspec:\n  rules:\n    - host: notes.example.com\n      http:\n        paths:\n          - path: /\n            pathType: Prefix\n            backend:\n              service:\n                name: notes\n                port:\n                  number: 80'
      },
      {
        title: 'Network policies',
        body: 'By default every pod can talk to every other pod. A network policy says which connections are allowed, and once one exists for a pod, everything not allowed is denied.',
        code: 'apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: notes-only-from-gateway\nspec:\n  podSelector:\n    matchLabels:\n      app: notes\n  policyTypes: ["Ingress"]\n  ingress:\n    - from:\n        - podSelector:\n            matchLabels:\n              app: gateway\n      ports:\n        - port: 8080'
      },
      {
        title: 'DNS inside the cluster',
        body: 'Every service gets a name in the cluster DNS, and that name is how one service finds another. The name is the service name and the namespace, and it is resolved by CoreDNS.',
        code: 'http://notes.practice.svc.cluster.local:8080\n\n# short form, inside the same namespace:\nhttp://notes:8080'
      }
    ],
    exam: 'Name the four service types, write an ingress rule and write a network policy that only lets one pod talk to another.',
    outcome: 'You can wire the services in a cluster together and keep the traffic that should not be there out.'
  },

  'Observability': {
    goal: 'See what the running system is doing, from outside it.',
    material: [
      {
        title: 'The three signals',
        body: 'Metrics are numbers over time, logs are events with detail, and traces are the journey of one request through the services. You need all three: a metric says something is wrong, a log says why, and a trace says where.',
        code: 'metrics   what is the rate, the error rate, the latency\nlogs      what happened, in detail\ntraces    one request, hop by hop',
        chart: {
          kind: 'pie',
          title: 'The three signals of observability',
          caption: 'Metrics say what is happening now, logs say what happened, and traces say how one request travelled through the system.',
          data: [
            { label: 'Metrics', value: 1, color: '#65b2ff' },
            { label: 'Logs', value: 1, color: '#95ffa4' },
            { label: 'Traces', value: 1, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'Metrics',
        body: 'A metric is a number with labels on it. The four to start with are the request rate, the error rate and the latency distribution, plus whatever resource is closest to its limit.',
        code: 'rate   http_requests_total{job="notes"}[5m]\nerrors rate(http_requests_total{status=~"5.."}[5m])\nlatency histogram_quantile(0.95, rate(http_request_duration_seconds_bucket[5m]))'
      },
      {
        title: 'Logs',
        body: 'A log line should carry the things you will want to search on: a timestamp, a level, a service name and a request identifier. Structured logs, in JSON, are searchable in a way free text is not.',
        code: '{\n  "timestamp": "2026-11-28T09:14:22Z",\n  "level": "error",\n  "service": "notes",\n  "request_id": "r-8f21",\n  "message": "database connection refused"\n}'
      },
      {
        title: 'Traces',
        body: 'A trace is one request followed through every service it touches. The spans nest, and the slowest span is usually the one worth looking at. The identifier travels with the request, which is what joins the three signals together.',
        code: 'trace_id  r-8f21\n  span gateway     4ms\n  span notes-api  182ms\n    span db-query 176ms\n\n# the trace id is also written into every log line'
      }
    ],
    exam: 'Name the three signals, write a query for the error rate and say what joins a log line to a trace.',
    outcome: 'You can tell that something is wrong, find out why and follow the request that caused it.'
  },

  'Observability · Prometheus Labs': {
    goal: 'Collect metrics and query them with PromQL.',
    material: [
      {
        title: 'The three kinds of metric',
        body: 'A counter only goes up and counts things: requests, errors, bytes. A gauge goes up and down and shows a level: memory used, queue depth. A histogram buckets the observations so you can ask for a percentile.',
        code: 'counter   http_requests_total\n          gauge     process_resident_memory_bytes\n          histogram http_request_duration_seconds_bucket',
        chart: {
          kind: 'bar',
          title: 'The three kinds of metric',
          caption: 'A counter only goes up, a gauge goes up and down, and a histogram counts events into buckets of time.',
          data: [
            { label: 'Counter', value: 1, color: '#65b2ff' },
            { label: 'Gauge', value: 1, color: '#95ffa4' },
            { label: 'Histogram', value: 1, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'The scrape model',
        body: 'Prometheus pulls the metrics from each target on a schedule, and every metric is stored as a time series with labels. The target must expose a `/metrics` endpoint in the text format.',
        code: 'scrape_configs:\n  - job_name: notes\n    static_configs:\n      - targets: ["notes:8080"]\n    scrape_interval: 15s'
      },
      {
        title: 'PromQL',
        body: 'PromQL is the query language. The selectors pick the series, the functions transform them, and the operators join two series together. Instant and range vectors are the two kinds of result.',
        code: 'up{job="notes"}                       the instant value\n\nrate(http_requests_total[5m])           per second\n\nsum(rate(http_requests_total[5m])) by (status)\n\nhistogram_quantile(0.95,\n  sum(rate(http_request_duration_seconds_bucket[5m])) by (le))'
      },
      {
        title: 'Recording and alerting rules',
        body: 'A rule is a query that is evaluated on a schedule and stored under a new name. A recording rule makes a heavy query cheap, and an alerting rule fires when the result crosses a threshold.',
        code: 'groups:\n  - name: notes\n    rules:\n      - record: job:notes:requests:rate5m\n        expr: sum(rate(http_requests_total{job="notes"}[5m]))\n\n      - alert: NotesErrorRateHigh\n        expr: job:notes:errors:rate5m > 1\n        for: 5m\n        labels:\n          severity: page'
      }
    ],
    exam: 'Name the three metric types, write a PromQL query for the request rate and write an alerting rule.',
    outcome: 'You can collect metrics from a service and ask it questions with PromQL.'
  },

  'Observability · Loki Labs': {
    goal: 'Collect and search logs without indexing every line.',
    material: [
      {
        title: 'What Loki is',
        body: 'Loki stores logs and indexes the labels, not the text of the line. That makes it far cheaper than a traditional log store, and it means the labels are the important part of the design.',
        code: 'labels  the index: app, namespace, container\ncontent the log line, stored and compressed\n\nindex the labels, not the text'
      },
      {
        title: 'Labels are the schema',
        body: 'A label with a unique value for every line is the classic mistake, because it puts an entry in the index for every line you have. Labels should be a small fixed set.',
        code: '# good: a small fixed set\n{app="notes", namespace="practice", container="notes"}\n\n# bad: one index entry per line\n{app="notes", request_id="r-8f21"}'
      },
      {
        title: 'LogQL',
        body: 'LogQL queries logs. A stream selector picks the lines by label, the line filter does a plain text match, and the same functions as PromQL work on the count of lines.',
        code: '{app="notes"} |= "error" != "timeout"\n\n{app="notes"} | json | line_format "{{.request_id}} {{.message}}"\n\ncount_over_time({app="notes"}[5m])'
      },
      {
        title: 'Promtail and the agent',
        body: 'Promtail reads the files on a node and ships the lines to Loki. The agent mode is the newer way to do the same thing, and it is the one to reach for now.',
        code: 'scrape_configs:\n  - job_name: notes\n    static_configs:\n      - targets: [localhost]\n        labels:\n          job: notes\n          app: notes\n          namespace: practice'
      }
    ],
    exam: 'Explain why Loki indexes the labels and not the text, and write a LogQL query that finds the error lines.',
    outcome: 'You can collect logs from a cluster and search them without paying to index every line.'
  },

  'Observability · Distributed Log collecting': {
    goal: 'Get the logs of every service in one place.',
    material: [
      {
        title: 'The problem of scattered logs',
        body: 'A request touches a dozen services, and when it fails you have to read a dozen log files. Collecting them centrally is what turns that into one search across everything.',
        code: 'app-a  -> log file\napp-b  -> log file\napp-c  -> log file\n     (one search across all of them)'
      },
      {
        title: 'The collector',
        body: 'An agent runs on every node, reads the container log files and ships the lines to the central store. The agent adds the labels that say where the line came from, and those labels are what make the search useful.',
        code: 'api -> /var/log/pods/*/notes/*.log\nweb -> /var/log/pods/*/gateway/*.log\n\nlabels: namespace, pod, container, app'
      },
      {
        title: 'The trace identifier',
        body: 'The single most useful thing in a log line is the identifier of the request it belongs to. Write it into every line and one search finds the whole story of one request.',
        code: 'app-a  ... request_id=r-8f21 ...\napp-b  ... request_id=r-8f21 ...\napp-c  ... request_id=r-8f21 ...\n\n{app=~"app-a|app-b|app-c"} |="r-8f21"'
      },
      {
        title: 'What to collect',
        body: 'Not every line should be shipped. Debug lines are noise in production, and a line with a value in it that should not be there is a leak. A level filter at the collector is the cheapest place to fix both.',
        code: 'levels:  error, warn, info        shipped\n         debug                   dropped\n\n# and a check for anything that looks like a credential'
      }
    ],
    exam: 'Say how the logs get from a container to the central store, and explain why the request identifier is the most valuable field.',
    outcome: 'You can collect the logs of a whole system and follow one request across it.'
  },

  'Observability · Grafana Git Sync': {
    goal: 'Keep the dashboards in version control with the code.',
    material: [
      {
        title: 'Why the dashboards belong in git',
        body: 'A dashboard saved only in the Grafana server is lost when the server is replaced and invisible to anybody who reviews the code. Keeping the JSON in the repository means the dashboard is reviewed, versioned and restored.',
        code: 'dashboards/\n  notes-overview.json\n  notes-latency.json\n\n# and the provisioning that applies them'
      },
      {
        title: 'The provisioning file',
        body: 'Provisioning tells Grafana where the dashboards are and where the data comes from. It is applied on start, so a fresh Grafana comes up with the same dashboards as the old one.',
        code: 'apiVersion: 1\nproviders:\n  - name: notes\n    folder: Notes\n    type: file\n    disableDeletion: false\n    updateIntervalSeconds: 30\n    options:\n      path: /var/lib/grafana/dashboards'
      },
      {
        title: 'The datasource',
        body: 'The datasource is the connection to the place the data lives, and it is provisioned the same way. The uid is what the dashboard refers to, and it should be fixed rather than generated.',
        code: 'apiVersion: 1\ndatasources:\n  - name: Prometheus\n    type: prometheus\n    uid: notes-prom\n    access: proxy\n    url: http://prometheus:9090\n    isDefault: true'
      },
      {
        title: 'Applying it',
        body: 'The usual flow is to export the dashboard from the running Grafana, commit the JSON, and let the provisioning apply it on the next start. The uid has to stay the same or every panel breaks.',
        code: 'curl -H "Authorization: Bearer $TOKEN" \\\n  http://grafana:3000/api/dashboards/uid/notes-overview > notes-overview.json\n\n# then commit it and let the next start apply it'
      }
    ],
    exam: 'Say why a dashboard belongs in version control, write a provisioning file and say what the uid is for.',
    outcome: 'You can keep the dashboards with the code and restore them when Grafana is rebuilt.'
  },

  'Observability · K8s-monitoring-grafana': {
    goal: 'See what the cluster and the workloads in it are doing.',
    material: [
      {
        title: 'What to watch',
        body: 'The cluster answers four questions: is everything scheduled, is anything failing, what are the error rates and how close is anything to its limit. The node and container metrics answer them.',
        code: 'kube_node_status_condition\nkube_pod_status_phase\nkube_deployment_status_replicas_available\ncontainer_cpu_usage_seconds_total\ncontainer_memory_working_set_bytes'
      },
      {
        title: 'The scraping pattern',
        body: 'The metrics are gathered from the cluster itself and from the pods, and the annotations tell Prometheus where to find them. A pod annotation is added to a service manifest to make it scrape itself.',
        code: 'metadata:\n  annotations:\n    prometheus.io/scrape: "true"\n    prometheus.io/port: "8080"\n    prometheus.io/path: "/metrics"'
      },
      {
        title: 'The dashboard',
        body: 'The dashboard is a row of panels: the cluster state at the top, then the workloads, then the resources. The percentages are computed in the query, so the panel shows the number that matters rather than the raw one.',
        code: 'sum(rate(container_cpu_usage_seconds_total{namespace="practice"}[5m]))\n  / sum(kube_pod_container_resource_requests{namespace="practice"})\n\n# the same idea for memory'
      },
      {
        title: 'The recording rules',
        body: 'The queries behind the panels are recorded as rules so the dashboard reads a pre-computed series instead of running the heavy query every time it refreshes.',
        code: 'groups:\n  - name: kubernetes\n    rules:\n      - record: cluster:cpu_usage:rate5m\n        expr: sum(rate(container_cpu_usage_seconds_total[5m]))\n      - record: cluster:memory_usage:ratio\n        expr: sum(container_memory_working_set_bytes) / sum(kube_node_status_allocatable{resource="memory"})'
      }
    ],
    exam: 'Name four Kubernetes metrics worth watching, show how a pod is annotated for scraping and say what a recording rule is for.',
    outcome: 'You can put a cluster dashboard together and read the state of the cluster from it.'
  },

  'Observability · Tempo for K8s': {
    goal: 'Follow one request through every service it touches.',
    material: [
      {
        title: 'What a trace is',
        body: 'A trace is one request, broken into spans. Each span is a step — the gateway, the API, the database query — with a start time, a duration and a parent. The spans nest, so the trace is a tree of time.',
        code: 'trace r-8f21\n  gateway      4ms\n    notes-api   182ms\n      db-query   176ms\n\nthe slow span is the one to look at'
      },
      {
        title: 'OpenTelemetry',
        body: 'The instrumentation is OpenTelemetry, and it produces spans that are sent to a collector. The collector decides where they go — Tempo, in this case — and the application does not know or care.',
        code: 'tracer = otel.Tracer("notes")\n\nwith tracer.start_as_current_span("db-query") as span:\n    span.set_attribute("db.system", "postgresql")\n    span.set_attribute("db.statement", "SELECT * FROM topics")'
      },
      {
        title: 'The Tempo pipeline',
        body: 'The collector receives the spans and forwards them to Tempo, which stores them. Tempo needs object storage for the blocks and a search index, and that is where the cost goes.',
        code: 'receivers:\n  otlp:\n    protocols:\n      grpc: {}\n      http: {}\n\nprocessors:\n  batch: {}\n\nexporters:\n  otlp/tempo:\n    endpoint: tempo:4317'
      },
      {
        title: 'Finding a trace',
        body: 'Tempo is searched by the tags on the spans, and the result is the list of traces that match. The trace identifier is written into the logs, so a log search finds the trace and a trace search finds the logs.',
        code: '{service.name="notes-api"} | duration > 1s\n\n# and in the logs:\n{app="notes"} |="r-8f21"'
      }
    ],
    exam: 'Say what a span is, write the OpenTelemetry code that creates one and describe how a trace is found from a log line.',
    outcome: 'You can instrument a service and follow one request through the whole system.'
  },

  'Cloud': {
    goal: 'Use a cloud without being surprised by the bill or locked in.',
    material: [
      {
        title: 'The three names',
        body: 'Every cloud offers the same ideas under different names: compute, storage and a database. AWS calls them EC2, S3 and RDS. Azure calls them Virtual Machines, Blob Storage and Azure SQL. Google calls them Compute Engine, Cloud Storage and Cloud SQL.',
        code: 'AWS    EC2 | S3 | RDS\nAzure  Virtual Machines | Blob Storage | Azure SQL\nGCP    Compute Engine | Cloud Storage | Cloud SQL'
      },
      {
        title: 'The shared responsibility model',
        body: 'The cloud looks after the hardware, the network and the host operating system. You are responsible for the operating system patches, the application, the data and the accounts. The line is the same in every cloud.',
        code: 'the cloud:  hardware, network, storage, virtualisation\nyou:         the guest OS, the runtime, the app, the data, the access',
        chart: {
          kind: 'meters',
          title: 'Who is responsible for what',
          caption: 'The provider keeps the hardware and the platform running. You keep the data, the configuration and the access.',
          data: [
            { label: 'Provider: hardware', value: 100, max: 100, color: '#65b2ff' },
            { label: 'Provider: patching the platform', value: 100, max: 100, color: '#95ffa4' },
            { label: 'You: the data', value: 100, max: 100, color: '#ffb86c' },
            { label: 'You: the configuration', value: 100, max: 100, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'Storage tiers',
        body: 'Object storage has three tiers. Standard is cheap and immediately available, Infrequent Access is cheaper and takes a moment to fetch, and Archive is cheapest and takes hours. The tier is a promise about latency and it should be in the design.',
        code: 'standard   available immediately\n infrequent access   minutes\narchive   hours\n\n# a lifecycle rule moves objects between tiers'
      },
      {
        title: 'Cost',
        body: 'The three things that surprise people are the data transfer, the idle resources and the storage that is never deleted. A budget alarm is the cheapest control there is, and it should be the first thing you set up.',
        code: 'the bill is:\n  compute      hours x size\n  storage      GB-months x tier\n  requests     per million\n  transfer     GB out of the region\n\n+ a budget alarm on every account'
      },
      {
        title: 'Not getting stuck',
        body: 'A cloud provider is written to make leaving awkward. The things that keep a project portable are the code, the containers and the data, and they should all be in a place you control.',
        code: 'portable:  source in git, images in your own registry, data exported\nsticky:    a managed service with no export, a proprietary API'
      }
    ],
    exam: 'Name the three services in each of the three clouds, say where the line between the cloud and you falls and name the three things that make up a bill.',
    outcome: 'You can use a cloud and know what you are being charged for and what would cost you to leave.'
  },

  'AWS and the VPC simulator': {
    goal: 'Build an AWS network, watch what the gates do to your traffic, and write the commands that would make it real.',
    material: [
      {
        title: 'What the simulator is, and what it is not',
        body: 'The simulator is a browser-only model of an AWS network. You draw a VPC, add subnets, gateways and security groups, and then send packets through the result to see which part of it lets the traffic through. Nothing is deployed. There is no AWS account, no credentials, no API key and nothing to be billed. It is a way to see the shape of a network before you pay for one, and it is the same shape the exam asks you to reason about.',
        code: 'in the simulator:  a model of an AWS network\nnot in the simulator:  a real AWS account\nnot needed:           credentials, an API key, a credit card\nnever charged:        anything, because nothing exists'
      },
      {
        title: 'The pieces and what each one does',
        body: 'A VPC is the private network. A subnet is a slice of it, and each subnet lives in one availability zone, which is why you draw more than one. An internet gateway is the door to the public internet. A NAT gateway lets instances in a private subnet reach out to the internet without letting anything in. Route tables decide where traffic goes next. Security groups filter traffic at each instance. Every one of them is on the simulator canvas.',
        code: 'vpc             the private network itself\nsubnet          a slice of it, in one availability zone\ninternet gateway  the door out to the internet\nnat gateway      one way out, for private instances\nroute table      where traffic goes next\nsecurity group   what is allowed at the instance'
      },
      {
        title: 'The three gates',
        body: 'Outbound traffic has to pass three checks, in order. The outbound security group has to allow the port. The route table has to have a route that matches. The destination has to accept it. A packet that fails any one of the three is dropped, and the simulator marks which one it was. That single fact explains most of the "my instance has no internet" problems people hit in real AWS.',
        code: '1. outbound security group   does it allow the port?\n2. route table                is there a matching route?\n3. inbound security group    does the far side accept it?\n\nfail any one and the packet is dropped'
      },
      {
        title: 'Public and private subnets',
        body: 'A public subnet has a route to the internet gateway, so its instances have a public address and can be reached from outside. A private subnet has a route to the NAT gateway instead, so its instances can reach out but cannot be reached. Databases and internal services belong in the private subnet. Putting them in the public one is the most common and most expensive mistake in a first AWS setup, because it opens them to the internet and leaves them running all month.',
        code: 'public subnet   route -> internet gateway\n                 instance has a public address\n\nprivate subnet  route -> nat gateway\n                 instance has no public address\n                 can reach out, cannot be reached'
      },
      {
        title: 'Reading the CLI script',
        body: 'Whatever you build, the simulator writes the AWS CLI commands that would create it in a real account. Read them as the order of operations: make the VPC, make the subnets, make the gateway, attach it, then make the route table and put the route in it. The order matters, because each step needs the id the step before produced.',
        code: 'aws ec2 create-vpc --cidr-block 10.0.0.0/16\naws ec2 create-subnet --vpc-id vpc-... --cidr-block 10.0.1.0/24\naws ec2 create-internet-gateway\naws ec2 attach-internet-gateway --vpc-id vpc-... --internet-gateway-id igw-...\naws ec2 create-route-table --vpc-id vpc-...\naws ec2 create-route --route-table-id rtb-... \\\n  --destination-cidr-block 0.0.0.0/0 --gateway-id igw-...'
      },
      {
        title: 'Running the real thing locally',
        body: 'When you want to run code that talks to the real AWS APIs without an account, two free local emulators do it. LocalStack covers the services applications actually call, such as S3, Lambda, DynamoDB and SQS. localemu is smaller and starts faster, which makes it a good second tool for learning one service properly. Both need Docker, and both are pointed at the same way: the AWS CLI with an endpoint URL.',
        code: '# localstack\nbrew install localstack/tap/localstack-cli\nlocalstack start -d\n\n# localemu\nlocalemu up\n\n# both are reached the same way\naws --endpoint-url=http://localhost:4566 s3 mb s3://demo-bucket\naws --endpoint-url=http://localhost:4566 sqs list-queues'
      }
    ],
    exam: 'Name the three gates outbound traffic passes through, say which one a public subnet routes to and which one a private subnet routes to, and explain what the NAT gateway is for.',
    outcome: 'You can design an AWS network on paper, predict where a packet is dropped, and write the commands that would build it.'
  },

  'Cloud · XGBoost': {
    goal: 'Train a gradient boosted model and serve it.',
    material: [
      {
        title: 'What boosting does',
        body: 'A boosted model is a sequence of shallow trees, each one fitted to the mistakes of the ones before it. The predictions are added up, and every tree is a correction to the running total.',
        code: 'prediction = tree1 + tree2 + tree3 + ...\n\neach tree is fitted to the residual of the sum so far'
      },
      {
        title: 'Training a model',
        body: 'XGBoost takes a matrix of features and a vector of labels. The objective is what is being optimised, the number of trees is how many corrections are made, and the learning rate is how big each correction is allowed to be.',
        code: 'import xgboost as xgb\nimport numpy as np\n\nfeatures = np.random.rand(1000, 10)\nlabels = (features[:, 0] > 0.5).astype(int)\n\nmodel = xgb.XGBClassifier(\n    n_estimators=200,\n    learning_rate=0.1,\n    max_depth=6,\n    eval_metric="logloss",\n)\nmodel.fit(features, labels, eval_set=[(features, labels)], verbose=False)'
      },
      {
        title: 'Tuning and overfitting',
        body: 'More trees is not always better: past a point the model is fitting the noise. The learning rate and the number of trees trade off against each other, and the depth of each tree decides how fine the divisions can get.',
        code: 'learning_rate 0.1 and 1000 trees  ~  0.03 and 300 trees\nmax_depth      deeper fits more, and overfits sooner\nsubsample     each tree sees a fraction of the rows\ncolsample     each tree sees a fraction of the columns'
      },
      {
        title: 'Serving it',
        body: 'The trained model is saved and loaded by the service. The feature order has to be the same at training and serving time, which is the mistake that quietly ruins a model in production.',
        code: 'model.save_model("model.json")\n\nimport xgboost as xgb\n\nmodel = xgb.XGBClassifier()\nmodel.load_model("model.json")\nmodel.predict_proba(features[:1])\n\n# the same feature order, in the same order, always'
      }
    ],
    exam: 'Say what boosting does, train an XGBoost model with two named parameters and explain why the feature order matters when serving.',
    outcome: 'You can train a gradient boosted model and serve it without the training and serving paths disagreeing.'
  },
  'Cloud · A VPC from scratch': {
    goal: 'Build a VPC with a public subnet, an internet gateway and a route table, then launch an instance you can reach.',
    material: [
      {
        title: 'The pieces, in the order you build them',
        body: 'A VPC is the private network. A subnet is a slice of it. An internet gateway is the door to the public internet, and a route table is what tells traffic where to go next. A security group says what is allowed. The order matters: the gateway cannot attach to a subnet before the VPC exists, and the instance cannot have an address before the subnet has a route to the gateway.',
        code: 'vpc               the private network\nsubnet            a slice, in one availability zone\ninternet gateway  the door out to the internet\nroute table       where traffic goes next\nsecurity group    what is allowed at the instance'
      },
      {
        title: 'The CIDR and the subnets',
        body: 'A VPC is given a range of addresses, written as a CIDR block. Subnets divide that range. The convention that makes the design readable: carve the range into /24 subnets, and reserve the first few addresses of each for the network itself, the router and the DNS resolver. Those reservations are why a subnet of 10.0.1.0/24 has usable addresses from 10.0.1.10 onwards.',
        code: 'vpc   10.0.0.0/16\nsubnet-a  10.0.1.0/24   public\nsubnet-b  10.0.2.0/24   private\n\nreserved in every subnet:\n  .0        the network\n  .1        the router\n  .2        the DNS resolver\n  .255      the broadcast address'
      },
      {
        title: 'The route table is the part that is actually the design',
        body: 'A route table is a list of destinations and where to send them. The route that makes a subnet public is the default route to the internet gateway. Without it, the instances in the subnet have no way out, however the gateway is configured. A subnet is public or private because of its route table, not because of any setting named "public".',
        code: '0.0.0.0/0        -> igw-xxxx     the default route\n\n// this makes the subnet public\n// remove it and the subnet is private, whatever else is true'
      },
      {
        title: 'Launching the instance',
        body: 'The instance needs an AMI, an instance type, a key pair and a security group. The key pair is what lets you in: it holds the private key, and the public key goes on the instance. The security group is the list of what may reach it, and until it allows port 22 nothing can connect at all — not even with the right key.',
        code: 'aws ec2 run-instances \\\n  --image-id ami-xxxx \\\n  --instance-type t3.micro \\\n  --subnet-id subnet-a \\\n  --key-name my-key \\\n  --security-group-ids sg-xxxx'
      },
      {
        title: 'Reaching it',
        body: 'Three things have to be true at once: the instance has a public address, the security group allows SSH from your address, and the route table sends the reply back out. When a connection hangs rather than being refused, the usual cause is a security group that allows the port from nowhere, because a dropped packet and a closed port look the same from the outside.',
        code: 'ssh -i my-key.pem ec2-user@54.32.1.10\n\n# check all three:\naws ec2 describe-instances --instance-ids i-xxxx \\\n  --query "Reservations[].Instances[].PublicIpAddress"\n\naws ec2 describe-security-groups --group-ids sg-xxxx \\\n  --query "SecurityGroups[].IpPermissions"'
      }
    ],
    exam: 'Build a VPC with a public subnet and an internet gateway, launch an instance into it, and say which three things must be true for SSH to work.',
    outcome: 'You can build a VPC from scratch and reach an instance you launched inside it.'
  },
  'Cloud · Public and private subnets': {
    goal: 'Split a VPC into a subnet the internet can reach and one it cannot, and put the right things in each.',
    material: [
      {
        title: 'Two subnets, two route tables',
        body: 'The public subnet has a route to the internet gateway. The private subnet has a route to a NAT gateway instead, so its instances can reach out to the internet but nothing can reach in. The instances in the private subnet have no public address at all. That one difference is the whole of the design: the direction of the route decides who can start a conversation.',
        code: 'public subnet   -> internet gateway   (in and out)\nprivate subnet  -> nat gateway        (out only)'
      },
      {
        title: 'The NAT gateway is the one-way door',
        body: 'A NAT gateway lives in a public subnet, because it needs to reach the internet, and it is used by the instances in the private subnet. It translates the private address to the public one and keeps a map, so the reply comes back to the right instance. Traffic that arrives at the NAT gateway from the internet is not forwarded anywhere, so the private instances are unreachable. There is a cost per hour and per gigabyte, and it is the price of the arrangement.',
        code: 'private instance  -> nat gateway  -> internet\ninternet          -> nat gateway  -> nothing'
      },
      {
        title: 'What goes where',
        body: 'The public subnet holds the things that must be reached from outside: a bastion host, a load balancer, a public website. The private subnet holds the things that must not: a database, an internal API, the application\'s workers. The rule of thumb is that anything with a secret in it belongs in the private subnet, and a database in a public subnet is the mistake that shows up in the bill and in the incident report.',
        code: 'public:   bastion, load balancer, the public web server\nprivate:  the database, the internal API, background workers\n\nnever:    a database with a public address'
      },
      {
        title: 'Availability zones',
        body: 'A subnet lives in exactly one availability zone, so a VPC that spans two zones has at least two subnets of each kind. The point of the second zone is that a failure in one zone does not take the service down, which only works if the instances are spread across the zones and the load balancer can send to both. Two public subnets and two private subnets is the usual starting shape.',
        code: 'vpc 10.0.0.0/16\n  public-a   10.0.1.0/24   us-east-1a\n  private-a  10.0.2.0/24   us-east-1a\n  public-b   10.0.3.0/24   us-east-1b\n  private-b  10.0.4.0/24   us-east-1b'
      }
    ],
    exam: 'Build a VPC with a public and a private subnet, say what makes one public and the other private, and name what belongs in each.',
    outcome: 'You can split a VPC into a public and a private subnet and put the right things in each.'
  },
  'Cloud · A bastion server': {
    goal: 'Put a single controlled entry point in the public subnet and reach the private instances through it.',
    material: [
      {
        title: 'Why one machine is enough',
        body: 'If every private instance had a public address, the whole private subnet would be unnecessary. The bastion inverts that: it is the only machine with a public address, it is the only thing reachable from the internet, and it is the way in to everything else. The private instances need no public address and no port open to the world, which is the whole point.',
        code: 'internet  ->  bastion (public)  ->  private instance\n\nthe bastion is the only machine the internet can see'
      },
      {
        title: 'The bastion has to be small and boring',
        body: 'A bastion is not a server, it is a door. It needs no data disk, no application and nothing worth stealing. A small instance type with a hardened configuration is right: no package manager left running, no unnecessary daemons, and only the one key pair allowed in. Everything else about it should be as small as possible.',
        code: 't3.micro  is plenty\nno application, no data, no secrets\nonly the SSH key that you control'
      },
      {
        title: 'The security group that permits it',
        body: 'The bastion\'s security group allows SSH from your address and nothing else. The private instances\' security groups allow SSH from the bastion\'s security group and not from the world. The rule is directional and it is the reason the private instances are safe: their inbound rule names the bastion, and only the bastion is in that rule.',
        code: 'bastion sg:    22 from 203.0.113.0/24      (you)\nprivate sg:    22 from sg-bastion           (the bastion)'
      },
      {
        title: 'Audit it',
        body: 'A bastion that is never used is a hole with no reason to exist. CloudTrail records every session, so the log of who logged in when is a real answer to a real question. The other half is keeping the key: with a bastion in place, the private instances need no key of their own, and the bastion key should be the only one in circulation.',
        code: '# the sessions are recorded\naws cloudtrail lookup-events \\\n  --lookup-attributes AttributeKey=EventName,AttributeValue=RunInstances\n\n# the private instances do not need a key pair at all'
      }
    ],
    exam: 'Deploy a bastion into the public subnet, write the two security group rules that make it the only way in, and say how the sessions are audited.',
    outcome: 'You can put a single controlled entry point in the public subnet and reach the private instances through it.'
  },
  'Cloud · Reaching a private instance': {
    goal: 'Get from your machine to an instance that has no public address, without opening the private subnet to the internet.',
    material: [
      {
        title: 'The key has to travel',
        body: 'The private instance holds no key of its own. The key is copied onto the bastion, and the connection is made from the bastion to the private address. The copy is the weak point: the private key now exists in two places, so the bastion\'s own security — its patches, its logs, who may log into it — is what keeps the private instance safe.',
        code: 'scp -i my-key.pem my-key.pem ec2-user@54.32.1.10:~\n\nssh -i my-key.pem ec2-user@54.32.1.10\nssh -i my-key.pem ec2-user@10.0.2.15      # from the bastion'
      },
      {
        title: 'The agent is easier than the copy',
        body: 'An SSH agent forwards the key without the key file ever being written to the bastion. The agent runs on your machine, holds the key, and the bastion asks it to sign each authentication. Nothing is copied, so there is no second copy to protect. It costs one line of configuration and it is the better default.',
        code: '# on your machine\nssh-add my-key.pem\n\n# in ~/.ssh/config on the bastion\nHost private-*\n  ProxyJump bastion-user@54.32.1.10\n  IdentityFile ~/.ssh/id_ed25519'
      },
      {
        title: 'ProxyJump does it in one command',
        body: 'ProxyJump tells SSH to connect to the bastion first and then run the second connection through it. From your machine it looks like a single SSH command, and the private instance never needs a public address. The alternative is the same thing by hand: log into the bastion, then run the second SSH from there.',
        code: 'ssh -J bastion-user@54.32.1.10 ec2-user@10.0.2.15\n\n# which is the same as\nssh ec2-user@54.32.1.10\nssh ec2-user@10.0.2.15'
      },
      {
        title: 'When it does not work',
        body: 'Three checks, in order. Does the private instance have an address in the private subnet, and is it running? Does the bastion\'s security group allow SSH from your address? Does the private instance\'s security group allow SSH from the bastion? A wrong address and a closed port look the same from outside, so check the security groups before you go looking at the network.',
        code: '# is it running and does it have an address\naws ec2 describe-instances --filters "Name=private-id" \\\n  --query "Reservations[].Instances[].{State:State.Name,IP:PrivateIpAddress}"\n\n# does the bastion allow you in\naws ec2 describe-security-groups --group-ids sg-bastion \\\n  --query "SecurityGroups[].IpPermissions"'
      }
    ],
    exam: 'Reach a private instance from your machine through the bastion, say why the agent is better than copying the key, and list the three checks when the connection fails.',
    outcome: 'You can reach a private instance through the bastion without giving the private subnet a route to the internet.'
  },
  'Cloud · A database in a private subnet': {
    goal: 'Run a database where nothing outside the private subnet can reach it, and keep it running.',
    material: [
      {
        title: 'Where it goes and who may talk to it',
        body: 'The database runs in the private subnet. Its security group allows the database port only from the security group of the application that uses it, and nothing from the internet. That single rule is the difference between a database and a database that is on the internet, and it is the rule that is missing when a database gets compromised.',
        code: 'db sg:  3306 from sg-app    (the application)\n      3306 from 0.0.0.0/0  never\n\nthe database has no public address either'
      },
      {
        title: 'The compose file describes the database',
        body: 'A compose file is a description of a service: which image, which port, which volume, which environment. It is not a process manager and it does not survive a reboot on its own — but it describes the database well enough that the same description can be handed to systemd.',
        code: 'services:\n  db:\n    image: mysql:8.4\n    ports:\n      - "3306:3306"\n    volumes:\n      - dbdata:/var/lib/mysql\n    environment:\n      MYSQL_ROOT_PASSWORD: ${DB_PASSWORD}\n      MYSQL_DATABASE: app\nvolumes:\n  dbdata:'
      },
      {
        title: 'The environment is not the place for a secret',
        body: 'The compose file reads the password from the environment, so the password is not written into the file. In production that environment comes from a secret store, and the file on disk holds a reference rather than the value. A password that sits in a compose file on disk is a password that ends up in a git history.',
        code: 'DB_PASSWORD=$(cat /etc/imon/db.env)\nexport DB_PASSWORD\n\ndocker compose up -d\n\n# the file holds a reference, not the value'
      },
      {
        title: 'The check that proves it worked',
        body: 'The test is not "did the container start" but "can anything from outside reach it". Connecting from the bastion should fail, and connecting from the application should succeed. If the port is reachable from the internet, the security group is wrong, and no amount of container configuration will fix it.',
        code: '# from the bastion: should fail\nnc -zv 10.0.2.50 3306\n\n# from the application host: should succeed\nmysql -h 10.0.2.50 -u app -p'
      }
    ],
    exam: 'Run a database in the private subnet with Docker Compose, write the security group rule that protects it, and say how you prove it is not reachable from the internet.',
    outcome: 'You can run a database in a private subnet where only the application can reach it.'
  },
  'Cloud · Running a service under systemd': {
    goal: 'Hand a long-running program to systemd, so it starts at boot, restarts when it fails and stops cleanly.',
    material: [
      {
        title: 'What a unit file is',
        body: 'A unit file is a description of a service: what to run, as whom, from where, and what has to happen before and after it. systemd reads it, starts the program, watches it and restarts it if it dies. The description is separate from the program, which is why the same MySQL install can be run by systemd, by Docker, or by hand in a terminal and still be the same database.',
        code: '[Unit]\nDescription=MySQL database server\nAfter=network-online.target\nWants=network-online.target\n\n[Service]\nType=notify\nExecStart=/usr/sbin/mysqld\nRestart=on-failure\n\n[Install]\nWantedBy=multi-user.target'
      },
      {
        title: 'The sections, and what each one does',
        body: '`[Unit]` says what it is and what it depends on. `[Service]` says how to run it: the command, the user, the working directory, the restart policy, the limits. `[Install]` says where it should be hooked in when it is enabled. The `After=` line is the important one for a database: systemd has to bring the network up before the database tries to use it.',
        code: '[Unit]    what it is, what it needs first\n[Service] how to run it, as whom, and what to do when it dies\n[Install] where it is hooked in when enabled'
      },
      {
        title: 'Running as a user, not as root',
        body: 'A service that runs as root has root for the whole time it is running, and anything that gets into it is root too. Every service should have a `User=` line for an unprivileged account that owns only the files it needs. The database process, the nginx workers and the application are all better off as a named user with no login.',
        code: '[Service]\nUser=mysql\nGroup=mysql\n\n# no shell, no home, a home directory that is not writable\nNoNewPrivileges=true\nProtectSystem=strict\nPrivateTmp=true'
      },
      {
        title: 'The four commands',
        body: '`daemon-reload` tells systemd the files changed. `enable` hooks the service into boot. `start` runs it now. `status` shows what is happening, and it is where the last few log lines are. The order that matters: reload before start, or systemd will run the old file and you will be debugging a change that was never loaded.',
        code: 'systemctl daemon-reload\nsystemctl enable --now mysql\nsystemctl status mysql\nsystemctl restart mysql\n\njournalctl -u mysql -n 50 --no-pager'
      },
      {
        title: 'Logging and troubleshooting',
        body: 'systemd collects the standard output and standard error of every service into the journal, so there is no log file to find. `journalctl -u` is where you look. The two commands that answer most questions are `systemctl status` for the current state and `journalctl -u <name>` for what it said before it stopped.',
        code: 'systemctl status mysql\njournalctl -u mysql -f          # follow it live\njournalctl -u mysql --since "10 min ago"\n\n# the exit code tells systemd whether to restart\nRestart=on-failure'
      }
    ],
    exam: 'Write a unit file for a database service, say which section does what, and name the four commands you need after editing the file.',
    outcome: 'You can hand a program to systemd so it starts at boot and survives a failure.'
  },
  'Cloud · Running an application under systemd': {
    goal: 'Run a web application as a service, with the environment and the virtual environment set up properly.',
    material: [
      {
        title: 'An application is a process like any other',
        body: 'A Flask or FastAPI application is a Python process that listens on a port. systemd does not care what it is; it starts the command, watches the process and restarts it if it exits. The unit file is where the details live: which interpreter, which virtual environment, which working directory and which environment variables.',
        code: '[Service]\nUser=app\nWorkingDirectory=/srv/app\nEnvironment="PATH=/srv/app/.venv/bin"\nExecStart=/srv/app/.venv/bin/gunicorn app:wsgi --bind 127.0.0.1:8000\nRestart=always\nRestartSec=5'
      },
      {
        title: 'The virtual environment is part of the command',
        body: 'The line that goes wrong most often is the interpreter. If the unit runs `python` instead of the virtual environment\'s `python`, the application loads the system packages and fails on an import that looked fine in the terminal. Naming the full path removes the ambiguity, and the environment file can set `PATH` so the shebang of any script also resolves inside the environment.',
        code: '# the wrong way: the system python\nExecStart=/usr/bin/python3 app.py\n\n# the right way: the environment\'s python\nExecStart=/srv/app/.venv/bin/python /srv/app/app.py\n\nEnvironment="PATH=/srv/app/.venv/bin:/usr/local/bin:/usr/bin:/bin"'
      },
      {
        title: 'The environment file keeps the secrets out',
        body: 'Configuration and secrets belong in a file with tight permissions, not in the unit and not in the code. systemd reads an environment file, and the unit names it. The file is owned by root and readable only by root, so a compromise of the application does not hand over the database password.',
        code: '# /etc/imon/app.env, mode 0600\nDATABASE_URL=postgres://app:secret@10.0.2.50/app\nSECRET_KEY=...\n\n[Service]\nEnvironmentFile=/etc/imon/app.env'
      },
      {
        title: 'FastAPI is an ASGI application',
        body: 'A Flask application is WSGI and runs under gunicorn. A FastAPI application is ASGI and needs an ASGI server, which is uvicorn. Running uvicorn directly is fine, and gunicorn with uvicorn workers is better when there is more than one worker, because each worker is a separate process with its own memory.',
        code: '# Flask: WSGI\ngunicorn app:wsgi --bind 127.0.0.1:8000 --workers 4\n\n# FastAPI: ASGI\nuvicorn main:app --host 127.0.0.1 --port 8000 --workers 4'
      },
      {
        title: 'Binding to localhost',
        body: 'The application binds to 127.0.0.1 and nginx binds to the public address. The application is then not reachable from the internet at all — only nginx can reach it, and nginx is the thing that terminates TLS and serves the files that do not need a process. This is the arrangement the chapter before this one set up, and the two together are what make the deployment safe.',
        code: 'app      -> 127.0.0.1:8000    (private)\nnginx    -> 0.0.0.0:443       (public)\n\nnginx proxies to the application'
      }
    ],
    exam: 'Write a unit file that runs a Flask application under gunicorn from a virtual environment, say why the full path matters, and say why the application binds to localhost.',
    outcome: 'You can run a web application as a service with its environment, its virtual environment and its secrets set up properly.'
  },
  'Cloud · A three-tier network': {
    goal: 'Split a VPC into an internet tier, an application tier and a data tier, and route between them.',
    material: [
      {
        title: 'Three tiers, three jobs',
        body: 'The internet tier is reached from outside and holds only what must be: a load balancer or a reverse proxy. The application tier holds the application servers, which are not reachable from the internet but can reach the data tier. The data tier holds the databases, which are reachable from the application tier and from nowhere else. Each tier is a subnet with its own route table and its own security groups.',
        code: 'internet tier    public    load balancer\napplication tier  private   app servers\ndata tier        private   databases'
      },
      {
        title: 'Which way the traffic flows',
        body: 'The rules are: the internet may reach the internet tier. The internet tier may reach the application tier. The application tier may reach the data tier. Nothing goes the other way — the data tier cannot initiate a connection to the application tier, and nothing reaches the data tier from the internet. Every one of those rules is a security group rule and a route table entry.',
        code: 'internet      -> internet tier      allowed\ninternet tier  -> application tier    allowed\napplication tier -> data tier        allowed\n\ndata tier     -> application tier    not allowed\ninternet      -> data tier          not allowed'
      },
      {
        title: 'Each tier has its own route table',
        body: 'The internet tier has a route to the internet gateway. The application tier routes out through the NAT gateway, so it can fetch packages and call APIs but cannot be reached. The data tier has no route out at all, so nothing in it can reach the internet — which is the right posture for a database, and also means it cannot call home for a licence check.',
        code: 'internet tier     -> internet gateway\napplication tier   -> nat gateway\ndata tier         -> (no default route)'
      },
      {
        title: 'Why the database tier has no route out',
        body: 'A database that can reach the internet can be asked to fetch a URL, and that is a way out of the network that looks like a feature. The data tier gets no default route, so its instances are silent unless something inside the VPC talks to them. It is the strictest tier in the design and the one that most often gets an exception added to it, so it is worth knowing what the exception costs.',
        code: 'no default route in the data tier\n\n# if you add one for an update, add it for the update\n# and remove it again afterwards'
      }
    ],
    exam: 'Describe the three tiers of a VPC network, say which way traffic is allowed to flow between them, and explain why the data tier has no route to the internet.',
    outcome: 'You can build a three-tier network and explain the traffic rules that hold it together.'
  },
  'Cloud · Peering two networks': {
    goal: 'Join two VPCs so they can talk, and know that the route tables on both sides have to agree.',
    material: [
      {
        title: 'What peering is',
        body: 'A peering connection joins two VPCs so their instances can talk to each other over private addresses. It is not a transit gateway and it is not a VPN; it is a direct link between two networks, and it is free. The instances keep their own addresses, and the traffic between the networks does not go out to the internet.',
        code: 'vpc-a  10.0.0.0/16   <--peer-->   vpc-b  10.1.0.0/16\n\nfree, private, and only between these two'
      },
      {
        title: 'Both sides have to be told',
        body: 'A peering connection on its own does not carry anything. Each VPC needs a route that says "traffic for 10.1.0.0/16 goes to the peering connection", and each needs a security group that allows the traffic. Forget the route on either side and the traffic silently disappears, with no error at either end — which is why a peering that does not work is almost always a routing problem.',
        code: '# in vpc-a\n10.1.0.0/16  -> pcx-xxxx\n\n# in vpc-b\n10.0.0.0/16  -> pcx-xxxx'
      },
      {
        title: 'The security groups have to allow it too',
        body: 'The route gets the packet to the right place; the security group decides whether it is allowed in. The instances in vpc-a need an inbound rule from the security group of vpc-b, and the other way round. Naming the peer\'s security group rather than a CIDR range is better practice, because the rule then follows the group even if its addresses change.',
        code: 'sg in vpc-a:  443 from sg-vpc-b\nsg in vpc-b:  443 from sg-vpc-a'
      },
      {
        title: 'What peering does not do',
        body: 'Peering is not transitive: if vpc-a peers with vpc-b and vpc-b peers with vpc-c, then vpc-a cannot reach vpc-c. It is also not a route to the internet, and it does not merge the two address ranges — if both VPCs use 10.0.0.0/16 the traffic cannot be told apart, so the ranges must not overlap. For many networks, a transit gateway is the answer; for two, peering is simpler and cheaper.',
        code: 'not transitive:   a <-> b, b <-> c  does not give  a <-> c\nnot a default route: a peering is not a way to the internet\nranges must not overlap'
      }
    ],
    exam: 'Peer two VPCs, name the route entries that have to exist on both sides, and say why the traffic does not flow until they do.',
    outcome: 'You can connect two networks with a peering connection and know that routing on both sides is what makes it work.'
  },

  'Data services': {
    goal: 'Store and move the data the service needs.',
    material: [
      {
        title: 'The kinds of store',
        body: 'A relational store holds rows and guarantees the relations. A document store holds JSON documents and gives up the joins. A key-value store is a very fast lookup. A warehouse holds columns of numbers for analysis. Picking the wrong one is expensive to undo.',
        code: 'relational  PostgreSQL, MySQL\ndocument    MongoDB\nkey-value   Redis\nwarehouse  ClickHouse, BigQuery'
      },
      {
        title: 'Indexes',
        body: 'An index is a sorted copy of a column, and it makes a lookup fast at the cost of every write. The index that matters is the one that matches the query, and a composite index is ordered by its columns from left to right.',
        code: 'CREATE INDEX idx_orders_customer ON orders (customer_id, created_at);\n\n-- a query on customer_id alone uses it\n-- a query on created_at alone does not'
      },
      {
        title: 'Migrations',
        body: 'A schema change has to happen while the old code is still running. The rule that makes it safe is to make it backwards compatible first, ship the code that works with both, and only then remove the old shape.',
        code: '1. add the new column, allow it to be null\n2. ship the code that writes both and reads the new one\n3. backfill the old rows\n4. stop reading the old column\n5. drop the old column'
      },
      {
        title: 'Caching',
        body: 'A cache holds the answer to a question that is asked often. The two rules are to give it a time to live, so a stale value cannot live forever, and to be honest that a cached answer might be out of date.',
        code: 'SET notes:42 \'{"title":"Classes"}\' EX 300\n\n# a cache with no expiry is a correctness bug waiting for a change'
      },
      {
        title: 'Backups and the rest of the data story',
        body: 'The store is not the only thing that matters: the schema, the migrations, the seeds and the backup all belong with it. A database that cannot be rebuilt from a script is a database that cannot be moved.',
        code: 'the data story:\n  schema      the shape\n  migrations  how it changes\n  seeds       what a new install starts with\n  backup      how it is recovered'
      }
    ],
    exam: 'Name four kinds of data store, write a composite index and explain why a migration has to be backwards compatible first.',
    outcome: 'You can pick the right store, index it and change its schema without breaking the running service.'
  },

  'System design': {
    goal: 'Design the service around the model.',
    material: [
      {
        title: 'What a design question is really asking',
        body: 'Nobody asks for a diagram. They ask how many users, how much data, what latency and what availability. Everything else follows from those numbers, and a design with no numbers behind it is a guess.',
        code: 'the numbers:\n  users        now and in a year\n  requests     per second at the peak\n  data         size and growth\n  latency      what the user will wait for\n  availability what it has to be'
      },
      {
        title: 'Capacity and the numbers',
        body: 'Start from the requests per second and work down: each request costs some CPU, so the machines follow from the traffic. Then multiply by the storage and the growth, because the storage is what hurts later.',
        code: '10,000 users x 20 requests a day      = 200k requests a day\npeak 20% of the day in one hour        = 1,100 requests a second\n1,000 requests a second per machine    = 2 machines\n\ngrowth 40% a year                       = the number to design for'
      },
      {
        title: 'The components',
        body: 'A design is a set of parts and the decisions between them. The load balancer, the application, the cache, the database and the queue are the usual ones, and the interesting part is why each one is there.',
        code: 'client\n  -> load balancer\n    -> application (several)\n      -> cache\n      -> database\n      -> queue -> workers'
      },
      {
        title: 'Scaling out',
        body: 'Scaling up means a bigger machine; scaling out means more machines. The second is the one that works at scale, and the only thing it really needs is that the application holds no state that a request cannot find elsewhere.',
        code: 'scale up    a bigger machine, a limit and a migration\nscale out   more machines, needs statelessness\n\nstateless means: the session is in the cookie, the file is in\nobject storage, the lock is in the database'
      },
      {
        title: 'Availability and failure',
        body: 'Every part will fail, and the design has to say what happens when it does. The three that matter are the single point of failure, the failover time and what happens to a request that was in flight.',
        code: 'single point of failure   one machine that takes everything down\nfailover                  how long until the spare is serving\nin-flight request          retried, queued, or lost',
        chart: {
          kind: 'meters',
          title: 'Availability against downtime',
          caption: 'Each extra nine costs a lot of availability. The difference between 99.9 and 99.99 is nearly an hour a month.',
          data: [
            { label: '99% — 7 h 12 m a month', value: 99, max: 100, color: '#f92672' },
            { label: '99.9% — 43 m a month', value: 99.9, max: 100, color: '#ffb86c' },
            { label: '99.99% — 4 m a month', value: 99.99, max: 100, color: '#95ffa4' },
            { label: '99.999% — 26 s a month', value: 99.999, max: 100, color: '#65b2ff' }
          ]
        }
      }
    ],
    exam: 'Given a number of users, work out the peak requests per second and the machines they need, and say what makes a service stateless.',
    outcome: 'You can start a design from numbers rather than from a diagram.'
  },

  'System design · Introduction': {
    goal: 'Know the vocabulary a design conversation uses.',
    material: [
      {
        title: 'Latency and throughput',
        body: 'Latency is how long one request takes; throughput is how many requests are handled in a second. They trade off: batching many requests together raises throughput and raises the latency of each one.',
        code: 'latency    50ms per request\nthroughput  20,000 requests a second\n\nbatching raises throughput and raises latency',
        chart: {
          kind: 'line',
          title: 'Latency against concurrency',
          caption: 'Adding workers helps until the queue is gone and the database is the bottleneck. After that, more concurrency only adds waiting.',
          data: [
            { label: '1 worker', value: 100, group: 'ms per request', color: '#65b2ff' },
            { label: '4 workers', value: 30, group: 'ms per request', color: '#65b2ff' },
            { label: '16 workers', value: 22, group: 'ms per request', color: '#65b2ff' },
            { label: '64 workers', value: 45, group: 'ms per request', color: '#65b2ff' },
            { label: '256 workers', value: 120, group: 'ms per request', color: '#65b2ff' }
          ]
        }
      },
      {
        title: 'Availability',
        body: 'Availability is the share of the time the service works, written as a percentage of nines. Three nines is 99.9%, which is about seven hours of downtime a year, and four nines is under an hour.',
        code: '99%    two nines     3.6 days a year\n99.9%  three nines    8.8 hours a year\n99.99% four nines     52 minutes a year'
      },
      {
        title: 'Consistency and availability',
        body: 'A replicated store can either always answer or always be up to date, but not both at once. CAP says that when the network splits you have to choose which one to keep.',
        code: 'CP  consistent and partition tolerant, sometimes unavailable\nAP  available and partition tolerant, eventually consistent\n\nthe network will split, so you choose',
        chart: {
          kind: 'meters',
          title: 'The trade the CAP theorem names',
          caption: 'When the network is split you must choose: keep answering and risk being wrong, or stop answering and be right.',
          data: [
            { label: 'Consistency under partition', value: 100, max: 100, color: '#65b2ff' },
            { label: 'Availability under partition', value: 0, max: 100, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The parts you will be asked about',
        body: 'Every design conversation comes back to the same handful: the load balancer, the cache, the database, the queue, the CDN and the object store. Knowing what each one is for is most of what you need.',
        code: 'load balancer   spreads the requests\ncache            answers from memory\ndatabase         holds the truth\nqueue            smooths the bursts\nCDN              serves from near the user\nobject store     holds the files'
      }
    ],
    exam: 'Say what latency and throughput are, work out how much downtime three nives allows and name the six parts of a typical design.',
    outcome: 'You can join a design conversation and use its words correctly.'
  },

  'System design · Design Problems': {
    goal: 'Work through the design problems that come up again and again.',
    material: [
      {
        title: 'The URL shortener',
        body: 'The small version: write a key, store it, redirect. The interesting part is the key — a counter gives short keys but needs a lookup, and a hash of the URL needs a collision check.',
        code: 'POST /urls  {"long": "https://example.com/a/very/long/path"}\nGET  /r/8f21   -> 302 to the long URL\n\nkey = base62(counter)   or   base62(hash(long))'
      },
      {
        title: 'The rate limiter',
        body: 'Two ways to do it. A token bucket refills at a steady rate and lets a burst through, and it is the one most systems want. A fixed window is simpler and has a bad edge at the boundary.',
        code: 'token bucket:  refill 10 tokens a second, allow a burst of 50\n\nstate: tokens + last_refill_time\ncheck:   refill, then if tokens >= 1 take one and allow'
      },
      {
        title: 'The feed',
        body: "Two ways to build a feed. Fan-out on write pushes the item to every follower's feed at the time it is written, which is fast to read and slow to write. Fan-out on read pulls at the time it is read, which is the opposite.",
        code: 'fan out on write   fast read, slow write, no work for inactive users\nfan out on read    slow read, fast write, work is done only when it is needed\n\npull on read + push for the heavy users is the usual answer'
      },
      {
        title: 'The notification service',
        body: 'A queue in the middle and workers pulling from it. The queue absorbs the burst, the workers scale with the queue rather than with the traffic, and a failed delivery is retried without the user waiting.',
        code: 'API  ->  queue  ->  workers  ->  email / push\n\nthe API returns as soon as the item is queued'
      },
      {
        title: 'The file storage',
        body: 'The service holds the metadata and the bytes go to object storage. A pre-signed URL lets the client upload directly, which keeps the large transfer off the service entirely.',
        code: '1. client asks to upload\n2. service creates the record and signs a URL\n3. client PUTs the bytes straight to object storage\n4. service records that it is done'
      }
    ],
    exam: 'Describe the design for a URL shortener and for a rate limiter, and say which of the two rate limiting approaches you would use.',
    outcome: 'You can start a familiar design problem with the right shape rather than from nothing.'
  },

  'System design · Merkle tree file sync': {
    goal: 'Build a file sync service that compares two directory trees without reading every file.',
    material: [
      {
        title: 'The problem of comparing two trees',
        body: 'Two machines each hold a folder of files. You want to know which files differ and copy only those, over a link that may be slow or metered. Hashing every byte of every file on every poll does not scale past a few thousand files. The trick is to hash the file names and sizes first, and only hash the contents of the files whose names already match.',
        code: 'for each file:\n  leaf = hash(name + size)\n\nroot = hash(leaf1 + leaf2 + ... + leafN)'
      },
      {
        title: 'The leaf and the root',
        body: 'A leaf is one file: the hash of its name and size. The root is the hash of all the leaves. Change one file and only that leaf changes, so the root changes, and the two sides of the tree let you narrow the difference down without reading everything.',
        code: 'leaf(name, size) = sha256(name + ":" + size)\nroot(leaves)    = sha256(concat(sorted(leaves)))\n\nsort the leaves, or the root will not be comparable'
      },
      {
        title: 'Comparing two trees',
        body: 'Build the map of leaves for each side. A leaf on one side and not the other is a file that was added or removed. A leaf on both sides with different hashes is a file whose contents changed. That second list is the only set you need to open and compare byte by byte.',
        code: 'left  = { leafHash -> {name, size} }\nright = { leafHash -> {name, size} }\n\nadded    = right.keys - left.keys\nremoved  = left.keys - right.keys\nchanged  = keys in both where the content hash differs'
      },
      {
        title: 'The watcher and the hash queue',
        body: 'Do not hash a file on every event, and do not hash it twice. The watcher watches the directory, the queue holds the paths, and a worker takes one path, hashes it, and records the result. A debounce stops a burst of writes from hashing the same file five times.',
        code: 'watcher -> queue -> worker -> hash -> store\n\ndebounce 500ms, so a burst of writes is one hash'
      },
      {
        title: 'Uploading to MinIO',
        body: 'MinIO speaks the S3 API, so the AWS CLI works against it with --endpoint-url pointed at the local port. A pre-signed URL is the way to upload: it expires, so it is not the permanent key for the object. The permanent identity is the bucket plus the key, and the key should be the content hash, which makes the upload idempotent.',
        code: 'aws --endpoint-url http://localhost:9000 s3 mb s3://files\naws --endpoint-url http://localhost:9000 s3 cp ./report.pdf s3://files/<sha256>\n\nthe object key is the content hash, so the same bytes land in the same place'
      },
      {
        title: 'The database schema',
        body: 'Two tables and a link between them. A file row holds the path, the size, the content hash and the key in object storage. A tree row holds the tree id and its root hash. The file tree row is the join that says which tree a file belongs to, because a file can be in more than one tree.',
        code: 'files(id, path, size, content_hash, object_key)\ntrees(id, root_hash, created_at)\nfile_tree(file_id, tree_id)\n\nindex on files.content_hash, index on trees.root_hash'
      },
      {
        title: 'The API',
        body: "Every route is behind the JWT, and every route checks that the caller owns the tree it is asking about. Without that check, one signed-in user can read another user's file list by guessing a tree id.",
        code: 'POST /trees          create a tree\nGET  /trees/:id      the tree and its files\nGET  /trees/:id/diff compare against another tree\n\nGET /files/:id/download -> a pre-signed URL, valid 15 minutes'
      },
      {
        title: 'Provisioning it',
        body: 'Pulumi describes the infrastructure as code, so the whole stack can be rebuilt. The service needs a VPC, a public subnet with an internet gateway and a route table, security groups that let the API in on its port and the database in on 5432 from the API only.',
        code: 'vpc -> public subnet -> internet gateway -> route table\nsecurity group: api 8080 from anywhere, db 5432 from the api only'
      },
      {
        title: 'Locking it down',
        body: 'The database and the object store are the two things worth attacking, so they are the two worth locking. The database refuses connections from outside the VPC, and the MinIO console is not exposed at all. The bucket is private and only the service has a key.',
        code: 'postgres: listen only inside the vpc, no public access\nminio:   console not published, bucket is private\n        only the service holds a credential'
      }
    ],
    exam: 'Say how the Merkle tree tells you which files differ without hashing every file, and name the two things you lock down at the end.',
    outcome: 'You can build a sync service that moves only the bytes that changed, and keep the store behind it shut.'
  },

  'Custom': {
    goal: 'The free-form exercises, kept as they were.',
    material: [
      {
        title: 'These are free-form',
        body: 'There is no single right answer to these. The checker looks for the commands, the files or the configuration the brief names, and leaves the rest of the design to you.',
        code: '# design it the way you would in real life'
      },
      {
        title: 'What still has to be right',
        body: 'Whatever else you choose, the thing the brief asks for has to be there and it has to work. A service that runs is worth more than a service that is beautifully described.',
        code: 'the required parts must be present\nthe rest is your call'
      },
      {
        title: 'Say what you chose',
        body: 'Write down the decisions you made as you go: which image, which ports, which storage. The notes are what let you rebuild the same thing next month, and what let somebody else take it over.',
        code: '# decisions.md\n- base image: node:22-slim\n- port: 8080\n- volume: named volume "notes-data"'
      },
      {
        title: 'Start from nothing',
        body: 'The strongest proof that something is finished is that it comes up on a clean machine from a clean set of files. If it only runs in the shell where you built it, it is not finished.',
        code: 'docker compose down -v\ndocker compose up --build\ncurl -fsS localhost:8080/health'
      },
      {
        title: 'Check it the way a user would',
        body: 'Hit the endpoints from outside the container, look at what the logs say, and look at the output rather than at the code. Most of what looks like a bug is a mismatch between what the code does and what the brief asked for.',
        code: 'docker compose logs --tail=40 notes\ncurl -i localhost:8080/api/notes\ndocker compose ps'
      }
    ],
    exam: 'Produce the thing the brief asks for, and make sure it actually runs.',
    outcome: 'You can take a brief on your own terms and finish it.'
  },

  'Custom · Group01': {
    goal: 'The first group of free-form exercises.',
    material: [
      {
        title: 'A group, not a chapter',
        body: 'These exercises came in as a group, so they share a set-up. Read the whole group before you start, because the state one exercise leaves behind is usually what the next one builds on.',
        code: '# set the scene once, then work through the group'
      },
      {
        title: 'Work in order',
        body: 'A group is normally a sequence: set something up, change it, break it, put it back. Running them out of order is the reason a later exercise in a group looks impossible.',
        code: 'set up  ->  change  ->  observe  ->  repair'
      },
      {
        title: 'Keep a scratch pad',
        body: 'Because the exercises build on each other, it helps to keep the commands that worked and the output they produced. When the fourth exercise fails, the third one is usually the reason.',
        code: '# scratch.md\n1. docker compose up -d      -> 2 containers up\n2. break the env var          -> service returned 500\n3. set it back                -> service returned 200'
      },
      {
        title: 'Restore before you move on',
        body: 'Finish each exercise by putting the environment back the way the next one expects it. A group where the third exercise leaves a broken network is a group where the fourth exercise fails for the wrong reason.',
        code: 'docker compose down\ndocker compose up -d\ndocker compose ps   # all healthy before the next exercise'
      },
      {
        title: 'Read the group as one story',
        body: 'The point of a group is that the exercises share one subject. Notice what the group is about as a whole, because that is what the group is testing and it is what you should be able to explain afterwards.',
        code: 'group 01: configuration and secrets\n  ex 1  where config comes from\n  ex 2  how a secret is passed in\n  ex 3  what happens when it is missing'
      }
    ],
    exam: 'Work through the group in order and leave the environment in a working state.',
    outcome: 'You can work through a sequence of exercises that build on each other.'
  },

  'Custom · Docker': {
    goal: 'The free-form Docker exercises.',
    material: [
      {
        title: 'Package it properly',
        body: 'A Dockerfile that works, a compose file that brings the whole thing up, and a container that starts clean every time. The three together are what "it is containerised" means.',
        code: 'Dockerfile     how the image is built\ncompose.yaml   how the pieces fit together\n.dockerignore  what does not go in'
      },
      {
        title: 'Make it small and quick',
        body: 'A small image starts faster and pulls faster. Order the layers by how often they change, run as a non-root user, and use a multi-stage build when the build tools are not needed at runtime.',
        code: 'FROM node:22-slim AS build\n...\nFROM node:22-slim\nCOPY --from=build /app/dist ./dist\nUSER node'
      },
      {
        title: 'The build cache is the point',
        body: 'Each instruction in a Dockerfile is a layer, and a layer is reused when its instruction and everything above it are unchanged. Copying the source last means the dependency install is cached and only the code changes cause a rebuild.',
        code: 'COPY package*.json ./\nRUN npm ci          # cached until package.json changes\nCOPY . .            # changes on every edit'
      },
      {
        title: 'The image has to be runnable',
        body: 'One command, one process, and the process in the foreground so the container can be stopped properly. Declare the port for the record and the volume for the data that has to outlive the container.',
        code: 'EXPOSE 8080\nVOLUME ["/data"]\nCMD ["node", "server.js"]'
      },
      {
        title: 'Compose ties it together',
        body: 'Compose is where the image meets the things it needs: a database, a cache, a queue. Give each service a name the others use, and wait for the dependency to be healthy before starting the thing that needs it.',
        code: 'services:\n  notes:\n    build: .\n    ports: ["8080:8080"]\n    depends_on:\n      db:\n        condition: service_healthy'
      }
    ],
    exam: 'Write a Dockerfile and a compose file that start the service from nothing, and say how you made the image smaller.',
    outcome: 'You can containerise a service so that it starts the same way on any machine.'
  },

  'Custom · Kubernetes': {
    goal: 'The free-form Kubernetes exercises.',
    material: [
      {
        title: 'Put it in the cluster',
        body: 'The manifests for the workload, the service and the configuration. A working set applies with one command and the service answers inside the cluster.',
        code: 'kubectl apply -f .\nkubectl get all\nkubectl port-forward svc/notes 8080:80'
      },
      {
        title: 'Make it survive',
        body: 'The health checks, the resource limits and the rollout strategy are what turn a deployment that works into one that keeps working. A pod with no liveness probe is a pod that stays broken.',
        code: 'livenessProbe:\n  httpGet:\n    path: /health\n    port: 8080\n\nstrategy:\n  type: RollingUpdate\n  rollingUpdate:\n    maxUnavailable: 0\n    maxSurge: 1'
      },
      {
        title: 'Choose the right resource',
        body: 'A Deployment is for a stateless service that must keep a set number of replicas running. A StatefulSet is for something with an identity that has to be stable, such as a database. A Job is for work that finishes.',
        code: 'Deployment  stateless service, N replicas\nStatefulSet stable identity, ordered start, persistent volume\nJob         run to completion, then exit'
      },
      {
        title: 'Keep the configuration out of the image',
        body: 'The image holds the same bits every time; the environment holds what changes. ConfigMaps for plain settings, Secrets for credentials, and the deployment references them rather than baking them into the image.',
        code: 'kubectl create configmap notes-config --from-literal=LOG_LEVEL=info\nkubectl create secret generic notes-secret --from-literal=TOKEN=...\n\nenvFrom:\n  - secretRef:\n      name: notes-secret'
      },
      {
        title: 'Prove the rollout works',
        body: 'Change the image, watch the rollout, and check the old pods went away cleanly. `kubectl rollout undo` puts the last good version back, which is the difference between a bad release and an outage.',
        code: 'kubectl set image deployment/notes notes=notes:v2\nkubectl rollout status deployment/notes\nkubectl rollout undo deployment/notes'
      }
    ],
    exam: 'Deploy a service to a cluster with health checks and a rolling strategy, and say what each one is for.',
    outcome: 'You can take a service into Kubernetes and keep it running through a bad release.'
  }
};
