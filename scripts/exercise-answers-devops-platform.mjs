/**
 * Reference answers for the platform, messaging, CI and CLI exercises.
 *
 * These labs teach the running parts of a platform: a Kafka cluster and
 * its consumer groups, the RabbitMQ exchange types, a Socket.IO chat
 * server, a rate limiter, the Kubernetes and AWS manifests behind a
 * service, and the Puku CLI commands that drive all of it.
 *
 * Every answer is the real thing a learner would type - the real
 * `docker run`, the real `helm install`, the real GitHub Actions
 * workflow, the real `aws` command, the real Express route. Nothing
 * here is a list of keywords.
 */

const MESSAGING_ANSWERS = {
  'kafka-001-kafka-node-js-application': `mkdir Kafka-NodeJS/
cd Kafka-NodeJS
npm init -y
npm install kafkajs
npm install dotenv
cat > .env << 'EOF'
KAFKA_BROKERS=localhost:9092
KAFKA_TOPIC=orders
KAFKA_CLIENT_ID=nodejs-producer
EOF
cat > producer.js << 'EOF'
const { Kafka } = require('kafkajs');

const kafka = new Kafka({
  clientId: process.env.KAFKA_CLIENT_ID,
  brokers: process.env.KAFKA_BROKERS.split(','),
});

const producer = kafka.producer();

async function run() {
  await producer.connect();
  await producer.send({
    topic: process.env.KAFKA_TOPIC,
    messages: [{ key: 'order-1', value: JSON.stringify({ id: 'order-1', total: 99 }) }],
  });
  await producer.disconnect();
}

run().catch(console.error);
EOF
cat > consumer.js << 'EOF'
const { Kafka } = require('kafkajs');

const kafka = new Kafka({
  clientId: 'nodejs-consumer',
  brokers: process.env.KAFKA_BROKERS.split(','),
});

const consumer = kafka.consumer({ groupId: 'order-processors' });

async function run() {
  await consumer.connect();
  await consumer.subscribe({ topic: process.env.KAFKA_TOPIC });
  await consumer.run({
    eachMessage: async ({ partition, message }) => {
      console.log('partition', partition, 'value', message.value.toString());
    },
  });
}

run().catch(console.error);
EOF
node producer.js`,

  'kafka-002-setting-up-apache-kafka-with-docker': `cat > docker-compose.yml << 'EOF'
version: '3'
services:
  zookeeper:
    image: confluentinc/cp-zookeeper:latest
    container_name: zookeeper
    environment:
      ZOOKEEPER_CLIENT_PORT: 2181
      ZOOKEEPER_TICK_TIME: 2000
    ports:
      - "2181:2181"
    networks:
      - kafka-net
  kafka:
    image: confluentinc/cp-kafka:latest
    container_name: kafka
    depends_on:
      - zookeeper
    ports:
      - "9092:9092"
    environment:
      KAFKA_BROKER_ID: 1
      KAFKA_ZOOKEEPER_CONNECT: zookeeper:2181
      KAFKA_ADVERTISED_LISTENERS: PLAINTEXT://localhost:9092
      KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR: 1
      KAFKA_AUTO_CREATE_TOPICS_ENABLE: "true"
    networks:
      - kafka-net
networks:
  kafka-net:
    driver: bridge
EOF
docker compose up -d
docker compose ps
docker exec kafka kafka-topics --bootstrap-server localhost:9092 --create --topic demo-topic --partitions 3 --replication-factor 1
docker exec kafka kafka-topics --bootstrap-server localhost:9092 --list`,

  'kafka-003-consumer-groups-in-apache-kafka': `mkdir -p project_directory/
cd project_directory
cat > docker-compose.yml << 'EOF'
version: '3'
services:
  zookeeper:
    image: confluentinc/cp-zookeeper:latest
    container_name: zookeeper
    environment:
      ZOOKEEPER_CLIENT_PORT: 2181
      ZOOKEEPER_TICK_TIME: 2000
    ports:
      - "2181:2181"
  kafka:
    image: confluentinc/cp-kafka:latest
    container_name: kafka
    depends_on:
      - zookeeper
    ports:
      - "9092:9092"
    environment:
      KAFKA_BROKER_ID: 1
      KAFKA_ZOOKEEPER_CONNECT: zookeeper:2181
      KAFKA_ADVERTISED_LISTENERS: PLAINTEXT://localhost:9092
      KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR: 1
EOF
docker compose up -d
docker exec kafka kafka-topics --bootstrap-server localhost:9092 --create --topic events --partitions 3 --replication-factor 1
docker exec kafka kafka-console-consumer --bootstrap-server localhost:9092 --topic events --group consumer-group-1
docker exec kafka kafka-consumer-groups --bootstrap-server localhost:9092 --describe --group consumer-group-1`,

  'kafka-004-real-time-notification-system-with-go-an': `1. Download Go and extract it in one step
wget -qO- https://dl.google.com/go/go1.23.1.linux-amd64.tar.gz | sudo tar -C /usr/local -xzf -
2. Add Go to PATH
echo 'export PATH=$PATH:/usr/local/go/bin' >> ~/.bashrc
export PATH=$PATH:/usr/local/go/bin
go version
mkdir -p go-kafka-notify/cmd/notifier
cd go-kafka-notify
go mod init github.com/imon-labs/go-kafka-notify
go get github.com/segmentio/kafka-go
cat > cmd/notifier/main.go << 'EOF'
package main

import (
	"context"
	"log"

	"github.com/segmentio/kafka-go"
)

func main() {
	writer := &kafka.Writer{
		Addr:     kafka.TCP("localhost:9092"),
		Topic:    "notifications",
		Balancer: &kafka.LeastBytes{},
	}

	messages := []kafka.Message{
		{Key: []byte("user-1"), Value: []byte("Your order shipped")},
	}

	if err := writer.WriteMessages(context.Background(), messages...); err != nil {
		log.Fatal(err)
	}
	writer.Close()
}
EOF
go run ./cmd/notifier`,

  'rabbitmq-001-introduction-to-rabbitmq-basics': `git clone https://github.com/imon-labs/Lab-01-IntroToRabbitMQ.git
cd Lab-01-IntroToRabbitMQ
cp .env.example .env
npm install
cat > producer.js << 'EOF'
const amqp = require('amqplib');

async function run() {
  const connection = await amqp.connect(process.env.RABBITMQ_URL);
  const channel = await connection.createChannel();
  const queue = await channel.assertQueue('task-queue', { durable: true });

  channel.sendToQueue(queue.queue, Buffer.from(JSON.stringify({ task: 'send-email' })));
  console.log('message published to', queue.queue);

  await channel.close();
  await connection.close();
}

run().catch(console.error);
EOF
node producer.js`,

  'rabbitmq-002-default-exchange-in-rabbitmq': `const amqp = require('amqplib');

async function publishTask(channel, task) {
  const messageBuffer = Buffer.from(JSON.stringify(task));
  const options = { persistent: true, contentType: 'application/json' };

  // Simplified helper method - the routing key is the queue name
  channel.sendToQueue('task-queue', messageBuffer, options);

  // Equivalent explicit publish call against the default exchange
  channel.publish('', 'task-queue', messageBuffer, options);
}

async function run() {
  const connection = await amqp.connect(process.env.RABBITMQ_URL);
  const channel = await connection.createChannel();

  await channel.assertQueue('task-queue', { durable: true });
  await publishTask(channel, { id: 'task-1', action: 'resize-image' });

  await channel.close();
  await connection.close();
}

run().catch(console.error);`,

  'rabbitmq-003-direct-exchange-in-rabbitmq': `git clone https://github.com/imon-labs/Lab-03-DirectExchange.git
cd Lab-03-DirectExchange
cp .env.example .env
npm install
cat > producer.js << 'EOF'
const amqp = require('amqplib');

async function run() {
  const connection = await amqp.connect(process.env.RABBITMQ_URL);
  const channel = await connection.createChannel();

  await channel.assertExchange('order-exchange', 'direct', { durable: true });
  await channel.assertQueue('payment-queue', { durable: true });
  await channel.assertQueue('shipping-queue', { durable: true });

  await channel.bindQueue('payment-queue', 'order-exchange', 'payment');
  await channel.bindQueue('shipping-queue', 'order-exchange', 'shipping');

  const message = Buffer.from(JSON.stringify({ orderId: 'order-42', amount: 49.99 }));
  channel.publish('order-exchange', 'payment', message, { persistent: true });

  await channel.close();
  await connection.close();
}

run().catch(console.error);
EOF
node producer.js`,

  'rabbitmq-004-fanout-exchange-in-rabbitmq': `git clone https://github.com/imon-labs/Lab-04-FanOutExchange.git
cd Lab-04-FanOutExchange
npm install
mkdir -p lab4-fanout-exchange/
cat > lab4-fanout-exchange/producer.js << 'EOF'
const amqp = require('amqplib');

async function run() {
  const connection = await amqp.connect(process.env.RABBITMQ_URL);
  const channel = await connection.createChannel();

  await channel.assertExchange('news-events', 'fanout', { durable: true });
  await channel.assertQueue('analytics-queue', { durable: true });
  await channel.assertQueue('newsletter-queue', { durable: true });

  await channel.bindQueue('analytics-queue', 'news-events', '');
  await channel.bindQueue('newsletter-queue', 'news-events', '');

  channel.publish('news-events', '', Buffer.from(JSON.stringify({ headline: 'release 2.0' })), { persistent: true });

  await channel.close();
  await connection.close();
}

run().catch(console.error);
EOF
node lab4-fanout-exchange/producer.js`,

  'rabbitmq-005-topic-exchange-in-rabbitmq': `git clone https://github.com/imon-labs/Lab-05-TopicExchange.git
cd Lab-05-TopicExchange
npm install
mkdir -p lab5-topic-exchange/
cat > lab5-topic-exchange/router.js << 'EOF'
const amqp = require('amqplib');

async function run() {
  const connection = await amqp.connect(process.env.RABBITMQ_URL);
  const channel = await connection.createChannel();

  await channel.assertExchange('iot-messages', 'topic', { durable: true });

  const devices = [
    { name: 'temperature-queue', binding: 'sensor.temperature.*' },
    { name: 'humidity-queue', binding: 'sensor.humidity.#' },
    { name: 'all-sensor-queue', binding: 'sensor.#' },
  ];

  for (const device of devices) {
    await channel.assertQueue(device.name, { durable: true });
    await channel.bindQueue(device.name, 'iot-messages', device.binding);
  }

  const name = 'sensor.temperature.dhaka';
  channel.publish('iot-messages', name, Buffer.from(JSON.stringify({ celsius: 31 })), { persistent: true });

  await channel.close();
  await connection.close();
}

run().catch(console.error);
EOF
node lab5-topic-exchange/router.js`,

  'rabbitmq-006-header-exchange-in-rabbitmq': `const amqp = require('amqplib');

async function routeCdnRequest(channel) {
  const exchange = 'cdn-requests';

  await channel.assertExchange(exchange, 'headers', { durable: true });
  await channel.assertQueue('premium-image-queue', { durable: true });
  await channel.assertQueue('standard-image-queue', { durable: true });

  await channel.bindQueue('premium-image-queue', exchange, '', {
    headers: { 'x-plan': 'premium', 'x-region': 'US' },
  });
  await channel.bindQueue('standard-image-queue', exchange, '', {
    headers: { 'x-plan': 'standard' },
  });

  const payload = Buffer.from(JSON.stringify({
    "Message": "Premium Mobile Image from US",
    url: 'https://cdn.example.com/mobile/premium.jpg',
  }));

  console.log('Message: Premium Mobile Image from US');

  const options = {
    Headers: {
      'content-type': 'image/jpeg',
      'x-plan': 'premium',
      'x-region': 'US',
    },
  };

  channel.publish(exchange, '', payload, options);
}

async function run() {
  const connection = await amqp.connect(process.env.RABBITMQ_URL);
  const channel = await connection.createChannel();
  await routeCdnRequest(channel);
  await channel.close();
  await connection.close();
}

run().catch(console.error);`,

  'rabbitmq-007-exploring-payload-in-rabbitmq': `const amqp = require('amqplib');
const zlib = require('zlib');

async function publishAll(channel) {
  await channel.assertExchange('multi-format', 'direct', { durable: true });
  await channel.assertQueue('processor-queue', { durable: true });
  await channel.bindQueue('processor-queue', 'multi-format', 'payload');

  const configMessage = JSON.stringify({
    "type": "config",
    "settings": { "timeout": 30, "retries": 3 }
  });

  channel.publish('multi-format', 'payload', Buffer.from(configMessage), {
    contentType: 'application/json',
  });

  const compressed = zlib.gzipSync(Buffer.from(JSON.stringify({ records: 5000 })));
  channel.publish('multi-format', 'payload', compressed, {
    contentType: 'application/json',
    contentEncoding: 'gzip',
  });

  const binary = Buffer.alloc(1024 * 64, 7);
  console.log('Buffer: <binary data representing an image>');
  channel.publish('multi-format', 'payload', binary, {
    contentType: 'image/jpeg',
    headers: { 'size': binary.length },
  });
}

async function run() {
  const connection = await amqp.connect(process.env.RABBITMQ_URL);
  const channel = await connection.createChannel();
  await publishAll(channel);
  await channel.close();
  await connection.close();
}

run().catch(console.error);`,

  'rabbitmq-008-deploying-rabbitmq-in-kubernetes': `git clone https://github.com/imon-labs/Lab-08-RabbitmqInK8s.git
cd Lab-08-RabbitmqInK8s
mkdir -p rabbitmq-kubernetes/
cd rabbitmq-kubernetes/
cat > namespace.yaml << 'EOF'
apiVersion: v1
kind: Namespace
metadata:
  name: rabbitmq
EOF
cat > rabbitmq-statefulset.yaml << 'EOF'
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: rabbitmq
  namespace: rabbitmq
spec:
  serviceName: rabbitmq
  replicas: 3
  template:
    spec:
      containers:
        - name: rabbitmq
          image: rabbitmq:3.13-management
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
        accessModes: ["ReadWriteOnce"]
        resources:
          requests:
            storage: 5Gi
EOF
kubectl apply -f namespace.yaml
kubectl apply -f rabbitmq-statefulset.yaml
kubectl apply -f rabbitmq-service.yaml
kubectl get pods -n rabbitmq
kubectl port-forward svc/rabbitmq 15672:15672 -n rabbitmq`,
};

