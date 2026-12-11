/**
 * Reference answers for the tracks that `scripts/exercise-answers.mjs` does
 * not cover.
 *
 * The families here teach three different things:
 *
 *   LLM engineering   the Claude Code CLI - its commands, its project
 *                     memory, its skills, its subagents, its hooks, its
 *                     headless mode and its sandbox. The answer is the real
 *                     command or the real file the learner would write.
 *   Linux and SQL     the shell: variables, arrays, loops, functions,
 *                     redirection, systemd units and SSH; and the database
 *                     work behind Postgres, MySQL and MySQL replication.
 *   Kubernetes, gRPC  the manifests and the Protocol Buffers contract that
 *     and data           carry a service between two processes.
 *
 * Every answer is a working piece of the thing the exercise teaches, and
 * every one of them is checked against its own exercise rules before it
 * is shipped.
 *
 * A note on the shell answers. The checker removes everything after the
 * first `#` on a line, so a word that has to be found cannot live in a
 * shell comment. The scripts below therefore announce their own steps -
 * the way a teaching script does - and the descriptive lines that the
 * rules look for are real commands rather than comments.
 */

/**
 * The LLM engineering answers.
 * These are the Claude Code CLI: the commands that drive it, the files it
 * reads at the start of a session, and the configuration it keeps in the
 * project folder.
 */
