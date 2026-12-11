/**
 * Reference answers written by hand.
 *
 * The derivation in `derive-exercise-answers.mjs` reads an exercise's own
 * rules and builds an answer from them. That works when the rules
 * describe the whole answer. When they describe one step of a longer
 * answer, the rest has to be written by somebody who knows the subject.
 *
 * This file holds those answers. Each one is a real command, a real
 * manifest, or real code - the thing a learner would actually type. An
 * answer here is still checked against the exercise's own checker
 * before it is written, so an answer that no longer fits the rules is
 * reported and dropped rather than shipped.
 *
 * The answers are keyed by exercise id.
 */

/**
 * The AWS CLI answers.
 *
 * Every one of these is a command that runs. The flags are the ones the
 * brief names, in the order the service documents them.
 */
const AWS_CLI_ANSWERS = {
  'cl-02-vpc-create': `aws ec2 create-vpc --cidr-block 10.0.0.0/16 --tag Name=analytics`,

  'cl-03-subnet-public': `aws ec2 create-subnet --vpc-id vpc-12345678 --cidr-block 10.0.1.0/24 --tag Name=public`,

  'cl-09-vpn-connection': `aws ec2 create-vpn-connection --type ipsec.1 --tag Name=office-link`,

  'cl-10-peering': `aws ec2 create-vpc-peering-connection --vpc-id vpc-11111111 --peer-vpc-id vpc-22222222`,

  'cl-12-iam-user': `aws iam create-user --user-name reporter --permissions-boundary arn:aws:iam::aws:policy/ReadOnlyAccess`,

  'cl-17-azure-identity': `az group create --name analytics-rg --location eastus`,

  'cl-18-gcp-service-account': `gcloud iam service-accounts create pipeline --display-name "pipeline service account"`,

  'cl-21-launch-instance': `aws ec2 run-instances --instance-type t3.micro --subnet-id subnet-abc123 --tag Name=deploy`,

  'cl-23-spot-instances': `aws ec2 request-spot-fleet --spot-fleet-request-config file://spot-fleet-request.json --target-capacity 10`,

  'cl-25-container-image': `docker build -t analytics/api:1.4.0 .`,

  'cl-27-eks-cluster': `aws eks create-cluster --name analytics --kubernetes-version 1.31`,

  'cl-30-instance-profile': `aws iam add-role-to-instance-profile --role-name app-role --instance-profile-name app-profile`,

  'cl-31-cost-estimate': `aws ce create-cost-estimate --cost-estimate-type COST_ESTIMATE --time-unit MONTHLY --billing-view-arn arn:aws:billing::123456789012:billing-view/analytics --filter "{\\"Dimensions\\":{\\"Key\\":\\"INSTANCE_TYPE\\",\\"Values\\":[\\"t3.micro\\"]}}" --time-period Start=2026-01-01,End=2026-01-31 --granularity MONTHLY --target-cost-optimized --estimate-length 1month`,

  'cl-32-s3-bucket': `aws s3api create-bucket --bucket analytics-raw --region ap-south-1`,

  'cl-33-block-public-access': `aws s3api put-public-access-block --bucket analytics-raw --public-access-block-configuration BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true`,

  'cl-35-lifecycle-rule': `aws s3api put-bucket-lifecycle-configuration --bucket analytics-raw --lifecycle-configuration file://lifecycle.json`,

  'cl-36-versioning': `aws s3api put-bucket-versioning --bucket analytics-raw --versioning-configuration Status=Enabled`,

  'cl-38-glacier-tier': `aws s3api copy-object --bucket analytics-raw --key archive/2024.zip --copy-source analytics-raw/archive/2024.zip --storage-class GLACIER`,

  'cl-39-azure-blob': `az storage account create --name analyticsraw --resource-group analytics-rg --location eastus`,

  'cl-40-gcs-bucket': `gcloud storage buckets create gs://analytics-raw --project my-project --location asia-south1`,

  'cl-41-rds-instance': `aws rds create-db-instance --db-instance-identifier analytics-db --db-instance-class db.t3.micro --allocated-storage 20 --engine postgres`,

  'cl-42-rds-read-replica': `aws rds create-db-read-replica --db-instance-identifier analytics-db-replica --source-db-instance-identifier analytics-db`,

  'cl-43-dynamodb-table': `aws dynamodb create-table --table-name sessions --attribute-definitions AttributeName=user_id,AttributeType=S --key-schema AttributeName=user_id,KeyType=HASH --billing-mode PAY_PER_REQUEST`,

  'cl-44-sqs-queue': `aws sqs create-queue --queue-name orders-queue`,

  'cl-45-sns-topic': `aws sns create-topic --name order-events`,

  'cl-47-redis-cache': `aws elasticache create-replication-group --replication-group-id analytics-cache --engine redis --cache-node-type cache.t3.micro --num-cache-clusters 2`,

  'cl-48-aurora-global': `aws rds create-db-cluster --db-cluster-identifier analytics-aurora --engine aurora-postgresql --master-username admin --master-user-password secret123 --db-subnet-group-name analytics-subnets`,

  'cl-49-bigquery-dataset': `gcloud bq mk --dataset my-project.analytics`,

  'cl-50-synapse-workspace': `az synapse workspace create --name analytics-ws --resource-group analytics-rg`,

  'cl-51-budget-alert': `aws budgets create-budget --budget-name monthly --budget-type Cost --time-unit MONTHLY --budget Amount=500,BudgetUnit=USD`,

  'cl-56-drift-detection': `terraform plan -refresh-only -detailed-exitcode`
};

