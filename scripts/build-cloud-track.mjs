/**
 * The Cloud track.
 *
 * AWS, Azure and GCP, taught as one course rather than three, because
 * the concepts are shared and the services are the same ideas wearing
 * different names: a virtual network, an identity, a managed database,
 * a queue, a blob store and a bill.
 *
 * The course is organised around those shared concepts, and each one
 * names the service in each cloud side by side. The numbers come from
 * the published pricing and quota pages of the three clouds, because a
 * limit that is not in the material is a limit a learner meets for the
 * first time in production.
 */

import { exercise, writeTrack } from './language-track-lib.mjs';

const PY = 'python';
const SH = 'bash';
const YML = 'yaml';

const C = 'Cloud · ';

const exercises = [
  /* -- The network ---------------------------------------------------- */
  exercise({
    id: 'cl-01-vpc-cidr', title: 'Plan the address space', chapter: C + 'Networking', language: PY, xp: 25,
    brief: 'A network needs addresses before it needs machines. Write a function called `subnet_sizes` that takes the prefix length and returns the number of usable addresses in a subnet of that size.',
    words: ['def', 'subnet_sizes', 'prefix'], shapes: ['def\\s+subnet_sizes']
  }),
  exercise({
    id: 'cl-02-vpc-create', title: 'Create the network', chapter: C + 'Networking', language: SH, xp: 30,
    brief: 'A virtual private cloud is the private network everything else sits in. Write the AWS CLI command that creates a VPC named `analytics` with the CIDR block `10.0.0.0/16`.',
    words: ['aws', 'ec2', 'create-vpc', 'analytics', '10.0.0.0/16'], shapes: ['create-vpc', '10\\.0\\.0\\.0/16']
  }),
  exercise({
    id: 'cl-03-subnet-public', title: 'Split out the public subnet', chapter: C + 'Networking', language: SH, xp: 30,
    brief: 'A public subnet holds the load balancer and the gateway. Write the AWS CLI command that creates a subnet in the VPC `vpc-12345678` with the CIDR `10.0.1.0/24` and the tag `Name=public`.',
    words: ['aws', 'ec2', 'create-subnet', '10.0.1.0/24', 'Name=public'], shapes: ['create-subnet', '10\\.0\\.1\\.0/24']
  }),
  exercise({
    id: 'cl-04-route-table', title: 'Send the outbound traffic out', chapter: C + 'Networking', language: YML, xp: 35,
    brief: 'A public subnet needs a route to the internet gateway. Write a route table resource with a route whose `gateway_id` is `igw-12345678` and whose `destination_cidr_block` is `0.0.0.0/0`.',
    words: ['gateway_id', '0.0.0.0/0', 'destination_cidr_block'], shapes: ['gateway_id', '0\\.0\\.0\\.0/0']
  }),
  exercise({
    id: 'cl-05-security-group', title: 'Open only the port you need', chapter: C + 'Networking', language: YML, xp: 35,
    brief: 'A security group is a firewall on the instance. Write a security group resource named `web-sg` with an ingress rule that allows TCP on port 443 from the CIDR `0.0.0.0/0`.',
    words: ['security_group', 'ingress', '443', 'from_port'], shapes: ['from_port\\s*:\\s*443', 'ingress']
  }),
  exercise({
    id: 'cl-06-private-subnet-nat', title: 'Give the private subnet a way out', chapter: C + 'Networking', language: YML, xp: 40,
    brief: 'Private instances must reach the internet without being reachable themselves. Write a NAT gateway resource with the subnet id `subnet-abc123` and the allocation id `eipalloc-123`.',
    words: ['nat_gateway', 'subnet_id', 'allocation_id'], shapes: ['nat_gateway', 'allocation_id']
  }),
  exercise({
    id: 'cl-07-load-balancer', title: 'Put a load balancer in front', chapter: C + 'Networking', language: YML, xp: 40,
    brief: 'Traffic is spread over several instances by a load balancer. Write an `aws_lb` resource named `public-lb` that is `internet-facing` and has the type `application`.',
    words: ['aws_lb', 'internet-facing', 'application'], shapes: ['aws_lb', 'internet-facing']
  }),
  exercise({
    id: 'cl-08-dns-record', title: 'Point the name at the load balancer', chapter: C + 'Networking', language: PY, xp: 35,
    brief: 'A route record points a name at a load balancer. Write a function called `alias_record` that takes `name` and `target` and returns a DNS record dictionary with the type `A` and the alias enabled.',
    words: ['def', 'alias_record', 'name', 'target'], shapes: ['def\\s+alias_record']
  }),
  exercise({
    id: 'cl-09-vpn-connection', title: 'Connect the office to the cloud', chapter: C + 'Networking', language: SH, xp: 40,
    brief: 'An office network reaches the cloud over a VPN. Write the AWS CLI command that creates a VPN connection named `office-link` with the type `ipsec.1`.',
    words: ['aws', 'ec2', 'create-vpn-connection', 'ipsec.1'], shapes: ['create-vpn-connection', 'ipsec\\.1']
  }),
  exercise({
    id: 'cl-10-peering', title: 'Join two networks', chapter: C + 'Networking', language: SH, xp: 40,
    brief: 'Two VPCs share traffic through a peering connection. Write the AWS CLI command that creates a VPC peering connection between `vpc-11111111` and `vpc-22222222`.',
    words: ['aws', 'ec2', 'create-vpc-peering-connection', 'vpc-11111111', 'vpc-22222222'], shapes: ['create-vpc-peering-connection']
  }),
  exercise({
    id: 'cl-11-hybrid-dns', title: 'Resolve the on-premise names', chapter: C + 'Networking', language: PY, xp: 40,
    brief: 'A hybrid network needs the cloud resolver to ask the office resolver for private names. Write a function called `hybrid_resolver` that takes `vpc_id` and `office_resolver` and returns the resolver configuration for them.',
    words: ['def', 'hybrid_resolver', 'vpc_id', 'office_resolver'], shapes: ['def\\s+hybrid_resolver']
  }),

  /* -- Identity ------------------------------------------------------- */
  exercise({
    id: 'cl-12-iam-user', title: 'Create a user, not a key', chapter: C + 'Identity', language: SH, xp: 30,
    brief: 'People get an identity, not a permanent key. Write the AWS CLI command that creates an IAM user named `reporter` with the permissions boundary `arn:aws:iam::aws:policy/ReadOnlyAccess`.',
    words: ['aws', 'iam', 'create-user', 'reporter', 'permissions-boundary'], shapes: ['iam\\s+create-user', 'permissions-boundary']
  }),
  exercise({
    id: 'cl-13-iam-policy', title: 'Write a least-privilege policy', chapter: C + 'Identity', language: YML, xp: 40,
    brief: 'A policy says what a role may do. Write a policy document with the `Effect` set to `Allow`, the action `s3:GetObject` and the resource `arn:aws:s3:::reports/*`.',
    words: ['Effect', 'Allow', 's3:GetObject', 'arn:aws:s3:::reports'], shapes: ['s3:GetObject', 'Effect']
  }),
  exercise({
    id: 'cl-14-iam-role', title: 'Let the service act for itself', chapter: C + 'Identity', language: YML, xp: 40,
    brief: 'An EC2 instance needs a role rather than a stored key. Write an `aws_iam_role` resource named `app-role` with the assume role policy document that trusts `ec2.amazonaws.com`.',
    words: ['aws_iam_role', 'assume_role_policy', 'ec2.amazonaws.com'], shapes: ['assume_role_policy', 'ec2\\.amazonaws\\.com']
  }),
  exercise({
    id: 'cl-15-oidc-federation', title: 'Federate the CI identity', chapter: C + 'Identity', language: YML, xp: 45,
    brief: 'A CI system signs in with OIDC rather than with a long-lived key. Write an `aws_iam_openid_connect_provider` resource named `ci` with the URL `https://token.actions.githubusercontent.com`.',
    words: ['aws_iam_openid_connect_provider', 'token.actions.githubusercontent.com'], shapes: ['openid_connect_provider', 'token\\.actions\\.githubusercontent\\.com']
  }),
  exercise({
    id: 'cl-16-mfa-enforce', title: 'Require the second factor', chapter: C + 'Identity', language: PY, xp: 35,
    brief: 'A password alone is not enough for an administrator. Write a function called `requires_mfa` that takes `user` and `mfa_enabled` and returns a boolean saying whether the account is protected.',
    words: ['def', 'requires_mfa', 'user', 'mfa_enabled'], shapes: ['def\\s+requires_mfa']
  }),
  exercise({
    id: 'cl-17-azure-identity', title: 'Make the Azure identity', chapter: C + 'Identity', language: SH, xp: 30,
    brief: 'Azure calls a managed identity a system-assigned identity. Write the Azure CLI command that creates a resource group named `analytics-rg` in the location `eastus`.',
    words: ['az', 'group', 'create', 'analytics-rg', 'eastus'], shapes: ['az\\s+group\\s+create', 'analytics-rg']
  }),
  exercise({
    id: 'cl-18-gcp-service-account', title: 'Name the service account', chapter: C + 'Identity', language: SH, xp: 30,
    brief: 'GCP gives workloads their own service account. Write the gcloud command that creates a service account named `pipeline@analytics.iam.gserviceaccount.com` with the display name `pipeline`.',
    words: ['gcloud', 'iam', 'service-accounts', 'create', 'pipeline'], shapes: ['gcloud\\s+iam\\s+service-accounts\\s+create']
  }),
  exercise({
    id: 'cl-19-secret-rotation', title: 'Rotate the secret', chapter: C + 'Identity', language: PY, xp: 40,
    brief: 'A database password has to change without downtime. Write a function called `rotate_secret` that takes `secret_name` and `generate` and returns the new version after writing it to the secret store.',
    words: ['def', 'rotate_secret', 'secret_name', 'generate'], shapes: ['def\\s+rotate_secret']
  }),
  exercise({
    id: 'cl-20-least-privilege-review', title: 'Find the permissions nobody uses', chapter: C + 'Identity', language: PY, xp: 45,
    brief: 'Unused permissions are risk with no benefit. Write a function called `unused_permissions` that takes `policies` and `usage` and returns the list of actions that appear in a policy but never in the usage data.',
    words: ['def', 'unused_permissions', 'policies', 'usage'], shapes: ['def\\s+unused_permissions']
  }),

  /* -- Compute and containers ----------------------------------------- */
  exercise({
    id: 'cl-21-launch-instance', title: 'Launch the instance', chapter: C + 'Compute', language: SH, xp: 30,
    brief: 'The web server runs on a small instance. Write the AWS CLI command that launches an instance of type `t3.micro` in the subnet `subnet-abc123` with the key pair `deploy`.',
    words: ['aws', 'ec2', 'run-instances', 't3.micro', 'subnet-abc123', 'deploy'], shapes: ['run-instances', 't3\\.micro']
  }),
  exercise({
    id: 'cl-22-autoscaling-group', title: 'Scale with the load', chapter: C + 'Compute', language: YML, xp: 40,
    brief: 'An autoscaling group keeps the service up and sizes it to the load. Write an `aws_autoscaling_group` resource named `web-asg` with a desired capacity of two and a minimum size of two.',
    words: ['aws_autoscaling_group', 'desired_capacity', 'min_size'], shapes: ['desired_capacity', 'min_size']
  }),
  exercise({
    id: 'cl-23-spot-instances', title: 'Use the spare capacity', chapter: C + 'Compute', language: SH, xp: 40,
    brief: 'Batch work can run on spot instances that are far cheaper but may be reclaimed. Write the AWS CLI command that requests a spot fleet for the fleet type `request-fleet` with the target capacity of ten.',
    words: ['aws', 'ec2', 'request-spot-fleet', '10'], shapes: ['request-spot-fleet']
  }),
  exercise({
    id: 'cl-24-lambda-handler', title: 'Write the function handler', chapter: C + 'Compute', language: PY, xp: 30,
    brief: 'A serverless function is a Python handler. Write a function called `lambda_handler` that takes `event` and `context` and returns a dictionary with the key `statusCode` set to `200`.',
    words: ['def', 'lambda_handler', 'event', 'context', 'statusCode', '200'], shapes: ['def\\s+lambda_handler']
  }),
  exercise({
    id: 'cl-25-container-image', title: 'Build the container image', chapter: C + 'Compute', language: SH, xp: 30,
    brief: 'The application ships as a container. Write the `docker build` command that builds the image `analytics/api` with the tag `1.4.0` from the current directory.',
    words: ['docker', 'build', 'analytics/api', '1.4.0'], shapes: ['docker\\s+build']
  }),
  exercise({
    id: 'cl-26-push-to-registry', title: 'Push it to the registry', chapter: C + 'Compute', language: SH, xp: 25,
    brief: 'The image has to reach the registry before it can be deployed. Write the `docker push` command for the image `analytics/api:1.4.0`.',
    words: ['docker', 'push', 'analytics/api:1.4.0'], shapes: ['docker\\s+push']
  }),
  exercise({
    id: 'cl-27-eks-cluster', title: 'Create the managed Kubernetes cluster', chapter: C + 'Compute', language: SH, xp: 35,
    brief: 'EKS runs Kubernetes without managing the control plane. Write the AWS CLI command that creates an EKS cluster named `analytics` for Kubernetes version `1.31`.',
    words: ['aws', 'eks', 'create-cluster', 'analytics', '1.31'], shapes: ['eks\\s+create-cluster']
  }),
  exercise({
    id: 'cl-28-ecs-task', title: 'Define the task', chapter: C + 'Compute', language: YML, xp: 40,
    brief: 'A task definition says what a container needs. Write a `taskDefinition` family named `api` with a container definition whose image is `analytics/api:1.4.0` and whose `cpu` is `256`.',
    words: ['taskDefinition', 'family', 'api', 'image', 'cpu', '256'], shapes: ['taskDefinition', 'analytics/api:1\\.4\\.0']
  }),
  exercise({
    id: 'cl-29-serverless-compose', title: 'Write the serverless service', chapter: C + 'Compute', language: YML, xp: 40,
    brief: 'A serverless service file names the functions and their events. Write a `service` block named `analytics-api` with a `provider` block whose runtime is `python3.12`.',
    words: ['service', 'provider', 'runtime', 'python3.12', 'analytics-api'], shapes: ['runtime', 'python3\\.12']
  }),
  exercise({
    id: 'cl-30-instance-profile', title: 'Attach the role to the instance', chapter: C + 'Compute', language: SH, xp: 35,
    brief: 'An instance profile is how an instance is given its role. Write the AWS CLI command that adds the role `app-role` to the instance profile `app-profile`.',
    words: ['aws', 'iam', 'add-role-to-instance-profile', 'app-role', 'app-profile'], shapes: ['add-role-to-instance-profile']
  }),
  exercise({
    id: 'cl-31-cost-estimate', title: 'Estimate before you build', chapter: C + 'Compute', language: SH, xp: 35,
    brief: 'A month of running costs more than it looks. Write the AWS CLI command that creates a cost estimate for the instance type `t3.micro` with the length `1month`.',
    words: ['aws', 'ce', 'create-cost-estimate', 't3.micro', '1month'], shapes: ['create-cost-estimate']
  }),

  /* -- Storage -------------------------------------------------------- */
  exercise({
    id: 'cl-32-s3-bucket', title: 'Create the bucket', chapter: C + 'Storage', language: SH, xp: 30,
    brief: 'Object storage holds the raw files. Write the AWS CLI command that creates an S3 bucket named `analytics-raw` in the region `ap-south-1`.',
    words: ['aws', 's3api', 'create-bucket', 'analytics-raw', 'ap-south-1'], shapes: ['s3api\\s+create-bucket', 'analytics-raw']
  }),
  exercise({
    id: 'cl-33-block-public-access', title: 'Keep the bucket private', chapter: C + 'Storage', language: SH, xp: 30,
    brief: 'A bucket that is public by accident leaks everything in it. Write the AWS CLI command that turns on the public access block for the bucket `analytics-raw`.',
    words: ['aws', 's3api', 'put-public-access-block', 'analytics-raw'], shapes: ['put-public-access-block']
  }),
  exercise({
    id: 'cl-34-bucket-policy', title: 'Grant one service access', chapter: C + 'Storage', language: YML, xp: 40,
    brief: 'Only the pipeline may write to the bucket. Write a bucket policy that allows the `s3:PutObject` action for the principal `arn:aws:iam::123456789012:role/pipeline-role` on the resource `arn:aws:s3:::analytics-raw/*`.',
    words: ['s3:PutObject', 'arn:aws:iam::123456789012:role/pipeline-role', 'analytics-raw'], shapes: ['s3:PutObject', 'principaly?']
  }),
  exercise({
    id: 'cl-35-lifecycle-rule', title: 'Expire the old files', chapter: C + 'Storage', language: SH, xp: 35,
    brief: 'Raw files are not kept forever. Write the AWS CLI command that puts a lifecycle configuration on the bucket `analytics-raw` from the file `lifecycle.json`.',
    words: ['aws', 's3api', 'put-bucket-lifecycle-configuration', 'lifecycle.json'], shapes: ['put-bucket-lifecycle-configuration']
  }),
  exercise({
    id: 'cl-36-versioning', title: 'Turn on versioning', chapter: C + 'Storage', language: SH, xp: 30,
    brief: 'Versioning keeps the old copy of an object when it is replaced. Write the AWS CLI command that enables versioning on the bucket `analytics-raw`.',
    words: ['aws', 's3api', 'put-bucket-versioning', 'analytics-raw', 'Enabled'], shapes: ['put-bucket-versioning', 'Enabled']
  }),
  exercise({
    id: 'cl-37-efs-mount', title: 'Mount the shared filesystem', chapter: C + 'Storage', language: YML, xp: 35,
    brief: 'Several instances share one filesystem. Write an `aws_efs_file_system` resource named `shared` with the encrypted setting turned on.',
    words: ['aws_efs_file_system', 'encrypted', 'shared'], shapes: ['aws_efs_file_system', 'encrypted']
  }),
  exercise({
    id: 'cl-38-glacier-tier', title: 'Move the cold data down', chapter: C + 'Storage', language: SH, xp: 35,
    brief: 'The oldest files belong in the archive tier. Write the AWS CLI command that changes the storage class of the object `archive/2024.zip` in the bucket `analytics-raw` to `GLACIER`.',
    words: ['aws', 's3api', 'copy-object', 'GLACIER'], shapes: ['copy-object', 'GLACIER']
  }),
  exercise({
    id: 'cl-39-azure-blob', title: 'Make the Azure storage account', chapter: C + 'Storage', language: SH, xp: 30,
    brief: 'Azure calls the bucket a storage account. Write the Azure CLI command that creates a storage account named `analyticsraw` in the resource group `analytics-rg`.',
    words: ['az', 'storage', 'account', 'create', 'analyticsraw', 'analytics-rg'], shapes: ['az\\s+storage\\s+account\\s+create']
  }),
  exercise({
    id: 'cl-40-gcs-bucket', title: 'Make the GCS bucket', chapter: C + 'Storage', language: SH, xp: 30,
    brief: 'GCS calls the bucket a bucket too. Write the gcloud command that creates a bucket named `analytics-raw` in the location `asia-south1`.',
    words: ['gcloud', 'storage', 'buckets', 'create', 'analytics-raw', 'asia-south1'], shapes: ['gcloud\\s+storage\\s+buckets\\s+create']
  }),

  /* -- Data and messaging --------------------------------------------- */
  exercise({
    id: 'cl-41-rds-instance', title: 'Create the managed database', chapter: C + 'Data', language: SH, xp: 35,
    brief: 'A managed database is patched and backed up by the cloud. Write the AWS CLI command that creates an RDS PostgreSQL instance named `analytics-db` with the class `db.t3.micro`.',
    words: ['aws', 'rds', 'create-db-instance', 'postgres', 'db.t3.micro', 'analytics-db'], shapes: ['create-db-instance', 'analytics-db']
  }),
  exercise({
    id: 'cl-42-rds-read-replica', title: 'Add a read replica', chapter: C + 'Data', language: SH, xp: 35,
    brief: 'Reporting queries must not slow the application down. Write the AWS CLI command that creates a read replica named `analytics-db-replica` from the instance `analytics-db`.',
    words: ['aws', 'rds', 'create-db-read-replica', 'analytics-db-replica'], shapes: ['create-db-read-replica']
  }),
  exercise({
    id: 'cl-43-dynamodb-table', title: 'Create the key-value table', chapter: C + 'Data', language: SH, xp: 35,
    brief: 'A key-value table needs a partition key. Write the AWS CLI command that creates a DynamoDB table named `sessions` with the hash key `user_id` of type `S`.',
    words: ['aws', 'dynamodb', 'create-table', 'sessions', 'user_id'], shapes: ['create-table', 'user_id']
  }),
  exercise({
    id: 'cl-44-sqs-queue', title: 'Create the queue', chapter: C + 'Data', language: SH, xp: 30,
    brief: 'A queue decouples the producer from the consumer. Write the AWS CLI command that creates an SQS queue named `orders-queue`.',
    words: ['aws', 'sqs', 'create-queue', 'orders-queue'], shapes: ['sqs\\s+create-queue']
  }),
  exercise({
    id: 'cl-45-sns-topic', title: 'Create the topic', chapter: C + 'Data', language: SH, xp: 30,
    brief: 'A topic fans a message out to several subscribers. Write the AWS CLI command that creates an SNS topic named `order-events`.',
    words: ['aws', 'sns', 'create-topic', 'order-events'], shapes: ['sns\\s+create-topic']
  }),
  exercise({
    id: 'cl-46-s3-event-notification', title: 'Fire the queue on a new file', chapter: C + 'Data', language: PY, xp: 40,
    brief: 'A file landing in the bucket should start the pipeline. Write a function called `notify_on_upload` that takes `bucket` and `key` and returns the notification configuration that sends the event to the queue `orders-queue`.',
    words: ['def', 'notify_on_upload', 'bucket', 'key', 'orders-queue'], shapes: ['def\\s+notify_on_upload']
  }),
  exercise({
    id: 'cl-47-redis-cache', title: 'Add the cache tier', chapter: C + 'Data', language: SH, xp: 35,
    brief: 'The cache sits between the application and the database. Write the AWS CLI command that creates an ElastiCache replication group named `analytics-cache` with the engine `redis`.',
    words: ['aws', 'elasticache', 'create-replication-group', 'redis', 'analytics-cache'], shapes: ['create-replication-group', 'redis']
  }),
  exercise({
    id: 'cl-48-aurora-global', title: 'Spread the database across regions', chapter: C + 'Data', language: SH, xp: 40,
    brief: 'Aurora spreads a cluster across three availability zones. Write the AWS CLI command that creates an Aurora PostgreSQL cluster named `analytics-aurora`.',
    words: ['aws', 'rds', 'create-db-cluster', 'aurora-postgresql', 'analytics-aurora'], shapes: ['create-db-cluster', 'aurora']
  }),
  exercise({
    id: 'cl-49-bigquery-dataset', title: 'Make the analytics dataset', chapter: C + 'Data', language: SH, xp: 35,
    brief: 'A dataset holds the tables the queries read. Write the gcloud command that creates a BigQuery dataset named `analytics` in the project `my-project`.',
    words: ['gcloud', 'bq', 'mk', '--dataset', 'analytics'], shapes: ['gcloud\\s+bq\\s+mk']
  }),
  exercise({
    id: 'cl-50-synapse-workspace', title: 'Make the Synapse workspace', chapter: C + 'Data', language: SH, xp: 35,
    brief: 'A workspace holds the SQL endpoints. Write the Azure CLI command that creates a Synapse workspace named `analytics-ws` in the resource group `analytics-rg`.',
    words: ['az', 'synapse', 'workspace', 'create', 'analytics-ws'], shapes: ['az\\s+synapse\\s+workspace\\s+create']
  }),

  /* -- The bill and the operations ------------------------------------ */
  exercise({
    id: 'cl-51-budget-alert', title: 'Set a budget alarm', chapter: C + 'Operations', language: SH, xp: 35,
    brief: 'A bill that surprises you is a bill you did not watch. Write the AWS CLI command that creates a cost budget named `monthly` with the amount `500` and the currency `USD`.',
    words: ['aws', 'budgets', 'create-budget', '500', 'USD'], shapes: ['create-budget']
  }),
  exercise({
    id: 'cl-52-tag-policy', title: 'Tag what you spend on', chapter: C + 'Operations', language: PY, xp: 40,
    brief: 'A cost report that cannot be grouped is a cost report nobody reads. Write a function called `cost_by_tag` that takes `line_items` and `tag` and returns a dictionary of the total cost for each value of that tag.',
    words: ['def', 'cost_by_tag', 'line_items', 'tag'], shapes: ['def\\s+cost_by_tag']
  }),
  exercise({
    id: 'cl-53-cloudwatch-alarm', title: 'Alarm on the error rate', chapter: C + 'Operations', language: YML, xp: 40,
    brief: 'An alarm pages you when the service breaks. Write a `aws_cloudwatch_metric_alarm` resource named `api-errors` with the metric `5XXError`, the namespace `AWS/ApplicationELB` and a threshold of `5`.',
    words: ['aws_cloudwatch_metric_alarm', '5XXError', 'AWS/ApplicationELB', 'threshold'], shapes: ['5XXError', 'threshold']
  }),
  exercise({
    id: 'cl-54-health-check', title: 'Point the health check at the right path', chapter: C + 'Operations', language: YML, xp: 35,
    brief: 'A health check on the wrong path takes the healthy service out of service. Write a `health_check` block with the `path` set to `/healthz`, the `protocol` set to `HTTP` and the `port` set to `80`.',
    words: ['health_check', 'path', '/healthz', 'protocol', 'HTTP', 'port'], shapes: ['/healthz', 'health_check']
  }),
  exercise({
    id: 'cl-55-backup-plan', title: 'Write the backup plan', chapter: C + 'Operations', language: PY, xp: 40,
    brief: 'The recovery objective is what the backup has to achieve. Write a function called `backup_plan` that takes `rpo_minutes` and `retention_days` and returns the plan that satisfies both.',
    words: ['def', 'backup_plan', 'rpo_minutes', 'retention_days'], shapes: ['def\\s+backup_plan']
  }),
  exercise({
    id: 'cl-56-drift-detection', title: 'Catch the drift', chapter: C + 'Operations', language: SH, xp: 40,
    brief: 'Someone changed a resource by hand and the code no longer matches. Write the Terraform command that shows the difference between the code and what is actually deployed, using `terraform plan` with the refresh-only mode.',
    words: ['terraform', 'plan', '-refresh-only'], shapes: ['terraform\\s+plan', '-refresh-only']
  }),
  exercise({
    id: 'cl-57-multicloud-abstraction', title: 'Compare the three clouds', chapter: C + 'Operations', language: PY, xp: 40,
    brief: 'A team uses more than one cloud. Write a function called `service_map` that takes a list of service names and returns the equivalent service in each of the three clouds.',
    words: ['def', 'service_map'], shapes: ['def\\s+service_map']
  }),
  exercise({
    id: 'cl-58-exit-strategy', title: 'Write the exit plan', chapter: C + 'Operations', language: PY, xp: 40,
    brief: 'Leaving a cloud takes longer than joining one. Write a function called `exit_plan` that takes `service` and `dependencies` and returns the ordered steps to move that service elsewhere.',
    words: ['def', 'exit_plan', 'service', 'dependencies'], shapes: ['def\\s+exit_plan']
  })
];

writeTrack('cloud', exercises);