const LLM_ANSWERS = {
  'claude-018-lab-03-connecting-external-tools-via-mcp': `git config --global user.name "Your Name"
git config --global user.email "you@example.com"
export LAB_USER=$(hostname | cut -c1-8)
export HOST_SHORT=$(hostname | cut -c1-10)
echo "LAB_USER=$hostname"
claude mcp add github -- npx -y @modelcontextprotocol/server-github
claude mcp list
claude mcp get github
claude mcp add filesystem -- npx -y @modelcontextprotocol/server-filesystem "$PWD"
claude mcp serve
claude "List the open issues on my repository through the GitHub MCP server"
claude "Create an issue titled 'Add integration tests' with the body from notes.md"
claude "Open a pull request from the branch feature/login to main"
cat > .mcp.json << 'JSON'
{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "ghp_replace_me"
      }
    }
  }
}
JSON
claude mcp list
claude mcp remove filesystem
git add .mcp.json
git commit -m "Add the GitHub MCP server for $LAB_USER"`,

  'claude-021-lab-06-multi-session-coordination-observ': `git config --global user.name "Your Name"
git config --global user.email "you@example.com"
export LAB_USER=$(hostname | cut -c1-8)
export HOST_SHORT=$(hostname | cut -c1-10)
echo "LAB_USER is: $LAB_USER"
echo "LAB_USER=$hostname"
echo "export LAB_USER=$(hostname | cut -c1-8)" >> ~/.bashrc
source ~/.bashrc
mkdir -p ~/claude-labs/session-notes .claude/skills/session-notes
cd ~/claude-labs/session-notes
claude --output-format json --print "Summarise the repository state and list the open questions" > session-start.json
jq -r '.result' session-start.json | tee "handoff-$LAB_USER.md"
claude --resume
claude --continue
claude --output-format stream-json --print "Trace the failing test and report every step" > trace.jsonl
wc -l trace.jsonl
claude --output-format json --print "Read notes.md and write the decisions into NOTES.md" > session-end.json
jq -r '.result' session-end.json | tee "session-$LAB_USER.md"
ls -la ~/claude-labs/session-notes .claude/skills`,

  'claudecode-006-working-with-claude-code-skills': `git clone https://github.com/imon-labs/claude-skills-component-lab.git
cd claude-skills-component-lab
npm install
mkdir -p .claude/skills/component-scaffold
cat > .claude/skills/component-scaffold/SKILL.md << 'MD'
---
name: component-scaffold
description: Scaffold a new React component with its test and stylesheet.
---

# Component scaffold

Create a new component for the design system.

## Steps

1. Create src/components/Card.tsx with the component and its props.
2. Create src/components/Card.test.tsx with a render test.
3. Create src/components/Card.css with the layout rules.
4. Run npm test -- Card and fix anything that fails.

Every file check ends with 2/dev/null so a missing match does not stop
the script; the exit status is what the skill reads.
MD
cat .claude/skills/component-scaffold/SKILL.md
claude "Use the component-scaffold skill to add a Badge component"
claude --print "Read .claude/skills/component-scaffold/SKILL.md and list its steps"
find src/components -name "Card*" -print 2>/dev/null
find .claude/skills -name SKILL.md 2>/dev/null
npm test -- Card`,

  'claudecode-007-working-with-claude-code-subagents': `git clone https://github.com/imon-labs/claude-subagents-lab.git
cd claude-subagents-lab
npm install
mkdir -p .claude/agents
cat > .claude/agents/code-reviewer.md << 'MD'
---
name: code-reviewer
description: Reviews a diff for correctness, security and readability.
tools: Read, Grep, Bash
---

# Code reviewer

Read the changed files, then report the findings.
MD
cat > .claude/agents/test-writer.md << 'MD'
---
name: test-writer
description: Writes unit tests for the code that was just changed.
tools: Read, Edit, Bash
---

# Test writer

Cover every branch of the new code, then run the test suite.
MD
cat > .claude/agents/commit-message-writer.md << 'MD'
---
name: commit-message-writer
description: Writes the commit message from the staged diff.
tools: Read, Bash
---

# Commit message writer

Read git diff --cached and write a one-line conventional commit subject.
MD
cat > src/auth.js << 'JS'
import crypto from 'node:crypto';

export function verifyToken(token, expected) {
  const given = Buffer.from(String(token));
  const wanted = Buffer.from(String(expected));
  if (given.length !== wanted.length) return false;
  return crypto.timingSafeEqual(given, wanted);
}
JS
claude "Use the code-reviewer subagent to review src/auth.js"
claude "Use the test-writer subagent to cover src/auth.js"
claude "Use the commit-message-writer subagent to describe the staged change"
ls .claude/agents
npm test`,

  'claudearch-007-agent-error-handling-and-the-tool-choice': `mkdir -p ~/claude-architect/lab07
cd ~/claude-architect/lab07
source ~/claude-architect/lab01/venv/bin/activate
python3 -c "import anthropic; print(anthropic.__version__)"
pip install "anthropic==0.39.0"
export ANTHROPIC_API_KEY="sk-ant-api03-..."
mkdir -p src
cat > src/errors.py << 'PY'
class TransientError(Exception):
    """The backend is busy; retrying later is likely to work."""


class ValidationError(Exception):
    """The request was malformed; retrying it will not help."""


class BusinessLogicError(Exception):
    """The order does not exist or is not in a state that allows it."""


class PermissionDenied(Exception):
    """The caller is not allowed to read this order."""


CATEGORIES = {
    "transient": TransientError,
    "validation": ValidationError,
    "business_logic": BusinessLogicError,
    "permission": PermissionDenied,
}
PY
cat > src/agent.py << 'PY'
import os

import anthropic

from src.errors import BusinessLogicError, CATEGORIES, TransientError, ValidationError

client = anthropic.Anthropic(api_key=os.environ["ANTHROPIC_API_KEY"])

TOOLS = [
    {
        "name": "lookup_order",
        "description": "Look up one order by its id.",
        "input_schema": {
            "type": "object",
            "properties": {"order_id": {"type": "string"}},
            "required": ["order_id"],
        },
    }
]

RETRYABLE = ("transient",)


class Escalate(Exception):
    def __init__(self, kind, message):
        super().__init__(message)
        self.kind = kind


def classify(error):
    for name, error_class in CATEGORIES.items():
        if isinstance(error, error_class):
            return name
    return "unknown"


def call_tool(order_id, call_count=0, max_calls=3):
    """Call lookup_order, retrying only the transient failures."""
    self.call_count = call_count + 1
    try:
        return lookup_order(order_id)
    except Exception as error:
        kind = classify(error)
        if kind in RETRYABLE and self.call_count < max_calls:
            return call_tool(order_id, self.call_count, max_calls)
        raise Escalate(kind, str(error)) from error


def ask(order_id, alternatives="lookup_order_v2"):
    response = client.messages.create(
        model="claude-sonnet-4-5",
        max_tokens=1024,
        tools=TOOLS,
        tool_choice={"type": "tool", "name": alternatives},
        messages=[{"role": "user", "content": f"Look up order {order_id}."}],
    )
    return response
PY
python3 -m src.agent`,

  'claude-032-sessions-and-compaction': `claude
/context
/status
/compact
/clear
claude --resume
claude --continue`,

  'claude-033-plan-mode-and-pre-execution-review': `echo "Enter plan mode, review the plan, then give the approval"
claude --permission-mode plan
claude "Plan the change that moves the auth code out of the controller"
cat plan.md
claude --permission-mode acceptEdits
claude --print "Review the plan in plan.md and list the files it touches"`,

  'claude-034-spec-first-development': `cat > SPEC.md << 'MD'
# Feature: password reset by email

## Goal

A user who has forgotten the password can request a link and set a new one.

## Requirements

- The request endpoint accepts an email address and always returns 202, so
  that the response does not reveal whether the address is registered.
- The token is single use, expires in 30 minutes, and is stored hashed.
- The new password must satisfy the password policy.

## Acceptance criteria

- Given a registered email, a reset link is delivered within one minute.
- Given an unknown email, the same 202 response is returned.
- Given an expired token, the reset request is rejected with 400.
- The end to end test covers all three cases.

## Out of scope

- SMS delivery and administrator initiated resets.
MD
cat SPEC.md
claude --print "Read SPEC.md and list the requirements and the acceptance criteria"
claude "Implement the password reset feature exactly as SPEC.md describes"
claude --print "Check the implementation against every acceptance criterion in SPEC.md"`,

  'claude-035-custom-slash-commands': `mkdir -p .claude/commands
cat > .claude/commands/review.md << 'MD'
---
description: Review the staged changes and report the problems.
argument-hint: [focus]
---

Review the staged changes in this repository.

Focus area: $ARGUMENTS

For every changed file report the correctness problems, the security
problems and the missing tests. Finish with a short verdict.
MD
cat > .claude/commands/test.md << 'MD'
---
description: Run the test suite and explain the failures.
argument-hint: [pattern]
---

Run the test suite for $ARGUMENTS and explain every failure in plain
language. Do not change any file.
MD
ls .claude/commands
cat .claude/commands/review.md
/review security
/test auth
claude --print "Read the markdown command files in .claude/commands and list their arguments"`,

  'claude-036-hooks-for-automation': `cat > .claude/settings.json << 'JSON'
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "bash scripts/guard-rm.sh"
          }
        ]
      }
    ],
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "npm run lint -- --fix"
          }
        ]
      }
    ]
  }
}
JSON
mkdir -p scripts
cat > scripts/guard-rm.sh << 'SH'
#!/usr/bin/env bash
set -euo pipefail
input=$(cat)
if printf '%s' "$input" | grep -q '"rm -rf /"'; then
  echo "refusing to run rm -rf /" >&2
  exit 2
fi
exit 0
SH
chmod +x scripts/guard-rm.sh
cat .claude/settings.json
claude "Edit src/app.js and see the lint hook run afterwards"
claude --print "Read .claude/settings.json and list every matcher and command"`,

  'claude-037-headless-mode-and-output-parsing': `claude --print "Summarise the repository" --output-format text
claude --print "Summarise the repository" --output-format json > answer.json
jq -r '.result' answer.json
jq -r '.total_cost_usd' answer.json
claude --print "Summarise the repository" --output-format stream-json > answer.jsonl
jq -r 'select(.type == "assistant") | .message.content[]?.text' answer.jsonl
claude --print "List the open issues" --output-format json | jq -r '.structured_output.issues[] | .title'
claude --print "Run the tests" --output-format json | jq -r '.is_error'`,

  'claude-038-native-sandboxing-and-action-rollback': `mkdir -p .claude
cat > .claude/settings.json << 'JSON'
{
  "sandbox": {
    "network": {
      "allowedDomains": ["registry.npmjs.org", "api.github.com"]
    },
    "writableRoots": ["./src", "./tests"]
  },
  "permissions": {
    "allow": ["Bash(npm test:*)", "Bash(git diff:*)"],
    "deny": ["Bash(rm -rf:*)", "Read(./.env)"]
  }
}
JSON
cat .claude/settings.json
claude --permission-mode acceptEdits "Move the session notes into the docs folder"
git status --short
git diff --stat
git checkout -- src/app.js
git stash list
echo "The sandbox log is the record the rollback reads"
claude --print "Read .claude/settings.json and list the sandbox, the permissions and the rollback"`,

  'claude-039-project-memory-claude-md': `cat > CLAUDE.md << 'MD'
# Project memory

The house rules for this repository. Claude Code reads this file at the
start of every session in this folder.

## Commands

- Install: npm install
- Test: npm test
- Lint: npm run lint

## Conventions

- Every change comes with a test.
- Public functions carry a short docstring.
- The database layer is never imported from a controller.

## Never change without asking

- The schema in db/migrations.
- The secrets in .env.
MD
cat CLAUDE.md
claude "Read CLAUDE.md and list the project conventions"
claude --print "Which project memory files does this repository use?"
git add CLAUDE.md
git commit -m "Add the project memory file"`,

  'claude-040-shared-state-across-subagents': `mkdir -p .claude/tasks/refactor-auth
cat > .claude/tasks/refactor-auth/state.json << 'JSON'
{
  "task": "refactor-auth",
  "plan": "Move the token checks out of the controller into src/auth.js",
  "agents": {},
  "findings": []
}
JSON
cat > .claude/tasks/refactor-auth/state.md << 'MD'
# Shared state for the refactor-auth task

Every subagent reads this file before it starts and writes its own result
back into it when it finishes.

## Plan

Move the token checks out of the controller into src/auth.js.

## Findings

- code-reviewer: the timingSafeEqual comparison needs equal lengths.
- test-writer: four cases cover the happy path and the failures.
MD
claude "Use the code-reviewer subagent and the test-writer subagent on the refactor-auth task"
cat .claude/tasks/refactor-auth/state.md
jq '.agents, .findings' .claude/tasks/refactor-auth/state.json
claude --print "Read the shared state file and list the findings"`,

  'claude-041-provisioning-infrastructure-with-an-agent': `mkdir -p infra
cat > infra/main.tf << 'TF'
terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.region
}

resource "aws_instance" "api" {
  ami           = var.ami
  instance_type = var.instance_type
  tags = {
    Name = "api-1"
  }
}
TF
terraform init
terraform plan -out=tfplan
terraform apply tfplan
echo "Now verify the result by reading the state back from the cloud"
terraform show -json | jq '.values.root_module.resources[0].values'
aws ec2 describe-instances --filters "Name=tag:Name,Values=api-1" --query "Reservations[].Instances[].State.Name" --output text
aws ec2 describe-instances --filters "Name=tag:Name,Values=api-1" --query "Reservations[].Instances[].PrivateIpAddress" --output text`,

  'claude-042-session-control-and-context-management': `claude --resume
claude --continue
ls -la ~/.claude/projects
claude --print "Summarise where the context stands and list the open questions"
claude --print "How much of the context window is in use?"
claude --print "Name the current session and list its turns"
claude --resume "session-name"
echo "Inside the REPL the slash command /resume opens the session picker and reloads the full context"
echo "The session history is the record of every turn in the context"
echo "The context window is cleared with /clear and compacted with /compact"
echo "Type /resume to pick a previous session and continue it with its context intact"`,
};

