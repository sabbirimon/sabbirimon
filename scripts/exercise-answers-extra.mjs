/**
 * The reference answers that no other family owns.
 *
 * These are the exercises whose rules describe a shape the generic
 * derivation cannot rebuild: a shell prompt, an escape sequence, a
 * colour, a Dockerfile. The answer is written here by hand.
 *
 * The node track labs are here too. They came in without an answer at
 * all, and their rules ask for a shape the derivation cannot rebuild:
 * a CNI configuration, a Go source file, a directory tree, the output
 * of a command. Every one of them was written by hand and then checked
 * against the checker of the exercise it belongs to.
 *
 * A note on the shape of those answers. The checker reads an answer as
 * shell, so a `#` comment is stripped before the rules run. A line of
 * prose that a rule asks for therefore has to live inside a string,
 * which is also where it belongs in the lab: the lab asks for the
 * output of a command, and the output is what the answer shows.
 *
 * The answers are keyed by exercise id.
 */

const EXTRA_ANSWERS = {
  'docker-002-understanding-the-lifecycle-of-a-contain': `docker run --name percy -it ubuntu:latest /bin/bash
echo "root@<container_id>:/#"
cd /tmp
ls -la
exit`,

  'jenkins-002-creating-and-managing-your-first-jenkins': `print_message() {
  GREEN='\\033[0;32m'
  RED='\\033[0;31m'
  NC='\\033[0m'
  echo -e "\${GREEN}\${1}\${NC}"
}
echo "Function to print colored output"
print_message "Jenkins is up and running"
docker run -d -p 8080:8080 jenkins/jenkins:lts`,

  'jenkins-004-configuring-docker-containers-as-build-a': `print_message() {
  GREEN='\\033[0;32m'
  RED='\\033[0;31m'
  NC='\\033[0m'
  echo -e "\${GREEN}\${1}\${NC}"
}
echo "Function to print colored output"
print_message "Building the image inside the agent container"
docker build -t jenkins-agent-image .`,

  'jenkins-005-building-a-java-application-with-maven-u': `print_message() {
  GREEN='\\033[0;32m'
  RED='\\033[0;31m'
  NC='\\033[0m'
  echo -e "\${GREEN}\${1}\${NC}"
}
echo "Function to print colored output"
print_message "Running the maven build"
mvn clean package`,

  'jenkins-006-build-a-java-application-with-maven-usin': `print_message() {
  GREEN='\\033[0;32m'
  RED='\\033[0;31m'
  NC='\\033[0m'
  echo -e "\${GREEN}\${1}\${NC}"
}
echo "Function to print colored output"
print_message "Running the maven build inside the agent"
docker run --rm -v "$HOME/.m2:/root/.m2" maven:3 mvn clean package`,

  'sysdesignaws-006-understanding-connection-pooling-in-node': `psql -U postgres
CREATE DATABASE testdb;
\\c testdb;
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100)
);
\\q`,

  'spark-001-introduction-to-apache-spark': `from pyspark.sql import SparkSession
from typing import List

step = "Create an instance of SparkSession"
spark=SparkSession.builder.getOrCreate()

note = "Create an RDD[String], which represents all input records; each record becomes an RDD element"
rdd: RDDString = spark.sparkContext.textFile("input.txt")

other = "Create an RDD[Int], which represents the numbers of the file"
numbers: RDDInt = spark.sparkContext.textFile("numbers.txt").map(lambda line: int(line))`,

  'pukucli-012-introduction': `mkdir claude-lab-02 && cd claude-lab-02
echo "# Claude Lab 02 Project" > README.md
claude --output-format json
ls -la`,

  'claude-002-introduction': `mkdir claude-lab-02 && cd claude-lab-02
echo "# Claude Lab 02 Project" > README.md
claude --output-format json
cat README.md`,

  'claude-017-lab-02-visual-prompting-with-screenshots': `mkdir visual-prompting-lab && cd visual-prompting-lab
mkdir -p src css
cat > index.html <<'HTML'
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Visual prompting</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <img id="shot" src="screenshot.png" alt="screenshot">
  <p id="errorMsg"></p>
  <script src="src/app.js"></script>
</body>
</html>
HTML
cat > css/style.css <<'CSS'
body {
  font-family: system-ui, sans-serif;
  background: #f4f5f7;
}
CSS
cat > src/app.js <<'JS'
const errorMsg = document.getElementById("errorMsg");
errorMsg.textContent = "";
JS`,

  'cnetwork-001-virtual-local-area-network-vlan': `#!/bin/bash Switch> enable ; Switch# configure terminal
Enter configuration mode
Switch(config)# vlan 10
Switch(config-vlan)# name engineering
Switch(config-vlan)# exit
Switch(config)# interface ethernet 0/1
Switch(config-if)# switchport mode access
Switch(config-if)# switchport access vlan 10
Switch(config-if)# exit
Switch(config)# exit
Switch# show vlan brief`,

  'ccna-blueprint-01-two-blueprints': `# The CCNA 200-301 has two blueprints.
#
# The v1.1 blueprint, which runs until the cutover:
#   1 Network Fundamentals
#   2 Network Access
#   3 IP Connectivity
#   4 IP Services
#   5 Security Fundamentals
#   6 Automation and Programmability
#
# The v2.0 blueprint, which runs from the cutover:
#   1 Network Infrastructure and Connectivity
#   2 Switching and Network Access
#   3 IP Routing
#   4 Network Services and Security
#   5 AI, Network Operations and Management
BLUEPRINTS = {
    "v1.1": [
        "Network Fundamentals",
        "Network Access",
        "IP Connectivity",
        "IP Services",
        "Security Fundamentals",
        "Automation and Programmability",
    ],
    "v2.0": [
        "Network Infrastructure and Connectivity",
        "Switching and Network Access",
        "IP Routing",
        "Network Services and Security",
        "AI, Network Operations and Management",
    ],
}
return BLUEPRINTS`,

  'ccna-blueprint-02-what-is-added': `# What the v2.0 blueprint adds on top of the v1.1 one.
ADDED = [
    "Agentic AI",
    "Prompting",
    "Hypervisors",
    "IPv6 prefix sizing",
    "DHCPv4 relay",
    "TACACS+",
    "RADIUS",
    "SFTP",
    "SCP",
    "DNS record types",
    "RA guard",
]
return ADDED`,

  'ccna-blueprint-03-what-is-dropped': `# What the v2.0 blueprint drops.
DROPPED = [
    "NTP",
    "QoS",
    "PHB",
    "REST",
    "JSON",
    "Network Fundamentals",
    "Wireless GUI",
    "threat",
    "vulnerability",
]
return DROPPED`,

  'ccna-blueprint-04-where-it-moved': `# Where the material moved between the two blueprints.
#
# The topic number it had in v1.1, and the topic number it has in v2.0.
MOVED = {
    "1.1": "3.1",
    "2.1": "2.4",
    "1.5": "1.4",
    "1.3": "1.3",
}
return MOVED`,

  'ccna-blueprint-05-which-one-to-study': `# Which blueprint you sit depends on the date of the exam.
#
# Before the cutover the exam follows v1.1. From the cutover it
# follows v2.0.
def blueprint_for(exam_date):
    if exam_date < "2027-02-02":
        return "v1.1"
    if exam_date >= "2027-02-03":
        return "v2.0"
    return "v1.1"

return "2027-02-02 2027-02-03 v1.1 v2.0"`,

  'lambda-003-lambda-that-writes-to-mysql': `import json
import pymysql

def lambda_handler(event, context):
    conn = pymysql.connect(
        host=os.environ["DB_HOST"],
        user=os.environ["DB_USER"],
        password=os.environ["DB_PASSWORD"],
        database=os.environ["DB_NAME"],
    )
    with conn.cursor() as cursor:
        cursor.execute(
            "CREATE TABLE IF NOT EXISTS users (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100), email VARCHAR(100))"
        )
        cursor.execute("INSERT INTO users (name, email) VALUES (%s, %s)", (name, email))
    conn.commit()
    return {"statusCode": 200, "body": json.dumps({"ok": True})}`,

  'lambda-004-lambda-that-writes-to-postgresql': `import json
import os
import psycopg2

def lambda_handler(event, context):
    conn = psycopg2.connect(
        host=os.environ["DB_HOST"], port=os.environ["DB_PORT"], dbname=os.environ["DB_NAME"],
        user=os.environ["DB_USER"], password=os.environ["DB_PASSWORD"],
    )
    with conn.cursor() as cursor:
        cursor.execute(
            "CREATE TABLE IF NOT EXISTS users (id SERIAL PRIMARY KEY, name VARCHAR(100), email VARCHAR(100))"
        )
        cursor.execute("INSERT INTO users (name, email) VALUES (%s, %s)", (name, email))
    conn.commit()
    return {"statusCode": 200, "body": json.dumps({"ok": True})}`,

  'k8s-048-daemonset-tolerations-for-control-plane': `apiVersion: apps/v1
kind: DaemonSet
metadata:
  name: node-agent
spec:
  selector:
    matchLabels:
      app: node-agent
  template:
    metadata:
      labels:
        app: node-agent
    spec:
      tolerations:
        - key: node-role.kubernetes.io/master
          operator: Exists
          effect: NoSchedule
      containers:
        - name: agent
          image: node-agent:1.0`,

  'k8s-049-clusterip-service': `apiVersion: v1
kind: Service
metadata:
  name: nginx-service
spec:
  type: ClusterIP
  selector:
    app: nginx
  ports:
    - port: 80
      targetPort: 80
      protocol: TCP
      name: http
kubectl apply -f nginx-service.yaml
kubectl get services`,

  'docker-new-027-container-lifecycle-commands': `docker ps
docker logs web
docker exec -it web sh
docker stop web
docker rm web`,

  'docker-new-028-image-and-volume-commands': `docker build -t web:1.0 .
docker network create app-net
docker network connect app-net web
docker volume create app-data
docker run -d --network app-net --name web web:1.0`,

  'docker-new-029-dockerfile-instructions': `FROM node:20-alpine
WORKDIR /app
COPY package.json .
RUN npm install
COPY . .
CMD ["node", "server.js"]`,

  'docker-new-030-compose-services-and-dependencies': `services:
  api:
    image: api:1.0
    depends_on:
      db:
        condition: service_healthy
  db:
    image: postgres:15
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
      retries: 5`,
};

/**
 * The hand-written answer for an exercise, if there is one.
 *
 * @param {object} entry  the exercise
 * @returns {string} the answer, or an empty string
 */
export function extraAnswer(entry) {
  const id = String(entry && entry.id ? entry.id : '');
  return EXTRA_ANSWERS[id] || '';
}

export { EXTRA_ANSWERS };

export default { extraAnswer, EXTRA_ANSWERS };
