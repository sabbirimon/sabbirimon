/**
 * The Data Engineering Lab chapters.
 *
 * The course follows the path the data takes: it arrives in a source system, is landed as raw files, is shaped and checked, is modelled, is served, and is kept fresh and watched.
 *
 * Every chapter carries a goal, the study material with worked
 * examples, the exam instructions and the outcome, so the panel
 * above the rail teaches before the task is attempted.
 */

/** The course card the catalog shows for this track. */
export const DATA_ENGINEERING_COURSE = {
  name: 'The Data Engineering Bench: Pipelines and Warehouses',
  level: 'Intermediate to Advanced',
  hours: 'About 55 hours',
  free: true,
  topics: [
    'The warehouse table, the partition and why a full refresh stops scaling',
    'The star schema: the fact table, the dimension tables and the surrogate key',
    'Slowly changing dimensions and the history a report needs',
    'Incremental loads and the merge that makes a rerun safe',
    'The orchestration graph: the DAG, the dependencies and the schedule',
    'Retries, timeouts and the tasks that must be idempotent',
    'Backfills and the window that was missed',
    'Data quality checks and the schema contract',
    'dbt models, materialisations, tests and macros',
    'The window function and the dedupe that keeps one row per key',
    'Streaming: the producer, the consumer group and the partition key',
    'Late arrivals, allowed lateness and the watermark',
    'The lakehouse: Parquet, partitioning, bucketing and the small-file problem',
    'Spark and the sliding window over a stream',
    'Lineage, freshness, cost and the run log'
  ],
  outcome: 'You can move data from a source system into a warehouse without duplicating it, keep it fresh on a schedule, and prove to anyone that the numbers are right.',
  needs: 'You need to know SQL and a little Python. You do not need a cloud account — DuckDB runs the SQL in this course on your own machine.',
  tools: [
    {
      name: 'DuckDB',
      purpose: 'An in-process analytical database. It reads Parquet and CSV directly from disk, runs the same SQL a warehouse runs, and needs no server at all — which makes it the fastest way to learn the warehouse shape of a query.',
      download: 'https://duckdb.org/docs/install/',
      linkText: 'The DuckDB docs',
      tutorial: [
        'Install the CLI, or use the Python package with "pip install duckdb".',
        'Open an in-memory database with "duckdb" and run a query.',
        'Read a Parquet file directly with "SELECT * FROM \'events.parquet\'".',
        'Create a table from it with "CREATE TABLE events AS SELECT * FROM \'events.parquet\'".'
      ],
      code: 'pip install duckdb\nduckdb\nD SELECT * FROM \'events.parquet\' LIMIT 10;\nD CREATE TABLE events AS SELECT * FROM \'events.parquet\';'
    },
    {
      name: 'dbt Core',
      purpose: 'The tool that turns a folder of SQL files into a data model. It runs the models in order, tests the results, builds the documentation and keeps the lineage.',
      download: 'https://docs.getdbt.com/docs/installation',
      linkText: 'The dbt docs',
      tutorial: [
        'Install it with "pip install dbt-core dbt-duckdb" and the DuckDB adapter.',
        'Run "dbt init" and pick the duckdb adapter when it asks.',
        'Put a model in models/ and run "dbt run" to build it.',
        'Run "dbt test" to check the models, and "dbt docs generate" to read the lineage.'
      ],
      code: 'pip install dbt-core dbt-duckdb\ndbt init\ndbt run\ndbt test\ndbt docs generate'
    },
    {
      name: 'Apache Airflow',
      purpose: 'The scheduler that runs the pipeline on time and in the right order. It is worth learning because the ideas — a DAG, retries, backfills and idempotency — are the ideas every orchestrator has.',
      download: 'https://airflow.apache.org/docs/apache-airflow/stable/installation/index.html',
      linkText: 'The Airflow docs',
      tutorial: [
        'Install it with "pip install apache-airflow" and initialise the database with "airflow db init".',
        'Start the scheduler and the web server with "airflow standalone".',
        'Put a task in dags/ and let the scheduler pick it up.',
        'Trigger a run for a past date with "airflow dags trigger" to see how a backfill works.'
      ],
      code: 'pip install apache-airflow\nairflow db init\nairflow standalone\nairflow dags trigger daily_load -e 2026-01-01\nairflow dags list'
    },
    {
      name: 'Apache Kafka',
      purpose: 'The log that carries events between the services that produce them and the services that consume them. It is the tool the streaming half of the course is built on.',
      download: 'https://kafka.apache.org/documentation/',
      linkText: 'The Kafka docs',
      tutorial: [
        'Run it with Docker: "docker run -p 9092:9092 apache/kafka:latest".',
        'List the topics with "kafka-topics.sh --bootstrap-server localhost:9092 --list".',
        'Produce a message with "kafka-console-producer.sh" and a topic called orders.',
        'Read it back with "kafka-console-consumer.sh --from-beginning".'
      ],
      code: 'docker run -p 9092:9092 apache/kafka:latest\nkafka-topics.sh --bootstrap-server localhost:9092 --create --topic orders --partitions 3 --replication-factor 1\nkafka-console-producer.sh --bootstrap-server localhost:9092 --topic orders\nkafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders --from-beginning'
    }
  ]
};

