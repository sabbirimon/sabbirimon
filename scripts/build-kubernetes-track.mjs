/**
 * The Kubernetes & Containers track.
 *
 * The course follows the life of an application on a cluster: the image
 * is built and registered, the workload is described, it is scheduled,
 * it is exposed, it is given its configuration and its secrets, it is
 * kept running, and it is upgraded without stopping the service.
 *
 * The exercises are YAML, Bash and Python, because a cluster is
 * described in YAML, operated with a command line, and the hard parts
 * are usually a piece of logic around it. The numbers come from the
 * Kubernetes documentation and from the container runtime specs, because
 * a limit that is not in the material is a limit a learner meets for the
 * first time in production.
 */

import { exercise, writeTrack } from './language-track-lib.mjs';

const YML = 'yaml';
const SH = 'bash';
const PY = 'python';

const C = 'Kubernetes · ';

const exercises = [
  /* -- Containers ------------------------------------------------------ */
  exercise({
    id: 'k8s-01-dockerfile', title: 'Write the Dockerfile', chapter: C + 'Containers', language: SH, xp: 25,
    solution: "FROM node:22-alpine\nWORKDIR /app\nCOPY package.json package-lock.json ./\nRUN npm ci --omit=dev\nCOPY . .\nCMD [\"npm\", \"start\"]",
    brief: 'An image is built from a Dockerfile. Write a Dockerfile that starts `FROM node:22-alpine`, sets the working directory to `/app`, copies the package manifest and runs `npm ci --omit=dev`.',
    words: ['FROM', 'node:22-alpine', 'WORKDIR', '/app', 'COPY', 'npm ci'], shapes: ['FROM\\s+node:22-alpine', 'WORKDIR\\s+/app']
  }),
  exercise({
    id: 'k8s-02-multistage-build', title: 'Build in stages', chapter: C + 'Containers', language: SH, xp: 35,
    solution: "FROM node:22 AS build\nWORKDIR /app\nCOPY package.json package-lock.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\n\nFROM node:22-alpine\nWORKDIR /app\nCOPY package.json package-lock.json ./\nRUN npm ci --omit=dev\nCOPY --from=build /app/dist ./dist\nCMD [\"node\", \"dist/index.js\"]",
    brief: 'The build tools do not belong in the running image. Write a Dockerfile with two `FROM` stages: the first `node:22` builds and the second `node:22-alpine` runs, copying the built output from the first stage.',
    words: ['FROM', 'AS', 'node:22-alpine'], shapes: ['FROM[\\s\\S]*AS\\s+\\w+[\\s\\S]*FROM']
  }),
  exercise({
    id: 'k8s-03-nonroot-user', title: 'Run as a normal user', chapter: C + 'Containers', language: SH, xp: 30,
    solution: "FROM node:22-alpine\nRUN adduser -D app\nWORKDIR /app\nCOPY --chown=app:app . .\nUSER app\nCMD [\"node\", \"index.js\"]",
    brief: 'A container that runs as root can do anything inside the container. Write a Dockerfile that creates a user named `app` and switches to it with `USER app` before the `CMD`.',
    words: ['USER', 'app', 'adduser'], shapes: ['USER\\s+app', 'adduser']
  }),
  exercise({
    id: 'k8s-04-readonly-root', title: 'Make the root filesystem read only', chapter: C + 'Containers', language: YML, xp: 35,
    solution: "securityContext:\n  readOnlyRootFilesystem: true\n  runAsNonRoot: true",
    brief: 'A read-only root filesystem turns a writable path bug into a crash rather than a compromise. Write a security context block with `readOnlyRootFilesystem` set to `true` and `runAsNonRoot` set to `true`.',
    words: ['readOnlyRootFilesystem', 'runAsNonRoot', 'securityContext'], shapes: ['readOnlyRootFilesystem\\s*:\\s*true', 'runAsNonRoot\\s*:\\s*true']
  }),
  exercise({
    id: 'k8s-05-image-digest', title: 'Pin the image by digest', chapter: C + 'Containers', language: SH, xp: 35,
    solution: "kubectl set image deployment/api api=registry.example.com/api@sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    brief: "Assume the deployment and its container are both named api. For this exercise, use a placeholder SHA-256 digest of 64 lowercase a characters with the image registry.example.com/api. Replace the placeholder with a real image digest in a live cluster.",
    words: ["kubectl", "set", "image", "deployment/api"], shapes: ["set\\s+image\\s+deployment/api\\s+api=registry\\.example\\.com/api@sha256:[a-f0-9]{64}\\b"]
  }),
  exercise({
    id: 'k8s-06-image-scan', title: 'Scan before you ship', chapter: C + 'Containers', language: SH, xp: 30,
    solution: "trivy image --severity HIGH,CRITICAL analytics/api:1.4.0",
    brief: 'A known vulnerability in a base image is a known vulnerability in production. Write the `trivy` command that scans the image `analytics/api:1.4.0` for high and critical severity vulnerabilities.',
    words: ['trivy', 'image', '--severity', 'HIGH', 'CRITICAL'], shapes: ['trivy\\s+image', '--severity']
  }),
  exercise({
    id: 'k8s-07-sign-the-image', title: 'Sign what you built', chapter: C + 'Containers', language: SH, xp: 35,
    solution: "cosign sign --key keys/cosign.key analytics/api:1.4.0",
    brief: 'A signature says the image came from your pipeline. Write the `cosign` command that signs the image `analytics/api:1.4.0` with the key reference `keys/cosign.key`.',
    words: ['cosign', 'sign', 'analytics/api:1.4.0'], shapes: ['cosign\\s+sign']
  }),
  exercise({
    id: 'k8s-08-resource-limits', title: 'Set the limits', chapter: C + 'Containers', language: YML, xp: 30,
    solution: "resources:\n  requests:\n    cpu: 250m\n    memory: 512Mi\n  limits:\n    cpu: '1'\n    memory: 1Gi",
    brief: 'A container with no limits can use the whole node. Write a container `resources` block with `requests` of `250m` CPU and `512Mi` memory, and `limits` of `1` CPU and `1Gi` memory.',
    words: ['resources', 'requests', 'limits', 'cpu', 'memory', '512Mi'], shapes: ['requests[\\s\\S]*limits', '512Mi']
  }),
  exercise({
    id: 'k8s-09-probe-difference', title: 'Tell the two probes apart', chapter: C + 'Containers', language: YML, xp: 35,
    solution: "livenessProbe:\n  httpGet:\n    path: /healthz\n    port: 8080\n  initialDelaySeconds: 10\nreadinessProbe:\n  httpGet:\n    path: /healthz\n    port: 8080\n  periodSeconds: 5",
    brief: 'The liveness probe restarts a wedged container and the readiness probe takes it out of the load balancer. Write both probe blocks with the path `/healthz`, the liveness `initialDelaySeconds` of `10` and the readiness `periodSeconds` of `5`.',
    words: ['livenessProbe', 'readinessProbe', '/healthz', 'periodSeconds', 'initialDelaySeconds'], shapes: ['livenessProbe', 'readinessProbe']
  }),
  exercise({
    id: 'k8s-10-context', title: 'Point the CLI at the right cluster', chapter: C + 'Containers', language: SH, xp: 25,
    solution: "kubectl config get-contexts",
    brief: 'Several clusters share one workstation. Write the `kubectl` command that shows the available contexts and the one that is currently selected.',
    words: ['kubectl', 'config', 'get-contexts'], shapes: ['kubectl\\s+config\\s+get-contexts']
  }),
  exercise({
    id: 'k8s-11-image-pull-secret', title: 'Pull from a private registry', chapter: C + 'Containers', language: SH, xp: 30,
    solution: "kubectl create secret docker-registry regcred --from-file=.dockerconfigjson=.dockerconfigjson",
    brief: 'A private registry needs credentials in the cluster. Write the `kubectl` command that creates a secret named `regcred` of type `docker-registry` from the file `.dockerconfigjson`.',
    words: ['kubectl', 'create', 'secret', 'docker-registry', '.dockerconfigjson'], shapes: ['create\\s+secret', 'docker-registry']
  }),
  exercise({
    id: 'k8s-12-layers', title: 'Order the layers', chapter: C + 'Containers', language: SH, xp: 30,
    solution: "FROM node:22-alpine\nWORKDIR /app\nCOPY package.json package-lock.json ./\nRUN npm ci\nCOPY . .\nCMD [\"npm\", \"start\"]",
    brief: 'A layer is cached until the line above it changes. Write a Dockerfile that copies the package manifest and runs `npm ci` before it copies the source, so the dependency layer is reused.',
    words: ['COPY', 'package.json', 'npm ci'], shapes: ['COPY[\\s\\S]*package\\.json[\\s\\S]*npm\\s+ci[\\s\\S]*COPY']
  }),

  /* -- The workload ---------------------------------------------------- */
  exercise({
    id: 'k8s-13-deployment', title: 'Write the deployment', chapter: C + 'Workloads', language: YML, xp: 30,
    solution: "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: api\nspec:\n  replicas: 3\n  selector:\n    matchLabels:\n      app: api\n  template:\n    metadata:\n      labels:\n        app: api\n    spec:\n      containers:\n      - name: api\n        image: analytics/api:1.4.0",
    brief: 'A deployment says how many replicas to run and which image to run. Write a Deployment named `api` with `replicas: 3` and a container named `api` using the image `analytics/api:1.4.0`.',
    words: ['kind', 'Deployment', 'api', 'replicas', 'image', 'analytics/api:1.4.0'], shapes: ['kind\\s*:\\s*Deployment', 'replicas\\s*:\\s*3']
  }),
  exercise({
    id: 'k8s-14-service', title: 'Expose it with a service', chapter: C + 'Workloads', language: YML, xp: 30,
    solution: "apiVersion: v1\nkind: Service\nmetadata:\n  name: api\nspec:\n  type: ClusterIP\n  selector:\n    app: api\n  ports:\n  - port: 80\n    targetPort: 8080",
    brief: 'A service gives a stable name to the changing pods behind it. Write a Service named `api` with `type: ClusterIP`, the selector `app: api` and the port `80` targeting `8080`.',
    words: ['kind', 'Service', 'ClusterIP', 'selector', 'app: api', 'targetPort'], shapes: ['kind\\s*:\\s*Service', 'ClusterIP', 'targetPort']
  }),
  exercise({
    id: 'k8s-15-ingress', title: 'Route the traffic in', chapter: C + 'Workloads', language: YML, xp: 40,
    solution: "apiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata:\n  name: api-ingress\nspec:\n  rules:\n  - host: api.example.com\n    http:\n      paths:\n      - path: /\n        pathType: Prefix\n        backend:\n          service:\n            name: api\n            port:\n              number: 80",
    brief: 'An ingress routes a host to a service. Write an Ingress named `api-ingress` with the host `api.example.com`, a path of `/` with `pathType: Prefix`, and the backend service `api` on port `80`.',
    words: ['kind', 'Ingress', 'api.example.com', 'pathType', 'Prefix', 'backend'], shapes: ['kind\\s*:\\s*Ingress', 'api\\.example\\.com', 'Prefix']
  }),
  exercise({
    id: 'k8s-16-statefulset', title: 'Keep the identity of the pod', chapter: C + 'Workloads', language: YML, xp: 40,
    solution: "apiVersion: apps/v1\nkind: StatefulSet\nmetadata:\n  name: db\nspec:\n  serviceName: db\n  replicas: 3\n  selector:\n    matchLabels:\n      app: db\n  template:\n    metadata:\n      labels:\n        app: db\n    spec:\n      containers:\n      - name: db\n        image: redis:7-alpine\n        volumeMounts:\n        - name: data\n          mountPath: /data\n  volumeClaimTemplates:\n  - metadata:\n      name: data\n    spec:\n      accessModes:\n      - ReadWriteOnce\n      resources:\n        requests:\n          storage: 1Gi",
    brief: 'A stateful workload needs a stable identity and its own storage. Write a StatefulSet named `db` with `serviceName: db`, `replicas: 3` and a `volumeClaimTemplates` entry named `data`.',
    words: ['kind', 'StatefulSet', 'serviceName', 'replicas', 'volumeClaimTemplates'], shapes: ['kind\\s*:\\s*StatefulSet', 'volumeClaimTemplates']
  }),
  exercise({
    id: 'k8s-17-daemonset', title: 'Run it on every node', chapter: C + 'Workloads', language: YML, xp: 35,
    solution: "apiVersion: apps/v1\nkind: DaemonSet\nmetadata:\n  name: log-agent\nspec:\n  selector:\n    matchLabels:\n      app: log-agent\n  template:\n    metadata:\n      labels:\n        app: log-agent\n    spec:\n      containers:\n      - name: agent\n        image: fluent/fluent-bit:3.1",
    brief: 'A daemonset runs one pod per node. Write a DaemonSet named `log-agent` with a container named `agent` using the image `fluent/fluent-bit:3.1` and no `replicas` field.',
    words: ['kind', 'DaemonSet', 'log-agent', 'fluent/fluent-bit:3.1'], shapes: ['kind\\s*:\\s*DaemonSet', 'fluent/fluent-bit']
  }),
  exercise({
    id: 'k8s-18-job', title: 'Run it once', chapter: C + 'Workloads', language: YML, xp: 30,
    solution: "apiVersion: batch/v1\nkind: Job\nmetadata:\n  name: migrate\nspec:\n  backoffLimit: 3\n  template:\n    metadata:\n      labels:\n        app: migrate\n    spec:\n      containers:\n      - name: migrate\n        image: analytics/migrate:1.0\n      restartPolicy: Never",
    brief: 'A job runs to completion and then stops. Write a Job named `migrate` with `backoffLimit: 3` and a container named `migrate` using the image `analytics/migrate:1.0`.',
    words: ['kind', 'Job', 'migrate', 'backoffLimit', 'analytics/migrate:1.0'], shapes: ['kind\\s*:\\s*Job', 'backoffLimit']
  }),
  exercise({
    id: 'k8s-19-cronjob', title: 'Run it on a schedule', chapter: C + 'Workloads', language: YML, xp: 35,
    solution: "apiVersion: batch/v1\nkind: CronJob\nmetadata:\n  name: nightly-rollup\nspec:\n  schedule: 0 2 * * *\n  concurrencyPolicy: Forbid\n  jobTemplate:\n    spec:\n      template:\n        metadata:\n          labels:\n            app: rollup\n        spec:\n          containers:\n          - name: rollup\n            image: analytics/rollup:1.0\n          restartPolicy: Never",
    brief: 'A scheduled job needs a cron expression and a policy for the runs it overlaps with. Write a CronJob named `nightly-rollup` with the schedule `0 2 * * *` and `concurrencyPolicy: Forbid`.',
    words: ['kind', 'CronJob', 'nightly-rollup', 'schedule', '0 2 * * *', 'concurrencyPolicy', 'Forbid'], shapes: ['kind\\s*:\\s*CronJob', 'concurrencyPolicy', 'Forbid']
  }),
  exercise({
    id: 'k8s-20-rollout', title: 'Roll it out without dropping traffic', chapter: C + 'Workloads', language: SH, xp: 40,
    solution: "kubectl patch deployment api --type=merge -p '{\"spec\":{\"strategy\":{\"type\":\"RollingUpdate\",\"rollingUpdate\":{\"maxSurge\":\"25%\"}}}}'\nkubectl rollout restart deployment/api",
    brief: 'A rolling update replaces the pods a few at a time. Write the `kubectl` command that restarts the deployment `api` with the rollout strategy set to `rollingUpdate` and a `maxSurge` of `25%`.',
    words: ['kubectl', 'patch', 'deployment', 'api', 'rollingUpdate', 'maxSurge'], shapes: ['maxSurge', 'rollingUpdate']
  }),
  exercise({
    id: 'k8s-21-rollback', title: 'Roll it back', chapter: C + 'Workloads', language: SH, xp: 30,
    solution: "kubectl rollout undo deployment/api",
    brief: 'The new version is worse. Write the `kubectl` command that rolls the deployment `api` back to its previous revision.',
    words: ['kubectl', 'rollout', 'undo', 'deployment/api'], shapes: ['rollout\\s+undo']
  }),
  exercise({
    id: 'k8s-22-hpa', title: 'Scale it on the load', chapter: C + 'Workloads', language: YML, xp: 40,
    solution: "apiVersion: autoscaling/v2\nkind: HorizontalPodAutoscaler\nmetadata:\n  name: api\nspec:\n  scaleTargetRef:\n    apiVersion: apps/v1\n    kind: Deployment\n    name: api\n  minReplicas: 2\n  maxReplicas: 10\n  metrics:\n  - type: Resource\n    resource:\n      name: cpu\n      target:\n        type: Utilization\n        averageUtilization: 70",
    brief: "Write an autoscaling/v2 HorizontalPodAutoscaler named api targeting the api Deployment. Set minReplicas to 2, maxReplicas to 10, and target 70 percent average CPU utilization using a Resource metric.",
    words: ["HorizontalPodAutoscaler", "minReplicas", "maxReplicas", "averageUtilization"], shapes: ["apiVersion:\\s*autoscaling/v2", "averageUtilization:\\s*70\\b"]
  }),
  exercise({
    id: 'k8s-23-pdb', title: 'Keep the service up during maintenance', chapter: C + 'Workloads', language: YML, xp: 40,
    solution: "apiVersion: policy/v1\nkind: PodDisruptionBudget\nmetadata:\n  name: api-pdb\nspec:\n  minAvailable: 2\n  selector:\n    matchLabels:\n      app: api",
    brief: 'A node drain takes pods away. Write a PodDisruptionBudget named `api-pdb` with `minAvailable: 2` and a selector matching `app: api`.',
    words: ['kind', 'PodDisruptionBudget', 'minAvailable', 'selector'], shapes: ['PodDisruptionBudget', 'minAvailable']
  }),

  /* -- Configuration --------------------------------------------------- */
  exercise({
    id: 'k8s-24-configmap', title: 'Hold the settings', chapter: C + 'Configuration', language: YML, xp: 30,
    solution: "apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: api-config\ndata:\n  LOG_LEVEL: info\n  TIMEOUT_SECONDS: '30'",
    brief: 'A configmap holds settings that are not secret. Write a ConfigMap named `api-config` with the data key `LOG_LEVEL` set to `info` and `TIMEOUT_SECONDS` set to `30`.',
    words: ['kind', 'ConfigMap', 'api-config', 'LOG_LEVEL', 'info'], shapes: ['kind\\s*:\\s*ConfigMap', 'LOG_LEVEL']
  }),
  exercise({
    id: 'k8s-25-secret', title: 'Hold the password', chapter: C + 'Configuration', language: YML, xp: 35,
    solution: "apiVersion: v1\nkind: Secret\nmetadata:\n  name: api-secret\ntype: Opaque\ndata:\n  DB_PASSWORD: c2VjcmV0",
    brief: 'A secret holds the values that must not be in the repository. Write a Secret of type `Opaque` named `api-secret` with the key `DB_PASSWORD` set from the base64 value `c2VjcmV0`.',
    words: ['kind', 'Secret', 'Opaque', 'DB_PASSWORD', 'c2VjcmV0'], shapes: ['kind\\s*:\\s*Secret', 'Opaque', 'c2VjcmV0']
  }),
  exercise({
    id: 'k8s-26-env-from', title: 'Read the whole configmap as environment', chapter: C + 'Configuration', language: YML, xp: 35,
    solution: "envFrom:\n- configMapRef:\n    name: api-config\n- secretRef:\n    name: api-secret",
    brief: 'Every key in a configmap can become an environment variable. Write the `envFrom` block that reads the ConfigMap `api-config` and the Secret `api-secret`.',
    words: ['envFrom', 'configMapRef', 'secretRef', 'api-config', 'api-secret'], shapes: ['envFrom[\\s\\S]*configMapRef[\\s\\S]*secretRef']
  }),
  exercise({
    id: 'k8s-27-sealed-secret', title: 'Keep the secret in git', chapter: C + 'Configuration', language: SH, xp: 40,
    solution: "kubeseal --cert cert.pem --format yaml < secret.yaml > sealed-secret.yaml",
    brief: 'A sealed secret is encrypted for one cluster and safe to commit. Write the command that seals the file `secret.yaml` with the controller certificate in `cert.pem`.',
    words: ['kubeseal', '--cert', 'cert.pem', 'secret.yaml'], shapes: ['kubeseal', '--cert']
  }),
  exercise({
    id: 'k8s-28-external-secrets', title: 'Pull the secret from the vault', chapter: C + 'Configuration', language: YML, xp: 40,
    brief: 'The secret should come from the vault rather than from a file. Write an `ExternalSecret` named `api-secret` with a `secretStoreRef` named `vault` and a `target` name of `api-secret`.',
    words: ['kind', 'ExternalSecret', 'secretStoreRef', 'vault'], shapes: ['ExternalSecret', 'secretStoreRef']
  }),
  exercise({
    id: 'k8s-29-mount-config', title: 'Mount the settings as a file', chapter: C + 'Configuration', language: YML, xp: 35,
    solution: "volumeMounts:\n- name: api-config\n  mountPath: /etc/api\n  readOnly: true\nvolumes:\n- name: api-config\n  configMap:\n    name: api-config",
    brief: 'Some applications read a file rather than an environment variable. Write the `volumeMounts` block that mounts the ConfigMap `api-config` at `/etc/api` and the `volumes` block that names it.',
    words: ['volumeMounts', 'volumes', 'configMap', '/etc/api', 'api-config'], shapes: ['volumeMounts[\\s\\S]*volumes']
  }),
  exercise({
    id: 'k8s-30-quota', title: 'Cap what the namespace may use', chapter: C + 'Configuration', language: YML, xp: 35,
    solution: "apiVersion: v1\nkind: ResourceQuota\nmetadata:\n  name: team-quota\nspec:\n  hard:\n    pods: '50'\n    requests.cpu: '20'",
    brief: 'A namespace quota stops one team taking the whole cluster. Write a ResourceQuota named `team-quota` with `hard` limits of `pods: 50` and `requests.cpu: 20`.',
    words: ['kind', 'ResourceQuota', 'hard', 'pods', 'requests.cpu'], shapes: ['ResourceQuota', 'hard']
  }),
  exercise({
    id: 'k8s-31-network-policy', title: 'Restrict who may talk to whom', chapter: C + 'Configuration', language: YML, xp: 40,
    solution: "apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: api-allow\nspec:\n  podSelector:\n    matchLabels:\n      app: api\n  policyTypes:\n  - Ingress\n  ingress:\n  - from:\n    - podSelector:\n        matchLabels:\n          app: web\n    ports:\n    - protocol: TCP\n      port: 8080",
    brief: 'A network policy is a firewall for pods. Write a NetworkPolicy named `api-allow` that allows ingress to pods labelled `app: api` only from pods labelled `app: web` on port `8080`.',
    words: ['kind', 'NetworkPolicy', 'podSelector', 'app: api', 'from'], shapes: ['NetworkPolicy', 'podSelector']
  }),

  /* -- Storage --------------------------------------------------------- */
  exercise({
    id: 'k8s-32-pvc', title: 'Claim the volume', chapter: C + 'Storage', language: YML, xp: 30,
    solution: "apiVersion: v1\nkind: PersistentVolumeClaim\nmetadata:\n  name: api-data\nspec:\n  accessModes:\n  - ReadWriteOnce\n  storageClassName: gp3\n  resources:\n    requests:\n      storage: 10Gi",
    brief: 'A persistent volume claim asks for storage. Write a PVC named `api-data` with `accessModes` of `ReadWriteOnce`, a `storageClassName` of `gp3` and a request of `10Gi`.',
    words: ['kind', 'PersistentVolumeClaim', 'api-data', 'ReadWriteOnce', 'gp3', '10Gi'], shapes: ['PersistentVolumeClaim', 'ReadWriteOnce', '10Gi']
  }),
  exercise({
    id: 'k8s-33-storage-class', title: 'Define the storage class', chapter: C + 'Storage', language: YML, xp: 35,
    solution: "apiVersion: storage.k8s.io/v1\nkind: StorageClass\nmetadata:\n  name: gp3\nprovisioner: ebs.csi.aws.com\nparameters:\n  type: gp3\nvolumeBindingMode: WaitForFirstConsumer",
    brief: 'A storage class says what a claim gets. Write a StorageClass named `gp3` with the provisioner `ebs.csi.aws.com` and `volumeBindingMode: WaitForFirstConsumer`.',
    words: ['kind', 'StorageClass', 'gp3', 'ebs.csi.aws.com', 'volumeBindingMode', 'WaitForFirstConsumer'], shapes: ['StorageClass', 'ebs\\.csi\\.aws\\.com', 'WaitForFirstConsumer']
  }),
  exercise({
    id: 'k8s-34-efs-static', title: 'Mount a shared filesystem', chapter: C + 'Storage', language: YML, xp: 40,
    brief: 'An EFS filesystem is mounted by several pods at once. Write the `volumes` block that names the volume `shared` and uses the `efs` type with the filesystem id `fs-12345678`.',
    words: ['volumes', 'efs', 'fs-12345678', 'server'], shapes: ['efs', 'fs-12345678']
  }),
  exercise({
    id: 'k8s-35-backup-pvc', title: 'Back up the volume', chapter: C + 'Storage', language: SH, xp: 40,
    brief: 'A volume with data on it has to be backed up. Write the `kubectl` command that takes a backup of the volume claim `api-data` in the namespace `production` using Velero.',
    words: ['velero', 'backup', 'create', 'api-data', 'production'], shapes: ['velero\\s+backup\\s+create']
  }),
  exercise({
    id: 'k8s-36-pv-reclaim', title: 'Decide what happens on delete', chapter: C + 'Storage', language: YML, xp: 40,
    solution: "apiVersion: v1\nkind: PersistentVolume\nmetadata:\n  name: pv-legacy\nspec:\n  capacity:\n    storage: 5Gi\n  accessModes:\n  - ReadWriteMany\n  persistentVolumeReclaimPolicy: Retain\n  nfs:\n    server: 192.0.2.5\n    path: /exports/legacy",
    brief: 'A deleted claim either keeps or destroys its volume. Write a PersistentVolume named `pv-legacy` with the reclaim policy `Retain` and a capacity of `5Gi`.',
    words: ['kind', 'PersistentVolume', 'pv-legacy', 'persistentVolumeReclaimPolicy', 'Retain', '5Gi'], shapes: ['PersistentVolume', 'Retain']
  }),

  /* -- Scheduling ------------------------------------------------------ */
  exercise({
    id: 'k8s-37-node-selector', title: 'Send the pod to the right node', chapter: C + 'Scheduling', language: YML, xp: 35,
    solution: "nodeSelector:\n  disktype: ssd",
    brief: 'Some workloads need a special machine. Write the `nodeSelector` block that puts the pod on nodes labelled `disktype: ssd`.',
    words: ['nodeSelector', 'disktype', 'ssd'], shapes: ['nodeSelector[\\s\\S]*disktype\\s*:\\s*ssd']
  }),
  exercise({
    id: 'k8s-38-affinity', title: 'Ask for a node, do not demand one', chapter: C + 'Scheduling', language: YML, xp: 45,
    solution: "affinity:\n  podAntiAffinity:\n    preferredDuringSchedulingIgnoredDuringExecution:\n    - weight: 100\n      podAffinityTerm:\n        labelSelector:\n          matchLabels:\n            app: api\n        topologyKey: kubernetes.io/hostname",
    brief: 'A preferred affinity asks for a node and lets the scheduler decide. Write the `affinity` block with a `podAntiAffinity` `preferredDuringSchedulingIgnoredDuringExecution` term that prefers a different node from `app: api`.',
    words: ['affinity', 'podAntiAffinity', 'preferredDuringSchedulingIgnoredDuringExecution', 'topologyKey'], shapes: ['podAntiAffinity', 'preferredDuringSchedulingIgnoredDuringExecution']
  }),
  exercise({
    id: 'k8s-39-toleration', title: 'Let the pod use the tainted node', chapter: C + 'Scheduling', language: YML, xp: 35,
    solution: "tolerations:\n- key: dedicated\n  operator: Equal\n  value: gpu\n  effect: NoSchedule",
    brief: 'A tainted node refuses pods that do not tolerate the taint. Write the `tolerations` block that tolerates the taint `dedicated: gpu` with the effect `NoSchedule`.',
    words: ['tolerations', 'dedicated', 'gpu', 'NoSchedule', 'operator'], shapes: ['tolerations[\\s\\S]*NoSchedule']
  }),
  exercise({
    id: 'k8s-40-resource-requests', title: 'Ask for what the pod needs', chapter: C + 'Scheduling', language: YML, xp: 35,
    solution: "resources:\n  requests:\n    cpu: 500m\n    memory: 1Gi",
    brief: 'The scheduler places a pod using its requests, not its limits. Write the `resources` block with a CPU request of `500m` and a memory request of `1Gi`.',
    words: ['resources', 'requests', 'cpu', '500m', 'memory', '1Gi'], shapes: ['requests[\\s\\S]*500m', 'requests[\\s\\S]*1Gi']
  }),
  exercise({
    id: 'k8s-41-describe-pod', title: 'Read why a pod will not start', chapter: C + 'Scheduling', language: SH, xp: 30,
    solution: "kubectl describe pod api-7d9f --namespace production",
    brief: 'A pod stuck in `Pending` has a reason. Write the `kubectl` command that describes the pod `api-7d9f` in the namespace `production`.',
    words: ['kubectl', 'describe', 'pod', 'api-7d9f', 'production'], shapes: ['describe\\s+pod']
  }),
  exercise({
    id: 'k8s-42-top-pods', title: 'Find what is using the node', chapter: C + 'Scheduling', language: SH, xp: 30,
    solution: "kubectl top pods --sort-by=cpu",
    brief: 'The node is full and the scheduler cannot place anything. Write the `kubectl` command that sorts the pods by their CPU usage on the node, using `top pods`.',
    words: ['kubectl', 'top', 'pods', '--sort-by=cpu'], shapes: ['top\\s+pods', '--sort-by=cpu']
  }),

  /* -- Operations ------------------------------------------------------ */
  exercise({
    id: 'k8s-43-debug-pod', title: 'Get a shell in the failed pod', chapter: C + 'Operations', language: SH, xp: 30,
    solution: "kubectl exec -it pod/api-7d9f --namespace production -- /bin/sh",
    brief: "Assume the container in the api-7d9f pod is running and has /bin/sh. Write the kubectl command that opens an interactive shell in that pod in the production namespace.",
    words: ['kubectl', 'exec', '-it', 'pod/api-7d9f', '/bin/sh', 'production'], shapes: ['exec[\\s\\S]*-it[\\s\\S]*/bin/sh']
  }),
  exercise({
    id: 'k8s-44-logs-previous', title: 'Read the logs of the crashed container', chapter: C + 'Operations', language: SH, xp: 30,
    solution: "kubectl logs pod/api-7d9f --previous",
    brief: 'The container restarted and the current logs are not the ones that failed. Write the `kubectl` command that reads the logs of the previous container of the pod `api-7d9f`.',
    words: ['kubectl', 'logs', '--previous', 'api-7d9f'], shapes: ['logs[\\s\\S]*--previous']
  }),
  exercise({
    id: 'k8s-45-port-forward', title: 'Reach the pod from your laptop', chapter: C + 'Operations', language: SH, xp: 30,
    solution: "kubectl port-forward pod/api-7d9f 8080:8080",
    brief: 'The service is inside the cluster and you need it on port 8080 locally. Write the `kubectl` command that forwards local port `8080` to the pod `api-7d9f` on port `8080`.',
    words: ['kubectl', 'port-forward', '8080', 'api-7d9f'], shapes: ["port-forward\\s+(?:pod/)?api-7d9f\\s+8080:8080\\b"]
  }),
  exercise({
    id: 'k8s-46-helm-release', title: 'Install the chart', chapter: C + 'Operations', language: SH, xp: 35,
    solution: "helm install analytics analytics/ --namespace production",
    brief: 'The application ships as a Helm chart. Write the `helm` command that installs the chart `analytics/` into the namespace `production` with the release name `analytics`.',
    words: ['helm', 'install', 'analytics/', '--namespace', 'production'], shapes: ['helm\\s+install']
  }),
  exercise({
    id: 'k8s-47-helm-upgrade', title: 'Upgrade the release', chapter: C + 'Operations', language: SH, xp: 30,
    solution: "helm upgrade analytics analytics/ --namespace production",
    brief: 'A new chart version carries the fix. Write the `helm` command that upgrades the release `analytics` in the namespace `production` with the chart `analytics/`.',
    words: ['helm', 'upgrade', 'analytics', 'production'], shapes: ['helm\\s+upgrade']
  }),
  exercise({
    id: 'k8s-48-apply-manifest', title: 'Apply the manifest', chapter: C + 'Operations', language: SH, xp: 25,
    solution: "kubectl apply -f manifests/ --namespace production",
    brief: "Apply all the manifest files directly inside manifests/ in the production namespace of your lab cluster.",
    words: ['kubectl', 'apply', '-f', 'manifests/', 'production'], shapes: ['apply[\\s\\S]*-f']
  }),
  exercise({
    id: 'k8s-49-diff-before-apply', title: 'See what would change', chapter: C + 'Operations', language: SH, xp: 30,
    solution: "kubectl diff -f manifests/",
    brief: 'Applying straight to production is how an outage happens. Write the `kubectl` command that shows the difference between the manifest and what is running, using `diff` with the `-f` flag.',
    words: ['kubectl', 'diff', '-f', 'manifests/'], shapes: ['kubectl\\s+diff']
  }),
  exercise({
    id: 'k8s-50-drain-node', title: 'Take the node out of service', chapter: C + 'Operations', language: SH, xp: 40,
    solution: "kubectl drain worker-2 --ignore-daemonsets",
    brief: "In the lab cluster, write the command to drain worker-2, allowing DaemonSet pods to remain. Respect disruption budgets and stop if any other safety checks fail.",
    words: ['kubectl', 'drain', 'worker-2'], shapes: ['kubectl\\s+drain']
  }),
  exercise({
    id: 'k8s-51-taint-node', title: 'Mark the node as unavailable', chapter: C + 'Operations', language: SH, xp: 40,
    solution: "kubectl taint nodes worker-2 unhealthy=true:NoSchedule",
    brief: 'A failing node must not receive new work. Write the `kubectl` command that taints the node `worker-2` with the taint `unhealthy=true:NoSchedule`.',
    words: ['kubectl', 'taint', 'nodes', 'worker-2', 'unhealthy=true:NoSchedule'], shapes: ['taint[\\s\\S]*unhealthy=true:NoSchedule']
  }),
  exercise({
    id: 'k8s-52-resource-usage', title: 'Measure what the cluster uses', chapter: C + 'Operations', language: SH, xp: 30,
    solution: "kubectl top nodes",
    brief: 'The bill has to be explained. Write the `kubectl` command that shows the CPU and memory usage of the nodes, using `top nodes`.',
    words: ['kubectl', 'top', 'nodes'], shapes: ['top\\s+nodes']
  }),
  exercise({
    id: 'k8s-53-cost-aware-scheduling', title: 'Ask for the cheaper node', chapter: C + 'Operations', language: PY, xp: 45,
    solution: "def choose_nodes(nodes):\n    return [labels for labels in nodes if \"capacity=spot\" in labels]",
    brief: "Write choose_nodes(nodes) for a list of label collections. Return only the collections containing the exact label \"capacity=spot\", keeping their original order.",
    words: ['def', 'choose_nodes', 'capacity=spot'], shapes: ['def\\s+choose_nodes']
  }),
  exercise({
    id: 'k8s-54-backup-restore', title: 'Write the restore procedure', chapter: C + 'Operations', language: PY, xp: 45,
    brief: 'A backup nobody has restored is a hope. Write a function called `restore_plan` that takes `namespace`, `backup_name` and `pvcs` and returns the commands that restore the namespace and its claims.',
    words: ['def', 'restore_plan', 'namespace', 'backup_name', 'pvcs'], shapes: ['def\\s+restore_plan']
  })
];

writeTrack('kubernetes', exercises);
