/**
 * The Kubernetes & Containers Lab chapters.
 *
 * The course follows the life of an application on a cluster: the image is built and registered, the workload is described, it is scheduled, it is exposed, it is given its configuration and its secrets, it is kept running, and it is upgraded without stopping the service.
 *
 * Every chapter carries a goal, the study material with worked
 * examples, the exam instructions and the outcome, so the panel
 * above the rail teaches before the task is attempted.
 */

/** The course card the catalog shows for this track. */
export const KUBERNETES_COURSE = {
  name: 'The Kubernetes Bench: Containers and Orchestration',
  level: 'Intermediate to Advanced',
  hours: 'About 55 hours',
  free: true,
  topics: [
    'The container: the image, the layers, the registry and the digest',
    'The Dockerfile: the multi-stage build, the user and the read-only root',
    'The manifest: the deployment, the labels and the selectors',
    'The service, the ingress and the DNS inside the cluster',
    'The stateful workload: the StatefulSet, the claim and the headless service',
    'The scheduled and the one-shot workload: the Job and the CronJob',
    'Configuration and secrets: the ConfigMap, the Secret and the external store',
    'Storage: the claim, the class, the shared filesystem and the backup',
    'Scheduling: the requests, the selector, the affinity and the taint',
    'Scaling and disruption: the autoscaler and the disruption budget',
    'The security context, the network policy and the quota',
    'Operating it: the logs, the shell, the drain and the diff',
    'Shipping it: Helm, the registry and the pipeline',
    'The cost: spot capacity, the requests and what the cluster actually uses'
  ],
  outcome: 'You can describe an application to a cluster, ship it, roll it out, read the logs when it breaks and get it running again without taking the service down.',
  needs: 'You need to know the shell, the Dockerfile and YAML. kind or minikube runs a real cluster on your own machine, so nothing in this course needs a cloud account.',
  tools: [
    {
      name: 'kubectl',
      purpose: 'The command line for everything in a cluster. It is the tool that turns a manifest into a running workload and that answers every question about what is running now.',
      download: 'https://kubernetes.io/docs/tasks/tools/',
      linkText: 'The Kubernetes docs',
      tutorial: [
        'Install it and check the version with "kubectl version --client".',
        'See the contexts with "kubectl config get-contexts" and switch with "kubectl config use-context".',
        'Look at what is running with "kubectl get all -n default".',
        'Read the logs with "kubectl logs deployment/api" and follow with "-f".'
      ],
      code: 'kubectl version --client\nkubectl config get-contexts\nkubectl config use-context kind-kind\nkubectl get all\nkubectl logs deployment/api -f'
    },
    {
      name: 'kind',
      purpose: 'Runs a real Kubernetes cluster in a container on your own machine. It is the fastest way to learn a cluster without an account, and the cluster is a genuine one rather than a simulation.',
      download: 'https://kind.sigs.k8s.io/docs/user/quick-start/',
      linkText: 'The kind docs',
      tutorial: [
        'Install Docker and kind.',
        'Create a cluster with "kind create cluster --name lab".',
        'Check it with "kubectl cluster-info --context kind-lab".',
        'Delete it with "kind delete cluster --name lab".'
      ],
      code: 'kind create cluster --name lab\nkubectl cluster-info --context kind-lab\nkubectl get nodes\nkind delete cluster --name lab'
    },
    {
      name: 'Helm',
      purpose: 'The package manager for Kubernetes. A chart is a template with values, so one chart can be deployed many times with different settings.',
      download: 'https://helm.sh/docs/intro/quickstart/',
      linkText: 'The Helm docs',
      tutorial: [
        'Install it and check with "helm version".',
        'Add a repository with "helm repo add" and update it.',
        'Search it with "helm search hub wordpress" and inspect with "helm show values".',
        'Install it with "helm install my-release ./chart --namespace production".'
      ],
      code: 'helm version\nhelm repo add bitnami https://charts.bitnami.com/bitnami\nhelm repo update\nhelm search hub wordpress\nhelm install analytics ./chart --namespace production'
    },
    {
      name: 'Trivy',
      purpose: 'The scanner that finds the known vulnerabilities in an image before it reaches the cluster. It is the difference between finding a CVE in your pipeline and finding it in a scan report.',
      download: 'https://aquasecurity.github.io/trivy/',
      linkText: 'The Trivy docs',
      tutorial: [
        'Install it and check with "trivy --version".',
        'Scan an image with "trivy image nginx:latest".',
        'Fail the build on high and critical findings with the "--exit-code" flag.',
        'Scan the configuration as well with "trivy config .".'
      ],
      code: 'trivy image analytics/api:1.4.0\ntrivy image --severity HIGH,CRITICAL --exit-code 1 analytics/api:1.4.0\ntrivy config .'
    }
  ]
};