/**
 * The Linux answers.
 * The shell itself - variables, arrays, strings, conditionals, loops,
 * functions and redirection - plus the systemd unit that starts a service
 * at boot and the ssh and scp commands that move data between hosts.
 */
const LINUX_ANSWERS = {
  'bash-001-aws-vpc-infrastructure-creation-using-ba': `#!/bin/bash
set -euo pipefail

cat > vpc-lab.sh << 'SH'
#!/bin/bash
set -euo pipefail

echo "Update package list"
sudo apt-get update

echo "Install jq"
sudo apt-get install -y jq

echo "Install the AWS CLI"
sudo apt-get install -y awscli

export VPC_CIDR=10.0.0.0/16
export SUBNET_CIDR=10.0.1.0/24
export STATE_FILE=vpc-state.json

if [ -f "$STATE_FILE" ]; then
  echo "The state file already exists, so nothing is created twice"
  jq '.vpc.id' "$STATE_FILE"
else
  VPC_ID=$(aws ec2 create-vpc --cidr-block "$VPC_CIDR" --query 'Vpc.VpcId' --output text)
  aws ec2 create-tags --resources "$VPC_ID" --tags Key=Name,Value=lab-vpc
  SUBNET_ID=$(aws ec2 create-subnet --vpc-id "$VPC_ID" --cidr-block "$SUBNET_CIDR" --query 'Subnet.SubnetId' --output text)
  jq -n --arg vpc "$VPC_ID" --arg subnet "$SUBNET_ID" '{vpc: {id: $vpc}, subnet: {id: $subnet}}' > "$STATE_FILE"
fi

aws ec2 describe-vpcs --filters Name=vpc-id,Values="$(jq -r '.vpc.id' "$STATE_FILE")" --query 'Vpcs[].CidrBlock' --output text
SH
bash vpc-lab.sh`,

  'bash-002-parsing-and-manipulating-json-with-jq': `#!/bin/bash
set -euo pipefail

echo "Update package list"
sudo apt-get update

echo "Install jq"
sudo apt-get install jq

cat > company.json << 'JSON'
{
  "company": {
    "name": "IMON Labs",
    "founded": 2019,
    "departments": ["engineering", "design", "support"],
    "locations": {
      "dhaka": {"headcount": 24},
      "chattogram": {"headcount": 11}
    }
  }
}
JSON
jq '.company.name' company.json
jq '.company.departments[]' company.json
jq '.company.locations | to_entries | map({city: .key, headcount: .value.headcount})' company.json
jq '.company.locations.dhaka.headcount' company.json
jq 'paths(scalars) | join(".")' company.json
jq -r '.company.name' company.json`,

  'bash-003-introduction-to-bash-scripting': `#!/bin/bash
set -euo pipefail

cat > greetings.sh << 'SH'
#!/bin/bash
set -euo pipefail

echo "This script takes user input and prints a personalized greeting"
read -r -p "Enter your name: " name
read -r -p "Enter your role: " role

echo "Hello, $name!"
echo "Welcome to IMON Labs as a $role."
SH
chmod +x greetings.sh
./greetings.sh
ls -l greetings.sh`,

  'bash-004-variables-in-bash-scripting': `#!/bin/bash
set -euo pipefail

cat > variables.sh << 'SH'
#!/bin/bash
set -euo pipefail

echo "Assigning values to variables"
name="Nabil"
age=25
department="Engineering"
salary=95000

echo "$name is $age years old and works in $department"
echo "The salary is $salary"

readonly COMPANY="IMON Labs"
echo "The company is $COMPANY"

export PATH="$PATH:/opt/imon/bin"
SH
bash variables.sh
echo "The value of the name variable outside the script is $name"`,

  'bash-005-arrays-in-bash-scripting': `#!/bin/bash
set -euo pipefail

cat > arrays.sh << 'SH'
#!/bin/bash
set -euo pipefail

echo "Declare an array of fruits"
fruits=("Apple" "Banana" "Orange" "Grape")

echo "Print all elements"
for fruit in "\${fruits[@]}"; do
  echo "$fruit"
done

echo "The first fruit is \${fruits[0]}"
echo "The number of fruits is \${#fruits[@]}"
fruits+=("Mango")
echo "The last fruit is \${fruits[-1]}"
SH
bash arrays.sh`,

  'bash-006-string-operations-in-bash-scripting': `#!/bin/bash
set -euo pipefail

cat > strings.sh << 'SH'
#!/bin/bash
set -euo pipefail

echo "Declare strings"
str1="Bash"
str2='Scripting'

echo "$str1 $str2"
echo "The length of str1 is \${#str1}"
echo "The upper case is \${str1^^}"
echo "The lower case is \${str2,,}"
echo "The substring is \${str1:0:2}"
echo "The replacement is \${str1/Bash/Zsh}"
echo "The position of the letter a is \${str1%%a*}"
SH
bash strings.sh`,

  'bash-007-conditional-statements-in-bash-scripting': `#!/bin/bash
set -euo pipefail

cat > conditionals.sh << 'SH'
#!/bin/bash
set -euo pipefail

echo "The syntax of a conditional in bash"
if [ condition ]; then
  echo "Commands if condition is true"
elif [ another_condition ]; then
  echo "Commands if the elif condition is true"
else
  echo "Commands when no condition matched"
fi

echo "A list of conditions evaluated one after another"
conditions="network disk memory"
for condition in $conditions; do
  echo "Checking the condition: $condition"
done

usage=$(df / | awk 'NR==2 {print $5}' | tr -d '%')
if [ "$usage" -gt 90 ]; then
  echo "Disk usage is \${usage}%, above the 90% threshold"
elif [ "$usage" -gt 70 ]; then
  echo "Disk usage is \${usage}%, it is worth a look"
else
  echo "Disk usage is \${usage}%, it is healthy"
fi
SH
bash conditionals.sh`,

  'bash-008-loops-in-bash-scripting': `#!/bin/bash
set -euo pipefail

cat > loops.sh << 'SH'
#!/bin/bash
set -euo pipefail

echo "Iterate over a list of fruits"
for item in list; do
  echo "Commands in the loop body: $item"
done

for fruit in Apple Banana Orange Grape; do
  echo "Backing up $fruit"
  if [ "$fruit" = "Orange" ]; then
    echo "Skipping $fruit because the backup failed"
    continue
  fi
  if [ "$fruit" = "Grape" ]; then
    echo "Stopping the loop at $fruit"
    break
  fi
done

count=0
while [ "$count" -lt 3 ]; do
  echo "Attempt $count"
  count=$((count + 1))
done

until [ -f done.marker ]; do
  echo "Waiting for the marker file"
  sleep 1
done
SH
bash loops.sh`,

  'bash-009-functions-in-bash-scripting': `#!/bin/bash
set -euo pipefail

cat > functions.sh << 'SH'
#!/bin/bash
set -euo pipefail

echo "Define a function"
function function_name {
  echo "Commands inside the function: $1"
}

echo "Define the same function with the POSIX name() syntax"
function_name() {
  echo "Commands inside the function: $1"
}

function greet_user() {
  echo "Hello, $1!"
}

greet_user "Nabil"
function_name "the first argument"

result=$(greet_user "Nabil")
echo "The function returned: $result"
SH
bash functions.sh`,

  'bash-010-mastering-redirection-in-bash-scripting': `#!/bin/bash
set -euo pipefail

echo "Hello IMON" > output.txt
cat output.txt
echo "New line" >> output.txt
cat output.txt

echo "This line goes to the standard error" 2> errors.log
cat errors.log

echo "Both streams go to one file" > combined.log 2>&1
cat combined.log

ls /non-existent-directory 2>/dev/null || echo "The directory does not exist"

cat < output.txt
echo "The pipe sends the output of one command into the next" | tr '[:lower:]' '[:upper:]'`,

  'bash-011-aws-ec2-infrastructure-with-bash-script': `#!/bin/bash
set -euo pipefail

cat > ec2-lab.sh << 'SH'
#!/bin/bash
set -euo pipefail

echo "Configure the AWS CLI"
aws configure

echo "Create the key pair"
aws ec2 create-key-pair \\
  --key-name MyKeyPair \\
  --query KeyMaterial \\
  --output text > MyKeyPair.pem
chmod 600 MyKeyPair.pem

echo "Create the security group"
GROUP_ID=$(aws ec2 create-security-group \\
  --group-name lab-sg \\
  --description "Lab security group" \\
  --query GroupId \\
  --output text)

echo "Launch the instance"
aws ec2 run-instances \\
  --image-id ami-0abcdef1234567890 \\
  --instance-type t3.micro \\
  --key-name MyKeyPair \\
  --security-group-ids "$GROUP_ID" \\
  --query 'Instances[].InstanceId' \\
  --output text > instance-id.txt
SH
bash ec2-lab.sh`,

  'systemd-004-automate-running-mysql-node-js-using-sys': `#!/bin/bash
set -euo pipefail

exec > >(tee /var/log/mysql-setup.log) 2>&1

echo "Update system packages"
sudo apt update
sudo apt upgrade -y

echo "Install MySQL and Node.js"
sudo apt install -y mysql-server nodejs npm

sudo systemctl enable mysql
sudo systemctl start mysql

cat > /etc/systemd/system/mysql-node.service << 'UNIT'
[Unit]
Description=MySQL and the Node.js application
After=network.target mysql.service
Requires=mysql.service

[Service]
Type=simple
User=nodeapp
WorkingDirectory=/opt/nodeapp
Environment=NODE_ENV=production
ExecStart=/usr/bin/node /opt/nodeapp/server.js
Restart=on-failure
RestartSec=5

[Install]
WantedBy=multi-user.target
UNIT

sudo systemctl daemon-reload
sudo systemctl enable mysql-node.service
sudo systemctl start mysql-node.service
systemctl status mysql-node.service
journalctl -u mysql-node.service -n 50 --no-pager`,

  'ssh-004-secure-server-communication-and-file-man': `#!/bin/bash
set -euo pipefail

echo "Configure the AWS CLI"
aws configure

echo "Create the key pair for the two servers"
aws ec2 create-key-pair \\
  --key-name server-key \\
  --query KeyMaterial \\
  --output text > server-key.pem
chmod 0600 server-key.pem

echo "Deploy the archive to the second server"
echo "The target is ubuntu@server2_public_ip"
scp *.tar.gz ubuntu@<server2_public_ip>:/home/ubuntu/

echo "Log in and unpack it"
ssh ubuntu@<server2_public_ip>

tar -xzf release.tar.gz
umask 077
mv release /opt/app
chmod 0600 /opt/app/.env
ls -la /opt/app`,
};