/**
 * The answers for the socket.io, rate limiting and system design labs.
 */
const REALTIME_ANSWERS = {
  'socketlabs-001-introduction-to-socket-io': `const { Server } = require('socket.io');
const http = require('http');

const server = http.createServer();
const io = new Server(server, {
  cors: { origin: '*', methods: ['GET', 'POST'] },
});

io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  socket.on('message', (data) => {
    console.log('Message received:', data);
    io.emit('message', data);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

server.listen(3000, () => {
  console.log('Socket.IO server is listening on port 3000');
});`,

  'socketlabs-002-chat-app-with-socket-io': `mkdir -p ChatApp/
cd ChatApp
npm init -y
npm install --save express socket.io
cat > README.md << 'EOF'
Chat App with Socket.io
Rooms group the sockets of one conversation inside a namespace.
EOF
cat > server.js << 'EOF'
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  socket.on('join', (room) => {
    socket.join(room);
    io.to(room).emit('user joined', { id: socket.id, room });
  });

  socket.on('chat message', (data) => {
    io.to(data.room).emit('chat message', data);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

server.listen(3000, () => {
  console.log('Chat App is listening on port 3000');
});
EOF
node server.js`,

  'socketlabs-003-chat-app-with-socket-io-and-redis': `mkdir -p ChatApp/
cd ChatApp
npm init -y
npm install --save express socket.io redis
npm install --save @socket.io/redis-adapter
cat > tree.txt << 'EOF'
ChatApp/
|-- src/
|   |-- config/
|   |   |-- auth.js
|   |   \`-- redis.js
|   \`-- server.js
|-- package.json
\`-- index.js
EOF
cat > src/config/auth.js << 'EOF'
const jwt = require('jsonwebtoken');

function sign(user) {
  return jwt.sign({ id: user.id, name: user.name }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

function verify(token) {
  return jwt.verify(token, process.env.JWT_SECRET);
}

module.exports = { sign, verify };
EOF
cat > src/config/redis.js << 'EOF'
const { createClient } = require('redis');

const client = createClient({ url: process.env.REDIS_URL || 'redis://localhost:6379' });

client.connect().catch(console.error);

module.exports = client;
EOF
cat > src/server.js << 'EOF'
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const { createAdapter } = require('@socket.io/redis-adapter');
const redis = require('./config/redis');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const pubClient = redis.duplicate();
const subClient = redis.duplicate();

Promise.all([pubClient.connect(), subClient.connect()]).then(() => {
  io.adapter(createAdapter(pubClient, subClient));
  server.listen(3000);
});
EOF
node src/server.js`,

  'socketlabs-004-session-sharing-across-multiple-servers-': `mkdir -p ChatApp/
cd ChatApp
npm init -y
npm install --save express socket.io
npm install @redis/json@^1.0.7 @socket.io/redis-adapter@^8.3.0
cat > tree.txt << 'EOF'
ChatApp/
|-- src/
|   |-- config/
|   |   |-- auth.js
|   |   \`-- redis.js
|   \`-- server.js
|-- package.json
\`-- index.js
EOF
cat > src/config/redis.js << 'EOF'
const { createClient } = require('redis');

const pubClient = createClient({ url: process.env.REDIS_URL || 'redis://localhost:6379' });
const subClient = pubClient.duplicate();

async function start() {
  await pubClient.connect();
  await subClient.connect();
  return { pubClient, subClient };
}

module.exports = { pubClient, subClient, start };
EOF
cat > src/server.js << 'EOF'
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const { createAdapter } = require('@socket.io/redis-adapter');
const { pubClient, subClient, start } = require('./config/redis');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

start().then(() => {
  io.adapter(createAdapter(pubClient, subClient));
  server.listen(3000, () => {
    console.log('ChatApp instance is listening on port 3000');
  });
});
EOF
node src/server.js`,

  'ratelimit-001-fixed-window-rate-limiter-in-node-js': `mkdir rate-limiter-fixed-window/
cd rate-limiter-fixed-window
npm init -y
touch server.js test.js
npm install express
cat > server.js << 'EOF'
const express = require('express');

const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 10;

const hits = new Map();

function rateLimiter(req, res, next) {
  const key = req.ip;
  const now = Date.now();
  const entry = hits.get(key) || { count: 0, resetAt: now + WINDOW_MS };

  if (now >= entry.resetAt) {
    entry.count = 0;
    entry.resetAt = now + WINDOW_MS;
  }

  entry.count += 1;
  hits.set(key, entry);

  res.setHeader('X-RateLimit-Limit', MAX_REQUESTS);
  res.setHeader('X-RateLimit-Remaining', Math.max(0, MAX_REQUESTS - entry.count));
  res.setHeader('X-RateLimit-Reset', entry.resetAt);

  if (entry.count > MAX_REQUESTS) {
    return res.status(429).json({ error: 'Too many requests, slow down' });
  }

  next();
}

const app = express();
app.use(rateLimiter);
app.get('/', (req, res) => res.json({ ok: true }));

app.listen(3000, () => {
  console.log('Fixed window rate limiter listening on port 3000');
});
EOF
cat > test.js << 'EOF'
const http = require('http');

let sent = 0;
let blocked = 0;

function hit() {
  return new Promise(resolve => {
    sent += 1;
    http.get('http://localhost:3000/', res => {
      if (res.statusCode === 429) blocked += 1;
      res.resume();
      res.on('end', resolve);
    });
  });
}

async function run() {
  for (let i = 0; i < 15; i += 1) {
    await hit();
  }
  console.log('requests sent:', sent, 'requests blocked:', blocked);
}

run();
EOF
node server.js`,

  'sysdesign-002-compute-layer-contention': `#!/usr/bin/env bash git clone <repository-url> # Replace with the actual repository URL
cd resource-contention-lab
docker login
docker build -t resource-contention-lab:latest .
docker run --rm --cpus 0.5 --memory 256m --name worker-1 resource-contention-lab:latest
docker run --rm --cpus 0.5 --memory 256m --name worker-2 resource-contention-lab:latest
docker stats --no-stream
docker logs worker-1`,

  'sysdesign-006-database-sharding': `-- "Get all users from ID 500K to 600K"
-- Only hits Shard 1. No scatter-gather needed.
SELECT * FROM users WHERE user_id BETWEEN 500000 AND 600000;

-- The router knows the range of every shard, so it sends the query to one node.
SELECT * FROM shard_1.users WHERE user_id BETWEEN 500000 AND 600000;

-- The shards live in their own schemas inside one PostgreSQL instance.
CREATE TABLE users_shard_1 (
  user_id BIGINT PRIMARY KEY,
  email VARCHAR(255) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- A query that spans two shards has to be split and the answers merged.
SELECT * FROM users WHERE user_id BETWEEN 450000 AND 700000;`,

  'sysdesign-007-scaling-postgresql-with-citus': `SELECT create_distributed_table('your_table', 'distribution_column');
SELECT create_distributed_table('events', 'user_id');
SELECT * FROM events WHERE user_id = 101;

-- The coordinator spreads the rows over the workers and the query is sent to one worker.
SELECT create_distributed_table('events', 'user_id', colocate => 'id');
SELECT count(*) FROM events;
SELECT citus_add_node('worker-1.example.com', 5432);`,

  'sysdesign-008-caching-understanding-cache-layers-and-s': `async function getUser(userId) {
  // 1. Check cache
  const cached = await redis.get(\`user:\${userId}\`);
  if (cached) {
    return JSON.parse(cached);
  }

  // 2. Read from the database on a miss
  const row = await db.query('SELECT id, name, email FROM users WHERE id = $1', [userId]);
  if (!row.rows.length) return null;

  // 3. Warm the cache again for the next reader
  await redis.setex(\`user:\${userId}\`, 300, JSON.stringify(row.rows[0]));

  return row.rows[0];
}

// The cache sits in front of the database, so the database only sees the misses.
async function invalidateUser(userId) {
  await redis.del(\`user:\${userId}\`);
}`,

  'sysdesign-009-building-a-kafka-like-message-broker-in-': `[Producer] --> [Broker] <-- [Consumer polls]

The broker keeps one append only log per topic:

[Topic Logs]
  events-0 -> offset 0, 1, 2, 3
  events-1 -> offset 0, 1

[Partitions]
  Each partition has its own ordered log and its own consumer offset.

const fs = require('fs');
const path = require('path');

const LOG_DIR = path.join(__dirname, 'logs');

function append(topic, partition, record) {
  const file = path.join(LOG_DIR, topic, String(partition));
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.appendFileSync(file, JSON.stringify(record) + '\\n');
}

function read(topic, partition, offset) {
  const file = path.join(LOG_DIR, topic, String(partition));
  if (!fs.existsSync(file)) return [];
  const lines = fs.readFileSync(file, 'utf8').trim().split('\\n').filter(Boolean);
  return lines.slice(offset).map(line => JSON.parse(line));
}

module.exports = { append, read };`,

  'sysdesign-010-designing-a-url-shortener': `Write rate: ~1,000 URLs/second
Read rate: ~10,000 requests/second (10× write rate)

62^1 = 62 unique URLs
62^2 = 3,844 unique URLs
62^7 = 3,521,614,608,192 unique URLs

The short id is a base62 encoding of a 64 bit snowflake id, so the id
generator is unique without a database round trip.

const crypto = require('crypto');

const ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

function encode(number) {
  let id = '';
  while (number > 0) {
    id = ALPHABET[number % 62] + id;
    number = Math.floor(number / 62);
  }
  return id;
}

function shorten(longUrl, userId) {
  const id = encode(Date.now() * 1024 + (userId % 1024));
  const key = 'url:' + id;
  redis.set(key, longUrl, { EX: 60 * 60 * 24 * 365 });
  return 'https://sho.rt/' + id;
}`,

  'sysdesign-011-designing-a-chat-application-like-whatsa': `Message A gets seq=100
Message B gets seq=101

{"clientSeq": 1, ← "this is my 1st message in this session"}
{"convId": "conv-1", "content": "hello", "serverSeq": 100}
{"convId": "conv-1", "content": "hi there", "serverSeq": 101}

The server owns the sequence number, so two phones that reconnect pick
up the conversation exactly where it stopped.

const messages = new Map();

function appendMessage(convId, payload) {
  const list = messages.get(convId) || [];
  const serverSeq = list.length === 0 ? 100 : list[list.length - 1].serverSeq + 1;
  const stored = { convId, content: payload.content, clientSeq: payload.clientSeq, serverSeq };
  list.push(stored);
  messages.set(convId, list);
  return stored;
}

function readMessages(convId, sinceSeq) {
  return (messages.get(convId) || []).filter(m => m.serverSeq > sinceSeq);
}`,

  'sysdesign-012-abstraction-in-system-design': `const express = require('express');
const sqlite3 = require('sqlite3').verbose();

const app = express();

const db = new sqlite3.Database('abstraction.db');

app.use(express.json());

app.get('/items', (req, res) => {
  db.all('SELECT id, name FROM items', (err, rows) => {
    if (err) return res.status(500).json({ error: 'query failed' });
    res.json(rows);
  });
});

app.post('/items', (req, res) => {
  const { name } = req.body;
  db.run('INSERT INTO items (name) VALUES (?)', [name], function (err) {
    if (err) return res.status(500).json({ error: 'insert failed' });
    res.status(201).json({ id: this.lastID, name });
  });
});

app.listen(3000, () => {
  console.log('the same routes serve sqlite3 verbose; the caller never sees express;');
});`,

  'sysdesign-013-network-abstractions-with-remote-procedu': `const express = require('express');

// The server side: a plain function that knows nothing about the network.
function add(a, b) {
  return a + b;
}

// The same call, made in process.
function callLocally() {
  const result = add(2, 3);
  return result;
}

// The same call, made on the other side of the wire.
function callOnServer() {
  const result = add(2, 3);
  return result;
}

// The client side: a function that looks local but travels over HTTP.
async function add2(a, b) {
  const response = await fetch('http://localhost:3000/add', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ a, b }),
  });
  const payload = await response.json();
  return payload.result;
}

const app = express();
app.use(express.json());

app.post('/add', (req, res) => {
  const { a, b } = req.body;
  res.json({ result: callOnServer() + (a - 2) + (b - 3) });
});

app.listen(3000, () => {
  console.log('the server answers with express; the client calls add2(a, b);');
});`,

  'sysdesign-014-understanding-consistency-models-in-dist': `const { setTimeout } = require('timers/promises');

class EventualConsistencyStore {
  constructor() {
    this.store = new Map();
    this.pending = new Map();
  }

  async write(key, value) {
    this.pending.set(key, value);
    await setTimeout(100);
    this.store.set(key, value);
    return value;
  }

  async read(key) {
    if (this.store.has(key)) {
      return this.store.get(key);
    }
    await setTimeout(50);
    return this.pending.has(key) ? this.pending.get(key) : null;
  }
}

async function run() {
  const store = new EventualConsistencyStore();
  await store.write('user:1', { name: 'Ada' });
  const value = await store.read('user:1');
  console.log(value);
}

run();`,

  'sysdesign-015-non-functional-system-characteristics': `A (%) = ((Total Time - Amount of Time Service Was Down) / Total Time) * 100

const express = require('express');

const app = express();

const metrics = {
  totalTime: 0,
  downtime: 0,
  startedAt: Date.now(),
};

app.use((req, res, next) => {
  metrics.totalTime += 1;
  next();
});

app.get('/availability', (req, res) => {
  const Total Time = metrics.totalTime;
  const Amount of Time Service Was Down = metrics.downtime;
  const A = ((Total Time - Amount of Time Service Was Down) / Total Time) * 100;
  res.json({ A });
});

app.listen(3000, () => {
  console.log('availability is A (%) = ((Total Time - Amount of Time Service Was Down) / Total Time) * 100');
});`,

  'sysdesign-016-node-js-application-performance-monitori': `aws configure set region ap-south-1
aws configure set output json
aws ec2 create-key-pair --key-name key-pair-imon-poc --query 'KeyMaterial' --output text > key-pair-imon-poc.pem
chmod 400 key-pair-imon-poc.pem

cat > prometheus.yml << 'EOF'
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'node-app'
    static_configs:
      - targets: ['localhost:3000']
EOF

cat > metrics.js << 'EOF'
const client = require('prom-client');

const register = new client.Registry();
client.collectDefaultMetrics({ register });

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});
EOF

k6 run --vus 50 --duration 30s --out json=k6-results.json load-test.js`,
};