/** The chapter material, keyed by the chapter name the track shows. */
export const KUBERNETES_CHAPTERS = {
  'Kubernetes · Containers': {
    goal: 'Build an image that is small, safe, reproducible and worth signing.',
    material: [
      {
        title: 'The image and the layer',
        body: 'An image is a stack of layers, each one a diff against the layer below. The filesystem is the result of applying them in order. When you build, each instruction becomes a layer, and a layer is cached until the line above it changes. That is why the order of the Dockerfile is a performance decision and not only a style one.',
        code: 'FROM node:22-alpine\nWORKDIR /app\nCOPY package.json package-lock.json ./\nRUN npm ci --omit=dev\nCOPY . .\nCMD ["node", "server.js"]',
        chart: {
          kind: 'bar',
          title: 'How a change moves through the layers',
          caption: 'Each layer is cached, so only the layers that changed are rebuilt and pushed.',
          data: [
            { label: 'Base layers rebuilt', value: 0, color: '#95ffa4' },
            { label: 'Application layer rebuilt', value: 1, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'The order that makes the build fast',
        body: 'Copying the source before installing the dependencies means every source change invalidates the dependency layer and the install runs again. Copying the manifest first means the install is cached and only the cheap layer is rebuilt. On a project with a slow install this is the difference between a ten-second build and a two-minute one.',
        code: '# fast: dependencies are cached until package.json changes\nCOPY package.json package-lock.json ./\nRUN npm ci --omit=dev\nCOPY . .\n\n# slow: every source change reinstalls everything\nCOPY . .\nRUN npm ci --omit=dev',
        chart: {
          kind: 'bar',
          title: 'Copy order in a Dockerfile',
          caption: 'The dependency layer is copied before the source, so a source change does not invalidate the install.',
          data: [
            { label: 'Dependency layer', value: 1, color: '#65b2ff' },
            { label: 'Source layer', value: 2, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'The multi-stage build',
        body: 'A build stage needs a compiler, a package manager and the source. None of that belongs in the image that runs. A multi-stage build keeps the tools in the first stage and copies only the output into the second, so the running image carries the artefact and nothing else.',
        code: 'FROM node:22 AS build\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\n\nFROM node:22-alpine\nWORKDIR /app\nCOPY --from=build /app/dist ./dist\nCMD ["node", "dist/server.js"]',
        chart: {
          kind: 'bar',
          title: 'What ends up in the final image',
          caption: 'The builder stage is left behind, so the compiler never ships.',
          data: [
            { label: 'Stages in the build', value: 2, color: '#b9a6ff' },
            { label: 'Stages in the final image', value: 1, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'Running as a normal user',
        body: 'A container that runs as root can do anything inside the container, and a container escape is much worse when it starts as root. Creating a user and switching to it costs one instruction and removes the assumption from every review afterwards.',
        code: 'RUN adduser -D -u 10001 appuser\nUSER appuser\n\n# and in the pod spec, too - defence in depth\nsecurityContext:\n  runAsNonRoot: true\n  runAsUser: 10001',
        chart: {
          kind: 'bar',
          title: 'Who the process runs as',
          caption: 'A container that runs as root is a container where a shell is one escalation away from the host.',
          data: [
            { label: 'Non-root user', value: 1, color: '#95ffa4' },
            { label: 'Root user', value: 1, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The read-only root filesystem',
        body: 'A writable root lets a bug write anywhere, and a compromised process use that to install itself. A read-only root turns that into a crash at worst, and the only path that has to be writable is the one the application genuinely needs.',
        code: 'securityContext:\n  readOnlyRootFilesystem: true\n  allowPrivilegeEscalation: false\n  capabilities:\n    drop: ["ALL"]\n\n# and the writable path it needs\nvolumeMounts:\n  - name: tmp\n    mountPath: /tmp'
      },
      {
        title: 'The tag and the digest',
        body: 'A tag is a name that can be moved. If `latest` points at a different image tomorrow, the same manifest deploys something else, and the rollback to the previous tag deploys the same wrong thing. A digest is the content address of the image and cannot move. Production deployments pin the digest, and the tag stays for humans.',
        code: '# the name a human reads\ndocker pull analytics/api:1.4.0\n\n# the thing the deployment actually uses\nkubectl set image deployment/api \\\n  api=registry.example.com/analytics/api@sha256:9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
        chart: {
          kind: 'bar',
          title: 'What a deployment actually pins',
          caption: 'A tag is a name that can be moved; a digest is the content itself.',
          data: [
            { label: 'Tag — mutable', value: 1, color: '#f92672' },
            { label: 'Digest — immutable', value: 1, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'Scanning and signing',
        body: 'A base image carries the vulnerabilities of everything that went into it. The scanner finds the known CVEs in your image and the ones in the packages inside it, and the gate belongs in the pipeline so a high-severity finding fails the build. Signing is the other half: it says the image that was scanned is the image that was deployed.',
        code: '# fail the build on the serious findings\ntrivy image --severity HIGH,CRITICAL --exit-code 1 analytics/api:1.4.0\n\n# and say who built it\ncosign sign analytics/api:1.4.0 --key keys/cosign.key'
      },
      {
        title: 'The private registry',
        body: 'The cluster pulls the image, so the registry needs credentials in the cluster — not on the machine of whoever deployed it. The credentials are a secret, and the secret is referenced by the service account that the pod runs as, so the pod never carries a stored key either.',
        code: 'kubectl create secret docker-registry regcred \\\n  --docker-server=registry.example.com \\\n  --docker-username="$REGISTRY_USER" \\\n  --docker-password="$REGISTRY_PASSWORD" \\\n  --dockerconfigjson=.dockerconfigjson\n\n# and reference it from the pod spec\nimagePullSecrets:\n  - name: regcred'
      }
    ],
    exam: 'Write a multi-stage Dockerfile that runs as a non-root user, order it so the dependency layer is cached, set the read-only root filesystem in the security context, pin the deployment to the image digest, and add the scan that fails the build on a high-severity finding.',
    outcome: 'You can build an image that is small, runs unprivileged, is pinned by digest, is scanned on every build and is signed.'
  },
  'Kubernetes · Workloads': {
    goal: 'Describe the application to the cluster and let it keep running.',
    material: [
      {
        title: 'The deployment and the label',
        body: 'A Deployment says how many replicas to run and which image to run in them. The label is the join between the deployment and everything that finds it — the service, the autoscaler, the network policy. A label that does not match the selector is the most common reason a service points at nothing.',
        code: 'apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: api\n  labels:\n    app: api\nspec:\n  replicas: 3\n  selector:\n    matchLabels:\n      app: api\n  template:\n    metadata:\n      labels:\n        app: api\n    spec:\n      containers:\n        - name: api\n          image: analytics/api:1.4.0',
        chart: {
          kind: 'bar',
          title: 'The objects a Deployment owns',
          caption: 'The Deployment owns a ReplicaSet, and the ReplicaSet owns the pods.',
          data: [
            { label: 'Deployment', value: 1, color: '#b9a6ff' },
            { label: 'ReplicaSet', value: 1, color: '#65b2ff' },
            { label: 'Pods', value: 3, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'The service and the stable name',
        body: 'The pods behind a deployment change every time it is replaced, so nothing can address them directly. A service gives them a stable name and a stable address, and the selector decides which pods belong to it. The default type is ClusterIP: reachable from inside the cluster and not from outside.',
        code: 'apiVersion: v1\nkind: Service\nmetadata:\n  name: api\nspec:\n  type: ClusterIP\n  selector:\n    app: api\n  ports:\n    - port: 80\n      targetPort: 8080\n      protocol: TCP',
        chart: {
          kind: 'bar',
          title: 'The three ways a service can be reached',
          caption: 'Only the LoadBalancer type gets a public address, and the NodePort type opens a port on every node.',
          data: [
            { label: 'ClusterIP — inside the cluster', value: 1, color: '#65b2ff' },
            { label: 'NodePort — on every node', value: 1, color: '#ffb86c' },
            { label: 'LoadBalancer — public address', value: 1, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'The ingress',
        body: 'An ingress routes a host and a path to a service. The ingress controller in the cluster does the routing, and the resource itself is just the configuration. Two rules matter: the path type, where `Prefix` matches a whole subtree and `Exact` matches one path, and the backend, where the port named must exist in the service.',
        code: 'apiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata:\n  name: api-ingress\nspec:\n  rules:\n    - host: api.example.com\n      http:\n        paths:\n          - path: /\n            pathType: Prefix\n            backend:\n              service:\n                name: api\n                port:\n                  number: 80'
      },
      {
        title: 'The stateful workload',
        body: 'A StatefulSet gives each pod a stable name, a stable network address and its own storage that follows it. That is what a database needs and what a stateless application does not. The volume claim template is the part that is often missed: without it, the storage is shared and the guarantee is gone.',
        code: 'apiVersion: apps/v1\nkind: StatefulSet\nmetadata:\n  name: db\nspec:\n  serviceName: db\n  replicas: 3\n  selector:\n    matchLabels:\n      app: db\n  template:\n    metadata:\n      labels:\n        app: db\n    spec:\n      containers:\n        - name: db\n          image: postgres:17\n  volumeClaimTemplates:\n    - metadata:\n        name: data\n      spec:\n        accessModes: ["ReadWriteOnce"]\n        resources:\n          requests:\n            storage: 20Gi'
      },
      {
        title: 'The node-level workload',
        body: 'A DaemonSet runs one pod on every node — a log collector, a network agent, a monitoring exporter. It has no replica count, because the count is the number of nodes. A Job runs once to completion and then stops, and a CronJob runs a Job on a schedule; its `concurrencyPolicy` decides what happens when a run is still going when the next one is due.',
        code: 'apiVersion: batch/v1\nkind: CronJob\nmetadata:\n  name: nightly-rollup\nspec:\n  schedule: "0 2 * * *"\n  concurrencyPolicy: Forbid\n  jobTemplate:\n    spec:\n      template:\n        spec:\n          restartPolicy: Never\n          containers:\n            - name: rollup\n              image: analytics/rollup:1.0'
      },
      {
        title: 'The rolling update',
        body: 'A rolling update replaces the pods a few at a time and waits for each to become ready before the next. `maxSurge` says how many extra pods may exist during the rollout and `maxUnavailable` how many may be missing. With `maxUnavailable: 0` the capacity never drops, so the update costs money and never causes an error.',
        code: 'spec:\n  strategy:\n    type: RollingUpdate\n    rollingUpdate:\n      maxSurge: 25%\n      maxUnavailable: 0\n\n# and watch it\nkubectl rollout status deployment/api\nkubectl rollout undo deployment/api',
        chart: {
          kind: 'bar',
          title: 'The default rolling-update settings',
          caption: 'A quarter may be unavailable at once and a quarter may run above the desired count.',
          data: [
            { label: 'maxUnavailable per cent', value: 25, color: '#ffb86c' },
            { label: 'maxSurge per cent', value: 25, color: '#65b2ff' }
          ]
        }
      },
      {
        title: 'The autoscaler and the disruption budget',
        body: 'The autoscaler adds and removes replicas from a metric. The disruption budget says how many pods may be taken away at once during a voluntary disruption — a node drain, a cluster upgrade. Together they let the cluster resize freely without ever taking the service below the number of pods it needs to stay up.',
        code: 'apiVersion: autoscaling/v2\nkind: HorizontalPodAutoscaler\nmetadata:\n  name: api\nspec:\n  minReplicas: 2\n  maxReplicas: 10\n  metrics:\n    - type: Resource\n      resource:\n        name: cpu\n        target:\n          type: Utilization\n          averageUtilization: 70\n\n---\napiVersion: policy/v1\nkind: PodDisruptionBudget\nmetadata:\n  name: api-pdb\nspec:\n  minAvailable: 2\n  selector:\n    matchLabels:\n      app: api'
      }
    ],
    exam: 'Write a deployment with three replicas and the right label, the service that selects it, the ingress that routes the host to it, the CronJob that runs the rollup with the concurrency policy, and the disruption budget that keeps two pods up during a drain.',
    outcome: 'You can describe an application, its service, its route, its scheduled work and its availability guarantees in manifests a cluster will accept.'
  },
  'Kubernetes · Configuration': {
    goal: 'Give the workload its settings and its secrets without either of them ending up in the repository.',
    material: [
      {
        title: 'The ConfigMap',
        body: 'A ConfigMap holds settings that are not secret: a log level, a timeout, a feature flag. It is deliberately separate from the container image so the same image runs in three environments with three configurations. A mount reads it as a file, and the `envFrom` form turns every key into an environment variable.',
        code: 'apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: api-config\ndata:\n  LOG_LEVEL: "info"\n  TIMEOUT_SECONDS: "30"\n\n# as environment variables\nenvFrom:\n  - configMapRef:\n      name: api-config',
        chart: {
          kind: 'bar',
          title: 'The two ways a ConfigMap reaches a pod',
          caption: 'A mounted volume updates in place; an environment variable does not.',
          data: [
            { label: 'Volume — updates in place', value: 1, color: '#95ffa4' },
            { label: 'Environment — updates in place', value: 0, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The Secret',
        body: 'A Secret holds the values that must not be readable: a password, a token, a certificate. The values in the manifest are base64-encoded, which is an encoding and not an encryption — anyone with read access to the manifest can decode it. A Secret is therefore a way of keeping a value out of the application code and out of the wider repository, and it is not a substitute for the secret store.',
        code: 'apiVersion: v1\nkind: Secret\nmetadata:\n  name: api-secret\ntype: Opaque\nstringData:\n  DB_PASSWORD: "the-actual-password"',
        chart: {
          kind: 'bar',
          title: 'What a Secret is, and is not',
          caption: 'Base64 is not encryption, so the value needs encryption at rest and tight RBAC.',
          data: [
            { label: 'Encoded in base64', value: 1, color: '#ffb86c' },
            { label: 'Encrypted at rest by default', value: 0, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The mount and the read-only volume',
        body: 'Some applications read a file and some read an environment variable, and a ConfigMap serves both. The mounted volume is read-only, which is why the application must not try to write to it — and a program that does will fail in a way that looks like a permissions problem rather than a design one.',
        code: 'volumes:\n  - name: config\n    configMap:\n      name: api-config\n\nvolumeMounts:\n  - name: config\n    mountPath: /etc/api\n    readOnly: true'
      },
      {
        title: 'The sealed secret',
        body: 'A sealed secret is encrypted for one cluster and can be committed safely, because only the cluster that holds the certificate can open it. It solves the awkward problem of a secret that has to be in Git to be deployed. The limitation is the same as the benefit: it can only be applied to the cluster it was sealed for.',
        code: 'kubeseal --cert cert.pem --controller-name sealed-secrets \\\n  --controller-namespace kube-system < secret.yaml > secret-sealed.yaml\n\ngit add secret-sealed.yaml'
      },
      {
        title: 'The external secret',
        body: 'The better answer is to not store the secret at all. An external secret operator reads the value from the vault — AWS Secrets Manager, Azure Key Vault, HashiCorp Vault — and writes it into the cluster as a Secret. The value is then rotated in one place, and the rotation reaches the cluster without a deployment.',
        code: 'apiVersion: external-secrets.io/v1\nkind: ExternalSecret\nmetadata:\n  name: api-secret\nspec:\n  secretStoreRef:\n    name: vault\n    kind: ClusterSecretStore\n  target:\n    name: api-secret\n  data:\n    - secretKey: DB_PASSWORD\n      remoteRef:\n        key: analytics/db\n        property: password'
      },
      {
        title: 'The quota and the limit range',
        body: 'A namespace quota caps what a team may take from the cluster, so one team cannot take the whole thing. A limit range sets the defaults for the pods that namespace creates, so a developer who forgets the requests does not get an unbounded pod. Both belong to the platform team rather than to the application team, and both are cheaper than an incident.',
        code: 'apiVersion: v1\nkind: ResourceQuota\nmetadata:\n  name: team-quota\nspec:\n  hard:\n    pods: "50"\n    requests.cpu: "20"\n    requests.memory: 100Gi\n    persistentvolumeclaims: "10"',
        chart: {
          kind: 'bar',
          title: 'What each one does',
          caption: 'A LimitRange sets the defaults; a ResourceQuota caps the total the namespace may use.',
          data: [
            { label: 'LimitRange — sets defaults', value: 1, color: '#65b2ff' },
            { label: 'ResourceQuota — sets a ceiling', value: 1, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The network policy',
        body: 'Without a network policy, every pod can talk to every other pod. A policy changes that: the first policy for a pod type selects the pods it applies to, and the traffic it does not explicitly allow is denied. The order of the rules does not matter — the policy is additive, and anything not allowed is dropped.',
        code: 'apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: api-allow\nspec:\n  podSelector:\n    matchLabels:\n      app: api\n  policyTypes: ["Ingress"]\n  ingress:\n    - from:\n        - podSelector:\n            matchLabels:\n              app: web\n      ports:\n        - protocol: TCP\n          port: 8080'
      }
    ],
    exam: 'Write the ConfigMap and the Secret, reference both from the pod with `envFrom`, mount the ConfigMap as a read-only file, write the external secret that pulls the password from the vault, add the namespace quota and write the network policy that lets only the web pods reach the api.',
    outcome: 'You can give a workload its settings and its credentials without either of them ending up in the repository or in the image.'
  },
  'Kubernetes · Storage': {
    goal: 'Give the workload the storage it needs, and keep it when the pod does not.',
    material: [
      {
        title: 'The claim and the class',
        body: 'A PersistentVolumeClaim is a request for storage: how much, how it may be accessed, and what kind of disk. The StorageClass is what the request resolves to — the provisioner that creates the volume and the parameters that describe it. The class decides whether the volume is fast and expensive or cheap and slow, and whether it is encrypted.',
        code: 'apiVersion: v1\nkind: PersistentVolumeClaim\nmetadata:\n  name: api-data\nspec:\n  accessModes: ["ReadWriteOnce"]\n  storageClassName: gp3\n  resources:\n    requests:\n      storage: 10Gi\n\n---\napiVersion: storage.k8s.io/v1\nkind: StorageClass\nmetadata:\n  name: gp3\nprovisioner: ebs.csi.aws.com\nvolumeBindingMode: WaitForFirstConsumer\nparameters:\n  type: gp3\n  encrypted: "true"',
        chart: {
          kind: 'bar',
          title: 'How a claim gets its storage',
          caption: 'The class names the provisioner and the tier, and the binder matches the claim to a volume.',
          data: [
            { label: 'Claim', value: 1, color: '#65b2ff' },
            { label: 'Storage class', value: 1, color: '#b9a6ff' },
            { label: 'Bound volume', value: 1, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'Why the binding waits',
        body: 'A volume that is created before the pod is scheduled may land in a zone the pod cannot use. `WaitForFirstConsumer` delays the creation until the pod is placed, so the volume is created in the zone the pod is actually in. It is the default for good reason and it is worth leaving alone.',
        code: 'volumeBindingMode: WaitForFirstConsumer\n\n# the alternative, Immediate, creates the volume first\n# and the pod then waits for a volume in its zone'
      },
      {
        title: 'The access mode',
        body: '`ReadWriteOnce` means one node may mount it read-write, `ReadOnlyMany` means many may mount it read-only, and `ReadWriteMany` means many may mount it read-write. The last of those is the expensive one and the one that most block storage does not support, which is why a shared filesystem needs a different product — an elastic filesystem, a network share, or a file store.',
        code: 'ReadWriteOnce    one node, read and write    the default, and what a database wants\nReadOnlyMany     many nodes, read only\nReadWriteMany    many nodes, read and write    needs a network filesystem',
        chart: {
          kind: 'bar',
          title: 'The three access modes',
          caption: 'ReadWriteOnce is a node-level restriction, which is why a database pod needs to stay on one node.',
          data: [
            { label: 'ReadWriteOnce — one node', value: 1, color: '#ffb86c' },
            { label: 'ReadWriteMany — many nodes', value: 1, color: '#95ffa4' },
            { label: 'ReadOnlyMany — many nodes, read only', value: 1, color: '#65b2ff' }
          ]
        }
      },
      {
        title: 'The shared filesystem',
        body: 'A network filesystem is mounted by many pods at once over the network rather than attached to a node. It is the right answer for shared configuration, for uploaded files that more than one pod serves, and for a directory that must look the same everywhere. It is the wrong answer for a database, because the latency is on every operation.',
        code: 'volumes:\n  - name: shared\n    efs:\n      server: fs-12345678.efs.ap-south-1.amazonaws.com\n      path: /'
      },
      {
        title: 'The reclaim policy',
        body: 'When a claim is deleted, the volume behind it is either deleted or kept. `Delete` removes it and the data with it. `Retain` keeps it and leaves it in a Released state, which is the setting for anything you might need back — and it is the setting that turns a mistaken `kubectl delete pvc` from a data loss event into a cleanup task.',
        code: 'apiVersion: v1\nkind: PersistentVolume\nmetadata:\n  name: pv-legacy\nspec:\n  persistentVolumeReclaimPolicy: Retain\n  capacity:\n    storage: 5Gi\n  accessModes: ["ReadWriteOnce"]\n  storageClassName: gp3'
      },
      {
        title: 'The backup that captures the whole state',
        body: 'A volume snapshot backs up one volume. A cluster backup backs up the whole state — the volumes, the secrets, the config maps and the namespaced resources — into an object store, so a whole namespace can be restored. The backup has to be tested by restoring it, and the restore has to work before the failure, not after it.',
        code: '# take the backup\nvelero backup create analytics-prod \\\n  --include-namespaces production \\\n  --ttl 720h\n\n# and restore it\nvelero restore create analytics-prod \\\n  --from-backup analytics-prod'
      }
    ],
    exam: 'Write the storage class and the claim that uses it, explain why the binding waits for the consumer, mount the shared filesystem in two pods, set the reclaim policy to Retain on the volume that holds the data you cannot recreate, and write the backup and restore commands.',
    outcome: 'You can give a workload persistent storage, choose the class deliberately, and take a backup that you have actually restored.'
  },
  'Kubernetes · Scheduling': {
    goal: 'Put the pod on the node it belongs on, and understand why it did not.',
    material: [
      {
        title: 'The scheduler and the requests',
        body: 'The scheduler places a pod by looking at the requests, not the limits. A pod requesting 500m of CPU and 1Gi of memory fits on a node that has that much free, and the limits are only what the pod may use. A pod with no requests is scheduled as if it asked for nothing, so it can be packed onto a node that is already full.',
        code: 'resources:\n  requests:\n    cpu: 500m\n    memory: 1Gi\n  limits:\n    cpu: "2"\n    memory: 2Gi',
        chart: {
          kind: 'bar',
          title: 'What the scheduler reads',
          caption: 'The requests are the reserved amount; the limits are the cap the eviction acts on.',
          data: [
            { label: 'CPU request', value: 1, color: '#65b2ff' },
            { label: 'Memory request', value: 1, color: '#b9a6ff' },
            { label: 'CPU limit', value: 1, color: '#ffb86c' },
            { label: 'Memory limit', value: 1, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The node selector',
        body: 'A node selector is a hard requirement expressed as a label match. The pod goes to a node with that label or it does not run, and it stays Pending if no node has it. It is simple and it is unforgiving: a node that is relabelled takes the workload with it.',
        code: 'nodeSelector:\n  disktype: ssd\n\n# the node must carry it\nkubectl label node worker-2 disktype=ssd'
      },
      {
        title: 'The affinity and the anti-affinity',
        body: 'An affinity is a soft requirement: the scheduler prefers a node that matches but will use one that does not if it has to. A pod anti-affinity spreads the pods apart, so two replicas of the same application do not land on the same machine and one failure does not take both. The `topologyKey` says what "apart" means — a host, a zone, a rack.',
        code: 'affinity:\n  podAntiAffinity:\n    preferredDuringSchedulingIgnoredDuringExecution:\n      - weight: 100\n        podAffinityTerm:\n          topologyKey: kubernetes.io/hostname\n          labelSelector:\n            matchLabels:\n              app: api'
      },
      {
        title: 'The taint and the toleration',
        body: 'A taint says "this node is for something special" and the scheduler will not put an ordinary pod there. A toleration says "this pod can live with that taint". Together they are how a GPU node, a dedicated node or a compliance-isolated node is reserved without anyone having to know which nodes those are.',
        code: '# mark the node\nkubectl taint nodes gpu-01 dedicated=gpu:NoSchedule\n\n# and allow the pod to use it\ntolerations:\n  - key: dedicated\n    value: gpu\n    effect: NoSchedule',
        chart: {
          kind: 'bar',
          title: 'How a taint keeps pods off a node',
          caption: 'The taint is the refusal and the toleration is the pass for the pods that belong there.',
          data: [
            { label: 'Ordinary pods on the tainted node', value: 0, color: '#f92672' },
            { label: 'Tolerating pods on the tainted node', value: 1, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'The topology spread',
        body: 'A topology spread constraint asks for the pods to be spread across a domain, and unlike the anti-affinity it is a hard constraint with a soft limit. It exists for the case where spreading is not a preference but a requirement — when a zone failure must not take the service down.',
        code: 'topologySpreadConstraints:\n  - maxSkew: 1\n    topologyKey: topology.kubernetes.io/zone\n    whenUnsatisfiable: ScheduleAnyway\n    labelSelector:\n      matchLabels:\n        app: api'
      },
      {
        title: 'Reading why a pod will not start',
        body: 'A pod in `Pending` has a reason, and the reason is in the events. `kubectl describe` prints the scheduling conditions and the messages the scheduler wrote: not enough CPU, the node was already selected, the volume is not attached yet, the taint was not tolerated. The message is usually specific enough to act on.',
        code: 'kubectl describe pod api-7d9f -n production\n\n# and the cluster\'s view of the resources\nkubectl describe node worker-2\nkubectl top nodes\nkubectl top pods --sort-by=cpu',
        chart: {
          kind: 'bar',
          title: 'The common reasons a pod is pending',
          caption: 'The events at the bottom of the describe output name the reason.',
          data: [
            { label: 'Not enough CPU on any node', value: 1, color: '#ffb86c' },
            { label: 'Not enough memory on any node', value: 1, color: '#ffb86c' },
            { label: 'Node selector matches nothing', value: 1, color: '#f92672' },
            { label: 'Image could not be pulled', value: 1, color: '#65b2ff' }
          ]
        }
      }
    ],
    exam: 'Write the requests that let the scheduler place the pod, the node selector that keeps it on the fast disk, the anti-affinity that spreads the replicas, the toleration that lets it use the tainted node, and read the describe output that explains why a pod is Pending.',
    outcome: 'You can place a pod deliberately, and when it will not start you can read the reason out of the scheduler events.'
  },
  'Kubernetes · Operations': {
    goal: 'Run it day to day: the logs, the shell, the diff, the drain and the rollback.',
    material: [
      {
        title: 'The logs',
        body: 'There are three sets of logs and they answer different questions. The current container\'s log says what is happening now. The previous container\'s log says what happened before the restart, which is where the crash is. And the events say what the cluster did to the pod.',
        code: 'kubectl logs deployment/api -f\nkubectl logs pod/api-7d9f --previous\nkubectl logs -l app=api --all-containers --tail=100'
      },
      {
        title: 'The shell',
        body: 'When the container will not start there is no log to read, so you need a shell on the node or a temporary container in the pod. The temporary container is the better answer: it joins the pod\'s namespaces and sees the same filesystem, without touching the workload.',
        code: '# a shell inside the running pod\nkubectl exec -it pod/api-7d9f -n production -- /bin/sh\n\n# a temporary container, when the pod will not start\nkubectl debug -it pod/api-7d9f -n production --image=busybox --target=api'
      },
      {
        title: 'The port forward',
        body: 'The service is inside the cluster and the ingress is not configured yet, which is the usual reason you cannot reach it from the laptop. The port forward gives you a local port that goes through the API server into the pod, and it is enough to test the thing without changing the routing.',
        code: 'kubectl port-forward pod/api-7d9f 8080:8080 -n production\n\n# and check it\ncurl http://localhost:8080/healthz'
      },
      {
        title: 'The diff before the apply',
        body: 'Applying straight to production is how an outage happens, because the file on disk is not always the file you think it is. The diff shows what the cluster would change, and it is the same information as a plan. Reading it is the difference between a deployment and a surprise.',
        code: 'kubectl diff -f manifests/ -n production\n\n# and then, once the diff is understood\nkubectl apply -f manifests/ -n production'
      },
      {
        title: 'The drain',
        body: 'Draining a node evicts its pods so they are rescheduled elsewhere, honouring the disruption budgets on the way. It is the correct way to take a node out for maintenance, and it is refused when the budget would be broken — which is the budget doing its job. Cordon first, drain second, and uncordon when the node is back.',
        code: 'kubectl cordon worker-2\nkubectl drain worker-2 --ignore-daemonsets --delete-emptydir-data\n\n# and when it is healthy again\nkubectl uncordon worker-2',
        chart: {
          kind: 'bar',
          title: 'What a drain does in order',
          caption: 'It cordons the node, evicts the pods and honours the disruption budgets on the way.',
          data: [
            { label: 'Cordon', value: 1, color: '#65b2ff' },
            { label: 'Evict the pods', value: 2, color: '#ffb86c' },
            { label: 'Check the budgets', value: 3, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The node that is failing',
        body: 'A node that is unhealthy should be marked so that it stops receiving new work before anyone looks at it. The taint is what the scheduler reads, and it is a smaller hammer than deleting the node, so it is the right first step.',
        code: 'kubectl taint nodes worker-2 unhealthy=true:NoSchedule\n\n# then look at what it was doing\nkubectl describe node worker-2\nkubectl get pods --all-namespaces --field-selector spec.nodeName=worker-2'
      },
      {
        title: 'The upgrade',
        body: 'An upgrade replaces the pods a few at a time and the service stays up while it happens. The thing to watch is the error rate between the steps, and the thing to have ready is the rollback. A cluster upgrade that is not watched is an upgrade that finds the problem at 02:00.',
        code: 'kubectl set image deployment/api api=analytics/api:1.5.0\nkubectl rollout status deployment/api\n\n# and if it went wrong\nkubectl rollout undo deployment/api',
        chart: {
          kind: 'bar',
          title: 'The order of a cluster upgrade',
          caption: 'The control plane goes first, then the nodes, one at a time, so the API stays available.',
          data: [
            { label: 'Control plane', value: 1, color: '#b9a6ff' },
            { label: 'First node', value: 2, color: '#65b2ff' },
            { label: 'Remaining nodes', value: 3, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'What the cluster actually uses',
        body: 'The requests on the pods are what the cluster reserves, and the usage is what the pods actually take. The gap between them is the waste, and it is usually large: a pod requesting a gigabyte of memory and using a hundred megabytes is holding a gigabyte away from every other pod. Measuring it is the first step towards a cluster that costs what the work costs.',
        code: 'kubectl top nodes\nkubectl top pods -A --sort-by=memory\n\n# and the resources each pod asked for\nkubectl get pods -o custom-columns=NAME:.metadata.name,REQ:.spec.containers[0].resources.requests'
      }
    ],
    exam: 'Read the previous container\'s logs, get a shell on a pod that will not start, forward the port to test it, diff the manifest before applying it, cordon and drain a node for maintenance, taint a failing node and measure the gap between the requests and the usage.',
    outcome: 'You can work a cluster day to day — read what failed, reach into a pod, change it safely and measure what it costs.'
  }
};
