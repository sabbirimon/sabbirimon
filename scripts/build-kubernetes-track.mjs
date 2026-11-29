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
    brief: 'An image is built from a Dockerfile. Write a Dockerfile that starts `FROM node:22-alpine`, sets the working directory to `/app`, copies the package manifest and runs `npm ci --omit=dev`.',
    words: ['FROM', 'node:22-alpine', 'WORKDIR', '/app', 'COPY', 'npm ci'], shapes: ['FROM\\s+node:22-alpine', 'WORKDIR\\s+/app']
  }),
  exercise({
    id: 'k8s-02-multistage-build', title: 'Build in stages', chapter: C + 'Containers', language: SH, xp: 35,
    brief: 'The build tools do not belong in the running image. Write a Dockerfile with two `FROM` stages: the first `node:22` builds and the second `node:22-alpine` runs, copying the built output from the first stage.',
    words: ['FROM', 'AS', 'node:22-alpine'], shapes: ['FROM[\\s\\S]*AS\\s+\\w+[\\s\\S]*FROM']
  }),
  exercise({
    id: 'k8s-03-nonroot-user', title: 'Run as a normal user', chapter: C + 'Containers', language: SH, xp: 30,
    brief: 'A container that runs as root can do anything inside the container. Write a Dockerfile that creates a user named `app` and switches to it with `USER app` before the `CMD`.',
    words: ['USER', 'app', 'adduser'], shapes: ['USER\\s+app', 'adduser']
  }),
  exercise({
    id: 'k8s-04-readonly-root', title: 'Make the root filesystem read only', chapter: C + 'Containers', language: YML, xp: 35,
    brief: 'A read-only root filesystem turns a writable path bug into a crash rather than a compromise. Write a security context block with `readOnlyRootFilesystem` set to `true` and `runAsNonRoot` set to `true`.',
    words: ['readOnlyRootFilesystem', 'runAsNonRoot', 'securityContext'], shapes: ['readOnlyRootFilesystem\\s*:\\s*true', 'runAsNonRoot\\s*:\\s*true']
  }),
  exercise({
    id: 'k8s-05-image-digest', title: 'Pin the image by digest', chapter: C + 'Containers', language: SH, xp: 35,
    brief: 'A tag can be moved, so a production deployment pins the digest. Write the `kubectl` command that sets the image of the deployment `api` to the digest `registry.example.com/api@sha256:abc123`.',
    words: ['kubectl', 'set', 'image', 'deployment/api', 'sha256:abc123'], shapes: ['set\\s+image', 'sha256:']
  }),
  exercise({
    id: 'k8s-06-image-scan', title: 'Scan before you ship', chapter: C + 'Containers', language: SH, xp: 30,
    brief: 'A known vulnerability in a base image is a known vulnerability in production. Write the `trivy` command that scans the image `analytics/api:1.4.0` for high and critical severity vulnerabilities.',
    words: ['trivy', 'image', '--severity', 'HIGH', 'CRITICAL'], shapes: ['trivy\\s+image', '--severity']
  }),
  exercise({
    id: 'k8s-07-sign-the-image', title: 'Sign what you built', chapter: C + 'Containers', language: SH, xp: 35,
    brief: 'A signature says the image came from your pipeline. Write the `cosign` command that signs the image `analytics/api:1.4.0` with the key reference `keys/cosign.key`.',
    words: ['cosign', 'sign', 'analytics/api:1.4.0'], shapes: ['cosign\\s+sign']
  }),
  exercise({
    id: 'k8s-08-resource-limits', title: 'Set the limits', chapter: C + 'Containers', language: YML, xp: 30,
    brief: 'A container with no limits can use the whole node. Write a container `resources` block with `requests` of `250m` CPU and `512Mi` memory, and `limits` of `1` CPU and `1Gi` memory.',
    words: ['resources', 'requests', 'limits', 'cpu', 'memory', '512Mi'], shapes: ['requests[\\s\\S]*limits', '512Mi']
  }),
  exercise({
    id: 'k8s-09-probe-difference', title: 'Tell the two probes apart', chapter: C + 'Containers', language: YML, xp: 35,
    brief: 'The liveness probe restarts a wedged container and the readiness probe takes it out of the load balancer. Write both probe blocks with the path `/healthz`, the liveness `initialDelaySeconds` of `10` and the readiness `periodSeconds` of `5`.',
    words: ['livenessProbe', 'readinessProbe', '/healthz', 'periodSeconds', 'initialDelaySeconds'], shapes: ['livenessProbe', 'readinessProbe']
  }),
  exercise({
    id: 'k8s-10-context', title: 'Point the CLI at the right cluster', chapter: C + 'Containers', language: SH, xp: 25,
    brief: 'Several clusters share one workstation. Write the `kubectl` command that shows the available contexts and the one that is currently selected.',
    words: ['kubectl', 'config', 'get-contexts'], shapes: ['kubectl\\s+config\\s+get-contexts']
  }),
  exercise({
    id: 'k8s-11-image-pull-secret', title: 'Pull from a private registry', chapter: C + 'Containers', language: SH, xp: 30,
    brief: 'A private registry needs credentials in the cluster. Write the `kubectl` command that creates a secret named `regcred` of type `docker-registry` from the file `.dockerconfigjson`.',
    words: ['kubectl', 'create', 'secret', 'docker-registry', '.dockerconfigjson'], shapes: ['create\\s+secret', 'docker-registry']
  }),
  exercise({
    id: 'k8s-12-layers', title: 'Order the layers', chapter: C + 'Containers', language: SH, xp: 30,
    brief: 'A layer is cached until the line above it changes. Write a Dockerfile that copies the package manifest and runs `npm ci` before it copies the source, so the dependency layer is reused.',
    words: ['COPY', 'package.json', 'npm ci'], shapes: ['COPY[\\s\\S]*package\\.json[\\s\\S]*npm\\s+ci[\\s\\S]*COPY']
  }),

  /* -- The workload ---------------------------------------------------- */
  exercise({
    id: 'k8s-13-deployment', title: 'Write the deployment', chapter: C + 'Workloads', language: YML, xp: 30,
    brief: 'A deployment says how many replicas to run and which image to run. Write a Deployment named `api` with `replicas: 3` and a container named `api` using the image `analytics/api:1.4.0`.',
    words: ['kind', 'Deployment', 'api', 'replicas', 'image', 'analytics/api:1.4.0'], shapes: ['kind\\s*:\\s*Deployment', 'replicas\\s*:\\s*3']
  }),
  exercise({
    id: 'k8s-14-service', title: 'Expose it with a service', chapter: C + 'Workloads', language: YML, xp: 30,
    brief: 'A service gives a stable name to the changing pods behind it. Write a Service named `api` with `type: ClusterIP`, the selector `app: api` and the port `80` targeting `8080`.',
    words: ['kind', 'Service', 'ClusterIP', 'selector', 'app: api', 'targetPort'], shapes: ['kind\\s*:\\s*Service', 'ClusterIP', 'targetPort']
  }),
  exercise({
    id: 'k8s-15-ingress', title: 'Route the traffic in', chapter: C + 'Workloads', language: YML, xp: 40,
    brief: 'An ingress routes a host to a service. Write an Ingress named `api-ingress` with the host `api.example.com`, a path of `/` with `pathType: Prefix`, and the backend service `api` on port `80`.',
    words: ['kind', 'Ingress', 'api.example.com', 'pathType', 'Prefix', 'backend'], shapes: ['kind\\s*:\\s*Ingress', 'api\\.example\\.com', 'Prefix']
  }),
  exercise({
    id: 'k8s-16-statefulset', title: 'Keep the identity of the pod', chapter: C + 'Workloads', language: YML, xp: 40,
    brief: 'A stateful workload needs a stable identity and its own storage. Write a StatefulSet named `db` with `serviceName: db`, `replicas: 3` and a `volumeClaimTemplates` entry named `data`.',
    words: ['kind', 'StatefulSet', 'serviceName', 'replicas', 'volumeClaimTemplates'], shapes: ['kind\\s*:\\s*StatefulSet', 'volumeClaimTemplates']
  }),
  exercise({
    id: 'k8s-17-daemonset', title: 'Run it on every node', chapter: C + 'Workloads', language: YML, xp: 35,
    brief: 'A daemonset runs one pod per node. Write a DaemonSet named `log-agent` with a container named `agent` using the image `fluent/fluent-bit:3.1` and no `replicas` field.',
    words: ['kind', 'DaemonSet', 'log-agent', 'fluent/fluent-bit:3.1'], shapes: ['kind\\s*:\\s*DaemonSet', 'fluent/fluent-bit']
  }),
  exercise({
    id: 'k8s-18-job', title: 'Run it once', chapter: C + 'Workloads', language: YML, xp: 30,
    brief: 'A job runs to completion and then stops. Write a Job named `migrate` with `backoffLimit: 3` and a container named `migrate` using the image `analytics/migrate:1.0`.',
    words: ['kind', 'Job', 'migrate', 'backoffLimit', 'analytics/migrate:1.0'], shapes: ['kind\\s*:\\s*Job', 'backoffLimit']
  }),
  exercise({
    id: 'k8s-19-cronjob', title: 'Run it on a schedule', chapter: C + 'Workloads', language: YML, xp: 35,
    brief: 'A scheduled job needs a cron expression and a policy for the runs it overlaps with. Write a CronJob named `nightly-rollup` with the schedule `0 2 * * *` and `concurrencyPolicy: Forbid`.',
    words: ['kind', 'CronJob', 'nightly-rollup', 'schedule', '0 2 * * *', 'concurrencyPolicy', 'Forbid'], shapes: ['kind\\s*:\\s*CronJob', 'concurrencyPolicy', 'Forbid']
  }),
  exercise({
    id: 'k8s-20-rollout', title: 'Roll it out without dropping traffic', chapter: C + 'Workloads', language: SH, xp: 40,
    brief: 'A rolling update replaces the pods a few at a time. Write the `kubectl` command that restarts the deployment `api` with the rollout strategy set to `rollingUpdate` and a `maxSurge` of `25%`.',
    words: ['kubectl', 'patch', 'deployment', 'api', 'rollingUpdate', 'maxSurge'], shapes: ['maxSurge', 'rollingUpdate']
  }),
  exercise({
    id: 'k8s-21-rollback', title: 'Roll it back', chapter: C + 'Workloads', language: SH, xp: 30,
    brief: 'The new version is worse. Write the `kubectl` command that rolls the deployment `api` back to its previous revision.',
    words: ['kubectl', 'rollout', 'undo', 'deployment/api'], shapes: ['rollout\\s+undo']
  }),
  exercise({
    id: 'k8s-22-hpa', title: 'Scale it on the load', chapter: C + 'Workloads', language: YML, xp: 40,
    brief: 'A horizontal pod autoscaler scales on a metric. Write a HorizontalPodAutoscaler named `api` with `minReplicas: 2`, `maxReplicas: 10` and a CPU target of `70`.',
    words: ['kind', 'HorizontalPodAutoscaler', 'minReplicas', 'maxReplicas', 'targetCPUUtilizationPercentage'], shapes: ['HorizontalPodAutoscaler', 'targetCPUUtilizationPercentage\\s*:\\s*70']
  }),
  exercise({
    id: 'k8s-23-pdb', title: 'Keep the service up during maintenance', chapter: C + 'Workloads', language: YML, xp: 40,
    brief: 'A node drain takes pods away. Write a PodDisruptionBudget named `api-pdb` with `minAvailable: 2` and a selector matching `app: api`.',
    words: ['kind', 'PodDisruptionBudget', 'minAvailable', 'selector'], shapes: ['PodDisruptionBudget', 'minAvailable']
  }),

  /* -- Configuration --------------------------------------------------- */
  exercise({
    id: 'k8s-24-configmap', title: 'Hold the settings', chapter: C + 'Configuration', language: YML, xp: 30,
    brief: 'A configmap holds settings that are not secret. Write a ConfigMap named `api-config` with the data key `LOG_LEVEL` set to `info` and `TIMEOUT_SECONDS` set to `30`.',
    words: ['kind', 'ConfigMap', 'api-config', 'LOG_LEVEL', 'info'], shapes: ['kind\\s*:\\s*ConfigMap', 'LOG_LEVEL']
  }),
  exercise({
    id: 'k8s-25-secret', title: 'Hold the password', chapter: C + 'Configuration', language: YML, xp: 35,
    brief: 'A secret holds the values that must not be in the repository. Write a Secret of type `Opaque` named `api-secret` with the key `DB_PASSWORD` set from the base64 value `c2VjcmV0`.',
    words: ['kind', 'Secret', 'Opaque', 'DB_PASSWORD', 'c2VjcmV0'], shapes: ['kind\\s*:\\s*Secret', 'Opaque', 'c2VjcmV0']
  }),
  exercise({
    id: 'k8s-26-env-from', title: 'Read the whole configmap as environment', chapter: C + 'Configuration', language: YML, xp: 35,
    brief: 'Every key in a configmap can become an environment variable. Write the `envFrom` block that reads the ConfigMap `api-config` and the Secret `api-secret`.',
    words: ['envFrom', 'configMapRef', 'secretRef', 'api-config', 'api-secret'], shapes: ['envFrom[\\s\\S]*configMapRef[\\s\\S]*secretRef']
  }),
  exercise({
    id: 'k8s-27-sealed-secret', title: 'Keep the secret in git', chapter: C + 'Configuration', language: SH, xp: 40,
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
    brief: 'Some applications read a file rather than an environment variable. Write the `volumeMounts` block that mounts the ConfigMap `api-config` at `/etc/api` and the `volumes` block that names it.',
    words: ['volumeMounts', 'volumes', 'configMap', '/etc/api', 'api-config'], shapes: ['volumeMounts[\\s\\S]*volumes']
  }),
  exercise({
    id: 'k8s-30-quota', title: 'Cap what the namespace may use', chapter: C + 'Configuration', language: YML, xp: 35,
    brief: 'A namespace quota stops one team taking the whole cluster. Write a ResourceQuota named `team-quota` with `hard` limits of `pods: 50` and `requests.cpu: 20`.',
    words: ['kind', 'ResourceQuota', 'hard', 'pods', 'requests.cpu'], shapes: ['ResourceQuota', 'hard']
  }),
  exercise({
    id: 'k8s-31-network-policy', title: 'Restrict who may talk to whom', chapter: C + 'Configuration', language: YML, xp: 40,
    brief: 'A network policy is a firewall for pods. Write a NetworkPolicy named `api-allow` that allows ingress to pods labelled `app: api` only from pods labelled `app: web` on port `8080`.',
    words: ['kind', 'NetworkPolicy', 'podSelector', 'app: api', 'from'], shapes: ['NetworkPolicy', 'podSelector']
  }),

  /* -- Storage --------------------------------------------------------- */
  exercise({
    id: 'k8s-32-pvc', title: 'Claim the volume', chapter: C + 'Storage', language: YML, xp: 30,
    brief: 'A persistent volume claim asks for storage. Write a PVC named `api-data` with `accessModes` of `ReadWriteOnce`, a `storageClassName` of `gp3` and a request of `10Gi`.',
    words: ['kind', 'PersistentVolumeClaim', 'api-data', 'ReadWriteOnce', 'gp3', '10Gi'], shapes: ['PersistentVolumeClaim', 'ReadWriteOnce', '10Gi']
  }),
  exercise({
    id: 'k8s-33-storage-class', title: 'Define the storage class', chapter: C + 'Storage', language: YML, xp: 35,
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
    brief: 'A deleted claim either keeps or destroys its volume. Write a PersistentVolume named `pv-legacy` with the reclaim policy `Retain` and a capacity of `5Gi`.',
    words: ['kind', 'PersistentVolume', 'pv-legacy', 'persistentVolumeReclaimPolicy', 'Retain', '5Gi'], shapes: ['PersistentVolume', 'Retain']
  }),

  /* -- Scheduling ------------------------------------------------------ */
  exercise({
    id: 'k8s-37-node-selector', title: 'Send the pod to the right node', chapter: C + 'Scheduling', language: YML, xp: 35,
    brief: 'Some workloads need a special machine. Write the `nodeSelector` block that puts the pod on nodes labelled `disktype: ssd`.',
    words: ['nodeSelector', 'disktype', 'ssd'], shapes: ['nodeSelector[\\s\\S]*disktype\\s*:\\s*ssd']
  }),
  exercise({
    id: 'k8s-38-affinity', title: 'Ask for a node, do not demand one', chapter: C + 'Scheduling', language: YML, xp: 45,
    brief: 'A preferred affinity asks for a node and lets the scheduler decide. Write the `affinity` block with a `podAntiAffinity` `preferredDuringSchedulingIgnoredDuringExecution` term that prefers a different node from `app: api`.',
    words: ['affinity', 'podAntiAffinity', 'preferredDuringSchedulingIgnoredDuringExecution', 'topologyKey'], shapes: ['podAntiAffinity', 'preferredDuringSchedulingIgnoredDuringExecution']
  }),
  exercise({
    id: 'k8s-39-toleration', title: 'Let the pod use the tainted node', chapter: C + 'Scheduling', language: YML, xp: 35,
    brief: 'A tainted node refuses pods that do not tolerate the taint. Write the `tolerations` block that tolerates the taint `dedicated: gpu` with the effect `NoSchedule`.',
    words: ['tolerations', 'dedicated', 'gpu', 'NoSchedule', 'operator'], shapes: ['tolerations[\\s\\S]*NoSchedule']
  }),
  exercise({
    id: 'k8s-40-resource-requests', title: 'Ask for what the pod needs', chapter: C + 'Scheduling', language: YML, xp: 35,
    brief: 'The scheduler places a pod using its requests, not its limits. Write the `resources` block with a CPU request of `500m` and a memory request of `1Gi`.',
    words: ['resources', 'requests', 'cpu', '500m', 'memory', '1Gi'], shapes: ['requests[\\s\\S]*500m', 'requests[\\s\\S]*1Gi']
  }),
  exercise({
    id: 'k8s-41-describe-pod', title: 'Read why a pod will not start', chapter: C + 'Scheduling', language: SH, xp: 30,
    brief: 'A pod stuck in `Pending` has a reason. Write the `kubectl` command that describes the pod `api-7d9f` in the namespace `production`.',
    words: ['kubectl', 'describe', 'pod', 'api-7d9f', 'production'], shapes: ['describe\\s+pod']
  }),
  exercise({
    id: 'k8s-42-top-pods', title: 'Find what is using the node', chapter: C + 'Scheduling', language: SH, xp: 30,
    brief: 'The node is full and the scheduler cannot place anything. Write the `kubectl` command that sorts the pods by their CPU usage on the node, using `top pods`.',
    words: ['kubectl', 'top', 'pods', '--sort-by=cpu'], shapes: ['top\\s+pods', '--sort-by=cpu']
  }),

  /* -- Operations ------------------------------------------------------ */
  exercise({
    id: 'k8s-43-debug-pod', title: 'Get a shell in the failed pod', chapter: C + 'Operations', language: SH, xp: 30,
    brief: 'The container will not start and the logs are empty. Write the `kubectl` command that gets a shell in the pod `api-7d9f` in the namespace `production`, overriding the command with `/bin/sh`.',
    words: ['kubectl', 'exec', '-it', 'pod/api-7d9f', '/bin/sh', 'production'], shapes: ['exec[\\s\\S]*-it[\\s\\S]*/bin/sh']
  }),
  exercise({
    id: 'k8s-44-logs-previous', title: 'Read the logs of the crashed container', chapter: C + 'Operations', language: SH, xp: 30,
    brief: 'The container restarted and the current logs are not the ones that failed. Write the `kubectl` command that reads the logs of the previous container of the pod `api-7d9f`.',
    words: ['kubectl', 'logs', '--previous', 'api-7d9f'], shapes: ['logs[\\s\\S]*--previous']
  }),
  exercise({
    id: 'k8s-45-port-forward', title: 'Reach the pod from your laptop', chapter: C + 'Operations', language: SH, xp: 30,
    brief: 'The service is inside the cluster and you need it on port 8080 locally. Write the `kubectl` command that forwards local port `8080` to the pod `api-7d9f` on port `8080`.',
    words: ['kubectl', 'port-forward', '8080', 'api-7d9f'], shapes: ['port-forward', '8080']
  }),
  exercise({
    id: 'k8s-46-helm-release', title: 'Install the chart', chapter: C + 'Operations', language: SH, xp: 35,
    brief: 'The application ships as a Helm chart. Write the `helm` command that installs the chart `analytics/` into the namespace `production` with the release name `analytics`.',
    words: ['helm', 'install', 'analytics/', '--namespace', 'production'], shapes: ['helm\\s+install']
  }),
  exercise({
    id: 'k8s-47-helm-upgrade', title: 'Upgrade the release', chapter: C + 'Operations', language: SH, xp: 30,
    brief: 'A new chart version carries the fix. Write the `helm` command that upgrades the release `analytics` in the namespace `production` with the chart `analytics/`.',
    words: ['helm', 'upgrade', 'analytics', 'production'], shapes: ['helm\\s+upgrade']
  }),
  exercise({
    id: 'k8s-48-apply-manifest', title: 'Apply the manifest', chapter: C + 'Operations', language: SH, xp: 25,
    brief: 'The whole application is one file. Write the `kubectl` command that applies the file `manifests/` to the namespace `production`.',
    words: ['kubectl', 'apply', '-f', 'manifests/', 'production'], shapes: ['apply[\\s\\S]*-f']
  }),
  exercise({
    id: 'k8s-49-diff-before-apply', title: 'See what would change', chapter: C + 'Operations', language: SH, xp: 30,
    brief: 'Applying straight to production is how an outage happens. Write the `kubectl` command that shows the difference between the manifest and what is running, using `diff` with the `-f` flag.',
    words: ['kubectl', 'diff', '-f', 'manifests/'], shapes: ['kubectl\\s+diff']
  }),
  exercise({
    id: 'k8s-50-drain-node', title: 'Take the node out of service', chapter: C + 'Operations', language: SH, xp: 40,
    brief: 'A node needs maintenance and its pods have to move. Write the `kubectl` command that drains the node `worker-2` so the workloads are moved elsewhere.',
    words: ['kubectl', 'drain', 'worker-2'], shapes: ['kubectl\\s+drain']
  }),
  exercise({
    id: 'k8s-51-taint-node', title: 'Mark the node as unavailable', chapter: C + 'Operations', language: SH, xp: 40,
    brief: 'A failing node must not receive new work. Write the `kubectl` command that taints the node `worker-2` with the taint `unhealthy=true:NoSchedule`.',
    words: ['kubectl', 'taint', 'nodes', 'worker-2', 'unhealthy=true:NoSchedule'], shapes: ['taint[\\s\\S]*unhealthy=true:NoSchedule']
  }),
  exercise({
    id: 'k8s-52-resource-usage', title: 'Measure what the cluster uses', chapter: C + 'Operations', language: SH, xp: 30,
    brief: 'The bill has to be explained. Write the `kubectl` command that shows the CPU and memory usage of the nodes, using `top nodes`.',
    words: ['kubectl', 'top', 'nodes'], shapes: ['top\\s+nodes']
  }),
  exercise({
    id: 'k8s-53-cost-aware-scheduling', title: 'Ask for the cheaper node', chapter: C + 'Operations', language: PY, xp: 45,
    brief: 'Spot nodes cost a fraction of on-demand nodes. Write a function called `choose_nodes` that takes a list of node labels and returns the nodes that carry the label `capacity=spot`.',
    words: ['def', 'choose_nodes', 'capacity=spot'], shapes: ['def\\s+choose_nodes']
  }),
  exercise({
    id: 'k8s-54-backup-restore', title: 'Write the restore procedure', chapter: C + 'Operations', language: PY, xp: 45,
    brief: 'A backup nobody has restored is a hope. Write a function called `restore_plan` that takes `namespace`, `backup_name` and `pvcs` and returns the commands that restore the namespace and its claims.',
    words: ['def', 'restore_plan', 'namespace', 'backup_name', 'pvcs'], shapes: ['def\\s+restore_plan']
  })
];

writeTrack('kubernetes', exercises);