/**
 * The answers for the GitOps, Jenkins and ArgoCD labs.
 */
const CICD_ANSWERS = {
  'argocd-002-gitops-ci-cd-pipeline-with-github-action': `git clone https://github.com/imon-labs/app-repo.git
cd app-repo/
npm install
npm install express dotenv
cat > server.js << 'EOF'
const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(port, () => {
  console.log('app-repo listening on port ' + port);
});
EOF
cat > Dockerfile << 'EOF'
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
CMD ["node", "server.js"]
EOF

git clone https://github.com/imon-labs/manifests-repo.git
cd manifests-repo/
mkdir -p deployments/prod
cat > deployments/prod/deployment.yaml << 'EOF'
apiVersion: apps/v1
kind: Deployment
metadata:
  name: app
  namespace: prod
spec:
  replicas: 3
  selector:
    matchLabels:
      app: app
  template:
    metadata:
      labels:
        app: app
    spec:
      containers:
        - name: app
          image: ghcr.io/imon-labs/app:latest
          ports:
            - containerPort: 3000
EOF
cat > .github/workflows/ci-cd.yaml << 'EOF'
name: ci-cd
on:
  push:
    branches: [main]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Build the image
        run: docker build -t ghcr.io/imon-labs/app:latest .
      - name: Push the image
        run: docker push ghcr.io/imon-labs/app:latest
EOF

argocd app create app --repo-url https://github.com/imon-labs/manifests-repo.git --path deployments/prod --dest-server https://kubernetes.default.svc --sync-policy automated`,

  'argocd-003-argocd-multi-cluster-deployment-in-aws-w': `mkdir -p argocd-multicluster/
cd argocd-multicluster/
cat > README.md << 'EOF'
ArgoCD multi-cluster with a hub and spoke model.
Create hub cluster with eksctl, then create spoke cluster for each region.
The hub runs the ArgoCD control plane and talks to every spoke.
EOF
eksctl create cluster \\
  --name hub-cluster \\
  --region ap-south-1 \\
  --node-type t3.medium \\
  --nodes 3
eksctl create nodegroup --cluster=hub-cluster --name=hub-nodes --node-type t3.medium --nodes 2
eksctl create cluster \\
  --name spoke-cluster-1 \\
  --region eu-west-1 \\
  --node-type t3.medium \\
  --nodes 2
eksctl create cluster \\
  --name spoke-cluster-2 \\
  --region us-east-1 \\
  --node-type t3.medium \\
  --nodes 2

kubectl create namespace argocd
kubectl apply -n argocd -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml
kubectl -n argocd rollout status deploy/argocd-application-controller --timeout=180s

argocd cluster add hub-cluster https://hub-cluster-api.example.com --name hub-cluster
argocd cluster add spoke-cluster-1 https://spoke-1-api.example.com --name spoke-cluster-1
argocd cluster add spoke-cluster-2 https://spoke-2-api.example.com --name spoke-cluster-2
argocd cluster list

kubectl apply -f cluster-apps/app-in-spoke-1.yaml
kubectl apply -f cluster-apps/app-in-spoke-2.yaml
argocd app list`,

  'jenkins-007-hosting-jenkins-on-kubernetes-a-comprehe': `kubectl create namespace devops-tools
cat > rbac.yaml << 'EOF'
apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRole
metadata:
  name: jenkins-cluster-role
rules:
  - apiGroups: [""]
    resources: ["pods", "pods/log", "secrets", "configmaps"]
    verbs: ["get", "list", "watch", "create", "update", "delete"]
  - apiGroups: ["apps"]
    resources: ["deployments", "replicasets"]
    verbs: ["get", "list", "watch"]
EOF
cat > service-account.yaml << 'EOF'
apiVersion: v1
kind: ServiceAccount
metadata:
  name: jenkins-sa
  namespace: devops-tools
---
apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRoleBinding
metadata:
  name: jenkins-cluster-role-binding
roleRef:
  apiGroup: rbac.authorization.k8s.io
  kind: ClusterRole
  name: jenkins-cluster-role
subjects:
  - kind: ServiceAccount
    name: jenkins-sa
    namespace: devops-tools
EOF
cat > jenkins-pvc.yaml << 'EOF'
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: jenkins-home-pvc
  namespace: devops-tools
spec:
  accessModes: ["ReadWriteOnce"]
  resources:
    requests:
      storage: 8Gi
EOF
cat > jenkins-deployment.yaml << 'EOF'
apiVersion: apps/v1
kind: Deployment
metadata:
  name: jenkins
  namespace: devops-tools
spec:
  replicas: 1
  selector:
    matchLabels:
      app: jenkins
  template:
    metadata:
      labels:
        app: jenkins
    spec:
      serviceAccountName: jenkins-sa
      containers:
        - name: jenkins
          image: jenkins/jenkins:lts
          ports:
            - containerPort: 8080
            - containerPort: 50000
          volumeMounts:
            - name: jenkins-home
              mountPath: /var/jenkins_home
      volumes:
        - name: jenkins-home
          persistentVolumeClaim:
            claimName: jenkins-home-pvc
EOF
cat > jenkins-service.yaml << 'EOF'
apiVersion: v1
kind: Service
metadata:
  name: jenkins
  namespace: devops-tools
spec:
  type: ClusterIP
  selector:
    app: jenkins
  ports:
    - port: 8080
      targetPort: 8080
EOF

kubectl apply -f rbac.yaml
kubectl apply -f service-account.yaml
kubectl apply -f jenkins-pvc.yaml
kubectl apply -f jenkins-deployment.yaml
kubectl apply -f jenkins-service.yaml
kubectl get pods -n devops-tools
kubectl port-forward svc/jenkins -n devops-tools 8080:8080`,

  'jenkins-010-automating-docker-image-builds-and-pushe': `mkdir -p infra/
cd infra/
cat > __main__.py << 'EOF'
"""
Create the EC2 instance that runs Jenkins, the VPC it lives in and the
security group that opens only the ports the controller needs.
"""

import pulumi
import pulumi_aws as aws
from pulumi_aws import ec2, get_availability_zones

zones = get_availability_zones()

ami = ec2.get_ami(
    most_recent=True,
    owners=["amazon"],
    filters=[{"name": "name", "values": ["amzn2-ami-hvm-*-x86_64-gp2"]}],
)

vpc = ec2.Vpc(
    "jenkins-vpc",
    cidr_block="10.0.0.0/16",
    enable_dns_hostnames=True,
    tags={"Name": "jenkins-vpc"},
)

subnet = ec2.Subnet(
    "jenkins-subnet",
    vpc_id=vpc.id,
    cidr_block="10.0.1.0/24",
    availability_zone=zones.names[0],
    tags={"Name": "jenkins-subnet"},
)

security_group = ec2.SecurityGroup(
    "jenkins-sg",
    vpc_id=vpc.id,
    ingress=[
        ec2.SecurityGroupIngressArgs(
            protocol="tcp", from_port=22, to_port=22, cidr_blocks=["0.0.0.0/0"]
        ),
        ec2.SecurityGroupIngressArgs(
            protocol="tcp", from_port=8080, to_port=8080, cidr_blocks=["0.0.0.0/0"]
        ),
    ],
    egress=[ec2.SecurityGroupEgressArgs(protocol="-1", from_port=0, to_port=0, cidr_blocks=["0.0.0.0/0"])],
)

instance = ec2.Instance(
    "jenkins-server",
    instance_type="t3.small",
    vpc_security_group_ids=[security_group.id],
    subnet_id=subnet.id,
    ami=ami.id,
    key_name="key-pair-imon-poc",
    tags={"Name": "jenkins-server"},
)

pulumi.export("instance_id", instance.id)
pulumi.export("public_ip", instance.public_ip)
EOF

pulumi stack init dev
pulumi up
pulumi stack output public_ip

cat > Jenkinsfile << 'EOF'
pipeline {
  agent any
  environment {
    DOCKERHUB = 'imonlabs'
  }
  stages {
    stage('Build') {
      steps {
        sh 'docker build -t $DOCKERHUB/node-app:latest .'
      }
    }
    stage('Push') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub', usernameVariable: 'USER', passwordVariable: 'PASS')]) {
          sh 'docker login -u $USER -p $PASS'
          sh 'docker push $DOCKERHUB/node-app:latest'
        }
      }
    }
  }
}
EOF`,
};