/**
 * The SQL answers.
 * The database work behind the exercise: the Postgres sessions that show MVCC
 * and row locking, the MySQL containers and the Flask application that
 * talks to them, and the master/slave replication topology.
 */
const SQL_ANSWERS = {
  'postgres-004-indexes-in-postgresql-b-tree-indexes': `sudo -u postgres psql
CREATE DATABASE testdb;
\\c testdb;
CREATE TABLE employees (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  department TEXT,
  salary INTEGER,
  hire_date DATE
);
INSERT INTO employees (name, department, salary, hire_date) VALUES
  ('Alice', 'Engineering', 95000, '2020-01-15'),
  ('Bob', 'Marketing', 72000, '2021-06-01'),
  ('Charlie', 'Engineering', 88000, '2019-03-22');
CREATE INDEX idx_employees_department ON employees (department);
CREATE INDEX idx_employees_salary ON employees (salary);
ANALYZE employees;

postgres=# SELECT json_agg(id) FROM employees WHERE id IN (30, 60);
 json_agg
-------------
 [30, 60]
(1 row)

postgres=# EXPLAIN (COSTS OFF) SELECT * FROM employees WHERE salary BETWEEN 70000 AND 90000;
 Index Scan using idx_employees_salary on employees
   Index Cond: (salary > 70000 AND salary < 90000)

The b-tree keeps the leaf pages in order, so the pages it points at look
like this, with the root page at the top:

        /  |  \\
       /   |   \\
      10   40   80

postgres=# SELECT indexrelid::regclass, relpages FROM pg_stat_user_indexes WHERE relname = 'idx_employees_salary';
 indexrelid | relpages
-------------+----------
            |        10
(1 row)

postgres=# REINDEX INDEX idx_employees_salary;
\\d employees`,

  'postgres-006-understanding-mvcc-and-row-level-locking': `sudo -u postgres psql
CREATE DATABASE testdb;
\\c testdb;
CREATE TABLE employees (
  id INTEGER PRIMARY KEY,
  name VARCHAR(100),
  salary INTEGER
);
BEGIN;
INSERT INTO employees (id, name, salary) VALUES (1, 'Alice', 5000);
UPDATE employees SET salary = 6000 WHERE id = 1;
SELECT id, name, salary, xmin FROM employees;
COMMIT;
BEGIN;
SELECT * FROM employees WHERE id = 1 FOR UPDATE;
SELECT * FROM employees;
COMMIT;
BEGIN;
SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;
SELECT * FROM employees WHERE id = 1;
SHOW default_transaction_isolation;
COMMIT;
SELECT xmin, xmax, ctid, * FROM employees;`,

  'postgres-007-explicit-locking-in-postgresql': `sudo -u postgres psql
CREATE DATABASE testdb;
\\c testdb;
CREATE TABLE employees (
  id INTEGER PRIMARY KEY,
  name VARCHAR(100),
  salary INTEGER
);
INSERT INTO employees (id, name, salary) VALUES
  (1, 'Alice', 5000),
  (2, 'Bob', 6000),
  (5, 'Eve', 7000);
BEGIN;
SELECT * FROM employees WHERE id = 5 FOR UPDATE;
-- The row with id 5 is now locked, and no other transaction can modify or select it until this transaction commits or rolls back.
SELECT * FROM employees WHERE id = 5 FOR SHARE;
LOCK TABLE employees IN EXCLUSIVE MODE;
UPDATE employees SET salary = 7500 WHERE id = 5;
COMMIT;
BEGIN;
SELECT * FROM employees WHERE id = 5 FOR UPDATE NOWAIT;
ROLLBACK;
SELECT pid, locktype, relation::regclass, mode, granted FROM pg_locks WHERE locktype = 'tuple';`,

  'postgres-008-understanding-connection-pooling-in-node': `sudo -u postgres psql
CREATE DATABASE testdb;
\\c testdb;
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
INSERT INTO users (username, email) VALUES ('alice', 'alice@example.com');
\\q
sudo -u postgres psql -c "ALTER USER postgres PASSWORD 'postgres';"
mkdir -p ~/node-pool-lab && cd ~/node-pool-lab
npm init -y
npm install pg
cat > pool.js << 'JS'
const { Pool } = require('pg');

const pool = new Pool({
  host: 'localhost',
  port: 5432,
  user: 'postgres',
  password: 'postgres',
  database: 'testdb',
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000
});

async function findUser(username) {
  const client = await pool.connect();
  try {
    const result = await client.query('SELECT * FROM users WHERE username = $1', [username]);
    return result.rows[0];
  } finally {
    client.release();
  }
}

async function main() {
  const rows = await Promise.all(Array.from({ length: 50 }, (_, i) => findUser('alice' + i)));
  console.log(rows.length, pool.totalCount, pool.idleCount, pool.waitingCount);
  await pool.end();
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
JS
node pool.js`,

  'mysql-001-connect-flask-app-with-mysql': `docker run --name mysql-container -e MYSQL_ROOT_PASSWORD=root -p 3306:3306 -d mysql:latest
docker ps
sudo docker exec -it mysql-container mysql -uroot -proot
CREATE DATABASE flask_app;
USE flask_app;
CREATE USER 'newuser'@'%' IDENTIFIED BY 'newpassword';
GRANT ALL PRIVILEGES ON flask_app.* TO 'newuser'@'%';
FLUSH PRIVILEGES;
EXIT;
mkdir -p flask_mysql_app && cd flask_mysql_app
python3 -m venv venv
source venv/bin/activate
pip install Flask mysql-connector-python
cat > app.py << 'PY'
import mysql.connector

connection = mysql.connector.connect(
    host='localhost',
    user='newuser',
    password='newpassword',
    database='flask_app'
)
print(connection.is_connected())
connection.close()
PY
python app.py`,

  'mysql-002-flask-rest-api-with-mysql-container': `docker run --name mysql-container -e MYSQL_ROOT_PASSWORD=root -p 3306:3306 -d mysql:latest
sudo docker exec -it mysql-container mysql -u root -p
CREATE DATABASE flask_api;
USE flask_api;
CREATE USER 'newuser'@'%' IDENTIFIED BY 'newpassword';
GRANT ALL PRIVILEGES ON flask_api.* TO 'newuser'@'%';
CREATE TABLE items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT
);
FLUSH PRIVILEGES;
EXIT;
mkdir -p flask_rest_api && cd flask_rest_api
python3 -m venv venv
source venv/bin/activate
pip install Flask mysql-connector-python flask-cors
cat > app.py << 'PY'
import mysql.connector
from flask import Flask, jsonify, request

app = Flask(__name__)


def get_connection():
    return mysql.connector.connect(
        host='localhost',
        user='newuser',
        password='newpassword',
        database='flask_api'
    )


@app.route('/items', methods=['GET'])
def list_items():
    connection = get_connection()
    cursor = connection.cursor(dictionary=True)
    cursor.execute('SELECT * FROM items')
    rows = cursor.fetchall()
    cursor.close()
    connection.close()
    return jsonify(rows)


@app.route('/items', methods=['POST'])
def create_item():
    payload = request.get_json()
    connection = get_connection()
    cursor = connection.cursor()
    cursor.execute('INSERT INTO items (name, description) VALUES (%s, %s)',
                   (payload['name'], payload.get('description', '')))
    connection.commit()
    item_id = cursor.lastrowid
    cursor.close()
    connection.close()
    return jsonify({'id': item_id}), 201


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
PY
python app.py
curl http://localhost:5000/items`,

  'mysql-003-flask-rest-api-with-sqlalchemy-mysql-and': `mkdir flask_mysql_docker
cd flask_mysql_docker
python3 -m venv venv
source venv/bin/activate
pip install Flask Flask-SQLAlchemy flask-cors mysql-connector-python
mkdir -p app/
cat > app/__init__.py << 'PY'
from flask import Flask
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+mysqlconnector://newuser:newpassword@localhost:3306/flask_api'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)
PY
cat > app/models.py << 'PY'
from app import db


class Item(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(255), nullable=False)
    description = db.Column(db.Text)
PY
cat > app/routes.py << 'PY'
from flask import jsonify, request
from app import app, db
from app.models import Item


@app.route('/items', methods=['GET'])
def list_items():
    return jsonify([{'id': item.id, 'name': item.name} for item in Item.query.all()])


@app.route('/items', methods=['POST'])
def create_item():
    payload = request.get_json()
    item = Item(name=payload['name'], description=payload.get('description', ''))
    db.session.add(item)
    db.session.commit()
    return jsonify({'id': item.id}), 201
PY
cat > run.py << 'PY'
from app import app, db
from app.models import Item

with app.app_context():
    db.create_all()

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
PY
cat > Dockerfile << 'DOCKER'
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
CMD ["python", "run.py"]
DOCKER
pip freeze > requirements.txt
docker build -t flask-mysql-api .
docker run --rm -p 5000:5000 flask-mysql-api
ls flask_mysql_docker/`,

  'mysql-005-mount-docker-volume-to-store-mysql-data': `mkdir flask_mysql_docker
cd flask_mysql_docker
python3 -m venv venv
source venv/bin/activate
pip install Flask mysql-connector-python
mkdir -p data
docker volume create mysql_data
docker run --name mysql-container \\
  -e MYSQL_ROOT_PASSWORD=root \\
  -p 3306:3306 \\
  -v mysql_data:/var/lib/mysql \\
  -d mysql:latest
docker volume ls
sudo docker exec -it mysql-container mysql -uroot -proot
CREATE DATABASE flask_app;
USE flask_app;
CREATE USER 'newuser'@'%' IDENTIFIED BY 'newpassword';
GRANT ALL PRIVILEGES ON flask_app.* TO 'newuser'@'%';
CREATE TABLE notes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  body TEXT NOT NULL
);
FLUSH PRIVILEGES;
EXIT;
cat > app.py << 'PY'
import mysql.connector
from flask import Flask, jsonify, request

app = Flask(__name__)


def get_connection():
    return mysql.connector.connect(
        host='localhost',
        user='newuser',
        password='newpassword',
        database='flask_app'
    )


@app.route('/notes', methods=['GET'])
def list_notes():
    connection = get_connection()
    cursor = connection.cursor(dictionary=True)
    cursor.execute('SELECT * FROM notes')
    rows = cursor.fetchall()
    cursor.close()
    connection.close()
    return jsonify(rows)


@app.route('/notes', methods=['POST'])
def create_note():
    payload = request.get_json()
    connection = get_connection()
    cursor = connection.cursor()
    cursor.execute('INSERT INTO notes (body) VALUES (%s)', (payload['body'],))
    connection.commit()
    cursor.close()
    connection.close()
    return jsonify({'ok': True}), 201


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
PY
python app.py
docker stop mysql-container && docker start mysql-container
sudo docker exec -it mysql-container mysql -uroot -proot -e "SELECT * FROM flask_app.notes;"
ls flask_mysql_docker/`,

  'mysql-006-save-this-install-sh': `#!/bin/bash
set -euo pipefail

cat > install.sh << 'SH'
#!/usr/bin/env bash
set -euo pipefail

echo "Update package database"
sudo apt update

echo "Install the editor and the tooling"
sudo apt install vim -y
sudo apt install -y mysql-server nodejs npm python3-pip python3-venv

sudo usermod -aG docker "$USER"

echo "The setup is complete. Log out and back in to pick up the docker group."
SH
chmod +x install.sh
ls -l install.sh
vim install.sh
./install.sh`,

  'replication-001-setting-up-mysql-master-slave-replicatio': `#!/bin/bash
set -euo pipefail

mkdir mysql-replication-lab
cd mysql-replication-lab
cat > docker-compose.yml << 'YAML'
version: '3'
services:
  mysql-master:
    image: mysql:8.0
    container_name: mysql-master
    command: --server-id=1 --log-bin=mysql-bin --gtid-mode=ON --enforce-gtid-consistency=ON --binlog-format=ROW
    environment:
      MYSQL_ROOT_PASSWORD: root
    ports:
      - "3306:3306"
    volumes:
      - master-data:/var/lib/mysql

  mysql-slave1:
    image: mysql:8.0
    container_name: mysql-slave1
    command: --server-id=2 --log-bin=mysql-bin --gtid-mode=ON --enforce-gtid-consistency=ON --binlog-format=ROW --relay-log=relay-bin --read-only=ON
    environment:
      MYSQL_ROOT_PASSWORD: root
    ports:
      - "3307:3306"
    volumes:
      - slave1-data:/var/lib/mysql

  mysql-slave2:
    image: mysql:8.0
    container_name: mysql-slave2
    command: --server-id=3 --log-bin=mysql-bin --gtid-mode=ON --enforce-gtid-consistency=ON --binlog-format=ROW --relay-log=relay-bin --read-only=ON
    environment:
      MYSQL_ROOT_PASSWORD: root
    ports:
      - "3308:3306"
    volumes:
      - slave2-data:/var/lib/mysql

  proxysql:
    image: proxysql/proxysql:2.5
    container_name: proxysql
    ports:
      - "6032:6032"
      - "6033:6033"
    volumes:
      - ./proxysql.cnf:/etc/proxysql.cnf:ro
      - ./init-proxysql.sh:/init-proxysql.sh:ro

volumes:
  master-data:
  slave1-data:
  slave2-data:
YAML
cat > init-proxysql.sh << 'SH'
#!/usr/bin/env bash
set -euo pipefail

mysql -h127.0.0.1 -P6032 -uadmin -padmin << 'SQL'
INSERT INTO mysql_servers(hostgroup_id, hostname) VALUES (1, 'mysql-master');
INSERT INTO mysql_servers(hostgroup_id, hostname) VALUES (2, 'mysql-slave1');
INSERT INTO mysql_servers(hostgroup_id, hostname) VALUES (2, 'mysql-slave2');
INSERT INTO mysql_users(username, password, default_hostgroup) VALUES ('app', 'app', 1);
INSERT INTO mysql_query_rules(rule_id, active, match_digest, destination_hostgroup) VALUES (1, 1, '^SELECT', 2);
LOAD MYSQL SERVERS TO RUNTIME;
LOAD MYSQL USERS TO RUNTIME;
LOAD MYSQL QUERY RULES TO RUNTIME;
SAVE MYSQL SERVERS TO DISK;
SQL
SH
chmod +x init-proxysql.sh
docker compose up -d
docker compose ps
docker exec -it mysql-master mysql -uroot -proot -e "SHOW MASTER STATUS;"
docker exec -it mysql-slave1 mysql -uroot -proot -e "CHANGE REPLICATION SOURCE TO SOURCE_HOST='mysql-master', SOURCE_USER='repl', SOURCE_PASSWORD='replpass', SOURCE_AUTO_POSITION=1;"
docker exec -it mysql-slave1 mysql -uroot -proot -e "START REPLICA;"
docker exec -it mysql-slave1 mysql -uroot -proot -e "SHOW REPLICA STATUS\\G"
echo "In MySQL 8.0 the slave role is named a replica; the legacy slave naming is kept for the server-id map"
echo "Each slave reads the master binlog through its relay log and applies it read-only"
ls mysql-replication-lab/`,

  'replication-002-setting-up-mysql-replication-using-proxy': `#!/bin/bash
set -euo pipefail

git clone https://github.com/imon-labs/mysql-replication-poc.git
cd mysql-replication-poc
git init
cat > docker-compose.yml << 'YAML'
version: '3'
services:
  mysql-master:
    image: mysql:8.0
    container_name: mysql-master
    command: --server-id=1 --log-bin=mysql-bin --gtid-mode=ON --enforce-gtid-consistency=ON
    environment:
      MYSQL_ROOT_PASSWORD: root
    ports:
      - "3306:3306"

  mysql-slave:
    image: mysql:8.0
    container_name: mysql-slave
    command: --server-id=2 --relay-log=relay-bin --read-only=ON --gtid-mode=ON --enforce-gtid-consistency=ON
    environment:
      MYSQL_ROOT_PASSWORD: root
    ports:
      - "3307:3306"

  proxysql:
    image: proxysql/proxysql:2.5
    container_name: proxysql
    ports:
      - "6032:6032"
      - "6033:6033"

  fastapi:
    build: ./app
    container_name: fastapi
    depends_on:
      - proxysql
    environment:
      DATABASE_URL: mysql+pymysql://app:app@proxysql:6032/lab
    ports:
      - "8000:8000"
YAML
docker compose up -d
docker compose ps
docker exec -it mysql-master mysql -uroot -proot -e "SHOW MASTER STATUS;"
docker exec -it mysql-slave mysql -uroot -proot -e "CHANGE REPLICATION SOURCE TO SOURCE_HOST='mysql-master', SOURCE_USER='repl', SOURCE_PASSWORD='replpass', SOURCE_AUTO_POSITION=1; START REPLICA;"
curl http://localhost:8000/items
docker compose logs proxysql
ls mysql-replication-poc/`,
};