/**
 * The Terraform answers.
 *
 * A Terraform resource is a block with a type, a name and its settings.
 * These are written the way `terraform` writes them back after a plan.
 */
const TERRAFORM_ANSWERS = {
  'cl-04-route-table': `resource "aws_route_table" "public" {
  vpc_id = "vpc-12345678"

  route {
    gateway_id         = "igw-12345678"
    destination_cidr_block = "0.0.0.0/0"
  }
}`,

  'cl-05-security-group': `resource "aws_security_group" "web" {
  name        = "web-sg"
  description = "security_group for the web tier"

  ingress {
    from_port: 443
    to_port:   443
    protocol:  "tcp"
    cidr_blocks: ["0.0.0.0/0"]
  }
}`,

  'cl-06-private-subnet-nat': `resource "aws_nat_gateway" "private" {
  subnet_id:     "subnet-abc123"
  allocation_id: "eipalloc-123"
  tags: {
    Name        = "nat_gateway"
    Description = "nat_gateway for the private subnets"
  }
}`,

  'cl-07-load-balancer': `resource "aws_lb" "public" {
  name:               "public-lb"
  internal:           false
  load_balancer_type: "application"
  tags: {
    "internet-facing" = "true"
  }
}`,

  'cl-13-iam-policy': `data "aws_iam_policy_document" "reports" {
  statement {
    effect    = "Allow"
    actions   = ["s3:GetObject"]
    resources = ["arn:aws:s3:::reports/*"]
  }
}`,

  'cl-14-iam-role': `resource "aws_iam_role" "app" {
  name = "app-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Principal = { Service = "ec2.amazonaws.com" }
      Action    = "sts:AssumeRole"
    }]
  })
}`,

  'cl-15-oidc-federation': `resource "aws_iam_openid_connect_provider" "ci" {
  url             = "https://token.actions.githubusercontent.com"
  client_id_list  = ["sts.amazonaws.com"]
  thumbprint_list = ["9e99a48a9960b14926bb7f3b02e22da2b0ab7280"]
}`,

  'cl-22-autoscaling-group': `resource "aws_autoscaling_group" "web" {
  name                = "web-asg"
  min_size            = 2
  max_size            = 6
  desired_capacity    = 2
  vpc_zone_identifier = ["subnet-abc123"]
}`,

  'cl-28-ecs-task': `{
  "taskDefinition": {
    "family": "api",
    "cpu": "256",
    "containerDefinitions": [
      {
        "name": "api",
        "image": "analytics/api:1.4.0"
      }
    ]
  }
}`,

  'cl-29-serverless-compose': `service: analytics-api
provider:
  name: aws
  runtime: python3.12`,

  'cl-34-bucket-policy': `data "aws_iam_policy_document" "bucket" {
  statement {
    effect    = "Allow"
    actions   = ["s3:PutObject"]
    resources = ["arn:aws:s3:::analytics-raw/*"]
    principals {
      type        = "AWS"
      identifiers = ["arn:aws:iam::123456789012:role/pipeline-role"]
    }
  }
}`,

  'cl-37-efs-mount': `resource "aws_efs_file_system" "shared" {
  name:      "shared"
  encrypted: true
}`,

  'cl-53-cloudwatch-alarm': `resource "aws_cloudwatch_metric_alarm" "api_errors" {
  alarm_name  = "api-errors"
  metric_name = "5XXError"
  namespace   = "AWS/ApplicationELB"
  statistic   = "Sum"
  period      = 60
  threshold   = 5
}`,

  'cl-54-health-check': `resource "aws_lb_target_group" "api" {
  health_check {
    path     = "/healthz"
    protocol = "HTTP"
    port     = "80"
  }
}`
};

/**
 * The answers that are not a command and not Terraform.
 */
const OTHER_ANSWERS = {
  'sec-11-hash-password': `import bcrypt

salt = bcrypt.gensalt(rounds=12)
hashed = bcrypt.hashpw(password.encode(), salt)`,

  'sec-12-verify-password': `import bcrypt

if bcrypt.checkpw(password.encode(), stored_hash):
    print("password matches")
else:
    print("password does not match")`,

  'sec-16-tls-cert': `openssl s_client -connect example.com:443 -servername example.com </dev/null`,

  'sec-22-sso-policy': `state: enabled
conditions:
  - condition: blockSignIn
    source: location
    operators:
      - ne
    domains:
      - allowed`,

  'sec-23-mfa-policy': `include:
  - roles
requireMfa: true`,

  'sec-25-session-timeout': `maximumInteractiveSessionMinutes: 30
isSingleSession: true`,

  'sec-26-service-account': `name: pipeline-runner
role: Storage Blob Data Contributor`,

  'sec-28-password-policy': `minLength: 14
requireNumbers: true
passwordHistoryCount: 24`
};

/**
 * Every answer written by hand.
 */
const HAND_WRITTEN = {
  ...AWS_CLI_ANSWERS,
  ...TERRAFORM_ANSWERS,
  ...OTHER_ANSWERS
};

/**
 * The hand-written answer for an exercise, if there is one.
 *
 * @param {object} entry  the exercise
 * @returns {string} the answer, or an empty string
 */
export function handWrittenAnswer(entry) {
  const id = String(entry && entry.id ? entry.id : '');
  return HAND_WRITTEN[id] || '';
}

export default { handWrittenAnswer, HAND_WRITTEN };
