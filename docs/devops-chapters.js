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
      },
      {
        title: 'The container is a process',
        body: 'Underneath, a container is a process with its own namespaces and its own view of the filesystem. What looks like a machine is the kernel giving one process its own pid, its own network stack and its own mount table.',
        code: 'namespaces  what the process can see:\n  pid     its own process ids\n  net     its own interfaces and ports\n  mount   its own filesystem\n  uts     its own hostname\n\ncgroups  how much it may use'
      },
      {
        title: 'The runtime underneath',
        body: 'Docker is the tool you type with. The thing that actually runs the container is a runtime — runc or containerd — and the namespace and cgroup setup is what it does on your behalf.',
        code: 'docker cli -> dockerd -> containerd -> runc -> the container\n\nctr manages the images and containers with containerd\ncrictl talks to the CRI interface'
      },
      {
        title: 'Creating and starting',
        body: '`docker run` is three commands in one: it creates the container, it starts it and it attaches to it. Running them separately is what lets you configure a container before it ever starts.',
        code: 'docker create --name notes notes:latest\ndocker start notes\ndocker attach notes\n\n# the detached form leaves your shell alone\ndocker run -d --name notes notes:latest'
      },
      {
        title: 'Stop and kill',
        body: 'Stop sends SIGTERM and waits ten seconds before sending SIGKILL. That grace period is what gives the application a chance to close its connections and finish the request it is on. Kill is the immediate SIGKILL, and it is what you use when the container has already stopped responding.',
        code: 'docker stop notes          SIGTERM, then SIGKILL after 10s\ndocker stop -t 30 notes   give it 30 seconds\ndocker kill notes          SIGKILL now\n\n# the grace period is what stops a request being cut in half'
      },
      {
        title: 'Restart policies',
        body: 'A restart policy decides what happens when the container exits. `no` is the default, `on-failure` restarts only on a non-zero exit, `always` restarts whenever it stops, and `unless-stopped` is the same but stays down after you stopped it deliberately.',
        code: 'docker run -d --restart unless-stopped notes:latest\ndocker run -d --restart=on-failure:5 notes:latest\n\ndocker update --restart always notes'
      },
      {
        title: 'Keeping several processes in one container',
        body: 'A container has one entry point. Running a web server and a log collector in the same container means one of them becomes a child process, and the supervisor has to restart whichever one dies. The alternative is one container per process, which is why that is the usual advice.',
        code: '# supervisor.conf\n[program:nginx]\ncommand=/usr/sbin/nginx -g "daemon off;"\nautorestart=true\n\n[program:agent]\ncommand=/usr/bin/agent --forever\nautorestart=true'
      },
      {
        title: 'Exec',
        body: '`docker exec` runs a command inside a running container. It is how you look at a live system, and the difference from `docker run` is that it shares the container\'s namespaces rather than making a new one.',
        code: 'docker exec -it notes sh\ndocker exec -u root -it notes apt-get install -y curl\ndocker exec notes ps aux\n\n# exec into the container that is failing, not the one that looks well'
      },
      {
        title: 'Logs',
        body: 'A container writes to stdout and stderr, and the runtime keeps the output. The driver decides where it goes: `json-file` writes to disk, `local` keeps only a ring buffer, and `none` discards it. The json-file driver with no limit fills the disk, which is a common outage.',
        code: 'docker logs -f notes\ndocker logs --since 10m --tail 100 notes\n\n# in daemon.json\n{"log-driver": "local", "log-opts": {"max-size": "10m", "max-file": "3"}}'
      },
      {
        title: 'Images and tags',
        body: 'An image is identified by a digest and referred to by a tag, and the tag is just a pointer that can move. `latest` is not a version, it is a name that points at whatever was pushed last, and a deployment that says `latest` is a deployment you cannot repeat.',
        code: 'docker images\ndocker tag notes:1.4.0 registry/imons/notes:1.4.0\ndocker pull registry/imons/notes@sha256:abc123...\n\n# pin the digest in production'
      },
      {
        title: 'Sharing layers',
        body: 'Two images that share a base share the layers on disk, which is why a hundred images of the same base cost far less than a hundred times the base. It is also why the base image is the thing to keep small.',
        code: 'docker images --format "{{.Repository}} {{.Size}}"\ndocker image inspect notes:1.4.0 --format "{{json .RootFS.Layers}}"\n\n# the shared layers are counted once'
      },
      {
        title: 'Building an image from a container',
        body: 'You can commit a container into an image, and it is a useful way to capture a machine you got working. It is a bad way to build, because what it captures is every change the container made, including the caches and the temporary files.',
        code: 'docker run -it --name scratch ubuntu bash\n# install and configure things\ndocker commit scratch notes:1.4.0\n\n# useful for capturing, wrong for building'
      },
      {
        title: 'Multi-stage builds',
        body: 'The builder stage compiles and the final stage copies only what is needed. The result is a smaller image with no compiler, no package manager and no source, which is smaller to pull and has less in it to attack.',
        code: 'FROM node:22 AS build\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\n\nFROM node:22-slim\nWORKDIR /app\nCOPY --from=build /app/dist ./dist\nCMD ["node", "dist/server.js"]'
      },
      {
        title: 'Making the image small',
        body: 'Every layer adds to the size and every tool left in the image is a tool somebody can use. A slim base, a multi-stage build and removing the package cache afterwards is most of the saving.',
        code: 'FROM python:3.12-slim\nRUN apt-get update \\\n && apt-get install -y --no-install-recommends nginx \\\n && rm -rf /var/lib/apt/lists/*\n\nRUN pip install --no-cache-dir -r requirements.txt'
      },
      {
        title: 'The build context',
        body: 'The build context is the folder sent to the daemon, and everything in it is uploaded before the build starts. A `.dockerignore` is what keeps a large context from becoming a slow build.',
        code: '# .dockerignore\nnode_modules\n.git\n*.log\n\n# the context is what the daemon receives\ndocker build --no-cache -t notes:1.4.0 .'
      },
      {
        title: 'Volumes and bind mounts',
        body: 'A volume is managed by Docker and lives outside the container. A bind mount is a path on the host mounted into the container, and it is the one to use in development because a change on the host appears immediately.',
        code: 'docker volume create notes-data\ndocker run -v notes-data:/var/lib/notes notes:latest\n\n# a bind mount: a path on the host\ndocker run -v $(pwd)/src:/app/src notes:latest'
      },
      {
        title: 'In-memory storage',
        body: 'A tmpfs mount is a directory in memory instead of on disk. It is much faster and it disappears with the container, which makes it right for a cache and wrong for anything that has to survive.',
        code: 'docker run --tmpfs /cache:rw,size=64m notes:latest\n\n# fast, and gone when the container stops'
      },
      {
        title: 'Sharing files between containers',
        body: 'A named volume is the way: mount the same volume in both containers and they see the same files. This is how a log collector reads what the application wrote.',
        code: 'docker volume create app-logs\ndocker run -v app-logs:/var/log/app notes:latest\ndocker run -v app-logs:/var/log/app:ro fluent-bit:latest'
      },
      {
        title: 'Bridge networks',
        body: 'Every container is on a bridge network and gets an address on it. Containers on the same bridge can reach each other by name, because Docker runs a small DNS server for exactly that.',
        code: 'docker network create app-net\ndocker run -d --name db --network app-net postgres:16\ndocker run --network app-net notes:latest\n\n# the app reaches it at db:5432'
      },
      {
        title: 'Port publishing',
        body: 'Publishing a port puts it on the host, and that is what makes the container reachable from outside the machine. Publishing it on 127.0.0.1 keeps it reachable only from the host, which is the right default for anything that is not meant to be public.',
        code: 'docker run -p 8080:8080 notes:latest        all interfaces\ndocker run -p 127.0.0.1:8080:8080 notes  localhost only\ndocker run -P notes:latest                   every EXPOSEd port'
      },
      {
        title: 'Compose',
        body: 'Compose writes down several containers as one file: the images, the environment, the ports and the networks. It is a description of the whole application rather than of one container.',
        code: 'services:\n  api:\n    build: ./api\n    environment:\n      - DATABASE_URL=postgres://db:5432/notes\n    depends_on: [db]\n    ports: ["8080:8080"]\n  db:\n    image: postgres:16\n    volumes: ["pgdata:/var/lib/postgresql/data"]\n\nvolumes:\n  pgdata:'
      },
      {
        title: 'Running a Compose file',
        body: 'Compose has a build step, an up step and a down step. Up creates and starts; down removes the containers and the network but keeps the named volumes unless you pass `--volumes`.',
        code: 'docker compose build\ndocker compose up -d\ndocker compose ps\ndocker compose logs -f api\ndocker compose down\ndocker compose down -v    # and the volumes'
      },
      {
        title: 'Registries',
        body: 'A registry holds images. Docker Hub is the public one and a private one is usually the account\'s own. The push is the upload, the pull is the download, and a CI system needs both to publish an artifact.',
        code: 'docker login registry.imons.dev\ndocker tag notes:1.4.0 registry.imons.dev/notes:1.4.0\ndocker push registry.imons.dev/notes:1.4.0\ndocker pull registry.imons.dev/notes:1.4.0'
      },
      {
        title: 'Filtering and searching',
        body: 'With many images and containers the list becomes unreadable, and `--filter` is what makes it usable again. The filters are by label, by state, by name and by ancestor.',
        code: 'docker images --filter "dangling=true"\ndocker ps --filter "status=running" --filter "label=env=prod"\ndocker ps --filter "name=notes"\ndocker system df      # what is using the disk'
      },
      {
        title: 'Cleaning up',
        body: 'Stopped containers, unused images, unused networks and build cache all keep their disk. `docker system prune` removes the unused ones and `docker system df` shows what is there before you do it.',
        code: 'docker system df\ndocker system prune -a --volumes\n\n# the -a and --volumes are what make it dangerous'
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
      },
      {
        title: 'Filtering images',
        body: 'A repository accumulates a lot of tags, and `docker images` lists all of them. The filter flag narrows the list by reference, by label, by dangling status or by size, and it saves scrolling through a hundred rows.',
        code: 'docker images\ndocker images --filter reference="notes:*"\ndocker images --filter dangling=true\ndocker images --filter label="env=prod"\ndocker images --format "{{.Repository}}:{{.Tag}}  {{.Size}}"'
      },
      {
        title: 'Layers and how they are shared',
        body: 'An image is a stack of layers, one per instruction in the Dockerfile. Layers are shared between images, so two images with the same base layer store it once. That is why the same base image appears in the layer table of many images.',
        code: 'docker images --tree\ndocker history notes:latest\n\n# the sizes are shared, the total is unique:\n#   <missing>   0B\n#   7d9f8c1a    84MB\n#   notes        12MB   <- only this layer is new'
      },
      {
        title: 'Digests',
        body: 'A digest is the hash of the image manifest, and it identifies the exact bytes that will be pulled. A tag can be moved; a digest cannot, so a deployment that pins a digest gets the same image every time.',
        code: 'docker inspect --format="{{index .RepoDigests 0}}" notes:latest\n#   notes@sha256:9f2b...\n\ndocker pull notes@sha256:9f2b...\ndocker tag notes:latest notes:1.4.0'
      },
      {
        title: 'Searching Docker Hub',
        body: 'Docker Hub can be searched from the command line, which is how you find whether an image exists before writing a Dockerfile around it. The results carry a star count, an official marker and a description.',
        code: 'docker search postgres\n#   NAME      DESCRIPTION        STARS   OFFICIAL\n#   postgres  Official image     16000   [OK]\n\ndocker search --filter is-official=true redis'
      },
      {
        title: 'Pulling an image',
        body: 'Pull fetches the layers the local machine does not have and skips the rest. The output is one line per layer, and a layer marked `Already exists` was already on disk.',
        code: 'docker pull postgres:16\ndocker pull --platform linux/arm64 postgres:16\n\n# remove it again to see the whole thing\ndocker rmi postgres:16'
      },
      {
        title: 'Running nginx',
        body: 'The nginx image is a common first one because it has no configuration to speak of and it serves something you can see. Publishing a port and then asking for the page is the whole loop.',
        code: 'docker run -d --name web -p 8080:80 nginx:alpine\ncurl -s http://localhost:8080 | head -3\ndocker logs web\ndocker stop web && docker rm web'
      },
      {
        title: 'The lifecycle of a container',
        body: 'A container is created, started, paused, stopped and removed. The names are worth knowing exactly, because "stopped" and "removed" mean very different things — a stopped container keeps its filesystem and its logs.',
        code: 'docker create --name web nginx:alpine   # created\ndocker start web                          # started\ndocker pause web                          # paused, still running\ndocker unpause web\ndocker stop web                           # stopped, filesystem kept\ndocker rm web                             # removed, filesystem gone'
      },
      {
        title: 'Stop and kill',
        body: '`stop` sends SIGTERM and gives the container ten seconds to shut down cleanly, then sends SIGKILL. `kill` sends the signal immediately. An application that needs longer than ten seconds gets a grace period.',
        code: 'docker stop -t 30 web      # 30 seconds before SIGKILL\ndocker kill -s SIGTERM web\ndocker kill web              # SIGKILL\n\n# what the container was told:\ndocker inspect --format="{{.Config.StopSignal}}" web'
      },
      {
        title: 'Restart policies',
        body: 'The restart policy decides what the daemon does when a container exits. `no` does nothing, `on-failure` restarts only on an error, `always` restarts on any exit, and `unless-stopped` also restarts it after a reboot.',
        code: 'docker run -d --restart on-failure:5 notes:latest\ndocker run -d --restart always notes:latest\ndocker run -d --restart unless-stopped notes:latest\n\ndocker inspect --format="{{.HostConfig.RestartPolicy.Name}}" notes'
      },
      {
        title: 'A container that will not start',
        body: 'When a container will not start, the logs are usually enough. If the log is empty, the container never reached its entrypoint, and the reason is in the inspect output or the events.',
        code: 'docker ps -a\n#   STATUS      Exit 127\n\ndocker logs web\ndocker inspect --format="{{.State.Error}}" web\ndocker events --since 5m --until 1m'
      },
      {
        title: 'Containerizing an application',
        body: 'A Dockerfile is a list of instructions, each one a layer. The order matters: copy the dependency manifest first so the install step is cached, and only then copy the source, so a code change does not reinstall everything.',
        code: 'FROM node:22-alpine\nWORKDIR /app\nCOPY package.json package-lock.json ./\nRUN npm ci --omit=dev\nCOPY . .\nEXPOSE 3000\nCMD ["node", "server.js"]'
      },
      {
        title: 'Every Dockerfile instruction',
        body: 'FROM picks the base, WORKDIR sets the working directory, COPY and ADD bring files in, RUN executes a command at build time, ENV sets an environment variable for the running container, EXPOSE documents a port, USER switches user, and CMD and ENTRYPOINT describe what to run.',
        code: 'FROM python:3.12-slim\nWORKDIR /srv\nENV PYTHONUNBUFFERED=1\nCOPY requirements.txt ./\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY app/ ./app/\nUSER appuser\nEXPOSE 8000\nCMD ["python", "-m", "app"]'
      },
      {
        title: 'CMD and ENTRYPOINT',
        body: 'CMD is the default command, and the arguments given to `docker run` replace it entirely. ENTRYPOINT is the fixed part, and the arguments are appended to it. Together they make the image behave the same however it is started.',
        code: 'ENTRYPOINT ["python", "-m", "app"]\nCMD ["--port", "8000"]\n\n# docker run image --port 9000\n#   -> python -m app --port 9000\n\n# CMD alone:\nCMD ["node", "server.js"]\n#   docker run image --port 9000  ->  node server.js\n#   (the arguments REPLACE the whole command)'
      },
      {
        title: 'Multi-stage builds',
        body: 'The build happens in stages and only the last one is kept. The compiler and its toolchain stay in the earlier stage, so the image that ships has the runtime and nothing else.',
        code: 'FROM golang:1.23 AS build\nWORKDIR /src\nCOPY go.mod go.sum ./\nRUN go mod download\nCOPY . .\nRUN go build -o /out/server ./cmd/server\n\nFROM gcr.io/distroless/static-debian12\nCOPY --from=build /out/server /server\nENTRYPOINT ["/server"]'
      },
      {
        title: 'Making the image small',
        body: 'Size comes from what you copied and what you installed. A slim or alpine base helps, deleting the package cache helps, and using `--from=` to copy only the one binary out of a build stage helps most.',
        code: 'FROM node:22-alpine\nRUN apk add --no-cache curl\nCOPY --from=build /out/server /usr/local/bin/server\n\n# compare\ndocker images --format "{{.Repository}} {{.Size}}"\n#   notes:alpine   156MB\n#   notes:distroless 12MB'
      },
      {
        title: 'The build context again',
        body: 'The context is uploaded to the daemon before the build starts, and it includes everything in the folder unless `.dockerignore` says otherwise. Copying the context into the image is the same as copying the folder, so a stray `node_modules` lands in the image.',
        code: 'docker build -t notes:latest .\ndocker build -t notes:latest -f Dockerfile.prod .\ndocker build -t notes:latest --no-cache .\n\n# what is in the context\ndocker build -t notes:latest . && docker history notes:latest'
      },
      {
        title: 'Docker Compose in depth',
        body: 'A compose file is YAML with services, networks and volumes at the top level. Each service names an image or a build context, and the environment, ports, volumes and dependencies are settings on that service.',
        code: 'services:\n  api:\n    build: ./api\n    environment:\n      DATABASE_URL: postgres://app@db:5432/notes\n    ports: ["8080:8080"]\n    depends_on:\n      db:\n        condition: service_healthy\n    deploy:\n      replicas: 2\n\n  db:\n    image: postgres:16\n    healthcheck:\n      test: ["CMD", "pg_isready"]\n      interval: 5s'
      },
      {
        title: 'Compose networks and volumes',
        body: 'Compose creates a network for the services automatically, and the service name is the hostname each service uses to reach the others. Named volumes declared in the file are created on first run and survive `down` unless you remove them.',
        code: 'networks:\n  frontend:\n  backend:\n\nvolumes:\n  db-data:\n\nservices:\n  api:\n    networks: [frontend, backend]\n  web:\n    networks: [frontend]\n\ndocker compose down -v    # removes the volumes too'
      },
      {
        title: 'A multi-container deployment',
        body: 'A realistic deployment is a web server, an application and a database. The web server proxies to the application by service name, and the application reaches the database the same way. Nothing needs the host IP.',
        code: 'services:\n  web:\n    image: nginx:alpine\n    ports: ["80:80"]\n    volumes:\n      - ./nginx.conf:/etc/nginx/conf.d/default.conf:ro\n\n  api:\n    build: ./api\n    environment:\n      DATABASE_URL: postgres://app@db:5432/notes\n\n  db:\n    image: postgres:16\n    volumes:\n      - db-data:/var/lib/postgresql/data\n\nvolumes:\n  db-data:'
      },
      {
        title: 'The container lifecycle commands',
        body: 'The day-to-day commands are a small set: run, ps, logs, exec, stop, rm and images. Learning them as a set is enough to do most of the work, and the rest is reference.',
        code: 'docker run -d --name web nginx:alpine\ndocker ps\ndocker logs -f web\ndocker exec -it web sh\ndocker stop web\ndocker rm web\ndocker images\ndocker system df'
      },
      {
        title: 'Images, networks and volumes together',
        body: 'The three things a container uses: an image to start from, a network to talk over, and a volume to write to. Listing all three is how you see what a container was actually given.',
        code: 'docker inspect web --format="{{.Config.Image}}"\ndocker inspect web --format="{{range $k,$v := .NetworkSettings.Networks}}{{$k}} {{end}}"\ndocker inspect web --format="{{range .Mounts}}{{.Type}} {{.Name}}{{end}}"\n\ndocker network ls\ndocker volume ls'
      },
      {
        title: 'Cleaning up',
        body: 'Docker keeps everything: stopped containers, dangling images, unused networks and unused volumes. `system prune` removes the ones nothing refers to, and the volumes flag is separate because a volume holds data.',
        code: 'docker system df\ndocker container prune      # stopped containers\ndocker image prune           # dangling images\ndocker network prune\ndocker volume prune          # unused volumes -- this deletes data\ndocker system prune -a --volumes'
      },
      {
        title: 'Docker Compose commands',
        body: 'The compose subcommands mirror the plain docker ones but operate on the whole file. `up` starts and builds, `down` stops and removes, and `pull` refreshes the images the file names.',
        code: 'docker compose up -d --build\ndocker compose ps\ndocker compose logs -f api\ndocker compose exec db psql -U postgres\ndocker compose pull\ndocker compose down\ndocker compose config        # the resolved file, for checking'
      },
      {
        title: 'Resource limits',
        body: 'A container can be given a share of the CPU and a hard cap on memory. The CPU limit is a fraction, the memory limit is in bytes, and going over the memory limit kills the container rather than swapping it.',
        code: 'docker run -d --cpus="1.5" --memory="512m" --memory-swap="512m" notes:latest\n\ndocker stats        # live usage\ndocker inspect --format="{{.HostConfig.Memory}}" notes'
      },
      {
        title: 'Read-only and capabilities',
        body: 'A container that only reads its filesystem is much harder to compromise, and dropping the Linux capabilities it does not need removes most of the ways an attacker could get out of it.',
        code: 'docker run -d --read-only --tmpfs /tmp --cap-drop=ALL notes:latest\n\ndocker inspect --format="{{.HostConfig.CapDrop}}" notes\n#   [ALL]'
      },
      {
        title: 'Logging',
        body: 'Everything a container writes to stdout and stderr is captured by the daemon and kept in a JSON file on the host. The driver decides where that goes, and `json-file` is the default with a size limit that is easy to forget.',
        code: 'docker logs web\ndocker logs --tail 100 web\ndocker logs -f --since 10m web\n\n# the log driver and the size limit\ndocker info | grep -i "logging driver"\ndocker inspect --format="{{.HostConfig.LogConfig}}" web'
      },
      {
        title: 'Resource usage at a glance',
        body: '`docker stats` shows the live CPU, memory, network and block usage of every running container. It is the quickest way to see which of several containers is the busy one.',
        code: 'docker stats\ndocker stats --no-stream   # one sample, for a script\n\ndocker system df -v'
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
      },
      {
        title: 'Running the container',
        body: 'A container that is going to be rebuilt and replaced needs a name, a port and a way to be told what to run. The three flags cover most of what a real deployment needs.',
        code: 'docker run -d \\\n  --name notes-api \\\n  -p 8080:8080 \\\n  -e DATABASE_URL=postgres://app@db:5432/notes \\\n  -e LOG_LEVEL=info \\\n  --restart unless-stopped \\\n  notes:1.4.0'
      },
      {
        title: 'The environment variables',
        body: 'The environment is where the configuration goes, and it is the reason the same image runs in staging and production. Passing them with `-e` is fine for one container; a file or a secret store is better for anything with more than a couple.',
        code: 'docker run -e LOG_LEVEL=info notes:1.4.0\n\n# from a file\ndocker run --env-file .env notes:1.4.0\n\n# and what it actually got\ndocker exec notes-api env | sort'
      },
      {
        title: 'The container that exits',
        body: 'A container that stops immediately has usually been given a command that finished. The exit code says what happened, and it is the first thing to look at.',
        code: 'docker ps -a\n#   STATUS    Exit 127\n\ndocker logs notes-api\ndocker inspect --format="{{.State.ExitCode}}" notes-api'
      },
      {
        title: 'The database and the migration',
        body: 'A new version of an application often needs the schema changed first. The migration is a separate step that runs before the new version starts, and it has to be safe to run while the old version is still serving.',
        code: '# a one-off task container against the same database\ndocker run --rm \\\n  --network notes-net \\\n  -e DATABASE_URL=postgres://app@db:5432/notes \\\n  notes:1.4.0 python -m notes.migrate\n\n# then roll the application'
      },
      {
        title: 'The order of the services',
        body: 'The database has to be ready before the application connects to it. A dependency in the compose file with a health condition makes that wait explicit, and without it the application starts and crashes until the database happens to be up.',
        code: 'services:\n  db:\n    image: postgres:16\n    healthcheck:\n      test: ["CMD-SHELL", "pg_isready -U postgres"]\n      interval: 5s\n      retries: 5\n  api:\n    build: .\n    depends_on:\n      db:\n        condition: service_healthy'
      },
      {
        title: 'The volumes',
        body: 'Two kinds of mount: a named volume for the database data that has to survive, and a bind mount for the source code during development. Mixing them up is why a developer loses the database every time they run `down`.',
        code: 'services:\n  db:\n    volumes:\n      - db-data:/var/lib/postgresql/data   # named, survives\n  api:\n    volumes:\n      - ./src:/app/src                    # bind, from the host\n\nvolumes:\n  db-data:'
      },
      {
        title: 'The logs in practice',
        body: 'The application writes to stdout and stderr, and the daemon captures both. Following the logs is how you see the application working, and it is the first thing to check when the container is up but not answering.',
        code: 'docker compose logs -f api\ndocker compose logs --tail=100 --timestamps api\n\n# the application should log to stdout, not to a file inside the container\n# a file inside the container is lost when it is replaced'
      },
      {
        title: 'The health check',
        body: 'A health check is a command the daemon runs inside the container. The unhealthy state does not stop the container by itself, but it tells the orchestrator not to send it traffic, and with a restart policy the container is restarted if it stays unhealthy.',
        code: 'services:\n  api:\n    build: .\n    healthcheck:\n      test: ["CMD", "curl", "-f", "http://localhost:8080/health"]\n      interval: 30s\n      timeout: 5s\n      retries: 3\n      start_period: 10s'
      },
      {
        title: 'The image tag',
        body: 'A tag is a pointer, and `latest` is a pointer that moves. A deployment that names a tag cannot say which bytes are running, so the tag is the version and the digest is the identity.',
        code: 'notes:1.4.0                     a name you chose\nnotes@sha256:9f2b...             the exact bytes\n\n# in a deployment, pin one of the two:\nimage: registry.example.com/notes@sha256:9f2b...'
      },
      {
        title: 'Pushing and pulling in a pipeline',
        body: 'The registry is the handoff point between the build and the deploy. The pipeline logs in, pushes the tagged image, and the deployment pulls exactly that tag — and the tag is derived from the commit, so it can be traced back.',
        code: 'docker login -u "$CI_USER" -p "$CI_TOKEN" registry.example.com\ndocker build -t registry.example.com/notes:$CI_COMMIT_SHA .\ndocker push registry.example.com/notes:$CI_COMMIT_SHA\n\n# the deploy pulls exactly that tag'
      },
      {
        title: 'The private registry',
        body: 'A private registry needs credentials, and those credentials are a secret. The registry login is stored in the daemon\'s configuration, which is why the token belongs in a secret store rather than in the Dockerfile.',
        code: 'docker login registry.example.com\ncat ~/.docker/config.json\n\n# in a cluster, the pull secret:\nkubectl create secret docker-registry regcred \\\n  --docker-server=registry.example.com \\\n  --docker-username=$USER --docker-password=$TOKEN'
      },
      {
        title: 'Tearing the stack down',
        body: 'The compose lifecycle has to be reversible. `down` stops and removes the containers, `down -v` also removes the volumes, and `--rm` on the run command removes the container as soon as it exits.',
        code: 'docker compose down\ndocker compose down -v       # also removes the volumes\ndocker compose down --rmi local   # also removes the built images\n\ndocker run --rm notes:1.4.0 echo hi   # removed when it exits'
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
      },
      {
        title: 'The objects and what each one is for',
        body: 'Almost every exercise in this chapter uses one of a dozen objects. Knowing which one you want is most of the skill: a Deployment for stateless servers, a StatefulSet for anything with an identity, a Job for work that finishes, a DaemonSet for one per node.',
        code: 'Deployment     stateless servers, scaled by the replicas field\nStatefulSet   servers with an identity: a database, a queue\nJob           work that runs to completion and then stops\nCronJob       a Job on a schedule\nDaemonSet    one pod on every node: a log shipper, a metrics agent\nService      a stable name in front of a set of pods\nConfigMap    settings\nSecret       credentials'
      },
      {
        title: 'The API server and the controllers',
        body: 'Everything you do goes through the API server, and it is the only thing that holds the state of the cluster. The controllers are loops that read what you declared, compare it with what exists, and act on the difference.',
        code: 'you  ->  API server  ->  stored in etcd\n                    ^\n                    |\n              controllers read the desired state\n              and reconcile the real state toward it'
      },
      {
        title: 'Reconciliation',
        body: 'A controller does not act once. It keeps comparing. If a pod dies, the controller notices the count is short and makes another. If you delete a pod by hand, it comes back, because the declaration still says it should exist.',
        code: 'desired: 3 replicas\nactual:  2 pods running\n\nthe controller creates one more\n\ndelete a pod by hand and it reappears'
      },
      {
        title: 'A pod is disposable',
        body: 'A pod is not a machine. It can be scheduled, rescheduled and deleted at any moment, and nothing outside it should depend on its address or on its filesystem surviving. A Deployment exists so that the set of pods can be replaced freely.',
        code: 'never:  point a client at a pod address\nnever:  keep state in a container filesystem\nalways: put the state in a database or a volume\nalways: reach the service, not the pod'
      },
      {
        title: 'Resource requests and limits',
        body: 'A request is what the scheduler reserves for the pod and what the pod is guaranteed. A limit is the ceiling. The scheduler uses requests to place pods, and the kubelet enforces limits — a container over its memory limit is killed, not slowed.',
        code: 'resources:\n  requests:\n    cpu: 100m\n    memory: 128Mi\n  limits:\n    cpu: 500m\n    memory: 512Mi\n\nrequests decide where it runs\nlimits decide what happens when it misbehaves'
      },
      {
        title: 'Probes',
        body: 'Three probes answer three different questions. A liveness probe asks whether to restart the container. A readiness probe asks whether to send traffic to it. A startup probe holds off the other two while a slow application starts.',
        code: 'livenessProbe:   is it wedged?      -> restart it\nreadinessProbe:  can it take traffic? -> take it out of the service\nstartupProbe:    has it started yet?  -> wait\n\nlivenessProbe:\n  httpGet: {path: /healthz, port: 8080}\n  initialDelaySeconds: 5\n  periodSeconds: 10'
      },
      {
        title: 'Choosing the right probe',
        body: 'A liveness probe that checks a dependency is a common mistake: when the dependency fails, every pod restarts, and the restarts make the dependency slower to recover. Liveness should check the process, not the world around it.',
        code: 'liveness  -> "is this process still working?"\nreadiness -> "can this process serve right now?"\n\nnever put a database check in the liveness probe'
      },
      {
        title: 'Jobs and CronJobs',
        body: 'A Job runs a pod until it succeeds, and retries it a set number of times. A CronJob creates Jobs on a schedule. The backoff limit is what stops a job that will never succeed from retrying forever.',
        code: 'apiVersion: batch/v1\nkind: Job\nmetadata:\n  name: migrate\nspec:\n  backoffLimit: 4\n  template:\n    spec:\n      restartPolicy: Never\n      containers:\n        - name: migrate\n          image: app:1.4.0\n          command: ["python", "migrate.py"]'
      },
      {
        title: 'Init containers',
        body: 'An init container runs to completion before the main containers start. It is how a job waits for a database, fetches a schema, or writes a config file that the application then reads.',
        code: 'spec:\n  initContainers:\n    - name: wait-for-db\n      image: busybox\n      command: ["sh", "-c", "until nc -z db 5432; do sleep 2; done"]\n  containers:\n    - name: app\n      image: app:1.4.0'
      },
      {
        title: 'StatefulSets',
        body: 'A StatefulSet gives each pod a stable name and a stable place in the volume list, so pod zero is always the same pod with the same disk. That is what a database or a broker needs and what a Deployment cannot give.',
        code: 'apiVersion: apps/v1\nkind: StatefulSet\nmetadata:\n  name: postgres\nspec:\n  serviceName: postgres\n  replicas: 3\n  volumeClaimTemplates:\n    - metadata: {name: data}\n      spec:\n        accessModes: ["ReadWriteOnce"]\n        resources: {requests: {storage: 10Gi}}'
      },
      {
        title: 'DaemonSets',
        body: 'A DaemonSet runs one pod on every node that matches its rules. It is how a log shipper, a network agent or a metrics collector gets onto every machine without being deployed by hand on each one.',
        code: 'apiVersion: apps/v1\nkind: DaemonSet\nmetadata:\n  name: log-agent\nspec:\n  selector:\n    matchLabels: {app: log-agent}\n  template:\n    metadata:\n      labels: {app: log-agent}\n    spec:\n      containers:\n        - name: agent\n          image: fluent-bit:3.0'
      },
      {
        title: 'Persistent volumes',
        body: 'A PersistentVolume is the storage, a PersistentVolumeClaim is the request for it, and a StorageClass says how storage is provisioned. The claim binds to the volume, and that binding is what lets a pod be moved to another node and keep its data.',
        code: 'kind: PersistentVolumeClaim\nmetadata:\n  name: data\nspec:\n  accessModes: ["ReadWriteOnce"]\n  storageClassName: standard\n  resources:\n    requests:\n      storage: 10Gi\n\nthe claim binds to a volume; the pod mounts the claim'
      },
      {
        title: 'Storage classes',
        body: 'A StorageClass describes a tier of storage: what it costs, how it is backed, whether it expands. The default class is what a claim gets when it does not name one, so changing the default changes what every new claim becomes.',
        code: 'kind: StorageClass\nmetadata:\n  name: fast\nprovisioner: ebs.csi.aws.com\nparameters:\n  type: gp3\nreclaimPolicy: Delete\nvolumeBindingMode: WaitForFirstConsumer'
      },
      {
        title: 'ConfigMaps',
        body: 'A ConfigMap holds settings that are not secret. It can be mounted as a file or exposed as environment variables, and the difference matters: environment variables are read once at start, files are read again when they change.',
        code: 'kubectl create configmap app-config \\\n  --from-literal=LOG_LEVEL=info \\\n  --from-file=nginx.conf=./nginx.conf\n\nenvFrom:\n  - configMapRef:\n      name: app-config'
      },
      {
        title: 'Secrets',
        body: 'A Secret holds credentials. By default it is only base64 encoded, which is encoding and not encryption, so it should be encrypted at rest and its access should be limited with RBAC.',
        code: 'kubectl create secret generic db-creds \\\n  --from-literal=username=app \\\n  --from-literal=password=...   # base64, not encrypted\n\n# enable encryption at rest for secrets in the cluster'
      },
      {
        title: 'Service accounts and RBAC',
        body: 'A pod runs as a service account, and RBAC decides what that account may do. The rule is a verb, a resource and a group, and the binding grants a set of rules to a set of subjects.',
        code: 'rules:\n  - apiGroups: [""]\n    resources: ["secrets"]\n    verbs: ["get"]\n\nroleRef:\n  kind: Role\n  name: secret-reader\nsubjects:\n  - kind: ServiceAccount\n    name: app'
      },
      {
        title: 'Namespaces',
        body: 'A namespace is a boundary inside one cluster: names do not collide across namespaces and a resource quota can be set per namespace. It is not a security boundary on its own — that is what RBAC and network policies are for.',
        code: 'kubectl create namespace payments\nkubectl get all -n payments\nkubectl quota create --hard pods=50 -n payments'
      },
      {
        title: 'Scheduling',
        body: 'The scheduler places each pod on a node that fits: the resources are there, the taints are tolerated, the affinity rules agree and the topology spread is satisfied. It is a constraint problem, not a preference.',
        code: 'nodeSelector:        a hard "must be on a node with this label"\naffinity:             a more expressive version of the same idea\ntaints and tolerations "this node is reserved, unless someone tolerates it"\ntopologySpreadConstraints "spread the pods out across zones"'
      },
      {
        title: 'Taints and tolerations',
        body: 'A taint marks a node as special; a toleration lets a pod stay anyway. Together they reserve a node for a workload — a GPU node, or the control plane — without having to change the node.',
        code: 'kubectl taint nodes gpu-01 gpu=true:NoSchedule\n\nspec:\n  tolerations:\n    - key: gpu\n      operator: Equal\n      value: "true"\n      effect: NoSchedule'
      },
      {
        title: 'Affinity',
        body: 'Node affinity says where a pod may run; pod affinity says what it should run near. The `required` form is a hard rule like a node selector; the `preferred` form is a hint the scheduler tries to honour.',
        code: 'affinity:\n  nodeAffinity:\n    requiredDuringSchedulingIgnoredDuringExecution:\n      nodeSelectorTerms:\n        - matchExpressions:\n            - key: disk\n              operator: In\n              values: ["ssd"]'
      },
      {
        title: 'Service types',
        body: 'Four types, and they differ in who does the routing. ClusterIP is inside the cluster. NodePort opens a port on every node. LoadBalancer asks the cloud for one. ExternalName is a DNS alias to somewhere else.',
        code: 'ClusterIP      an internal virtual address\nNodePort        the same port on every node\nLoadBalancer   a cloud load balancer in front\nExternalName   a DNS name pointing elsewhere\n\ntype: LoadBalancer'
      },
      {
        title: 'ClusterIP in practice',
        body: 'The kube-proxy watches the service and the endpoints and programs the routing on every node, so the same internal address works from any pod. A headless service drops the virtual address and returns the pod addresses directly, which is what a StatefulSet wants.',
        code: 'clusterIP: None    # headless: returns the pod addresses\n\nthe service selects pods by label\nthe endpoints are the pods that match'
      },
      {
        title: 'Ingress',
        body: 'An Ingress is a rule set that maps a host and a path to a service. The controller in front of the cluster watches the rules and does the routing, so an Ingress object on its own does nothing until a controller is installed.',
        code: 'spec:\n  rules:\n    - host: notes.example.com\n      http:\n        paths:\n          - path: /\n            pathType: Prefix\n            backend:\n              service:\n                name: notes\n                port: {number: 80}'
      },
      {
        title: 'Network policies',
        body: 'A network policy is a firewall for pods. A pod that is selected by any policy accepts only the traffic that policy allows; a pod that is selected by none accepts everything. That last rule is the one that surprises people.',
        code: 'kind: NetworkPolicy\nmetadata:\n  name: only-from-the-api\nspec:\n  podSelector:\n    matchLabels: {app: db}\n  policyTypes: ["Ingress"]\n  ingress:\n    - from:\n        - podSelector: {matchLabels: {app: api}}\n      ports:\n        - protocol: TCP\n          port: 5432'
      },
      {
        title: 'DNS inside the cluster',
        body: 'Every service gets a name in DNS: the service name, the fully qualified name with the namespace, and a short form that works inside the same namespace. The record points at the cluster IP for a normal service and at the pod addresses for a headless one.',
        code: 'notes             the same namespace\nnotes.payments    across namespaces\nnotes.payments.svc.cluster.local   fully qualified'
      },
      {
        title: 'Helm',
        body: 'Helm is a package manager for Kubernetes. A chart is a directory of templates plus values, and `helm install` renders the templates with the values and applies the result. The template language lets the same chart produce different manifests for different environments.',
        code: 'mychart/\n  Chart.yaml\n  values.yaml\n  templates/\n    deployment.yaml\n    service.yaml\n\nhelm install notes ./mychart -f values-prod.yaml'
      },
      {
        title: 'The chart values',
        body: 'Values are the variables of the chart. The defaults live in values.yaml, the overrides live in another file passed with `-f`, and the rendered output is what actually reaches the cluster.',
        code: '# values.yaml\nreplicaCount: 1\nimage:\n  repository: notes\n  tag: "1.4.0"\n\n# templates/deployment.yaml\nreplicas: {{ .Values.replicaCount }}\nimage: {{ .Values.image.repository }}:{{ .Values.image.tag }}'
      },
      {
        title: 'Chart templates',
        body: 'A template is Go text with a few pieces of syntax: a value, a pipeline, a condition and a range. The conditionals are what let one chart serve staging and production, and they are also what makes a chart hard to read when they get long.',
        code: '{{- if .Values.ingress.enabled }}\nkind: Ingress\n{{- end }}\n\n{{- range .Values.env }}\n- name: {{ .name }}\n  value: {{ .value | quote }}\n{{- end }}'
      },
      {
        title: 'The release lifecycle',
        body: 'A Helm release has a history. `upgrade` renders the new chart and applies it, `history` lists the revisions, and `rollback` returns to an earlier one. The revision number is the thing to quote when a release has gone wrong.',
        code: 'helm upgrade notes ./mychart -f values-prod.yaml\nhelm history notes\nhelm rollback notes 3\nhelm uninstall notes'
      },
      {
        title: 'Kustomize',
        body: 'Kustomize patches resources rather than templating them. A base holds the shared parts and an overlay holds the differences for one environment, and the result is plain YAML with no template language in it.',
        code: 'base/          the shared deployment\noverlays/\n  staging/     patches and a namePrefix\n  production/  patches and a namePrefix\n\nkustomize build overlays/production'
      },
      {
        title: 'Kustomize overlays',
        body: 'An overlay says what is different: the replicas, the image tag, the resource limits, the namespace. Everything not mentioned stays as the base has it, which is what makes the base the thing that is reviewed.',
        code: 'apiVersion: kustomize.config.k8s.io/v1beta1\nkind: Kustomization\nnamespace: production\nresources:\n  - ../../base\npatches:\n  - path: replicas.yaml'
      },
      {
        title: 'Autoscaling',
        body: 'The horizontal autoscaler scales a deployment on a metric, usually CPU use. It needs the metrics server in the cluster, and it only reacts after the metric has been above the target for a window — so it is always a little late.',
        code: 'kubectl autoscale deployment notes --min=3 --max=20 --cpu-percent=70\n\nthe target is a percentage of the request, not of the machine'
      },
      {
        title: 'Scaling on a custom metric',
        body: 'KEDA scales on queue depth or on a Prometheus metric rather than on CPU, which is what a queue consumer actually needs. It reads the metric, keeps a scaled object between zero and a maximum, and scales to zero when there is nothing to do.',
        code: 'apiVersion: kestra.io/v1alpha1\nkind: ScaledObject\nspec:\n  minReplicaCount: 0\n  maxReplicaCount: 50\n  triggers:\n    - type: prometheus\n      metadata:\n        query: "sum(queue_depth)"'
      },
      {
        title: 'The vertical autoscaler',
        body: 'The vertical autoscaler looks at the requests a pod has and recommends better ones, and it can apply them by restarting the pod. It is the answer to a pod that is permanently right at its limit, because the limit is what makes it slow.',
        code: 'kubectl describe vpa notes\n\nRecommendations:\n  target:\n    cpu: 250m      # was 100m\n    memory: 384Mi   # was 128Mi'
      },
      {
        title: 'Debugging a distroless container',
        body: 'A distroless image has no shell and no package manager, so `kubectl exec` fails with an error that looks like the container is broken. The way in is a temporary container that shares the pod\'s namespaces.',
        code: 'kubectl debug -it notes-7d9f8c-abcde --image=busybox --target=notes\n\nkubectl debug --copy-to notes-debug --image=nicolaka/netshoot'
      },
      {
        title: 'Reading the events',
        body: 'The events are the cluster telling you what it tried and what happened. They are the first thing to read when a pod will not start, because the reason is almost always in the last few lines.',
        code: 'kubectl get events --sort-by=.lastTimestamp\nkubectl describe pod notes-7d9f8c-abcde\n\nFailedScheduling   no nodes match the node selector\nFailedMount        the volume was not found\nBackOff            the container keeps crashing'
      },
      {
        title: 'A troubleshooting order',
        body: 'When something is broken, work outside in: the deployment, the pods, the events, the logs of the previous container, and only then inside the container. The order saves time because the outer layers explain the inner ones.',
        code: 'kubectl get deployment notes\nkubectl get pods -l app=notes\nkubectl describe pod <pod>\nkubectl logs <pod> --previous\nkubectl exec -it <pod> -- sh'
      },
      {
        title: 'The previous container',
        body: 'When a container restarts, the log of the crashed one is still there. `--previous` reads it, and it is usually where the reason for the crash actually is.',
        code: 'kubectl logs <pod> --previous\nkubectl get pod <pod> -o jsonpath=\'{.status.containerStatuses[0].lastState.terminated.reason}\''
      },
      {
        title: 'The control plane',
        body: 'The control plane is an API server, a scheduler, a controller manager and etcd. In a managed cluster the provider runs them; in a self-managed one you build them, and that is what "Kubernetes the hard way" is.',
        code: 'kube-apiserver    the only way in\nkube-controller-manager\nkube-scheduler\netcd              where the state lives'
      },
      {
        title: 'Building the cluster by hand',
        body: 'A hand-built cluster is: certificates for the API server and the nodes, an etcd cluster, a control plane, the workers joining with a token, and the pod network routes. Every piece is the same in principle and different in detail, which is why it is a good exercise.',
        code: 'ca and certificates   the identity of every component\netcd                 three members, a quorum of two\ncontrol plane         apiserver, scheduler, controller\nworkers              kubelet, kube-proxy, container runtime\npod network          the CNI plugin and the routes'
      },
      {
        title: 'The pod network',
        body: 'Every pod gets an address from a range that does not overlap with the node addresses, and the routes have to be in place so the traffic arrives. A CNI plugin does the addressing; the routes are the part that is usually hand-written.',
        code: 'node   10.0.1.10/24\npods   10.244.1.0/24\n\nthe node needs a route for 10.244.1.0/24\nor the pods on other nodes are unreachable'
      },
      {
        title: 'Testing the cluster',
        body: 'A smoke test is the shortest thing that proves the cluster works: a pod that starts, a service that answers, a rollout that completes. Write it once and run it after every change to the cluster.',
        code: 'kubectl run smoke --image=nginx --restart=Never\nkubectl get pod smoke -o wide\nkubectl expose pod smoke --port=80 --target-port=80\nkubectl run check --rm -it --image=curlimages/curl -- curl smoke'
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
      },
      {
        title: 'ConfigMaps from a file',
        body: 'A ConfigMap can be created from a file, from a directory of files, or from literal key and value pairs. Creating it from a file is the usual way to get a whole config file into the cluster without pasting it into a manifest.',
        code: 'kubectl create configmap app-config --from-file=app.properties\nkubectl create configmap app-config --from-file=app.properties=./config/app.properties\nkubectl create configmap app-config --from-literal=LOG_LEVEL=debug\n\nkubectl get configmap app-config -o yaml'
      },
      {
        title: 'Mounting a ConfigMap as a file',
        body: 'A ConfigMap mounted as a volume appears as files in a directory, one per key. The files update when the ConfigMap changes, which is the reason to mount rather than use environment variables.',
        code: 'volumes:\n  - name: config\n    configMap:\n      name: notes-config\nvolumeMounts:\n  - name: config\n    mountPath: /etc/notes\n    readOnly: true\n\n# inside the pod:\n#   /etc/notes/LOG_LEVEL\n#   /etc/notes/PORT'
      },
      {
        title: 'The subPath trick',
        body: 'Mounting a single key from a ConfigMap into a single file uses `subPath`. It does not update when the ConfigMap changes, because the file is a link to one key rather than a view of the whole thing.',
        code: 'volumeMounts:\n  - name: config\n    mountPath: /etc/notes/app.properties\n    subPath: app.properties\n    readOnly: true\n\n# the file will NOT change when the ConfigMap is updated'
      },
      {
        title: 'Environment variables from a ConfigMap',
        body: 'The `envFrom` form imports every key in the ConfigMap as an environment variable. The explicit `env` form imports one key and lets you rename it, which is what you want when the key name is not a valid variable name.',
        code: 'envFrom:\n  - configMapRef:\n      name: notes-config\n\nenv:\n  - name: LOG_LEVEL\n    valueFrom:\n      configMapKeyRef:\n        name: notes-config\n        key: LOG_LEVEL'
      },
      {
        title: 'Why environment variables do not update',
        body: 'Environment variables are set when the container starts and never change afterwards. A pod whose ConfigMap changed still has the old value until it is restarted, and that is the reason to mount as a file instead.',
        code: 'kubectl patch configmap notes-config -p \'{"data":{"LOG_LEVEL":"debug"}}\'\n\nkubectl set env deployment/notes LOG_LEVEL=debug\n#   ^ this is the way to make the change take effect'
      },
      {
        title: 'Secrets from files',
        body: 'A secret can be built from a file, which avoids putting the value on the command line where it ends up in the shell history and the process list. The `--from-file` form reads the content as the value.',
        code: 'echo -n "s3cr3t" > password.txt\nkubectl create secret generic db-credentials \\\n  --from-file=password=password.txt\n\nrm password.txt'
      },
      {
        title: 'Secret types',
        body: 'A secret has a type, and the type tells Kubernetes how to interpret it. `Opaque` is the default, `kubernetes.io/tls` holds a certificate and its key, and `kubernetes.io/dockerconfigjson` holds a registry login.',
        code: 'kubectl get secret db-credentials -o jsonpath="{.type}"\n#   Opaque\n\nkubectl create secret tls notes-tls \\\n  --cert=tls.crt --key=tls.key\n\nkubectl create secret docker-registry regcred \\\n  --docker-server=registry.example.com \\\n  --docker-username=$USER --docker-password=$PASS'
      },
      {
        title: 'The service account token',
        body: 'A secret of type `kubernetes.io/service-account-token` is created for every service account, and it holds the token that pod uses to talk to the API server. Mounting it is how a pod authenticates.',
        code: 'kubectl get secrets -n default\n#   default-token-xxxxx   kubernetes.io/service-account-token\n\nkubectl create serviceaccount notes-sa\nkubectl patch deployment notes -p \'{"spec":{"serviceAccountName":"notes-sa"}}\''
      },
      {
        title: 'External secret stores',
        body: 'An External Secrets Operator reads a secret from a vault or a cloud secret manager and writes it into the cluster as a Kubernetes Secret. The Secret in the cluster is then just a copy, refreshed on a schedule.',
        code: 'apiVersion: external-secrets.io/v1beta1\nkind: ExternalSecret\nmetadata:\n  name: db-credentials\nspec:\n  refreshInterval: 1h\n  secretStoreRef:\n    name: vault-backend\n    kind: ClusterSecretStore\n  target:\n    name: db-credentials\n  data:\n    - secretKey: password\n      remoteRef:\n        key: prod/db\n        property: password'
      },
      {
        title: 'Sealing a secret',
        body: 'Sealing encrypts the secret values before they go into git, and the cluster decrypts them on the way in. The controller needs a public key to seal and a private key to unseal, and only the cluster ever holds the private one.',
        code: 'kubeseal --controller-name sealed-secrets --controller-namespace kube-system \\\n  --format yaml < secret.yaml > secret-sealed.yaml\n\nkubectl apply -f secret-sealed.yaml'
      },
      {
        title: 'Downloading the whole config',
        body: 'The kubectl configuration file holds the cluster address, the certificates and the credentials for every context. It is the one file that grants access to everything, and it belongs outside the repository.',
        code: 'kubectl config view\nkubectl config get-contexts\nkubectl config use-context practice\nkubectl config set-context practice --namespace=payments\n\n# and the file itself\nls ~/.kube/config && chmod 600 ~/.kube/config'
      },
      {
        title: 'Commands and arguments',
        body: 'The command overrides the image entrypoint and the arguments are appended to it. Getting the two the wrong way round is the usual reason a container starts and immediately exits.',
        code: 'spec:\n  containers:\n    - name: notes\n      image: notes:1.4.0\n      command: ["python"]      # replaces ENTRYPOINT\n      args: ["-m", "app"]       # replaces CMD\n\n# image says ENTRYPOINT ["python"] CMD ["-m", "app"]\n# with command+args -> python -m app\n# with only args    -> python -m app --port 9000'
      },
      {
        title: 'Environment variables in the pod',
        body: 'A pod has plain environment variables and ones that come from a field, which is how the downward API exposes the pod\'s own name and namespace to the application inside it.',
        code: 'env:\n  - name: POD_NAME\n    valueFrom:\n      fieldRef:\n        fieldPath: metadata.name\n  - name: POD_NAMESPACE\n    valueFrom:\n      fieldRef:\n        fieldPath: metadata.namespace\n  - name: NODE_NAME\n    valueFrom:\n      fieldRef:\n        fieldPath: spec.nodeName'
      },
      {
        title: 'The security context',
        body: 'The security context says which user the container runs as and what the process may do. Running as a non-root user and dropping the capabilities is the difference between a container that is contained and one that is not.',
        code: 'securityContext:\n  runAsNonRoot: true\n  runAsUser: 1000\n  fsGroup: 2000\n  seccompProfile:\n    type: RuntimeDefault\n\n# per container:\nsecurityContext:\n  allowPrivilegeEscalation: false\n  readOnlyRootFilesystem: true\n  capabilities:\n    drop: ["ALL"]'
      },
      {
        title: 'Reading the effective configuration',
        body: 'The manifest is what you asked for; the pod spec is what the cluster resolved it to. When defaults are involved, the second is the one that is running, and `kubectl get --show-labels` and the live pod spec are how you check.',
        code: 'kubectl get pod notes -o yaml | sed -n "/^spec:/,/^status:/p"\n\n# what the container actually sees\nkubectl exec notes -- env | sort\nkubectl exec notes -- cat /proc/1/cmdline | tr "\\0" " "'
      },
      {
        title: 'Changing configuration without a redeploy',
        body: 'A ConfigMap change is picked up by mounted pods, but only after a delay and only for mounted ones. A rollout restart forces every pod to be recreated, which picks up the new values immediately and is the blunt but reliable way.',
        code: 'kubectl patch configmap notes-config -p \'{"data":{"LOG_LEVEL":"warn"}}\'\n\nkubectl rollout restart deployment/notes\nkubectl rollout status deployment/notes'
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
      },
      {
        title: 'Why namespaces are a weak boundary',
        body: 'A namespace splits names and quotas, but it does not isolate the network and it does not isolate the nodes. Two namespaces on the same cluster share the kernel, so a namespace is an organisational boundary rather than a security one.',
        code: 'kubectl get networkpolicy --all-namespaces\n#   only the namespaces that have policies show up\n\n# namespaces with no policy accept traffic from everywhere'
      },
      {
        title: 'The label key format',
        body: 'A label key is an optional DNS prefix and a name, and the name is limited to 63 characters. Values may be empty but are limited the same way. The format rule is why `app.kubernetes.io/name` is legal and `app name` is not.',
        code: 'kubectl label pod notes app.kubernetes.io/name=notes app.kubernetes.io/part-of=imon\n\nkubectl get pods -l app.kubernetes.io/part-of=imon\nkubectl get pods -l "app.kubernetes.io/name in (notes,api)"'
      },
      {
        title: 'Set-based selectors',
        body: 'A selector can match on sets rather than one exact value. `in`, `notin` and `exists` are the three that matter, and they are what lets a service or a policy select a group of pods by one label.',
        code: 'selector:\n  matchExpressions:\n    - key: tier\n      operator: In\n      values: ["backend", "cache"]\n    - key: track\n      operator: Exists\n\nkubectl get pods -l "tier in (backend,cache)"\nkubectl get pods -l "!track"'
      },
      {
        title: 'Labels on pods and on selectors',
        body: 'The selector on a Deployment is immutable, because changing it would orphan every pod the Deployment owns. To change which pods it selects you have to delete the Deployment and create a new one, which is why the labels are chosen carefully the first time.',
        code: 'kubectl patch deployment notes -p \'{"spec":{"selector":{"matchLabels":{"app":"notes-v2"}}}}\'\n#   Error: spec.selector: Invalid value: field is immutable\n\nkubectl delete deployment notes'
      },
      {
        title: 'Annotations',
        body: 'An annotation is the same key and value shape as a label but it is not used for selection. It is where anything that does not fit the label rules goes: a description, a change ticket, or a configuration setting for a controller.',
        code: 'kubectl annotate deployment notes \\\n  deployment.kubernetes.io/revision="42" \\\n  example.com/owner="payments-team"\n\nkubectl get deployment notes -o jsonpath="{.metadata.annotations}"'
      },
      {
        title: 'Resource quotas',
        body: 'A quota caps the resources a namespace may use and the number of objects it may create. It is checked when objects are created, so a namespace at its quota refuses new deployments rather than degrading.',
        code: 'kubectl describe quota -n practice\n#   Name          requests.cpu    requests.memory    pods\n#   practice-quota  3/4            5Gi/8Gi           14/20\n\nkubectl get quota -n practice'
      },
      {
        title: 'Limit ranges',
        body: 'A limit range puts defaults on objects that do not specify their own. It is what stops a pod from being created with no memory limit at all, which is the failure mode that takes down a whole node.',
        code: 'apiVersion: v1\nkind: LimitRange\nmetadata:\n  name: practice-limits\n  namespace: practice\nspec:\n  limits:\n    - type: Container\n      default:\n        cpu: "500m"\n        memory: "512Mi"\n      defaultRequest:\n        cpu: "100m"\n        memory: "128Mi"'
      },
      {
        title: 'The service account token automount',
        body: 'Every pod gets a service account and, by default, the token for it is mounted into the container. Turning that off is the right thing to do for a pod that never talks to the API server, because it removes a credential from the container entirely.',
        code: 'spec:\n  automountServiceAccountToken: false\n\n# or per service account\nkubectl patch serviceaccount notes-sa \\\n  -p \'{"automountServiceAccountToken": false}\''
      },
      {
        title: 'The RoleBinding',
        body: 'A Role says what may be done; a RoleBinding says who may do it. The two are separate on purpose, so a role can be reused and the binding can be changed when the team changes.',
        code: 'apiVersion: rbac.authorization.k8s.io/v1\nkind: RoleBinding\nmetadata:\n  name: notes-reader-binding\n  namespace: practice\nsubjects:\n  - kind: ServiceAccount\n    name: notes-sa\n    namespace: practice\nroleRef:\n  kind: Role\n  name: notes-reader\n  apiGroup: rbac.authorization.k8s.io'
      },
      {
        title: 'A ClusterRole and a ClusterRoleBinding',
        body: 'A ClusterRole can be bound inside a namespace, in which case it only applies there. Binding it at cluster level applies it everywhere, which is how the built-in `view` and `edit` roles are shared.',
        code: 'kubectl create clusterrolebinding notes-readers \\\n  --clusterrole=view \\\n  --serviceaccount=practice:notes-sa\n\n# and the same role, bound narrowly:\nkubectl create rolebinding notes-readers \\\n  --role=view \\\n  --serviceaccount=practice:notes-sa \\\n  --namespace=practice'
      },
      {
        title: 'Checking what an identity may do',
        body: 'The permission check is `kubectl auth can-i`, which asks the API server the question directly rather than reading the rules by eye. It is the fastest way to find out why a pod is getting a forbidden error.',
        code: 'kubectl auth can-i list pods --as=system:serviceaccount:practice:notes-sa -n practice\n#   yes\n\nkubectl auth can-i delete deployments --as=system:serviceaccount:practice:notes-sa -n practice\n#   no'
      },
      {
        title: 'Namespaces as a default',
        body: 'A context can carry a default namespace, which means every command without `-n` uses it. It saves a lot of typing and it removes a whole class of "I created it in the wrong place" mistakes.',
        code: 'kubectl config set-context practice --namespace=payments\nkubectl config current-context\n\nkubectl get pods     # in payments, because the context says so'
      },
      {
        title: 'Cross-namespace access',
        body: 'A namespace-scoped Role cannot reach another namespace, by design. When a service in one namespace needs to read a resource in another, the binding has to be made in the other namespace, and that is the moment to think about whether it should be.',
        code: 'kubectl create rolebinding cross-ns \\\n  --role=view \\\n  --serviceaccount=payments:notes-sa \\\n  --namespace=shared'
      },
      {
        title: 'What a namespace does not stop',
        body: 'A pod in one namespace can reach a pod in another unless a network policy says otherwise, and it can use the node resources of any node it lands on. Namespaces and network policies are two halves of the same boundary and both are needed.',
        code: 'kubectl run probe --rm -it --image=curlimages/curl -- curl http://other-ns-svc:8080\n#   succeeds unless a network policy blocks it'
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
      },
      {
        title: 'The two phases of scheduling',
        body: 'The scheduler runs in two passes. The first filters out the nodes that cannot run the pod at all, and the second scores the ones that are left. A pod with no node after filtering stays pending and the reason is reported.',
        code: 'kubectl get pods -o wide\n#   NODE column empty  -> still pending\n\nkubectl describe pod notes | grep -A2 FailedScheduling\n#   0/4 nodes are available: 1 Insufficient cpu, 2 node(s) had untolerated taint {gpu: true}, 1 node(s) didn\'t match Pod\'s node affinity/selector.'
      },
      {
        title: 'The built-in node labels',
        body: 'Every node carries labels that describe it: which zone and region it is in, the instance type, the operating system and the architecture. The architecture label is the one that matters most, because a pod built for one architecture cannot run on the other.',
        code: 'kubectl get nodes --show-labels\n\nkubernetes.io/arch=amd64\nkubernetes.io/os=linux\nnode.kubernetes.io/instance-type=m5.large\ntopology.kubernetes.io/zone=us-east-1a\ntopology.kubernetes.io/region=us-east-1'
      },
      {
        title: 'Required and preferred affinity',
        body: 'Required affinity is a hard rule like a node selector but more expressive. Preferred affinity is a score: the scheduler adds to the node\'s rating if the preference matches and ignores it if it does not.',
        code: 'affinity:\n  nodeAffinity:\n    requiredDuringSchedulingIgnoredDuringExecution:\n      nodeSelectorTerms:\n        - matchExpressions:\n            - key: kubernetes.io/arch\n              operator: In\n              values: ["arm64"]\n    preferredDuringSchedulingIgnoredDuringExecution:\n      - weight: 100\n        preference:\n          matchExpressions:\n            - key: node.kubernetes.io/instance-type\n              operator: In\n              values: ["m6g.large"]'
      },
      {
        title: 'Pod affinity and anti-affinity',
        body: 'Node affinity decides which node a pod goes on. Pod affinity decides which node a pod goes on relative to other pods, and pod anti-affinity keeps two pods apart — the rule that spreads a service across nodes.',
        code: 'affinity:\n  podAntiAffinity:\n    requiredDuringSchedulingIgnoredDuringExecution:\n      - labelSelector:\n          matchLabels:\n            app: notes\n        topologyKey: kubernetes.io/hostname\n        namespaces: ["production"]'
      },
      {
        title: 'The three taint effects',
        body: 'A taint has an effect that decides what happens to a pod that does not tolerate it. `NoSchedule` keeps it off and leaves it pending, `PreferNoSchedule` is a soft hint the scheduler tries to honour, and `NoExecute` evicts the pod that is already there.',
        code: 'kubectl taint nodes node-1 dedicated=notes:NoSchedule\nkubectl taint nodes node-1 maintenance=true:NoExecute\nkubectl taint nodes node-1 slow=true:PreferNoSchedule\n\nkubectl get nodes -o custom-columns=NAME:.metadata.name,TAINTS:.spec.taints'
      },
      {
        title: 'Evicting a workload for maintenance',
        body: 'A `NoExecute` taint drains the node: the pods that do not tolerate it are evicted, and the controllers make new ones somewhere else. The drain command does the same thing on purpose before a node is taken down for maintenance.',
        code: 'kubectl drain node-1 --ignore-daemonsets --delete-emptydir-data\n\nkubectl taint nodes node-1 dedicated=notes:NoSchedule\nkubectl get pods -o wide   # the pods moved'
      },
      {
        title: 'Tolerating a taint',
        body: 'A toleration matches a taint by key, value and effect. A toleration with no effect matches all effects of that key, and `operator: Exists` with no value tolerates any value of that key — which is the broad form to use carefully.',
        code: 'tolerations:\n  - key: dedicated\n    operator: Equal\n    value: notes\n    effect: NoSchedule\n  - key: node.kubernetes.io/unreachable\n    operator: Exists\n    effect: NoExecute\n    tolerationSeconds: 60'
      },
      {
        title: 'The scheduler name',
        body: 'A pod can ask for a scheduler other than the default one by naming it in `spec.schedulerName`. That is how a second scheduler is added to a cluster without replacing the first.',
        code: 'spec:\n  schedulerName: custom-scheduler\n\n# the default is usually:\n#   schedulerName: default-scheduler'
      },
      {
        title: 'Priority and preemption',
        body: 'A pod with a high priority can take the place of a lower-priority pod on a node, evicting it. Priorities are namespaced and the system has its own set for the control plane, so a pod that evicts everything is a serious thing to have in a cluster.',
        code: 'apiVersion: scheduling.k8s.io/v1\nkind: PriorityClass\nmetadata:\n  name: high-priority\nvalue: 100000\npreemptionPolicy: PreemptLowerPriority\n\nkubectl get pods -o custom-columns=NAME:.metadata.name,PRIORITY:.spec.priorityClassName'
      },
      {
        title: 'The scheduler configuration',
        body: 'The scheduler reads a configuration file for the plugin list and the scoring weights. Changing it changes which node gets picked among the ones that all fit, and it is the tuning knob behind balancing a heterogeneous cluster.',
        code: 'apiVersion: kubescheduler.config.k8s.io/v1\nkind: KubeSchedulerConfiguration\nprofiles:\n  - schedulerName: default-scheduler\n    plugins:\n      score:\n        enabled:\n          - name: NodeResourcesFit\n            weight: 2\n          - name: ImageLocality\n            weight: 1'
      },
      {
        title: 'Reading the scheduler log',
        body: 'The scheduler logs every decision at a high verbosity, and it names the plugins that scored each node. Turning the verbosity up is how you find out why a pod went where it did.',
        code: 'kubectl logs -n kube-system kube-scheduler-1 --tail=100\n\n# with more detail\nkubectl logs -n kube-system kube-scheduler-1 --since=1h | grep "notes"'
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
      },
      {
        title: 'The name in the manifest',
        body: 'Every object needs a name and a namespace. The name identifies the object inside its namespace, so `notes` in `default` and `notes` in `practice` are two different things. Most commands take both, separated by a slash.',
        code: 'apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: notes\n  namespace: practice\n  labels:\n    app: notes\n\n# the same object, named three ways\nkubectl get deployment notes -n practice\nkubectl get deployment practice/notes\nkubectl get deployment notes --namespace practice'
      },
      {
        title: 'The desired state and the observed state',
        body: 'A manifest is a claim about what should exist. The cluster compares that claim with what it observes, and the gap is what the controllers work to close. A deployment with three replicas and one ready pod has a gap of two.',
        code: 'kubectl get deployment notes\n# READY   UP-TO-DATE   AVAILABLE   AGE\n# 1/3     3            1           5m\n\nkubectl describe deployment notes\n#   Replicas: 3 desired | 1 updated | 1 total | 1 available | 0 unavailable'
      },
      {
        title: 'Reading a pod condition',
        body: 'A pod carries a list of conditions, each of them saying yes or no. The ones that matter are Ready, Initialized, ContainersReady and PodScheduled, and each has a reason and a message when the answer is no.',
        code: 'kubectl get pod notes-7d9f8c-abcde -o jsonpath="{.status.conditions}"\n\nkubectl describe pod notes-7d9f8c-abcde | grep -A5 Conditions\n#   Type:           Ready\n#   Status:         False\n#   Reason:         ContainersNotReady\n#   Message:        containers with unready status: [notes]'
      },
      {
        title: 'A pod that is pending',
        body: 'Pending means the pod exists but has not been scheduled or its containers are not running yet. The reason is always in the events, and it is usually one of four things: no node fits, the image will not pull, the volume will not bind, or the container is still starting.',
        code: 'kubectl describe pod notes-7d9f8c-abcde | sed -n "/Events:/,$ p"\n#   Warning  FailedScheduling  default-scheduler  0/3 nodes are available: 3 Insufficient cpu.\n#   Warning  Failed           kubelet            Failed to pull image "notes:1.4.0"'
      },
      {
        title: 'A pod that is running but not ready',
        body: 'Running means the container process is up. Ready means it should be sent traffic. A pod that runs but never becomes ready is usually waiting on a readiness probe, a secret that has not arrived, or a dependency that is not up yet.',
        code: 'kubectl get pods\n# NAME                    READY   STATUS    RESTARTS   AGE\n# notes-7d9f8c-abcde      0/1     Running   0          2m\n\nkubectl describe pod notes-7d9f8c-abcde | grep -i readiness\n#   Readiness probe failed: HTTP probe failed with statuscode: 503'
      },
      {
        title: 'A pod that keeps restarting',
        body: 'A container that exits with an error is restarted by the kubelet under the pod\'s restart policy. The restart count climbs, the back-off time between attempts grows, and the previous logs are still there to read.',
        code: 'kubectl get pods\n# NAME                    READY   STATUS             RESTARTS   AGE\n# notes-7d9f8c-abcde      0/1     CrashLoopBackOff   5          4m\n\nkubectl logs notes-7d9f8c-abcde --previous\nkubectl logs notes-7d9f8c-abcde --tail=20'
      },
      {
        title: 'The exit code',
        body: 'The exit code is the number the process returned, and it is the fastest clue about why a container stopped. Zero is success, one is usually a generic application error, and 137 is the one that means killed.',
        code: 'kubectl logs notes-7d9f8c-abcde --previous\n#   Error: listen tcp :8080: bind: address already in use\n\n# 137 = 128 + 9 = killed by SIGKILL, usually the OOM killer\nkubectl describe pod notes-7d9f8c-abcde | grep -i -A3 "last state"\n#   Reason:  Error\n#   Exit Code: 137'
      },
      {
        title: 'The three restart policies',
        body: 'A pod\'s restart policy decides what happens when a container exits. `Always` restarts it, `OnFailure` restarts it only on an error, and `Never` leaves it alone. A Deployment pod always uses `Always`; a Job uses `OnFailure` or `Never`.',
        code: 'spec:\n  restartPolicy: Always   # Deployments and StatefulSets\n  # restartPolicy: OnFailure  # Jobs\n  # restartPolicy: Never     # Jobs that must not retry\n\nkubectl get pod notes -o jsonpath="{.spec.restartPolicy}"'
      },
      {
        title: 'Why a Deployment never fully settles',
        body: 'If old pods linger in `Terminating`, something is holding the finalizer or the node is unreachable. A pod in `Terminating` for more than a minute is worth looking at, because it usually means a stuck volume mount.',
        code: 'kubectl get pods\n# NAME                    READY   STATUS     AGE\n# notes-7d9f8c-abcde      0/1     Terminating  12m\n\nkubectl get pod notes-7d9f8c-abcde -o jsonpath="{.metadata.finalizers}"\nkubectl describe pod notes-7d9f8c-abcde | grep -i -A3 "finalizers"'
      },
      {
        title: 'How a rollout actually happens',
        body: 'A rolling update creates new pods, waits for them to become ready, and only then removes old ones. The two knobs are the maximum surge and the maximum unavailable, and together they decide how much of the service is replaced at once.',
        code: 'spec:\n  strategy:\n    type: RollingUpdate\n    rollingUpdate:\n      maxSurge: 1        # at most 1 extra pod above the desired count\n      maxUnavailable: 0  # never drop below the desired count\n\nkubectl rollout status deployment/notes'
      },
      {
        title: 'Pausing and resuming a rollout',
        body: 'A rollout can be paused partway through, which is how you inspect a half-finished change before it goes any further. Resuming lets the controller carry on from where it stopped.',
        code: 'kubectl rollout pause deployment/notes\nkubectl get pods\n#   old pod   1/1 Running\n#   new pod   1/1 Running     <- both are serving\n\nkubectl rollout resume deployment/notes\nkubectl rollout undo deployment/notes'
      },
      {
        title: 'The revision history',
        body: 'Each change to a Deployment\'s pod template creates a revision. The history shows which revision is live, which was live before, and what changed — which is often the fastest way to find the commit that broke things.',
        code: 'kubectl rollout history deployment/notes\n# REVISION  CHANGE-CAUSE\n# 3         image updated to notes:1.5.0\n# 2         <none>\n# 1         <none>\n\nkubectl rollout history deployment/notes --revision=3'
      },
      {
        title: 'A failed rollout',
        body: 'When new pods never become ready, the rollout stalls with the old pods still serving. The progress deadline is how long it waits before calling the deployment failed, and the events say whether the image was pulled at all.',
        code: 'kubectl describe deployment notes | sed -n "/Events:/,$ p"\n#   Normal   ScalingReplicaSet  deployment-controller  Scaled up replica set notes-6c9 to 1\n#   Warning  ProgressDeadlineExceeded  deployment-controller  ReplicaSet "notes-6c9" has timed out progressing.\n\nkubectl rollout undo deployment/notes'
      },
      {
        title: 'Scaling by hand',
        body: 'A Deployment holds the replica count in its spec, so scaling it changes the spec and the controller does the rest. A change made by hand is reverted the next time anybody applies a manifest, which is why a scaling change should go through the manifest.',
        code: 'kubectl scale deployment/notes --replicas=3\nkubectl get deployment notes\n\n# and in the manifest, so it survives the next apply:\n# spec:\n#   replicas: 3'
      },
      {
        title: 'The ReplicaSet underneath',
        body: 'A ReplicaSet owns pods and keeps a count, and it is what a Deployment is built on. A pod with no owner is not managed by anything, so it survives a Deployment rollout — which is how you notice a stray pod left behind by an old lab.',
        code: 'kubectl get rs\n# NAME                   DESIRED   CURRENT   READY   AGE\n# notes-6c9              3         3        3       5m\n\n# who owns a pod?\nkubectl get pod notes-7d9f8c-abcde -o jsonpath="{.metadata.ownerReferences}"\n\n# an ownerless pod\nkubectl get pods --field-selector=status.phase=Running'
      },
      {
        title: 'Deleting a workload',
        body: 'Deleting a Deployment cascades: the ReplicaSet goes, then the pods. Deleting a pod directly does not — the ReplicaSet just makes another one, because the desired count has not changed.',
        code: 'kubectl delete deployment notes\nkubectl get pods -l app=notes   # eventually empty\n\n# deleting one pod of three:\nkubectl delete pod notes-7d9f8c-abcde\n#   a new pod appears, because the ReplicaSet wants three'
      },
      {
        title: 'A deployment with zero replicas',
        body: 'Scaling to zero takes the service out of service without deleting anything. It is the cheapest way to stop a workload that should not be running, and it keeps the object and its history in place.',
        code: 'kubectl scale deployment/notes --replicas=0\nkubectl get deployment notes\n#   0/0   0   0\n\n# back again\nkubectl scale deployment/notes --replicas=2'
      },
      {
        title: 'Watching things change',
        body: 'A watch streams the changes instead of giving you one snapshot. It is the fastest way to see what a rollout is doing without polling, and `kubectl get --watch` is the same thing for a single resource.',
        code: 'kubectl get pods --watch\n\nkubectl get deployment notes -w\n\n# and the newer form, which also shows the reason\nkubectl get events -w --field-selector involvedObject.name=notes'
      },
      {
        title: 'Editing a running workload',
        body: 'Editing a Deployment in place changes the pod template, which starts a rollout. It is quick and it is not recorded anywhere, so the change disappears the next time the manifest is applied — which is how a live cluster drifts from its source.',
        code: 'kubectl edit deployment notes\n#   change the image, save\n#   a rollout starts\n\nkubectl rollout undo deployment/notes   # back to the manifest'
      },
      {
        title: 'Applying a manifest',
        body: '`apply` compares the manifest with what is stored and changes what differs. `create` fails if the object already exists. Apply is idempotent, so running it twice changes nothing the second time.',
        code: 'kubectl apply -f deployment.yaml\nkubectl apply -f .\n\n# what would change, without changing it\nkubectl diff -f deployment.yaml\n\n# server-side apply, which keeps field ownership straight\nkubectl apply --server-side -f deployment.yaml'
      },
      {
        title: 'Labels and selectors',
        body: 'A Deployment finds its pods by label, not by name. The template labels have to match the selector or the Deployment cannot own anything, and the error message says so in a way that sounds alarming but is harmless.',
        code: 'spec:\n  selector:\n    matchLabels:\n      app: notes\n  template:\n    metadata:\n      labels:\n        app: notes\n\n# the error when they disagree:\n#   The Deployment "notes" is invalid: selector does not match template labels'
      },
      {
        title: 'When a pod will not schedule',
        body: 'A pod that cannot be placed usually does not fit. The scheduler reads requests, taints, affinity and node selectors and reports why each node was rejected. The message names the constraint, so it usually says what to change.',
        code: 'kubectl describe pod notes-7d9f8c-abcde | grep -A3 FailedScheduling\n#   0/3 nodes are available: 3 Insufficient cpu, 1 node(s) had taint {dedicated: db} that the pod didn\'t tolerate.'
      },
      {
        title: 'A job that succeeded',
        body: 'A completed Job stays in the cluster until its history limit or its TTL removes it. The condition on the Job is what says whether it worked; the pod status is what says how.',
        code: 'kubectl get jobs\n# NAME      COMPLETIONS   DURATION   AGE\n# report    1/1           12s        2m\n\nkubectl get job report -o jsonpath="{.status.conditions}"\n#   [{"type":"Complete","status":"True"}]'
      },
      {
        title: 'A job that failed',
        body: 'A Job with backoffLimit set tries the pod again before giving up. The failure reason counts pods and looks at the exit codes, so a failing Job usually tells you whether the application errored or was killed.',
        code: 'spec:\n  backoffLimit: 3\n  activeDeadlineSeconds: 600\n\nkubectl get job report\n#   0/1   1   1   Failed\n\nkubectl describe job report | grep -i -A5 "events"'
      },
      {
        title: 'A CronJob that runs on time',
        body: 'A CronJob creates a Job on its schedule in its own time zone, and the schedule is the standard five-field cron expression. The controller also caps how many of its jobs may run at once and how many finished ones it keeps.',
        code: 'spec:\n  schedule: "0 2 * * *"\n  timeZone: "Asia/Dhaka"\n  concurrencyPolicy: Forbid\n  successfulJobsHistoryLimit: 3\n  failedJobsHistoryLimit: 1\n\nkubectl get cronjob\nkubectl get jobs --sort-by=.metadata.creationTimestamp'
      },
      {
        title: 'The exercise in one file',
        body: 'The whole chapter comes down to a handful of objects with a clear owner between them. Writing it out once makes the relationship obvious: a Deployment wants three pods, a ReplicaSet makes them, and the pods are disposable.',
        code: 'apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: notes\nspec:\n  replicas: 3\n  selector:\n    matchLabels:\n      app: notes\n  template:\n    metadata:\n      labels:\n        app: notes\n    spec:\n      containers:\n        - name: notes\n          image: notes:1.4.0\n          ports:\n            - containerPort: 8080\n          readinessProbe:\n            httpGet:\n              path: /ready\n              port: 8080\n            periodSeconds: 5'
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
      },
      {
        title: 'What an orchestrator actually manages',
        body: 'An orchestrator owns the lifecycle of a workload: it decides where it runs, keeps the number of copies right, replaces the ones that fail and moves traffic when the version changes. Everything else — the image, the configuration, the data — it does not own.',
        code: 'owns     scheduling, healing, scaling, rollout\ndoes not own  the image, the config, the data\n\nthat split is why an orchestrator can be replaced without rewriting the app'
      },
      {
        title: 'The three kinds of state',
        body: 'A workload has three kinds of state, and they need three different answers. Configuration comes from the manifest, ephemeral state belongs in the container and disappears with it, and durable state belongs outside on a volume.',
        code: 'configuration   in the manifest, changed by a new apply\nephemeral       in the container, lost on restart\ndurable          in a volume or a database\n\n# a database inside a pod is durable state in the wrong place'
      },
      {
        title: 'Reconciliation',
        body: 'A controller does not take steps. It compares what should be with what is, and takes one step to close the gap. Then it compares again. The loop runs forever, which is why a cluster heals itself without anybody watching.',
        code: 'loop {\n  observed = read(actual)\n  if observed != desired {\n    act(desired, observed)\n  }\n  sleep()\n}'
      },
      {
        title: 'The level of the API',
        body: 'The API server is the only thing that writes to the cluster state. Every controller, the scheduler and the CLI all go through it, which is why it is the thing that needs authentication, authorisation and audit.',
        code: 'kubectl  ->  API server  ->  etcd\n                    ^\n         everything goes through here\n\nkubectl get --raw /healthz'
      },
      {
        title: 'Operator patterns',
        body: 'An operator is a controller with knowledge of one specific piece of software. It watches for the custom resource it owns and keeps the real thing in line with it — the pattern behind a database operator, a cert-manager and a queue operator.',
        code: 'kind: DatabaseCluster\nspec:\n  version: "16"\n  replicas: 3\n\n# the operator watches for DatabaseCluster and reconciles it'
      },
      {
        title: 'When not to orchestrate',
        body: 'A single machine running one process does not need an orchestrator. The overhead of a control plane, a scheduler and a network is only worth it once there are several machines, several copies or several versions in flight at once.',
        code: 'one machine, one process   -> systemd, or nothing\none machine, many services -> compose\nmany machines              -> an orchestrator'
      },
      {
        title: 'The cost of orchestration',
        body: 'An orchestrator adds a control plane, a network and a state store to operate. Those are three more things that can be down, and the whole system becomes harder to reason about, so the trade is only worth making when the scale demands it.',
        code: 'you gain  self-healing, scaling, rolling updates\nyou lose   simplicity, a smaller failure surface'
      },
      {
        title: 'Compose as an orchestrator',
        body: 'Compose is an orchestrator with a very small scope: it starts the containers in the right order and stops them in the reverse. It does not replace what dies, so the difference between Compose and Kubernetes is mostly about who does the healing.',
        code: 'docker compose up -d\ndocker compose ps\ndocker compose restart api    # you do this\n\n# in Kubernetes the controller does this'
      },
      {
        title: 'The hand-over',
        body: 'Moving from Compose to Kubernetes is not a rewrite of the application. It is the same images with the same environment variables, given a manifest instead of a compose file, and a service in front of them instead of a published port.',
        code: 'compose:\n  ports: ["8080:8080"]\n  environment:\n    DATABASE_URL: postgres://db:5432/notes\n\nkubernetes:\n  env:\n    - name: DATABASE_URL\n      value: postgres://db:5432/notes\n  # a Service in front of the pods'
      },
      {
        title: 'What the orchestrator tells you',
        body: 'The orchestrator exposes its state, and reading it is how you know what it is doing. The desired and ready counts, the conditions and the events are the three things worth checking when a workload is not what you asked for.',
        code: 'kubectl get deployment notes\nkubectl describe deployment notes\nkubectl get events --sort-by=.lastTimestamp'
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
      },
      {
        title: 'Providers',
        body: 'A provider is the plugin that talks to a platform. Terraform does not know what an EC2 instance is; the AWS provider does. Installing the provider is what `init` does, and the lock file records exactly which version was used so the next run uses the same one.',
        code: 'terraform {\n  required_providers {\n    aws = {\n      source  = "hashicorp/aws"\n      version = "~> 5.0"\n    }\n  }\n}\n\nterraform init    # downloads the providers'
      },
      {
        title: 'The resource block',
        body: 'A resource declares one thing and gives it a name. The name is the address Terraform uses to refer to it, and it is the key in the state file, so renaming a resource makes Terraform destroy the old one and create a new one.',
        code: 'resource "aws_s3_bucket" "notes" {\n  bucket = "imons-notes-prod"\n}\n\n# the address is aws_s3_bucket.notes'
      },
      {
        title: 'References and dependencies',
        body: 'One resource can refer to another\'s attribute, and that reference is what makes Terraform know the order. The dependency is inferred, so you never write the order down.',
        code: 'resource "aws_subnet" "public" {\n  vpc_id = aws_vpc.main.id\n}\n\nresource "aws_route_table_association" "public" {\n  subnet_id      = aws_subnet.public.id\n  route_table_id = aws_route_table.public.id\n}'
      },
      {
        title: 'Interpolation and expressions',
        body: 'Values are built with expressions. The `${}` form interpolates a string, the functions transform a value, and the `for` expression builds a list or a map from another one. Most Terraform errors are a string where a list was wanted.',
        code: 'name = "notes-${var.environment}"\nids  = [for s in aws_subnet.main : s.id]\nmap  = { for s in aws_subnet.main : s.availability_zone => s.id }\n\ntags = merge(var.common_tags, { Name = "notes" })'
      },
      {
        title: 'The variable blocks',
        body: 'A variable declares the input; a `terraform.tfvars` file gives it a value. The default is what happens when nothing is given, and the type is what makes a wrong value fail early rather than halfway through the apply.',
        code: 'variable "environment" {\n  type        = string\n  default     = "dev"\n  description = "Which environment this is."\n\n  validation {\n    condition     = contains(["dev", "staging", "prod"], var.environment)\n    error_message = "environment must be dev, staging or prod."\n  }\n}'
      },
      {
        title: 'Count and for_each',
        body: '`count` makes several copies of a resource from a number and `for_each` from a set or a map. `for_each` is usually the better of the two because each copy gets a stable address, and a resource with a stable address is one you can move rather than replace.',
        code: 'resource "aws_subnet" "public" {\n  count = 2\n  ...\n}\n\nresource "aws_subnet" "by_zone" {\n  for_each = toset(["eu-west-1a", "eu-west-1b"])\n  ...\n}'
      },
      {
        title: 'Outputs',
        body: 'An output publishes a value so other configurations can use it. The output is also what a human reads, so a good one names the thing you would otherwise go and look up.',
        code: 'output "notes_public_ip" {\n  value       = aws_instance.notes.public_ip\n  description = "The address to point the DNS record at."\n  sensitive   = false\n}'
      },
      {
        title: 'Data sources',
        body: 'A resource creates something; a data source reads something that already exists. A data source is not managed by Terraform and is not in the state as a thing it owns, so it is the way to look up an existing AMI or a route table.',
        code: 'data "aws_ami" "ubuntu" {\n  most_recent = true\n  owners      = ["099720109477"]\n}\n\nresource "aws_instance" "notes" {\n  ami = data.aws_ami.ubuntu.id\n}'
      },
      {
        title: 'Lifecycle rules',
        body: 'The lifecycle block says what happens when the resource changes and when it is destroyed. `create_before_destroy` is what a load balancer needs, because a name cannot be held by two things at once, and `prevent_destroy` protects the one thing that must not be removed by accident.',
        code: 'resource "aws_db_instance" "notes" {\n  lifecycle {\n    create_before_destroy = true\n    prevent_destroy       = true\n    ignore_changes        = [password]\n  }\n}'
      },
      {
        title: 'Provisioners',
        body: 'A provisioner runs a command after a resource is created or destroyed. It is a last resort, because the command is not tracked and a change to it does not produce a change in the plan. A cloud-init script or a configuration management tool is usually better.',
        code: 'resource "aws_instance" "notes" {\n  provisioner "local-exec" {\n    command = "echo hello > /tmp/provisioned.txt"\n  }\n}'
      },
      {
        title: 'The state file',
        body: 'The state is Terraform\'s memory: it records what it believes it has made, and it is what makes an apply an update rather than a creation. It contains secrets, so it is never committed and it is always stored somewhere with access control.',
        code: 'terraform state list\nterraform state show aws_instance.notes\nterraform state rm aws_instance.notes   # forget it\n\n# never commit terraform.tfstate'
      },
      {
        title: 'Remote state and locking',
        body: 'A remote backend puts the state somewhere shared, so a team is not working from two files. Locking is the part that matters: without it, two applies at once can both try to create the same resource.',
        code: 'terraform {\n  backend "s3" {\n    bucket         = "imons-tfstate"\n    key            = "prod/terraform.tfstate"\n    region         = "eu-west-1"\n    dynamodb_table = "imons-tf-locks"    # the lock table\n    encrypt        = true\n  }\n}'
      },
      {
        title: 'Drift',
        body: 'Drift is the gap between what the code says and what is running. Somebody edited a security group in the console, or a resource was changed by hand, and the two descriptions no longer match. A plan shows it and an apply puts it right — which is also why a plan must be read carefully.',
        code: 'terraform plan\n#  ~ aws_security_group.web\n  - ingress {from_port = 22 ... }   # the drift\n\nterraform apply    # puts it back'
      },
      {
        title: 'Workspaces',
        body: 'A workspace is a named state file. It is how one codebase holds several environments, but the better pattern is one directory per environment with its own backend, because the workspace name is easy to forget and the directory is not.',
        code: 'terraform workspace list\nterraform workspace new staging\nterraform workspace select staging\n\n# better: one directory per environment'
      },
      {
        title: 'Environments as directories',
        body: 'The usual layout: a module directory with the reusable pieces, and an environment directory per deployment that calls them and holds the values. Each environment has its own state and its own variables, and the module is the same in all of them.',
        code: 'modules/network/\nenvironments/\n  staging/\n    main.tf\n    terraform.tfvars\n  production/\n    main.tf\n    terraform.tfvars'
      },
      {
        title: 'The plan output',
        body: 'A plan says what will change: create, update, replace or destroy. A replacement is the expensive one, because it destroys and recreates, and it usually means a change to a property that cannot be changed in place.',
        code: '  + create      the new resource\n  ~ update      change in place\n  +- replace    destroy and create: the id changes\n  - destroy     will be removed'
      },
      {
        title: 'Terraform in a pipeline',
        body: 'The pipeline validates the code and produces the plan; a human approves the plan; the apply runs with the approved file. The plan file is what gets applied, so the thing that was reviewed is the thing that runs.',
        code: 'terraform fmt -check\nterraform validate\nterraform plan -out=tfplan\n\n# apply the same file\nterraform apply tfplan'
      },
      {
        title: 'Pulumi',
        body: 'Pulumi does the same job in a real programming language instead of a configuration language. The resources are the same and the state is the same, and the difference is the language you have to write it in.',
        code: 'import * as aws from "@pulumi/aws";\n\nconst vpc = new aws.ec2.Vpc("main", {cidrBlock: "10.0.0.0/16"});\nexport const vpcId = vpc.id;'
      },
      {
        title: 'Pulumi in a pipeline',
        body: 'Pulumi has a preview step that shows the changes before they are made, and it reads the cloud credentials from the environment rather than from a state file on the machine. It behaves like Terraform with the plan step called preview.',
        code: 'pulumi preview --stack prod\npulumi up --stack prod --yes\n\nPULUMI_ACCESS_TOKEN and PULUMI_CONFIG_PASSPHRASE in the environment'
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
      },
      {
        title: 'Base64 is not encryption',
        body: 'Base64 is an encoding, so anyone who can read the Secret can decode it in one command. The protection comes from encryption at rest and from RBAC on who may read it — not from the encoding.',
        code: 'kubectl get secret db-credentials -o jsonpath="{.data.password}" | base64 -d\n#   s3cr3t\n\n# anyone with read access has the password'
      },
      {
        title: 'Encryption at rest',
        body: 'A cluster encrypts the secrets it stores when an encryption provider is configured and the default is set to it. Without it, the values sit in etcd readable by anything that can read etcd.',
        code: 'kubectl get --raw /apis/apiextensions.k8s.io/v1/customresourcedefinitions.apiextensions.k8s.io 2>/dev/null | head -1\n\n# check the encryption configuration\nkubectl get secret -n kube-system encryption-config -o yaml'
      },
      {
        title: 'Reading a secret without printing it',
        body: 'Decoding a secret straight to the terminal puts it in the scrollback and in the terminal history. Writing it straight to a file or piping it straight into the program that needs it avoids both.',
        code: '# not this\nkubectl get secret db-credentials -o jsonpath="{.data.password}" | base64 -d\n\n# this\nkubectl get secret db-credentials -o jsonpath="{.data.password}" | base64 -d > /tmp/pw\nchmod 600 /tmp/pw\n\n# or straight into the consumer\nexport PGPASSWORD=$(kubectl get secret db-credentials -o jsonpath="{.data.password}" | base64 -d)'
      },
      {
        title: 'The env var is not a secret store',
        body: 'An environment variable is visible to anything that can read the process list or the container spec, and it is easy to log by accident. It is the right shape for a configuration value and the wrong one for a credential.',
        code: '# visible in the container spec\nkubectl get deployment notes -o jsonpath="{.spec.template.spec.containers[0].env}"\n\n# visible in /proc inside the container\nkubectl exec notes -- cat /proc/1/environ'
      },
      {
        title: 'A file mounted as a secret',
        body: 'A secret mounted as a file is readable only by the container and only with the right permissions, and it is not in the environment or the process list. For anything that must not be logged or printed, this is the shape to use.',
        code: 'volumes:\n  - name: db-credentials\n    secret:\n      secretName: db-credentials\n      defaultMode: 0400\nvolumeMounts:\n  - name: db-credentials\n    mountPath: /var/run/secrets/db\n    readOnly: true\n\n# the application reads /var/run/secrets/db/password'
      },
      {
        title: 'Never in the image',
        body: 'A secret baked into an image is in every layer of it, in the registry, and in the history of anyone who ever pulled it. Deleting the file later does not help, because the layer still holds it.',
        code: '# wrong\nCOPY .env /app/.env\n\n# right: read it at runtime from the store\nenv:\n  - name: DB_PASSWORD\n    valueFrom:\n      secretKeyRef: {name: db-credentials, key: password}\n\n# and if it really had to be built, check the history:\ndocker history notes:latest'
      },
      {
        title: 'Scanning the repository',
        body: 'A secret that was committed once is still in the history, and deleting the file in a later commit does not remove it. A scanner over the history is what finds the old ones, and rewriting the history is what removes them.',
        code: 'gitleaks detect --source . --no-git\ntrufflehog git file://. --only-verified\n\n# what was pushed has to be rotated, not just deleted'
      },
      {
        title: 'The .gitignore first',
        body: 'The cheapest protection is not committing the file in the first place. A gitignore that covers the environment files is one line and it prevents the whole category of problem.',
        code: '# .gitignore\n.env\n.env.*\n!.env.example\nsecrets/\n*.pem\n\n# and keep an example with the shape but no values\n# DATABASE_URL=postgres://user:password@host:5432/db'
      },
      {
        title: 'Least privilege for the reader',
        body: 'A secret is only as safe as the RBAC that guards it. A role that grants get on secrets in a namespace should belong to one service account, and the general read role should not include them.',
        code: 'kubectl auth can-i get secrets --as=system:serviceaccount:practice:notes-sa -n practice\n#   yes\n\nkubectl auth can-i get secrets --as=system:serviceaccount:practice:other-sa -n practice\n#   no'
      },
      {
        title: 'The application identity',
        body: 'A workload should not hold a long-lived password at all where it can be avoided. Workload identity gives it a short-lived token that the cloud service trusts, so there is nothing to store and nothing to rotate.',
        code: 'apiVersion: v1\nkind: ServiceAccount\nmetadata:\n  name: notes-sa\n  annotations:\n    eks.amazonaws.com/role-arn: arn:aws:iam::111122223333:role/notes-role\n\n# the pod then calls AWS with no credentials at all'
      },
      {
        title: 'SSH keys',
        body: 'An SSH key pair is a secret too. The private half never leaves the machine that holds it, the public half goes into the cloud, and the passphrase on the private half is what protects a laptop that is stolen.',
        code: 'ssh-keygen -t ed25519 -C "notes-deploy"\nssh-copy-id -i ~/.ssh/notes-deploy.pub ubuntu@203.0.113.10\n\n# the private key never goes to the server'
      },
      {
        title: 'A short-lived credential',
        body: 'A token that expires in an hour is a very different thing from a password that never expires. Everything the pipeline or the CI runner needs should be a token it fetches at the moment of use and throws away afterwards.',
        code: '# in CI, mint a token that lives an hour\nexport AWS_TOKEN=$(vault write -field=token aws/notes/creds ttl=1h)\nexport AWS_ACCESS_KEY_ID=$(echo "$AWS_TOKEN" | jq -r .access_key)\n\n# nothing is stored in the runner'
      },
      {
        title: 'Auditing who read a secret',
        body: 'The audit log records every request to the API server, so a read of a secret is visible. That is how you find out whether a credential that leaked was ever used, and it is the evidence you need when you rotate.',
        code: 'kubectl get --raw "/audit?verb=get&objectType=secret" 2>/dev/null | head\n\n# and the audit policy that makes it happen\napiVersion: audit.k8s.io/v1\nkind: Policy\nrules:\n  - level: RequestResponse\n    resources: [{group: "", resources: ["secrets"]}]'
      },
      {
        title: 'What to do when one leaks',
        body: 'The order is: revoke first, then find out how it leaked. The value is worthless the moment it is revoked, and every minute it stays valid is a minute somebody might use it.',
        code: '1. revoke the credential at the source\n2. check the audit log for use of the old value\n3. rotate everything that shared the same secret\n4. then find out how it leaked'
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
      },
      {
        title: 'The inventory',
        body: 'The inventory says which machines exist and what they are called. A static inventory is a list in a file; a dynamic one is a script or a plugin that asks the cloud. The group names are what the plays refer to.',
        code: '# ansible/inventory/hosts.ini\n[notes]\nnotes-01 ec2-203-0-113-10.eu-west-1.compute.amazonaws.com\nnotes-02 ec2-203-0-113-11.eu-west-1.compute.amazonaws.com\n\n[notes:vars]\nansible_user=ubuntu'
      },
      {
        title: 'A dynamic inventory',
        body: 'A dynamic inventory asks the cloud which instances are running, so a machine that is created is configured and one that is destroyed stops being. This is what stops the configuration drifting away from reality.',
        code: '#!/usr/bin/env python\nimport boto3\n\ndef main():\n    ec2 = boto3.client("ec2")\n    for i in ec2.describe_instances()["Reservations"]:\n        for r in i["Instances"]:\n            print(r["PublicDnsName"], r["Tags"])\n\nmain()'
      },
      {
        title: 'The connection',
        body: 'Ansible connects over SSH by default, and the settings live in the inventory or in a group variables file. The two that matter are the user and the key, and getting them wrong is the most common first failure.',
        code: '[defaults]\nhost_key_checking = False\n\n[notes:vars]\nansible_ssh_private_key_file=~/.ssh/notes.pem\nansible_python_interpreter=/usr/bin/python3'
      },
      {
        title: 'Modules and ad-hoc commands',
        body: 'A module is the thing that changes the machine, and it can be run on its own without a playbook. The ad-hoc form is how you check something quickly, and it is what makes it easy to find out what the module is called.',
        code: 'ansible notes -m ping\nansible notes -m command -a "uptime"\nansible notes -m apt -a "name=nginx state=present"\n\nansible-doc -l | less   # the list of modules'
      },
      {
        title: 'The check mode',
        body: 'The check mode does everything except change anything, and it reports what it would have done. It is the safe way to run a new playbook against a real inventory for the first time.',
        code: 'ansible-playbook site.yml --check --diff\n\n# the diff shows the lines it would change'
      },
      {
        title: 'Handlers',
        body: 'A handler is a task that runs when something notifies it, and it runs once at the end of the play however many times it was notified. That is what makes "reload the service when the config changed" work.',
        code: 'tasks:\n  - name: Copy the config\n    copy: {src: notes.conf, dest: /etc/nginx/notes.conf}\n    notify: Reload nginx\n\nhandlers:\n  - name: Reload nginx\n    service: {name: nginx, state: reloaded}'
      },
      {
        title: 'Templates and variables',
        body: 'A template is a configuration file with Jinja in it, and the variables come from the inventory, the group variables and the play itself. The precedence is long, and the habit that saves the trouble is to keep the variables in one place.',
        code: '# roles/notes/templates/notes.conf.j2\nupstream notes {\n  server {{ notes_host }}:{{ notes_port }};\n}\n\n# roles/notes/defaults/main.yml\nnotes_port: 8080'
      },
      {
        title: 'Facts and gather_facts',
        body: 'Facts are what Ansible knows about the machine: the operating system, the memory, the network interfaces. They are gathered at the start of a play and are available to every task, which is how a play can branch on the machine it is running against.',
        code: '- hosts: notes\n  gather_facts: yes\n  tasks:\n    - name: Show the memory\n      debug:\n        msg: "{{ ansible_memtotal_mb }} MB"\n\n# gather_facts: no skips it, which is much faster'
      },
      {
        title: 'Loops',
        body: 'A loop runs one task over several items, and the item is referred to by the loop variable. It is the way to install a list of packages or create a list of users without writing the task out again.',
        code: '- name: Install the packages\n  apt:\n    name: "{{ item }}"\n    state: present\n  loop:\n    - nginx\n    - redis-server\n    - postgresql'
      },
      {
        title: 'Conditionals',
        body: 'A condition decides whether a task runs. The common use is a different step for a different operating system, and the second common use is a task that only runs when a flag says so.',
        code: '- name: Install the packages\n  apt: {name: nginx, state: present}\n  when: ansible_os_family == "Debian"\n\n- name: Install the packages\n  yum: {name: nginx, state: present}\n  when: ansible_os_family == "RedHat"'
      },
      {
        title: 'Blocks and error handling',
        body: 'A block groups tasks so that `always` runs whatever happens and `rescue` runs only when something failed. It is how a play makes sure that a temporary file is cleaned up even when the task that used it failed.',
        code: '- block:\n    - name: Do the work\n      command: /opt/notes/run.sh\n  rescue:\n    - name: Roll it back\n      command: /opt/notes/rollback.sh\n  always:\n    - name: Clean up\n      file: {path: /tmp/work, state: absent}'
      },
      {
        title: 'Using Ansible with AWS',
        body: 'Ansible can create the machine and then configure it. The two halves are the EC2 module and the inventory, and the pattern that works is to create with Terraform and configure with Ansible, because the state of the infrastructure is easier to reason about when it is not managed by two tools.',
        code: '- name: Create the instance\n  amazon.aws.ec2_instance:\n    name: notes-01\n    instance_type: t3.micro\n    vpc_subnet_id: "{{ subnet_id }}"\n    key_name: notes-key'
      },
      {
        title: 'Tags and facts',
        body: 'Ansible reads the tags from the cloud as facts, so a play can select instances by their tags rather than by a list. That is what keeps the play and the infrastructure from disagreeing.',
        code: '- hosts: tag:Name=notes\n  gather_facts: false\n  tasks:\n    - name: Ensure the service is running\n      service: {name: notes, state: started}'
      },
      {
        title: 'Different operating systems',
        body: 'One playbook can configure Debian and Red Hat machines, because the difference is handled in the task with the `when` or in a task file chosen by the operating system family. The roles are the same; the modules underneath are not.',
        code: 'tasks:\n  - include_tasks: debian.yml\n    when: ansible_os_family == "Debian"\n  - include_tasks: redhat.yml\n    when: ansible_os_family == "RedHat"'
      },
      {
        title: 'Installing a database',
        body: 'Installing PostgreSQL is more than the package: the service has to be enabled, the cluster initialised, the authentication configured, a user created and the port opened. Each of those is a task, and each of them is idempotent.',
        code: '- name: Install\n  apt: {name: postgresql, state: present}\n- name: Enable and start\n  service: {name: postgresql, state: started, enabled: true}\n- name: Create the user\n  postgresql_user:\n    name: notes\n    password: "{{ db_password }}"\n    state: present'
      },
      {
        title: 'Secrets in a playbook',
        body: 'A secret should not be in the playbook. Ansible Vault encrypts a value with a password, and the vault file is in version control while the password is in the environment. The risk is the same as any secret in a repository: the key is what protects it.',
        code: 'ansible-vault encrypt group_vars/all/vault.yml\nansible-playbook site.yml --vault-password-file ~/.vault-pass\n\n# the vault file is in git; the password is not'
      },
      {
        title: 'Running it in a pipeline',
        body: 'Ansible is a good pipeline stage because it is idempotent: the pipeline can run it on every deployment and the machines that are already right will not be touched. That is what makes the deployment safe to repeat.',
        code: 'ansible-playbook site.yml --syntax-check\nansible-playbook site.yml --check\nansible-playbook site.yml\n\n# the pipeline runs it every time'
      },
      {
        title: 'Puppet and Chef',
        body: 'Both describe the state of a machine the same way Ansible does, and both pull: the machine asks for its own configuration on a schedule. The pull model means a machine that is briefly unreachable catches up when it comes back, which is the difference that matters in a large fleet.',
        code: '# puppet\npuppet agent --test   # what would change\npuppet agent --enable\n\n# chef\nchef-client --local-mode'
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
      },
      {
        title: 'Build once, promote',
        body: 'The artifact that gets tested is the artifact that goes to production. If each environment rebuilds, then what was tested is not what is running, and the test means nothing. Build once, tag it with the commit, promote the tag.',
        code: 'build once:  notes:1.4.0-<sha>\ntest it:     notes:1.4.0-<sha>\nstaging:     notes:1.4.0-<sha>\nproduction:  notes:1.4.0-<sha>\n\nnever rebuild between environments'
      },
      {
        title: 'The pipeline file',
        body: 'A GitHub Actions pipeline is a YAML file in `.github/workflows`. It names the trigger, the jobs and the steps, and each job runs on a fresh machine, so a job cannot rely on anything a previous job left behind unless it passed it on.',
        code: 'name: build\non: [push]\n\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci\n      - run: npm test'
      },
      {
        title: 'Jobs and dependencies',
        body: 'Jobs run in parallel by default and `needs` sets the order. A job that needs another waits for it, and it does not run at all if the one it needs failed — which is how a broken build stops the deployment.',
        code: 'jobs:\n  test:\n    runs-on: ubuntu-latest\n    steps: [...]\n\n  build:\n    needs: test\n    runs-on: ubuntu-latest\n    steps: [...]\n\n  deploy:\n    needs: [test, build]\n    runs-on: ubuntu-latest\n    steps: [...]'
      },
      {
        title: 'Running in a container',
        body: 'A job can run its steps inside a container, which is how you get the same toolchain the service uses. The container image is declared on the job and the steps run inside it.',
        code: 'jobs:\n  build:\n    runs-on: ubuntu-latest\n    container:\n      image: node:22-alpine\n    steps:\n      - run: npm ci\n      - run: npm run build'
      },
      {
        title: 'Caching and artifacts',
        body: 'Two different things. A cache speeds up a later job by reusing a dependency directory; an artifact passes an output from one job to the next. The cache is invisible to the pipeline graph and the artifact is part of it.',
        code: '- uses: actions/cache@v4\n  with:\n    path: ~/.npm\n    key: npm-${{ hashFiles(\'package-lock.json\') }}\n\n- uses: actions/upload-artifact@v4\n  with:\n    name: build-output\n    path: dist/'
      },
      {
        title: 'Secrets in a pipeline',
        body: 'Secrets are stored in the repository settings and exposed to a step as an environment variable. They are masked in the log, but a step that prints one anyway will leak it, so the rule is never to echo them.',
        code: 'steps:\n  - run: |\n      echo "${{ secrets.DOCKER_PASSWORD }}" \\\n        | docker login --password-stdin\n\n# never: echo ${{ secrets.DOCKER_PASSWORD }}'
      },
      {
        title: 'Environments and secrets together',
        body: 'An environment holds the protection rules and the secrets for one stage. A job that names an environment gets that stage\'s approval rule and that stage\'s secrets, which is how the production credentials stay out of the build job.',
        code: 'jobs:\n  deploy:\n    needs: build\n    runs-on: ubuntu-latest\n    environment: production\n    steps:\n      - run: kubectl apply -f k8s/'
      },
      {
        title: 'Self-hosted runners',
        body: 'A self-hosted runner is a machine you run that picks up jobs from the queue. It is worth it when the job needs a GPU, a network it can reach, or a licence that is already on the machine — and it is a security commitment, because the runner executes whatever the workflow tells it to.',
        code: '# on the runner machine\n./run.sh --url https://github.com/owner/repo \\\n        --token <the registration token>\n\n# in the workflow\nruns-on: [self-hosted, linux, x64, production]'
      },
      {
        title: 'A runner in Kubernetes',
        body: 'The runner runs as a pod, so it is scheduled like anything else and it comes with the cluster\'s network. The registration token is passed in as a secret and the pod is removed after the job, which is the pattern that keeps the runner from lingering.',
        code: 'apiVersion: v1\nkind: Pod\nmetadata:\n  labels:\n    actions.github.com/runner: "true"\nspec:\n  containers:\n    - name: runner\n      image: summerwind/actions-runner\n      env:\n        - name: RUNNER_TOKEN\n          valueFrom:\n            secretKeyRef: {name: runner-secret, key: token}'
      },
      {
        title: 'Jenkins',
        body: 'Jenkins is a pipeline server you run yourself. A job is a piece of configuration in the Jenkins interface or in a Jenkinsfile in the repository, and a build agent is the machine the build runs on.',
        code: 'pipeline {\n  agent any\n  stages {\n    stage("Build") { steps { sh "make build" } }\n    stage("Test")  { steps { sh "make test" } }\n  }\n}'
      },
      {
        title: 'Jenkins agents',
        body: 'The controller schedules the work and the agents do it. Agents can be over SSH or through the Kubernetes plugin, and the reason to separate them is that the build is the part that needs the heavy resources.',
        code: 'pipeline {\n  agent { label "linux-k8s" }\n  stages { stage("Build") { steps { sh "make" } } }\n}\n\n# the agent connects over ssh or the kubernetes plugin'
      },
      {
        title: 'Jenkins as a container build agent',
        body: 'An agent that is a container gets a clean environment every time and the image can be pinned. The trade is the start-up cost, which is why a warm pool of agents exists in the setups that care.',
        code: 'pipeline {\n  agent {\n    docker { image "maven:3.9-eclipse-temurin-21" }\n  }\n  stages { stage("Build") { steps { sh "mvn package" } } }\n}'
      },
      {
        title: 'Credentials in Jenkins',
        body: 'Jenkins keeps its own credential store, and a pipeline reads from it rather than from a variable typed into the job. The id is what the pipeline refers to, so the secret itself is never in the pipeline file.',
        code: 'withCredentials([usernamePassword(\n  credentialsId: "registry-creds",\n  usernameVariable: "REG_USER",\n  passwordVariable: "REG_PASS")]) {\n  sh "docker login -u $REG_USER -p $REG_PASS"\n}'
      },
      {
        title: 'ArgoCD',
        body: 'ArgoCD is GitOps: the repository holds the desired state of the cluster and ArgoCD makes the cluster match it. It watches the repository and also watches the cluster, and when they differ it says so and can correct it.',
        code: 'the repository holds the manifests\n        |\n        v\nArgoCD polls both and reconciles one to the other\n\nOutOfSync -> a change is not applied yet'
      },
      {
        title: 'The sync policy',
        body: 'Automatic sync applies the change as soon as it is seen. Manual sync waits for a human. Self-heal is the third setting and the one that matters: it puts the cluster back when somebody changes it by hand.',
        code: 'spec:\n  syncPolicy:\n    automated:\n      prune: true\n      selfHeal: true\n    syncOptions:\n      - CreateNamespace=true'
      },
      {
        title: 'The ArgoCD application',
        body: 'An Application points at a repository, a path and a destination cluster. It is the unit of deployment: one for staging, one for production, each with its own sync policy and its own secrets.',
        code: 'apiVersion: argoproj.io/v1alpha1\nkind: Application\nmetadata:\n  name: notes\nspec:\n  source:\n    repoURL: https://github.com/owner/infra\n    path: clusters/production\n    targetRevision: main\n  destination:\n    server: https://kubernetes.default.svc\n    namespace: notes'
      },
      {
        title: 'ArgoCD image updater',
        body: 'The manifests hold a tag, and the tag has to move when a new image is built. The image updater watches the registry and rewrites the tag in the repository, and the sync then picks it up. The pull request it opens is what a reviewer approves.',
        code: 'argocd-image-updater writes:\n  image: notes:1.4.0   ->  image: notes:1.5.0\n\nand opens a pull request'
      },
      {
        title: 'Secrets in a GitOps pipeline',
        body: 'A repository holds manifests, and a manifest with a secret in it is a secret in the repository. The usual pattern is to seal the value with a key the cluster holds, so the repository holds ciphertext and the cluster holds the key.',
        code: 'kubectl create secret generic sealed-secret \\\n  --dry-run=client -o yaml \\\n  | kubeseal -o yaml | kubectl apply -f -\n\nthe repository holds the sealed value; the cluster holds the key'
      },
      {
        title: 'Choosing a trigger',
        body: 'Narrow is better. A run on every push to every branch burns minutes for no reason; a run on a pull request to the main branch is the one that protects the branch, and a run on a tag is the one that releases.',
        code: 'on:\n  pull_request:      {branches: [main]}   # check the change\n  push:             {branches: [main]}   # after it lands\n  release:\n    types: [published]                       # build the release\n  workflow_dispatch: {}                     # run it by hand'
      },
      {
        title: 'A pipeline that can be trusted',
        body: 'A pipeline is trusted when the same commit always produces the same artifact, the artifact is what gets deployed, and the deploy is recorded so it can be undone. Everything else is decoration.',
        code: 'same commit   -> same artifact\nthat artifact -> tested, staged, production\nthe deploy    -> recorded with the commit that caused it'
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
      },
      {
        title: 'The incident and the timeline',
        body: 'An incident has a start, an end and a cause. Writing the timeline as it happens — when the alert fired, what changed, what was tried — turns a scramble into a record, and the record is what makes the next occurrence shorter.',
        code: '14:02  alert fired, error rate above 5%\n14:05  rollback of notes:1.4.1\n14:08  error rate back to normal\n14:20  incident closed\n14:40  write-up: the release failed the readiness probe'
      },
      {
        title: 'Blameless postmortems',
        body: 'A postmortem asks what made the mistake easy to make, not who made it. Blame stops people from saying what they saw, and the near-misses that people hide are exactly the ones worth hearing about.',
        code: 'write:  what happened, why, what we will change\nnot:    who did it\n\naction items have an owner and a date'
      },
      {
        title: 'SLOs and error budgets',
        body: 'An SLO is a target for how often the service works, and the error budget is the time it is allowed not to. Spending the budget is a decision to ship faster; keeping it in reserve is a decision to be careful.',
        code: 'SLO       99.9% of requests succeed over 30 days\nbudget    0.1% of requests may fail\n\n43.2 minutes of failure per 30 days'
      },
      {
        title: 'On-call',
        body: 'On-call is a rota of people who carry a pager. A primary and a secondary share it, the handover is written down, and the rotation is long enough that the person on it is not permanently tired.',
        code: 'primary    first responder, owns the incident\nsecondary   second pair of eyes, takes over when needed\nhandover    what happened overnight, what is still broken'
      },
      {
        title: 'Escalation',
        body: 'An alert that nobody acts on is noise. The escalation path says who is told after how long, and the answer is usually a person rather than a dashboard, because a dashboard does not make a decision.',
        code: 'page the on-call  ->  5 min no ack  ->  page the secondary\n                  ->  15 min no ack  ->  escalate to the lead'
      },
      {
        title: 'The incident review',
        body: 'The review looks at the response rather than the failure: how long it took to notice, to understand, to act and to recover. Those four numbers are worth tracking, because they improve even when the failure rate does not.',
        code: 'time to detect\ntime to acknowledge\ntime to mitigate\ntime to resolve'
      },
      {
        title: 'Capacity planning',
        body: 'Capacity is measured in the units of the work — requests per second, jobs per hour, gigabytes per day — and it is projected forward rather than examined when it runs out. The projection is what lets you buy the machine before the outage.',
        code: 'now        400 req/s at 60% cpu\nheadroom   600 req/s\nplan       1000 req/s by Q2\naction     add 3 nodes in March'
      },
      {
        title: 'The maintenance window',
        body: 'Planned work is scheduled, announced and reversible. The opposite — a change on a Friday afternoon with no rollback — is how a small mistake becomes an incident that nobody can fix in time.',
        code: 'window     Tuesday 10:00-12:00\nnotice     a week ahead, in the channel\nrollback   the command, written down before you start'
      },
      {
        title: 'Change and what went wrong',
        body: 'Most incidents are a change. The link between a deploy and the metrics that broke afterwards is the one piece of information that makes the cause obvious, and it is worth building that link before you need it.',
        code: 'deploy 14:00  ->  error rate 14:05\nrollback 14:08  ->  error rate 14:10\n\n# correlate deploys with metrics, not with memory'
      },
      {
        title: 'The status page',
        body: 'A status page is for customers, and it is different from the dashboards. It says what is affected and when it will be fixed, and it should be updated during the incident rather than after it, because silence reads as "nobody is working on it".',
        code: '# status page entry\nInvestigating  14:10  Elevated error rates on the notes API\nIdentified     14:25  A failed readiness check after the latest release\nMonitoring    14:40  Rollback applied, error rates returning to normal'
      },
      {
        title: 'The dashboard that answers a question',
        body: 'A dashboard is worth building when it answers a question that gets asked during an incident. A wall of charts nobody looks at is a maintenance cost with no return, and each panel should have a name that says what it shows.',
        code: 'panel  "requests per second, by status code"\npanel  "p99 latency, by route"\npanel  "pod restarts, by namespace"'
      },
      {
        title: 'Preparing for the worst',
        body: 'The questions worth answering in advance are the boring ones: who can authorise a change at three in the morning, where is the runbook, how do you get into the cluster, and what happens if the region is down.',
        code: 'access    who else has a break-glass credential\nrunbooks  one per alert, in the repo\nfailover  a second region, tested quarterly'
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
      },
      {
        title: 'Capture the logs first',
        body: 'The log of the crashed container disappears when the pod is replaced, so the first thing to do is write both logs and the events to a file. Everything after that can be redone; this cannot.',
        code: 'kubectl logs notes-7d9f8c-abcde --previous > crash.log\nkubectl logs notes-7d9f8c-abcde > current.log\nkubectl get events -n practice --sort-by=.lastTimestamp > events.txt\nkubectl describe pod notes-7d9f8c-abcde > describe.txt'
      },
      {
        title: 'Copy the filesystem out',
        body: 'The container filesystem holds whatever the application wrote — a config file it generated, a half-written upload, a core dump. Copying it out is the only way to see that state once the pod is gone.',
        code: 'kubectl cp notes-7d9f8c-abcde:/var/log/app/ ./app-logs/\nkubectl cp notes-7d9f8c-abcde:/etc/notes/notes.conf ./notes.conf\n\n# a container that has already exited can still be copied from\nkubectl cp notes-7d9f8c-abcde:/tmp/dump.sql ./dump.sql'
      },
      {
        title: 'A container snapshot',
        body: 'A snapshot is a copy of a container\'s filesystem taken on the node, without going through the container runtime. It is fast and it does not need the container to be running, which is what makes it useful on a pod that is already dead.',
        code: '# on the node, with the container runtime\ncrictl inspecti $(crictl ps -a --name notes | awk \'{print $1}\')\n\n# the committed snapshot of a container\ncrictl inspect <container-id> | head -40'
      },
      {
        title: 'The container filesystem layers',
        body: 'A container\'s filesystem is a writable layer on top of the image layers. The writable layer holds everything that changed while it ran, and that is the part worth keeping when the container misbehaved.',
        code: 'docker inspect --format="{{.GraphDriver.Data.UpperDir}}" <container>\ndocker diff <container>     # what changed in the writable layer\n\ndocker export <container> -o notes.tar\ndocker export <container> | tar -t | head -20'
      },
      {
        title: 'The process tree',
        body: 'When a container will not start, the reason is usually in how the entrypoint was invoked — an argument that is wrong, or a shell that swallowed it. The process tree of the failed container shows what it actually tried.',
        code: 'kubectl get pod notes-7d9f8c-abcde -o jsonpath="{.status.containerStatuses[0].state}"\n#   {"terminated":{"exitCode":127,"reason":"Error"}}\n\nkubectl get pod notes-7d9f8c-abcde -o jsonpath="{.spec.containers[0].command}"'
      },
      {
        title: 'The image that was running',
        body: 'The pod spec records the exact image tag, and the digest is in the pod status. It is worth writing both down, because the tag may have been moved since and the digest is what identifies the bytes that actually ran.',
        code: 'kubectl get pod notes-7d9f8c-abcde -o jsonpath="{.spec.containers[0].image}"\nkubectl get pod notes-7d9f8c-abcde -o jsonpath="{.status.containerStatuses[0].imageID}"\n#   notes:1.4.0\n#   docker-pullable://notes@sha256:9f2b...'
      },
      {
        title: 'The node it ran on',
        body: 'A container that crashes only on one node is usually a problem with that node — a full disk, a broken runtime, a kernel update. The node name from the pod spec is the first thing to write down.',
        code: 'kubectl get pod notes-7d9f8c-abcde -o jsonpath="{.spec.nodeName}"\nkubectl describe node node-1 | grep -A5 "Conditions"\nkubectl describe node node-1 | grep -A5 "Allocated resources"'
      },
      {
        title: 'Events with timestamps',
        body: 'The events are the closest thing to a story of what happened, in order. Saving them sorted by time preserves the sequence, which is the part that matters when the question is "what happened just before it crashed".',
        code: 'kubectl get events -n practice \\\n  --sort-by=.lastTimestamp \\\n  -o custom-columns=TIME:.lastTimestamp,TYPE:.type,REASON:.reason,MESSAGE:.message'
      },
      {
        title: 'A debug container that shares the pod',
        body: 'A temporary container in the same pod can see the same volumes and the same process namespace, so it can look at the files the application wrote without touching the running container. It is the least invasive way to investigate.',
        code: 'kubectl debug -it notes-7d9f8c-abcde --image=nicolaka/netshoot --target=notes\n\n# copy the pod so the original is untouched\nkubectl debug --copy-to notes-debug -it notes-7d9f8c-abcde --image=busybox\nkubectl logs notes-debug'
      },
      {
        title: 'A copy of the whole pod',
        body: 'Copying the pod gives you a second one to experiment with, with the same volumes and the same configuration. It is how you reproduce a failure without taking the original down, and it is safe as long as the copy does not write to the same volumes.',
        code: 'kubectl debug --copy-to notes-debug --image=busybox notes-7d9f8c-abcde\nkubectl get pod notes-debug\nkubectl logs notes-debug\nkubectl delete pod notes-debug'
      },
      {
        title: 'The resource usage at the time',
        body: 'A container that was killed at a memory limit shows that in its exit reason, and the metrics show what it was doing before it died. Both together usually explain an OOM kill.',
        code: 'kubectl describe pod notes-7d9f8c-abcde | grep -A5 "last state"\n#   Reason: OOMKilled\n#   Exit Code: 137\n\nkubectl top pod notes-7d9f8c-abcde\nkubectl top node'
      },
      {
        title: 'Preserving it all',
        body: 'The evidence should end up somewhere durable and attached to the ticket. A tarball of the logs, the describe output and the copied files, with the ticket number in the name, survives the cluster being rebuilt.',
        code: 'mkdir -p evidence/INC-1042\ncp crash.log current.log events.txt describe.txt evidence/INC-1042/\ntar -czf evidence/INC-1042.tar.gz evidence/INC-1042/'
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
      },
      {
        title: 'The overlay network',
        body: 'The pod network is an overlay: a tunnel over the real network, usually VXLAN or IPIP. The pods think they are on their own flat network, and the tunnel is what carries the traffic between nodes.',
        code: 'pod 10.244.1.5  <- the pod thinks this is its address\nnode 10.0.1.10 <- the real address\n\nthe tunnel carries the pod traffic over the node network'
      },
      {
        title: 'The CNI plugin',
        body: 'The CNI plugin is what gives the pods their addresses and wires the network. It is installed separately from the cluster, and the choice of plugin decides how the routing works and which features are available.',
        code: 'calico   policies and routing, the most common\ncilium   eBPF based, fast, good policies\nflannel  simple, layer 2 only\n\nkubectl get pods -n kube-system -l k8s-app=calico-node'
      },
      {
        title: 'The service proxy',
        body: 'kube-proxy watches the services and the endpoints and programs the rules on every node, so a pod on any node can reach the cluster address. In iptables mode it writes rules; in IPVS mode it uses a virtual server; in eBPF mode the CNI plugin does it.',
        code: 'iptables  the default; simple, slow at scale\nipvs      a virtual server; better at scale\neBPF      in the kernel; fastest, needs a newer kernel'
      },
      {
        title: 'Ingress path routing',
        body: 'Path routing sends different paths to different services behind one address. It is the cheapest way to split a service, and it is a layer 7 rule, so the controller has to understand HTTP.',
        code: 'paths:\n  - path: /api\n    pathType: Prefix\n    backend: {service: {name: api, port: {number: 80}}}\n  - path: /\n    pathType: Prefix\n    backend: {service: {name: web, port: {number: 80}}}'
      },
      {
        title: 'Ingress host routing',
        body: 'Host routing sends different names to different services. It is what makes several sites on one address possible, and it is also what the certificate has to match, so the TLS secret is per host.',
        code: 'rules:\n  - host: notes.example.com\n    http: {paths: [{path: /, backend: {service: {name: notes}}}]}\n  - host: shop.example.com\n    http: {paths: [{path: /, backend: {service: {name: shop}}}]}'
      },
      {
        title: 'TLS termination at the ingress',
        body: 'The ingress controller usually holds the certificate and terminates TLS, so the pods behind it speak plain HTTP. That is the common arrangement and it is fine unless the traffic inside the cluster must also be encrypted.',
        code: 'spec:\n  tls:\n    - hosts: [notes.example.com]\n      secretName: notes-tls\n  rules:\n    - host: notes.example.com\n      http: {paths: [...]}'
      },
      {
        title: 'The ingress annotations',
        body: 'Annotations are how the controller is configured for the things the Ingress object does not cover: rewrites, timeouts, the body size, whether to redirect HTTP to HTTPS. They are controller-specific, which is the cost of using them.',
        code: 'annotations:\n  nginx.ingress.kubernetes.io/rewrite-target: /\n  nginx.ingress.kubernetes.io/proxy-body-size: 10m\n  nginx.ingress.kubernetes.io/proxy-read-timeout: "60"'
      },
      {
        title: 'WebSocket through the ingress',
        body: 'A WebSocket is an HTTP request that stays open, and a proxy that times out will cut it. The annotations that raise the timeout and disable buffering are what keep a real-time connection alive.',
        code: 'nginx.ingress.kubernetes.io/proxy-read-timeout: "3600"\nnginx.ingress.kubernetes.io/proxy-send-timeout: "3600"\nnginx.ingress.kubernetes.io/proxy-buffering: "off"'
      },
      {
        title: 'Network policy with egress',
        body: 'The example policies are all about what comes in. An egress policy says what a pod may reach, and it is the one that stops a compromised pod calling home.',
        code: 'spec:\n  podSelector:\n    matchLabels: {app: notes}\n  policyTypes: ["Egress"]\n  egress:\n    - to:\n        - podSelector: {matchLabels: {app: db}}\n      ports:\n        - port: 5432'
      },
      {
        title: 'A policy with namespaces',
        body: 'A `namespaceSelector` picks pods by the namespace they are in rather than by their labels. It is how you say "only the pods in the payments namespace may reach the database".',
        code: 'from:\n  - namespaceSelector:\n      matchLabels:\n        name: payments\n    podSelector:\n      matchLabels:\n        app: db'
      },
      {
        title: 'How a policy is enforced',
        body: 'The policy is evaluated on every connection. The order is: does a policy select this pod at all, and then is this connection allowed by any of them? A pod with no policy allows everything, which surprises people who add one policy and expect the cluster to become closed.',
        code: 'no policy selects the pod -> everything is allowed\nsome policy selects it  -> only what is allowed is allowed\n\nthe default is open'
      },
      {
        title: 'The rate limiters',
        body: 'A rate limiter caps how much a client may ask for. There are three common shapes and they differ in how they treat the boundary: the fixed window counts in blocks, the sliding window counts the last N seconds, and the token bucket allows a burst but smooths the average.',
        code: 'fixed window    100 per minute, counted 00:00-01:00\nsliding window  100 in any 60 seconds\ntoken bucket    100 per minute, burst of 20'
      },
      {
        title: 'Why the fixed window has a boundary problem',
        body: 'A client can send a hundred requests at 59 seconds and a hundred more at 61, and the limiter sees a hundred in each window. The sliding window fixes it by counting the last sixty seconds rather than the current block, at the cost of keeping more state.',
        code: 'fixed:    |---- 100 ----|---- 100 ----|\n           59s              61s      200 in two seconds\n\nsliding:  the last 60 seconds, always'
      },
      {
        title: 'The token bucket',
        body: 'The bucket holds tokens and refills at a steady rate. A request takes a token, and when the bucket is empty the request waits or is refused. The burst size is the depth of the bucket, so a bucket of twenty allows twenty requests at once and then the steady rate.',
        code: 'capacity = 20      the burst\nrate     = 5 / sec  the refill\n\ntake a token or wait for one'
      },
      {
        title: 'Where the limiter state lives',
        body: 'A limiter in one process only limits that process. With several instances the limit has to be shared, and the shared state is a Redis counter — which is why the rate limiter chapter is next to the Redis chapter.',
        code: 'one process:  the counter is in memory\nseveral:      the counter is in Redis\n\n# INCR with an expiry\nconst count = await redis.incr(key);\nif (count === 1) await redis.expire(key, 60);'
      },
      {
        title: 'Limiting per session',
        body: 'Limiting per IP punishes people behind a shared address. Limiting per session or per API key is fairer and it needs an identifier the client actually has. The trade is that a client can get a new identifier and start again, which is why the two are used together.',
        code: 'key = "rl:" + (sessionId || apiKey || ip)\n\n# the stricter of the two limits applies'
      },
      {
        title: 'WebSockets',
        body: 'A WebSocket is one long connection, so the things that matter are different: the handshake, the ping interval that detects a dead connection, and how many connections one client may hold open.',
        code: 'io.on("connection", (socket) => {\n  socket.on("message", (m) => broadcast(m));\n  socket.pingInterval = 25000;\n});'
      },
      {
        title: 'Sharing a session across servers',
        body: 'With several servers behind a load balancer, the session has to live somewhere shared. Storing it in Redis is the usual answer, and the alternative — a sticky session — is simpler but breaks when the server dies.',
        code: '// every server reads the same session store\nconst session = await redis.get("sess:" + sid);\n\n// or: the balancer pins the client to one server\n// which works until that server goes down'
      },
      {
        title: 'Real-time with Socket.IO and Redis',
        body: 'Socket.IO keeps the connection and emits events. The Redis adapter lets several nodes share the same room, so a message published on one node reaches the clients connected to another.',
        code: 'io.adapter(createAdapter(redisClient));\n\nio.to("room:42").emit("message", payload);'
      },
      {
        title: 'VXLAN',
        body: 'VXLAN is the overlay that carries pod traffic between nodes. It wraps an inner Ethernet frame in a UDP packet, so a pod address works across the physical network without the physical network knowing anything about it.',
        code: 'inner frame  the pod-to-pod packet\nouter        UDP with a VXLAN header\n\nthe outer address is the node address'
      },
      {
        title: 'Multi-tenant VXLAN',
        body: 'When several clusters share the same physical network, each one gets its own VXLAN network identifier. The identifier is what keeps their traffic apart, and it is the part that has to be planned rather than chosen.',
        code: 'cluster A  VNI 100010\ncluster B  VNI 100020\n\nthe VNI separates the tenants'
      },
      {
        title: 'Mininet',
        body: 'Mininet makes a network of virtual hosts and switches in one command. It is the tool for practising routing and switching without physical machines, and the hosts are processes, so a command on one is a command on the machine.',
        code: 'mn --topo single,3 --switch ovs --controller none\n\n# the hosts\nh1 ping h2\nh1 ip addr'
      },
      {
        title: 'Building a topology',
        body: 'A Mininet topology names the hosts, the switches and the links, and it is Python. The controller is what programs the forwarding, and a dumb switch forwards by MAC while a controller can make it behave like a router.',
        code: 'class MyTopo(Topo):\n    def build(self):\n        h1 = self.addHost("h1")\n        h2 = self.addHost("h2")\n        s1 = self.addSwitch("s1")\n        self.addLink(h1, s1)\n        self.addLink(h2, s1)'
      },
      {
        title: 'Layer 2 and layer 3',
        body: 'Layer 2 forwarding is by MAC address and stays inside a broadcast domain. Layer 3 forwarding is by IP address and needs a router, because the destination is on a different subnet. The exercise pairs are usually the same topology seen from each layer.',
        code: 'layer 2:  by MAC, inside the subnet\nlayer 3:  by IP, across subnets, needs a gateway\n\nping h2 works in both; the path is not the same'
      },
      {
        title: 'VLANs',
        body: 'A VLAN splits one switch into several logical switches, and the tag in the frame is what keeps them apart. Two hosts on different VLANs cannot talk without a router, which is the whole point of putting them apart.',
        code: 's1 vlan 10\ns1 vlan 20\n\nh1 in vlan 10 and h2 in vlan 20 need a router'
      },
      {
        title: 'ARP',
        body: 'ARP resolves an IP address to a MAC address, and it only works inside a subnet. Every host keeps an ARP cache, and the entry is what a switch uses to send a frame to the right port.',
        code: 'arp -n\n# the mapping from IP to MAC, per subnet'
      },
      {
        title: 'A NAT in Mininet',
        body: 'A NAT gateway rewrites the source address on the way out and the destination on the way back. It is the same mechanism as the cloud NAT gateway, and the masquerade rule is what implements it.',
        code: 'iptables -t nat -A POSTROUTING -s 10.0.0.0/24 -j MASQUERADE\n\n# the private side cannot be reached from outside'
      },
      {
        title: 'Two subnets with routing',
        body: 'Two subnets need a router between them, and the router needs a route to each. In Mininet the router is a host with two interfaces and the forwarding turned on, which is the cleanest way to see what a router actually is.',
        code: 'cat /proc/sys/net/ipv4/ip_forward\n\n# 1\n# and a route on each side'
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
      },
      {
        title: 'Black box and white box',
        body: 'A black box metric comes from the outside: the request rate and the latency as a client sees them. A white box metric comes from inside: how many connections are open, how much of the heap is used. You need the black box to know it is broken and the white box to know why.',
        code: 'black box  request rate, error rate, latency\nwhite box  connections, threads, heap, queue depth\n\nthe first says broken; the second says why'
      },
      {
        title: 'The golden signals',
        body: 'Four numbers cover most services: latency, traffic, errors and saturation. They are the ones to put on the dashboard, because a change in any of them is a change in how the service behaves for a user.',
        code: 'latency      how long\ntraffic      how much\nerrors       how much is failing\nsaturation   how close to the limit'
      },
      {
        title: 'Latency is a distribution',
        body: 'The average hides the problem. A service with a 50 ms average and a 5-second tail is broken for the people in the tail, and the average will not tell you. The percentiles are what you want, and p99 is usually the one that matches the complaint.',
        code: 'p50  the typical request\np95  the slow one in twenty\np99  the slow one in a hundred\n\nthe complaint is about p99'
      },
      {
        title: 'Cardinality',
        body: 'Every unique combination of label values is a separate time series, so a label with a value per user creates a series per user and Prometheus runs out of memory. The rule is that a label holds a bounded set of values, and a user id belongs in a log line rather than in a metric label.',
        code: 'good:  http_requests_total{service="notes",status="200"}\nbad:   http_requests_total{user_id="a8f21"}\n\nbad creates one series per user'
      },
      {
        title: 'What to log',
        body: 'A log line should answer what happened, where, and how to find the request that caused it. The format is JSON so that the fields are searchable, and the level is one of a small set so that the query is predictable.',
        code: '{"ts":"2026-11-28T09:14:22Z","level":"error","service":"notes",\n "request_id":"r-8f21","user":"a8f21","msg":"db connection refused",\n "error":"ECONNREFUSED"}'
      },
      {
        title: 'Log levels',
        body: 'The levels are a filter. An error is something somebody must look at, a warning is something that will be an error later, and info is the narration of what normally happens. The common failure is logging everything at error, which makes the error filter useless.',
        code: 'error    somebody must act\nwarn     it will become an error\ninfo     the normal narration\ndebug    the detail, off in production'
      },
      {
        title: 'Structured logging',
        body: 'The logger takes named fields rather than a formatted string. The result is JSON, and the fields are queryable: `level="error" AND service="notes"` finds exactly the lines you want without reading every line.',
        code: 'logger.info("order created", {order_id: id, total: total})\n\n# vs\nlogger.info(`order created ${id}`)   # not searchable'
      },
      {
        title: 'The correlation identifier',
        body: 'One identifier is generated at the edge and carried through every service, every log line and every span. It is what turns "something failed" into "here are the eleven log lines and the trace for one request".',
        code: 'const requestId = req.headers["x-request-id"] ?? crypto.randomUUID();\nres.setHeader("x-request-id", requestId);\n\nlogger.info("handling", {request_id: requestId});'
      },
      {
        title: 'Where the metrics live',
        body: 'Prometheus is a pull system: it asks each target for its metrics. The alternative is push, where the application sends them to a collector. Pull is simpler to reason about and it means an application that is down is visibly down rather than silently silent.',
        code: 'pull:  prometheus scrapes http://notes:8080/metrics\npush:  the application pushes to a collector\n\nprometheus is a pull system'
      },
      {
        title: 'The scrape and the target',
        body: 'A scrape configuration names the job and the targets and how often to scrape. The job name is a label on every metric from that job, which is what lets one query filter across services.',
        code: 'scrape_configs:\n  - job_name: notes\n    metrics_path: /metrics\n    scrape_interval: 15s\n    static_configs:\n      - targets: ["notes-1:8080", "notes-2:8080"]\n        labels:\n          env: prod'
      },
      {
        title: 'Service discovery',
        body: 'Prometheus has to know the targets. Static lists work for a fixed set of machines; service discovery finds them from Kubernetes, Consul or the cloud, which is what keeps the list right when the machines change.',
        code: 'kubernetes_sd_configs:\n  - role: pod\n    namespaces:\n      names: [notes]\n\n# the pod annotations say what to scrape'
      },
      {
        title: 'Alerting',
        body: 'An alert is a rule that fires when a query crosses a threshold, and the `for` clause is what stops it firing on a blip. The important part is that an alert says what a human should do, not just that a number is high.',
        code: 'alert: NotesErrorRateHigh\n  expr: sum(rate(http_requests_total{status=~"5.."}[5m])) > 1\n  for: 10m\n  labels: {severity: page}\n  annotations:\n    summary: "The notes service is failing"\n    runbook: "https://runbooks.example/notes-error-rate"'
      },
      {
        title: 'Alert fatigue',
        body: 'An alert that is always on is an alert nobody reads. The cure is to make each alert actionable, to route the severe ones to a page and the rest to a ticket, and to delete the ones nobody has ever acted on.',
        code: 'page    a human is needed now\nticket  it can wait until morning\ndelete  nobody has ever done anything about it'
      },
      {
        title: 'The dashboard',
        body: 'A dashboard answers a question. The top row is the service from the outside — rate, errors, latency — and the rows below are the parts. It should be readable at a glance, because the person looking at it is usually doing something else at the same time.',
        code: 'row 1  request rate, error rate, p95 latency\nrow 2  cpu, memory, network\nrow 3  dependency latency, queue depth\n\nthe top row is what to look at first'
      },
      {
        title: 'What to instrument in a service',
        body: 'The request count, the error count and the duration, plus the resources that are closest to their limit. Everything else is a candidate for later, and the test is whether you would ever look at it while something is on fire.',
        code: 'http_requests_total{path,method,status}\nhttp_request_duration_seconds{path,method}\nprocess_resident_memory_bytes\nhttp_requests_in_flight'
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
      },
      {
        title: 'Instant and range vectors',
        body: 'An instant vector is a set of series each with one value at the current moment. A range vector is a set of series each with a range of values, and it is what the range functions take. Almost every query is one of the two applied to the other.',
        code: 'http_requests_total{job="notes"}          instant\nhttp_requests_total{job="notes"}[5m]      range\n\nrate() takes a range; sum() takes either'
      },
      {
        title: 'The selectors',
        body: 'A selector picks the series by name and by labels. The `__name__` form is the explicit way to name a metric, and the matcher operators are `=`, `!=`, `=~` and `!~`, where the `~` ones are regular expressions.',
        code: 'http_requests_total                    by name\n{__name__="http_requests_total"}  the same thing\nhttp_requests_total{status=~"5.."}  a regex match'
      },
      {
        title: 'The rate function',
        body: 'A counter only goes up, so the interesting number is how fast it is going up. `rate` is the average per second over the window, and the window has to be at least four times the scrape interval or the number is noisy.',
        code: 'rate(http_requests_total[5m])\n\nthe window must be at least 4x the scrape interval'
      },
      {
        title: 'The range functions',
        body: '`rate` is a per-second average over the window, `increase` is the total over the window, `irate` is the rate over the last two samples, and `delta` is the change in a gauge. The difference between rate and increase is the multiplier.',
        code: 'rate()      per second\nincrease()  the total over the window\nirate()     the last two samples only\ndelta()    the change in a gauge'
      },
      {
        title: 'Aggregation',
        body: '`sum`, `avg`, `min`, `max` and `count` collapse the series, and `by` and `without` decide what is kept. The usual query sums the series and keeps the labels that identify the thing rather than the thing that made it unique.',
        code: 'sum(rate(http_requests_total[5m])) by (status)\n\nsum(rate(http_requests_total[5m])) without (instance, pod)\n\nby keeps; without drops'
      },
      {
        title: 'The histogram query',
        body: 'A histogram is a set of cumulative counters, one per bucket, and the `le` label is the upper bound. The percentile is computed from the bucket rates, and the `by (le)` is what makes it work.',
        code: 'histogram_quantile(0.95,\n  sum(rate(http_request_duration_seconds_bucket[5m])) by (le)\n)\n\nthe rate first, then the sum, then the quantile'
      },
      {
        title: 'The histogram needs the sum',
        body: 'The quantile cannot be computed per instance, because the buckets of two instances are different series. The sum has to come before the quantile, and forgetting the `by (le)` is the most common PromQL mistake.',
        code: 'wrong:  histogram_quantile(0.95, rate(..._bucket[5m]))\nright:  histogram_quantile(0.95, sum(rate(..._bucket[5m])) by (le))'
      },
      {
        title: 'Binary operators',
        body: 'An operator between two vectors matches the series by their labels. The matching labels have to be the same on both sides, which is why a query that compares a rate to a constant needs `on()` or a vector with the same label set.',
        code: 'rate(http_requests_total[5m]) / rate(http_requests_total{status=~"5.."}[5m])\n\n# the error ratio'
      },
      {
        title: 'Comparing against a target',
        body: 'To compare a rate against a target you need the target to carry the same labels, or you have to drop them from one side. The `on()` clause says which labels are used for the match.',
        code: 'rate(http_requests_total[5m]) > 100\n\n# with a different label set on the right:\n(node_memory_MemAvailable_bytes < bool 0.1)\n  * on(instance) group_left node_memory_MemTotal_bytes'
      },
      {
        title: 'The recording rule',
        body: 'A recording rule stores the result of a query under a new name, so the dashboard and the alerts read a pre-computed series instead of running the heavy query every time they refresh. The name convention carries the meaning.',
        code: '- record: job:notes:requests:rate5m\n  expr: sum(rate(http_requests_total{job="notes"}[5m]))\n\n# level:metric:operations:window'
      },
      {
        title: 'The alerting rule',
        body: 'An alerting rule fires when its expression is true, and the `for` clause holds it true for a while before it fires. The labels say how severe it is and the annotations say what to do, which is the part that makes it useful at three in the morning.',
        code: '- alert: NotesErrorRateHigh\n  expr: job:notes:errors:rate5m > 1\n  for: 10m\n  labels:\n    severity: page\n  annotations:\n    summary: "notes is failing"\n    description: "{{ $value }} errors per second for 10 minutes"'
      },
      {
        title: 'Testing a rule',
        body: 'A rule that has never been tested fires at the wrong time or not at all. The unit test file gives a series of values and the expected result, and the rule is evaluated against it before it is deployed.',
        code: 'promtool test rules tests.yml\n\n# the input series, the evaluation time and the expected result\ninput_series:\n  - series: http_requests_total{status="500"}\n    values: "0+10x10"'
      },
      {
        title: 'The Grafana query',
        body: 'Grafana sends PromQL to Prometheus and draws the result. The variables in the dashboard are the same label matchers, and a dashboard variable lets one panel show several services without being rewritten.',
        code: 'sum(rate(http_requests_total{job=~"$job"}[5m])) by (job)\n\n# $job comes from a variable built from label_values(...)'
      },
      {
        title: 'Federation',
        body: 'Federation is one Prometheus scraping another, and it is how a small cluster of servers keeps a global view without every server holding every metric. The federating server exposes its own aggregate and the others scrape that.',
        code: 'scrape_configs:\n  - job_name: federation\n    honor_labels: true\n    metrics_path: /federate\n    params:\n      match[]: "{job=~\"notes.*\"}"'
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
      },
      {
        title: 'Chunks and indexes',
        body: 'Loki stores the log lines in chunks on object storage and keeps a small index of the labels and the time ranges. A query reads the index to find the chunks, then reads only those chunks, so the cost is proportional to the lines returned rather than the lines stored.',
        code: 'storage   the lines, compressed, in chunks\nindex     the labels and the chunk time ranges\n\nquery cost is driven by what comes back, not by what is there'
      },
      {
        title: 'A stream selector',
        body: 'A stream selector is a set of label matchers in braces. It must contain at least one matcher that does not select everything, which is why `{app=~".+"}` is rejected — it would mean scanning every stream.',
        code: '{app="notes"}\n{namespace="practice", app=~"notes|gateway"}\n{app="notes"} != "container"   # a matcher that is not a label'
      },
      {
        title: 'The line filters',
        body: 'The pipeline after the selector filters the lines themselves. `|=` keeps lines that contain the text, `!=` drops lines that contain it, and `|~` uses a regular expression.',
        code: '{app="notes"} |= "error"\n{app="notes"} |= "error" != "timeout"\n{app="notes"} |~ "(error|fatal)"\n{app="notes"} | json | status >= 500'
      },
      {
        title: 'The JSON parser',
        body: 'When the log line is JSON, the parser turns it into fields, and then the query can filter on those fields the way it filters on labels. It is what makes a status code or a duration filterable rather than a substring match.',
        code: '{app="notes"} | json\n{app="notes"} | json | duration > 1s\n{app="notes"} | json | level="error" | line_format "{{.request_id}} {{.message}}"'
      },
      {
        title: 'The line format',
        body: 'The line format picks what is shown. Used well it turns a log line into a readable table, and used well in a log store it also reduces the bytes that have to be stored.',
        code: '{app="notes"} | json | line_format "{{.timestamp}} {{.level}} {{.request_id}} {{.message}}"\n\n# and the unpacked form for filtering first\n{app="notes"} | json | line_format "{{.msg}}" |~ "timeout"'
      },
      {
        title: 'Counting and rates',
        body: 'The same functions as PromQL work on the count of lines, so you can chart the error rate from logs. It is the way to see a problem that happens too fast to see in the log stream.',
        code: 'count_over_time({app="notes"} |= "error" [5m])\n\nsum by (app) (count_over_time({app="notes"} |= "error" [5m]))\n  / sum by (app) (count_over_time({app="notes"} [5m]))'
      },
      {
        title: 'The metadata',
        body: 'A line carries the stream labels and the timestamp, and the query can return them alongside the text. The label extraction gives you the pod name and the container, which is what tells you which instance produced the line.',
        code: '{app="notes"} | label_format pod=pod, container=container\n\n{app="notes"} | __error__=""'
      },
      {
        title: 'The retention policy',
        body: 'Loki keeps logs for a configured period and deletes them after. Retention is set per tenant, and the number is a cost decision as much as an operational one.',
        code: 'compactor:\n  working_directory: /loki\n  retention_enabled: true\n  retention_period: 720h   # 30 days\n\n# and the chunk retention for the filesystem'
      },
      {
        title: 'Loki in a cluster',
        body: 'Loki is a stateful service with a single binary, and in a cluster it is deployed with a persistent volume and a service in front of it. The read path and the write path are separate components in the newer versions.',
        code: 'apiVersion: apps/v1\nkind: StatefulSet\nmetadata:\n  name: loki\nspec:\n  serviceName: loki\n  template:\n    spec:\n      containers:\n        - name: loki\n          image: grafana/loki:3.0.0\n          args: ["-config.file=/etc/loki/config.yaml"]\n          volumeMounts:\n            - {name: storage, mountPath: /loki}'
      },
      {
        title: 'The cost of logs',
        body: 'Logs are the largest and cheapest thing to store and the most expensive thing to search. The bill is driven by the volume of lines and the number of distinct streams, so the useful move is to ship less and index less.',
        code: 'ship    only what you will search\nindex   a small fixed set of labels\n\n# a new label with a unique value per line is the expensive mistake'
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
      },
      {
        title: 'The agent as a sidecar',
        body: 'A sidecar agent runs in the same pod as the application and reads its log files through the shared volume. It gives every pod its own collector with the right labels, which is the pattern the Helm chart for Loki uses.',
        code: 'containers:\n  - name: app\n    volumeMounts:\n      - {name: logs, mountPath: /var/log/app}\n  - name: promtail\n    image: grafana/promtail:3.0.0\n    args: ["-config.file=/etc/promtail/config.yaml"]\n    volumeMounts:\n      - {name: logs, mountPath: /var/log/app, readOnly: true}'
      },
      {
        title: 'The DaemonSet',
        body: 'A DaemonSet runs one agent per node and reads the logs of all the pods on that node. It is the cheaper pattern for a big cluster, because there is one agent per machine rather than one per pod.',
        code: 'apiVersion: apps/v1\nkind: DaemonSet\nmetadata:\n  name: promtail\nspec:\n  selector:\n    matchLabels: {app: promtail}\n  template:\n    metadata:\n      labels: {app: promtail}\n    spec:\n      hostNetwork: true\n      containers:\n        - name: promtail\n          image: grafana/promtail:3.0.0'
      },
      {
        title: 'The container log format',
        body: 'The runtime writes the container output to a file on the node, one line per message, with the timestamp and the stream. That file is what the agent reads, and reading it directly is the simplest possible collector.',
        code: '/var/log/pods/<namespace>_<pod>_<uid>/<container>/0.log\n\n# the line format\n2026-11-29T10:14:03.221Z stdout F request r-8f21 started'
      },
      {
        title: 'Where the logs go',
        body: 'A log line ends up in one of three places: the runtime file on the node, the journal of the node, or a logging driver that sends it elsewhere. Knowing which one is in use tells you where to read from.',
        code: 'json-file      /var/log/containers/*.log\njournald       journalctl CONTAINER_NAME=notes\nfluentd       -> the fluentd socket\n\nkubectl logs notes   # reads the runtime file, whichever it is'
      },
      {
        title: 'The correlation identifier',
        body: 'The request identifier has to be generated at the edge and passed down in a header, and every service has to write it into its log line. Generating it in each service separately gives you four identifiers for one request.',
        code: '# at the gateway\nX-Request-Id: r-8f21\n\n# in every service\nlogger.info("querying topics", extra={"request_id": request_id})'
      },
      {
        title: 'Structured logging',
        body: 'A structured log is one object per line rather than a sentence. The fields are then filterable, and a log line can be turned into a metric without parsing prose.',
        code: '{"ts":"2026-11-29T10:14:03Z","level":"error","msg":"db timeout","request_id":"r-8f21","duration_ms":1500}'
      },
      {
        title: 'Sampling',
        body: 'Sampling keeps every error and a fraction of the successes. It cuts the volume by an order of magnitude and keeps the information that matters, which is the failures.',
        code: 'keep    every error and warning\nkeep    1% of the successful requests\ndrop    the rest\n\n# and never sample the trace that is already open'
      },
      {
        title: 'The tail buffer',
        body: 'An agent buffers the lines it has not sent yet, so a network blip does not lose them. The buffer has a size limit and an age limit, and a full buffer drops the oldest lines — which is why the age limit matters.',
        code: 'clients:\n  - url: http://loki:3100/loki/api/v1/push\n    batchwait: 1s\n    batchsize: 1048576\n    backoff_config:\n      min_period: 500ms\n      max_period: 5m'
      },
      {
        title: 'What not to log',
        body: 'The things that must never reach a log line are the credentials, the personal data and the whole request body. A log line is copied to several places and kept for months, so anything in it is effectively kept for months.',
        code: 'never   passwords, tokens, api keys\nnever   card numbers, national ids\nnever   the whole request body\n\n# a redactor at the collector catches what the code misses'
      },
      {
        title: 'Searching across services',
        body: 'The value of collecting centrally is one query across everything. A request identifier, an error message or a user id becomes a single search rather than a dozen greps on a dozen machines.',
        code: '{app=~"notes|gateway|auth"} |="r-8f21"\n\n{app=~".+"} | json | status >= 500 | line_format "{{.app}} {{.msg}}"'
      },
      {
        title: 'The retention and the cost',
        body: 'Logs are kept for a set number of days and then deleted. What you keep for a week is enough to debug; what you keep for a year is a cost and a risk, because a leak in the log store is a leak of everything that was ever logged.',
        code: 'days      30 for the application logs\n          90 for the audit log\n          7 for the debug log\n\n# a log store is a place where secrets end up'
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
      },
      {
        title: 'The three kinds of provisioning',
        body: 'Grafana provisions datasources, dashboards and plugins. They are all YAML files on disk that Grafana reads at startup, and the order is datasources first, then dashboards, because a dashboard that references a datasource needs it to exist.',
        code: '/etc/grafana/provisioning/\n  datasources/datasources.yaml\n  dashboards/dashboards.yaml\n  dashboards/notes/*.json\n  plugins/plugins.yaml'
      },
      {
        title: 'Why the uid matters',
        body: 'Every datasource and every dashboard has a uid, and the dashboard JSON refers to the datasource by that uid rather than by name. A generated uid changes on every export, which breaks every panel that referenced it — so the uid is fixed by hand.',
        code: 'datasources:\n  - name: Prometheus\n    uid: notes-prom      # fixed, not generated\n    type: prometheus\n\n# and in the dashboard:\n"datasource": {"type": "prometheus", "uid": "notes-prom"}'
      },
      {
        title: 'The dashboard pull workflow',
        body: 'The loop is: build the dashboard in the UI, export the JSON, commit it, and let the provisioning apply it. The Grafana UI is where you design; the JSON in git is where the truth lives.',
        code: '# 1. design it in the UI\n# 2. Share -> Export -> Save to file\n# 3. commit\n# 4. the provisioning picks it up\n\n# or pull it back out of a running instance\ngrafana-cli --insecure admin dash-export'
      },
      {
        title: 'The folder structure',
        body: 'A provider points at a directory and a folder name. The directory can be a git repository that Grafana clones, which is how a dashboard change gets to the server without a redeploy.',
        code: 'providers:\n  - name: notes\n    folder: Notes\n    type: git\n    disableDeletion: false\n    updateIntervalSeconds: 30\n    options:\n      path: https://github.com/imon/imon-dashboards.git\n      foldersFromPathsStructure: true'
      },
      {
        title: 'The API way',
        body: 'The HTTP API does the same thing from a pipeline: create the datasource, then push the dashboards. It is the way to do it from CI without a running Grafana to export from.',
        code: 'curl -X POST http://grafana:3000/api/datasources \\\n  -H "Authorization: Bearer $TOKEN" \\\n  -H "Content-Type: application/json" \\\n  -d \'{"name":"Prometheus","uid":"notes-prom","type":"prometheus","url":"http://prometheus:9090"}\'\n\ncurl -X POST http://grafana:3000/api/dashboards/db \\\n  -H "Authorization: Bearer $TOKEN" \\\n  -H "Content-Type: application/json" \\\n  -d @dashboard.json'
      },
      {
        title: 'Dashboard variables',
        body: 'A variable is a dropdown on the dashboard that builds part of the query. It is what makes one dashboard work for every service and every environment, and the values come from a query against the datasource.',
        code: 'templating:\n  - name: namespace\n    type: query\n    datasource: {type: prometheus, uid: notes-prom}\n    query: label_values(kube_pod_info, namespace)\n    current: {text: practice, value: practice}\n\n# then used in the panel\nsum(rate(http_requests_total{namespace="$namespace"}[5m]))'
      },
      {
        title: 'The alert in the dashboard',
        body: 'A Grafana alert is a rule and a notification policy. The rule is a query and a threshold, and the policy says where the alert goes and how often it repeats.',
        code: 'groups:\n  - orgId: 1\n    name: notes\n    folder: Notes\n    interval: 1m\n    rules:\n      - uid: notes-error-rate\n        title: High error rate\n        condition: C\n        data:\n          - refId: A\n            datasourceUid: notes-prom\n            model:\n              expr: sum(rate(http_requests_total{status=~"5.."}[5m]))'
      },
      {
        title: 'Keeping the uid stable',
        body: 'The uid changes when the dashboard is created in the UI rather than pushed through the API. The fix is to create the dashboard through the API with the uid you want, and to refuse the ones the UI makes.',
        code: '# a dashboard created in the UI has a generated uid\n# a dashboard pushed with "uid" keeps it\n\n# the CI check: does every dashboard in git have a uid?\ngrep -L \'"uid"\' dashboards/*.json'
      },
      {
        title: 'What not to commit',
        body: 'The exported dashboard JSON sometimes carries the datasource password and the annotation queries that need a token. Those should live in the provisioning or in the environment, not in the dashboard file.',
        code: 'in git       the dashboard JSON, the datasource uid, the variables\nnot in git    the datasource password, the API token'
      },
      {
        title: 'Testing a dashboard',
        body: 'A dashboard that points at a datasource that does not exist still loads, and it shows empty panels. Querying the datasource API for each panel expression is how you find out before somebody else does.',
        code: 'curl -G http://prometheus:9090/api/v1/query \\\n  --data-urlencode \'query=sum(rate(http_requests_total[5m]))\'\n\n# the panel query has to return data, not an error'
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
      },
      {
        title: 'The node metrics',
        body: 'Every node reports whether it is ready, whether it is under pressure, and how much of each resource is allocatable. The allocatable figure is the one to compare against, because it is what the scheduler actually gives away.',
        code: 'kube_node_status_condition{condition="Ready",status="true"}\nkube_node_status_allocatable{resource="cpu"}\nkube_node_status_capacity{resource="memory"}\nkube_node_spec_taint'
      },
      {
        title: 'The pod metrics',
        body: 'The pod-level metrics come from the kubelet and describe what is scheduled and what is running. The phase counters are the cheapest way to see a cluster where something is stuck in Pending.',
        code: 'kube_pod_status_phase{phase="Pending"}\nkube_pod_status_phase{phase="Running"}\nkube_pod_container_status_restarts_total\nkube_pod_container_status_last_terminated_reason{reason="OOMKilled"}'
      },
      {
        title: 'The deployment metrics',
        body: 'The deployment metrics compare what was asked for with what is running. A gap between the desired and the available count is the definition of a degraded service, and it is one number.',
        code: 'kube_deployment_status_replicas_desired\nkube_deployment_status_replicas_available\nkube_deployment_status_replicas_unavailable\n\n# the gap\nexpr: kube_deployment_status_replicas_desired - kube_deployment_status_replicas_available'
      },
      {
        title: 'The state set',
        body: 'The kube-state-metrics service turns the API objects into metrics. Without it there is no way to chart what the cluster contains, because the API server does not expose its state as metrics.',
        code: 'kubectl -n monitoring get deploy kube-state-metrics\nkubectl -n monitoring port-forward svc/kube-state-metrics 8080\ncurl localhost:8080/metrics | head -20'
      },
      {
        title: 'Service discovery in the cluster',
        body: 'Prometheus needs to find the pods to scrape. The annotation tells it a pod should be scraped, and the service discovery config tells it which pods to look at — together they make the scraping work without a hand-written list.',
        code: '- job_name: kubernetes-pods\n  kubernetes_sd_configs:\n    - role: pod\n  relabel_configs:\n    - source_labels: [__meta_kubernetes_pod_annotation_prometheus_io_scrape]\n      action: keep\n      regex: true\n    - source_labels: [__meta_kubernetes_pod_annotation_prometheus_io_port]\n      target_label: __address__\n      replacement: $1:8080'
      },
      {
        title: 'The Grafana deployment',
        body: 'Grafana is deployed with a ConfigMap holding its configuration and a Secret holding the admin password, and a PersistentVolume for the database. The admin password in a Secret rather than in the YAML is the whole point.',
        code: 'volumes:\n  - name: config\n    configMap: {name: grafana-config}\n  - name: storage\n    persistentVolumeClaim: {claimName: grafana-pvc}\nvolumeMounts:\n  - {name: config, mountPath: /etc/grafana/provisioning}\n  - {name: storage, mountPath: /var/lib/grafana}'
      },
      {
        title: 'The namespace dashboard',
        body: 'The dashboard is in three bands: what the cluster looks like, what the workloads look like, and how close everything is to its limit. Reading it from the top down is the habit that makes it useful.',
        code: 'band 1  node ready, pod phase counts, restarts\nband 2  requests per second, error rate, latency by route\nband 3  cpu and memory against requests and limits'
      },
      {
        title: 'The panel query',
        body: 'A panel query should compute the number that matters rather than the raw one. The ratio of used memory to requested memory is the useful figure; the raw bytes are not.',
        code: 'sum(container_memory_working_set_bytes{namespace="$namespace"})\n  / sum(kube_pod_container_resource_requests{namespace="$namespace", resource="memory"})\n\n# and the same for cpu\nsum(rate(container_cpu_usage_seconds_total{namespace="$namespace"}[5m]))\n  / sum(kube_pod_container_resource_requests{namespace="$namespace", resource="cpu"})'
      },
      {
        title: 'The dashboard as code',
        body: 'The dashboard JSON is committed next to the application, and the Grafana sidecar in the pod applies it. That way the dashboard changes in the same pull request as the service it describes.',
        code: 'volumes:\n  - name: dashboards\n    configMap: {name: grafana-dashboards}\ncontainers:\n  - name: grafana\n    image: grafana/grafana:11.0.0\n    volumeMounts:\n      - {name: dashboards, mountPath: /var/lib/grafana/dashboards}'
      },
      {
        title: 'Seeing the cluster in the terminal',
        body: 'A quick cluster check does not need a dashboard. `kubectl top` and `kubectl describe node` give the state of the machines, and the events give the state of the workloads — together they answer most questions.',
        code: 'kubectl top nodes\nkubectl top pods -A --sort-by=memory | head -10\nkubectl describe node node-1 | sed -n "/Allocated resources/,/Events/p"'
      },
      {
        title: 'What to alert on',
        body: 'Alert on the things that mean users are affected: the error rate, the latency and the pod availability. Alerting on a node being busy generates noise, because the cluster reschedules and nothing is wrong.',
        code: 'alert on    error rate, p99 latency, unavailable replicas\ndo not alert on  node cpu, pod restarts, disk usage\n\n# the last three are context, not symptoms'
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
      },
      {
        title: 'The span and its context',
        body: 'A span has a name, a start time, a duration and a parent. The context is the object that carries it, and it is passed implicitly so that every call inside a request ends up under the same trace without anybody passing anything.',
        code: 'with tracer.start_as_current_span("handle-request") as span:\n    span.set_attribute("http.method", "GET")\n    span.set_attribute("http.route", "/topics/{id}")\n    # anything called inside is a child of this span\n    with tracer.start_as_current_span("db-query") as child:\n        child.set_attribute("db.statement", "SELECT * FROM topics WHERE id = $1")'
      },
      {
        title: 'The parent and the children',
        body: 'The trace is a tree. The root span covers the whole request, and each child covers one step inside it. The tree is what tells you where the time went, because a wide span is a dependency and a deep one is a slow function.',
        code: 'trace r-8f21\n  gateway        412ms\n    notes-api    398ms\n      auth         12ms\n      db-query    351ms   <- the slow one\n        pg-exec   340ms'
      },
      {
        title: 'Context propagation',
        body: 'The context crosses the process boundary in a header, normally `traceparent`. Every service that wants to join the trace has to be configured to read and write that header, or it produces a separate trace instead of a child.',
        code: 'traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01\n\ntrace_id:   4bf92f3577b34da6a3ce929d0e0e4736\nspan_id:    00f067aa0ba902b7\nsampled:    01'
      },
      {
        title: 'Auto-instrumentation',
        body: 'The libraries can instrument themselves. A client library patched with OpenTelemetry reports its spans without a line of application code, which is how you get a trace of a framework you did not write.',
        code: '# node\nconst { NodeSDK } = require("@opentelemetry/sdk-node")\nconst { getNodeAutoInstrumentations } = require("@opentelemetry/auto-instrumentations-node")\n\nnew NodeSDK({ instrumentations: [getNodeAutoInstrumentations()] }).start()'
      },
      {
        title: 'The collector configuration',
        body: 'The collector is a pipeline: receivers take the spans in, processors change them, exporters send them out. The processors are where the sampling and the redaction happen, which means the application does not have to do either.',
        code: 'processors:\n  batch: {timeout: 1s, send_batch_size: 1024}\n  memory_limiter:\n    check_interval: 1s\n    limit_percentage: 80\n  attributes/redact:\n    actions:\n      - action: delete\n        key: db.statement\n\nexporters:\n  otlp/tempo:\n    endpoint: tempo:4317\n    tls: {insecure: true}'
      },
      {
        title: 'Tail sampling',
        body: 'Head sampling decides at the start of a trace whether to keep it. Tail sampling decides at the end, when the whole trace is known, so it can keep every slow trace and every error and throw the rest away.',
        code: 'tail_sampling:\n  policies:\n    - name: slow-traces\n      type: latency\n      latency: {threshold_ms: 1000}\n    - name: errors\n      type: status_code\n      status_code: {status_codes: [ERROR]}'
      },
      {
        title: 'The trace to the logs',
        body: 'Tempo stores the trace identifiers as searchable tags, so a log line that carries the trace id can be turned into a trace in one click. That link is what makes the two systems useful together.',
        code: '# in the logs\n{"trace_id":"4bf92f3577b34da6a3ce929d0e0e4736","msg":"querying topics"}\n\n# in Tempo\n{trace_id="4bf92f3577b34da6a3ce929d0e0e4736"}'
      },
      {
        title: 'The metrics to the traces',
        body: 'A spike in the error rate tells you something is wrong, and the exemplars on the histogram point at a trace that shows exactly which span broke. It is the path from "what" to "where" in one click.',
        code: 'histogram_quantile(0.99, sum(rate(http_request_duration_seconds_bucket[5m])) by (le))\n\n# the exemplar on the bucket carries the trace id'
      },
      {
        title: 'What to instrument',
        body: 'Instrument the boundaries rather than every function: the incoming request, the outgoing call, the database query and the queue publish. That gives the shape of the request without the noise of a span per line.',
        code: 'instrument   the inbound request\n            the outbound HTTP call\n            the database query\n            the queue message\n\ndo not instrument every helper'
      },
      {
        title: 'The service name',
        body: 'Every span carries the name of the service that produced it, and that name is what the whole search is built on. It has to be the same string everywhere — in the code, in the dashboards and in the alerts.',
        code: 'Resource.create({\n  "service.name": "notes-api",\n  "service.version": "1.4.0",\n  "deployment.environment.name": "production",\n})'
      },
      {
        title: 'Tempo in a cluster',
        body: 'Tempo is deployed as a stateful set with an object storage bucket for the blocks and a search index for the tags. The bucket is the durable store and the index is the rebuildable one.',
        code: 'tempo:\n  storage:\n    trace:\n      backend: s3\n      s3:\n        bucket: tempo-blocks\n        endpoint: minio:9000\n  search:\n    store: vParquet\n\n# the bucket keeps the data; the index can be rebuilt'
      },
      {
        title: 'The retention and the sampling',
        body: 'Traces are much bigger than logs and much more expensive per byte. Keeping every trace for a month is not affordable at scale, so the usual answer is a short retention and a sampling rate that keeps the interesting ones.',
        code: 'retention    7 days for the traces\nsampling     1% normally, 100% for the errors\n\n# the errors are the ones anybody ever looks at'
      },
      {
        title: 'Reading a trace',
        body: 'The waterfall view is the one that matters: the bars are the spans, the width is the duration, and the nesting is the call structure. The critical path is the chain of spans that added up to the total time.',
        code: 'read the waterfall:\n  which bar is the widest?\n  is it inside the request?\n  is it waiting or working?\n\nwaiting is usually a queue or a lock'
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
      },
      {
        title: 'The regions and the availability zones',
        body: 'A region is a set of availability zones, and each zone is a separate data centre with its own power and network. Running across two zones in one region is cheap and fast; running across two regions is slower and costs the transfer, and it is the difference between surviving a failure and surviving a region.',
        code: 'region    eu-west-1\n  zone a  eu-west-1a\n  zone b  eu-west-1b\n  zone c  eu-west-1c\n\ntwo zones: survives a zone failure\ntwo regions: survives a region failure'
      },
      {
        title: 'The network building blocks',
        body: 'A VPC is the network, a subnet is a slice of it, an internet gateway gives it a door to the internet, a NAT gateway gives the private side a way out, and a route table decides which door each packet uses.',
        code: 'VPC               10.0.0.0/16\nsubnet public     10.0.1.0/24   with an internet gateway\nsubnet private    10.0.2.0/24   with a NAT gateway\nroute table       which door for which destination'
      },
      {
        title: 'Security groups and network ACLs',
        body: 'A security group is attached to an instance and filters what reaches it, and it is stateful: a reply is allowed automatically. A network ACL is attached to a subnet and filters in both directions, and it is stateless, so a reply needs its own rule.',
        code: 'security group  on the instance   stateful    allow the reply automatically\nnetwork ACL     on the subnet    stateless   rules both ways'
      },
      {
        title: 'The EC2 instance',
        body: 'An instance is a virtual machine. The AMI is the template, the instance type is the size, and the key pair is how you get in. The two decisions that matter most are the type and the size of the disk, because they are what the bill follows.',
        code: 'ami           the template\ninstance_type t3.micro\nkey_name      notes-key\n\n# the user data runs as root on first boot\nuser_data = <<-EOF\n  #!/bin/bash\n  apt-get update && apt-get install -y nginx\nEOF'
      },
      {
        title: 'User data',
        body: 'User data is a script that runs once when the instance boots. It is how an instance installs its software and configures itself, and because it runs on every boot of a fresh instance it has to be written to be safe to run twice.',
        code: '#!/bin/bash\nset -euo pipefail\napt-get update\napt-get install -y nginx\nsystemctl enable --now nginx\necho "notes up" > /var/www/html/index.html'
      },
      {
        title: 'IAM',
        body: 'IAM has four pieces. A user is a person, a role is a set of permissions that something assumes, a policy is the permission document, and a group is for people. The rule of thumb is that a machine should assume a role, never use a long-lived key.',
        code: 'user    a person\nrole    permissions to assume\npolicy  the document that says what is allowed\ngroup   users, for permissions at scale\n\nan EC2 instance gets an instance profile with a role'
      },
      {
        title: 'A policy document',
        body: 'A policy is a list of statements. Each statement has an effect, an action and a resource, and the wildcard is how you say "any". The security meaning of a policy is the intersection of the statements, not the union — the allow list wins.',
        code: '{\n  "Version": "2012-10-17",\n  "Statement": [\n    {"Effect": "Allow",\n     "Action": ["s3:GetObject"],\n     "Resource": "arn:aws:s3:::imons-notes/*"}\n  ]\n}'
      },
      {
        title: 'The least privilege rule',
        body: 'Give the policy the smallest set of actions on the smallest set of resources that lets the thing work. A policy with `"Action": "*"` on `"Resource": "*"` is the same as no policy at all, and it is the most common thing found in a review.',
        code: 'bad:   Action: "*"    Resource: "*"\ngood:  Action: ["s3:GetObject"]\n       Resource: "arn:aws:s3:::imons-notes/prod/*"'
      },
      {
        title: 'The load balancer',
        body: 'A load balancer takes the traffic and spreads it over several targets, and it is what lets you replace an instance without the address changing. The three kinds differ in what they understand: layer 4 sees ports, layer 7 sees HTTP.',
        code: 'Network Load Balancer    layer 4  TCP/UDP  fast, static IPs\nApplication Load Balancer layer 7  HTTP   host and path routing\nGateway Load Balancer     layer 4  inserts a virtual appliance'
      },
      {
        title: 'Listeners, target groups and health checks',
        body: 'A listener says what to listen on. A target group says which instances to send to. The health check says how the balancer decides an instance is healthy. A target that fails the health check is taken out of rotation without the balancer being told to stop.',
        code: 'listener     port 443, TLS, forward to the target group\ntarget group  the instances behind the service\nhealth check  GET /healthz every 30s'
      },
      {
        title: 'Serverless with Lambda',
        body: 'A Lambda function is a file of code that runs when something happens. You are billed for the time it runs, not for the time it sits waiting, and the function is scaled out for you — which is the whole point and also the whole limit.',
        code: 'exports.handler = async (event) => {\n  const body = JSON.parse(event.body);\n  await save(body);\n  return {statusCode: 201, body: JSON.stringify({ok: true})};\n};'
      },
      {
        title: 'What triggers a Lambda',
        body: 'An event source calls the function: a timer, an S3 upload, an API Gateway request, a queue message. The function itself is stateless, so anything it needs to remember has to live outside it — usually in a database or in S3.',
        code: 'timer        every 15 minutes\nS3 event     a file was uploaded\nAPI Gateway   an HTTP request arrived\nSQS          a message is waiting'
      },
      {
        title: 'Lambda and a database',
        body: 'A function that opens a database connection and holds it open is a function that will hit the connection limit. The pattern is to connect inside the handler and close it before it returns, and to reuse the connection across warm invocations only when it is safe.',
        code: 'let pool;\n\nexports.handler = async () => {\n  pool ??= await createPool();\n  const rows = await pool.query("select 1");\n  return {rows};\n};'
      },
      {
        title: 'API Gateway',
        body: 'API Gateway is the front door for the functions. It maps a route to a function, adds authorisation and throttling, and it is where the request id that ties the logs together comes from.',
        code: 'GET  /orders    -> ordersFunction\nPOST /orders    -> createOrderFunction\n\nthe gateway adds the auth, the throttle and the request id'
      },
      {
        title: 'S3 and its events',
        body: 'Object storage is a bucket of files addressed by key. It has no directory structure — the slashes in a key are just characters — and it notifies a queue or a function when an object appears, which is what turns it into an event source.',
        code: 's3://imons-notes/incoming/report.csv\n\nthe key is the whole path; the slashes are not folders\n\nbucket notification -> SQS -> a Lambda that processes it'
      },
      {
        title: 'The EKS cluster',
        body: 'EKS is managed Kubernetes. AWS runs the control plane and you run the nodes, so the things you learned about Kubernetes still apply and the only thing that changes is where the API server lives.',
        code: 'aws eks create-cluster --name notes --role-arn <arn> \\\n  --resources-vpc-config <arn>\n\naws eks create-nodegroup --cluster-name notes ...'
      },
      {
        title: 'Node groups and scaling',
        body: 'A node group is a set of instances that run the pods. The cluster autoscaler adds nodes when a pod will not fit and removes them when they are empty, and it is the piece that makes the cluster elastic.',
        code: 'kubectl get nodegroups\naws eks describe-nodegroup --nodegroup-name notes\n\nthe cluster autoscaler adds and removes nodes'
      },
      {
        title: 'The transit gateway',
        body: 'A transit gateway is a router in the middle of several VPCs. Each VPC attaches to it and routes to the others through it, which is how a hub-and-spoke network avoids the full mesh of a peering connection between every pair.',
        code: 'VPC A ---\\\nVPC B ----> transit gateway ---- VPC C\nVPC D ---/\n\none attachment per VPC; routes through the hub'
      },
      {
        title: 'Peering',
        body: 'A VPC peering connection is a direct link between two VPCs. It is simpler than a transit gateway and does not scale past a handful of VPCs, because every pair needs its own connection and its own non-overlapping CIDR ranges.',
        code: 'aws ec2 create-vpc-peering-connection --vpc-id <a> --peer-vpc-id <b>\n\nthe two VPCs must not have overlapping CIDR ranges'
      },
      {
        title: 'VPN and Direct Connect',
        body: 'A VPN goes over the internet encrypted, which is cheap and has variable latency. Direct Connect is a dedicated network link, which is expensive and predictable. Neither needs the CIDR ranges to not overlap, because the traffic is routed rather than bridged.',
        code: 'VPN            over the internet, encrypted\nDirect Connect  a dedicated link, predictable\n\nboth route, so overlapping CIDRs are fine'
      },
      {
        title: 'Client VPN',
        body: 'Client VPN is a managed VPN endpoint that users connect to from their own machines. It is how a remote team reaches a private subnet without exposing anything to the internet.',
        code: 'aws ec2 create-client-vpn-endpoint ...\n\nthe client connects with a certificate and the traffic lands in the VPC'
      },
      {
        title: 'Cost control',
        body: 'The three levers are the size of the instances, how long they run and how much they talk to each other. The last one is the one people forget, because a chatty service between two regions is charged on every gigabyte.',
        code: 'instances:  stop the ones nobody needs at night\ntransfer:   keep the traffic inside the region\nstorage:    a lifecycle rule that archives what nobody reads\n\n+ a budget alarm on every account'
      },
      {
        title: 'The bill, itemised',
        body: 'A bill is a list of lines and every line has a service, a region and a usage type. When a bill surprises, the reading that finds it is: group by service, then by usage type, then look for the one line that is far larger than the others.',
        code: 'group by service:    EC2 ... $1,840   S3 ... $210   NAT ... $980\ngroup by usage type: DataTransfer-Out ... $900\n\nthe NAT gateway is usually the surprise'
      },
      {
        title: 'Tagging',
        body: 'Tags are key-value pairs on every resource, and they are what make a bill readable and a cleanup possible. A tag that is missing is a resource nobody can find later, so the tag policy belongs in the account settings rather than in a person\'s memory.',
        code: 'Key=Project,    Value=notes\nKey=Env,        Value=prod\nKey=Owner,      Value=imon-team\nKey=CostCentre, Value=eng-42'
      },
      {
        title: 'CloudFormation and CDK',
        body: 'CloudFormation is AWS\'s own infrastructure as code and it works with any resource in the account. CDK is a library that generates CloudFormation, so you write the stack in a language and the template is produced for you.',
        code: 'Resources:\n  NotesBucket:\n    Type: AWS::S3::Bucket\n    Properties:\n      BucketName: imons-notes\n\n# CDK: the same thing, in a language'
      },
      {
        title: 'What the AWS CLI actually needs',
        body: 'The CLI works from a profile, and the profile holds a region and a set of credentials. A named profile is how you keep one account per environment and switch between them without changing a script.',
        code: 'aws configure --profile prod\naws sts get-caller-identity --profile prod\n\n# and the environment\nexport AWS_PROFILE=prod'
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
      },
      {
        title: 'Redis',
        body: 'Redis is an in-memory key-value store. Everything is a key and the value is one of a few structures: a string, a hash, a list, a set or a sorted set. It is fast because the work is done in memory, and it is limited because the memory is finite.',
        code: 'SET user:42 "amara" EX 3600\nHSET user:42 email amara@example.com\nLPUSH feed:42 "note-1"\nZADD leaderboard 120 "amara"\n\nTTL user:42   # 3599'
      },
      {
        title: 'The Redis data types',
        body: 'The type is chosen by the operation. A sorted set gives a leaderboard for free because it keeps the scores in order. A hash gives a record without parsing JSON on every read. A bitmap counts things in one bit each, which is how unique visitors are counted cheaply.',
        code: 'string   a value\nhash     a record with fields\nlist     an ordered sequence\nset      unique members\nsorted set  members with scores, in order\nbitmap   one bit per member\nhyperloglog  an approximate count, 12 KB'
      },
      {
        title: 'Expiry and eviction',
        body: 'A key with a time to live disappears. A key without one does not, and when the memory is full Redis evicts according to a policy — usually the least recently used. The two settings are different: the TTL is per key and the policy is the whole server.',
        code: 'SET notes:42 "..." EX 300\n\nmaxmemory-policy allkeys-lru\n\nttl   the key expires\nevict  the server makes room'
      },
      {
        title: 'Persistence',
        body: 'Redis holds the working set in memory and saves it to disk two ways. RDB is a snapshot taken at a point in time, and AOF is a log of every write. RDB is fast and loses the last seconds; AOF is slower to write and loses almost nothing.',
        code: 'RDB  a snapshot: save 900 1\n      fast, loses the last writes\nAOF  a log: appendonly yes\n      slower, loses almost nothing'
      },
      {
        title: 'Replication',
        body: 'A replica holds a copy of the primary and serves reads. The replication is asynchronous, which means a write can be lost if the primary dies before the replica catches up. That is the single most important thing to know about a Redis replica.',
        code: 'primary  ->  replica\n\nasynchronous: a write may not have reached the replica\nthe replica can be promoted, and then it is behind'
      },
      {
        title: 'Redis cluster',
        body: 'The cluster splits the keyspace across shards and each shard is a primary with its own replicas. The client computes which shard owns a key, so the routing is in the client library rather than in a proxy.',
        code: '16384 hash slots spread over the shards\n\nthe client asks the cluster which node holds a slot\nthen it talks to that node'
      },
      {
        title: 'Consistent hashing',
        body: 'When a cache is spread over several nodes, the question is which node owns which key. Modulo hashing puts a key on a node by its number, and adding or removing a node moves most of the keys. Consistent hashing moves only the keys of the node that changed.',
        code: 'modulo:          key % nodes      adding a node moves 3/4 of the keys\nconsistent hash:  a ring of hashes   adding a node moves 1/n of the keys'
      },
      {
        title: 'Virtual nodes',
        body: 'Consistent hashing on a small ring is uneven, because the nodes land at random distances around it. Giving each node several points on the ring — virtual nodes — evens it out, and it is why the ring is divided into many more points than there are nodes.',
        code: 'node A gets 100 points on the ring, node B gets 100\n\nthe distribution evens out\nwithout changing the algorithm'
      },
      {
        title: 'Pub/Sub',
        body: 'Publish sends a message to a channel and every subscriber that is connected right now gets it. There is no history: a subscriber that was not connected missed the message, and there is no way to read it later. That is the difference between pub/sub and a queue.',
        code: 'SUBSCRIBE notifications\nPUBLISH notifications "order 42 shipped"\n\nno history: a subscriber that was away missed it'
      },
      {
        title: 'Streams',
        body: 'A stream is a log of messages with an id, and it is persisted. A consumer reads from a position and can acknowledge the message, which makes it a queue with a history — the middle ground between pub/sub and a plain queue.',
        code: 'XADD events "*" order 42\nXREAD COUNT 10 STREAMS events 0\nXACK events 0-1\n\npersisted, with a read position'
      },
      {
        title: 'Redis transactions',
        body: 'MULTI queues the commands and EXEC runs them in order, so nothing else interleaves. It is not an error rollback: a command that fails inside EXEC fails alone and the rest still run. The optimistic version uses WATCH and abandons the transaction if the key changed.',
        code: 'MULTI\nINCR counter\nEXEC\n\nWATCH balance\nGET balance\nMULTI\nINCRBY balance -10\nEXEC    # fails if the key changed after the WATCH'
      },
      {
        title: 'A cache API with a load balancer',
        body: 'A cache in front of a service is one node or several. With several, the client asks a load balancer which node, and the balancer spreads the requests. The thing to watch is the hit rate: it tells you whether the cache is earning its keep.',
        code: 'client -> load balancer -> cache node (1..N) -> service\n\nhit rate = hits / (hits + misses)\nbelow about 80% and it may not be worth it'
      },
      {
        title: 'Handling a node failure',
        body: 'When a cache node dies, the client has to fail over to another one. The usual approach is to keep a list of nodes and try the next one on failure, and to rebuild the cache from the source of truth rather than trying to replicate it perfectly.',
        code: 'for node in nodes:\n    try:\n        return get_from(node, key)\n    except ConnectionError:\n        continue\n\n# and the cache rebuilds from the database'
      },
      {
        title: 'RabbitMQ',
        body: 'A broker with exchanges and queues. A producer publishes to an exchange, the exchange routes the message to a queue, and a consumer reads the queue. The routing is decided by the exchange type, and the queue is where the durability and the retry settings live.',
        code: 'producer -> exchange -> queue -> consumer\n\nthe exchange decides; the queue remembers'
      },
      {
        title: 'The exchange types',
        body: 'Four kinds. The default exchange routes by the queue name. A direct exchange routes by an exact routing key. A fanout exchange sends to every queue bound to it. A topic exchange routes by a pattern with wildcards, and it is the one that scales the routing rules.',
        code: 'default  by queue name\ndirect   by exact key:    order.created\nfanout   to every bound queue\ntopic    by pattern:      order.*.eu'
      },
      {
        title: 'Binding',
        body: 'A binding is the link between an exchange and a queue, and it carries the routing key. The consumer does not talk to the exchange — it reads the queue — so the queue is the durable part and the exchange is the router.',
        code: 'channel.queue_bind(queue="eu-orders",\n                      exchange="orders",\n                      routing_key="order.created.eu")'
      },
      {
        title: 'Acknowledgements and durability',
        body: 'A message is removed from the queue when it is acknowledged. A queue that is durable survives a broker restart, and a message marked persistent is written to disk. A consumer that dies before acknowledging causes the message to be redelivered, which is the mechanism that makes at-least-once delivery work.',
        code: 'channel.queue_declare(queue="eu-orders", durable=True)\nchannel.basic_publish(exchange="orders", routing_key="order.created.eu",\n                      body=payload, properties=p.BasicProperties(delivery_mode=2))\nchannel.basic_ack(delivery_tag)'
      },
      {
        title: 'Kafka',
        body: 'Kafka is a log. Producers append to a topic, consumers read it from a position, and the position is what makes it replayable. A consumer group is a set of consumers that share the partitions of a topic, and each partition goes to one consumer in the group.',
        code: 'topic: orders\n  partition 0  -> consumer A\n  partition 1  -> consumer B\n\nthe group shares the partitions; each partition is one consumer\'s'
      },
      {
        title: 'Partitions and ordering',
        body: 'Ordering is guaranteed within a partition and not across partitions. If two events must arrive in order, they must go to the same partition, and the key that decides is the one you set on the producer.',
        code: 'producer.send("orders", key=customer_id)\n\nsame customer -> same partition -> ordered\ndifferent customers -> maybe different partitions'
      },
      {
        title: 'Consumer groups and offsets',
        body: 'The consumer commits its offset, and the commit says how far it has read. If it crashes, it resumes from the last commit, so anything after that point is delivered again. That is why the processing has to be idempotent.',
        code: 'consumer.commit()\n\ncrash -> restart from the last commit -> the same messages again\nso the handler must be idempotent'
      },
      {
        title: 'The replication factor',
        body: 'Each partition has replicas, and one of them is the leader that serves the reads and writes. The others follow. Setting the replication factor to three is the usual minimum, and setting the minimum in-sync replicas to two is what keeps a partition available when one broker dies.',
        code: 'replication.factor = 3\nmin.insync.replicas = 2\n\nthe leader serves; the followers follow'
      },
      {
        title: 'Spark',
        body: 'Spark is a distributed engine for data. You describe a transformation and it builds a plan, then the engine decides how to run it — in parallel, across partitions, with the data read from storage. The transformations are lazy until an action asks for a result.',
        code: 'df = spark.read.parquet("s3://imons/events")\nresult = df.filter(df.amount > 100).groupBy("customer").count()\nresult.show()   # the action: now it runs'
      },
      {
        title: 'Partitions and skew',
        body: 'A partition is the unit of parallelism. When one partition has far more rows than the others, the job runs as slowly as that partition — and a join on a low-cardinality key is the usual cause. Salting the hot key is the usual fix.',
        code: 'skew:  99% of the rows in one partition\n\nfix:   salt the hot key so it spreads\na small random number is added to the key'
      },
      {
        title: 'Structured streaming',
        body: 'The streaming API treats a stream as a table that keeps growing. The same operations work on it, and a checkpoint records the progress so the job can resume where it stopped rather than starting over.',
        code: 'events = (spark.readStream.format("kafka")\n         .option("kafka.bootstrap.servers", "broker:9092")\n         .load())\n\nquery = events.writeStream.start()'
      },
      {
        title: 'Temporal',
        body: 'Temporal is a workflow engine. A workflow is a durable function: the state is in the workflow history, so a process that dies mid-way resumes from where it was rather than starting again. That is what makes a long-running process survive a deploy.',
        code: 'async def workflow(order_id: str):\n    await step_one()\n    await step_two()\n\n# each step is recorded; a crash resumes from the last one'
      },
      {
        title: 'Retries and signals',
        body: 'A workflow activity retries with a backoff, and the retry policy is part of the definition rather than something each caller writes. A signal is how the outside world tells a running workflow something: approve this, cancel that.',
        code: 'await workflow.execute_activity(\n    charge_card,\n    retry_policy=RetryPolicy(maximum_attempts=3),\n)\n\nawait workflow.wait_signal("approval")'
      },
      {
        title: 'Parent and child workflows',
        body: 'A child workflow is a workflow started by another workflow, and the parent waits for it. The advantage is that each has its own history, so a long job does not fill the parent\'s history, and the parent can start a thousand children without the parent becoming unreadable.',
        code: 'results = await workflow.execute_child_workflow(\n    process_batch, batch_id,\n)\n\n# each child has its own history'
      },
      {
        title: 'A real-time inference pipeline',
        body: 'The shape that comes up: Kafka for the events, Spark for the stateful part, and a model server for the prediction. Each stage is scaled on its own metric, which is the reason to split it at all.',
        code: 'Kafka -> Spark (features, windowed) -> model server -> Kafka -> store\n\nthe stages scale on different signals'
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
      },
      {
        title: 'The single write and many reads',
        body: 'The first thing to try when the database is the bottleneck is a read replica. One instance takes the writes and the others serve the reads, which fixes a read-heavy workload and does nothing for a write-heavy one.',
        code: 'writes -> the primary\nreads  -> the replicas\n\nthe replica is behind: a read may be stale\nthe primary is a single point of failure'
      },
      {
        title: 'The connection pool',
        body: 'Every connection to a database costs memory on both sides, and opening one per request is what exhausts the server. The pool holds a fixed number open and hands them out, so the limit is a number you chose rather than a number you discovered.',
        code: 'const pool = new Pool({max: 20, idleTimeoutMillis: 30000});\n\n20 connections, reused\nnot one per request'
      },
      {
        title: 'PgBouncer',
        body: 'PgBouncer sits between the application and the database and multiplexes many client connections onto few server connections. It is the answer when the application cannot be changed, because the pool is in the proxy rather than in the code.',
        code: 'client (1000) -> pgbouncer (20) -> postgres (20)\n\npgbouncer holds 20 real connections\nand serves 1000 clients from them'
      },
      {
        title: 'Transaction pooling',
        body: 'PgBouncer has three modes. Session pooling keeps the session state. Transaction pooling hands the server connection back after each transaction, which is the fast mode but breaks anything that relies on session state — a temporary table or a `SET` that lasts.',
        code: 'session      one server connection per client for the session\ntransaction   released after each transaction\nstatement    released after each statement\n\ntransaction mode does not support session state'
      },
      {
        title: 'Sharding',
        body: 'Sharding splits the data across several databases by a key, and each shard owns a slice. It scales writes as well as reads, at the cost of queries that span shards and transactions that span shards no longer being simple.',
        code: 'shard = hash(user_id) % 4\n\nuser 41 -> shard 1\nuser 42 -> shard 2\n\na query across all shards has to fan out'
      },
      {
        title: 'Choosing a shard key',
        body: 'The shard key decides which rows live together, and it is very hard to change. It has to spread the traffic evenly, put the rows that are always queried together in the same shard, and not be a value that grows without bound.',
        code: 'good:  tenant_id   the rows for one tenant are together\nbad:   user_id     a hot user hits one shard\nbad:   timestamp   the newest shard gets all the writes'
      },
      {
        title: 'Citus',
        body: 'Citus turns one PostgreSQL into a distributed one: the tables are distributed across worker nodes and the coordinator splits the query. It works best when the queries touch one shard, which is the same requirement as any other sharding scheme.',
        code: 'coordinator -> worker 1 (shard 0)\n           -> worker 2 (shard 1)\n\nSELECT count(*) FROM orders   # has to fan out\nSELECT * FROM orders WHERE tenant_id = $1   # one worker'
      },
      {
        title: 'The cache layers',
        body: 'There is more than one place to cache. The browser cache is before the network. The CDN cache is before the server. The application cache is in the process. The Redis cache is beside the database. Each one is closer to the user and each one is easier to get wrong.',
        code: 'browser  -> CDN  -> app  -> Redis  -> database\n\nthe closest one is the fastest and the stalest'
      },
      {
        title: 'Cache invalidation',
        body: 'The three ways to keep a cache honest: write through, where the write goes to the cache and the store together; write behind, where the cache is written first and the store is updated asynchronously; and invalidate, where the write goes to the store and the cache entry is deleted.',
        code: 'write through   the write updates both\nwrite behind    the cache first, the store later\ninvalidate      the store, then delete the key'
      },
      {
        title: 'The cache stampede',
        body: 'When a popular key expires, every request at once misses it and every one of them does the same expensive work. The fix is to hold a lock for one of them and let the others wait, or to refresh the key before it expires rather than after.',
        code: 'miss -> one request takes the lock\n     -> the others wait\n     -> the first refreshes the key\n     -> the lock is released'
      },
      {
        title: 'The recursive DNS query',
        body: 'When a resolver has no answer it asks another one, and if that one has no answer it asks another. The chain ends at the authoritative server, and the answer is cached on the way back. The latency of a cold lookup is the sum of every hop.',
        code: 'client -> resolver -> root -> .com -> example.com\n\neach hop is cached on the way back'
      },
      {
        title: 'Compute contention',
        body: 'When several requests compete for the same CPU, they queue and the latency of each one rises. The design answers are to give each part its own resource, to reduce the work per request, or to queue at the front and shed the load rather than let it pile up inside the request.',
        code: 'the CPU is the contended resource\n\nfixes:  more of them, less work each, or shed early'
      },
      {
        title: 'The service breakdown',
        body: 'Splitting a monolith into services buys independent deployment and independent scaling, and costs a network call on every boundary. The split is worth it where the parts change at different rates or scale differently, and not worth it elsewhere.',
        code: 'split where:\n  the parts deploy at different rates\n  the parts scale differently\n\nnot for:\n  a shared transaction\n  a chatty call on every request'
      },
      {
        title: 'The inventory service',
        body: 'The service that owns the stock. It is the one that has to be correct, so it owns its table and nothing else writes to it. The order service asks it, and the answer has to be quick because it is on the checkout path.',
        code: 'inventory service\n  owns: stock\n  exposes: reserve(sku, qty), release(sku, qty)\n\nnothing else writes to the stock table'
      },
      {
        title: 'The order service',
        body: 'The service that owns the orders. It orchestrates: it takes the order, asks inventory to reserve, takes the payment and then confirms. The interesting part is what happens when the payment fails after the reservation — the order has to be marked so it does not sit half-finished.',
        code: 'create order\n  -> reserve the stock\n  -> take the payment\n  -> if the payment fails: release the stock, mark it failed\n  -> else: confirm'
      },
      {
        title: 'The saga',
        body: 'A distributed transaction across services is a saga: a sequence of local transactions with a compensating action for each. There is no rollback across services, so each step needs a way to undo itself, and the process has to be able to stop half way.',
        code: 'step 1  create the order\nstep 2  reserve the stock   -> undo: release\nstep 3  take the payment      -> undo: refund\n\nany step failing starts the undos in reverse'
      },
      {
        title: 'The idempotency key',
        body: 'A client that retries after a timeout does not know whether the first attempt worked. The idempotency key is sent with the request and the server remembers the result, so the retry returns the first answer instead of doing the work twice.',
        code: 'POST /orders\nIdempotency-Key: 8f21-a\n\nthe server stores the key with the result\nand returns the same result on a retry'
      },
      {
        title: 'The rate limit across services',
        body: 'A limit enforced inside one service is a limit for that service. A limit that has to hold across several needs shared state, and the shared state is where the design decision lives: a central store is accurate and a bottleneck, and a local estimate is fast and approximate.',
        code: 'central   exact, one extra hop, one more thing to be up\nlocal     fast, approximate, over-counts under a failure'
      },
      {
        title: 'Testing a microservices system',
        body: 'The pyramid changes shape. There are still unit tests, but the integration tests are where the value is, and the end-to-end test is the expensive one that runs against the deployed system. The contract between services is what the integration test checks.',
        code: 'unit         many, fast\ncontract      the shape each service promises\nintegration   the services together\nend to end    a few, slow, against what is deployed'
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
      },
      {
        title: 'Tail latency',
        body: 'The average hides the problem. A service with a 50ms average and a 5% chance of a 2-second wait is a service where one in twenty requests feels broken, and the average never shows it.',
        code: 'p50   the typical request\np95   the slow request\np99   the one everybody complains about\n\nalways quote p99, never the average'
      },
      {
        title: 'Queueing delay',
        body: 'When a service is at capacity the requests wait, and the waiting is not evenly distributed. The time in the queue grows much faster than the load — at 50% utilisation the wait is small, at 90% it is enormous.',
        code: 'utilisation  wait\n50%          tiny\n80%          noticeable\n90%          very large\n100%         unbounded\n\nrun at 60% and the latency stays flat'
      },
      {
        title: 'The limits of a single machine',
        body: 'A single machine has a CPU limit, a memory limit and a network limit. The design question is which of the three you hit first, because that is the one that needs scaling and the other two are then wasted.',
        code: 'CPU-bound     the computation is the limit\nmemory-bound   the working set is too big\nI/O-bound      the waiting is the limit\n\nscale the one that is actually the limit'
      },
      {
        title: 'Synchronous against asynchronous',
        body: 'A synchronous call waits for the answer, and the latency is the sum of every hop. An asynchronous one hands the work off and returns, and the latency is the hand-off. The trade is a slower single request for a system that does not block.',
        code: 'sync    the caller waits    latency = the sum of the hops\nasync   the caller returns   latency = the hand-off\n\nasync for the work, sync for the answer the user is waiting for'
      },
      {
        title: 'The read path and the write path',
        body: 'Most designs have two paths and they do not look alike. The read path is about serving quickly and is usually where the cache and the replicas are. The write path is about correctness and is usually where the queue and the reconciliation are.',
        code: 'read    cache -> replica -> primary\nwrite   primary -> queue -> downstream\n\ndesign them separately'
      },
      {
        title: 'Idempotency',
        body: 'An operation is idempotent when doing it twice leaves the same state as doing it once. It is what makes a retry safe, and a retry is unavoidable — networks drop responses after the work was done.',
        code: 'POST /orders  with Idempotency-Key: r-8f21\n\nthe key is stored with the result\nthe second call returns the first result'
      },
      {
        title: 'Backpressure',
        body: 'Backpressure is how a slow part of the system tells the fast part to slow down. A bounded queue does it by refusing work when it is full, and the refusal has to be an error the caller can retry, not a hang.',
        code: 'queue full -> 429 or 503 with Retry-After\n\n# an unbounded queue just moves the failure to the memory limit'
      },
      {
        title: 'Consistency models',
        body: 'Strong consistency means every read sees the latest write. Eventual consistency means it will, given time. The middle ground is read-your-writes, which is what a user actually expects: their own change is visible to them.',
        code: 'strong      every read sees the latest write\nevertual      it will, given time\nread-your-writes   your own change is visible to you'
      },
      {
        title: 'Partition tolerance is not optional',
        body: 'In a system with more than one machine, the network will split. Assuming it will not is the assumption that fails at three in the morning, so every design has to say what it does when the machines cannot talk.',
        code: 'during a partition:\n  give up writes -> consistent, some requests fail\n  accept writes   -> available, some reads are stale'
      },
      {
        title: 'The estimation questions',
        body: 'A design interview asks how many users, how much data and how much traffic. The point is not the exact number — it is that you write the assumption down and design against it, so the design can be checked against it later.',
        code: 'DAU           1,000,000\nrequests/user  50 a day\nwrite QPS     580 average, 3,000 at the peak\ndata          10 GB a year'
      },
      {
        title: 'The answer that gets you started',
        body: 'Every design starts with the requirements and the scale, then a sketch, then the API, then the parts. Talking about the cache or the queue before the requirements is how a design ends up solving the wrong problem.',
        code: '1  functional requirements\n2  non-functional: how much, how fast, how available\n3  the sketch\n4  the API\n5  the parts and their scale\n6  the failure cases'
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
      },
      {
        title: 'The chat system',
        body: 'The problem is the connection: millions of people holding a socket open. The answer is a persistent connection layer — WebSockets or long polling — with the messages fanned out from a small number of servers.',
        code: 'client  -> connection server -> pub/sub -> client\n\none server holds many connections\nthe messages go through the bus, not through the server'
      },
      {
        title: 'The video streaming platform',
        body: 'The video is uploaded once and served many times, so the storage and the delivery are separate from the metadata. A CDN caches the chunks near the viewer, and the origin serves the parts that are not cached.',
        code: 'upload -> transcode -> object storage -> CDN\n\nthe origin serves the miss\nthe CDN serves the hit'
      },
      {
        title: 'The news feed and the timeline',
        body: 'A feed is a fan-out problem, and the fan-out is on write for the active users and on read for the rest. A hybrid pushes to the heavy followers and pulls for the rest, and it is the answer almost every real feed settles on.',
        code: 'hybrid:\n  push to the top 100 followers on write\n  pull from the source for everybody else\n  merge and de-duplicate at read time'
      },
      {
        title: 'The ticket booking system',
        body: 'The hard part is the seat. Two people cannot have the same seat, so the booking takes a lock on the row or the seat and holds it for a few minutes. The expiry is what stops a person holding every seat by walking away.',
        code: 'SELECT ... FOR UPDATE  -- hold the seat\n  hold expires in 5 minutes\n  a background job releases the expired holds'
      },
      {
        title: 'The ride hailing service',
        body: 'The hard part is matching: a driver and a rider are both near each other and both moving. The usual design keeps the matching in memory — one process owns the map of the city — and writes the durable record afterwards.',
        code: 'matchmaker (in memory, per city)\n  drivers in a grid\n  riders waiting\n  match by distance and direction\n\nthe trip record goes to the database'
      },
      {
        title: 'The distributed lock',
        body: 'Sometimes one job must happen at a time. A lock in the database with a lease and an owner is enough for most cases, and the lease is the important part — a lock with no expiry is a lock that is never released.',
        code: 'INSERT INTO locks (name, owner, expires_at) VALUES (?, ?, now() + 30s);\n\n# take it only if it is free or expired\n# always release it, including on failure'
      },
      {
        title: 'The search system',
        body: 'A database cannot search inside a document. The answer is an inverted index in a search engine, fed by a change stream from the database, and the index is a copy that is allowed to be a few seconds behind.',
        code: 'postgres -> change data capture -> indexer -> search engine\n\nquery the search engine, not the database'
      },
      {
        title: 'The job scheduler',
        body: 'Work that runs later needs a queue with a time. A cron in every application server duplicates the job; a scheduler service with one leader is what stops that, and the leader is elected rather than assumed.',
        code: 'scheduler (one leader)\n  -> writes the job into the queue at the due time\n  -> a worker takes it\n\nthe leader is elected, not configured'
      },
      {
        title: 'The metrics system',
        body: 'A lot of numbers arrive a second and each one has a label. The answer is a time-series store that keeps the data in a compact form and answers a range query in a fraction of a second, which is what makes the dashboards possible.',
        code: 'metrics -> collector -> time-series store -> query -> dashboard\n\nthe labels are the index\nthe timestamp is the key'
      },
      {
        title: 'The design review questions',
        body: 'The same five questions find the weakness in most designs: what happens when one part is slow, what happens when it is down, what happens when it is overloaded, how do you recover, and how do you know it is broken.',
        code: 'slow      what is the timeout?\ndown      what does the caller see?\noverload  what is the backpressure?\nrecover   what is the rollback?\nbroken    which alert fires?'
      },
      {
        title: 'Say the trade-offs out loud',
        body: 'A design that has no trade-offs is a design that has not been thought about. Every choice you make rules something out, and saying which rule makes the design reviewable.',
        code: '"I am choosing a cache, which means stale reads for up to 60 seconds."\n"I am choosing eventual consistency, which means the follower count may lag."\n"I am choosing a queue, which means the user does not see the result immediately."'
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
      },
      {
        title: 'Write the brief down',
        body: 'A free-form exercise still has requirements, and they are usually hidden in the exercise text. Write them as a checklist before you start, because the thing that gets missed is nearly always the second requirement in the list.',
        code: 'the brief:\n- deploy 10 EC2 instances with Pulumi\n- one of them runs the load balancer\n- the rest are behind it\n- a bucket for the logs\n\nthe checklist is the checklist'
      },
      {
        title: 'Work in small steps',
        body: 'Do one thing at a time and check it works before doing the next. A ten-instance deployment built in one step is very hard to debug; the same deployment built one instance at a time is easy.',
        code: 'for i in 1 2 3 4 5 6 7 8 9 10; do\n  pulumi up --stack "notes-$i"\n  check_it\ndone'
      },
      {
        title: 'Use a scratch pad',
        body: 'Keep the commands you tried and what happened, in a file, outside the deliverable. It saves repeating the same failure and it is the thing you will want when you come back to the exercise in a month.',
        code: '# scratch.md\n- pulumi up --stack notes-1 -> failed: no passphrase set\n  fix: export PULUMI_CONFIG_PASSPHRASE\n- pulumi up --stack notes-1 -> ok'
      },
      {
        title: 'Read the error',
        body: 'An error message usually says exactly what went wrong. The habit of reading the whole message, including the last line, is what turns a long failure into a one-line fix.',
        code: 'error: no such file or directory\n  -> the path is wrong, not the file\nerror: expected 4 arguments, got 3\n  -> the call is missing an argument'
      },
      {
        title: 'Reproduce it first',
        body: 'Before you fix anything, make the failure happen again on purpose. A failure you cannot reproduce is a failure you cannot tell you have fixed.',
        code: 'pulumi up --stack notes-1   # the failure\n# now change one thing\npulumi up --stack notes-1   # does it still fail?'
      },
      {
        title: 'Clean up as you go',
        body: 'Resources cost money and hold ports. A stack that is left running is a bill at the end of the month, and a security group still open is a hole. Destroy what you are not using.',
        code: 'pulumi stack ls\npulumi destroy --stack notes-7\naws ec2 describe-security-groups --filters "Name=tag:Name,Values=notes-*"'
      },
      {
        title: 'The load balancer exercise',
        body: 'A listener on port 80 forwarding to a target group is the shape. The target group holds the instances and the health check decides which of them get traffic, and the health check is where most of the exercise is.',
        code: 'listener  port 80, forward to the target group\ntarget group  the instances, health check GET /\n\n# a target that fails the check is taken out of rotation'
      },
      {
        title: 'The Kubernetes on a worker node',
        body: 'A load balancer in front of a Kubernetes node is an unusual shape, and it is the point of the exercise: the node\'s ports are published and the balancer sits in front of them. The thing to get right is which port the service listens on.',
        code: 'kubectl expose deployment notes --type=NodePort --port=80 --target-port=8080\n\nkubectl get svc notes -o jsonpath="{.spec.ports[0].nodePort}"'
      },
      {
        title: 'The K3s cluster',
        body: 'K3s is a single binary that runs the whole cluster. The install is one command, the kubeconfig is written out, and the server can be a single node for a lab or several for a real one.',
        code: 'curl -sfL https://get.k3s.io | sh -\nsudo k3s server --cluster-init\nexport KUBECONFIG=/etc/rancher/k3s/k3s.yaml'
      },
      {
        title: 'Agent and subagent',
        body: 'A coding agent handles one task end to end. A subagent handles one narrow job inside it, with its own context. Delegating the reading to a subagent keeps the main context for the writing.',
        code: 'the main agent:  reads the brief, plans, writes, checks\nthe subagent:    reads one file and reports what it does\n\nthe main context stays for the work that needs it'
      },
      {
        title: 'Parallel agents',
        body: 'Several independent jobs can run at the same time, and the result is a set of changes that have to be brought together. The rule is that the jobs must not touch the same files, or the merge is where the time goes.',
        code: 'agent A  -> src/auth/\nagent B  -> src/billing/\nagent C  -> tests/\n\ndisjoint directories: the merge is trivial'
      },
      {
        title: 'A long-running job',
        body: 'A job that takes longer than the turn can be put in the background and picked up later. The pattern is to give it a name, write the output somewhere it can be found, and check on it rather than waiting.',
        code: 'run it in the background\n# it writes to a file\n# you come back and read the file\n\n# and the notification arrives when it finishes'
      },
      {
        title: 'Debugging an outage',
        body: 'An outage is read outside in: is the process up, is the port open, is the dependency answering, what does the log say. Each step narrows where the problem is, and skipping a step means guessing.',
        code: '1. is the process running?\n2. is the port listening?\n3. does the dependency answer?\n4. what does the log say?\n5. what changed?'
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
      },
      {
        title: 'Read the whole group first',
        body: 'A group of exercises shares one subject and one setup. Reading all of them before you start tells you what is being tested, which usually turns a sequence of unrelated-feeling tasks into one story with a point.',
        code: 'read all of them first\nnote: what does the group have in common?\nnote: what does the last exercise leave behind?\nnote: what would you be able to explain afterwards?'
      },
      {
        title: 'The shape of a group',
        body: 'Most groups follow the same shape: build it, change one thing, observe what happened, break it, repair it. The middle three are where the learning is, and the last two are where the skill is.',
        code: '1  build the working thing\n2  change one variable\n3  observe the effect\n4  break it deliberately\n5  repair it and explain why'
      },
      {
        title: 'One variable at a time',
        body: 'The reason a group breaks things one at a time is that a failure with two changes in it tells you nothing. Change one thing, observe, write down what happened, then change the next.',
        code: 'change ONE thing\nobserve\nwrite it down\nthen change the next\n\n# two changes at once gives you a result you cannot explain'
      },
      {
        title: 'Write down what you expected',
        body: 'Predicting the result before you run it is what turns an exercise into a test. If the outcome is different from what you expected, that difference is the thing to understand — and it is the thing you will remember later.',
        code: 'expected: the service returns 200 with the new value\nactual:   the service returns 500\nwhy:     the new value has a type the parser rejects'
      },
      {
        title: 'The scratch pad',
        body: 'Because the exercises build on each other, keep the commands that worked and the output they produced. When the fourth exercise fails, the third one is usually the reason, and the scratch pad is where that reason is.',
        code: '# scratch.md\n1. docker compose up -d      -> 2 containers up\n2. break the env var          -> service returned 500\n3. set it back                -> service returned 200\n4. change the port            -> service not reachable\n   because the published port was still the old one'
      },
      {
        title: 'Restore between exercises',
        body: 'Finish each exercise by putting the environment back the way the next one expects it. A group where the third exercise leaves a broken network is a group where the fourth exercise fails for the wrong reason.',
        code: 'docker compose down\ndocker compose up -d\ndocker compose ps   # all healthy before the next exercise'
      },
      {
        title: 'Capture the state',
        body: 'Before you break something, write down what it looked like when it worked: the manifest, the environment, the output. The working state is the reference you compare the broken one against.',
        code: 'kubectl get deployment notes -o yaml > notes-working.yaml\ndocker compose config > compose-working.yaml\ncurl -s localhost:8080/health > health-ok.txt'
      },
      {
        title: 'Read the error properly',
        body: 'The error message is the answer to the exercise. The full stack trace, not the first line of it, and not a summary of it. Most of the time the exception names the file and the line that caused it.',
        code: '# read the whole thing\nTraceback (most recent call last):\n  File "/app/notes/config.py", line 42, in load\n    value = int(os.environ["NOTES_PORT"])\nKeyError: "NOTES_PORT"'
      },
      {
        title: 'Explain it afterwards',
        body: 'The last step of each exercise is saying what was happening and why. If you cannot explain it without looking at the output, the exercise is not finished — that is the test of whether it taught you anything.',
        code: 'explain:\n  what the exercise set up\n  what the change did\n  what the symptom was\n  why that symptom followed from the change'
      },
      {
        title: 'Clean up at the end',
        body: 'A group leaves things behind: containers, volumes, namespaces, files. Clean them up at the end rather than the start of the next session, because a leftover container with the same name is a confusing failure.',
        code: 'docker compose down -v\nkubectl delete namespace practice\nrm -rf ./scratch && git status'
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
      },
      {
        title: 'A health check in compose',
        body: 'Compose can wait for a service to be healthy before starting the one that needs it. The health check is the same command as the one in a Dockerfile, and the condition is what turns a race into a guarantee.',
        code: 'services:\n  db:\n    image: postgres:16\n    healthcheck:\n      test: ["CMD-SHELL", "pg_isready -U postgres"]\n      interval: 5s\n      timeout: 3s\n      retries: 10\n\n  api:\n    build: .\n    depends_on:\n      db:\n        condition: service_healthy'
      },
      {
        title: 'The named volume',
        body: 'The data a container writes has to outlive the container, and a named volume is what makes that true. It is managed by Docker rather than by a path on the host, and it survives `docker compose down` unless the volumes are removed.',
        code: 'services:\n  db:\n    image: postgres:16\n    volumes:\n      - db-data:/var/lib/postgresql/data\n\nvolumes:\n  db-data:\n\ndocker compose down -v   # this one deletes the data'
      },
      {
        title: 'The environment file',
        body: 'Compose reads a `.env` file next to the compose file and substitutes its values. It is where the local development settings live, and it is a file that must not be committed.',
        code: '# .env\nPOSTGRES_PASSWORD=local-dev-password\nDATABASE_URL=postgres://postgres:${POSTGRES_PASSWORD}@db:5432/notes\n\n# .gitignore\n.env'
      },
      {
        title: 'The development loop',
        body: 'In development the code is on the host and the container only has the runtime. The bind mount means an edit is visible immediately, and the container restarts on change because the process manager watches the files.',
        code: 'services:\n  api:\n    build:\n      context: .\n      target: development\n    volumes:\n      - ./src:/app/src\n    command: npm run dev\n    environment:\n      NODE_ENV: development'
      },
      {
        title: 'Building and running in one step',
        body: 'The compose file can build the image and start it, so a developer needs one command rather than three. The `--build` flag forces the image to be rebuilt, and without it compose uses the image it already has.',
        code: 'docker compose up -d --build\ndocker compose build --no-cache\ndocker compose up api      # just one service\n\ndocker compose logs -f --tail=50 api'
      },
      {
        title: 'Troubleshooting a compose stack',
        body: 'The first question is always which container is failing and why. The logs of that one container, and its health status, answer most of it; the rest is usually a missing environment variable or a service name that does not resolve.',
        code: 'docker compose ps\n#   NAME        STATUS\n#   notes-db    Up 2 minutes (healthy)\n#   notes-api   Up 5 seconds (restarting)\n\ndocker compose logs --tail=50 notes-api\ndocker compose exec notes-api env | grep DATABASE'
      },
      {
        title: 'Reproducing production locally',
        body: 'The compose file is the local copy of the production topology. Keeping the same service names, the same environment variables and the same volumes means a bug found locally is a bug that will be found in production too.',
        code: 'same names        notes-db, notes-api, notes-worker\nsame variables    DATABASE_URL, REDIS_URL, LOG_LEVEL\nsame ports        5432, 6379, 8080\n\n# so the local run is a rehearsal, not a different system'
      },
      {
        title: 'Logging in compose',
        body: 'The logs are collected by the daemon and readable with the compose command. The `--follow` flag streams them, and the `--tail` flag keeps the output bounded so the terminal is usable.',
        code: 'docker compose logs -f\ndocker compose logs -f --tail=20 api\ndocker compose logs --no-log-prefix api\ndocker compose logs --since 10m api'
      },
      {
        title: 'Scaling a compose stack',
        body: 'Compose can run several instances of a service, but only in swarm mode, and the instances share the service name so they load-balance between them. For a plain single-host stack, several replicas is usually done by hand or by an orchestrator.',
        code: 'docker compose up -d --scale api=3\ndocker compose ps\n\n# the port has to be a range for more than one\nports:\n  - "8080-8082:8080"'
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
      },
      {
        title: 'The namespace first',
        body: 'A resource that goes into the wrong namespace is a resource you will not find. Creating the namespace and putting everything in it is the first line of every manifest, and it makes the cleanup at the end one command.',
        code: 'kubectl create namespace notes\nkubectl apply -n notes -f .\n\nkubectl get all -n notes\nkubectl delete namespace notes   # takes everything with it'
      },
      {
        title: 'A manifest that applies',
        body: 'A manifest that applies cleanly is one whose kinds are right, whose names are unique in their namespace and whose references point at things that exist. The dry-run is how you find out before the cluster does.',
        code: 'kubectl apply --dry-run=server -f deployment.yaml\nkubectl apply --dry-run=client -f deployment.yaml\n\n# the server dry run validates against the real API'
      },
      {
        title: 'The service and the port',
        body: 'The Service points at the pods by label and the port, and the container port in the pod is what the target port refers to. A Service whose selector does not match the pod labels has no endpoints, and that is the usual reason a service answers nothing.',
        code: 'apiVersion: v1\nkind: Service\nmetadata:\n  name: notes\nspec:\n  selector:\n    app: notes\n  ports:\n    - port: 80\n      targetPort: 8080\n\nkubectl get endpoints notes\n#   NAME    ENDPOINTS\n#   notes   10.244.1.7:8080'
      },
      {
        title: 'The ingress',
        body: 'An Ingress is a router in front of the services. It needs an ingress controller to run in the cluster, and without one the Ingress object exists and nothing happens — which is a common confusion.',
        code: 'apiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata:\n  name: notes\n  annotations:\n    nginx.ingress.kubernetes.io/rewrite-target: /\nspec:\n  rules:\n    - host: notes.example.com\n      http:\n        paths:\n          - path: /\n            pathType: Prefix\n            backend:\n              service:\n                name: notes\n                port: {number: 80}\n\nkubectl get ingress'
      },
      {
        title: 'The resource requests',
        body: 'A request is what the pod reserves and a limit is what it may use. A request with no limit lets the pod take the whole node, and one pod can then take the cluster down.',
        code: 'resources:\n  requests:\n    memory: "128Mi"\n    cpu: "100m"\n  limits:\n    memory: "512Mi"\n    cpu: "500m"\n\nkubectl top pod notes'
      },
      {
        title: 'The disruption budget',
        body: 'A disruption budget says how many pods may be taken down at once. It is what stops a node drain from taking the whole service with it, and it is worth adding to anything with more than one replica.',
        code: 'apiVersion: policy/v1\nkind: PodDisruptionBudget\nmetadata:\n  name: notes\nspec:\n  minAvailable: 1\n  selector:\n    matchLabels:\n      app: notes\n\nkubectl drain node-1   # respects the budget'
      },
      {
        title: 'The HPA',
        body: 'The horizontal autoscaler watches a metric and changes the replica count. It needs the metrics server, and it reacts on a window, so it is always a little behind the load that caused it.',
        code: 'kubectl autoscale deployment/notes --min=3 --max=20 --cpu-percent=70\n\nkubectl get hpa\n#   TARGETS   MINPODS  MAXPODS  REPLICAS  AGE\n#   62%/70%   3        20       3         5m'
      },
      {
        title: 'The network policy',
        body: 'A network policy is a firewall for the pods, and the default is to allow everything. Adding one policy for one pod puts that pod behind a firewall and every other pod is still open.',
        code: 'apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: notes-from-gateway\nspec:\n  podSelector:\n    matchLabels: {app: notes}\n  policyTypes: ["Ingress"]\n  ingress:\n    - from:\n        - podSelector: {matchLabels: {app: gateway}}\n      ports:\n        - {protocol: TCP, port: 8080}'
      },
      {
        title: 'Checking the rollout',
        body: 'A rollout that is stuck is usually new pods that never become ready. The status command says which, and the describe of one of the new pods says why.',
        code: 'kubectl rollout status deployment/notes\n#   waiting for rollout to finish: 1 of 3 updated...\n\nkubectl get pods -l app=notes\nkubectl describe pod <new-pod> | grep -A5 Conditions'
      },
      {
        title: 'Tearing it down',
        body: 'Deleting the namespace removes everything in it, which is the cleanest way to leave a cluster as you found it. The order matters when there are finalizers: the namespace waits for its contents.',
        code: 'kubectl delete namespace notes\nkubectl get namespace notes\n#   Terminating   (it waits for the contents to go)\n\nkubectl get all -n notes   # empty'
      },
      {
        title: 'A checklist',
        body: 'Every one of these exercises needs the same things: the workload, the service, the configuration, the probes, the resources and the rollback. Writing them down once turns each exercise into filling in the same six slots.',
        code: '1  deployment   replicas, image, resources\n2  service      selector, port\n3  config       configmap, secret\n4  probes       liveness, readiness\n5  policy       networkpolicy, pdb\n6  rollback     kubectl rollout undo'
      }
    ],
    exam: 'Deploy a service to a cluster with health checks and a rolling strategy, and say what each one is for.',
    outcome: 'You can take a service into Kubernetes and keep it running through a bad release.'
  }
};