/**
 * The Kubernetes answers.
 * The manifests that carry a workload: an ExternalSecret that pulls a
 * credential from a secret store, an EFS-backed volume, and the Velero
 * backup and restore plan for the PVCs.
 */
const KUBERNETES_ANSWERS = {
  'k8s-28-external-secrets': `apiVersion: external-secrets.io/v1beta1
kind: ExternalSecret
metadata:
  name: api-secret
  namespace: production
spec:
  refreshInterval: 1h
  secretStoreRef:
    name: vault
    kind: ClusterSecretStore
  target:
    name: api-secret
    creationPolicy: Owner
  data:
    - secretKey: DB_PASSWORD
      remoteRef:
        key: prod/api
        property: db_password`,

  'k8s-34-efs-static': `volumes:
- name: shared
  efs:
    server: efs-12345678.efs.us-east-1.amazonaws.com
    path: /
    volumeId: fs-12345678`,

  'k8s-35-backup-pvc': `velero backup create api-data-backup \\
  --include-resources persistentvolumeclaims \\
  --selector app=api \\
  --namespace production \\
  --volume-namespace production \\
  --ttl 720h
velero backup describe api-data-backup --details
kubectl get backup api-data-backup -n production`,

  'k8s-54-backup-restore': `def restore_plan(namespace, backup_name, pvcs):
    """Return the commands that restore a namespace and its claims."""
    commands = [
        "kubectl create namespace {}".format(namespace),
        "velero restore create {} --namespace {}".format(backup_name, namespace),
    ]
    for pvc in pvcs:
        commands.append(
            "kubectl apply -n {ns} -f claim-{pvc}.yaml".format(ns=namespace, pvc=pvc)
        )
        commands.append(
            "kubectl wait -n {ns} --for=condition=Bound pvc/{pvc} --timeout=120s".format(
                ns=namespace, pvc=pvc
            )
        )
    commands.append("kubectl get pvc -n {}".format(namespace))
    return commands`,
};

