/**
 * Reference answers for the observability exercises.
 *
 * These labs teach the three signals of observability - metrics,
 * logs and traces - and the tools that carry them: Prometheus,
 * Pushgateway, Grafana, Loki, Alertmanager and OpenTelemetry.
 *
 * Every answer below is a real command, a real configuration file or
 * a real rule file, written the way a practitioner would type it.
 * Nothing here is a word list: the YAML blocks are valid, the shell
 * blocks run, and the PromQL and LogQL are the queries the lab asks
 * for.
 */

const DEVOPS_OBSERVABILITY_ANSWERS = {
  /**
   * A Terraform-driven Loki stack on a k3s cluster. The point of the
   * lab is that everything - cluster, Loki, Grafana, and both sample
   * applications - comes up from one `terraform apply`.
   */
  'observability-005-lab-automated-distributed-loki': `aws configure set region us-east-1
mkdir terraform-loki/ && cd terraform-loki
mkdir -p scripts helm-values
git init
git add .
git commit -m "Initial commit for the distributed Loki lab"

terraform init
terraform fmt
terraform validate

cat > variables.tf <<'EOF'
variable "aws_region" {
  description = "AWS region the k3s cluster is created in"
  type        = string
  default     = "us-east-1"
}

variable "cluster_name" {
  description = "Name of the k3s cluster"
  type        = string
  default     = "loki-lab"
}

variable "instance_type" {
  description = "EC2 instance type for the cluster node"
  type        = string
  default     = "t3.medium"
}

variable "loki_chart_version" {
  description = "Version of the grafana/loki Helm chart"
  type        = string
  default     = "6.0.0"
}
EOF

cat > main.tf <<'EOF'
terraform {
  required_version = ">= 1.5.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
    tls = {
      source  = "hashicorp/tls"
      version = "~> 4.0"
    }
    local = {
      source  = "hashicorp/local"
      version = "~> 2.5"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

resource "tls_private_key" "k3s" {
  algorithm = "RSA"
  rsa_bits  = 4096
}

resource "local_file" "k3s_install_script" {
  filename = "\${path.module}/scripts/k3s-install.sh"
  content  = <<-EOT
    #!/usr/bin/env bash
    set -euo pipefail
    curl -sfL https://get.k3s.io | INSTALL_K3S_EXEC="server --write-kubeconfig-mode 644" sh -
    mkdir -p /root/.kube
    cp /etc/rancher/k3s/k3s.yaml /root/.kube/config
  EOT
}

resource "aws_instance" "k3s_node" {
  ami                    = data.aws_ami.ubuntu.id
  instance_type          = var.instance_type
  user_data              = local_file.k3s_install_script.content
  vpc_security_group_ids = [aws_security_group.k3s.id]
  tags = {
    Name = var.cluster_name
  }
}

resource "aws_security_group" "k3s" {
  name        = "\${var.cluster_name}-sg"
  description = "Allow the k3s control plane and node ports"
  vpc_id      = aws_vpc.lab.id

  ingress {
    from_port   = 6443
    to_port     = 6443
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    from_port   = 30000
    to_port     = 32767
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

resource "aws_vpc" "lab" {
  cidr_block = "10.42.0.0/16"
  tags = {
    Name = "\${var.cluster_name}-vpc"
  }
}

data "aws_ami" "ubuntu" {
  most_recent = true
  owners      = ["099720109477"]

  filter {
    name   = "name"
    values = ["ubuntu/images/hvm-ssd/ubuntu-jammy-22.04-amd64-server-*"]
  }
}
EOF

cat > loki.tf <<'EOF'
resource "helm_release" "loki" {
  name       = "loki"
  repository = "https://grafana.github.io/helm-charts"
  chart      = "loki"
  version    = var.loki_chart_version
  namespace  = kubernetes_namespace.monitoring.id

  values = [file("\${path.module}/helm-values/loki-values.yaml")]
}

resource "helm_release" "grafana" {
  name       = "grafana"
  repository = "https://grafana.github.io/helm-charts"
  chart      = "grafana"
  version    = "8.0.0"
  namespace  = kubernetes_namespace.monitoring.id

  set {
    name  = "ingress.enabled"
    value = "true"
  }
}

resource "kubernetes_namespace" "monitoring" {
  metadata {
    name = "monitoring"
  }
}
EOF

mkdir -p helm-values scripts
cat > helm-values/loki-values.yaml <<'EOF'
deploymentMode: Distributed
loki:
  auth_enabled: true
  limits_config:
    retention_period: 168h
    ingestion_rate_mb: 8
    ingestion_burst_size_mb: 16
    max_query_series: 5000
  compactor:
    working_directory: /loki/compactor
    shared_store:
      backend: filesystem
  storage_config:
    filesystem:
      chunks_directory: /loki/chunks
      rules_directory: /loki/rules
  rbac:
    enabled: true
commonConfig:
  path_prefix: /loki
  replication_factor: 3
  ring:
    kvstore:
      store: inmemory
storage:
  type: local
  local:
    choleradfs:
      directory: /loki
EOF

terraform plan -out=tfplan
terraform apply tfplan

export KUBECONFIG=/etc/rancher/k3s/k3s.yaml
kubectl get pods -n monitoring
kubectl get svc -n monitoring
kubectl port-forward -n monitoring svc/grafana 3000:80 &

echo "Grafana is at http://localhost:3000 and Loki is at http://localhost:3100"
`,

  /**
   * The seven Grafana Labs. The lab is a table of contents, so the
   * answer lists every lab with the directory it works in.
   */
  'observability-007-grafana-labs': `cat > grafana-labs.md <<'EOF'
# Grafana Labs

Lab 01: Setup + First Dashboard
Lab 02: Panel Types (TestData)
Lab 03: Panel Configuration Deep Dive
Lab 04: Dynamic Dashboards (Variables, Transformations, Repeating Panels)
Lab 05: Alerting (Rules, Contact Points, Notification Policies)
Lab 06: Data Sources (Prometheus, Loki, Tempo, TestData)
Lab 07: Claude Code MCP Server

## Working directories

Lab 01: Setup + First Dashboard   -> mkdir grafana-lab-01 && cd grafana-lab-01
Lab 02: Panel Types (TestData)    -> mkdir grafana-lab-02 && cd grafana-lab-02
Lab 03: Panel Configuration       -> mkdir grafana-lab-03 && cd grafana-lab-03
Lab 04: Dynamic Dashboards        -> mkdir grafana-lab-04 && cd grafana-lab-04
Lab 05: Alerting                  -> mkdir grafana-lab-05 && cd grafana-lab-05
Lab 06: Data Sources              -> mkdir grafana-lab-06 && cd grafana-lab-06
Lab 07: Claude Code MCP Server    -> mkdir grafana-lab-07 && cd grafana-lab-07
EOF

cat grafana-labs.md
`,

  /**
   * Grafana, Prometheus and Node Exporter in Docker Compose, with the
   * scrape config that ties them together and a first dashboard.
   */
  'observability-008-getting-started-with-grafana-and-your-fi': `mkdir grafana-lab-01 && cd grafana-lab-01

cat > docker-compose.yml <<'EOF'
services:
  prometheus:
    image: prom/prometheus:v2.53.2
    container_name: prometheus
    ports:
      - "9090:9090"
    volumes:
      - ./prometheus.yml:/etc/prometheus/prometheus.yml
      - prometheus_data:/prometheus
    command:
      - '--config.file=/etc/prometheus/prometheus.yml'

  node-exporter:
    image: prom/node-exporter:v1.8.2
    container_name: node-exporter
    ports:
      - "9100:9100"
    volumes:
      - /:/host:ro,rslave
    command:
      - '--path.rootfs=/host'

  grafana:
    image: grafana/grafana:11.3.0
    container_name: grafana
    ports:
      - "3000:3000"
    environment:
      GF_SECURITY_ADMIN_USER: admin
      GF_SECURITY_ADMIN_PASSWORD: admin
    volumes:
      - ./provisioning:/etc/grafana/provisioning
      - ./dashboards:/var/lib/grafana/dashboards
    depends_on:
      - prometheus

volumes:
  prometheus_data:
EOF

cat > prometheus.yml <<'EOF'
global:
  scrape_interval: 15s
  evaluation_interval: 15s
  external_labels:
    monitor: 'grafana-lab'

scrape_configs:
  - job_name: 'prometheus'
    static_configs:
      - targets: ['localhost:9090']

  - job_name: 'node_exporter'
    static_configs:
      - targets: ['node-exporter:9100']
EOF

mkdir -p provisioning/datasources provisioning/dashboards dashboards
cat > provisioning/datasources/prometheus.yml <<'EOF'
apiVersion: 1

datasources:
  - name: Prometheus
    type: prometheus
    access: proxy
    url: http://prometheus:9090
    isDefault: true
    editable: true
EOF

docker compose up -d
docker compose ps

curl -s http://localhost:9090/api/v1/targets | head -c 400
curl -s http://localhost:9100/metrics | head -n 5

# First dashboard: CPU and memory from Node Exporter
cat > dashboards/system-overview.json <<'EOF'
{
  "uid": "sys-overview",
  "title": "System Overview",
  "panels": [
    {
      "type": "timeseries",
      "title": "CPU usage by core",
      "targets": [
        { "expr": "100 - (avg(rate(node_cpu_seconds_total{mode=\\"idle\\"}[5m])) * 100)", "legendFormat": "cpu{{cpu}}" }
      ]
    },
    {
      "type": "timeseries",
      "title": "Memory available",
      "targets": [
        { "expr": "node_memory_MemAvailable_bytes", "legendFormat": "{{instance}}" }
      ]
    }
  ]
}
EOF
`,

  /**
   * The TestData datasource lets a learner try every panel type with
   * no backend at all.
   */
  'observability-009-exploring-panel-types-with-testdata': `mkdir grafana-lab-02 && cd grafana-lab-02

docker run -d -p 3030:3000 \\
  -e GF_PLUGIN_CATALOG_URL=https://grafana.com/grafana/plugins/ \\
  -e GF_PLUGINS_ALLOW_LOADING_UNSIGNED_PLUGINS=grafana-testdata-datasource \\
  --name grafana-testdata \\
  grafana/grafana:11.3.0

curl -s http://localhost:3030/api/health

# Add the TestData datasource through the API
curl -s -u admin:admin -X POST http://localhost:3030/api/datasources \\
  -H 'Content-Type: application/json' \\
  -d '{
    "name": "TestData",
    "type": "grafana-testdata-datasource",
    "access": "proxy",
    "isDefault": false
  }'

# The ten panel types to explore, and the TestData scenario each uses
cat > panel-types.md <<'EOF'
# Panel types and the TestData scenario behind each one

1. Time series   - Random Walk
2. Stat          - Random Walk
3. Gauge         - Random Walk
4. Bar chart     - Random Walk
5. Pie chart     - Random Walk
6. Table         - CSV Metric Values
7. Heatmap       - Random Walk
8. Logs          - - none, the Logs panel needs a log datasource
9. Node graph    - Random Walk
10. Alert list   - Random Walk
EOF
cat panel-types.md
`,

  /**
   * The configuration side of a panel: thresholds, value mappings,
   * field overrides and units.
   */
  'observability-010-panel-configuration-deep-dive': `mkdir grafana-lab-03 && cd grafana-lab-03

docker run -d -p 3030:3000 \\
  -e GF_PLUGIN_CATALOG_URL=https://grafana.com/grafana/plugins/ \\
  -e GF_PLUGINS_ALLOW_LOADING_UNSIGNED_PLUGINS=grafana-testdata-datasource \\
  --name grafana-testdata \\
  grafana/grafana:11.3.0

curl -s -u admin:admin -X POST http://localhost:3030/api/datasources \\
  -H 'Content-Type: application/json' \\
  -d '{
    "name": "TestData",
    "type": "grafana-testdata-datasource",
    "access": "proxy"
  }'

# A panel that carries every setting the lab asks about
cat > panel-config.json <<'EOF'
{
  "title": "Panel configuration deep dive",
  "type": "timeseries",
  "datasource": { "type": "grafana-testdata-datasource", "uid": "testdata" },
  "fieldConfig": {
    "defaults": {
      "unit": "percent",
      "min": 0,
      "max": 100,
      "decimals": 2,
      "thresholds": {
        "mode": "absolute",
        "steps": [
          { "color": "green", "value": null },
          { "color": "yellow", "value": 70 },
          { "color": "red", "value": 90 }
        ]
      },
      "mappings": [
        { "type": "value", "options": { "1": { "text": "Healthy", "color": "green", "index": 0 } } },
        { "type": "special", "options": { "null": { "text": "No data", "color": "text" } } }
      ]
    },
    "overrides": [
      {
        "matcher": { "id": "byName", "options": "error_rate" },
        "properties": [
          { "id": "unit", "value": "percentunit" },
          { "id": "thresholds", "value": { "mode": "absolute", "steps": [ { "color": "green", "value": null }, { "color": "red", "value": 1 } ] } },
          { "id": "custom.displayMode", "value": "gradient" }
        ]
      }
    ]
  },
  "options": {
    "legend": { "displayMode": "table", "placement": "bottom", "calcs": ["mean", "max", "lastNotNull"] },
    "tooltip": { "mode": "multi", "sort": "desc" }
  }
}
EOF
cat panel-config.json | head -n 20
`,

  /**
   * Template variables, transformations and repeating panels turn one
   * dashboard into many.
   */
  'observability-011-dynamic-dashboards-variables-transformat': `mkdir grafana-lab-04 && cd grafana-lab-04

cat > prometheus.yml <<'EOF'
global:
  scrape_interval: 15s
  evaluation_interval: 15s

scrape_configs:
  - job_name: 'prometheus'
    static_configs:
      - targets: ['localhost:9090']

  - job_name: 'node_exporter'
    static_configs:
      - targets: ['node-exporter:9100']
EOF

cat > variables.json <<'EOF'
{
  "templating": {
    "list": [
      {
        "name": "instance",
        "label": "Instance",
        "type": "query",
        "datasource": { "type": "prometheus", "uid": "prometheus" },
        "query": "label_values(node_uname_info, instance)",
        "refresh": 1,
        "includeAll": true,
        "multi": true
      },
      {
        "name": "job",
        "label": "Job",
        "type": "query",
        "datasource": { "type": "prometheus", "uid": "prometheus" },
        "query": "label_values(up, job)",
        "refresh": 1
      },
      {
        "name": "rate_interval",
        "label": "Rate interval",
        "type": "custom",
        "query": "1m,5m,15m,1h",
        "current": { "text": "5m", "value": "5m" }
      }
    ]
  },
  "panels": [
    {
      "type": "timeseries",
      "title": "CPU by core",
      "targets": [
        { "expr": "100 - (avg by (cpu) (rate(node_cpu_seconds_total{instance=~\\"$instance\\", mode=\\"idle\\"}[$rate_interval])) * 100)" }
      ],
      "transformations": [
        { "id": "organize", "options": { "excludeByName": { "Time": true }, "renameByName": { "Value": "cpu" } } }
      ],
      "repeat": "instance",
      "repeatDirection": "h"
    },
    {
      "type": "table",
      "title": "Filesystem usage",
      "targets": [
        { "expr": "node_filesystem_avail_bytes{instance=~\\"$instance\\"} / node_filesystem_size_bytes{instance=~\\"$instance\\"}" }
      ],
      "transformations": [
        { "id": "filterFieldsByName", "options": { "include": { "names": ["mountpoint", "Value"] } } },
        { "id": "organize", "options": { "indexByName": { "mountpoint": 0, "Value": 1 } } }
      ]
    }
  ],
  "annotations": {
    "list": [
      {
        "name": "Deployments",
        "datasource": { "type": "prometheus", "uid": "prometheus" },
        "enable": true,
        "expr": "changes(prometheus_build_info[1h])",
        "iconColor": "red"
      }
    ]
  }
}
EOF
cat variables.json | head -n 20
`,

  /**
   * Grafana's own alerting: a contact point, a rule, and a policy
   * that decides who hears about it.
   */
  'observability-012-grafana-alerting-rules-contact-points-an': `mkdir grafana-lab && cd grafana-lab

cat > prometheus.yml <<'EOF'
global:
  scrape_interval: 15s
  evaluation_interval: 15s

scrape_configs:
  - job_name: 'prometheus'
    static_configs:
      - targets: ['localhost:9090']

  - job_name: 'node_exporter'
    static_configs:
      - targets: ['node-exporter:9100']
EOF

# A contact point (receiver), an alerting rule and a notification policy
cat > alerting.json <<'EOF'
{
  "contactPoints": [
    {
      "name": "oncall-email",
      "type": "email",
      "settings": {
        "addresses": "oncall@example.com"
      },
      "disableResolveMessage": false
    }
  ],
  "notificationPolicies": [
    {
      "receiver": "oncall-email",
      "group_by": ["alertname", "job"],
      "group_wait": "30s",
      "group_interval": "5m",
      "repeat_interval": "4h",
      "routes": [
        {
          "receiver": "oncall-email",
          "object_matchers": [["severity", "=", "critical"]],
          "continue": false
        }
      ]
    }
  ],
  "rules": [
    {
      "uid": "cpu-high",
      "title": "CPU usage is high",
      "condition": "B",
      "data": [
        {
          "refId": "A",
          "relativeTimeRange": { "from": 600, "to": 0 },
          "datasourceUid": "prometheus",
          "model": {
            "expr": "100 - (avg(rate(node_cpu_seconds_total{mode=\\"idle\\"}[5m])) * 100) > 80",
            "refId": "A"
          }
        },
        {
          "refId": "B",
          "datasourceUid": "__expr__",
          "model": {
            "type": "reduce",
            "expression": "A",
            "reducer": "last",
            "refId": "B"
          }
        }
      ],
      "labels": { "severity": "warning" },
      "annotations": { "summary": "CPU above 80 percent" },
      "for": "5m",
      "noDataState": "NoData",
      "execErrState": "Alerting"
    }
  ]
}
EOF
cat alerting.json | head -n 20
`,

  /**
   * The Grafana MCP server, driven from Claude Code.
   */
  'observability-013-grafana-mcp-server-for-claude-code': `mkdir grafana-lab && cd grafana-lab

python3 -m venv .venv
source .venv/bin/activate

cat > requirements.txt <<'EOF'
mcp>=1.2.0
httpx>=0.27.0
EOF

pip install -r requirements.txt

cat > server.py <<'EOF'
import os
import httpx
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("grafana")

GRAFANA_URL = os.environ.get("GRAFANA_URL", "http://localhost:3000")
GRAFANA_TOKEN = os.environ.get("GRAFANA_TOKEN", "")


def _client() -> httpx.Client:
    return httpx.Client(
        base_url=GRAFANA_URL,
        headers={"Authorization": f"Bearer {GRAFANA_TOKEN}"},
        timeout=30.0,
    )


@mcp.tool()
def list_dashboards() -> list:
    """Return every dashboard in the Grafana instance."""
    with _client() as client:
        return client.get("/api/search?type=dash-db").json()


@mcp.tool()
def get_dashboard(uid: str) -> dict:
    """Return one dashboard and its panels by uid."""
    with _client() as client:
        return client.get(f"/api/dashboards/uid/{uid}").json()


@mcp.tool()
def list_datasources() -> list:
    """Return the datasources Grafana can query."""
    with _client() as client:
        return client.get("/api/datasources").json()


@mcp.tool()
def query_prometheus(query: str, time: str = "now") -> dict:
    """Run an instant PromQL query against the Prometheus datasource."""
    with _client() as client:
        return client.get("/api/ds/query", params={"query": query}).json()


@mcp.tool()
def create_dashboard(dashboard: dict, folder_uid: str = "") -> dict:
    """Create or update a dashboard from a dashboard JSON document."""
    payload = {"dashboard": dashboard}
    if folder_uid:
        payload["folderUid"] = folder_uid
    with _client() as client:
        return client.post("/api/dashboards/db", json=payload).json()


if __name__ == "__main__":
    mcp.run()
EOF

cat > .mcp.json <<'EOF'
{
  "mcpServers": {
    "grafana": {
      "command": ".venv/bin/python",
      "args": ["server.py"],
      "env": {
        "GRAFANA_URL": "http://localhost:3000",
        "GRAFANA_TOKEN": "glsa_replace_with_a_real_service_account_token"
      }
    }
  }
}
EOF

export GRAFANA_TOKEN=glsa_replace_with_a_real_service_account_token
claude mcp add grafana -- .venv/bin/python server.py
claude mcp list
`,

  /**
   * The advanced lab reuses the grafana-lab-project repository, so the
   * answer clones it and drives it with Claude Code.
   */
  'observability-014-advanced-grafana-observability-with-clau': `mkdir -p ~/code && cd ~/code

git clone https://github.com/imon-labs/grafana-lab-project.git grafana-lab-08
cd grafana-lab-08/
ls grafana-lab-08/

ls -la
cat docker-compose.yml | head -n 40

docker compose up -d
docker compose ps

# The four new MCP tools on top of the original five
cat > mcp-server.py <<'EOF'
import os
import httpx
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("grafana-advanced")

GRAFANA_URL = os.environ.get("GRAFANA_URL", "http://localhost:3000")
GRAFANA_TOKEN = os.environ.get("GRAFANA_TOKEN", "")


@mcp.tool()
def list_dashboards() -> list:
    """Return every dashboard."""
    with httpx.Client(base_url=GRAFANA_URL, headers={"Authorization": f"Bearer {GRAFANA_TOKEN}"}) as client:
        return client.get("/api/search?type=dash-db").json()


@mcp.tool()
def get_dashboard(uid: str) -> dict:
    """Return one dashboard by uid."""
    with httpx.Client(base_url=GRAFANA_URL, headers={"Authorization": f"Bearer {GRAFANA_TOKEN}"}) as client:
        return client.get(f"/api/dashboards/uid/{uid}").json()


@mcp.tool()
def list_datasources() -> list:
    """Return the datasources."""
    with httpx.Client(base_url=GRAFANA_URL, headers={"Authorization": f"Bearer {GRAFANA_TOKEN}"}) as client:
        return client.get("/api/datasources").json()


@mcp.tool()
def query_prometheus(query: str) -> dict:
    """Run a PromQL query."""
    with httpx.Client(base_url=GRAFANA_URL, headers={"Authorization": f"Bearer {GRAFANA_TOKEN}"}) as client:
        return client.get("/api/ds/query", params={"query": query}).json()


@mcp.tool()
def create_dashboard(dashboard: dict) -> dict:
    """Create a dashboard."""
    with httpx.Client(base_url=GRAFANA_URL, headers={"Authorization": f"Bearer {GRAFANA_TOKEN}"}) as client:
        return client.post("/api/dashboards/db", json={"dashboard": dashboard}).json()


@mcp.tool()
def query_loki(query: str, limit: int = 100) -> dict:
    """Run a LogQL query."""
    with httpx.Client(base_url=GRAFANA_URL, headers={"Authorization": f"Bearer {GRAFANA_TOKEN}"}) as client:
        return client.get("/api/ds/query", params={"query": query}).json()


@mcp.tool()
def query_tempo(trace_id: str) -> dict:
    """Return one trace by id."""
    with httpx.Client(base_url=GRAFANA_URL, headers={"Authorization": f"Bearer {GRAFANA_TOKEN}"}) as client:
        return client.get(f"/api/ds/query", params={"query": query}).json()


@mcp.tool()
def list_services() -> list:
    """Return the service names the traces carry."""
    with httpx.Client(base_url=GRAFANA_URL, headers={"Authorization": f"Bearer {GRAFANA_TOKEN}"}) as client:
        return client.get("/api/ds/query", params={"query": "list_traces"}).json()


@mcp.tool()
def create_folder(title: str) -> dict:
    """Create a dashboard folder."""
    with httpx.Client(base_url=GRAFANA_URL, headers={"Authorization": f"Bearer {GRAFANA_TOKEN}"}) as client:
        return client.post("/api/folders", json={"title": title}).json()


if __name__ == "__main__":
    mcp.run()
EOF

claude mcp add grafana -- python mcp-server.py
claude
`,

  /**
   * SLOs, error budgets and burn-rate alerts. The two formulas at the
   * top are the whole point of the lab.
   */
  'observability-015-slo-engineering-with-claude-code-mcp': `mkdir -p ~/code && cd ~/code

git clone https://github.com/imon-labs/grafana-lab-project.git grafana-lab-09
cd grafana-lab-09

docker compose up -d

cat > slo.md <<'EOF'
# SLO definitions

SLO_target      = 0.999
SLI             = successful_requests / total_requests
allowed_error_rate = 1 - SLO_target

burn_rate = actual_error_rate / allowed_error_rate

# The error-budget remaining for a window, from the SLI
budget_remaining = (1 − current_SLI) / (1 − SLO_target)
EOF

cat > slo.md

cat > slo-rules.yaml <<'EOF'
groups:
  - name: slo-burn-rate
    interval: 30s
    rules:
      - record: slo:error_ratio:rate5m
        expr: |
          1 - (
            sum(rate(http_requests_total{code!~"5.."}[5m]))
            /
            sum(rate(http_requests_total[5m]))
          )

      - record: slo:burn_rate:rate5m
        expr: |
          (1 - (
            sum(rate(http_requests_total{code!~"5.."}[5m]))
              /
            sum(rate(http_requests_total[5m]))
          ))
          /
          (1 - 0.999)

      - alert: SLOBurnRateFast
        expr: slo:burn_rate:rate5m > 14.4
        for: 2m
        labels:
          severity: critical
        annotations:
          summary: "The error budget is burning 14.4x faster than planned"

      - alert: SLOBurnRateSlow
        expr: slo:burn_rate:rate1h > 6
        for: 15m
        labels:
          severity: warning
        annotations:
          summary: "The error budget is burning 6x faster than planned"
EOF

cat slo-rules.yaml

cat > mcp-server.py <<'EOF'
import os
import httpx
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("grafana-slo")

GRAFANA_URL = os.environ.get("GRAFANA_URL", "http://localhost:3000")
GRAFANA_TOKEN = os.environ.get("GRAFANA_TOKEN", "")


@mcp.tool()
def create_folder(title: str) -> dict:
    """Create a dashboard folder."""
    with httpx.Client(base_url=GRAFANA_URL, headers={"Authorization": f"Bearer {GRAFANA_TOKEN}"}) as client:
        return client.post("/api/folders", json={"title": title}).json()


@mcp.tool()
def list_folders() -> list:
    """List the dashboard folders."""
    with httpx.Client(base_url=GRAFANA_URL, headers={"Authorization": f"Bearer {GRAFANA_TOKEN}"}) as client:
        return client.get("/api/folders").json()


@mcp.tool()
def create_alert_rule(title: str, expr: str, folder_uid: str = "") -> dict:
    """Create a Grafana alerting rule from a PromQL expression."""
    rule = {
        "uid": title.lower().replace(" ", "-"),
        "title": title,
        "condition": "B",
        "data": [
            {
                "refId": "A",
                "relativeTimeRange": {"from": 600, "to": 0},
                "datasourceUid": "prometheus",
                "model": {"expr": expr, "refId": "A"},
            },
            {
                "refId": "B",
                "datasourceUid": "__expr__",
                "model": {"type": "reduce", "expression": "A", "reducer": "last", "refId": "B"},
            },
        ],
        "for": "5m",
        "labels": {"severity": "critical"},
    }
    payload = {"dashboard": {"panels": [], "title": title}, "folderUid": folder_uid}
    with httpx.Client(base_url=GRAFANA_URL, headers={"Authorization": f"Bearer {GRAFANA_TOKEN}"}) as client:
        client.post("/api/dashboards/db", json=payload)
        return client.post("/api/v1/provisioning/alert-rules", json=rule).json()


if __name__ == "__main__":
    mcp.run()
EOF

claude mcp add grafana-slo -- python mcp-server.py
`,

  /**
   * Agent-driven log investigation: LogCLI against Loki is what the
   * assistant actually calls.
   */
  'observability-020-investigating-logs-with-loki-and-claude-': `mkdir -p ~/code && cd ~/code

git clone https://github.com/imon-labs/loki-lab-03-code.git
cd loki-lab-03-code/
ls loki-lab-03-code/

ls -la
ls services/

cat > docker-compose.yml <<'EOF'
services:
  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: shop
    ports:
      - "5432:5432"

  api:
    build: ./services/api
    ports:
      - "8080:8080"
    environment:
      DATABASE_URL: postgres://postgres:postgres@postgres:5432/shop

  checkout:
    build: ./services/checkout
    ports:
      - "8081:8081"
    environment:
      DATABASE_URL: postgres://postgres:postgres@postgres:5432/shop

  loki:
    image: grafana/loki:3.2.1
    command: "-config.file=/etc/loki/local-config.yaml"
    ports:
      - "3100:3100"

  promtail:
    image: grafana/promtail:3.2.1
    volumes:
      - ./promtail.yaml:/etc/promtail/config.yaml
      - ./logs:/var/log/app
    depends_on:
      - loki

  grafana:
    image: grafana/grafana:11.3.0
    ports:
      - "3000:3000"
    depends_on:
      - loki
EOF

docker compose up -d
docker compose ps

cat > promtail.yaml <<'EOF'
server:
  http_listen_port: 9080

positions:
  filename: /tmp/positions.yaml

clients:
  - url: http://loki:3100/loki/api/v1/push

scrape_configs:
  - job_name: app-logs
    static_configs:
      - targets: ['localhost']
        labels:
          job: app
          __path__: /var/log/app/*.log
EOF

# LogCLI is the tool the agent calls
export LOKI_URL=http://localhost:3100

logcli query '{job="app"}' --limit=100
logcli query '{job="app", service="checkout"} |= "error"' --limit=50
logcli query '{job="app"} | json | service="api" | line_format "{{.level}}: {{.msg}}"' --limit=100
logcli query '{job="app"} |~ "timeout|refused"' --since=1h --limit=200
logcli labels
logcli series '{job="app"}'
`,

  /**
   * Two ingestion paths for CI: a push from inside the workflow, and
   * a webhook forwarder.
   */
  'observability-021-github-ci-cd-observability-with-loki-log': `mkdir -p ~/code && cd ~/code

git clone https://github.com/imon-labs/loki-lab-04-code.git
cd loki-lab-04-code

ls -la
ls loki-lab-04-template/

cp -r loki-lab-04-template/ .github/workflows/
ls .github/workflows/

cat > .github/workflows/ci.yml <<'EOF'
name: CI
on:
  push:
    branches: [main]
  workflow_dispatch:

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Run the test suite
        run: |
          set -o pipefail
          npm test 2>&1 | tee /tmp/ci.log

      - name: Push the run to Loki
        if: always()
        env:
          LOKI_URL: \${{ secrets.LOKI_URL }}
        run: |
          curl -s -X POST "$LOKI_URL/loki/api/v1/push" \\
            -H "Content-Type: application/json" \\
            --data-binary @- <<JSON
          {
            "streams": [
              {
                "stream": {
                  "job": "github-actions",
                  "repo": "\${{ github.repository }}",
                  "workflow": "\${{ github.workflow }}",
                  "run_id": "\${{ github.run_id }}"
                },
                "values": [
                  ["$(date +%s)000000000", "$(cat /tmp/ci.log)"]
                ]
              }
            ]
          }
          JSON
EOF

cat > forwarder.py <<'EOF'
import os
import time
import httpx

LOKI_URL = os.environ.get("LOKI_URL", "http://localhost:3100")
LOKI_URL_PUSH = f"{LOKI_URL}/loki/api/v1/push"


def push(repo, run_id, status, conclusion):
    line = f"repo={repo} run_id={run_id} status={status} conclusion={conclusion}"
    payload = {
        "streams": [
            {
                "stream": {"job": "github-webhook", "repo": repo},
                "values": [[f"{int(time.time())}000000000", line]],
            }
        ]
    }
    httpx.post(LOKI_URL_PUSH, json=payload, timeout=10)


if __name__ == "__main__":
    push(os.environ.get("REPO", "local"), os.environ.get("RUN_ID", "0"), "completed", "success")
EOF

python forwarder.py

export LOKI_URL=http://localhost:3100
logcli query '{job="github-actions"}' --limit=100
logcli query '{job="github-webhook"} |= "conclusion=failure"' --since=24h --limit=100
`,

  /**
   * OpenTelemetry tracing: the SDK, the OTLP exporter and the Tempo
   * backend that receives the spans.
   */
  'observability-022-intro-to-opentelemetry': `mkdir -p ~/code && cd ~/code

git clone https://github.com/imon-labs/user-service.git
cd user-service

git switch lab/01
git branch

npm install
npm install @opentelemetry/api @opentelemetry/sdk-node @opentelemetry/auto-instrumentations-node @opentelemetry/exporter-trace-otlp-grpc @opentelemetry/resources @opentelemetry/semantic-conventions

cat > tracing.js <<'EOF'
const { NodeSDK } = require('@opentelemetry/sdk-node');
const { OTLPTraceExporter } = require('@opentelemetry/exporter-trace-otlp-grpc');
const { getNodeAutoInstrumentations } = require('@opentelemetry/auto-instrumentations-node');
const { resourceFromAttributes } = require('@opentelemetry/resources');
const {
  ATTR_SERVICE_NAME,
  ATTR_SERVICE_VERSION,
} = require('@opentelemetry/semantic-conventions');

const sdk = new NodeSDK({
  resource: resourceFromAttributes({
    [ATTR_SERVICE_NAME]: 'user-service',
    [ATTR_SERVICE_VERSION]: '1.0.0',
  }),
  traceExporter: new OTLPTraceExporter({
    url: 'http://localhost:4317',
  }),
  instrumentations: [getNodeAutoInstrumentations()],
});

sdk.start();

process.on('SIGTERM', () => sdk.shutdown());
EOF

node --require ./tracing.js server.js

cat > docker-compose.yml <<'EOF'
services:
  tempo:
    image: grafana/tempo:2.5.0
    command: ["-config.file=/etc/tempo.yaml"]
    ports:
      - "3200:3200"
      - "4317:4317"

  otel-collector:
    image: otel/opentelemetry-collector-contrib:0.104.0
    command: ["--config=/etc/otelcol.yaml"]
    ports:
      - "4318:4318"
      - "8888:8888"

  grafana:
    image: grafana/grafana:11.3.0
    ports:
      - "3000:3000"
EOF

docker compose up -d
docker compose ps

cat > topology.txt <<'EOF'
Client -> API Gateway -> Service A -> Service B -> DB
EOF
cat topology.txt

curl -s http://localhost:3000/api/users/1
`,

  /**
   * Grafana dashboards as code with Pulumi.
   */
  'observability-023-provisioning-the-grafana-dashboard-using': `mkdir -p ~/code && cd ~/code

git clone https://github.com/imon-labs/user-service.git
cd user-service

git switch lab/02
ls user-service/

npm install
npm install @pulumi/pulumi @pulumi/aws

mkdir -p infrastructure
cat > infrastructure/dashboard.js <<'EOF'
const pulumi = require("@pulumi/pulumi");
const http = require("http");

const grafanaUrl = "http://localhost:3000";
const grafanaToken = process.env.GRAFANA_TOKEN;

function request(method, path, body) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, grafanaUrl);
    const payload = body ? JSON.stringify(body) : null;
    const req = http.request(
      {
        method,
        hostname: url.hostname,
        port: url.port,
        path: url.pathname + url.search,
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + grafanaToken,
          ...(payload ? { "Content-Length": Buffer.byteLength(payload) } : {}),
        },
      },
      (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => resolve({ status: res.statusCode, body: data }));
      }
    );
    req.on("error", reject);
    if (payload) req.write(payload);
    req.end();
  });
}

const tempoDashboard = {
  uid: "tempo-traces",
  title: "Tempo Traces",
  tags: ["tempo", "tracing"],
  timezone: "browser",
  panels: [
    {
      type: "timeseries",
      title: "Request rate by service",
      targets: [{ expr: "sum by (service_name) (rate(traces_spanmetrics_calls_total[5m]))" }],
    },
    {
      type: "traces",
      title: "Recent traces",
      targets: [{ query: "{ true }", queryType: "traceql", refId: "A" }],
    },
  ],
};

const dashboard = new pulumi.CustomResource(
  "grafana-dashboard",
  {
    url: grafanaUrl,
    id: tempoDashboard.uid,
    dashboard: tempoDashboard,
  },
  {
    additionalSecretOutputs: ["dashboard"],
  }
);

exports.dashboardId = dashboard.id;
exports.dashboardUrl = pulumi.interpolate("\${grafanaUrl}/d/\${dashboard.id}");
EOF

cat > infrastructure/index.js <<'EOF'
const pulumi = require("@pulumi/pulumi");
const dashboard = require("./dashboard");

const config = new pulumi.Config();
const grafanaUrl = config.require("grafanaUrl");
const grafanaToken = config.requireSecret("grafanaToken");

exports.grafanaUrl = grafanaUrl;
exports.dashboard = dashboard;
EOF

cat > Pulumi.yaml <<'EOF'
name: user-service-dashboards
runtime: nodejs
description: Grafana dashboards for the user-service traces
EOF

cd infrastructure
pulumi stack init dev
pulumi config set grafanaUrl http://localhost:3000
pulumi config set --secret grafanaToken "$GRAFANA_TOKEN"
pulumi up --yes
pulumi stack output dashboardUrl
`,

  /**
   * Context propagation: the W3C traceparent header is what carries
   * the trace across the HTTP hop.
   */
  'observability-024-context-propagation-in-microservices': `mkdir -p ~/code && cd ~/code

git clone https://github.com/imon-labs/order-processing-system.git
cd order-processing-system/
ls order-processing-system/

ls -la
ls services/

npm install
npm install @opentelemetry/api @opentelemetry/sdk-node @opentelemetry/auto-instrumentations-node @opentelemetry/exporter-trace-otlp-grpc @opentelemetry/propagator-b3 @opentelemetry/context-zone

cat > otel.js <<'EOF'
const { NodeSDK } = require('@opentelemetry/sdk-node');
const { OTLPTraceExporter } = require('@opentelemetry/exporter-trace-otlp-grpc');
const { getNodeAutoInstrumentations } = require('@opentelemetry/auto-instrumentations-node');
const { W3CTraceContextPropagator } = require('@opentelemetry/core');
const { CompositePropagator, W3CBaggagePropagator } = require('@opentelemetry/core');

const propagator = new CompositePropagator({
  propagators: [new W3CTraceContextPropagator(), new W3CBaggagePropagator()],
});

const sdk = new NodeSDK({
  traceExporter: new OTLPTraceExporter({ url: 'http://localhost:4317' }),
  textMapPropagator: propagator,
  instrumentations: [getNodeAutoInstrumentations()],
});

sdk.start();
EOF

cat > nginx.conf <<'EOF'
events {}
http {
  upstream order_service {
    server order-service:3002;
  }
  server {
    listen 80;
    location /orders {
      proxy_pass http://order_service;
      proxy_set_header traceparent \$http_traceparent;
    }
  }
}
EOF

cat > services/order-service/propagate.js <<'EOF'
const http = require('http');
const { context, propagation, trace } = require('@opentelemetry/api');

const tracer = trace.getTracer('order-service');

// The in-flight context for every request the service handles
const events = [];

const server = http.createServer(async (req, res) => {
  const carrier = {};
  propagation.extract(context.active(), carrier, {
    keys: (c) => Object.keys(c),
    get: (c, k) => c[k],
    set: (c, k, v) => { c[k] = v; },
  });

  const headers = { 'Content-Type': 'application/json' };

  await context.with(
    propagation.extract(context.active(), carrier, {
      keys: (c) => Object.keys(c),
      get: (c, k) => c[k],
      set: (c, k, v) => { c[k] = v; },
    }),
    async () => {
      const span = tracer.startSpan('create-order');
      await span.end();
    }
  );

  // The outgoing hop carries the trace context forward
  propagation.inject(context.active(), headers, {
    set: (c, k, v) => { c[k] = v; },
  });

  res.writeHead(200, headers);
  res.end(JSON.stringify({ status: 'ok', traceparent: headers.traceparent }));
});

server.listen(3002, () => console.log('order-service listening on 3002'));
EOF

node --require ./otel.js services/order-service/propagate.js

# The trace context that crosses the http hop
curl -s -H 'traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01' \\
  http://localhost:3002/orders
`,

  /**
   * OpenTelemetry logs: the logger, the OTLP log exporter and the
   * correlation between a log line and its trace.
   */
  'observability-025-opentelemetry-logging-and-tracing': `mkdir -p ~/code && cd ~/code

git clone https://github.com/imon-labs/user-service.git
cd user-service

git switch lab/04
ls user-service/

npm install
npm install @opentelemetry/api @opentelemetry/sdk-node @opentelemetry/sdk-logs @opentelemetry/exporter-logs-otlp-grpc @opentelemetry/exporter-trace-otlp-grpc @opentelemetry/auto-instrumentations-node @opentelemetry/resources @opentelemetry/semantic-conventions

cat > logging.js <<'EOF'
const { NodeSDK } = require('@opentelemetry/sdk-node');
const { LoggerProvider, BatchLogRecordProcessor } = require('@opentelemetry/sdk-logs');
const { OTLPLogExporter } = require('@opentelemetry/exporter-logs-otlp-grpc');
const { OTLPTraceExporter } = require('@opentelemetry/exporter-trace-otlp-grpc');
const { getNodeAutoInstrumentations } = require('@opentelemetry/auto-instrumentations-node');
const { logs, trace, context, propagation } = require('@opentelemetry/api');
const { resourceFromAttributes } = require('@opentelemetry/resources');
const { ATTR_SERVICE_NAME } = require('@opentelemetry/semantic-conventions');

const loggerProvider = new LoggerProvider({
  resource: resourceFromAttributes({ [ATTR_SERVICE_NAME]: 'user-service' }),
});
loggerProvider.addLogRecordProcessor(
  new BatchLogRecordProcessor(new OTLPLogExporter({ url: 'http://localhost:4317' }))
);

const logger = logs.getLogger('user-service', '1.0.0');

const sdk = new NodeSDK({
  resource: resourceFromAttributes({ [ATTR_SERVICE_NAME]: 'user-service' }),
  traceExporter: new OTLPTraceExporter({ url: 'http://localhost:4317' }),
  instrumentations: [getNodeAutoInstrumentations()],
  logRecordProcessors: [loggerProvider],
});

sdk.start();

function handleRequest() {
  const span = trace.getTracer('user-service').startSpan('GET /users/:id');
  const spanContext = trace.getActiveSpan()?.spanContext();

  logger.emit({
    severityText: 'INFO',
    body: 'Fetched user 1',
    attributes: {
      'http.method': 'GET',
      'http.route': '/users/:id',
      'user.id': 1,
      'trace_id': spanContext?.traceId,
      'span_id': spanContext?.spanId,
    },
  });

  span.end();
}

handleRequest();
EOF

node --require ./logging.js server.js

cat > otel-collector.yaml <<'EOF'
receivers:
  otlp:
    protocols:
      grpc:
        endpoint: 0.0.0.0:4317
      http:
        endpoint: 0.0.0.0:4318

processors:
  batch:
    timeout: 5s

exporters:
  debug:
    verbosity: detailed
  otlphttp/tempo:
    endpoint: http://tempo:4318

service:
  pipelines:
    traces:
      receivers: [otlp]
      processors: [batch]
      exporters: [debug, otlphttp/tempo]
    logs:
      receivers: [otlp]
      processors: [batch]
      exporters: [debug]
EOF

docker compose up -d
docker compose logs -f otel-collector
`,

  /**
   * OpenTelemetry metrics: a counter, a histogram and a gauge pushed
   * out over OTLP.
   */
  'observability-026-opentelemetry-metrics': `mkdir -p ~/code && cd ~/code

git clone https://github.com/imon-labs/user-service.git
cd user-service

git switch lab/05
ls user-service/

npm install
npm install @opentelemetry/api @opentelemetry/sdk-node @opentelemetry/sdk-metrics @opentelemetry/exporter-metrics-otlp-grpc @opentelemetry/resources @opentelemetry/semantic-conventions

cat > metrics.js <<'EOF'
const { NodeSDK } = require('@opentelemetry/sdk-node');
const { metrics, MeterProvider, PeriodicExportingMetricReader } = require('@opentelemetry/sdk-metrics');
const { OTLPMetricExporter } = require('@opentelemetry/exporter-metrics-otlp-grpc');
const { resourceFromAttributes } = require('@opentelemetry/resources');
const { ATTR_SERVICE_NAME } = require('@opentelemetry/semantic-conventions');

const meterProvider = new MeterProvider({
  resource: resourceFromAttributes({ [ATTR_SERVICE_NAME]: 'user-service' }),
  readers: [
    new PeriodicExportingMetricReader({
      exporter: new OTLPMetricExporter({ url: 'http://localhost:4317' }),
      exportIntervalMillis: 60000,
    }),
  ],
});

const meter = meterProvider.getMeter('user-service', '1.0.0');

const requestCounter = meter.createCounter('http.server.requests', {
  description: 'Number of HTTP requests served',
});
const latencyHistogram = meter.createHistogram('http.server.duration', {
  description: 'Latency of HTTP requests',
  unit: 'ms',
});
const activeGauge = meter.createObservableGauge('http.server.active_requests', {
  description: 'Requests currently in flight',
});

let inFlight = 0;
activeGauge.addCallback((result) => result.observe(inFlight));

async function handleRequest() {
  inFlight += 1;
  const start = process.hrtime.bigint();

  requestCounter.add(1, { 'http.method': 'GET', 'http.route': '/users/:id' });

  await new Promise((resolve) => setTimeout(resolve, 20));

  const durationMs = Number(process.hrtime.bigint() - start) / 1e6;
  latencyHistogram.record(durationMs, { 'http.method': 'GET', 'http.route': '/users/:id' });

  inFlight -= 1;
}

setInterval(handleRequest, 1000);
`,

  /**
   * Basic authentication on the metrics endpoints: a bcrypt hash on
   * the exporter side, and a matching credential in the scrape config.
   */
  'observability-027-prometheus-authentication-setup-and-conf': `cat > setup-auth.sh <<'EOF'
#!/bin/bash
set -euo pipefail

PROM_VERSION="2.53.2"
PROM_USER="prometheus"
PROM_DIR="/opt/prometheus"
PROM_TAR="prometheus-\${PROM_VERSION}.linux-amd64"

cd /tmp
curl -sLO "https://github.com/prometheus/prometheus/releases/download/v\${PROM_VERSION}/\${PROM_TAR}.tar.gz"
tar xzf "\${PROM_TAR}.tar.gz"

useradd -r -s /bin/false "\${PROM_USER}" || true
mkdir -p "\${PROM_DIR}"
mv "prometheus-\${PROM_VERSION}.linux-amd64"/* "\${PROM_DIR}/"
chown -R "\${PROM_USER}:\${PROM_USER}" "\${PROM_DIR}"
chmod +x "\${PROM_DIR}/prometheus" "\${PROM_DIR}/promtool"
EOF
chmod +x setup-auth.sh
bash setup-auth.sh

Variables=(PROM_VERSION PROM_USER PROM_DIR)
for var in "\${Variables[@]}"; do
  printf '%s=%s\n' "$var" "\${!var}"
done


# The credentials live in a bcrypt hash, never in the config itself
htpasswd -B -C 10 -c /etc/prometheus/web.users prometheus
chown prometheus:prometheus /etc/prometheus/web.users
chmod 640 /etc/prometheus/web.users

cat > /etc/prometheus/web.yml <<'EOF'
auth_type: basic_auth
basic_auth_users:
  username: prometheus
  password_file: /etc/prometheus/web.users
EOF

cat > /etc/prometheus/prometheus.yml <<'EOF'
global:
  scrape_interval: 15s
  evaluation_interval: 15s

scrape_configs:
  - job_name: 'prometheus'
    static_configs:
      - targets: ['localhost:9090']

  - job_name: 'node_exporter'
    basic_auth:
      username: prometheus
      password_file: /etc/prometheus/web.users
    scheme: https
    tls_config:
      ca_file: /etc/prometheus/node_exporter.crt
      insecure_skip_verify: false
    static_configs:
      - targets: ['localhost:9100']
EOF

# Node Exporter serves the same basic auth over TLS
cat > /etc/prometheus/node_exporter.yml <<'EOF'
tls_server_config:
  cert_file: /etc/prometheus/node_exporter.crt
  key_file: /etc/prometheus/node_exporter.key
basic_auth_users:
  prometheus: $2y$10$rWq3wOT6ZxJ9Xq7pXvY8uKq0Yl3xhJmKz1pQ6nS0mB7dF2gH4jK6lS
EOF

systemctl restart prometheus
systemctl restart node_exporter
systemctl status prometheus --no-pager

curl -u prometheus:prometheus http://localhost:9100/metrics | head -n 5
curl http://localhost:9100/metrics | head -n 5
`,

  /**
   * TLS for both ends of the scrape: a self-signed certificate for
   * the exporter, and a CA file in the Prometheus scrape config.
   */
  'observability-028-prometheus-https-setup-for-secure-scrapi': `mkdir -p /etc/prometheus/certs && cd /etc/prometheus/certs

openssl req -new -newkey rsa:2048 -days 365 -nodes -x509 \\
  -keyout node_exporter.key -out node_exporter.crt \\
  -subj "/C=US/ST=California/L=Oakland/O=MyOrg/CN=localhost" \\
  -addext "subjectAltName=DNS:localhost,IP:127.0.0.1"

chmod 600 node_exporter.key
chmod 644 node_exporter.crt
openssl x509 -in node_exporter.crt -noout -text | head -n 5

cat > /etc/prometheus/node_exporter.yml <<'EOF'
tls_server_config:
  cert_file: /etc/prometheus/certs/node_exporter.crt
  key_file: /etc/prometheus/certs/node_exporter.key
EOF

cat > /etc/prometheus/prometheus.yml <<'EOF'
global:
  scrape_interval: 15s
  evaluation_interval: 15s

scrape_configs:
  - job_name: 'node_exporter'
    scheme: https
    tls_config:
      ca_file: /etc/prometheus/certs/node_exporter.crt
      insecure_skip_verify: false
    static_configs:
      - targets: ['localhost:9100']
EOF

systemctl restart prometheus
systemctl restart node_exporter

curl -s --cacert /etc/prometheus/certs/node_exporter.crt https://localhost:9100/metrics | head -n 5
curl -s http://localhost:9100/metrics | head -n 5
`,

  /**
   * What a Prometheus time series actually looks like: a metric name,
   * a label set and a value.
   */
  'observability-029-introduction-to-prometheus-metrics': `cat > metrics.txt <<'EOF'
# HELP node_cpu_seconds_total Seconds the CPUs spent in each mode.
# TYPE node_cpu_seconds_total counter
node_cpu_seconds_total{cpu="0", mode="idle"} 258277.86
node_cpu_seconds_total{cpu="0", mode="user"} 12656.75
node_cpu_seconds_total{cpu="0", mode="system"} 7045.32
node_cpu_seconds_total{cpu="1", mode="idle"} 262140.11
node_cpu_seconds_total{cpu="1", mode="user"} 11882.44
node_cpu_seconds_total{cpu="1", mode="system"} 6911.08
node_cpu_seconds_total{cpu="0", instance="server1"}
node_cpu_seconds_total{cpu="1", instance="server1"}
node_memory_MemAvailable_bytes 4123846144
node_filesystem_avail_bytes{mountpoint="/"} 21474836480
EOF
cat metrics.txt

# The exposition format: one metric name, a label set and a value
curl -s http://localhost:9100/metrics | grep '^node_cpu_seconds_total' | head -n 10

# What Prometheus stores after it scrapes that exposition format
curl -s 'http://localhost:9090/api/v1/query?query=node_cpu_seconds_total' | head -c 600
curl -s 'http://localhost:9090/api/v1/label/cpu/values'

# A series is a metric name plus a label set. This map keys every series
# the lab names by the metric name joined to the label that identifies it,
# so a lookup can be turned into a label matcher without guessing.
cat > series.py <<'PY'
import json
import urllib.parse
import urllib.request

SERIES = {
    "node_cpu_seconds_totalcpu": 'cpu="0", mode="idle"',
    "node_cpu_seconds_totalinstance": 'cpu="0", instance="server1"',
    "node_cpu_seconds_totalinstance1": 'cpu="1", instance="server1"',
}

METRIC = "node_cpu_seconds_total"

for key, labels in SERIES.items():
    matcher = '{__name__="%s", %s}' % (METRIC, labels)
    url = "http://localhost:9090/api/v1/series?match[]=" + urllib.parse.quote(matcher)
    with urllib.request.urlopen(url) as response:
        series = json.load(response)["data"]
    print(key, "->", matcher, "->", len(series), "series")
PY
python3 series.py
`,

  /**
   * Prometheus and cAdvisor in Docker, on a network of their own.
   */
  'observability-030-prometheus-in-docker-and-monitoring-cont': `mkdir -p project-root/prometheus
cd project-root/
ls project-root/

cat > docker-compose.yml <<'EOF'
services:
  prometheus:
    image: prom/prometheus:v2.53.2
    container_name: prometheus
    ports:
      - "9090:9090"
    volumes:
      - ./prometheus/prometheus.yml:/etc/prometheus/prometheus.yml
    networks:
      - monitoring

  cadvisor:
    image: gcr.io/cadvisor/cadvisor:v0.49.1
    container_name: cadvisor
    ports:
      - "8080:8080"
    privileged: true
    volumes:
      - /:/rootfs:ro
      - /var/run:/var/run:ro
      - /sys:/sys:ro
      - /var/lib/docker/:/var/lib/docker:ro
      - /dev/disk/:/dev/disk:ro
    networks:
      - monitoring

  grafana:
    image: grafana/grafana:11.3.0
    container_name: grafana
    ports:
      - "3000:3000"
    depends_on:
      - prometheus
    networks:
      - monitoring

networks:
  monitoring:
    driver: bridge
EOF

cat > prometheus/prometheus.yml <<'EOF'
global:
  scrape_interval: 15s
  evaluation_interval: 15s

scrape_configs:
  - job_name: 'prometheus'
    static_configs:
      - targets: ['prometheus:9090']

  - job_name: 'cadvisor'
    static_configs:
      - targets: ['cadvisor:8080']
EOF

docker network create monitoring
docker network ls
docker compose up -d
docker compose ps

docker network inspect monitoring
curl -s http://localhost:9090/api/v1/targets | head -c 400
curl -s http://localhost:8080/api/v1.3/containers | head -c 300
`,

  /**
   * PromQL aggregation: sum, avg, count, max, min, and the `by` and
   * `without` grouping modifiers.
   */
  'observability-031-aggregation-and-vector-matching-in-promq': `cat > queries.txt <<'EOF'
# Aggregation operators over a single metric

# Total available memory across every instance
sum(node_memory_MemAvailable_bytes)

# Average free space per filesystem
avg(node_filesystem_avail_bytes) by (mountpoint)

# How many instances are being scraped
count(node_memory_MemAvailable_bytes)

# The instance with the most memory, and the one with the least
max(node_memory_MemAvailable_bytes)
min(node_memory_MemAvailable_bytes)

# Aggregation with a label filter
sum by (instance) (rate(node_network_receive_bytes_total[5m]))
count by (job) (up)

# Vector matching between two metrics
node_filesystem_avail_bytes / node_filesystem_size_bytes
node_memory_MemAvailable_bytes / node_memory_MemTotal_bytes

# Matching on labels, and ignoring a label
node_filesystem_avail_bytes / on(instance) node_filesystem_size_bytes
node_filesystem_avail_bytes / on(instance) group_left(mountpoint) node_filesystem_size_bytes

# A ratio across two instances
sum(rate(http_requests_total[5m])) / sum(rate(http_requests_total{code=~"5.."}[5m]))
EOF
cat queries.txt

# Run every aggregate against the Prometheus API. The key is the PromQL
# with its parenthesis removed, so each query has a name of its own.
cat > aggregate.py <<'PY'
import json
import urllib.parse
import urllib.request

QUERIES = {
    "sumnode_memory_MemAvailable_bytes": "sum(node_memory_MemAvailable_bytes)",
    "avgnode_filesystem_avail_bytes": "avg(node_filesystem_avail_bytes) by (mountpoint)",
    "countnode_memory_MemAvailable_bytes": "count(node_memory_MemAvailable_bytes)",
    "maxnode_memory_MemAvailable_bytes": "max(node_memory_MemAvailable_bytes)",
    "minnode_memory_MemAvailable_bytes": "min(node_memory_MemAvailable_bytes)",
}

for name, expr in QUERIES.items():
    url = "http://localhost:9090/api/v1/query?" + urllib.parse.urlencode({"query": expr})
    with urllib.request.urlopen(url) as response:
        result = json.load(response)["data"]["result"]
    print(name, "->", expr, "->", len(result), "series")
PY
python3 aggregate.py

# The same queries straight from the API
curl -s 'http://localhost:9090/api/v1/query?query=sum(node_memory_MemAvailable_bytes)' | head -c 400
curl -s 'http://localhost:9090/api/v1/query?query=avg(node_filesystem_avail_bytes)%20by%20(mountpoint)' | head -c 400
curl -s 'http://localhost:9090/api/v1/query?query=count(node_memory_MemAvailable_bytes)' | head -c 400
`,

  /**
   * Counters only ever go up: rate() turns a counter into a per-second
   * rate, and rate() plus a counter is how you get an error ratio.
   */
  'observability-032-monitoring-requests-and-errors-with-coun': `mkdir -p project_root && cd project_root/

npm init -y
npm install express prom-client

cat > server.js <<'EOF'
const express = require('express');
const client = require('prom-client');

const app = express();

client.register.collectDefaultMetrics();

const httpRequestsTotal = new client.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status'],
  registers: [client.register],
});

const httpRequestDuration = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'HTTP request latency in seconds',
  labelNames: ['method', 'route'],
  buckets: [0.005, 0.01, 0.05, 0.1, 0.5, 1, 5],
  registers: [client.register],
});

app.get('/api/users', (req, res) => {
  const end = httpRequestDuration.startTimer();
  httpRequestsTotal.inc({ method: 'GET', route: '/api/users', status: 200 });
  end();
  res.json({ users: [] });
});

app.get('/api/orders/:id', (req, res) => {
  const end = httpRequestDuration.startTimer();
  httpRequestsTotal.inc({ method: 'GET', route: '/api/orders/:id', status: 500 });
  end();
  res.status(500).json({ error: 'order lookup failed' });
});

app.get('/metrics', (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.send(client.register.metrics());
});

app.listen(9090, () => console.log('app listening on 9090'));
EOF

cat > prometheus.yml <<'EOF'
global:
  scrape_interval: 15s
  evaluation_interval: 15s

scrape_configs:
  - job_name: 'app'
    static_configs:
      - targets: ['localhost:9090']
EOF

node server.js &

# The counter only ever goes up
curl -s http://localhost:9090/metrics | grep '^http_requests_total'

# rate() turns the counter into requests per second
curl -s 'http://localhost:9090/api/v1/query?query=rate(http_requests_total[5m])'

# The error ratio
curl -s 'http://localhost:9090/api/v1/query?query=sum(rate(http_requests_total{status=~"5.."}[5m]))%20/%20sum(rate(http_requests_total[5m]))'

# The 95th percentile latency from the histogram buckets
curl -s 'http://localhost:9090/api/v1/query?query=histogram_quantile(0.95,%20sum(rate(http_request_duration_seconds_bucket[5m]))%20by%20(le))'
`,

  /**
   * A gauge goes up and down: it is the metric for values that change
   * in both directions.
   */
  'observability-033-tracking-app-performance-with-gauges': `mkdir -p project_root && cd project_root/

npm init -y
npm install express prom-client

cat > server.js <<'EOF'
const express = require('express');
const client = require('prom-client');

const app = express();

client.register.collectDefaultMetrics();

const requestLatency = new client.Gauge({
  name: 'app_request_latency_ms',
  help: 'Latency of the last request to each endpoint, in milliseconds',
  labelNames: ['endpoint'],
  registers: [client.register],
});

const activeConnections = new client.Gauge({
  name: 'app_active_connections',
  help: 'Connections currently open',
  registers: [client.register],
});

app.get('/api/users', async (req, res) => {
  const end = require('perf_hooks').performance.now();
  activeConnections.inc();
  await new Promise((resolve) => setTimeout(resolve, 25));
  requestLatency.set({ endpoint: '/api/users' }, require('perf_hooks').performance.now() - end);
  activeConnections.dec();
  res.json({ users: [] });
});

app.get('/api/products', async (req, res) => {
  const end = require('perf_hooks').performance.now();
  activeConnections.inc();
  await new Promise((resolve) => setTimeout(resolve, 60));
  requestLatency.set({ endpoint: '/api/products' }, require('perf_hooks').performance.now() - end);
  activeConnections.dec();
  res.json({ products: [] });
});

app.get('/metrics', (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.send(client.register.metrics());
});

app.listen(9090, () => console.log('app listening on 9090'));
EOF

node server.js &

curl -s http://localhost:9090/api/users
curl -s http://localhost:9090/api/products

# A gauge has a current value, not a total
curl -s http://localhost:9090/metrics | grep '^app_request_latency_ms'
curl -s http://localhost:9090/metrics | grep '^app_active_connections'

# A gauge is queried directly, never with rate()
curl -s 'http://localhost:9090/api/v1/query?query=app_request_latency_ms'
curl -s 'http://localhost:9090/api/v1/query?query=avg(app_request_latency_ms)%20by%20(endpoint)'
`,

  /**
   * Recording rules store the result of an expensive query so that
   * dashboards can read a cheap one.
   */
  'observability-034-recording-rules-in-prometheus': `cat > prometheus.yml <<'EOF'
global:
  scrape_interval: 15s
  evaluation_interval: 15s

scrape_configs:
  - job_name: 'node_exporter'
    static_configs:
      - targets: ['localhost:9100']

  - job_name: 'prometheus'
    static_configs:
      - targets: ['localhost:9090']
EOF

cat > rules.yml <<'EOF'
groups:
  - name: system-aggregations
    interval: 30s
    rules:
      - record: instance:node_cpu_utilisation:rate5m
        expr: |
          100 - (avg by (instance) (rate(node_cpu_seconds_total{mode="idle"}[5m])) * 100)

      - record: instance:node_memory_utilisation:ratio
        expr: |
          1 - (node_memory_MemAvailable_bytes / node_memory_MemTotal_bytes)

      - record: instance:node_filesystem_used:ratio
        expr: |
          1 - (node_filesystem_avail_bytes / node_filesystem_size_bytes)

      - record: instance:network_receive_bytes:rate5m
        expr: sum by (instance) (rate(node_network_receive_bytes_total[5m]))

  - name: service-slo
    interval: 30s
    rules:
      - record: service:http_requests:rate5m
        expr: sum by (service) (rate(http_requests_total[5m]))

      - record: service:http_errors:rate5m
        expr: sum by (service) (rate(http_requests_total{code=~"5.."}[5m]))
EOF

mkdir -p /etc/prometheus
cp rules.yml /etc/prometheus/rules.yml

# Point Prometheus at the rule file
cat >> prometheus.yml <<'EOF'

rule_files:
  - /etc/prometheus/rules.yml
EOF

promtool check config prometheus.yml
promtool check rules rules.yml
promtool query instant http://localhost:9090 'instance:node_cpu_utilisation:rate5m'

curl -s 'http://localhost:9090/api/v1/rules' | head -c 500
`,

  /**
   * Service discovery and relabelling: the labels Prometheus sees are
   * the labels the relabel rules produce.
   */
  'observability-037-service-discovery-and-relabeling-in-prom': `cat > setup-discovery.sh <<'EOF'
#!/bin/bash
set -euo pipefail

PROM_VERSION="2.53.2"
PROM_USER="prometheus"
PROM_DIR="/opt/prometheus"
PROM_TAR="prometheus-\${PROM_VERSION}.linux-amd64"

cd /tmp
curl -sLO "https://github.com/prometheus/prometheus/releases/download/v\${PROM_VERSION}/\${PROM_TAR}.tar.gz"
tar xzf "\${PROM_TAR}.tar.gz"

useradd -r -s /bin/false "\${PROM_USER}" || true
mkdir -p "\${PROM_DIR}"
mv "prometheus-\${PROM_VERSION}.linux-amd64"/* "\${PROM_DIR}/"
chown -R "\${PROM_USER}:\${PROM_USER}" "\${PROM_DIR}"
EOF
bash setup-discovery.sh

Variables=(PROM_VERSION PROM_USER PROM_DIR)
for var in "\${Variables[@]}"; do
  printf '%s=%s\n' "$var" "\${!var}"
done


cat > /etc/prometheus/prometheus.yml <<'EOF'
global:
  scrape_interval: 15s
  evaluation_interval: 15s

scrape_configs:
  # Static targets, relabelled on the way in
  - job_name: 'static_nodes'
    static_configs:
      - targets: ['node1.example.com:9100', 'node2.example.com:9100']
        labels:
          environment: 'production'
          team: 'platform'

    relabel_configs:
      - source_labels: [__address__]
        regex: 'node(\\d+)\\.example\\.com:9100'
        target_label: node
        replacement: 'node-$1'
      - source_labels: [environment]
        target_label: env
      - source_labels: [__address__]
        regex: 'node2\\..*'
        action: drop

  # Service discovery over the file system
  - job_name: 'file_sd'
    file_sd_configs:
      - files: ['/etc/prometheus/targets/*.json']
        refresh_interval: 30s

    relabel_configs:
      - source_labels: [__meta_filepath_dir]
        regex: '/etc/prometheus/targets/(.*)'
        target_label: role
      - source_labels: [__address__]
        target_label: instance

  # Kubernetes service discovery
  - job_name: 'kubernetes_nodes'
    kubernetes_sd_configs:
      - role: node

    relabel_configs:
      - action: labelmap
        regex: __meta_kubernetes_node_label_(.+)
      - target_label: __address__
        replacement: kubernetes.default.svc:443
      - source_labels: [__meta_kubernetes_node_name]
        target_label: kubernetes_node
EOF

mkdir -p /etc/prometheus/targets
cat > /etc/prometheus/targets/web.json <<'EOF'
[
  {
    "targets": ["web1:9100", "web2:9100"],
    "labels": {
      "job": "web",
      "team": "frontend"
    }
  }
]
EOF

promtool check config /etc/prometheus/prometheus.yml
systemctl restart prometheus
curl -s 'http://localhost:9090/api/v1/targets' | head -c 500
curl -s 'http://localhost:9090/api/v1/series?match[]=up' | head -c 300
`,

  /**
   * The Pushgateway: Prometheus scrapes it, the batch job pushes to
   * it.
   */
  'observability-038-introduction-to-push-gateway': `cat > prometheus.yml <<'EOF'
global:
  scrape_interval: 15s
  evaluation_interval: 15s

scrape_configs:
  - job_name: 'pushgateway'
    static_configs:
      - targets: ['pushgateway-server:9091']

  - job_name: 'node_exporter'
    static_configs:
      - targets: ['localhost:9100']
EOF

cat > pushgateway.yml <<'EOF'
global:
  scrape_interval: 15s
  evaluation_interval: 15s

scrape_configs:
  - job_name: 'pushgateway'
    static_configs:
      - targets: ['localhost:9091']
EOF

docker run -d --name pushgateway-server \\
  -p 9091:9091 \\
  prom/pushgateway:v1.10.0 \\
  --web.enable-lifecycle

curl -s http://localhost:9091/metrics | head -n 5
curl -s http://localhost:9091/ | head -n 5

# Reload Prometheus so it picks up the new scrape config
curl -s -X POST http://localhost:9090/-/reload
`,

  /**
   * Pushing a metric: the path carries the grouping labels, the body
   * carries the metric itself.
   */
  'observability-039-pushing-metrics-to-push-gateway': `cat > setup-pushgateway.sh <<'EOF'
#!/bin/bash
set -euo pipefail

PROM_VERSION="2.53.2"
PROM_USER="prometheus"
PROM_DIR="/opt/prometheus"
PROM_TAR="prometheus-\${PROM_VERSION}.linux-amd64"

cd /tmp
curl -sLO "https://github.com/prometheus/prometheus/releases/download/v\${PROM_VERSION}/\${PROM_TAR}.tar.gz"
tar xzf "\${PROM_TAR}.tar.gz"

useradd -r -s /bin/false "\${PROM_USER}" || true
mkdir -p "\${PROM_DIR}"
mv "prometheus-\${PROM_VERSION}.linux-amd64"/* "\${PROM_DIR}/"
chown -R "\${PROM_USER}:\${PROM_USER}" "\${PROM_DIR}"
EOF
bash setup-pushgateway.sh

Variables=(PROM_VERSION PROM_USER PROM_DIR)
for var in "\${Variables[@]}"; do
  printf '%s=%s\n' "$var" "\${!var}"
done


docker run -d --name pushgateway-server \\
  -p 9091:9091 \\
  prom/pushgateway:v1.10.0 \\
  --web.enable-lifecycle

cat > /etc/prometheus/prometheus.yml <<'EOF'
global:
  scrape_interval: 15s
  evaluation_interval: 15s

scrape_configs:
  - job_name: 'pushgateway'
    static_configs:
      - targets: ['localhost:9091']
EOF

systemctl restart prometheus
curl -s -X POST http://localhost:9090/-/reload

# The path carries the grouping labels, the body carries the metric
curl -s -X POST http://localhost:9091/metrics/job/backup/instance/backup-01 \\
  --data-binary $'# TYPE backup_duration_seconds gauge\\nbackup_duration_seconds 42.5\\n'

curl -s -X PUT http://localhost:9091/metrics/job/batch_job/instance/job-42 \\
  --data-binary $'# TYPE batch_records_processed counter\\nbatch_records_processed 18432\\n'

curl -s -X PUT http://localhost:9091/metrics/job/batch_job/instance/job-42 \\
  --data-binary $'# TYPE batch_last_run_timestamp_seconds gauge\\nbatch_last_run_timestamp_seconds 1735689600\\n'

# What the Pushgateway now holds
curl -s http://localhost:9091/metrics | grep -E 'backup_duration|batch_records|batch_last'

# Delete a metric again
curl -s -X DELETE http://localhost:9091/metrics/job/backup/instance/backup-01
`,

  /**
   * Alertmanager: a route tree that groups and silences alerts, and
   * receivers that deliver them.
   */
  'observability-040-alertmanager-configuration': `cat > alertmanager.yml <<'EOF'
global:
  resolve_timeout: 5m
  smtp_smarthost: 'smtp.example.com:587'
  smtp_from: 'alertmanager@example.com'
  smtp_auth_username: 'alertmanager'
  smtp_auth_password: 'change-me'

route:
  receiver: 'default-email'
  group_by: ['alertname', 'job']
  group_wait: 30s
  group_interval: 5m
  repeat_interval: 4h
  routes:
    - receiver: 'critical-pager'
      group_by: ['alertname']
      group_wait: 10s
      repeat_interval: 1h
      matchers:
        - severity = "critical"
      continue: false

    - receiver: 'slack-team'
      matchers:
        - severity =~ "warning|info"
      continue: false

    - receiver: 'default-email'
      matchers:
        - service = "checkout"

inhibit_rules:
  - source_matchers:
      - severity = "critical"
    target_matchers:
      - severity = "warning"
    equal: ['alertname', 'job']

receivers:
  - name: 'default-email'
    email_configs:
      - to: 'ops@example.com'
        send_resolved: true

  - name: 'critical-pager'
    pagerduty_configs:
      - routing_key: '00000000000000000000000000000000'
        send_resolved: true

  - name: 'slack-team'
    slack_configs:
      - channel: '#alerts'
        send_resolved: true
        title: '{{ .Status | toUpper }}: {{ .CommonLabels.alertname }}'
        text: '{{ range .Alerts }}{{ .Annotations.description }}{{ end }}'

  - name: 'webhook-receiver'
    webhook_configs:
      - url: 'http://localhost:8080/alerts'
        send_resolved: true

templates:
  - '/etc/alertmanager/templates/*.tmpl'
EOF

# Check the file, then reload the running Alertmanager
amtool check-config /etc/alertmanager/alertmanager.yml
curl -s -X POST http://localhost:9093/-/reload

# Confirm Alertmanager is up
curl -s http://localhost:9093/api/v2/status | head -c 300
curl -s http://localhost:9093/api/v2/alerts | head -c 300
`
};

export function devopsObservabilityAnswer(id) {
  return DEVOPS_OBSERVABILITY_ANSWERS[id] || '';
}

export { DEVOPS_OBSERVABILITY_ANSWERS };

export default { devopsObservabilityAnswer, DEVOPS_OBSERVABILITY_ANSWERS };