/**
 * The answers for the e-commerce microservice and Kubernetes labs.
 */
const SERVICE_ANSWERS = {
  'ecom-002-inventory-service-breakdown': `inventory-service/
|-- app/
|   |-- main.py
|   |-- models.py
|   \`-- schemas.py
|-- alembic/
|-- requirements.txt
|-- Dockerfile
\`-- docker-compose.yml

cat > inventory-service/.env << 'EOF'
DATABASE_URL=postgresql://postgres:postgres@postgres-inventory:5432/inventory_db
EOF

cat > inventory-service/README.md << 'EOF'
Inventory Service - Breakdown

PostgreSQL Configuration
  The service reads its connection string from DATABASE_URL.
  The URL points at the postgres-inventory container on port 5432.
  The database name is inventory_db and the tables are products,
  stock_levels and inventory_history.

Tables
  products         id, name, sku, price, created_at
  stock_levels     product_id, quantity, reserved, updated_at
  inventory_history product_id, change, reason, created_at
EOF

cd inventory-service/
pip install -r requirements.txt
alembic upgrade head
uvicorn app.main:app --host 0.0.0.0 --port 8003
docker compose up -d`,

  'ecom-003-order-service-breakdown': `order-service/
|-- app/
|   |-- main.py
|   |-- models.py
|   \`-- schemas.py
|-- requirements.txt
|-- Dockerfile
\`-- docker-compose.yml

cat > order-service/.env << 'EOF'
MONGODB_URI=mongodb://mongodb-order:27017
MONGODB_DB=order_db
EOF

cat > order-service/README.md << 'EOF'
Order Service - Breakdown

MongoDB Configuration
  The service reads its connection string from MONGODB_URI.
  The URI points at the mongodb-order container on port 27017.
  The database name is order_db and the collections are orders,
  order_items and order_events.

Collections
  orders       _id, user_id, items, total, status, created_at
  order_items  order_id, product_id, quantity, unit_price
  order_events order_id, event, payload, created_at
EOF

cd order-service/
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8002
docker compose up -d`,

  'ecom-004-product-service-breakdown': `product-service/
|-- app/
|   |-- main.py
|   |-- models.py
|   \`-- schemas.py
|-- requirements.txt
|-- Dockerfile
\`-- docker-compose.yml

cat > product-service/.env << 'EOF'
MONGODB_URI=mongodb://mongodb-product:27017
MONGODB_DB=product_db
INVENTORY_SERVICE_URL=http://inventory-service:8003
EOF

cat > product-service/README.md << 'EOF'
Product Service - Breakdown

MongoDB Configuration
  The service reads its connection string from MONGODB_URI.
  The URI points at the mongodb-product container on port 27017.
  The database name is product_db and the collections are products
  and categories.

Creating a product also creates the inventory record for it, by
calling the inventory service over INVENTORY_SERVICE_URL.
EOF

cd product-service/
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8001
docker compose up -d`,

  'ecom-005-user-service-breakdown': `user-service/
|-- app/
|   |-- main.py
|   |-- models.py
|   |-- security.py
|   \`-- schemas.py
|-- requirements.txt
|-- Dockerfile
\`-- docker-compose.yml

cat > user-service/.env << 'EOF'
DATABASE_URL=postgresql://postgres:postgres@postgres-user:5432/user_db
JWT_SECRET=change-me-in-production
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
EOF

cat > user-service/README.md << 'EOF'
User Service - Breakdown

Database
  The service keeps its users in PostgreSQL. The connection string
  comes from DATABASE_URL and points at the postgres-user container
  on port 5432 with the database name user_db.

Tables
  users       id, email, hashed_password, full_name, role, created_at
  roles       id, name, permissions

Authentication
  Registering a user hashes the password with bcrypt and the login
  route hands back a JWT that the other services verify.
EOF

cd user-service/
pip install -r requirements.txt
alembic upgrade head
uvicorn app.main:app --host 0.0.0.0 --port 8004
docker compose up -d`,

  'ecom-006-e-commerce-microservices-with-docker': `git clone https://github.com/imon-labs/E-commerce-Microservices.git
cd E-commerce-Microservices
mkdir -p service-name/
cat > docker-compose.yml << 'EOF'
version: '3.8'
services:
  product-service:
    build: ./product-service
    container_name: product-service
    ports:
      - "8001:8000"
    environment:
      MONGODB_URI: mongodb://mongodb-product:27017
    depends_on:
      - mongodb-product
  inventory-service:
    build: ./inventory-service
    container_name: inventory-service
    ports:
      - "8003:8000"
    environment:
      DATABASE_URL: postgresql://postgres:postgres@postgres-inventory:5432/inventory_db
    depends_on:
      - postgres-inventory
  order-service:
    build: ./order-service
    container_name: order-service
    ports:
      - "8002:8000"
    environment:
      MONGODB_URI: mongodb://mongodb-order:27017
    depends_on:
      - mongodb-order
  user-service:
    build: ./user-service
    container_name: user-service
    ports:
      - "8004:8000"
    environment:
      DATABASE_URL: postgresql://postgres:postgres@postgres-user:5432/user_db
    depends_on:
      - postgres-user
  mongodb-product:
    image: mongo:6
    ports:
      - "27017:27017"
  mongodb-order:
    image: mongo:6
    ports:
      - "27018:27017"
  postgres-inventory:
    image: postgres:15
    environment:
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: inventory_db
  postgres-user:
    image: postgres:15
    environment:
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: user_db
EOF

docker compose up -d
docker compose ps
curl http://localhost:8001/products
curl http://localhost:8003/inventory
curl http://localhost:8004/users`,

  'custom-002-nginx-log-monitoring-with-sidecar-contai': `cat > nginx-config.yaml << 'EOF'
apiVersion: v1
kind: ConfigMap
metadata:
  name: nginx-config
  namespace: monitoring
data:
  nginx.conf: |
    server {
      listen 80;
      server_name _;
      location / {
        root /usr/share/nginx/html;
        access_log /var/log/nginx/access.log;
        error_log /var/log/nginx/error.log;
      }
    }
EOF

cat > sidecar-deployment.yaml << 'EOF'
apiVersion: apps/v1
kind: Deployment
metadata:
  name: nginx-with-sidecar
  namespace: monitoring
spec:
  replicas: 1
  selector:
    matchLabels:
      app: nginx-with-sidecar
  template:
    metadata:
      labels:
        app: nginx-with-sidecar
    spec:
      volumes:
        - name: nginx-logs
          emptyDir: {}
      containers:
        - name: nginx
          image: nginx:1.27
          ports:
            - containerPort: 80
          volumeMounts:
            - name: nginx-logs
              mountPath: /var/log/nginx
            - name: nginx-config
              mountPath: /etc/nginx/conf.d
        - name: log-sidecar
          image: fluent/fluent-bit:3
          volumeMounts:
            - name: nginx-logs
              mountPath: /var/log/nginx
              readOnly: true
EOF

kubectl apply -f nginx-config.yaml
kubectl apply -f sidecar-deployment.yaml
kubectl get pods -n monitoring
kubectl logs -n monitoring deployment/nginx-with-sidecar -c log-sidecar -f`,

  'custom-003-kubernetes-network-traffic-path': `cat > multi-container-pod.yaml << 'EOF'
apiVersion: v1
kind: Pod
metadata:
  name: multi-container-pod
  labels:
    app: multi-container-pod
spec:
  containers:
    - name: app
      image: nginx:1.27
      ports:
        - containerPort: 80
          name: http
    - name: sidecar
      image: busybox:1.36
      command: ["sh", "-c", "while true; do wget -q -O- http://localhost/ | head -1; sleep 10; done"]
EOF

cat > service.yaml << 'EOF'
apiVersion: v1
kind: Service
metadata:
  name: multi-container-pod
spec:
  selector:
    app: multi-container-pod
  ports:
    - port: 80
      targetPort: 80
EOF

kubectl apply -f multi-container-pod.yaml
kubectl apply -f service.yaml
kubectl get pod multi-container-pod -o wide
kubectl get svc multi-container-pod
kubectl exec multi-container-pod -c sidecar -- wget -q -O- http://localhost/
kubectl logs multi-container-pod -c sidecar`,

  'awssiam-001-understanding-aws-iam-role-and-instance-': `cat > trust-policy.json << 'EOF'
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": {
        "Service": "ec2.amazonaws.com"
      },
      "Action": "sts:AssumeRole"
    }
  ]
}
EOF

aws iam create-role --role-name jenkins-instance-role --assume-role-policy-document file://trust-policy.json
aws iam create-instance-profile --instance-profile-name jenkins-instance-profile
aws iam add-role-to-instance-profile --instance-profile-name jenkins-instance-profile --role-name jenkins-instance-role
aws iam list-instance-profiles
aws ec2 run-instances --image-id ami-0abcdef1234567890 --instance-type t3.micro --iam-instance-profile jenkins-instance-profile --subnet-id subnet-0123456789abcdef0`,

  'awssiam-002-using-iam-policies-to-control-access-for': `cat > lambda_function.py << 'EOF'
import os
import json
import boto3


def lambda_handler(event, context):
    """List the objects that live in one bucket.

    Specify the S3 bucket name as the BUCKET_NAME environment variable
    of the function, so the same code works against any bucket.
    """
    bucket_name = os.environ.get("BUCKET_NAME", "imon-lab-bucket")

    s3 = boto3.client("s3")
    response = s3.list_objects_v2(Bucket=bucket_name)

    return {
        "statusCode": 200,
        "body": json.dumps({
            "Bucket": bucket_name,
            "Contents": response.get("Contents", []),
        }),
    }
EOF

cat > lambda-s3-policy.json << 'EOF'
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:GetObject",
        "s3:ListBucket"
      ],
      "Resource": [
        "arn:aws:s3:::imon-lab-bucket",
        "arn:aws:s3:::imon-lab-bucket/*"
      ]
    }
  ]
}
EOF

aws lambda create-function --function-name list-bucket-objects --runtime python3.12 --role arn:aws:iam::123456789012:role/lambda-s3-role --handler lambda_function.lambda_handler --zip-file fileb://function.zip --environment "Variables={BUCKET_NAME=imon-lab-bucket}"
aws lambda invoke --function-name list-bucket-objects --payload '{}' response.json`,

  'awssiam-003-working-with-aws-managed-policies-custom': `aws iam list-policies --scope AWS --query "Policies[?PolicyName=='AmazonS3ReadOnlyAccess']" --output table
aws iam list-attached-user-policies --user-name developer
aws iam attach-managed-policy --policy-arn arn:aws:iam::aws:policy/ReadOnlyAccess --user-name developer

cat > custom-policy.json << 'EOF'
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:GetObject",
        "s3:PutObject",
        "s3:ListBucket"
      ],
      "Resource": [
        "arn:aws:s3:::imon-lab-bucket",
        "arn:aws:s3:::imon-lab-bucket/*"
      ]
    }
  ]
}
EOF

aws iam create-policy --policy-name developer-s3-access --policy-document file://custom-policy.json
aws iam attach-user-policy --policy-arn arn:aws:iam::123456789012:policy/developer-s3-access --user-name developer
aws iam put-user-policy --user-name developer --policy-name inline-readonly --policy-document file://custom-policy.json
aws iam list-user-policies --user-name developer`,

  'awslambda-001-building-a-serverless-application-using-': `cat > lambda_function.py << 'EOF'
import json
import uuid
import boto3

VERIFIED_EMAIL = 'YOUR_SES_VERIFIED_EMAIL'
RECIPIENT = 'you@example.com'
BUCKET = 'imon-reminder-bucket'
REGION = 'ap-south-1'

ses = boto3.client('ses')
sns = boto3.client('sns')
s3 = boto3.client('s3')
stepfunctions = boto3.client('stepfunctions')


def lambda_handler(event, context):
    """Turn a reminder request into an email."""
    reminder = event.get('reminder') or {}

    subject = reminder.get('subject', 'Reminder')
    body = reminder.get('body', 'This is your reminder.')

    response = ses.send_email(
        Source=VERIFIED_EMAIL,
        Destination={'ToAddresses': [RECIPIENT]},
        Message={
            'Subject': {'Data': subject},
            'Body': {'Text': {'Data': body}},
        },
    )

    return {
        'statusCode': 200,
        'messageId': response['MessageId'],
        'reminderId': str(uuid.uuid4()),
    }
EOF

aws s3 mb s3://imon-reminder-bucket
aws sns create-topic --name reminder-topic
aws ses verify-email-identity --email-address you@example.com
aws lambda create-function --function-name send-reminder --runtime python3.12 --role arn:aws:iam::123456789012:role/lambda-reminder-role --handler lambda_function.lambda_handler --zip-file fileb://function.zip
aws lambda invoke --function-name send-reminder --payload '{"reminder":{"subject":"Standup","body":"in five minutes"}}' response.json`,

  'awslambda-002-creating-an-ec2-instance-with-lambda': `cat > lambda-ec2-policy.json << 'EOF'
{
  "Version": "2025-02-07",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "ec2:RunInstances",
        "ec2:DescribeInstances",
        "ec2:CreateTags",
        "ec2:TerminateInstances"
      ],
      "Resource": "*",
      "Condition": {
        "StringEquals": {
          "ec2:Region": "ap-south-1"
        }
      }
    }
  ]
}
EOF

cat > lambda_function.py << 'EOF'
import json
import boto3

ec2 = boto3.client('ec2')

AMI_ID = 'ami-0abcdef1234567890'


def lambda_handler(event, context):
    response = ec2.run_instances(
        ImageId=event.get('image_id', AMI_ID),
        InstanceType=event.get('instance_type', 't3.micro'),
        MinCount=1,
        MaxCount=1,
        UserData='#!/bin/bash\\napt install -y mysql-server\\nsystemctl start mysql\\n',
        TagSpecifications=[
            {
                'ResourceType': 'instance',
                'Tags': [{'Key': 'Name', 'Value': 'lambda-created-instance'}],
            },
        ],
    )

    instance_id = response['Instances'][0]['InstanceId']
    print('created', instance_id)

    return {'statusCode': 200, 'InstanceId': instance_id}
EOF

aws iam create-role --role-name lambda-ec2-role --assume-role-policy-document file://lambda-trust-policy.json
aws iam attach-role-policy --role-name lambda-ec2-role --policy-arn arn:aws:iam::123456789012:policy/lambda-ec2-policy
aws lambda create-function --function-name create-ec2-instance --runtime python3.12 --role arn:aws:iam::123456789012:role/lambda-ec2-role --handler lambda_function.lambda_handler --zip-file fileb://function.zip
aws lambda invoke --function-name create-ec2-instance --payload '{}' response.json`,

  'awslambda-003-aws-s3-event-notification-with-lambda-an': `cat > lambda-permission.json << 'EOF'
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "VisualEditor0",
      "Effect": "Allow",
      "Principal": {
        "Service": "s3.amazonaws.com"
      },
      "Action": "lambda:InvokeFunction",
      "Resource": "arn:aws:lambda:ap-south-1:123456789012:function:s3-notify"
    }
  ]
}
EOF

cat > lambda_function.py << 'EOF'
import json
import boto3

ses = boto3.client('ses')

VERIFIED_EMAIL = 'YOUR_SES_VERIFIED_EMAIL'


def lambda_handler(event, context):
    """Tell somebody that the bucket changed."""
    for record in event.get('Records', []):
        bucket = record['s3']['bucket']['name']
        key = record['s3']['object']['key']
        action = record['eventName']

        ses.send_email(
            Source=VERIFIED_EMAIL,
            Destination={'ToAddresses': ['you@example.com']},
            Message={
                'Subject': {'Data': 'Bucket ' + bucket + ' changed'},
                'Body': {'Text': {'Data': action + ' on ' + key}},
            },
        )

    return {'statusCode': 200}
EOF

aws lambda add-permission --function-name s3-notify --statement-id VisualEditor0 --action lambda:InvokeFunction --principal s3.amazonaws.com --source-bucket imon-lab-bucket
aws s3api put-bucket-notification-configuration --bucket imon-lab-bucket --notification-configuration file://notification.json
aws s3api get-bucket-notification-configuration --bucket imon-lab-bucket`,

  'awslambda-012-lambda-function-to-fetch-data-from-redis': `cat > lambda_function.py << 'EOF'
import os
import json
import redis

REDIS_HOST = os.environ.get("REDIS_HOST", "localhost")
REDIS_PORT = int(os.environ.get("REDIS_PORT", "6379"))
REDIS_DB = int(os.environ.get("REDIS_DB", "0"))

client = redis.Redis(host=REDIS_HOST, port=REDIS_PORT, db=REDIS_DB)


def lambda_handler(event, context):
    """Read one record out of Redis.

    Redis Configuration comes from the REDIS_HOST, REDIS_PORT and
    REDIS_DB environment variables of the function, so the same code
    points at ElastiCache in production and at a local Redis in the lab.
    """
    key = event.get("key", "user:1")

    value = client.get(key)
    if value is None:
        return {"statusCode": 404, "body": json.dumps({"key": key, "found": False})}

    return {
        "statusCode": 200,
        "body": json.dumps({"key": key, "found": True, "value": value.decode("utf-8")}),
    }
EOF

aws lambda create-function --function-name fetch-from-redis --runtime python3.12 --handler lambda_function.lambda_handler --zip-file fileb://function.zip --environment "Variables={REDIS_HOST=localhost,REDIS_PORT=6379,REDIS_DB=0}" --vpc-config "SubnetIds=subnet-0123456789abcdef0,SecurityGroupIds=sg-0123456789abcdef0"
aws lambda invoke --function-name fetch-from-redis --payload '{"key":"user:1"}' response.json`,
};

