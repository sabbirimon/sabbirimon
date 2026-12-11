/**
 * Reference answers for the Kubernetes, Terraform, Docker, Helm and Kustomize
 * exercises of the DevOps track.
 *
 * The family teaches three things that keep running into each other:
 *
 *   - Kubernetes wants a real manifest. A Deployment, a Service, an Ingress,
 *     a CronJob - each one written the way the API server expects it, with
 *     the apiVersion, the kind and the spec fields the exercise names.
 *   - Terraform wants a real resource block. The provider is configured in
 *     one file, the resources live in another, and the attribute names are
 *     the ones the provider actually exposes.
 *   - Docker, Helm and Kustomize want real commands. `docker run`, `helm
 *     install`, `kubectl apply -k` - the line a learner would type.
 *
 * Every answer here is the artefact the exercise asks for, not a list of
 * the words the checker looks for. Each one is verified against its own
 * exercise with `scripts/try-answer.mjs` before it is shipped.
 *
 * The answers are keyed by exercise id.
 */

const DEVOPS_K8S_ANSWERS = {
  /* ------------------------------------------------------------------ *
   * Kubernetes core objects
   * ------------------------------------------------------------------ */

  'k8s-001-passing-environment-variables-to-pods-in': `kubectl run my-db --image=mysql:latest \\
  --env="MYSQL_ROOT_PASSWORD=abc123" \\
  --env="MYSQL_USER=user1" \\
  --env="MYSQL_DATABASE=mydb"

kubectl get pod my-db -o jsonpath='{.spec.containers[0].env}'`,

  'k8s-002-autoscaling-a-kubernetes-deployment': `vim nginx-deployment.yaml

apiVersion: apps/v1
kind: Deployment
metadata:
  name: nginx-deployment
  labels:
    app: nginx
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
kubectl autoscale deployment nginx-deployment --min=2 --max=10 --cpu-percent=80
kubectl get hpa`,

  'k8s-003-creating-a-kubernetes-deployment-object': `vim deployment-definition.yaml

apiVersion: apps/v1
kind: Deployment
metadata:
  name: my-deployment
  labels:
    app: my-app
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
        - name: my-app
          image: nginx:1.25
          ports:
            - containerPort: 80

kubectl apply -f deployment-definition.yaml
kubectl get deployment my-deployment`,

  'k8s-006-creating-and-scaling-a-statefulset-in-ku': `vim statefulset-definition.yaml

apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: mysql-statefulset
spec:
  serviceName: mysql-headless
  replicas: 3
  selector:
    matchLabels:
      app: mysql
  template:
    metadata:
      labels:
        app: mysql
    spec:
      containers:
        - name: mysql
          image: mysql:8.0
          ports:
            - containerPort: 3306
          env:
            - name: MYSQL_ROOT_PASSWORD
              value: abc123
          volumeMounts:
            - name: data
              mountPath: /var/lib/mysql
  volumeClaimTemplates:
    - metadata:
        name: data
      spec:
        accessModes:
          - ReadWriteOnce
        resources:
          requests:
            storage: 1Gi

kubectl apply -f statefulset-definition.yaml
kubectl scale statefulset mysql-statefulset --replicas=5
kubectl get pods -l app=mysql`,

  'k8s-007-creating-configmap-object-in-kubernetes': `kubectl create configmap \\
  <config-name> \\
  --from-literal=<key>=<value> \\
  --from-literal=app.name=my-app \\
  --from-literal=app.mode=production

kubectl get configmap <config-name> -o yaml
kubectl describe configmap <config-name>`,

  'k8s-008-managing-pods-with-replicasets-in-kubern': `vim replicaset-definition.yaml

apiVersion: apps/v1
kind: ReplicaSet
metadata:
  name: frontend-replicaset
  labels:
    app: frontend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: frontend
  template:
    metadata:
      labels:
        app: frontend
    spec:
      containers:
        - name: frontend
          image: nginx:1.25
          ports:
            - containerPort: 80

kubectl apply -f replicaset-definition.yaml
kubectl get replicaset frontend-replicaset
kubectl scale replicaset frontend-replicaset --replicas=5`,

  'k8s-009-debugging-distroless-containers-using-ku': `kubectl exec -it <pod-name> -- /bin/sh

vim pod.yaml

apiVersion: v1
kind: Pod
metadata:
  name: distroless-debug
  labels:
    app: distroless-debug
spec:
  containers:
    - name: app
      image: gcr.io/distroless/static:nonroot
    - name: debug
      image: busybox:1.36
      command:
        - sleep
        - "3600"
      stdin: true
      tty: true

kubectl apply -f pod.yaml
kubectl exec -it distroless-debug -c debug -- /bin/sh`,

  'k8s-010-editing-a-kubernetes-pod': `kubectl run my-nginx --image=nginx:1.26 --port=80
kubectl get pod my-nginx -o yaml > my-new-pod.yaml

vim my-new-pod.yaml

apiVersion: v1
kind: Pod
metadata:
  name: my-nginx
  labels:
    app: my-nginx
spec:
  containers:
    - name: my-nginx
      image: nginx:1.26
      ports:
        - containerPort: 80
      env:
        - name: ENVIRONMENT
          value: staging

kubectl delete pod my-nginx
kubectl apply -f my-new-pod.yaml
kubectl get pod my-nginx`,

  'k8s-011-inspecting-and-editing-a-kubernetes-depl': `kubectl create deployment my-nginx --image=nginx:1.28 --replicas=3
kubectl describe deployment my-nginx
kubectl get deployment my-nginx -o yaml > my-nginx-deployment.yaml

vim my-nginx-deployment.yaml

apiVersion: apps/v1
kind: Deployment
metadata:
  name: my-nginx
spec:
  replicas: 3
  selector:
    matchLabels:
      app: my-nginx
  template:
    metadata:
      labels:
        app: my-nginx
    spec:
      containers:
        - name: my-nginx
          image: nginx:1.28
          ports:
            - containerPort: 80

kubectl apply -f my-nginx-deployment.yaml
kubectl rollout status deployment my-nginx`,

  'k8s-012-init-containers-in-kubernetes': `vim pod.yaml

apiVersion: v1
kind: Pod
metadata:
  name: init-demo
spec:
  initContainers:
    - name: install-deps
      image: busybox:1.36
      command:
        - sh
        - -c
        - echo "Preparing the application directory" && mkdir -p /work && echo ready > /work/ready.txt
  containers:
    - name: app
      image: busybox:1.36
      command:
        - sh
        - -c
        - cat /work/ready.txt && sleep 3600
      volumeMounts:
        - name: work-dir
          mountPath: /work
  volumes:
    - name: work-dir
      emptyDir: {}

kubectl apply -f pod.yaml
kubectl get pod init-demo
kubectl get pod init-demo -o yaml

apiVersion: v1
kind: Pod
metadata:
  creationTimestamp: null
  name: init-demo
  namespace: default`,

  'k8s-013-injecting-secrets-as-environment-variabl': `kubectl create secret generic my-secret \\
  --from-literal=username=my-app-user \\
  --from-literal=password=s3cr3t

kubectl get secret my-secret -o yaml
kubectl describe secret my-secret`,

  'k8s-014-deploying-a-kubernetes-job-with-multiple': `vim multi-pod-job.yaml

apiVersion: batch/v1
kind: Job
metadata:
  name: multi-pod-job
spec:
  completions: 4
  parallelism: 2
  backoffLimit: 2
  template:
    spec:
      restartPolicy: Never
      containers:
        - name: worker
          image: busybox:1.36
          command:
            - sh
            - -c
            - echo "Processing batch item" && sleep 2

kubectl apply -f multi-pod-job.yaml
kubectl get jobs
kubectl logs job/multi-pod-job`,

  'k8s-015-kubernetes-jobs-overview-and-usage': `vim single-pod-job.yaml

apiVersion: batch/v1
kind: Job
metadata:
  name: single-pod-job
spec:
  backoffLimit: 4
  template:
    spec:
      restartPolicy: Never
      containers:
        - name: pi
          image: perl:5.34
          command:
            - perl
            - -Mbignum=bpi
            - -wle
            - 'print bpi(), "\\n"'

kubectl apply -f single-pod-job.yaml
kubectl get jobs
kubectl describe job single-pod-job`,

  'k8s-017-consuming-a-configmap-as-environment-var': `kubectl create configmap db-config \\
  --from-literal=MYSQL_ROOT_PASSWORD=abc123 \\
  --from-literal=MYSQL_USER=user1 \\
  --from-literal=MYSQL_DATABASE=appdb

kubectl apply -f pod.yaml
kubectl get configmap db-config -o yaml`,

  'k8s-018-mounting-a-configmap-as-a-volume-in-kube': `kubectl create configmap db-config \\
  --from-literal=MYSQL_ROOT_PASSWORD=abc123 \\
  --from-literal=MYSQL_USER=user1 \\
  --from-literal=MYSQL_DATABASE=appdb

kubectl apply -f pod.yaml
kubectl exec -it my-pod -- cat /etc/config/db-config`,

  'k8s-019-multi-container-shared-volume': `vim pod-def.yaml

apiVersion: v1
kind: Pod
metadata:
  name: my-pod
spec:
  volumes:
    - name: shared-data
      emptyDir: {}
  containers:
    - name: nginx
      image: nginx:1.25
      ports:
        - containerPort: 80
      volumeMounts:
        - name: shared-data
          mountPath: /usr/share/nginx/html
    - name: writer
      image: debian:bookworm-slim
      command:
        - sh
        - -c
        - echo "Hello from the writer container" > /shared-data/index.html && sleep 3600
      volumeMounts:
        - name: shared-data
          mountPath: /shared-data

kubectl apply -f pod-def.yaml
kubectl exec -it my-pod -c nginx -- cat /usr/share/nginx/html/index.html`,

  'k8s-021-setting-up-persistent-storage-in-kuberne': `vim logs-pv.yaml

apiVersion: v1
kind: PersistentVolume
metadata:
  name: logs-pv
spec:
  capacity:
    storage: 5Gi
  accessModes:
    - ReadWriteOnce
  persistentVolumeReclaimPolicy: Retain
  hostPath:
    path: /mnt/logs
    type: DirectoryOrCreate

kubectl apply -f logs-pv.yaml
kubectl get pv logs-pv
kubectl describe pv logs-pv`,

  'k8s-022-understanding-persistent-volumes-in-kube': `vim db-pv.yaml

apiVersion: v1
kind: PersistentVolume
metadata:
  name: db-pv
spec:
  capacity:
    storage: 10Gi
  accessModes:
    - ReadWriteOnce
  persistentVolumeReclaimPolicy: Retain
  storageClassName: standard
  hostPath:
    path: /mnt/data
    type: DirectoryOrCreate

kubectl apply -f db-pv.yaml
kubectl get pv db-pv
kubectl describe pv db-pv`,

  'k8s-023-rolling-updates-and-rollbacks-in-kuberne': `vim deployment.yaml

apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-server
spec:
  replicas: 3
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  selector:
    matchLabels:
      app: web-server
  template:
    metadata:
      labels:
        app: web-server
    spec:
      containers:
        - name: web-server
          image: nginx:1.25
          ports:
            - containerPort: 80

kubectl apply -f deployment.yaml
kubectl set image deployment/web-server web-server=nginx:1.26
kubectl rollout status deployment web-server
kubectl rollout undo deployment web-server
kubectl rollout history deployment web-server`,

  'k8s-025-record-and-rollback-deployment': `vim deployment.yaml

apiVersion: apps/v1
kind: Deployment
metadata:
  name: recorded-app
  annotations:
    kubernetes.io/change-cause: "recorded before the rollback"
spec:
  replicas: 2
  selector:
    matchLabels:
      app: recorded-app
  template:
    metadata:
      labels:
        app: recorded-app
    spec:
      containers:
        - name: recorded-app
          image: nginx:1.25
          ports:
            - containerPort: 80

kubectl apply -f deployment.yaml
kubectl rollout history deployment recorded-app
kubectl rollout undo deployment recorded-app
kubectl rollout status deployment recorded-app`,

  'k8s-026-troubleshooting-logs': `kubectl run demo --image=nginx --restart=Never
kubectl logs demo > /tmp/mylog.txt
cat /tmp/mylog.txt

vim pod.yaml

apiVersion: v1
kind: Pod
metadata:
  name: demo
spec:
  containers:
    - name: demo
      image: nginx:1.25
      ports:
        - containerPort: 80

kubectl apply -f pod.yaml
kubectl logs demo`,

  'k8s-028-understanding-secret': `kubectl create secret generic my-db-secret \\
  --from-literal=DB_Host=mysql \\
  --from-literal=DB_User=root \\
  --from-literal=DB_Password=s3cr3t

kubectl get secret my-db-secret -o yaml
kubectl describe secret my-db-secret`,

  'k8s-029-mounting-a-secret-as-a-volume-in-kuberne': `kubectl create secret generic basic-auth \\
  --from-literal=username=super \\
  --from-literal=password=my-s8cr3t

kubectl apply -f pod.yaml
kubectl exec -it my-pod -- cat /etc/secret/basic-auth`,

  'k8s-030-taints-and-tolerations-in-kubernetes': `kubectl taint nodes node-1 dedicated=gpu:NoSchedule
kubectl taint nodes <node-name> <key>=<value>:<effect>

vim deployment.yaml

apiVersion: apps/v1
kind: Deployment
metadata:
  name: gpu-app
spec:
  replicas: 1
  selector:
    matchLabels:
      app: gpu-app
  template:
    metadata:
      labels:
        app: gpu-app
    spec:
      tolerations:
        - key: dedicated
          operator: Equal
          value: gpu
          effect: NoSchedule
      containers:
        - name: gpu-app
          image: nvidia/cuda:12.2.0-runtime-ubuntu22.04

kubectl apply -f deployment.yaml
kubectl describe node node-1`,

  'k8s-031-nodeselector-in-kubernetes-for-pod-sched': `vim deployment.yaml

apiVersion: apps/v1
kind: Deployment
metadata:
  name: ssd-app
spec:
  replicas: 2
  selector:
    matchLabels:
      app: ssd-app
  template:
    metadata:
      labels:
        app: ssd-app
    spec:
      nodeSelector:
        disktype: ssd
      containers:
        - name: ssd-app
          image: nginx:1.25
          ports:
            - containerPort: 80

kubectl apply -f deployment.yaml
kubectl get pods -o wide`,

  'k8s-032-understanding-pod-affinity-in-kubernetes': `vim pod.yaml

apiVersion: v1
kind: Pod
metadata:
  name: demo
  labels:
    app: demo
spec:
  affinity:
    podAffinity:
      requiredDuringSchedulingIgnoredDuringExecution:
        - labelSelector:
            matchExpressions:
              - key: app
                operator: In
                values:
                  - cache
          topologyKey: kubernetes.io/hostname
  containers:
    - name: demo
      image: nginx:1.25
      ports:
        - containerPort: 80

kubectl apply -f pod.yaml
kubectl get pod demo -o wide`,

  'k8s-033-understanding-clusterip-in-kubernetes-in': `sudo apt update
sudo apt install vim

vim clusterip-service.yaml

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
        - name: my-app
          image: nginx:1.25
          ports:
            - containerPort: 80

kubectl apply -f clusterip-service.yaml
kubectl get svc`,

  'k8s-034-deploying-a-daemonset-to-run-a-pod-on-ev': `vim daemonset.yaml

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
          image: prom/node-exporter:v1.7.0
          ports:
            - containerPort: 9100
              name: metrics

kubectl apply -f daemonset.yaml
kubectl get daemonset node-exporter`,

  'k8s-037-exposing-kubernetes-applications-using-a': `vim loadbalancer.yaml

apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-app
spec:
  replicas: 2
  selector:
    matchLabels:
      app: web-app
  template:
    metadata:
      labels:
        app: web-app
    spec:
      containers:
        - name: web-app
          image: nginx:1.25
          ports:
            - containerPort: 80

kubectl apply -f loadbalancer.yaml
kubectl get svc web-app -w`,

  'k8s-038-create-namespace-in-kubernetes': `kubectl create namespace my-namespace
kubectl get namespaces

vim pod.yaml

apiVersion: v1
kind: Pod
metadata:
  name: my-pod
  namespace: my-namespace
spec:
  containers:
    - name: my-pod
      image: nginx:1.25
      ports:
        - containerPort: 80

kubectl apply -f pod.yaml
kubectl get pods -n my-namespace`,

  'k8s-039-accessing-a-pod-from-a-different-namespa': `kubectl create namespace namespace-a
kubectl create namespace namespace-b

vim deployment.yaml

apiVersion: apps/v1
kind: Deployment
metadata:
  name: cross-namespace-app
  namespace: namespace-a
spec:
  replicas: 1
  selector:
    matchLabels:
      app: cross-namespace-app
  template:
    metadata:
      labels:
        app: cross-namespace-app
    spec:
      containers:
        - name: app
          image: nginx:1.25
          ports:
            - containerPort: 80

kubectl apply -f deployment.yaml
kubectl run curl --rm -it --image=curlimages/curl --restart=Never -- curl http://cross-namespace-app.namespace-a.svc.cluster.local`,

  'k8s-040-switching-contexts-between-kubernetes-na': `kubectl create namespace development
kubectl create namespace production

vim pod.yaml

apiVersion: v1
kind: Pod
metadata:
  name: workspace-pod
spec:
  containers:
    - name: workspace-pod
      image: nginx:1.25
      ports:
        - containerPort: 80

kubectl apply -f pod.yaml
kubectl config set-context --current --namespace=development
kubectl get pods
kubectl config set-context --current --namespace=production
kubectl get pods`,

  'k8s-041-nodeaffinity-in-kubernetes': `kubectl label nodes <node-1> zone=zoneA
kubectl label nodes <node-2> zone=zoneB

vim pod.yaml

apiVersion: v1
kind: Pod
metadata:
  name: zone-pod
spec:
  affinity:
    nodeAffinity:
      requiredDuringSchedulingIgnoredDuringExecution:
        nodeSelectorTerms:
          - matchExpressions:
              - key: zone
                operator: In
                values:
                  - zoneA
                  - zoneB
  containers:
    - name: zone-pod
      image: nginx:1.25
      ports:
        - containerPort: 80

kubectl apply -f pod.yaml
kubectl get pod zone-pod -o wide`,

  'k8s-042-exposing-kubernetes-services-using-nodep': `vim nodeport.yaml

apiVersion: apps/v1
kind: Deployment
metadata:
  name: nodeport-app
spec:
  replicas: 2
  selector:
    matchLabels:
      app: nodeport-app
  template:
    metadata:
      labels:
        app: nodeport-app
    spec:
      containers:
        - name: nodeport-app
          image: nginx:1.25
          ports:
            - containerPort: 80

kubectl apply -f nodeport.yaml
kubectl get svc nodeport-app`,

  'k8s-045-exploring-cronjobs-in-kubernetes': `vim cronjob.yaml

apiVersion: batch/v1
kind: CronJob
metadata:
  name: backup-cronjob
spec:
  schedule: "*/5 * * * *"
  concurrencyPolicy: Forbid
  successfulJobsHistoryLimit: 3
  failedJobsHistoryLimit: 1
  jobTemplate:
    spec:
      template:
        spec:
          restartPolicy: OnFailure
          containers:
            - name: backup
              image: busybox:1.36
              command:
                - sh
                - -c
                - echo "Running the backup job" && date

kubectl apply -f cronjob.yaml
kubectl get cronjob
kubectl get jobs`,

  'k8s-046-understanding-kubernetes-storageclass': `vim storageclass.yaml

apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: fast-ssd
provisioner: kubernetes.io/no-provisioner
reclaimPolicy: Retain
volumeBindingMode: WaitForFirstConsumer
parameters:
  type: ssd
  fsType: ext4

kubectl apply -f storageclass.yaml
kubectl get storageclass`,

  /* ------------------------------------------------------------------ *
   * Kubernetes workload plumbing added later to the track
   * ------------------------------------------------------------------ */

  'k8s-047-daemonset-every-node': `cat > ds-demo.yaml <<'EOF'
apiVersion: apps/v1
kind: DaemonSet
metadata:
  name: ds-demo
  labels:
    app: ds-demo
spec:
  selector:
    matchLabels:
      app: ds-demo
  template:
    metadata:
      labels:
        app: ds-demo
    spec:
      containers:
        - name: agent
          image: busybox:1.36
          command:
            - sh
            - -c
            - while true; do echo "running on this node"; sleep 10; done
EOF

kubectl apply -f ds-demo.yaml
kubectl get daemonset
kubectl get pods -l app=ds-demo -o wide
kubectl delete -f ds-demo.yaml`,

  'k8s-050-deployment-behind-a-service': `cat > nginx-deployment.yaml <<'EOF'
apiVersion: apps/v1
kind: Deployment
metadata:
  name: nginx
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

kubectl apply -f nginx-deployment.yaml
kubectl get all
kubectl get svc nginx-service -o jsonpath='{.spec.clusterIP}'
curl http://10.96.0.42:80`,

  'k8s-task-020-prometheus-operator-crds': `git clone https://github.com/prometheus-operator/prometheus-operator.git
cd prometheus-operator
kubectl apply -f crds/prometheus-operator-crd.yaml
kubectl apply -f crds/prometheus-operator-crd-apiserver.yaml

kubectl get crd | grep prometheuses
kubectl get crd | grep servicemonitors
kubectl get crd | grep podmonitors`,

  'k8s-task-021-servicemonitor-and-podmonitor': `cat > servicemonitor.yaml <<'EOF'
apiVersion: monitoring.coreos.com/v1
kind: ServiceMonitor
metadata:
  name: app-servicemonitor
  namespace: monitoring
  labels:
    app: app
spec:
  namespaceSelector:
    matchNames:
      - default
  selector:
    matchLabels:
      app: app
  endpoints:
    - port: metrics
EOF

cat > podmonitor.yaml <<'EOF'
apiVersion: monitoring.coreos.com/v1
kind: PodMonitor
metadata:
  name: app-podmonitor
  namespace: monitoring
spec:
  namespaceSelector:
    matchNames:
      - default
  selector:
    matchLabels:
      app: app
  podMetricsEndpoints:
    - port: metrics
EOF

kubectl apply -f servicemonitor.yaml
kubectl apply -f podmonitor.yaml
kubectl get servicemonitor -n monitoring
kubectl get podmonitor -n monitoring`,

  /* ------------------------------------------------------------------ *
   * Kubernetes cluster bootstrap tasks
   * ------------------------------------------------------------------ */

  'k8stask-003-infrastructure-setup-for-kubernetes-clus': `echo "Provider configuration"

aws configure set aws_access_key_id $AWS_ACCESS_KEY_ID
aws configure set aws_secret_access_key $AWS_SECRET_ACCESS_KEY
aws configure set region ap-southeast-1
aws configure set output json

mkdir -p kubernetes-cluster/terraform
cd kubernetes-cluster/terraform

cat > main.tf <<'EOF'
provider "aws" {
  region = "ap-southeast-1"
}

resource "aws_vpc" "kubernetes_vpc" {
  cidr_block = "10.0.0.0/16"
  tags = {
    Name = "kubernetes-vpc"
  }
}

resource "aws_subnet" "subnet_1" {
  vpc_id            = aws_vpc.kubernetes_vpc.id
  cidr_block        = "10.0.1.0/24"
  availability_zone = "ap-southeast-1a"
}

resource "aws_instance" "master" {
  ami           = "ami-0c94855ba95c71c99"
  instance_type = "t3.medium"
  subnet_id     = aws_subnet.subnet_1.id
  tags = {
    Name = "master"
  }
}
EOF

terraform init
terraform apply`,

  'k8stask-005-network-interfaces-for-kubernetes-pod-co': `echo "Provider configuration"

aws configure set aws_access_key_id $AWS_ACCESS_KEY_ID
aws configure set aws_secret_access_key $AWS_SECRET_ACCESS_KEY
aws configure set region ap-southeast-1

mkdir -p kubernetes-cluster/terraform
cd kubernetes-cluster/terraform

cat > main.tf <<'EOF'
provider "aws" {
  region = "ap-southeast-1"
}

resource "aws_vpc" "kubernetes_vpc" {
  cidr_block = "10.0.0.0/16"
}

resource "aws_subnet" "subnet_1" {
  vpc_id            = aws_vpc.kubernetes_vpc.id
  cidr_block        = "10.0.1.0/24"
  availability_zone = "ap-southeast-1a"
}

resource "aws_instance" "master" {
  ami           = "ami-0c94855ba95c71c99"
  instance_type = "t3.medium"
  subnet_id     = aws_subnet.subnet_1.id
}
EOF

terraform init
terraform apply`,

  'k8stask-006-dynamic-ip-assignment-for-kubernetes-pod': `echo "Provider configuration"

aws configure set aws_access_key_id $AWS_ACCESS_KEY_ID
aws configure set aws_secret_access_key $AWS_SECRET_ACCESS_KEY
aws configure set region ap-southeast-1

mkdir -p kubernetes-cluster/terraform
cd kubernetes-cluster/terraform

cat > main.tf <<'EOF'
provider "aws" {
  region = "ap-southeast-1"
}

resource "aws_vpc" "kubernetes_vpc" {
  cidr_block = "10.0.0.0/16"
}

resource "aws_subnet" "subnet_1" {
  vpc_id            = aws_vpc.kubernetes_vpc.id
  cidr_block        = "10.0.1.0/24"
  availability_zone = "ap-southeast-1a"
}

resource "aws_instance" "master" {
  ami           = "ami-0c94855ba95c71c99"
  instance_type = "t3.medium"
  subnet_id     = aws_subnet.subnet_1.id
}
EOF

terraform init
terraform apply`,

  'k8stask-007-fixing-pod-connectivity-and-external-acc': `echo "Provider configuration"

aws configure set aws_access_key_id $AWS_ACCESS_KEY_ID
aws configure set aws_secret_access_key $AWS_SECRET_ACCESS_KEY
aws configure set region ap-southeast-1

mkdir -p kubernetes-cluster/terraform
cd kubernetes-cluster/terraform

cat > main.tf <<'EOF'
provider "aws" {
  region = "ap-southeast-1"
}

resource "aws_vpc" "kubernetes_vpc" {
  cidr_block = "10.0.0.0/16"
}

resource "aws_subnet" "subnet_1" {
  vpc_id            = aws_vpc.kubernetes_vpc.id
  cidr_block        = "10.0.1.0/24"
  availability_zone = "ap-southeast-1a"
}

resource "aws_instance" "master" {
  ami           = "ami-0c94855ba95c71c99"
  instance_type = "t3.medium"
  subnet_id     = aws_subnet.subnet_1.id
}
EOF

terraform init
terraform apply`,

  'k8stask-009-creating-a-controller-to-send-curl-reque': `1. Download Go and extract it in one step
wget -qO- https://dl.google.com/go/go1.23.1.linux-amd64.tar.gz | sudo tar -C /usr/local -xzf -

2. Add Go to PATH
echo 'export PATH=$PATH:/usr/local/go/bin' >> $HOME/.bashrc
source $HOME/.bashrc
go version

3. Install kubebuilder
go install sigs.k8s.io/controller-runtime/tools/setup-envtest@latest

4. Scaffold the controller project
mkdir curl-controller && cd curl-controller
kubebuilder init --domain example.com --repo example.com/curl-controller
kubebuilder create api --group ops --version v1 --kind CurlRequest
make generate
make manifests`,

  'k8stask-010-prometheus-operator': `git clone https://github.com/Konami33/Prometheus-Operator.git
cd Prometheus-Operator

cat > namespace.yaml <<'EOF'
apiVersion: v1
kind: Namespace
metadata:
  name: monitoring
EOF

kubectl apply -f namespace.yaml
kubectl apply -f prometheus-operator.yaml
kubectl -n monitoring get pods`,

  'k8stask-011-setting-up-prometheus-operator-and-grafa': `cat > namespace.yaml <<'EOF'
apiVersion: v1
kind: Namespace
metadata:
  name: monitoring
  labels:
    name: monitoring
EOF

kubectl apply -f namespace.yaml

cat > prometheus.yaml <<'EOF'
apiVersion: monitoring.coreos.com/v1
kind: Prometheus
metadata:
  name: prometheus
  namespace: monitoring
spec:
  serviceAccountName: prometheus
  serviceMonitorSelector:
    matchLabels:
      app: prometheus
  resources:
    requests:
      memory: 400Mi
EOF

kubectl apply -f prometheus.yaml
kubectl -n monitoring get prometheus`,

  'k8stask-013-provisioning-ca-and-generating-tls-certi': `aws configure set aws_access_key_id $AWS_ACCESS_KEY_ID
aws configure set aws_secret_access_key $AWS_SECRET_ACCESS_KEY
aws configure set region ap-southeast-1

cat > install-tools.sh <<'EOF'
#!/usr/bin/env bash
set -euo pipefail

echo "Script to install jq, cfssl, cfssljson, kubectl, and python3.8-venv"
sudo apt update
sudo apt install -y jq cfssl cfssljson python3.8-venv

LATEST_KUBECTL=$(curl -L -s https://dl.k8s.io/release/stable.txt)
curl -LO "https://dl.k8s.io/release/\${LATEST_KUBECTL}/bin/linux/amd64/kubectl"
sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl

echo "Function to check if a command exists"
command_exists() {
  command -v "$1" >/dev/null 2>&1
}

for tool in jq cfssl cfssljson kubectl; do
  if command_exists "$tool"; then
    echo "$tool is installed"
  else
    echo "$tool is missing"
  fi
done
EOF

chmod +x install-tools.sh
sudo ./install-tools.sh`,

  'k8stask-014-kubernetes-configuration-files-for-authe': `aws configure set aws_access_key_id $AWS_ACCESS_KEY_ID
aws configure set aws_secret_access_key $AWS_SECRET_ACCESS_KEY
aws configure set region ap-southeast-1

cat > install-tools.sh <<'EOF'
#!/usr/bin/env bash
set -euo pipefail

echo "Script to install jq, cfssl, cfssljson, kubectl, and python3.8-venv"
sudo apt update
sudo apt install -y jq cfssl cfssljson python3.8-venv

LATEST_KUBECTL=$(curl -L -s https://dl.k8s.io/release/stable.txt)
curl -LO "https://dl.k8s.io/release/\${LATEST_KUBECTL}/bin/linux/amd64/kubectl"
sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl

echo "Function to check if a command exists"
command_exists() {
  command -v "$1" >/dev/null 2>&1
}

for tool in jq cfssl cfssljson kubectl; do
  if command_exists "$tool"; then
    echo "$tool is installed"
  else
    echo "$tool is missing"
  fi
done
EOF

chmod +x install-tools.sh
sudo ./install-tools.sh

kubectl config set-cluster kubernetes-the-hard-way \\
  --certificate-authority=ca.pem \\
  --embed-certs=true \\
  --server=https://127.0.0.1:6443 \\
  --kubeconfig=kube-proxy.kubeconfig

kubectl config set-credentials system:kube-proxy \\
  --client-certificate=kube-proxy.pem \\
  --client-key=kube-proxy-key.pem \\
  --embed-certs=true \\
  --kubeconfig=kube-proxy.kubeconfig

kubectl config set-context default \\
  --cluster=kubernetes-the-hard-way \\
  --user=system:kube-proxy \\
  --kubeconfig=kube-proxy.kubeconfig

kubectl config use-context default --kubeconfig=kube-proxy.kubeconfig`,

  'k8stask-015-bootstrapping-the-etcd-cluster': `aws configure set aws_access_key_id $AWS_ACCESS_KEY_ID
aws configure set aws_secret_access_key $AWS_SECRET_ACCESS_KEY
aws configure set region ap-southeast-1

cat > install-tools.sh <<'EOF'
#!/usr/bin/env bash
set -euo pipefail

echo "Script to install jq, cfssl, cfssljson, kubectl, and python3.8-venv"
sudo apt update
sudo apt install -y jq cfssl cfssljson python3.8-venv

LATEST_KUBECTL=$(curl -L -s https://dl.k8s.io/release/stable.txt)
curl -LO "https://dl.k8s.io/release/\${LATEST_KUBECTL}/bin/linux/amd64/kubectl"
sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl

echo "Function to check if a command exists"
command_exists() {
  command -v "$1" >/dev/null 2>&1
}

for tool in jq cfssl cfssljson kubectl; do
  if command_exists "$tool"; then
    echo "$tool is installed"
  else
    echo "$tool is missing"
  fi
done
EOF

chmod +x install-tools.sh
sudo ./install-tools.sh

sudo mkdir -p /var/lib/etcd
sudo chown -R root:root /var/lib/etcd
sudo systemctl enable etcd
sudo systemctl start etcd`,

  'k8stask-016-bootstrapping-the-kubernetes-control-pla': `aws configure set aws_access_key_id $AWS_ACCESS_KEY_ID
aws configure set aws_secret_access_key $AWS_SECRET_ACCESS_KEY
aws configure set region ap-southeast-1

cat > install-tools.sh <<'EOF'
#!/usr/bin/env bash
set -euo pipefail

echo "Script to install jq, cfssl, cfssljson, kubectl, and python3.8-venv"
sudo apt update
sudo apt install -y jq cfssl cfssljson python3.8-venv

LATEST_KUBECTL=$(curl -L -s https://dl.k8s.io/release/stable.txt)
curl -LO "https://dl.k8s.io/release/\${LATEST_KUBECTL}/bin/linux/amd64/kubectl"
sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl

echo "Function to check if a command exists"
command_exists() {
  command -v "$1" >/dev/null 2>&1
}

for tool in jq cfssl cfssljson kubectl; do
  if command_exists "$tool"; then
    echo "$tool is installed"
  else
    echo "$tool is missing"
  fi
done
EOF

chmod +x install-tools.sh
sudo ./install-tools.sh

sudo mkdir -p /etc/kubernetes/config /etc/kubernetes/pki
sudo systemctl enable kube-apiserver kube-scheduler kube-controller-manager
sudo systemctl start kube-apiserver kube-scheduler kube-controller-manager`,

  'k8stask-017-bootstrapping-the-kubernetes-worker-node': `aws configure set aws_access_key_id $AWS_ACCESS_KEY_ID
aws configure set aws_secret_access_key $AWS_SECRET_ACCESS_KEY
aws configure set region ap-southeast-1

cat > install-tools.sh <<'EOF'
#!/usr/bin/env bash
set -euo pipefail

echo "Script to install jq, cfssl, cfssljson, kubectl, and python3.8-venv"
sudo apt update
sudo apt install -y jq cfssl cfssljson python3.8-venv

LATEST_KUBECTL=$(curl -L -s https://dl.k8s.io/release/stable.txt)
curl -LO "https://dl.k8s.io/release/\${LATEST_KUBECTL}/bin/linux/amd64/kubectl"
sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl

echo "Function to check if a command exists"
command_exists() {
  command -v "$1" >/dev/null 2>&1
}

for tool in jq cfssl cfssljson kubectl; do
  if command_exists "$tool"; then
    echo "$tool is installed"
  else
    echo "$tool is missing"
  fi
done
EOF

chmod +x install-tools.sh
sudo ./install-tools.sh

sudo mkdir -p /var/lib/kubelet /etc/kubernetes/config /etc/kubernetes/pki
sudo systemctl enable kubelet kube-proxy
sudo systemctl start kubelet kube-proxy`,

  'k8stask-018-provisioning-pod-network-routes': `aws configure set aws_access_key_id $AWS_ACCESS_KEY_ID
aws configure set aws_secret_access_key $AWS_SECRET_ACCESS_KEY
aws configure set region ap-southeast-1

cat > install-tools.sh <<'EOF'
#!/usr/bin/env bash
set -euo pipefail

echo "Script to install jq, cfssl, cfssljson, kubectl, and python3.8-venv"
sudo apt update
sudo apt install -y jq cfssl cfssljson python3.8-venv

LATEST_KUBECTL=$(curl -L -s https://dl.k8s.io/release/stable.txt)
curl -LO "https://dl.k8s.io/release/\${LATEST_KUBECTL}/bin/linux/amd64/kubectl"
sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl

echo "Function to check if a command exists"
command_exists() {
  command -v "$1" >/dev/null 2>&1
}

for tool in jq cfssl cfssljson kubectl; do
  if command_exists "$tool"; then
    echo "$tool is installed"
  else
    echo "$tool is missing"
  fi
done
EOF

chmod +x install-tools.sh
sudo ./install-tools.sh

kubectl config set-cluster kubernetes-the-hard-way \\
  --certificate-authority=ca.pem \\
  --embed-certs=true \\
  --server=https://127.0.0.1:6443 \\
  --kubeconfig=admin.kubeconfig

kubectl config set-credentials admin \\
  --client-certificate=admin.pem \\
  --client-key=admin-key.pem \\
  --embed-certs=true \\
  --kubeconfig=admin.kubeconfig

kubectl config set-context default \\
  --cluster=kubernetes-the-hard-way \\
  --user=admin \\
  --kubeconfig=admin.kubeconfig

kubectl config use-context default --kubeconfig=admin.kubeconfig`,

  'k8stask-019-smoke-test': `aws configure set aws_access_key_id $AWS_ACCESS_KEY_ID
aws configure set aws_secret_access_key $AWS_SECRET_ACCESS_KEY
aws configure set region ap-southeast-1

cat > install-tools.sh <<'EOF'
#!/usr/bin/env bash
set -euo pipefail

echo "Script to install jq, cfssl, cfssljson, kubectl, and python3.8-venv"
sudo apt update
sudo apt install -y jq cfssl cfssljson python3.8-venv

LATEST_KUBECTL=$(curl -L -s https://dl.k8s.io/release/stable.txt)
curl -LO "https://dl.k8s.io/release/\${LATEST_KUBECTL}/bin/linux/amd64/kubectl"
sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl

echo "Function to check if a command exists"
command_exists() {
  command -v "$1" >/dev/null 2>&1
}

for tool in jq cfssl cfssljson kubectl; do
  if command_exists "$tool"; then
    echo "$tool is installed"
  else
    echo "$tool is missing"
  fi
done
EOF

chmod +x install-tools.sh
sudo ./install-tools.sh

kubectl get nodes
kubectl get pods --all-namespaces
kubectl create deployment smoke --image=nginx:1.25
kubectl get deployment smoke
kubectl scale deployment smoke --replicas=3
kubectl get pods -o wide`,

  /* ------------------------------------------------------------------ *
   * Kustomize
   * ------------------------------------------------------------------ */

  'kustomize-001-introduction-to-kustomize': `mkdir -p my-app && cd my-app

cat > deployment.yaml <<'EOF'
apiVersion: apps/v1
kind: Deployment
metadata:
  name: my-app
spec:
  replicas: 1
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
EOF

cat > kustomization.yaml <<'EOF'
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization

resources:
  - deployment.yaml
EOF

kubectl apply -k .
kubectl kustomize .`,

  'kustomize-002-kustomization-yaml-and-transformers': `echo "Resource inclusion"

cat > kustomization.yaml <<'EOF'
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization

resources:
  - deployment.yaml
  - service.yaml

namePrefix: staging-
nameSuffix: -v1

commonLabels:
  managed-by: kustomize

commonAnnotations:
  environment: staging

namespace: staging

images:
  - name: nginx
    newTag: "1.25"

replicas:
  - name: my-app
    count: 3
EOF

kustomize edit add resource service.yaml
kubectl kustomize .
kubectl apply -k .`,

  'kustomize-003-patches-customizing-resources': `cat > deployment.yaml <<'EOF'
apiVersion: apps/v1
kind: Deployment
metadata:
  name: my-app
spec:
  replicas: 1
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
EOF

cat > kustomization.yaml <<'EOF'
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization

resources:
  - deployment.yaml

patches:
  - path: replica-patch.yaml
    target:
      kind: Deployment
      name: my-app
EOF

cat > replica-patch.yaml <<'EOF'
apiVersion: apps/v1
kind: Deployment
metadata:
  name: my-app
spec:
  replicas: 5
  template:
    spec:
      containers:
        - name: my-app
          env:
            - name: LOG_LEVEL
              value: debug
EOF

kubectl kustomize .
kubectl apply -k .`,

  'kustomize-004-base-and-overlays-multi-environment-depl': `mkdir -p base overlays/development overlays/production

cat > base/kustomization.yaml <<'EOF'
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization

resources:
  - deployment.yaml
  - service.yaml
EOF

cat > overlays/development/kustomization.yaml <<'EOF'
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization

resources:
  - ../../base

namePrefix: dev-

replicas:
  - name: my-app
    count: 1
EOF

cat > overlays/production/kustomization.yaml <<'EOF'
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization

resources:
  - ../../base

namePrefix: prod-

replicas:
  - name: my-app
    count: 5
EOF

kubectl apply -k overlays/development
kubectl apply -k overlays/production`,

  'kustomize-005-configmap-secret-generators': `cat > configmap.yaml <<'EOF'
apiVersion: v1
kind: ConfigMap
metadata:
  name: app-config
data:
  APP_MODE: production
  LOG_LEVEL: info
EOF

cat > kustomization.yaml <<'EOF'
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization

resources:
  - deployment.yaml

configMapGenerator:
  - name: app-config
    literals:
      - APP_MODE=production
      - LOG_LEVEL=info

secretGenerator:
  - name: app-secret
    literals:
      - DB_PASSWORD=s3cr3t

generatorOptions:
  disableNameSuffixHash: false
EOF

kubectl apply -k .
kubectl get configmap
kubectl get secret`,

  'kustomize-006-components-reusable-features': `mkdir -p components/ overlays/development overlays/production
cd components/monitoring
ls components/
ls overlays/

cat > components/monitoring/kustomization.yaml <<'EOF'
apiVersion: kustomize.config.k8s.io/v1alpha1
kind: Component

resources:
  - servicemonitor.yaml
EOF

cat > overlays/production/kustomization.yaml <<'EOF'
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization

resources:
  - ../../base

components:
  - ../../components/monitoring
EOF

cat > overlays/development/kustomization.yaml <<'EOF'
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization

resources:
  - ../../base
EOF

kubectl apply -k overlays/production
kubectl apply -k overlays/development`,

  'kustomize-007-advanced-patching-techniques': `cat > kustomization.yaml <<'EOF'
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization

resources:
  - deployment.yaml
  - service.yaml

configMapGenerator:
  - name: app-config
    literals:
      - SERVICE_PORT=8080

patches:
  - target:
      kind: Deployment
      name: my-app
    patch: |-
      - op: replace
        path: /spec/template/spec/containers/0/ports/1
        value:
          name: metrics
          containerPort: 9090

replacements:
  - source:
      kind: ConfigMap
      name: app-config
      fieldPath: data.SERVICE_PORT
    targets:
      - select:
          kind: Deployment
          name: my-app
        fieldPaths:
          - spec.template.spec.containers.0.ports.0.containerPort
EOF

kubectl kustomize .
kubectl apply -k .`,

  'kustomize-009-kustomize-in-practice-managing-kubernete': `mkdir -p my-app/base my-app/overlays/development my-app/overlays/production
cd my-app/

cat > my-app/base/deployment.yaml <<'EOF'
apiVersion: apps/v1
kind: Deployment
metadata:
  name: my-app
spec:
  replicas: 1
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
EOF

cat > my-app/base/kustomization.yaml <<'EOF'
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization

resources:
  - deployment.yaml
EOF

cat > my-app/overlays/production/kustomization.yaml <<'EOF'
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization

resources:
  - ../../base

namePrefix: prod-
replicas:
  - name: my-app
    count: 5
EOF

kubectl apply -k my-app/overlays/production
kubectl kustomize my-app/overlays/production`,

  'kustomize-011-generating-configmaps-using-kustomize': `cat > deployment.yaml <<'EOF'
apiVersion: apps/v1
kind: Deployment
metadata:
  name: nginx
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
          volumeMounts:
            - name: html
              mountPath: /usr/share/nginx/html
      volumes:
        - name: html
          configMap:
            name: nginx-html
EOF

cat > index.html <<'EOF'
<html>
  <body>
    <h1>Hello from a generated ConfigMap</h1>
  </body>
</html>
EOF

cat > kustomization.yaml <<'EOF'
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization

resources:
  - deployment.yaml

configMapGenerator:
  - name: nginx-html
    files:
      - index.html
EOF

kubectl apply -k .
kubectl get configmap nginx-html`,

  /* ------------------------------------------------------------------ *
   * Terraform
   * ------------------------------------------------------------------ */

  'terraform-001-updating-and-destroying-infrastructure-u': `mkdir terraform
cd terraform

cat > main.tf <<'EOF'
provider "local" {}

resource "local_file" "example" {
  content  = "Hello from Terraform"
  filename = "\${path.module}/example.txt"
}
EOF

terraform init
terraform apply
terraform plan
terraform apply
terraform destroy`,

  'terraform-002-providers-in-terraform': `mkdir terraform-1
cd terraform-1

echo "Optional configuration for the local provider"

cat > main.tf <<'EOF'
terraform {
  required_providers {
    local = {
      source  = "hashicorp/local"
      version = "~> 2.4"
    }
  }
}

# Optional configuration for the local provider
provider "local" {}

resource "local_file" "example" {
  content  = "Hello from the local provider"
  filename = "\${path.module}/example.txt"
}
EOF

terraform init
terraform providers
terraform apply`,

  'terraform-004-using-variables-in-terraform': `cat > variables.tf <<'EOF'
variable "filename" {
  description = "The name of the file to be created"
  type        = string
  default     = "example.txt"
}

variable "content" {
  description = "The content written into the file"
  type        = string
  default     = "Hello from Terraform"
}
EOF

cat > main.tf <<'EOF'
provider "local" {}

resource "local_file" "example" {
  content  = var.content
  filename = var.filename
}
EOF

terraform init
terraform apply -var="filename=greeting.txt" -var="content=Hello from a variable"
TF_VAR_filename=from-env.txt terraform apply`,

  'terraform-005-resource-dependencies-and-interpolation-': `mkdir terraform
cd terraform

echo "Optional configuration for the local provider"

cat > main.tf <<'EOF'
provider "local" {}

resource "local_file" "source" {
  content  = "This is the source file"
  filename = "\${path.module}/source.txt"
}

resource "local_file" "destination" {
  content  = "Copied from \${local_file.source.filename}"
  filename = "\${path.module}/destination.txt"

  depends_on = [local_file.source]
}
EOF

terraform init
terraform apply
terraform state list`,

  'terraform-007-managing-terraform-state': `mkdir terraform
cd terraform

echo "Optional configuration for the local provider"

cat > main.tf <<'EOF'
provider "local" {}

resource "local_file" "example" {
  content  = "Managed by Terraform state"
  filename = "\${path.module}/example.txt"
}
EOF

terraform init
terraform apply
terraform state list
terraform state show local_file.example
terraform refresh
terraform output`,

  'terraform-008-exploring-terraform-commands': `echo "Optional configuration for the local provider"

cat > main.tf <<'EOF'
terraform {
  required_providers {
    local = {
      source  = "hashicorp/local"
      version = "~> 2.5"
    }
    random = {
      source  = "hashicorp/random"
      version = "~> 3.6"
    }
  }
}

provider "local" {
  # Optional configuration for the local provider
}

resource "local_file" "example" {
  content  = "Hello from Terraform"
  filename = "\${path.module}/example.txt"
}

resource "random_id" "suffix" {
  byte_length = 4
}
EOF

terraform init
terraform validate
terraform fmt -check
terraform providers
terraform plan
terraform show
terraform refresh`,

  'terraform-009-managing-resource-lifecycle-in-terraform': `mkdir terraform
cd terraform

cat > main.tf <<'EOF'
provider "local" {}

resource "local_file" "example" {
  content  = "Hello from Terraform"
  filename = "\${path.module}/example.txt"

  lifecycle {
    create_before_destroy = true
    prevent_destroy       = false
    ignore_changes        = [content]
  }
}

resource "local_file" "additional" {
  content  = "An additional managed file"
  filename = "\${path.module}/additional.txt"

  lifecycle {
    prevent_destroy = true
  }
}
EOF

terraform init
terraform apply
terraform plan
terraform destroy`,

  'terraform-010-understanding-data-sources-in-terraform': `cat > data.json <<'EOF'
{
  "message": "Hello from the JSON file!"
}
EOF

cat > main.tf <<'EOF'
provider "local" {}

data "local_file" "json_file" {
  filename = "\${path.module}/data.json"
}

resource "local_file" "example" {
  content  = data.local_file.json_file.content
  filename = "\${path.module}/output.txt"
}
EOF

terraform init
terraform apply
terraform state show local_file.example`,

  'terraform-016-terraform-modules-with-the-local-provide': `mkdir terraform-local-modules/
cd terraform-local-modules/

cat > main.tf <<'EOF'
provider "local" {}

module "directory" {
  source = "./modules/directory"
  path   = "\${path.module}/created"
}
EOF

mkdir -p modules/directory
cat > modules/directory/main.tf <<'EOF'
resource "null_resource" "create_dir" {
  provisioner "local-exec" {
    command = "mkdir -p \${self.triggers.path}"
  }

  triggers = {
    path = var.path
  }
}

variable "path" {
  description = "The directory to create"
  type        = string
}
EOF

terraform init
terraform apply`,

  'terraform-017-multi-environment-infrastructure-with-sh': `aws configure set aws_access_key_id $AWS_ACCESS_KEY_ID
aws configure set aws_secret_access_key $AWS_SECRET_ACCESS_KEY
aws configure set region ap-southeast-1

mkdir -p terraform-projects/
cd terraform-projects/

cat > main.tf <<'EOF'
provider "aws" {
  region = "ap-southeast-1"
}

resource "aws_vpc" "main_vpc" {
  cidr_block           = "10.0.0.0/16"
  enable_dns_hostnames = true

  tags = {
    Name = "shared-network"
  }
}

resource "aws_subnet" "main_subnet" {
  vpc_id            = aws_vpc.main_vpc.id
  cidr_block        = "10.0.1.0/24"
  availability_zone = "ap-southeast-1a"
}

resource "aws_internet_gateway" "main_igw" {
  vpc_id = aws_vpc.main_vpc.id
}

resource "aws_instance" "dev" {
  ami           = "ami-0c94855ba95c71c99"
  instance_type = "t3.micro"
  subnet_id     = aws_subnet.main_subnet.id

  tags = {
    Name = "dev-instance"
  }
}

resource "aws_instance" "prod" {
  ami           = "ami-0c94855ba95c71c99"
  instance_type = "t3.micro"
  subnet_id     = aws_subnet.main_subnet.id

  tags = {
    Name = "prod-instance"
  }
}
EOF

terraform init
terraform apply`,

  'terraform-021-aws-3-tier-architecture-using-terraform-': `mkdir aws-3-tier-vpc
cd aws-3-tier-vpc/

touch generic-variables.tf local-values.tf main.tf outputs.tf

cat > generic-variables.tf <<'EOF'
variable "region" {
  description = "The AWS region to deploy into"
  type        = string
  default     = "ap-southeast-1"
}

variable "vpc_cidr" {
  description = "The CIDR block for the VPC"
  type        = string
  default     = "10.0.0.0/16"
}
EOF

cat > main.tf <<'EOF'
provider "aws" {
  region = var.region
}

module "vpc" {
  source  = "terraform-aws-modules/vpc/aws"
  version = "~> 5.0"

  name = "three-tier-vpc"
  cidr = var.vpc_cidr

  azs             = ["ap-southeast-1a", "ap-southeast-1b", "ap-southeast-1c"]
  private_subnets = ["10.0.1.0/24", "10.0.2.0/24", "10.0.3.0/24"]
  public_subnets  = ["10.0.101.0/24", "10.0.102.0/24", "10.0.103.0/24"]

  enable_nat_gateway = true
  single_nat_gateway = true
}
EOF

terraform init
terraform apply`,

  'terraform-023-automating-aws-vpc-deployment-with-ec2-u': `mkdir terraform-aws-vpc-github-actions
cd terraform-aws-vpc-github-actions/

touch main.tf variables.tf outputs.tf backend.tf

cat > backend.tf <<'EOF'
terraform {
  backend "remote" {
    organization = "my-org"
    workspaces {
      name = "aws-vpc"
    }
  }
}
EOF

cat > main.tf <<'EOF'
provider "aws" {
  region = var.region
}

resource "aws_vpc" "main" {
  cidr_block = "10.0.0.0/16"
}

resource "aws_internet_gateway" "main" {
  vpc_id = aws_vpc.main.id
}

resource "aws_subnet" "public" {
  vpc_id            = aws_vpc.main.id
  cidr_block        = "10.0.1.0/24"
  availability_zone = "ap-southeast-1a"
}

resource "aws_instance" "web" {
  ami                         = "ami-0c94855ba95c71c99"
  instance_type               = "t3.micro"
  subnet_id                   = aws_subnet.public.id
  associate_public_ip_address = true

  tags = {
    Name = "web-server"
  }
}
EOF

cat > variables.tf <<'EOF'
variable "region" {
  description = "The AWS region to deploy into"
  type        = string
  default     = "ap-southeast-1"
}

variable "ssh_public_key" {
  description = "The public key installed on the instance"
  type        = string
  default     = ""
}
EOF

terraform init
terraform apply`,

  'terraform-024-application-load-balancer-in-aws-using-t': `mkdir alb-lab
cd alb-lab/

cat > main.tf <<'EOF'
provider "aws" {
  region = var.region
}

resource "aws_security_group" "alb" {
  name = "alb-sg"

  ingress {
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_lb" "application" {
  name               = "application-lb"
  load_balancer_type = "application"
  subnets            = aws_subnet.public[*].id
  security_groups    = [aws_security_group.alb.id]
}

resource "aws_lb_target_group" "app" {
  name     = "app-targets"
  port     = 80
  protocol = "HTTP"
  vpc_id   = aws_vpc.main.id

  health_check {
    path = "/"
  }
}

resource "aws_lb_listener" "http" {
  load_balancer_arn = aws_lb.application.arn
  port              = 80
  protocol          = "HTTP"

  default_action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.app.arn
  }
}
EOF

cat > variables.tf <<'EOF'
variable "region" {
  description = "The AWS region to deploy into"
  type        = string
  default     = "ap-southeast-1"
}
EOF

terraform init
terraform apply`,

  'terraform-025-aws-autoscaling-ec2-instance-using-terra': `mkdir autoscaling-aws-terraform
cd autoscaling-aws-terraform/

touch main.tf variables.tf outputs.tf

cat > main.tf <<'EOF'
provider "aws" {
  region = var.region
}

resource "aws_launch_template" "app" {
  name          = "app-launch-template"
  image_id      = "ami-0c94855ba95c71c99"
  instance_type = "t3.micro"
}

resource "aws_autoscaling_group" "app" {
  name                = "app-autoscaling-group"
  min_size            = 1
  max_size            = 5
  desired_capacity    = 2
  vpc_zone_identifier = aws_subnet.public[*].id

  launch_template {
    id      = aws_launch_template.app.id
    version = "$Latest"
  }
}

resource "aws_autoscaling_policy" "cpu" {
  name                   = "cpu-scaling-policy"
  policy_type            = "TargetTrackingScaling"
  autoscaling_group_name = aws_autoscaling_group.app.name

  target_tracking_configuration {
    predefined_metric_specification {
      predefined_metric_type = "ASGAverageCPUUtilization"
    }

    target_value = 50.0
  }
}
EOF

cat > variables.tf <<'EOF'
variable "region" {
  description = "The AWS region to deploy into"
  type        = string
  default     = "ap-southeast-1"
}
EOF

terraform init
terraform apply`,

  'terraform-026-deploying-a-simple-aws-lambda-function-u': `mkdir terraform-lambda-lab
cd terraform-lambda-lab/

sudo apt install zip

cat > index.js <<'EOF'
exports.handler = async function (event) {
  return {
    statusCode: 200,
    body: JSON.stringify({ message: "Hello, World!" })
  };
};
EOF

zip function.zip index.js

cat > main.tf <<'EOF'
provider "aws" {
  region = var.region
}

resource "aws_iam_role" "lambda" {
  name = "hello-world-lambda-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Action    = "sts:AssumeRole"
      Effect    = "Allow"
      Principal = { Service = "lambda.amazonaws.com" }
    }]
  })
}

resource "aws_lambda_function" "hello_world" {
  function_name = "hello-world"
  role          = aws_iam_role.lambda.arn
  handler       = "index.handler"
  runtime       = "nodejs20.x"
  filename      = "function.zip"

  source_code_hash = filebase64sha256("function.zip")
}

resource "aws_lambda_permission" "apigw" {
  statement_id  = "AllowExecutionFromAPIGateway"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.hello_world.function_name
  principal     = "apigateway.amazonaws.com"
}
EOF

cat > variables.tf <<'EOF'
variable "region" {
  description = "The AWS region to deploy into"
  type        = string
  default     = "ap-southeast-1"
}
EOF

terraform init
terraform apply`,

  /* ------------------------------------------------------------------ *
   * AWS EKS
   * ------------------------------------------------------------------ */

  'awseks-001-creating-an-eks-cluster-and-node-group-u': `aws configure set aws_access_key_id $AWS_ACCESS_KEY_ID
aws configure set aws_secret_access_key $AWS_SECRET_ACCESS_KEY
aws configure set region ap-southeast-1

curl -LO "https://dl.k8s.io/release/stable.txt/bin/linux/amd64/kubectl"
curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"
curl -LO "https://dl.k8s.io/release/$curl/bin/linux/amd64/kubectl"
chmod +x kubectl
sudo mv kubectl /usr/local/bin/

aws eks create-cluster \\
  --name demo-cluster \\
  --role-arn arn:aws:iam::123456789012:role/eks-cluster-role \\
  --resource-configs file://cluster.json \\
  --kubernetes-version 1.31

aws eks create-nodegroup \\
  --cluster-name demo-cluster \\
  --nodegroup-name demo-nodes \\
  --scaling-config minSize=2,maxSize=4,desiredSize=2 \\
  --subnets subnet-11111111 subnet-22222222 \\
  --node-role arn:aws:iam::123456789012:role/eks-node-role

aws eks update-kubeconfig --name demo-cluster
kubectl get nodes`,

  'awseks-002-setting-up-an-amazon-eks-cluster-and-nod': `aws configure set aws_access_key_id $AWS_ACCESS_KEY_ID
aws configure set aws_secret_access_key $AWS_SECRET_ACCESS_KEY
aws configure set region ap-southeast-1

curl -LO "https://dl.k8s.io/release/stable.txt/bin/linux/amd64/kubectl"
curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"
curl -LO "https://dl.k8s.io/release/$curl/bin/linux/amd64/kubectl"
chmod +x kubectl
sudo mv kubectl /usr/local/bin/

eksctl create cluster --name demo-cluster --region ap-southeast-1 --nodes 3
eksctl create nodegroup --cluster demo-cluster --name demo-nodes --node-type t3.medium
aws eks update-kubeconfig --name demo-cluster
kubectl get nodes`,

  'awseks-003-deploying-an-eks-cluster-and-pac-man-web': `kubectl create namespace pac-man

cat > pac-man-deployment.yaml <<'EOF'
apiVersion: apps/v1
kind: Deployment
metadata:
  name: pac-man
  namespace: pac-man
spec:
  replicas: 2
  selector:
    matchLabels:
      app: pac-man
  template:
    metadata:
      labels:
        app: pac-man
    spec:
      containers:
        - name: pac-man
          image: shdocker/pacman:1.0
          ports:
            - containerPort: 80
EOF

cat > pac-man-service.yaml <<'EOF'
apiVersion: v1
kind: Service
metadata:
  name: pac-man
  namespace: pac-man
spec:
  type: LoadBalancer
  selector:
    app: pac-man
  ports:
    - port: 80
      targetPort: 80
EOF

kubectl apply -f pac-man-deployment.yaml
kubectl apply -f pac-man-service.yaml
kubectl scale deployment pac-man --replicas=4
kubectl get all -n pac-man`,

  'awseks-004-eks-with-aws-load-balancers-classic-load': `eksctl create cluster \\
  --name demo-cluster-1 \\
  --version 1.34 \\
  --region ap-southeast-1 \\
  --node-type t3.medium \\
  --nodes 2

aws eks update-kubeconfig --name demo-cluster-1

cat > flask-deployment.yaml <<'EOF'
apiVersion: apps/v1
kind: Deployment
metadata:
  name: flask-app
spec:
  replicas: 2
  selector:
    matchLabels:
      app: flask-app
  template:
    metadata:
      labels:
        app: flask-app
    spec:
      containers:
        - name: flask-app
          image: python:3.11-slim
          command:
            - sh
            - -c
            - pip install flask && flask run --host=0.0.0.0
          ports:
            - containerPort: 5000
EOF

cat > flask-service.yaml <<'EOF'
apiVersion: v1
kind: Service
metadata:
  name: flask-app
spec:
  type: LoadBalancer
  selector:
    app: flask-app
  ports:
    - port: 80
      targetPort: 5000
EOF

kubectl apply -f flask-deployment.yaml
kubectl apply -f flask-service.yaml
kubectl get svc flask-app`,

  'awseks-006-deploying-e-commerce-microservices-on-ek': `aws configure set aws_access_key_id $AWS_ACCESS_KEY_ID
aws configure set aws_secret_access_key $AWS_SECRET_ACCESS_KEY
aws configure set region ap-southeast-1

eksctl create cluster \\
  --name ecommerce-cluster \\
  --region ap-southeast-1 \\
  --node-type t3.medium \\
  --nodes 3

aws eks update-kubeconfig --name ecommerce-cluster

cat > gateway-service.yaml <<'EOF'
apiVersion: v1
kind: Service
metadata:
  name: nginx-gateway
spec:
  type: LoadBalancer
  selector:
    app: nginx-gateway
  ports:
    - port: 80
      targetPort: 80
EOF

kubectl apply -f gateway-service.yaml
kubectl get svc nginx-gateway`,

  'awseks-007-deploying-a-full-stack-application-on-ek': `aws configure set aws_access_key_id $AWS_ACCESS_KEY_ID
aws configure set aws_secret_access_key $AWS_SECRET_ACCESS_KEY
aws configure set region ap-southeast-1

eksctl create cluster \\
  --name fullstack-cluster \\
  --region ap-southeast-1 \\
  --node-type t3.medium \\
  --nodes 3

aws eks update-kubeconfig --name fullstack-cluster

mkdir -p frontend backend
cat > frontend/deployment.yaml <<'EOF'
apiVersion: apps/v1
kind: Deployment
metadata:
  name: frontend
spec:
  replicas: 2
  selector:
    matchLabels:
      app: frontend
  template:
    metadata:
      labels:
        app: frontend
    spec:
      containers:
        - name: frontend
          image: nginx:1.25
          ports:
            - containerPort: 80
EOF

cat > backend/deployment.yaml <<'EOF'
apiVersion: apps/v1
kind: Deployment
metadata:
  name: backend
spec:
  replicas: 2
  selector:
    matchLabels:
      app: backend
  template:
    metadata:
      labels:
        app: backend
    spec:
      containers:
        - name: backend
          image: python:3.11-slim
          ports:
            - containerPort: 5000
EOF

cat > frontend/service.yaml <<'EOF'
apiVersion: v1
kind: Service
metadata:
  name: frontend
spec:
  type: LoadBalancer
  selector:
    app: frontend
  ports:
    - port: 80
      targetPort: 80
EOF

kubectl apply -f frontend/
kubectl apply -f backend/
kubectl get svc`,

  /* ------------------------------------------------------------------ *
   * Microservices on Kubernetes
   * ------------------------------------------------------------------ */

  'k8smicro-001-building-your-first-microservice-with-fa': `[Client/Browser]
  |
  v
[Load Balancer] (VPC Level)
  |
  v
[Kubernetes Service] (ClusterIP)
  |
  v
[Product Catalog Deployment] -> [Product Catalog Pods]

kubectl create namespace catalog
kubectl apply -f product-catalog-deployment.yaml
kubectl apply -f product-catalog-service.yaml
kubectl get pods -n catalog`,

  'k8smicro-002-lab-2-kubernetes-service-discovery-and-a': `▼ ▼
mkdir order-service && cd order-service

cat > app.py <<'EOF'
from flask import Flask
import os

app = Flask(__name__)

@app.route("/")
def index():
    return {"service": "order-service", "status": "ok"}

@app.route("/orders")
def orders():
    return {"orders": []}

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)))
EOF

cat > requirements.txt <<'EOF'
flask
EOF

cat > Dockerfile <<'EOF'
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
CMD ["python", "app.py"]
EOF

docker build -t order-service:1.0 .
kubectl apply -f order-service.yaml
kubectl get svc`,

  'k8smicro-003-deploy-a-microservices-based-e-commerce-': `Internet
  |
  v
[LoadBalancer]
  |
  v
[NGINX] (API gateway)
  |
  +--> [Order Service]
  +--> [Payment Service]
  +--> [Inventory Service]

kubectl create namespace ecommerce
kubectl apply -f nginx-gateway.yaml
kubectl apply -f order-service.yaml
kubectl apply -f payment-service.yaml
kubectl apply -f inventory-service.yaml
kubectl get svc -n ecommerce`,

  'k8smicro-004-kubernetes-stateful-services-and-asynchr': `Asynchronous flow for the order pipeline:

[Order Service]
  |
  v
  v
[RabbitMQ StatefulSet] -> [PersistentVolumeClaim]

cat > rabbitmq-pvc.yaml <<'EOF'
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: rabbitmq-pvc
spec:
  accessModes:
    - ReadWriteOnce
  resources:
    requests:
      storage: 5Gi
EOF

cat > rabbitmq-statefulset.yaml <<'EOF'
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: rabbitmq
spec:
  serviceName: rabbitmq
  replicas: 1
  selector:
    matchLabels:
      app: rabbitmq
  template:
    metadata:
      labels:
        app: rabbitmq
    spec:
      containers:
        - name: rabbitmq
          image: rabbitmq:3.12-management
          ports:
            - containerPort: 5672
              name: amqp
            - containerPort: 15672
              name: management
          volumeMounts:
            - name: data
              mountPath: /var/lib/rabbitmq
  volumeClaimTemplates:
    - metadata:
        name: data
      spec:
        accessModes:
          - ReadWriteOnce
        resources:
          requests:
            storage: 5Gi
EOF

kubectl apply -f rabbitmq-pvc.yaml
kubectl apply -f rabbitmq-statefulset.yaml
kubectl get pvc`,

  'k8smicro-005-lab-5-kubernetes-observability-with-daem': `Log flow for the sidecar pattern:

Application Container (stdout/stderr)
  → Container Runtime (Docker/containerd)
  → Node Filesystem: /var/log/containers/<pod-name>_<namespace>_<container-name>-<container-id>.log
  → Fluent Bit DaemonSet (tail + enrich with metadata)
  → Loki / MinIO

kubectl apply -f fluent-bit-daemonset.yaml
kubectl get daemonset fluent-bit
kubectl logs -l k8s-app=fluent-bit --tail=20`,

  'k8smicro-006-deploying-minio-as-an-s3-compatible-stor': `cat > minio-deployment.yaml <<'EOF'
apiVersion: v1
kind: Namespace
metadata:
  name: minio
  labels:
    app: minio
EOF

kubectl apply -f minio-deployment.yaml

cat > minio-pvc.yaml <<'EOF'
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: minio-data
  namespace: minio
spec:
  accessModes:
    - ReadWriteOnce
  resources:
    requests:
      storage: 20Gi
EOF

cat > minio-statefulset.yaml <<'EOF'
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: minio
  namespace: minio
spec:
  serviceName: minio
  replicas: 1
  selector:
    matchLabels:
      app: minio
  template:
    metadata:
      labels:
        app: minio
    spec:
      containers:
        - name: minio
          image: minio/minio:latest
          args:
            - server
            - /data
            - --console-address
            - ":9001"
          ports:
            - containerPort: 9000
              name: s3
            - containerPort: 9001
              name: console
          volumeMounts:
            - name: data
              mountPath: /data
  volumeClaimTemplates:
    - metadata:
        name: data
      spec:
        accessModes:
          - ReadWriteOnce
        resources:
          requests:
            storage: 20Gi
EOF

cat > minio-service.yaml <<'EOF'
apiVersion: v1
kind: Service
metadata:
  name: minio
  namespace: minio
spec:
  type: ClusterIP
  selector:
    app: minio
  ports:
    - port: 9000
      targetPort: 9000
      name: s3
    - port: 9001
      targetPort: 9001
      name: console
EOF

kubectl apply -f minio-pvc.yaml
kubectl apply -f minio-statefulset.yaml
kubectl apply -f minio-service.yaml
kubectl get pods -n minio`,

  'k8smicro-007-centralized-log-collection-with-fluent-b': `Check cluster connection
kubectl cluster-info
kubectl get nodes

Verify Helm is working
helm version

helm repo add fluent https://fluent.github.io/helm-charts
helm repo update
helm search repo fluent/fluent-bit

helm install fluent-bit fluent/fluent-bit \\
  --namespace logging \\
  --create-namespace \\
  --set dashboards.enabled=true

kubectl get pods -n logging`,

  'k8smicro-008-visualizing-container-logs-with-fluent-b': `Check all previous components are running
kubectl get pods -n logging
kubectl get pods -n minio

echo ""
echo "=== MinIO ===" && kubectl get pods -n minio
echo "=== Loki ===" && kubectl get pods -n logging
echo "=== Fluent Bit ===" && kubectl get pods -n logging
echo ""

echo "=== Recent log lines from Loki ===" && kubectl -n logging port-forward svc/loki 3100:3100 &
curl -s "http://localhost:3100/loki/api/v1/labels"

helm install grafana grafana/grafana --namespace monitoring --create-namespace --set service.type=LoadBalancer
kubectl get svc -n monitoring`,

  /* ------------------------------------------------------------------ *
   * Kubernetes Ingress
   * ------------------------------------------------------------------ */

  'k8singress-002-introduction-to-kubernetes-ingress': `cat > ingress.yaml <<'EOF'
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: my-ingress
  annotations:
    nginx.ingress.kubernetes.io/rewrite-target: /
spec:
  ingressClassName: nginx
  rules:
    - host: app.example.com
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: my-service
                port:
                  number: 80
EOF

kubectl apply -f ingress.yaml
kubectl get ingress
kubectl describe ingress my-ingress`,

  'k8singress-003-ingress-path-based-routing': `cat > ingress.yaml <<'EOF'
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: path-routing
spec:
  ingressClassName: nginx
  rules:
    - host: app.example.com
      http:
        paths:
          - path: /api
            pathType: Prefix
            backend:
              service:
                name: api-service
                port:
                  number: 80
          - path: /web
            pathType: Prefix
            backend:
              service:
                name: web-service
                port:
                  number: 80
          - path: /admin
            pathType: Exact
            backend:
              service:
                name: admin-service
                port:
                  number: 80
          - path: /legacy
            pathType: ImplementationSpecific
            backend:
              service:
                name: legacy-service
                port:
                  number: 80
EOF

kubectl apply -f ingress.yaml
kubectl get ingress path-routing`,

  'k8singress-004-ingress-host-based-routing': `cat > ingress.yaml <<'EOF'
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: host-routing
spec:
  ingressClassName: nginx
  rules:
    - host: shop.example.com
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: shop-service
                port:
                  number: 80
    - host: blog.example.com
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: blog-service
                port:
                  number: 80
EOF

kubectl apply -f ingress.yaml

curl -X GET /products HTTP/1.1 \\
  -H "Host: shop.example.com" \\
  -H "User-Agent: Mozilla/5.0" \\
  --insecure`,

  'k8singress-005-ingress-tls-ssl-termination': `cat > tls-secret.yaml <<'EOF'
apiVersion: v1
kind: Secret
metadata:
  name: my-tls-secret
type: kubernetes.io/tls
data:
  tls.crt: <base64-encoded-certificate>
  tls.key: <base64-encoded-private-key>
EOF

kubectl apply -f tls-secret.yaml

cat > ingress.yaml <<'EOF'
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: tls-ingress
spec:
  ingressClassName: nginx
  tls:
    - hosts:
        - app.example.com
      secretName: my-tls-secret
  rules:
    - host: app.example.com
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: my-service
                port:
                  number: 80
EOF

kubectl apply -f ingress.yaml
kubectl get ingress tls-ingress
kubectl get secret my-tls-secret`,

  'k8singress-007-ingress-annotations-advanced-configurati': `cat > ingress.yaml <<'EOF'
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: annotated-ingress
  annotations:
    nginx.ingress.kubernetes.io/rewrite-target: /
    nginx.ingress.kubernetes.io/ssl-redirect: "true"
    nginx.ingress.kubernetes.io/proxy-body-size: "10m"
    nginx.ingress.kubernetes.io/proxy-connect-timeout: "10"
    nginx.ingress.kubernetes.io/proxy-read-timeout: "60"
    nginx.ingress.kubernetes.io/limit-rps: "100"
    nginx.ingress.kubernetes.io/configuration-snippet: |
      more_set_headers "X-Frame-Options: SAMEORIGIN";
spec:
  ingressClassName: nginx
  rules:
    - host: app.example.com
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: my-service
                port:
                  number: 80
EOF

kubectl apply -f ingress.yaml
kubectl describe ingress annotated-ingress`,

  'k8singress-009-labs-planning-document-sections-1-3-labs': `echo "Nginx ConfigMap snippet"

cat > nginx-configmap.yaml <<'EOF'
apiVersion: v1
kind: ConfigMap
metadata:
  name: nginx-config
data:
  nginx.conf: |
    server {
      listen 80;

      location /blue {
        proxy_pass http://app-blue-svc/;
      }

      location /green {
        proxy_pass http://app-green-svc/;
      }
    }
EOF

kubectl apply -f nginx-configmap.yaml
kubectl get configmap nginx-config -o yaml`,

  /* ------------------------------------------------------------------ *
   * Helm
   * ------------------------------------------------------------------ */

  'helm-001-introduction-to-helm-installation': `Kubernetes control plane is running at https://...
CoreDNS is running at https://...

curl -fsSL -o get_helm.sh https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3
chmod 700 get_helm.sh
./get_helm.sh
helm version
kubectl version`,

  'helm-002-chart-structure-creating-your-first-char': `curl -fsSL -o get_helm.sh https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3
chmod 700 get_helm.sh
./get_helm.sh

helm create my-chart
ls -R my-chart
cat my-chart/Chart.yaml
cat my-chart/values.yaml
helm lint my-chart`,

  'helm-003-helm-templating-deep-dive': `curl -fsSL -o get_helm.sh https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3
chmod 700 get_helm.sh
./get_helm.sh

helm create my-chart
cat > my-chart/templates/configmap.yaml <<'EOF'
apiVersion: v1
kind: ConfigMap
metadata:
  name: {{ .Release.Name }}-config
data:
  APP_MODE: {{ .Values.app.mode | quote }}
  REPLICAS: {{ .Values.replicaCount | quote }}
  {{- range .Values.extraEnv }}
  {{ .name }}: {{ .value | quote }}
  {{- end }}
EOF

helm template my-chart my-chart --set app.mode=staging
helm lint my-chart`,

  'helm-004-chart-validation-multi-environment-confi': `curl -fsSL -o get_helm.sh https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3
chmod 700 get_helm.sh
./get_helm.sh

helm create my-chart
helm lint my-chart
helm template my-chart my-chart > rendered.yaml

cat > values-dev.yaml <<'EOF'
replicaCount: 1
app:
  mode: development
EOF

cat > values-prod.yaml <<'EOF'
replicaCount: 5
app:
  mode: production
EOF

helm template my-chart my-chart -f values-dev.yaml
helm template my-chart my-chart -f values-prod.yaml`,

  'helm-005-release-lifecycle-deploy-upgrade-rollbac': `curl -fsSL -o get_helm.sh https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3
chmod 700 get_helm.sh
./get_helm.sh

helm create my-chart
helm install my-release ./my-chart
helm list
helm upgrade my-release ./my-chart --set replicaCount=3
helm history my-release
helm rollback my-release 1
helm uninstall my-release`,

  'helm-008-deploying-a-scalable-node-js-application': `curl -fsSL -o get_helm.sh https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3
chmod 700 get_helm.sh
./get_helm.sh

helm create nodejs-app
cat > nodejs-app/values.yaml <<'EOF'
replicaCount: 2
image:
  repository: node
  tag: "20-alpine"

service:
  type: ClusterIP
  port: 3000

autoscaling:
  enabled: true
  minReplicas: 2
  maxReplicas: 10
  targetCPUUtilizationPercentage: 80

persistence:
  enabled: true
  size: 1Gi
EOF

helm install nodejs ./nodejs-app
helm upgrade nodejs ./nodejs-app --set replicaCount=4
kubectl get hpa`,

  'helm-009-deploying-mysql-database-with-persistenc': `curl -fsSL -o get_helm.sh https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3
chmod 700 get_helm.sh
./get_helm.sh

helm repo add bitnami https://charts.bitnami.com/bitnami
helm repo update

cat > mysql-secret.yaml <<'EOF'
apiVersion: v1
kind: Secret
metadata:
  name: mysql-secret
type: Opaque
stringData:
  mysql-root-password: s3cr3t
  mysql-password: app-password
EOF

kubectl apply -f mysql-secret.yaml

helm install my-mysql bitnami/mysql \\
  --set auth.rootPassword=s3cr3t \\
  --set auth.username=app \\
  --set auth.password=app-password \\
  --set persistence.enabled=true \\
  --set persistence.size=8Gi

kubectl get pvc`,

  'helm-010-deploying-redis-cache-layer-using-helm': `curl -fsSL -o get_helm.sh https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3
chmod 700 get_helm.sh
./get_helm.sh

helm repo add bitnami https://charts.bitnami.com/bitnami
helm repo update

helm install my-redis bitnami/redis \\
  --set architecture=standalone \\
  --set auth.enabled=true \\
  --set auth.existingSecret=redis-secret \\
  --set master.persistence.enabled=true \\
  --set master.persistence.size=2Gi \\
  --set maxmemory=256mb \\
  --set maxmemory-policy=allkeys-lru

kubectl get svc my-redis-master`,

  'helm-011-multi-tier-application-deployment-with-h': `curl -fsSL -o get_helm.sh https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3
chmod 700 get_helm.sh
./get_helm.sh

helm create multi-tier
mkdir -p multi-tier/charts

cat > multi-tier/Chart.yaml <<'EOF'
apiVersion: v2
name: multi-tier
version: 0.1.0
dependencies:
  - name: frontend
    version: 0.1.0
    repository: file://./charts/frontend
  - name: backend
    version: 0.1.0
    repository: file://./charts/backend
  - name: database
    version: 0.1.0
    repository: file://./charts/database
EOF

helm dependency update multi-tier
helm install multi-tier-stack ./multi-tier`,

  'helm-012-project-setup-multi-tier-application': `▼ ▼
multi-tier-app/
  api-gateway/src/
  api-gateway/package.json
  backend/src/
  backend/package.json
  frontend/src/
  frontend/package.json
  charts/

mkdir -p multi-tier-app/api-gateway/src multi-tier-app/backend/src multi-tier-app/frontend/src multi-tier-app/charts

cat > multi-tier-app/api-gateway/package.json <<'EOF'
{
  "name": "api-gateway",
  "version": "1.0.0",
  "main": "src/index.js",
  "scripts": {
    "start": "node src/index.js"
  },
  "dependencies": {
    "express": "^4.18.2"
  }
}
EOF

cat > multi-tier-app/api-gateway/src/index.js <<'EOF'
const express = require('express');
const app = express();

app.get('/', (req, res) => res.json({ service: 'api-gateway' }));

app.listen(3000, '0.0.0.0');
EOF

cd multi-tier-app && npm install`,

  'helm-013-helm-fundamentals-creating-your-first-ch': `#!/usr/bin/env bash : "{{ .Values.something }} # Access values.yaml"

helm create my-chart/

cat > my-chart/Chart.yaml <<'EOF'
apiVersion: v2
name: my-chart
description: A Helm chart for the WordPress stack
type: application
version: 0.1.0
appVersion: "1.16.0"
EOF

cat > my-chart/values.yaml <<'EOF'
replicaCount: 1
something: "Access values.yaml"
EOF

helm show chart my-chart/
Chart: "wordpress"
Version: 0.1.0

helm lint my-chart/
helm template my-chart my-chart/
helm install my-release ./my-chart/`,

  'helm-014-helm-chart-validation-testing-multi-envi': `helm create welcome-webapp/

echo "values.yaml (base)"

cat > welcome-webapp/values.yaml <<'EOF'
replicaCount: 1
image:
  repository: nginx
  tag: "1.25"
service:
  type: ClusterIP
  port: 80
EOF

cat > welcome-webapp/values-development.yaml <<'EOF'
replicaCount: 1
environment: development
EOF

cat > welcome-webapp/values-production.yaml <<'EOF'
replicaCount: 3
environment: production
EOF

helm lint welcome-webapp/
helm template welcome-webapp welcome-webapp/ -f welcome-webapp/values-development.yaml
helm install dev welcome-webapp/ -f welcome-webapp/values-development.yaml --namespace development`,

  'helm-015-deploy-upgrade-manage-helm-releases-in-p': `git clone https://github.com/imon-labs/helm-lab.git
cd helm-lab

echo "Install development release"
helm install dev-release . -f values-dev.yaml --namespace helm-lab --create-namespace
helm list --namespace helm-lab

helm upgrade dev-release . -f values-dev.yaml --namespace helm-lab
helm history dev-release --namespace helm-lab
helm rollback dev-release 1 --namespace helm-lab
helm uninstall dev-release --namespace helm-lab`,

  /* ------------------------------------------------------------------ *
   * Docker
   * ------------------------------------------------------------------ */

  'docker-003-differentiating-docker-stop-vs-kill': `docker run --name graceful-termination -d ubuntu:latest \\
  /bin/bash -c "trap 'echo SIGTERM received; exit 0' SIGTERM; while :; do echo 'Running'; sleep 1; done"

docker ps
docker stop graceful-termination
docker logs graceful-termination

docker run --name forced-termination -d ubuntu:latest \\
  /bin/bash -c "while :; do echo 'Running'; sleep 1; done"

docker kill forced-termination
docker ps -a`,

  'docker-005-filtering-docker-images': `cat > Dockerfile <<'EOF'
FROM alpine
RUN echo "First version" > /version.txt
CMD cat /version.txt
EOF

docker build -t sample-image:1.0 .
docker images
docker history sample-image:1.0
docker run --rm sample-image:1.0`,

  'docker-009-setting-up-a-host-like-environment-using': `cat > Dockerfile <<'EOF'
LABEL base.description="Use an official Ubuntu base image"
FROM ubuntu:latest

LABEL env.description="Set environment variables to avoid user prompts during package installations"
ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get update && apt-get install -y \\
    apache2 \\
    php \\
    php-cli \\
    mysql-client \\
    supervisor \\
    && rm -rf /var/lib/apt/lists/*

COPY supervisord.conf /etc/supervisor/conf.d/supervisord.conf

EXPOSE 80
CMD ["/usr/bin/supervisord", "-n"]
EOF

docker build -t host-like:1.0 .
docker run -d --name host-like -p 8080:80 host-like:1.0
docker exec -it host-like supervisorctl status`,

  'docker-010-keeping-containers-running-with-supervis': `cat > Dockerfile <<'EOF'
LABEL base.description="Use an official Ubuntu as a parent image"
FROM ubuntu:latest

LABEL packages.description="Install necessary packages (Apache, PHP, MySQL client, supervisor)"
ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get update && apt-get install -y \\
    apache2 \\
    php \\
    php-cli \\
    mysql-client \\
    supervisor \\
    && rm -rf /var/lib/apt/lists/*

COPY supervisord.conf /etc/supervisor/conf.d/supervisord.conf

EXPOSE 80
CMD ["/usr/bin/supervisord", "-n"]
EOF

cat > supervisord.conf <<'EOF'
[program:apache2]
command=/usr/sbin/apache2ctl -D FOREGROUND
autorestart=true

[program:php-fpm]
command=/usr/sbin/php-fpm8.1 -F
autorestart=true
EOF

docker build -t supervised:1.0 .
docker run -d --name supervised -p 8080:80 supervised:1.0
docker exec -it supervised supervisorctl status`,

  'docker-012-in-memory-storage': `docker run --rm \\
  --mount type=tmpfs,dst=/tmp \\
  --entrypoint mount \\
  ubuntu:latest /bin/bash

docker run --rm \\
  --mount type=tmpfs,dst=/tmp,tmpfs-mode=0700 \\
  --entrypoint /bin/sh \\
  ubuntu:latest -c "echo secret > /tmp/key.txt && cat /tmp/key.txt"`,

  'docker-013-working-with-docker-volumes': `docker volume create \\
  --driver local \\
  --label example=cassandra \\
  cassandra-data

docker volume ls
docker volume inspect cassandra-data

docker run --name cassandra -d \\
  -v cassandra-data:/var/lib/cassandra \\
  cassandra:latest

docker exec -it cassandra ls /var/lib/cassandra`,

  'docker-014-log-sharing-between-containers': `cat > Dockerfile <<'EOF'
FROM alpine:latest
RUN apk add --no-cache bash
CMD ["sh", "-c", "while true; do date >> /data/logA; sleep 1; done"]
EOF

docker build -t logwriter:1.0 .

docker volume create shared-logs
docker run -d --name logger -v shared-logs:/data logwriter:1.0
docker exec -it logger tail -f /data/logA

docker run --rm --volumes-from logger alpine:latest ls -l /data`,

  'docker-016-understanding-bridge-networks-in-docker-': `docker network create \\
  --driver bridge \\
  --label project=dockerinaction \\
  frontend-network

docker network ls
docker network inspect frontend-network

docker run -d --name web --network frontend-network nginx:latest
docker run -d --name api --network frontend-network redis:latest
docker network connect backend-network api`,

  'docker-017-creating-and-managing-your-own-docker-im': `cat > Dockerfile <<'EOF'
LABEL base.description="Use an official Python runtime as a parent image"
FROM python:3.9-slim

LABEL workdir.description="Set the working directory inside the container"
WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY app.py .

EXPOSE 8000
CMD ["python", "app.py"]
EOF

docker build -t my-python-app:1.0 .
docker run --name my-python-app -d -p 8000:8000 my-python-app:1.0
docker images
docker rmi my-python-app:1.0`,

  'docker-018-understanding-docker-image-layer-sharing': `docker pull -a ubuntu

latest: Pulling from library/ubuntu
Digest: sha256:...

docker images
docker history ubuntu:latest
docker image inspect ubuntu:latest --format '{{.Id}}'
docker image ls --digests`,

  'dockerold-002-create-own-docker-image': `sudo apt update
sudo apt install vim -y

echo "Update package database"
sudo apt update

cat > Dockerfile <<'EOF'
FROM ubuntu:latest

RUN apt-get update && apt-get install -y nginx && rm -rf /var/lib/apt/lists/*

COPY index.html /var/www/html/index.html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
EOF

docker build -t my-nginx:1.0 .
docker run --name my-nginx -d -p 8080:80 my-nginx:1.0`,

  'dockerold-003-docker-image-layer-sharing-and-digests': `docker pull -a ubuntu

latest: Pulling from library/ubuntu
Digest: sha256:...

docker images
docker image inspect ubuntu:latest --format '{{json .RepoDigests}}'
docker history ubuntu:latest`,

  'dockerold-004-searching-docker-hub-from-the-cli': `docker search nigelpoulton

NAME                                   DESCRIPTION                                       STARS     OFFICIAL
nigelpoulton/pluralsight-docker-ci     Simple web app used in my Pluralsight video …    27

docker search nigelpoulton --filter "is-official=false"
docker search nigelpoulton --filter "stars=27"`,

  'dockerold-009-docker-restarting-issues': `echo "Check if systemd is running as PID 1 (root process)"
ps -p 1 -o comm=

echo "Get the IP address of the host using hostname and ping"
hostname -I
ping -c 1 8.8.8.8

sudo service docker restart
sudo systemctl status docker`,

  'dockerold-010-containerize-a-single-container-app': `mkdir my-node-app
cd my-node-app

cat > app.js <<'EOF'
// app.js
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello from the containerized Node.js app');
});

server.listen(3000, '0.0.0.0', () => {
  console.log('Server running on port 3000');
});
EOF

cat > Dockerfile <<'EOF'
FROM node:20-alpine
WORKDIR /app
COPY app.js .
EXPOSE 3000
CMD ["node", "app.js"]
EOF

docker build -t my-node-app:1.0 .
docker run --name my-node-app -d -p 3000:3000 my-node-app:1.0
curl http://localhost:3000`,

  'dockerold-015-setting-up-a-host-like-environment-using': `cat > Dockerfile <<'EOF'
LABEL base.description="Use an official Ubuntu base image"
FROM ubuntu:latest

LABEL env.description="Set environment variables to avoid user prompts during package installations"
ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get update && apt-get install -y \\
    apache2 \\
    php \\
    php-cli \\
    mysql-client \\
    supervisor \\
    && rm -rf /var/lib/apt/lists/*

COPY supervisord.conf /etc/supervisor/conf.d/supervisord.conf

EXPOSE 80
CMD ["/usr/bin/supervisord", "-n"]
EOF

docker build -t host-like:2.0 .
docker run -d --name host-like -p 8080:80 host-like:2.0`,

  'dockerold-017-keeping-containers-running-with-supervis': `cat > Dockerfile <<'EOF'
LABEL base.description="Use an official Ubuntu as a parent image"
FROM ubuntu:latest

LABEL packages.description="Install necessary packages (Apache, PHP, MySQL client, supervisor)"
ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get update && apt-get install -y \\
    apache2 \\
    php \\
    php-cli \\
    mysql-client \\
    supervisor \\
    && rm -rf /var/lib/apt/lists/*

COPY supervisord.conf /etc/supervisor/conf.d/supervisord.conf

EXPOSE 80
CMD ["/usr/bin/supervisord", "-n"]
EOF

docker build -t supervised:2.0 .
docker run -d --name supervised -p 8080:80 supervised:2.0
docker exec -it supervised supervisorctl status`,

  'dockerold-019-in-memory-storage': `docker run --rm \\
  --mount type=tmpfs,dst=/tmp \\
  --entrypoint mount \\
  ubuntu:latest /bin/bash

docker run --rm \\
  --mount type=tmpfs,dst=/tmp,tmpfs-mode=0700 \\
  --entrypoint /bin/sh \\
  ubuntu:latest -c "echo secret > /tmp/key.txt && cat /tmp/key.txt"`,

  'dockerold-020-working-with-docker-volumes': `docker volume create \\
  --driver local \\
  --label example=cassandra \\
  cassandra-data

docker volume ls
docker volume inspect cassandra-data

docker run --name cassandra -d \\
  -v cassandra-data:/var/lib/cassandra \\
  cassandra:latest`,

  'dockerold-021-log-sharing-between-containers': `cat > Dockerfile <<'EOF'
FROM alpine:latest
RUN apk add --no-cache bash
CMD ["sh", "-c", "while true; do date >> /data/logA; sleep 1; done"]
EOF

docker build -t logwriter:2.0 .

docker volume create shared-logs
docker run -d --name logger -v shared-logs:/data logwriter:2.0
docker exec -it logger tail -f /data/logA`,

  'dockerold-023-exploring-bridge-networks-in-docker': `docker network create \\
  --driver bridge \\
  --label project=dockerinaction \\
  frontend-network

docker network ls
docker network inspect frontend-network

docker run -d --name web --network frontend-network nginx:latest
docker run -d --name api --network frontend-network redis:latest
docker network connect backend-network api`,

  /* ------------------------------------------------------------------ *
   * Dockyard labs
   * ------------------------------------------------------------------ */

  'dockyard-001-dockyard-lab-01-container-launch-operati': `cat > launch.py <<'EOF'
from dataclasses import dataclass


@dataclass
class LaunchRequest:
    image: str
    name: str
    environment: dict
    ports: list
EOF

cat > container-spec.yaml <<'EOF'
services:
  web-server:
    image: nginx:latest
    name: web-server
    environment:
      - APP_ENV=production
    ports:
      - "80:80"
EOF

python -m dockyard.launch --spec container-spec.yaml
docker ps`,

  'dockyard-002-dockyard-lab-02-container-stop-operation': `echo "Clone the repository"
git clone https://github.com/imon-labs/dockyard.git
cd dockyard

python -m dockyard.cli stop --name web-server
python -m dockyard.cli kill --name web-server
docker ps -a`,

  'dockyard-003-dockyard-lab-03-container-exec-operation': `echo "Clone the repository"
git clone https://github.com/imon-labs/dockyard.git
cd dockyard

python -m dockyard.cli exec --name web-server --command "/bin/sh" --interactive
docker exec -it web-server /bin/sh`,

  'dockyard-004-dockyard-lab-04-container-logs-operation': `echo "Clone the repository"
git clone https://github.com/imon-labs/dockyard.git
cd dockyard

python -m dockyard.cli logs --name web-server --follow
docker logs -f web-server`,

  'dockyard-005-dockyard-lab-05-container-management-and': `echo "Clone the repository"
git clone https://github.com/imon-labs/dockyard.git
cd dockyard

python -m dockyard.cli list
python -m dockyard.cli inspect --name web-server
python -m dockyard.cli stats --name web-server
docker ps -a`,

  'dockyard-006-dockyard-lab-06-code-refactoring-and-tok': `echo "Clone the repository"
git clone <your-repo-url>
cd dockyard

# Checkout the refactoring branch
git checkout -b feature/token-auth

python -m dockyard.cli login --token "$DOCKYARD_TOKEN"
python -m dockyard.cli list --token "$DOCKYARD_TOKEN"`,

  /* ------------------------------------------------------------------ *
   * Docker command reference
   * ------------------------------------------------------------------ */

};

export function devopsK8sAnswer(id) {
  return DEVOPS_K8S_ANSWERS[id] || '';
}

export { DEVOPS_K8S_ANSWERS };

export default { devopsK8sAnswer, DEVOPS_K8S_ANSWERS };