/** The chapter material, keyed by the chapter name the track shows. */
export const DATA_ENGINEERING_CHAPTERS = {
  'Data Engineering · Warehousing': {
    goal: 'Shape the warehouse: the table, the partition, the fact and dimension tables, and the history a report needs.',
    material: [
      {
        title: 'The warehouse table',
        body: 'A warehouse table holds one row per event, with a column for every attribute you report on and a timestamp for when it happened. It is deliberately not normalised. A report joins a fact table to dimension tables, and the point of the fact table is that one row is one measurable event: one order, one page view, one payment.',
        code: 'CREATE TABLE events (\n  event_id    TEXT PRIMARY KEY,\n  user_id     TEXT NOT NULL,\n  event_type  TEXT NOT NULL,\n  occurred_at TIMESTAMP NOT NULL\n);'
      },
      {
        title: 'Why the partition matters',
        body: 'A query that reads a whole table reads every row. A partitioned table splits the rows into pieces by a rule — usually the date — and the query planner skips the pieces it does not need. If your queries always filter on the last week, ninety-nine per cent of the table is never read. The cost of a partition is that too many small partitions slow the metadata down, so the grain has to be chosen deliberately.',
        code: 'CREATE TABLE events_partitioned (\n  event_id    TEXT,\n  occurred_at TIMESTAMP\n) PARTITION BY RANGE (occurred_at);\n\n-- a query for one day only reads that day\'s partition\nSELECT * FROM events_partitioned\nWHERE occurred_at >= \'2026-01-01\' AND occurred_at < \'2026-01-02\';',
        chart: {
          kind: 'meters',
          title: 'How much of a table a one-week query reads',
          caption: 'A table partitioned by date and queried over the last week reads one partition, not the whole table.',
          data: [
            { label: 'Read by the query', value: 1, max: 100, color: '#95ffa4' },
            { label: 'Skipped by the query', value: 99, max: 100, color: '#65b2ff' }
          ]
        }
      },
      {
        title: 'The star schema',
        body: 'A star schema has a fact table at the centre and dimension tables around it. The fact table holds the measures — the numbers you add up — and the foreign keys into the dimensions. The dimensions hold the descriptive attributes: the customer name, the product category, the date. Every dimension row carries a surrogate key, an artificial identifier that stays the same even when the real-world attribute changes.',
        code: 'CREATE TABLE fact_orders (\n  order_id      TEXT,\n  customer_key  INTEGER,   -- surrogate key into dim_customer\n  product_key   INTEGER,   -- surrogate key into dim_product\n  order_date_key INTEGER,  -- surrogate key into dim_date\n  revenue       DECIMAL(12,2)\n);\n\nCREATE TABLE dim_customer (\n  customer_key INTEGER PRIMARY KEY,\n  customer_id  TEXT,        -- the real id from the source system\n  name         TEXT,\n  country      TEXT\n);',
        chart: {
          kind: 'bar',
          title: 'The tables in a star schema',
          caption: 'One fact table holds the measures and each dimension holds one descriptive attribute.',
          data: [
            { label: 'Fact table', value: 1, color: '#ffb86c' },
            { label: 'Dimension tables', value: 4, color: '#65b2ff' }
          ]
        }
      },
      {
        title: 'The join back to the dimension',
        body: 'The fact table is narrow and the dimensions are wide, so the join is what makes the report readable. Join on the surrogate key, not on the natural one: the natural key changes when the source system corrects a value, and the surrogate key does not.',
        code: 'SELECT c.name AS customer_name, SUM(f.revenue) AS revenue\nFROM fact_orders f\nJOIN dim_customer c ON f.customer_key = c.customer_key\nGROUP BY c.name\nORDER BY revenue DESC;'
      },
      {
        title: 'Slowly changing dimensions',
        body: 'A dimension attribute changes over time — a customer moves, a product is renamed. Type 1 overwrites the old value, which loses the history and shifts every historical report. Type 2 keeps the old row, ends it with a `valid_to` timestamp and starts a new one. The report then asks for the row that was valid at the time of the fact, and the past stays correct.',
        code: 'CREATE TABLE dim_customer (\n  customer_key INTEGER PRIMARY KEY,\n  customer_id  TEXT,\n  address      TEXT,\n  valid_from   TIMESTAMP NOT NULL,\n  valid_to     TIMESTAMP          -- NULL means "still current"\n);\n\n-- the row that was current on a given day\nSELECT * FROM dim_customer\nWHERE customer_id = 42\n  AND valid_from <= \'2026-01-01\'\n  AND (valid_to IS NULL OR valid_to > \'2026-01-01\');',
        chart: {
          kind: 'bar',
          title: 'What each type does to the old row',
          caption: 'Type 1 loses the history and type 2 keeps it, which is why a report can still be right about last year.',
          data: [
            { label: 'Type 1 — rows kept', value: 1, color: '#f92672' },
            { label: 'Type 2 — rows kept', value: 2, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'The measure is a sum, the metric is a calculation',
        body: 'A measure is the stored number — the revenue in cents, the count of events. A metric is the calculation applied to it — revenue in dollars, revenue per customer, revenue this week against last week. Keeping the measure raw and the metric in the query means the same warehouse can answer several questions about the same fact.',
        code: '-- the measure is stored in cents\nSELECT SUM(revenue) / 100.0 AS revenue_dollars\nFROM fact_orders\nWHERE order_date_key BETWEEN 20260101 AND 20260131;'
      }
    ],
    exam: 'Create a partitioned events table, a fact table with three foreign keys and two dimension tables, add a type 2 history to the customer dimension, and write the query that joins a fact to a dimension and sums a measure.',
    outcome: 'You can shape a warehouse so that a report reads a fact table and a dimension table, and so that the history of a changed attribute survives.'
  },
  'Data Engineering · Pipelines': {
    goal: 'Run the pipeline on time, in the right order, and safely when something goes wrong.',
    material: [
      {
        title: 'The DAG',
        body: 'A pipeline is a directed acyclic graph: tasks are the nodes and the dependencies are the edges. The scheduler works out the order from the edges, not from the order of the code. Two tasks that do not depend on each other run at the same time, and a task that fails stops everything downstream of it and leaves everything else alone.',
        code: 'from airflow import DAG\nfrom airflow.operators.python import PythonOperator\n\nwith DAG("daily_load", schedule="0 * * * *", catchup=False) as dag:\n    extract = PythonOperator(task_id="extract", python_callable=extract_rows)\n    transform = PythonOperator(task_id="transform", python_callable=transform_rows)\n    load = PythonOperator(task_id="load", python_callable=load_rows)\n\n    extract >> transform >> load',
        chart: {
          kind: 'bar',
          title: 'How a task failure spreads',
          caption: 'A failed task stops everything downstream of it and leaves everything else running.',
          data: [
            { label: 'Tasks stopped', value: 1, color: '#f92672' },
            { label: 'Tasks unaffected', value: 1, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'Retries and timeouts',
        body: 'A task that calls a service will fail sometimes for reasons that have nothing to do with your code: a timeout, a blip, a rolling restart. A retry policy says how many times to try again and how long to wait between attempts. An exponential backoff waits longer each time, so a service that is briefly overloaded is not hit harder than it can bear.',
        code: 'from airflow.decorators import task, retry\n\n@task(retries=3, retry_delay=timedelta(minutes=5), retry_exponential_backoff=True)\ndef call_api(context):\n    ...'
      },
      {
        title: 'Idempotency',
        body: 'An idempotent task does the same thing whether it runs once or three times. Without it, a retry doubles the rows, a backfill corrupts the training set and the numbers quietly disagree with the source. The usual technique is to make the write a merge on a key rather than an append, so a second run updates the row instead of adding another.',
        code: 'def load_rows(exercises):\n    # a merge on the key, not an append\n    for row in exercises:\n        db.execute("""\n            INSERT INTO events (event_id, user_id, occurred_at)\n            VALUES (:event_id, :user_id, :occurred_at)\n            ON CONFLICT (event_id) DO UPDATE SET\n                user_id = EXCLUDED.user_id,\n                occurred_at = EXCLUDED.occurred_at\n        """, row)'
      },
      {
        title: 'The backfill',
        body: 'A backfill runs the pipeline over a window it missed, with the same parameters it would have used. It is only safe when the tasks are idempotent, and it is only correct when the code has not changed in a way that changes the output. Backfilling a window that a newer version of the model would compute differently means two different answers for the same day.',
        code: '# backfill a missed window\nairflow dags trigger daily_load \\\n  --exec-date 2026-01-01 \\\n  --conf \'{"reason": "backfill"}\'\n\n# and check that it worked\nairflow tasks states-for-dag-run daily_load 2026-01-01'
      },
      {
        title: 'The schedule',
        body: 'A schedule is a cron expression or a timedelta. The question behind it is "how long may the data be stale before it matters?" A dashboard refreshed hourly needs a schedule that matches the hour; a report that runs at 02:00 needs the upstream to have finished by then, which is what the dependencies and the schedule together decide.',
        code: 'schedule="0 * * * *"      # every hour on the hour\nschedule="*/15 * * * *"  # every fifteen minutes\nschedule="0 2 * * *"     # 02:00 every day\nschedule=timedelta(hours=1)'
      },
      {
        title: 'Data quality as a gate',
        body: 'A check that only warns is a check nobody reads. A check that fails the task stops the pipeline before the bad data reaches the model, which is the only place it can still be stopped cheaply. The checks worth having are the ones that would be expensive to fix later: a required column that is suddenly null, a row count that fell by half, a schema that lost a field.',
        code: 'def check_not_null(rows, column):\n    for row in rows:\n        if row.get(column) is None:\n            raise ValueError(f"{column} is null in row {row}")\n\n# the next task does not run when this raises'
      },
      {
        title: 'The schema contract',
        body: 'Upstream systems change their schemas without telling anyone. A contract says what the columns are and what they must look like, and it is checked on every run. The alternative is finding out at 03:00 that a column was renamed and every downstream model has been broken since yesterday.',
        code: 'def check_schema(actual, expected):\n    missing = [c for c in expected if c not in actual]\n    if missing:\n        raise ValueError(f"missing columns: {missing}")\n    return missing'
      }
    ],
    exam: 'Write a DAG with an extract, a transform and a load task, give the network task three retries, make the load task idempotent with a merge, trigger a backfill for a missed day and add a check that fails the run when a required column is null.',
    outcome: 'You can write a pipeline that runs on a schedule, retries what should be retried, stops on what should stop it and can be re-run over a missed window without duplicating anything.'
  },
  'Data Engineering · Transformation': {
    goal: 'Turn the raw files into a model that a report can be written against, and keep the model honest.',
    material: [
      {
        title: 'Staging, intermediate and mart',
        body: 'The layers exist to keep each one doing one job. The staging layer renames and cleans the raw columns and does nothing else. The intermediate layer joins and reshapes. The mart layer is what the report reads, and it is the only layer a consumer is allowed to depend on. When every layer does everything, a change in the raw feed reaches every report at once.',
        code: '-- models/staging/stg_customers.sql\nSELECT\n  id            AS customer_id,\n  name          AS full_name,\n  created_at,\n  lower(trim(name)) AS full_name_normalised\nFROM raw_customers',
        chart: {
          kind: 'bar',
          title: 'The three layers and what each one does',
          caption: 'The mart is the only layer a consumer may depend on, and that is what keeps a source change contained.',
          data: [
            { label: 'Staging', value: 1, color: '#65b2ff' },
            { label: 'Intermediate', value: 2, color: '#b9a6ff' },
            { label: 'Mart', value: 3, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'Materialisation',
        body: 'A materialisation says how the model is built. A `view` is stored as the SQL and re-run every time it is read. A `table` is built and stored as data, which is faster to read and more expensive to write. A `materialised view` is stored and refreshed on a schedule, which is the right answer for a table that is read often and changes slowly.',
        code: '{{ config(\n  materialized=\'table\',\n  description=\'One row per customer, cleaned and renamed.\'\n) }}\n\nselect * from {{ ref(\'raw_customers\') }}',
        chart: {
          kind: 'bar',
          title: 'What each materialisation costs',
          caption: 'A view is cheap to write and expensive to read; a table is the other way round.',
          data: [
            { label: 'View — write cost', value: 1, color: '#95ffa4' },
            { label: 'View — read cost', value: 3, color: '#f92672' },
            { label: 'Table — write cost', value: 3, color: '#f92672' },
            { label: 'Table — read cost', value: 1, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'Tests',
        body: 'A test is an assertion about the data. The two that belong on every primary key are `unique` and `not_null`, because a duplicate or a null key breaks every join downstream. The rest are business rules: a status is one of a known set, an amount is not negative, a foreign key actually exists in the dimension.',
        code: 'models:\n  - name: stg_customers\n    columns:\n      - name: customer_id\n        data_tests:\n          - unique\n          - not_null\n      - name: country\n        data_tests:\n          - accepted_values:\n              values: [\'BD\', \'SG\', \'IN\', \'MY\']',
        chart: {
          kind: 'bar',
          title: 'The two tests that belong on every key',
          caption: 'Unique and not-null catch the mistakes that break every join downstream.',
          data: [
            { label: 'unique', value: 1, color: '#65b2ff' },
            { label: 'not_null', value: 1, color: '#65b2ff' },
            { label: 'Business rules', value: 3, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'Macros',
        body: 'A macro is a reusable block of SQL that takes arguments. It is the right place for the logic that would otherwise be copied: a currency conversion, a safe division, a date spine. A macro that only repeats SQL is not worth writing; a macro that hides a rule is.',
        code: '{% macro cents_to_dollars(column_name) %}\n    ({{ column_name }} / 100.0)::numeric(12,2)\n{% endmacro %}\n\n-- used as\nselect {{ cents_to_dollars(\'revenue_cents\') }} as revenue_dollars\nfrom {{ ref(\'fact_orders\') }}'
      },
      {
        title: 'The window function',
        body: 'A window function computes over a set of rows without collapsing them, so each row keeps its own identity and gains a value computed from its neighbours. That is how you get a running total, a rank within a group, a period-over-period comparison and a deduplication, all in one pass over the data.',
        code: 'SELECT\n  order_date,\n  revenue,\n  SUM(revenue) OVER (ORDER BY order_date) AS revenue_running,\n  ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC) AS rn\nFROM fact_orders;'
      },
      {
        title: 'Deduplicate on the latest row',
        body: 'A source that upserts often leaves several versions of a record behind. The fix is to number the versions within each key, newest first, and keep the number one. Doing it in the model rather than in the load means the rule is visible, testable and applied every time.',
        code: 'WITH ranked AS (\n  SELECT *,\n    ROW_NUMBER() OVER (\n      PARTITION BY customer_id\n      ORDER BY updated_at DESC\n    ) AS rn\n  FROM stg_customers\n)\nSELECT * EXCLUDE (rn)\nFROM ranked\nWHERE rn = 1;'
      },
      {
        title: 'Pivoting a measure',
        body: 'A pivot turns the rows of a category into columns. It is written with a conditional aggregate: one `SUM` per category, each with a `CASE` that decides whether the row belongs in it. The `ELSE 0` matters, because a missing category and a category with a total of zero are different facts.',
        code: 'SELECT\n  order_month,\n  SUM(CASE WHEN category = \'books\'  THEN revenue ELSE 0 END) AS books,\n  SUM(CASE WHEN category = \'toys\'   THEN revenue ELSE 0 END) AS toys\nFROM fact_orders\nGROUP BY order_month\nORDER BY order_month;'
      },
      {
        title: 'Types at the boundary',
        body: 'A value that arrives as text is a value that will be sorted alphabetically, compared as a string and summed as nothing. Casting it at the boundary — as it enters the model — means every later layer can trust the type. The cast belongs in the staging layer, not scattered through the marts.',
        code: 'SELECT\n  order_id,\n  CAST(amount AS DECIMAL(12,2)) AS amount_num\nFROM stg_orders;'
      }
    ],
    exam: 'Write a staging model that renames the raw columns, configure it as a table, add the unique and not_null tests on its key, write a macro that converts cents to dollars, and use a window function to keep only the latest row per key.',
    outcome: 'You can build a dbt model that cleans the raw feed, test it so a broken model fails loudly, and reshape it with window functions and macros.'
  },
  'Data Engineering · Streaming': {
    goal: 'Carry events as they happen, and handle the ones that arrive late.',
    material: [
      {
        title: 'The producer and the consumer',
        body: 'A producer writes records to a topic and a consumer group reads them. The topic is split into partitions, and each partition is an ordered log that is written by one producer at a time. The group is the unit of parallelism: every partition in a group is read by exactly one consumer, so adding consumers adds throughput up to the partition count.',
        code: 'producer.send("orders", value=b\'{"id": 1}\')\n\nconsumer.subscribe(["orders"])\nfor message in consumer:\n    print(message.value)',
        chart: {
          kind: 'bar',
          title: 'How the parallelism scales',
          caption: 'Every partition in a consumer group is read by exactly one consumer, so the ceiling is the partition count.',
          data: [
            { label: 'Partitions', value: 6, color: '#b9a6ff' },
            { label: 'Consumers', value: 3, color: '#63f2f1' },
            { label: 'Partitions per consumer', value: 2, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'The partition key decides the ordering',
        body: 'Records with the same key go to the same partition and keep their order within it. That is how you keep the events for one customer in sequence. It is also how you get skew: if one customer sends a third of the traffic, a third of the partitions do all the work and the rest idle.',
        code: '# the key decides the partition\nproducer.send("orders", key=b"customer-42", value=payload)\n\n# a hot key spreads badly - hash it instead\nproducer.send("orders", key=hash(key), value=payload)'
      },
      {
        title: 'Offsets and replay',
        body: 'A consumer records how far it has read. That position is the offset, and it is what makes the consumer restartable: it comes back and continues from where it stopped. Resetting the offset replays the log, which is how you rebuild a state table from scratch and how you recover from a bug in the processing code.',
        code: 'consumer.commit()                  # remember where we are\nconsumer.seek_to_beginning()     # replay everything\nconsumer.committed(TopicPartition("orders", 0))'
      },
      {
        title: 'Late data and the watermark',
        body: 'A window closes when the watermark passes its end. An event that arrives after that is late, and how late depends on how long you wait. Allowing lateness trades accuracy for completeness: with a five-minute allowance you keep almost everything and wait five minutes; with none you are exact and lose the stragglers. The allowed lateness is a business decision, not a technical one.',
        code: 'def within_window(event_time, window_end, allowed_late_seconds):\n    return event_time >= window_end - allowed_late_seconds\n\n# with no allowance the window is exact but loses the stragglers',
        chart: {
          kind: 'bar',
          title: 'What the allowed lateness buys',
          caption: 'A five-minute allowance keeps almost everything and costs five minutes of waiting.',
          data: [
            { label: 'No allowance — records kept', value: 90, color: '#f92672' },
            { label: 'Five minutes — records kept', value: 99, color: '#95ffa4' },
            { label: 'No allowance — wait', value: 0, color: '#f92672' },
            { label: 'Five minutes — wait', value: 5, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'The schema registry',
        body: 'A registry holds the contract for each topic and checks new versions against it. `BACKWARD` compatibility means a consumer written for the old schema can still read the new one, which is what lets you change a producer before you have changed every consumer. Without a registry, the change is discovered in production.',
        code: 'registry.register_schema(\n    "orders-value",\n    schema,\n    compatibility="BACKWARD",\n)'
      },
      {
        title: 'The lakehouse layout',
        body: 'The lakehouse keeps the raw files in open formats — Parquet, which is columnar and compressed — and lets the query engine read them directly. The layout is what makes it fast: partitioned by date so a query reads one day, bucketed by a key so the small files are spread evenly instead of all landing in one directory.',
        code: 'events.write.mode("overwrite") \\\n  .partitionBy("occurred_date") \\\n  .format("parquet") \\\n  .save("s3://lake/events")\n\nevents.write.bucketBy(64, "customer_id") \\\n  .format("parquet") \\\n  .save("s3://lake/bucketed")'
      },
      {
        title: 'The small-file problem',
        body: 'A stream writes many small files, and a table of ten thousand tiny Parquet files is slower to read than one large one. The fixes are compaction — merge the small files into fewer — and the layout, which decides how many files get written in the first place. This is the single most common reason a lakehouse table is slow for no visible reason.',
        code: 'events.write.option("compression", "snappy") \\\n  .option("dataframe.write.maxRecordsPerFile", 1000000) \\\n  .format("parquet")',
        chart: {
          kind: 'bar',
          title: 'Ten thousand tiny files against one large one',
          caption: 'The listing and metadata cost dominates the read, which is why compaction exists.',
          data: [
            { label: 'Ten thousand small files', value: 10000, color: '#f92672' },
            { label: 'One compacted file', value: 1, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'Batch and streaming',
        body: 'Batch processes everything that arrived in the window; streaming processes each record as it arrives. The trigger decides which one you get: a processing-time trigger of one minute gives a one-minute batch, and a sliding window of one minute over the same trigger gives a stream that keeps recomputing the last minute as it changes. Most systems need both, because a streaming system still needs a way to rebuild its state.',
        code: 'trigger = SlidingTrigger(\n  processing_time="1 minute",\n  slide="1 minute",\n)\n\nresult = (events\n  .group_by(window(event_time, "10 minutes"), "customer_id")\n  .agg(count().alias("event_count")))'
      }
    ],
    exam: 'Write a producer that sends with a key, a consumer that joins a group, a function that decides whether a late event is inside the allowed window, register a schema with backward compatibility, and write the partitioned and bucketed writes.',
    outcome: 'You can publish events with the key that keeps their order, consume them in a group, decide what to do with the ones that arrive late, and store them in a layout that a query reads quickly.'
  },
  'Data Engineering · Operations': {
    goal: 'Know where the data came from, how fresh it is, what it costs, and what to do when it breaks.',
    material: [
      {
        title: 'Lineage',
        body: 'Lineage is the graph from a table back to the sources that fed it. It is what answers "which report changed when this upstream column was renamed" and "which other tables break if I change this one". dbt builds it from the `ref` calls for free, because a reference is a declaration of where the data came from.',
        code: 'select * from {{ ref(\'stg_customers\') }}\n-- this reference is what draws the lineage edge'
      },
      {
        title: 'Freshness',
        body: 'A table that is correct but old is worse than one that is obviously broken, because the dashboard looks fine. Freshness is measured as the age of the newest row against the schedule that should have produced it, and it is the first thing to check when a report disagrees with a source. Each table declares its own expectation, because a dimension and a fact have different rhythms.',
        code: 'def check_freshness(max_timestamp, threshold_minutes):\n    age = (now() - max_timestamp).total_seconds() / 60\n    return age <= threshold_minutes'
      },
      {
        title: 'What a full refresh costs',
        body: 'A full refresh rewrites every row, so its cost grows with the data rather than with the change. A hundred million rows rewritten nightly is a hundred million rows of write cost, of compute and of time, every night, whether or not anything changed. The alternative — an incremental load that writes only what is new — costs what the change costs.',
        code: 'def refresh_cost(rows, bytes_per_row, price_per_gb):\n    gb = rows * bytes_per_row / (1024 ** 3)\n    return gb * price_per_gb',
        chart: {
          kind: 'bar',
          title: 'What each nightly load writes',
          caption: 'A full refresh writes every row every night; an incremental load writes only what changed.',
          data: [
            { label: 'Full refresh — rows written', value: 100, color: '#f92672' },
            { label: 'Incremental — rows written', value: 2, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'The run log',
        body: 'A run that cannot be reproduced is a run that cannot be explained. The log records what ran, with which parameters, against which version of the code and which version of the data, and it records the result: the row count, the duration, the checks that passed. It is the difference between "the number is wrong" and "the number was right until Tuesday, and here is what changed on Tuesday".',
        code: 'logging.info("rows=%d source=%s code=%s", rows, source, code_version)'
      },
      {
        title: 'When a run fails',
        body: 'The order is the same every time: find out why it failed, fix the cause, run the missing window, and only then carry on. Alerting on the failure rather than on the silence is what makes the difference: a pipeline that fails loudly at 02:00 is an inconvenience, and one that fails quietly at 02:00 is a data quality incident three weeks later.',
        code: 'def alert_on_failure(task, error):\n    send_alert(f"{task} failed: {error}")',
        chart: {
          kind: 'bar',
          title: 'The order of the recovery',
          caption: 'Find the cause, fix it, run the missing window, and only then carry on.',
          data: [
            { label: 'Diagnose', value: 1, color: '#65b2ff' },
            { label: 'Fix the cause', value: 2, color: '#ffb86c' },
            { label: 'Run the missing window', value: 3, color: '#b9a6ff' },
            { label: 'Carry on', value: 4, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'The dead letter queue',
        body: 'One malformed record should not stop the stream. The validation step routes the records that fail to a dead letter queue, where they can be examined and replayed once the parser is fixed. Without it, one bad record either blocks everything or, worse, is dropped and the gap is never noticed.',
        code: 'def route_invalid(record, errors):\n    if errors:\n        return {"record": record, "errors": errors}\n    return record'
      },
      {
        title: 'Proving the cost is right',
        body: 'A data platform bill is explained by dividing it by something meaningful — records processed, queries served, dashboards refreshed — rather than by looking at the total, which changes with everything else. The ratio is what you track over time, and it is what tells you whether a change to the pipeline made the platform cheaper or just moved the cost.',
        code: 'def cost_by_tag(line_items, tag):\n    totals = {}\n    for item in line_items:\n        key = item["tags"].get(tag, "untagged")\n        totals[key] = totals.get(key, 0) + item["cost"]\n    return totals'
      },
      {
        title: 'The cheapest correct design',
        body: 'Partitioning, bucketing, compaction and incremental loading all cost something to operate. Each of them is worth it when the read or write pattern actually needs it, and each of them is a mistake when it does not. The question to ask before adding one is what the pain is that it removes, and how you would know if it did not work.',
        code: '# before adding a partition, a bucket or a tier:\n#   what reads get faster, and how will I see it?\n#   what does it cost to maintain, and who maintains it?'
      }
    ],
    exam: 'Record the lineage of a model, write the freshness check against a threshold, price a nightly full refresh, log the row count of a run, and write the handler that routes an invalid record to the dead letter queue.',
    outcome: 'You can say where any number in a report came from, how fresh it is, what it costs, and what to do when the pipeline stops.'
  }
};