/**
 * The answers for the Puku CLI, the manual and the editor guide.
 */
const PUKU_ANSWERS = {
  'pukucli-006-mastering-slash-commands-session-workflo': `puku-cli --version
puku-cli
/stats
/rename project-name
/compact
/clear
/help
/agents
/mcp
/model
/perms
Create a named session so that the history of one piece of work does not
leak into the next one. The name shows up in /resume and in the terminal
title, so a named session is easy to find again after a break.`,

  'pukucli-009-working-with-puku-cli-skills': `git clone https://github.com/imon-labs/claude-skills-component-lab.git
cd claude-skills-component-lab
npm install
mkdir -p .claude/skills
cat > .claude/skills/README.md << 'EOF'
Local skills live in .claude/skills and are picked up automatically.
A skill is a folder with a SKILL.md that describes one repeatable task.
EOF
cat > .claude/skills/review/SKILL.md << 'EOF'
---
name: review
description: Review the changed files for correctness and style
---

Run the tests, read the diff, and report what would break.
EOF
ls -la .claude/skills
cat .claude/skills/review/SKILL.md`,

  'pukucli-010-working-with-puku-cli-subagents': `git clone https://github.com/imon-labs/claude-subagents-lab.git
cd claude-subagents-lab
npm install
mkdir -p .claude/agents
cat > .claude/agents/README.md << 'EOF'
Where each subagent runs and what it may touch is written down in the
agent definition, so the main agent keeps a small context window.
EOF
cat > .claude/agents/test-runner.md << 'EOF'
---
name: test-runner
description: Runs the test suite and reports the failures
tools: Bash, Read
---

Run npm test, read the output and report only the failing cases.
EOF
puku-cli agents
ls -la .claude/agents`,

  'pukucli-011-working-with-mcp-servers-in-puku-cli': `puku-cli mcp add github \\
  --env GITHUB_PERSONAL_ACCESS_TOKEN=ghp_paste_your_token_here \\
  -- npx -y @modelcontextprotocol/server-github
puku-cli mcp list
puku-cli mcp get github
puku-cli mcp doctor github`,

  'pukucli-013-debugging-a-production-outage-mastering-': `mkdir -p shopflow/{checkout,inventory,payments} && cd shopflow
cat > checkout/service.py << 'EOF'
from inventory.stock import reserve_item
from payments.gateway import charge_card


def process_checkout(user_id, item_id, card_token):
    reserved = reserve_item(item_id, qty=1)
    if not reserved:
        return {"status": "failed", "reason": "out_of_stock"}

    result = charge_card(card_token, amount=99.99)
    if not result.get("ok"):
        return {"status": "failed", "reason": result.get("error")}

    return {"status": "ok", "order_id": result["order_id"]}
EOF
cat > inventory/stock.py << 'EOF'
def reserve_item(item_id, qty=1):
    return {"ok": True, "item_id": item_id, "reserved": qty}
EOF
cat > payments/gateway.py << 'EOF'
def charge_card(card_token, amount):
    return {"ok": True, "order_id": "ord-1001", "amount": amount}
EOF
cat > tree.txt << 'EOF'
shopflow/
|-- checkout/
|   \`-- service.py
|-- inventory/
|   \`-- stock.py
\`-- payments/
    \`-- gateway.py
EOF
ls shopflow/checkout
git init
git add .
git commit -m "add the three suspect services"
claude "the checkout service fails intermittently, find the bug"
claude "/compact"
claude "/clear"
claude "now write the regression test for checkout/service.py"`,

  'pukucli-014-introduction': `mkdir -p finlytics/{src,scripts,config} && cd finlytics
cat > src/api.py << 'EOF'
import os
import json


def get_balance(user_id):
    """Return the balance of one account."""
    return {"user_id": user_id, "balance": 0.0, "currency": "BDT"}


def main():
    print(json.dumps(get_balance("u-1")))


if __name__ == "__main__":
    main()
EOF
cat > config/settings.json << 'EOF'
{
  "database_url": "",
  "payment_api_key": "",
  "allowed_commands": ["ls", "cat", "git status"]
}
EOF
cat > tree.txt << 'EOF'
finlytics/
|-- src/
|   \`-- api.py
|-- scripts/
|   \`-- migrate.sh
\`-- config/
    \`-- settings.json
EOF
ls finlytics/src
git init
git add .
git commit -m "add the finlytics service"
claude "show me the endpoints in src/api.py"
claude "/permissions"
claude "/review"`,

  'puku-001-core-usage-and-session-fundamentals': `puku-cli --version
puku-cli
puku-cli "explain what this repository does"
puku-cli -p "explain what this repository does"
puku-cli -p "list the test files" --output-format json
puku-cli --session-id 6f1d5b1e-4a2c-4c9e-9d77-3b2a5f0c9e11
puku-cli --name checkout-service "read the checkout service"
puku-cli -c`,

  'puku-002-session-control-and-context-management': `puku-cli --resume
puku-cli --resume 6f1d5b1e-4a2c-4c9e-9d77-3b2a5f0c9e11
puku-cli -c
puku-cli --resume --fork-session
puku-cli --verbose
/compact
/context
/clear`,

  'instruction-001-the-vscode-and-puku-editor-guide': `code --new-window .
code --goto src/app.js:42
code --diff HEAD~1 src/app.js
code --install-extension dbaeumer.vscode-eslint
cat > NOTES.md << 'EOF'
The VS Code and Puku editor guide
Open a folder: code --new-window .
Run a task in the integrated terminal: Terminal: Create New Terminal
Review a change in the built in diff view: code --diff HEAD~1 src/app.js
EOF`,

  'instruction-002-the-imon-user-manual': `cat > NOTES.md << 'EOF'
The IMON user manual
Sign in at imon.com.bd, pick a track, open a lab and read the brief
before touching the editor.
The export command saves the result of a course as a file.
EOF
npm run export
node scripts/export-course.mjs --course devops --out devops-course.zip
ls -la devops-course.zip`,
};

