/**
 * The Data Engineering track.
 *
 * The course follows the path the data actually takes: it arrives in a
 * source system, is landed as raw files, is shaped and checked, is
 * modelled, is served, and is kept fresh and watched.
 *
 * The exercises are SQL, Python and Bash, because those are the three
 * languages the work is written in. The facts come from the published
 * documentation of the tools the course uses — DuckDB, dbt, Airflow,
 * Spark, Kafka and the lakehouse formats — and from the shape of the
 * problems themselves: idempotency, partitioning, late arrivals,
 * backfills and the cost of a full refresh.
 */

import { exercise, writeTrack } from './language-track-lib.mjs';

const SQL = 'sql';
const PY = 'python';
const SH = 'bash';

const C = 'Data Engineering · ';

const exercises = [
  /* -- The warehouse ------------------------------------------------ */
  exercise({
    id: 'de-01-create-table',
    solution: "CREATE TABLE events (event_id TEXT PRIMARY KEY, user_id TEXT, occurred_at TIMESTAMP);", title: 'Create the events table', chapter: C + 'Warehousing', language: SQL, xp: 20,
    brief: 'A warehouse table holds one row per event. Write a `CREATE TABLE` statement for a table named `events` with the columns `event_id` as a `TEXT` primary key, `user_id` as a `TEXT` column and `occurred_at` as a `TIMESTAMP` column.',
    words: ['CREATE', 'TABLE', 'events', 'event_id', 'user_id', 'occurred_at'], shapes: ['CREATE\\s+TABLE', 'event_id\\s+TEXT', 'occurred_at\\s+TIMESTAMP']
  }),
  exercise({
    id: 'de-02-partition-by-date',
    solution: "CREATE TABLE events_partitioned (event_id TEXT, user_id TEXT, occurred_at TIMESTAMP NOT NULL) PARTITION BY RANGE (occurred_at);", title: 'Partition by the event date', chapter: C + 'Warehousing', language: SQL, xp: 30,
    brief: 'A large events table is split into partitions so a query only reads the ones it needs. Write a `CREATE TABLE` statement for `events_partitioned` with the same three columns and a PostgreSQL `PARTITION BY RANGE` clause on `occurred_at`. For this parent table, leave the primary key out because a unique constraint must include the partition key.',
    words: ['PARTITION BY', 'occurred_at'], shapes: ['PARTITION\\s+BY\\s+RANGE\\s*\\(\\s*occurred_at']
  }),
  exercise({
    id: 'de-03-star-schema',
    solution: "CREATE TABLE fact_orders (order_id BIGINT PRIMARY KEY, customer_key BIGINT NOT NULL, product_key BIGINT NOT NULL, order_date_key INTEGER NOT NULL);", title: 'Write the fact and dimension tables', chapter: C + 'Warehousing', language: SQL, xp: 30,
    brief: 'A star schema has one fact table and several dimension tables. Write the `CREATE TABLE` statement for the fact table `fact_orders` with the columns `order_id`, `customer_key`, `product_key` and `order_date_key`.',
    words: ['CREATE', 'TABLE', 'fact_orders', 'order_id', 'customer_key', 'product_key'], shapes: ['fact_orders']
  }),
  exercise({
    id: 'de-04-slowly-changing-dimension',
    solution: "CREATE TABLE dim_customer (customer_key BIGINT PRIMARY KEY, customer_id TEXT NOT NULL, address TEXT, valid_from DATE NOT NULL, valid_to DATE NULL);", title: 'Keep the history of a dimension', chapter: C + 'Warehousing', language: SQL, xp: 35,
    brief: 'A customer changes address and the old address must still be reported. Write a `CREATE TABLE` statement for `dim_customer` with `customer_key`, `customer_id`, `address` and a `valid_from` column, and make `valid_to` nullable.',
    words: ['dim_customer', 'customer_key', 'valid_from', 'valid_to'], shapes: ['valid_to[^,]*NULL|NULL[^,]*valid_to']
  }),
  exercise({
    id: 'de-05-aggregate-measure',
    solution: "SELECT date_trunc('month', order_date) AS month, SUM(revenue) AS revenue\nFROM fact_orders\nGROUP BY date_trunc('month', order_date)\nORDER BY month;", title: 'Sum the revenue measure', chapter: C + 'Warehousing', language: SQL, xp: 25,
    brief: 'Revenue is a measure that is summed over time. Write a query that returns the total revenue per month from the `fact_orders` table, with the month in a column called `month` and the sum in a column called `revenue`.',
    words: ['SELECT', 'FROM', 'fact_orders', 'SUM', 'GROUP BY'], shapes: ['SUM\\s*\\(', 'GROUP\\s+BY']
  }),
  exercise({
    id: 'de-06-window-function',
    solution: "WITH product_revenue AS (\n  SELECT date_trunc('month', order_date) AS month, product_key, SUM(revenue) AS revenue\n  FROM fact_orders GROUP BY 1, 2\n), ranked AS (\n  SELECT *, ROW_NUMBER() OVER (PARTITION BY month ORDER BY revenue DESC, product_key) AS revenue_rank\n  FROM product_revenue\n)\nSELECT * FROM ranked WHERE revenue_rank <= 3 ORDER BY month, revenue_rank;", title: 'Rank the products in a month', chapter: C + 'Warehousing', language: SQL, xp: 35,
    brief: 'The top three products by revenue in each month are needed. Write a query that computes the revenue per product per month and uses a window function to number the rows within each month, naming the number `revenue_rank`.',
    words: ['OVER', 'PARTITION BY', 'ROW_NUMBER'], shapes: ['ROW_NUMBER\\s*\\(\\)', 'OVER\\s*\\(']
  }),
  exercise({
    id: 'de-07-join-dimension',
    solution: "SELECT c.customer_name, f.revenue\nFROM fact_orders AS f JOIN dim_customer AS c ON f.customer_key = c.customer_key;", title: 'Join the fact to its dimension', chapter: C + 'Warehousing', language: SQL, xp: 30,
    brief: 'The report needs the customer name, which lives in the dimension table. Write a query that selects the `customer_name` from `dim_customer` together with the `revenue` from `fact_orders`, joining them on `customer_key`.',
    words: ['JOIN', 'dim_customer', 'fact_orders', 'customer_key'], shapes: ['JOIN', 'ON\\s+\\w+\\.?customer_key']
  }),
  exercise({
    id: 'de-08-incremental-load',
    solution: "INSERT INTO events (event_id, user_id, occurred_at)\nSELECT event_id, user_id, occurred_at FROM stg_events\nWHERE occurred_at > COALESCE((SELECT MAX(occurred_at) FROM events), TIMESTAMP '-infinity');", title: 'Load only the new rows', chapter: C + 'Warehousing', language: SQL, xp: 35,
    brief: 'A daily load must not re-read the whole table. Write an `INSERT INTO` statement that selects the rows from `stg_events` where `occurred_at` is later than the maximum `occurred_at` already in `events`, using a subquery with `MAX`.',
    words: ['INSERT INTO', 'events', 'stg_events', 'MAX'], shapes: ['MAX\\s*\\(', 'WHERE']
  }),
  exercise({
    id: 'de-09-merge-upsert',
    solution: "MERGE INTO fact_orders AS target\nUSING stg_orders AS source ON target.order_id = source.order_id\nWHEN MATCHED THEN UPDATE SET revenue = source.revenue;", title: 'Merge new and changed rows', chapter: C + 'Warehousing', language: SQL, xp: 40,
    brief: 'A row can arrive late and change an existing fact. Write a `MERGE INTO` statement for the target `fact_orders` using the source `stg_orders`, matching on `order_id`, and updating `revenue` when a match is found.',
    words: ['MERGE INTO', 'fact_orders', 'stg_orders', 'order_id', 'WHEN MATCHED'], shapes: ['WHEN\\s+MATCHED', 'ON\\b']
  }),
  exercise({
    id: 'de-10-constraint-uniqueness',
    solution: "ALTER TABLE events ADD CONSTRAINT events_event_id_unique UNIQUE (event_id);", title: 'Stop the duplicates', chapter: C + 'Warehousing', language: SQL, xp: 30,
    brief: 'A rerun of the load must not create a second copy of an event. Write an `ALTER TABLE` statement for `events` that adds a unique constraint on `event_id`.',
    words: ['ALTER TABLE', 'events', 'UNIQUE', 'event_id'], shapes: ['UNIQUE\\s*\\(']
  }),

  /* -- The pipeline -------------------------------------------------- */
  exercise({
    id: 'de-11-dag-task',
    solution: "def extract(context):\n    return \"ok\"", title: 'Write the pipeline task', chapter: C + 'Pipelines', language: PY, xp: 25,
    brief: 'A pipeline task is a Python function that takes a context and does one unit of work. Write a function called `extract` that takes a parameter named `context` and returns the string "ok".',
    words: ['def', 'extract', 'context', 'return'], shapes: ['def\\s+extract\\s*\\(\\s*context']
  }),
  exercise({
    id: 'de-12-task-dependency',
    solution: "extract >> transform", title: 'Declare the dependency', chapter: C + 'Pipelines', language: PY, xp: 30,
    brief: 'The transform task runs only after the extract task has finished. Write the code that sets `transform` to depend on `extract`, using the `>>` operator between the two task objects.',
    words: ['>>'], shapes: ['>>']
  }),
  exercise({
    id: 'de-13-retry-policy',
    solution: "from datetime import timedelta\nfrom airflow.decorators import task\n\n@task(retries=3, retry_delay=timedelta(minutes=5))\ndef call_api():\n    return fetch_data()", title: 'Retry a flaky task', chapter: C + 'Pipelines', language: PY, xp: 35,
    brief: 'A task that calls a network service needs to be retried. Write a task called `call_api` decorated with the Airflow TaskFlow task decorator, giving it `retries=3` and a `retry_delay` of five minutes.',
    words: ['retries', 'retry_delay', 'call_api'], shapes: ['retries\\s*=\\s*3', 'retry_delay']
  }),
  exercise({
    id: 'de-14-idempotent-task', title: 'Make the task safe to rerun', chapter: C + 'Pipelines', language: PY, xp: 40,
    solution: "def load_rows(connection):\n    connection.execute(\"\"\"\n        MERGE INTO events AS target\n        USING staged_events AS source\n        ON target.id = source.id\n        WHEN MATCHED THEN UPDATE SET payload = source.payload\n        WHEN NOT MATCHED THEN INSERT (id, payload) VALUES (source.id, source.payload)\n    \"\"\")",
    brief: "Write load_rows(connection) to merge rows from staged_events into events on id, using PostgreSQL 15 or later. Assume stage IDs are unique and both tables have id and payload columns. Insert new rows and update the payload for existing IDs.",
    words: ['load_rows', 'id'], shapes: ["def\\s+load_rows\\s*\\(", "MERGE\\s+INTO", "WHEN\\s+MATCHED", "WHEN\\s+NOT\\s+MATCHED"]
  }),
  exercise({
    id: 'de-15-backfill-window',
    solution: "def backfill(start, end):\n    return \"backfilled\"", title: 'Backfill the missed window', chapter: C + 'Pipelines', language: PY, xp: 35,
    brief: 'A run failed for two days and the data has to be filled in. Write a function called `backfill` that takes `start` and `end` parameters and returns the string "backfilled".',
    words: ['def', 'backfill', 'start', 'end'], shapes: ['def\\s+backfill\\s*\\(\\s*start\\s*,\\s*end']
  }),
  exercise({
    id: 'de-16-schedule-interval', title: 'Run it on a schedule', chapter: C + 'Pipelines', language: PY, xp: 30,
    solution: "schedule = \"0 * * * *\"",
    brief: 'The pipeline runs every hour. Write the Airflow schedule argument as a string holding `0 * * * *`, which is the cron expression for every hour on the hour.',
    words: ['0 * * * *'], shapes: ["schedule\\s*=\\s*[\"']0\\s+\\*\\s+\\*\\s+\\*\\s+\\*[\"']"]
  }),
  exercise({
    id: 'de-17-data-quality-check',
    solution: "def check_not_null(rows, column):\n    for index, row in enumerate(rows):\n        if row.get(column) is None:\n            raise ValueError(f\"Row {index}: {column} must not be null\")", title: 'Fail the run on a bad row', chapter: C + 'Pipelines', language: PY, xp: 35,
    brief: 'A load must stop when a required column is empty. Write a function called `check_not_null` that takes `rows` and a `column`, and raises a `ValueError` when any row has a null value in that column.',
    words: ['def', 'check_not_null', 'rows', 'column', 'raise', 'ValueError'], shapes: ['raise\\s+ValueError']
  }),
  exercise({
    id: 'de-18-schema-contract',
    solution: "def check_schema(actual, expected):\n    missing = [column for column in expected if column not in actual]\n    return missing", title: 'Check the schema contract', chapter: C + 'Pipelines', language: PY, xp: 40,
    brief: 'An upstream change that drops a column must not pass silently. Write a function called `check_schema` that takes `actual` and `expected` as dictionaries and returns a list of the column names that are missing from `actual`.',
    words: ['def', 'check_schema', 'actual', 'expected', 'missing'], shapes: ['def\\s+check_schema']
  }),

  /* -- The transformation -------------------------------------------- */
  exercise({
    id: 'de-19-staging-model', title: 'Write the staging model', chapter: C + 'Transformation', language: SQL, xp: 30,
    solution: "WITH stg_customers AS (\n  SELECT id AS customer_id, full_name, created_at\n  FROM raw_customers\n)\nSELECT customer_id, full_name, created_at\nFROM stg_customers",
    brief: 'A dbt model renames and cleans the raw columns. Write a dbt model named `stg_customers.sql` that selects `id`, `full_name` and `created_at` from the raw table `raw_customers`, renaming `id` to `customer_id`.',
    words: ['stg_customers', 'raw_customers', 'customer_id', 'full_name'], shapes: ['AS\\s+customer_id']
  }),
  exercise({
    id: 'de-20-dbt-model-config', title: 'Configure the model', chapter: C + 'Transformation', language: SQL, xp: 35,
    solution: "version: 2\nmodels:\n  - name: stg_customers\n    description: Customer identifiers, names, and creation timestamps.\n    config:\n      materialized: table",
    brief: "In a dbt properties YAML file, define a model entry named stg_customers with a description and config.materialized set to table.",
    words: ['materialized', 'table', 'description'], shapes: ["materialized\\s*:\\s*[\"\\']?table\\b", "description\\s*:"]
  }),
  exercise({
    id: 'de-21-dbt-test',
    solution: "version: 2\nmodels:\n  - name: stg_customers\n    columns:\n      - name: customer_id\n        tests:\n          - unique\n          - not_null", title: 'Write the uniqueness test', chapter: C + 'Transformation', language: SQL, xp: 35,
    brief: 'The primary key must be unique. Write a dbt schema test for the model `stg_customers` that asserts the `customer_id` column is unique, using the `unique` test and the `not_null` test.',
    words: ['unique', 'not_null', 'customer_id'], shapes: ['unique', 'not_null']
  }),
  exercise({
    id: 'de-22-dbt-macro',
    solution: "{% macro cents_to_dollars(column_name) %}\n  ({{ column_name }} / 100.0)\n{% endmacro %}", title: 'Write the macro', chapter: C + 'Transformation', language: SQL, xp: 40,
    brief: 'A macro is a reusable block of SQL. Write a dbt macro called `cents_to_dollars` that takes an argument `column_name` and returns the column divided by one hundred.',
    words: ['macro', 'cents_to_dollars', 'column_name'], shapes: ['macro\\s+\\w+\\s*\\(']
  }),
  exercise({
    id: 'de-23-window-revenue',
    solution: "SELECT order_date, revenue,\n  SUM(revenue) OVER (ORDER BY order_date, order_id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS revenue_running\nFROM fact_orders\nORDER BY order_date, order_id;", title: 'Add the running revenue column', chapter: C + 'Transformation', language: SQL, xp: 35,
    brief: 'The revenue to date is needed on every row. Write a query that selects `order_date`, `revenue` and a running total named `revenue_running`, using a window function ordered by `order_date`.',
    words: ['OVER', 'ORDER BY', 'revenue_running', 'SUM'], shapes: ['SUM\\s*\\([^)]*\\)\\s+OVER']
  }),
  exercise({
    id: 'de-24-dedupe-latest',
    solution: "WITH ranked AS (\n  SELECT *, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY updated_at DESC) AS row_rank\n  FROM customer_versions\n)\nSELECT * FROM ranked WHERE row_rank = 1;", title: 'Keep the latest row per key', chapter: C + 'Transformation', language: SQL, xp: 40,
    brief: 'A table holds several versions of the same customer. Write a query that keeps only the most recent row per `customer_id`, using a window function partitioned by `customer_id` and ordered by `updated_at` descending.',
    words: ['ROW_NUMBER', 'PARTITION BY', 'customer_id', 'DESC'], shapes: ['ROW_NUMBER\\s*\\(\\)', 'ORDER\\s+BY[\\s\\S]*updated_at[\\s\\S]*DESC']
  }),
  exercise({
    id: 'de-25-type-cast',
    solution: "SELECT order_id, CAST(amount AS NUMERIC) AS amount_num FROM stg_orders;", title: 'Cast the string column', chapter: C + 'Transformation', language: SQL, xp: 25,
    brief: 'The amount arrives as text. Write a query that selects the `order_id` and the `amount` cast to a numeric type using `CAST`, with the result named `amount_num`.',
    words: ['CAST', 'amount', 'amount_num'], shapes: ['CAST\\s*\\(']
  }),
  exercise({
    id: 'de-26-pivot-agg',
    solution: "SELECT order_month,\n  SUM(CASE WHEN category = 'books' THEN revenue ELSE 0 END) AS books,\n  SUM(CASE WHEN category = 'toys' THEN revenue ELSE 0 END) AS toys\nFROM order_items\nGROUP BY order_month ORDER BY order_month;", title: 'Pivot the category measure', chapter: C + 'Transformation', language: SQL, xp: 40,
    brief: 'The report wants one row per month and one column per category. Write a query that groups by `order_month` and uses `SUM` with `CASE` expressions to produce a `books` column and a `toys` column.',
    words: ['SUM', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'GROUP BY'], shapes: ['CASE[\\s\\S]*WHEN[\\s\\S]*THEN[\\s\\S]*END']
  }),

  /* -- Streaming and scale ------------------------------------------- */
  exercise({
    id: 'de-27-kafka-producer',
    solution: "producer.send(\"orders\", value={\"id\": 1})", title: 'Publish an event', chapter: C + 'Streaming', language: PY, xp: 30,
    brief: 'A producer sends a message to a topic. Write the code that sends the record `{"id": 1}` to the topic `orders` using the `send` method of a producer configured with a JSON value serializer.',
    words: ['send', 'orders'], shapes: ['\\.send\\s*\\(']
  }),
  exercise({
    id: 'de-28-kafka-consumer-group', title: 'Join a consumer group', chapter: C + 'Streaming', language: PY, xp: 35,
    solution: "from kafka import KafkaConsumer\n\nconsumer = KafkaConsumer(bootstrap_servers=[\"localhost:9092\"], group_id=\"processors\")\nconsumer.subscribe([\"orders\"])",
    brief: "With kafka-python, connect to a practice broker at localhost:9092 using group_id processors, then subscribe to the orders topic.",
    words: ['subscribe', 'orders', 'group_id'], shapes: ['subscribe\\s*\\(']
  }),
  exercise({
    id: 'de-29-partition-key',
    solution: "producer.send(\"orders\", key=str(record[\"customer_id\"]).encode(\"utf-8\"), value=record)", title: 'Choose the partition key', chapter: C + 'Streaming', language: PY, xp: 35,
    brief: 'Events for the same customer must land in the same partition and stay in order. Write the code that sends a record with the key set to the customer id, using the `key` argument of `send`.',
    words: ['key', 'send'], shapes: ['key\\s*=']
  }),
  exercise({
    id: 'de-30-late-arrival-window',
    solution: "def within_window(event_time, window_end, allowed_late_seconds):\n    from datetime import timedelta\n    return event_time <= window_end + timedelta(seconds=allowed_late_seconds)", title: 'Handle a late arrival', chapter: C + 'Streaming', language: PY, xp: 40,
    brief: 'An event can arrive after the window has closed. Write a function called `within_window` that takes `event_time`, `window_end` and `allowed_late_seconds` and returns a boolean saying whether the event is still inside the allowed window.',
    words: ['def', 'within_window', 'event_time', 'window_end', 'allowed_late_seconds'], shapes: ['def\\s+within_window']
  }),
  exercise({
    id: 'de-31-parquet-partition', title: 'Write the partitioned dataset', chapter: C + 'Streaming', language: PY, xp: 40,
    solution: "events.to_parquet(\"s3://lake/events\", engine=\"pyarrow\", partition_cols=[\"occurred_date\"], index=False)",
    brief: "Using pandas and PyArrow, write the events DataFrame as Parquet to s3://lake/events, partitioned by occurred_date. The target requires configured cloud access in a real run.",
    words: ["to_parquet", "partition_cols", "occurred_date"], shapes: ["\\.to_parquet\\s*\\(", "partition_cols\\s*=\\s*\\[[^\\]]*occurred_date"]
  }),
  exercise({
    id: 'de-32-bucket-by-key', title: 'Bucket the hot key', chapter: C + 'Streaming', language: PY, xp: 40,
    solution: "(events.write\n    .format(\"parquet\")\n    .option(\"path\", \"s3://lake/bucketed\")\n    .bucketBy(16, \"customer_id\")\n    .saveAsTable(\"bucketed_events\"))",
    brief: "Write the Spark events DataFrame to a bucketed Parquet table named bucketed_events under s3://lake/bucketed. Use bucketBy with 16 buckets and customer_id. A heavily skewed key can still overload one bucket.",
    words: ["bucketBy", "customer_id", "saveAsTable"], shapes: ["\\.bucketBy\\s*\\(\\s*16\\s*,", "\\.saveAsTable\\s*\\("]
  }),
  exercise({
    id: 'de-33-spark-window', title: 'Aggregate in a sliding window', chapter: C + 'Streaming', language: PY, xp: 45,
    solution: "from pyspark.sql.functions import count, window\n\nsummary = events.groupBy(window(\"event_time\", \"10 minutes\", \"1 minute\")).agg(count(\"*\").alias(\"event_count\"))",
    brief: "With PySpark, group events by a ten-minute window on event_time that slides every minute. Count the rows in each window as event_count.",
    words: ['window', 'event_count', 'count'], shapes: ['window\\s*\\(']
  }),
  exercise({
    id: 'de-34-batch-vs-stream', title: 'Pick the right trigger', chapter: C + 'Streaming', language: PY, xp: 40,
    solution: "from pyspark.sql.functions import count, window\n\nsummary = events.groupBy(window(\"event_time\", \"1 minute\")).agg(count(\"*\").alias(\"event_count\"))\nquery = (summary.writeStream\n    .outputMode(\"complete\")\n    .format(\"console\")\n    .trigger(processingTime=\"1 minute\")\n    .start())",
    brief: "Use Spark Structured Streaming to count events in one-minute event-time windows and set a processing-time trigger of one minute. Write the results to the console for this demonstration.",
    words: ["window", "processingTime", "trigger", "event_count"], shapes: ["window\\s*\\([^)]*1 minute", "\\.trigger\\s*\\(\\s*processingTime"]
  }),
  exercise({
    id: 'de-35-schema-registry', title: 'Register the schema', chapter: C + 'Streaming', language: PY, xp: 35,
    brief: 'The contract for the topic is registered so a change is caught. Write the code that registers a schema named `orders-value` with a compatibility of `BACKWARD` using the `register_schema` call.',
    words: ['register_schema', 'orders-value', 'BACKWARD'], shapes: ['BACKWARD']
  }),

  /* -- Operations ---------------------------------------------------- */
  exercise({
    id: 'de-36-lineage', title: 'Record the lineage', chapter: C + 'Operations', language: PY, xp: 35,
    brief: 'A row has to be traced back to where it came from. Write the code that writes the lineage for a model named `stg_customers` with a source of `raw_customers` using the `add_lineage` call.',
    words: ['add_lineage', 'stg_customers', 'raw_customers'], shapes: ['add_lineage']
  }),
  exercise({
    id: 'de-37-freshness',
    solution: "def check_freshness(max_timestamp, threshold_minutes):\n    from datetime import datetime, timedelta, timezone\n    age = datetime.now(timezone.utc) - max_timestamp\n    return timedelta(0) <= age <= timedelta(minutes=threshold_minutes)", title: 'Check the freshness', chapter: C + 'Operations', language: PY, xp: 35,
    brief: 'A dashboard is stale when the newest data is older than it should be. Write a function called `check_freshness` that takes `max_timestamp` and `threshold_minutes` and returns a boolean saying whether the data is fresh enough. Treat timestamps as timezone-aware and reject timestamps in the future.',
    words: ['def', 'check_freshness', 'max_timestamp', 'threshold_minutes'], shapes: ['def\\s+check_freshness']
  }),
  exercise({
    id: 'de-38-cost-of-full-refresh',
    solution: "def refresh_cost(rows, bytes_per_row, price_per_gb):\n    return rows * bytes_per_row / 1_000_000_000 * price_per_gb", title: 'Price the full refresh', chapter: C + 'Operations', language: PY, xp: 40,
    brief: 'A full refresh rewrites the whole table every night and the bill is rising. Write a function called `refresh_cost` that takes `rows`, `bytes_per_row` and `price_per_gb` and returns the cost of writing the whole table in gigabytes.',
    words: ['def', 'refresh_cost', 'rows', 'bytes_per_row', 'price_per_gb'], shapes: ['def\\s+refresh_cost']
  }),
  exercise({
    id: 'de-39-run-the-dag', title: 'Run the pipeline from the command line', chapter: C + 'Operations', language: SH, xp: 30,
    solution: "airflow dags trigger daily_load --logical-date \"2026-01-01T00:00:00Z\"",
    brief: "Create an Airflow run for the daily_load DAG with the logical date 2026-01-01T00:00:00Z. Use airflow dags trigger with --logical-date. This triggers one run.",
    words: ['airflow', 'dags', 'trigger', 'daily_load'], shapes: ["airflow\\s+dags\\s+trigger\\s+daily_load\\b", "--logical-date\\s+[\"\\']?2026-01-01T00:00:00Z"]
  }),
  exercise({
    id: 'de-40-list-the-failures', title: 'Find the failed runs', chapter: C + 'Operations', language: SH, xp: 30,
    solution: "airflow tasks states-for-dag-run -o json daily_load \"2026-01-01T00:00:00Z\"",
    brief: "Use airflow tasks states-for-dag-run to list task states as JSON for daily_load at the logical date 2026-01-01T00:00:00Z.",
    words: ['airflow', 'tasks', 'daily_load'], shapes: ["airflow\\s+tasks\\s+states-for-dag-run\\b", "(?:-o|--output)\\s+json\\b"]
  }),
  exercise({
    id: 'de-41-run-the-tests', title: 'Run the model tests', chapter: C + 'Operations', language: SH, xp: 30,
    solution: "dbt test --select staging",
    brief: 'The models are tested before they are deployed. Write the dbt command that runs the tests for the `staging` models only, using `dbt test` with the `--select` flag.',
    words: ['dbt', 'test', '--select', 'staging'], shapes: ['dbt\\s+test', '--select']
  }),
  exercise({
    id: 'de-42-check-the-cost',
    solution: "EXPLAIN SELECT * FROM events;", title: 'Read the query cost', chapter: C + 'Operations', language: SQL, xp: 35,
    brief: 'A report reads a whole table because it has no partition filter. Write the query that checks the estimated cost of scanning `events`, using the `EXPLAIN` keyword in front of the select.',
    words: ['EXPLAIN', 'events'], shapes: ['EXPLAIN']
  }),
  exercise({
    id: 'de-43-log-the-run',
    solution: "import logging\n\nlogging.getLogger(__name__).info(\"table=events rows=1200\")", title: 'Log the run details', chapter: C + 'Operations', language: PY, xp: 30,
    brief: 'A run has to be reproducible, so the row count and the date are logged. Write the code that logs the message `rows=1200` for the table `events` using the logging module.',
    words: ['import logging', 'logging'], shapes: ['logging']
  }),
  exercise({
    id: 'de-44-alert-on-failure',
    solution: "def alert_on_failure(task, error):\n    send_alert(f\"Task {task} failed: {error}\")", title: 'Alert when the load fails', chapter: C + 'Operations', language: PY, xp: 40,
    brief: 'A failed load has to page someone. Write a function called `alert_on_failure` that takes `task` and `error` and sends a message that contains both, using the `send_alert` function.',
    words: ['def', 'alert_on_failure', 'task', 'error', 'send_alert'], shapes: ['def\\s+alert_on_failure']
  }),
  exercise({
    id: 'de-45-dlq-handling',
    solution: "def route_invalid(record, errors):\n    if errors:\n        return {\"record\": record, \"errors\": list(errors)}\n    return record", title: 'Handle the dead letter queue', chapter: C + 'Operations', language: PY, xp: 45,
    brief: 'A record that fails validation goes to a dead letter queue rather than blocking the stream. Write a function called `route_invalid` that takes `record` and `errors` and returns either the record or a dictionary with the record and the errors when the errors list is not empty.',
    words: ['def', 'route_invalid', 'record', 'errors'], shapes: ['def\\s+route_invalid']
  })
];

writeTrack('data-engineering', exercises);