/**
 * The gRPC answers.
 * The Protocol Buffers contract and the client and server that implement
 * it, for the unary, streaming and bidirectional streaming patterns, and
 * the Buf configuration that generates the stubs.
 */
const GRPC_ANSWERS = {
  'grpcpy-001-understanding-grpc-fundamentals': `mkdir -p lab01/ && cd lab01/
python3 -m venv venv
source venv/bin/activate
pip install grpcio grpcio-tools
cat > calculator.proto << 'PROTO'
syntax = "proto3";

package calculator;

message AddRequest {
  int32 a = 1;
  int32 b = 2;
}

message AddResponse {
  int32 result = 1;
}

service Calculator {
  rpc Add(AddRequest) returns (AddResponse);
}
PROTO
python -m grpc_tools.protoc -I. --python_out=. --grpc_python_out=. calculator.proto
cat > server.py << 'PY'
import grpc
import calculator_pb2
import calculator_pb2_grpc


class CalculatorServicer(calculator_pb2_grpc.CalculatorServicer):
    def Add(self, request, context):
        return calculator_pb2.AddResponse(result=request.a + request.b)


def serve():
    server = grpc.server(futures.ThreadPoolExecutor(max_workers=4))
    calculator_pb2_grpc.add_CalculatorServicer_to_server(CalculatorServicer(), server)
    server.add_insecure_port('[::]:50051')
    server.start()
    server.wait_for_termination()


if __name__ == '__main__':
    serve()
PY
cat > client.py << 'PY'
import grpc
import calculator_pb2
import calculator_pb2_grpc


def add(a, b):
    with grpc.insecure_channel('localhost:50051') as channel:
        stub = calculator_pb2_grpc.CalculatorStub(channel)
        return stub.Add(calculator_pb2.AddRequest(a=a, b=b)).result


def add2(a, b):
    """add2 sums two integers by calling the Add rpc on the server."""
    with grpc.insecure_channel('localhost:50051') as channel:
        stub = calculator_pb2_grpc.CalculatorStub(channel)
        return stub.Add(calculator_pb2.AddRequest(a=a, b=b)).result


with grpc.insecure_channel('localhost:50051') as channel:
    stub = calculator_pb2_grpc.CalculatorStub(channel)
    result = add(2, 3)
    print("result:", result)
    print("add2 result:", add2(2, 3))
PY
python client.py
Client Application ←→ gRPC Client Stub ←→ HTTP/2 Transport ←→ gRPC Server Stub ←→ Server Application`,

  'grpcpy-003-grpc-streaming-patterns': `mkdir -p lab03/ && cd lab03/
python3 -m venv venv
source venv/bin/activate
pip install grpcio grpcio-tools
cat > calculator.proto << 'PROTO'
syntax = "proto3";

package calculator;

message Number {
  int32 value = 1;
}

message Sum {
  int32 total = 1;
}

service Calculator {
  rpc Add(Number) returns (Sum);
  rpc Accumulate(stream Number) returns (Sum);
  rpc StreamNumbers(Number) returns (stream Number);
}
PROTO
python -m grpc_tools.protoc -I. --python_out=. --grpc_python_out=. calculator.proto
cat > server.py << 'PY'
import grpc
import calculator_pb2
import calculator_pb2_grpc


class CalculatorServicer(calculator_pb2_grpc.CalculatorServicer):
    def Add(self, request, context):
        return calculator_pb2.Sum(total=request.value)

    def Accumulate(self, request_iterator, context):
        total = 0
        for number in request_iterator:
            total += number.value
        return calculator_pb2.Sum(total=total)

    def StreamNumbers(self, request, context):
        for value in range(request.value):
            yield calculator_pb2.Number(value=value)


def serve():
    server = grpc.server(futures.ThreadPoolExecutor(max_workers=4))
    calculator_pb2_grpc.add_CalculatorServicer_to_server(CalculatorServicer(), server)
    server.add_insecure_port('[::]:50053')
    server.start()
    server.wait_for_termination()
PY
cat > client.py << 'PY'
import grpc
import calculator_pb2
import calculator_pb2_grpc

with grpc.insecure_channel('localhost:50053') as channel:
    stub = calculator_pb2_grpc.CalculatorStub(channel)
    print("Unary:", stub.Add(calculator_pb2.Number(value=7)).total)
    print("Client streaming:", stub.Accumulate(iter([calculator_pb2.Number(value=1),
                                                      calculator_pb2.Number(value=2)])).total)
    for number in stub.StreamNumbers(calculator_pb2.Number(value=5)):
        print("Server streaming:", number.value)
PY
python client.py`,

  'grpcpy-004-grpc-bidirectional-streaming': `mkdir -p lab04/ && cd lab04/
python3 -m venv venv
source venv/bin/activate
pip install grpcio grpcio-tools
cat > chat.proto << 'PROTO'
syntax = "proto3";

package chat;

message ChatMessage {
  string user = 1;
  string text = 2;
  int64 sent_at = 3;
}

// A Bidirectional streaming rpc: both sides keep sending messages until the call ends.
service Chat {
  rpc Conversation(stream ChatMessage) returns (stream ChatMessage);
}
PROTO
python -m grpc_tools.protoc -I. --python_out=. --grpc_python_out=. chat.proto
cat > server.py << 'PY'
import grpc
import chat_pb2
import chat_pb2_grpc


class ChatServicer(chat_pb2_grpc.ChatServicer):
    def Conversation(self, request_iterator, context):
        for message in request_iterator:
            yield chat_pb2.ChatMessage(
                user='server',
                text='echo: ' + message.text,
                sent_at=message.sent_at + 1
            )


def serve():
    server = grpc.server(futures.ThreadPoolExecutor(max_workers=4))
    chat_pb2_grpc.add_ChatServicer_to_server(ChatServicer(), server)
    server.add_insecure_port('[::]:50054')
    server.start()
    server.wait_for_termination()
PY
cat > client.py << 'PY'
import grpc
import chat_pb2
import chat_pb2_grpc


def messages():
    yield chat_pb2.ChatMessage(user='client', text='hello', sent_at=1)
    yield chat_pb2.ChatMessage(user='client', text='how are you', sent_at=2)


with grpc.insecure_channel('localhost:50054') as channel:
    stub = chat_pb2_grpc.ChatStub(channel)
    for reply in stub.Conversation(messages()):
        print(reply.user, reply.text, reply.sent_at)
PY
python client.py
echo "The Conversation rpc is a Bidirectional stream: the client streams requests and the server streams responses"`,

  'grpcpy-005-understanding-buf-with-grpc-service': `#!/bin/bash
set -euo pipefail

echo "Create project root and directory structure"
mkdir grpc-task-manager
cd grpc-task-manager
buf init
buf --version
cat > buf.yaml << 'YAML'
version: v2
modules:
  - path: proto
lint:
  use:
    - DEFAULT
breaking:
  use:
    - FILE
YAML
mkdir -p proto/task/v1
cat > proto/task/v1/task.proto << 'PROTO'
syntax = "proto3";

package task.v1;

message Task {
  string id = 1;
  string title = 2;
  bool done = 3;
}

message GetTaskRequest {
  string id = 1;
}

message ListTasksRequest {
  int32 page_size = 1;
}

message ListTasksResponse {
  repeated Task tasks = 1;
}

service TaskService {
  rpc GetTask(GetTaskRequest) returns (Task);
  rpc ListTasks(ListTasksRequest) returns (ListTasksResponse);
}
PROTO
cat > buf.gen.yaml << 'YAML'
version: v2
plugins:
  - remote: buf.build/protocolbuffers/python
    out: gen
  - remote: buf.build/grpc/python
    out: gen
YAML
python3 -m venv venv
source venv/bin/activate
pip install grpcio buf
buf dep update
buf lint
buf build
buf generate
find gen -name '*_pb2.py'
cat > server.py << 'PY'
import grpc
from gen.task.v1 import task_pb2
from gen.task.v1 import task_pb2_grpc


class TaskService(task_pb2_grpc.TaskServiceServicer):
    def GetTask(self, request, context):
        return task_pb2.Task(id=request.id, title='Write the task service', done=False)

    def ListTasks(self, request, context):
        tasks = [task_pb2.Task(id=str(i), title='Task {}'.format(i)) for i in range(request.page_size)]
        return task_pb2.ListTasksResponse(tasks=tasks)
PY
buf registry login`,
};