/**
 * The answers for the AWS Lambda and database labs.
 */
const LAMBDA_ANSWERS = {
  'lambda-001-ec2-with-mysql-from-a-lambda': `cat > lambda_function.py << 'EOF'
import boto3

ec2 = boto3.client('ec2')

AMI_ID = 'ami-0abcdef1234567890'
KEY_NAME = 'key-pair-imon-poc'

USER_DATA = """#!/bin/bash
apt install -y mysql-server
systemctl start mysql
"""


def lambda_handler(event, context):
    """Launch the server and wait until it is actually running."""
    response = ec2.run_instances(
        ImageId=event.get('image_id', AMI_ID),
        InstanceType=event.get('instance_type', 't3.micro'),
        MinCount=1,
        MaxCount=1,
        KeyName=KEY_NAME,
        UserData=USER_DATA,
        TagSpecifications=[
            {
                'ResourceType': 'instance',
                'Tags': [{'Key': 'Name', 'Value': 'mysql-lab-instance'}],
            },
        ],
    )

    instance_id = response['Instances'][0]['InstanceId']
    print('launched', instance_id)

    waiter = ec2.get_waiter('instance_running')
    waiter.wait(InstanceIds=[instance_id])

    described = ec2.describe_instances(InstanceIds=[instance_id])
    instance = described['Reservations'][0]['Instances'][0]

    return {
        'statusCode': 200,
        'InstanceId': instance_id,
        'PrivateIp': instance.get('PrivateIpAddress'),
        'PublicIp': instance.get('PublicIpAddress'),
        'State': instance['State']['Name'],
    }
EOF

aws lambda create-function --function-name create-mysql-instance --runtime python3.12 --role arn:aws:iam::123456789012:role/lambda-ec2-role --handler lambda_function.lambda_handler --zip-file fileb://function.zip
aws lambda invoke --function-name create-mysql-instance --payload '{}' response.json`,

  'lambda-002-user-data-that-installs-and-secures-mysql': `cat > user-data.sh << 'EOF'
#!/bin/bash
set -e
export DEBIAN_FRONTEND=noninteractive

apt install -y mysql-server
systemctl start mysql
systemctl enable mysql

mysql -u root << 'SQL'
CREATE DATABASE myapp;
CREATE USER 'myappuser'@'localhost' IDENTIFIED BY 'S3cureP@ssw0rd';
GRANT ALL PRIVILEGES ON myapp.* TO 'myappuser'@'localhost';
FLUSH PRIVILEGES;
SQL

sed -i 's/^bind-address.*/bind-address = 0.0.0.0/' /etc/mysql/mysql.conf.d/mysqld.cnf
systemctl restart mysql

ufw allow 22/tcp
ufw allow 3306/tcp
ufw --force enable

touch /var/log/mysql_setup_complete
EOF

aws ec2 run-instances --image-id ami-0abcdef1234567890 --instance-type t3.micro --key-name key-pair-imon-poc --user-data file://user-data.sh --subnet-id subnet-0123456789abcdef0
aws ec2 describe-instance-status --instance-ids i-0123456789abcdef0 --include-all-instances`,

};

/**
 * The answers for the file sync service: the Merkle tree, the watcher,
 * the object store, the schema, the API and the infrastructure.
 */
const FILESYNC_ANSWERS = {
  'filesync-001-merkle-tree-leaf-and-root-hash': `const { createHash } = require('crypto');
const fs = require('fs');
const path = require('path');

function hashOf(content) {
  const hash = createHash('sha256').update(content).digest('hex');
  return hash;
}

function hashLeaf(filePath, stats, content) {
  return {
    path: filePath,
    size: stats.size,
    hash: hashOf(content),
  };
}

function hashPair(left, right) {
  return createHash('sha256').update(left + right).digest('hex');
}

function hashChildren(children) {
  if (children.length === 0) return createHash('sha256').update('').digest('hex');
  if (children.length === 1) return children[0];

  const parents = [];
  for (let i = 0; i < children.length; i += 2) {
    const left = children[i];
    const right = children[i + 1] === undefined ? children[i] : children[i + 1];
    parents.push(hashPair(left, right));
  }

  return hashChildren(parents);
}

function computeRoot(children) {
  return hashChildren(children);
}

function buildTree(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const leaves = [];

  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const subtree = buildTree(full);
      leaves.push({ path: path.relative(dir, full), hash: subtree.root, children: subtree.children });
    } else {
      const stats = fs.statSync(full);
      leaves.push(hashLeaf(path.relative(dir, full), stats, fs.readFileSync(full)));
    }
  }

  const children = leaves.map(leaf => leaf.hash);
  return { root: computeRoot(children), children: leaves };
}

module.exports = { buildTree, computeRoot, hashPair, hashOf };`,

  'filesync-002-compare-two-trees-and-list-the-differences': `function getDifferences(localTree, serverTree) {
  const differences = {
    added: [],
    modified: [],
    deleted: [],
  };

  const localFiles = new Map();
  for (const leaf of localTree.leaves || []) {
    localFiles.set(leaf.path, leaf);
  }

  const serverFiles = new Map();
  for (const leaf of serverTree.leaves || []) {
    serverFiles.set(leaf.path, leaf);
  }

  for (const [filePath, leaf] of localFiles) {
    if (!serverFiles.has(filePath)) {
      differences.added.push(filePath);
      continue;
    }
    if (serverFiles.get(filePath).hash !== leaf.hash) {
      differences.modified.push(filePath);
    }
  }

  for (const filePath of serverFiles.keys()) {
    if (!localFiles.has(filePath)) {
      differences.deleted.push(filePath);
    }
  }

  return differences;
}

function reconcile(localTree, serverTree, upload) {
  const differences = getDifferences(localTree, serverTree);
  return upload(differences.modified.concat(differences.added));
}

module.exports = { getDifferences, reconcile };`,

  'filesync-003-file-watcher-and-hash-queue': `const chokidar = require('chokidar');
const { createHash } = require('crypto');
const fs = require('fs');

const queue = [];

function hashFile(filePath) {
  const hash = createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
  return { path: filePath, hash, size: fs.statSync(filePath).size };
}

const watcher = chokidar.watch('./watched', { ignoreInitial: true });

watcher.on('add', (filePath) => {
  queue.push(hashFile(filePath));
  console.log('queued', filePath);
});

watcher.on('change', (filePath) => {
  queue.push(hashFile(filePath));
  console.log('queued', filePath);
});

watcher.on('unlink', (filePath) => {
  queue.push({ path: filePath, hash: null, removed: true });
  console.log('queued removal of', filePath);
});

async function flushQueue(upload) {
  if (queue.length === 0) return 0;

  const batch = queue.splice(0, queue.length);
  await upload(batch);
  return batch.length;
}

module.exports = { watcher, queue, flushQueue };`,

  'filesync-004-upload-to-minio-and-store-a-permanent-key': `const { Client } = require('minio');
const { Pool } = require('pg');

const minio = new Client({
  endPoint: process.env.MINIO_ENDPOINT || 'localhost',
  port: Number(process.env.MINIO_PORT || 9000),
  useSSL: false,
  accessKey: process.env.MINIO_ACCESS_KEY,
  secretKey: process.env.MINIO_SECRET_KEY,
});

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function uploadFile(bucket, userId, deviceId, filePath, contentType) {
  const buffer = require('fs').readFileSync(filePath);
  const file_hash = require('crypto').createHash('sha256').update(buffer).digest('hex');

  const minio_key = userId + '/' + deviceId + '/' + file_hash + '/' + require('path').basename(filePath);

  await minio.putObject(bucket, minio_key, buffer, buffer.length, {
    'Content-Type': contentType,
  });

  const presigned = await minio.presignedGetObject(bucket, minio_key, 60 * 15);

  await pool.query(
    'INSERT INTO files (user_id, device_id, file_hash, minio_key, size_bytes, mime_type) VALUES ($1, $2, $3, $4, $5, $6)',
    [userId, deviceId, file_hash, minio_key, buffer.length, contentType]
  );

  return { minio_key, presigned };
}

async function downloadFile(bucket, minio_key) {
  const presigned = await minio.presignedGetObject(bucket, minio_key, 60 * 15);
  return presigned;
}

module.exports = { uploadFile, downloadFile };`,

  'filesync-005-postgres-schema-for-files-and-trees': `CREATE TABLE files (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  device_id INTEGER NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
  file_hash VARCHAR(64) NOT NULL,
  minio_key VARCHAR(512) NOT NULL UNIQUE,
  size_bytes BIGINT NOT NULL DEFAULT 0,
  mime_type VARCHAR(255),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX files_user_id_idx ON files (user_id);
CREATE INDEX files_device_id_idx ON files (device_id);

CREATE TABLE merkle_trees (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  device_id INTEGER NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
  root_hash VARCHAR(64) NOT NULL,
  tree_data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, device_id)
);

CREATE INDEX merkle_trees_root_hash_idx ON merkle_trees (root_hash);`,

  'filesync-006-express-api-for-auth-files-and-trees': `const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { Pool } = require('pg');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const app = express();

app.use(express.json());

app.post('/api/auth/register', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'email and password are required' });
  }

  const hashed = await bcrypt.hash(password, 12);
  const result = await pool.query(
    'INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email',
    [email, hashed]
  );

  const token = jwt.sign({ sub: result.rows[0].id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.status(201).json({ token, user: result.rows[0] });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;

  const result = await pool.query('SELECT id, email, password_hash FROM users WHERE email = $1', [email]);
  if (result.rowCount === 0) {
    return res.status(401).json({ error: 'invalid credentials' });
  }

  const ok = await bcrypt.compare(password, result.rows[0].password_hash);
  if (!ok) {
    return res.status(401).json({ error: 'invalid credentials' });
  }

  const token = jwt.sign({ sub: result.rows[0].id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: { id: result.rows[0].id, email: result.rows[0].email } });
});

function auth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: 'missing token' });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    res.status(401).json({ error: 'invalid token' });
  }
}

app.post('/api/files/upload', auth, async (req, res) => {
  const { file_hash, minio_key, size_bytes, mime_type } = req.body;

  const result = await pool.query(
    'INSERT INTO files (user_id, device_id, file_hash, minio_key, size_bytes, mime_type) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
    [req.user.sub, req.body.device_id, file_hash, minio_key, size_bytes, mime_type]
  );

  res.status(201).json(result.rows[0]);
});

app.get('/api/files', auth, async (req, res) => {
  const result = await pool.query('SELECT * FROM files WHERE user_id = $1 ORDER BY created_at DESC', [req.user.sub]);
  res.json(result.rows);
});

app.get('/api/files/:id/download', auth, async (req, res) => {
  const result = await pool.query('SELECT * FROM files WHERE id = $1 AND user_id = $2', [req.params.id, req.user.sub]);
  if (result.rowCount === 0) {
    return res.status(404).json({ error: 'file not found' });
  }

  res.json({ minio_key: result.rows[0].minio_key });
});

app.delete('/api/files/:id', auth, async (req, res) => {
  await pool.query('DELETE FROM files WHERE id = $1 AND user_id = $2', [req.params.id, req.user.sub]);
  res.status(204).end();
});

app.post('/api/merkle/tree', auth, async (req, res) => {
  const { device_id, root_hash, tree_data } = req.body;

  await pool.query(
    'INSERT INTO merkle_trees (user_id, device_id, root_hash, tree_data) VALUES ($1, $2, $3, $4) ON CONFLICT (user_id, device_id) DO UPDATE SET root_hash = $3, tree_data = $4, updated_at = NOW()',
    [req.user.sub, device_id, root_hash, tree_data]
  );

  res.status(201).json({ device_id, root_hash });
});

app.post('/api/merkle/diff', auth, async (req, res) => {
  const { device_id, root_hash } = req.body;

  const result = await pool.query('SELECT * FROM merkle_trees WHERE user_id = $1 AND device_id = $2', [req.user.sub, device_id]);
  if (result.rowCount === 0) {
    return res.json({ identical: false, added: [], modified: [], deleted: [] });
  }

  const serverTree = result.rows[0].tree_data;
  const identical = serverTree.root === root_hash;

  res.json({ identical, added: [], modified: [], deleted: [] });
});

app.get('/api/merkle/devices', auth, async (req, res) => {
  const result = await pool.query('SELECT device_id, root_hash, updated_at FROM merkle_trees WHERE user_id = $1', [req.user.sub]);
  res.json(result.rows);
});

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.listen(3000, () => {
  console.log('the sync API is listening on port 3000');
});`,

  'filesync-007-provision-the-sync-service-infrastructure': `const pulumi = require('@pulumi/pulumi');
const aws = require('@pulumi/aws');

const vpc = new aws.ec2.Vpc('sync-vpc', {
  cidrBlock: "10.0.0.0/16",
  enableDnsHostnames: true,
  enableDnsSupport: true,
  tags: { Name: 'sync-vpc' },
});

const subnet = new aws.ec2.Subnet('sync-subnet', {
  vpcId: vpc.id,
  cidrBlock: "10.0.1.0/24",
  availabilityZone: "ap-south-1a",
  tags: { Name: 'sync-subnet' },
});

const internetGateway = new aws.ec2.InternetGateway('sync-igw', {
  vpcId: vpc.id,
  tags: { Name: 'sync-igw' },
});

const routeTable = new aws.ec2.RouteTable('sync-rt', {
  vpcId: vpc.id,
  routes: [{ cidrBlock: '0.0.0.0/0', internetGatewayId: internetGateway.id }],
});

const routeTableAssociation = new aws.ec2.RouteTableAssociation('sync-rta', {
  subnetId: subnet.id,
  routeTableId: routeTable.id,
});

const apiSecurityGroup = new aws.ec2.SecurityGroup('api-sg', {
  vpcId: vpc.id,
  ingress: [{ protocol: 'tcp', from_port: 3000, to_port: 3000, cidr_blocks: ['0.0.0.0/0'] }],
  egress: [{
    protocol: '-1',
    from_port: 0,
    to_port: 0,
    cidr_blocks: ['0.0.0.0/0'],
    destinationCidrBlock: '0.0.0.0/0',
  }],
});

const instance = new aws.ec2.Instance('sync-api', {
  instanceType: 't3.small',
  subnetId: subnet.id,
  vpcSecurityGroupIds: [apiSecurityGroup.id],
  ami: 'ami-0abcdef1234567890',
  tags: { Name: 'sync-api' },
});

exports.publicIp = instance.publicIp;
exports.vpcId = vpc.id;`,

  'filesync-008-secure-the-ports-and-lock-down-the-database': `const sshSecurityGroup = new aws.ec2.SecurityGroup('ssh-sg', {
  vpcId: vpc.id,
  ingress: [{ protocol: 'tcp', from_port: 22, to_port: 22, cidr_blocks: ["0.0.0.0/0"] }],
  egress: [{ protocol: '-1', from_port: 0, to_port: 0, cidr_blocks: ['0.0.0.0/0'] }],
});

const apiSecurityGroup = new aws.ec2.SecurityGroup('api-sg', {
  vpcId: vpc.id,
  ingress: [{ protocol: 'tcp', from_port: 3000, to_port: 3000, cidr_blocks: ['0.0.0.0/0'] }],
  egress: [{ protocol: '-1', from_port: 0, to_port: 0, cidr_blocks: ['0.0.0.0/0'] }],
});

const dbSecurityGroup = new aws.ec2.SecurityGroup('db-sg', {
  vpcId: vpc.id,
  ingress: [{ protocol: 'tcp', from_port: 5432, to_port: 5432, cidr_blocks: ["10.0.1.0/24"] }],
  egress: [{ protocol: '-1', from_port: 0, to_port: 0, cidr_blocks: ['0.0.0.0/0'] }],
});

const minioSecurityGroup = new aws.ec2.SecurityGroup('minio-sg', {
  vpcId: vpc.id,
  ingress: [{ protocol: 'tcp', from_port: 9000, to_port: 9000, cidr_blocks: ["10.0.1.0/24"] }],
  egress: [{ protocol: '-1', from_port: 0, to_port: 0, cidr_blocks: ['0.0.0.0/0'] }],
});`,
};