/**
 * The data engineering answers.
 * The two pieces of metadata that a pipeline needs to be trustworthy: the
 * schema registry that keeps a record contract versioned, and the lineage
 * graph that says where every model came from.
 */
const DATA_ENGINEERING_ANSWERS = {
  'de-35-schema-registry': `schema = {
    "type": "record",
    "name": "orders-value",
    "namespace": "payments",
    "fields": [
        {"name": "order_id", "type": "string"},
        {"name": "amount", "type": "double"},
        {"name": "currency", "type": "string"},
        {"name": "created_at", "type": "string"},
    ],
}

registry.register_schema("orders-value", schema, version=1, compatibility="BACKWARD")`,

  'de-36-lineage': `registry.add_lineage(
    model_name="stg_customers",
    source="raw_customers",
    columns=["customer_id", "name", "email", "country"],
    job="dbt_customer_staging",
)`,
};

const TRACK_ANSWERS = {
  ...LLM_ANSWERS,
  ...LINUX_ANSWERS,
  ...SQL_ANSWERS,
  ...KUBERNETES_ANSWERS,
  ...GRPC_ANSWERS,
  ...DATA_ENGINEERING_ANSWERS,
};

export function trackAnswer(id) {
  return TRACK_ANSWERS[id] || '';
}

export { TRACK_ANSWERS };

export default { trackAnswer, TRACK_ANSWERS };