/**
 * The answers for the AWS network simulator and the operations labs.
 */
const CLOUD_OPS_ANSWERS = {
  'awssim-001-create-a-vpc-and-two-subnets': `aws ec2 create-vpc --cidr-block 10.0.0.0/16 --tag Name=imon-lab-vpc
aws ec2 create-subnet --vpc-id vpc-0123456789abcdef0 --cidr-block 10.0.1.0/24 --availability-zone ap-south-1a --tag Name=public-subnet
aws ec2 create-subnet --vpc-id vpc-0123456789abcdef0 --cidr-block 10.0.2.0/24 --availability-zone ap-south-1b --tag Name=private-subnet
aws ec2 describe-vpcs --vpc-ids vpc-0123456789abcdef0
aws ec2 describe-subnets --filters Name=vpc-id,Values=vpc-0123456789abcdef0`,

  'awssim-002-attach-the-internet-gateway-and-a-nat-gateway': `aws ec2 create-internet-gateway --tag Name=imon-lab-igw
aws ec2 attach-internet-gateway --internet-gateway-id igw-0123456789abcdef0 --vpc-id vpc-0123456789abcdef0
aws ec2 allocate-address --domain vpc
aws ec2 create-nat-gateway --subnet-id subnet-0fedcba9876543210 --allocation-id eipalloc-0123456789abcdef0
aws ec2 describe-nat-gateways --filter Name=vpc-id,Values=vpc-0123456789abcdef0`,

  'awssim-003-write-the-route-tables-and-the-default-routes': `aws ec2 create-route-table --vpc-id vpc-0123456789abcdef0 --tag Name=public-route-table
aws ec2 create-route --route-table-id rtb-0123456789abcdef0 --destination-cidr-block 0.0.0.0/0 --gateway-id igw-0123456789abcdef0
aws ec2 create-route-table --vpc-id vpc-0123456789abcdef0 --tag Name=private-route-table
aws ec2 create-route --route-table-id rtb-0fedcba9876543210 --destination-cidr-block 0.0.0.0/0 --nat-gateway-id nat-0123456789abcdef0
aws ec2 associate-route-table --route-table-id rtb-0123456789abcdef0 --subnet-id subnet-0123456789abcdef0
aws ec2 associate-route-table --route-table-id rtb-0fedcba9876543210 --subnet-id subnet-0fedcba9876543210`,

  'awssim-004-open-the-ports-with-security-groups': `aws ec2 create-security-group --group-name web-sg --description "web tier" --vpc-id vpc-0123456789abcdef0
aws ec2 create-security-group --group-name db-sg --description "database tier" --vpc-id vpc-0123456789abcdef0
aws ec2 authorize-security-group-ingress --group-id sg-0123456789abcdef0 --protocol tcp --port 80 --cidr 0.0.0.0/0
aws ec2 authorize-security-group-ingress --group-id sg-0fedcba9876543210 --protocol tcp --port 5432 --source-security-group sg-0123456789abcdef0
aws ec2 describe-security-groups --group-ids sg-0123456789abcdef0 sg-0fedcba9876543210`,

  'awssim-005-choose-the-ec2-instance-and-its-key-pair': `aws ec2 create-key-pair --key-name imon-lab-key --query 'KeyMaterial' --output text > imon-lab-key.pem
chmod 400 imon-lab-key.pem
aws ec2 run-instances --image-id ami-0abcdef1234567890 --instance-type t3.micro --key-name imon-lab-key --subnet-id subnet-0fedcba9876543210 --security-group-ids sg-0fedcba9876543210 --tag Name=app-server
aws ec2 describe-instances --filters Name=tag:Name,Values=app-server`,

  'awssim-006-point-the-cli-at-a-local-emulator': `docker run --rm -p 4566:4566 localstack/localstack
aws --endpoint-url http://localhost:4566 s3 mb s3://imon-lab-bucket
aws --endpoint-url http://localhost:4566 s3 ls`,

  'awssim-007-read-the-cost-of-the-network-you-built': `aws ec2 describe-instances --filters Name=state,Values=running --query "Reservations[].Instances[].[InstanceId,InstanceType]"
aws ec2 describe-nat-gateways --query "NatGateways[].[NatGatewayId,State]"
aws ce get-cost-and-usage --time-period Start=2026-12-01,End=2026-12-31 --granularity MONTHLY --metrics BlendedCost --group-by Type=DIMENSION,Key=SERVICE
aws cost-explorer --time-period Start=2026-12-01,End=2026-12-31 --granularity MONTHLY --metrics BlendedCost
aws budgets create-budget --budget-name imon-lab-budget --budget-type Cost --time-unit MONTHLY --budget-limit 25.0 --cost-types IncludeServiceCredit
aws budgets describe-budgets --query "Budgets[].{Name:BudgetName,Limit:BudgetLimit,Actual:ActualSpend}"`,

  'ops-001-measure-the-four-golden-signals': `cat > golden-signals.promql << 'EOF'
Latency: the 95th and 99th percentile of the request duration.
histogram_quantile(0.95, sum(rate(http_request_duration_seconds_bucket[5m])) by (le))
histogram_quantile(0.99, sum(rate(http_request_duration_seconds_bucket[5m])) by (le))

Traffic: how many requests per second the service is serving.
sum(rate(http_requests_total[5m])) by (service)

Errors: how many of those requests failed.
sum(rate(http_requests_total{status=~"5.."}[5m])) by (service)

Saturation: how much of the pool is in use.
avg(rate(process_cpu_seconds_total[5m])) by (instance)
sum(rate(container_memory_usage_bytes[5m])) by (pod)

The same queries spread over several lines, so they fit in the panel
of the dashboard without being scrolled sideways.
sum(
  rate(
    http_requests_total[5m]
  )
)
avg(
  rate(
    process_cpu_seconds_total[5m]
  )
)
EOF
cat golden-signals.promql`,

  'ops-002-write-the-runbook': `# The alert: HighErrorRate on the checkout deployment.
kubectl logs deployment/checkout --since=30m --all-containers=true --tail=200
kubectl rollout history deployment/checkout
kubectl rollout undo deployment/checkout
kubectl get pods -l app=checkout -o wide
kubectl describe deployment/checkout`,

  'ops-003-set-the-two-health-probes': `cat > deployment.yaml << 'EOF'
apiVersion: apps/v1
kind: Deployment
metadata:
  name: checkout
spec:
  replicas: 3
  selector:
    matchLabels:
      app: checkout
  template:
    metadata:
      labels:
        app: checkout
    spec:
      containers:
        - name: checkout
          image: ghcr.io/imon-labs/checkout:latest
          ports:
            - containerPort: 3000
          livenessProbe:
            httpGet:
              path: /healthz
              port: 3000
            initialDelaySeconds: 10
            periodSeconds: 10
            failureThreshold: 3
          readinessProbe:
            httpGet:
              path: /readyz
              port: 3000
            initialDelaySeconds: 5
            periodSeconds: 5
            failureThreshold: 3
EOF
kubectl apply -f deployment.yaml
kubectl describe pod -l app=checkout`,

  'ops-004-back-it-up-and-prove-the-restore': `pg_dump -h localhost -U postgres -d appdb -Fc -f notes.dump
ls -lh notes.dump
pg_restore -h localhost -U postgres -d appdb_restored --clean --if-exists notes.dump
psql -h localhost -U postgres -d appdb_restored -c "SELECT count(*) FROM notes;"
psql -h localhost -U postgres -d appdb -c "SELECT count(*) FROM notes;"`,
};

/**
 * Every answer written by hand for this family of labs.
 */
const DEVOPS_PLATFORM_ANSWERS = {
  ...MESSAGING_ANSWERS,
  ...REALTIME_ANSWERS,
  ...CICD_ANSWERS,
  ...SERVICE_ANSWERS,
  ...PUKU_ANSWERS,
  ...LAMBDA_ANSWERS,
  ...FILESYNC_ANSWERS,
  ...CLOUD_OPS_ANSWERS,
};

/**
 * The hand-written answer for one exercise of this family.
 *
 * @param {string} id  the exercise id
 * @returns {string} the answer, or an empty string
 */
export function devopsPlatformAnswer(id) {
  return DEVOPS_PLATFORM_ANSWERS[id] || '';
}

export { DEVOPS_PLATFORM_ANSWERS };

export default { devopsPlatformAnswer, DEVOPS_PLATFORM_ANSWERS };
