/**
 * The SQL Lab chapters.
 *
 * The SQL Lab chapters.
 * 
 * The database path: install Postgres and MySQL, learn the query
 * language that both of them speak, then the transactions, the schema
 * design and the plan that explains a slow query. Each chapter carries
 * a goal, the study material with worked examples, the exam
 * instructions and the outcome, so the panel above the rail teaches
 * before the task is attempted.
 *
 * Every chapter carries a goal, the study material with worked
 * examples, the exam instructions and the outcome, so the panel
 * above the rail teaches before the task is attempted.
 */

/** The course card the catalog shows for this track. */
export const SQL_COURSE = {
  name: 'The SQL Bench: Databases',
  level: 'Beginner to Intermediate',
  hours: 'About 60 hours',
  free: true,
  topics: [
    'Installing PostgreSQL and MySQL and reaching their consoles',
    'Creating tables with types, keys and constraints',
    'SELECT, WHERE, ORDER BY and LIMIT',
    'Joins across related tables',
    'Grouping and the aggregate functions',
    'Subqueries, CTEs and views',
    'Transactions, isolation and locking',
    'Replication and reading the standby',
    'Users, grants and the configuration files',
    'Indexes and reading the query plan',
    'Migrating a schema without losing the data'
  ],
  outcome: 'Ask a database the right question, shape a schema that holds together, and read the log when a query is slow.',
  needs: 'No prior database experience needed. PostgreSQL and MySQL are both free and run on the machine you already have.',
  tools: [
    {
      name: 'PostgreSQL',
      purpose: 'The most advanced open source database in common use. It is the one to learn first: its type system is strict, its transactions are correct, and everything it teaches you applies to the others.',
      download: 'https://www.postgresql.org/download/',
      linkText: 'Free from postgresql.org',
      tutorial: [
        'Install the server on your machine, and let it run as a service so it is up after every restart.',
        'Open a terminal and run "psql --version" to confirm the client is installed.',
        'Connect with "psql -U postgres" and enter the password you set during the install.',
        'Check the server is alive with "pg_isready", and find where the data lives in "SHOW data_directory".',
        'Read the client authentication rules in /etc/postgresql/<version>/main/pg_hba.conf, then restart the service after changing them.'
      ],
      code: 'psql --version\npg_isready\npsql -U postgres -c "SELECT version();"\nsudo systemctl restart postgresql\nsudo vim /etc/postgresql/16/main/pg_hba.conf'
    },
    {
      name: 'MySQL',
      purpose: 'The database most often found behind a web application, and the one with the widest reach in tutorials. Its configuration file and its command line client are worth learning side by side with Postgres.',
      download: 'https://dev.mysql.com/downloads/mysql/',
      linkText: 'Free from dev.mysql.com',
      tutorial: [
        'Install the MySQL server and start it, or let the installer set it to start with the machine.',
        'Run "mysql --version" to confirm the client is installed.',
        'Connect with "mysql -u root -p" and enter the password you chose.',
        'List the databases with "SHOW DATABASES;" and pick one with "USE shop;".',
        'Find the configuration file with "mysql -u root -p -e "SHOW VARIABLES LIKE \'config_file\';"".'
      ],
      code: 'mysql --version\nmysql -u root -p\nSHOW DATABASES;\nUSE shop;\nSHOW VARIABLES LIKE "config_file";'
    },
    {
      name: 'DBeaver',
      purpose: 'A graphical client that speaks to every database worth using. It is where you see a table as rows instead of as a plan, and where you can run a query and read the result side by side.',
      download: 'https://dbeaver.io/download/',
      linkText: 'Free from dbeaver.io',
      tutorial: [
        'Install DBeaver and start it.',
        'Choose New Database Connection, pick PostgreSQL, and fill in the host, the port and the database.',
        'Test the connection and connect.',
        'Open the SQL scratchpad and run a query against a table you create yourself.'
      ],
      code: '-- In the DBeaver scratchpad\nSELECT table_name\nFROM information_schema.tables\nWHERE table_schema = \'public\'\nORDER BY table_name;'
    },
    {
      name: 'psql',
      purpose: 'The Postgres command line client. It is the fastest way to see the plan of a query and the state of a transaction, because it prints both without asking permission.',
      download: 'https://www.postgresql.org/docs/current/app-psql.html',
      linkText: 'The Postgres docs',
      tutorial: [
        'Run "psql -U postgres" and connect.',
        'Turn on the timing with "\\timing" so every query says how long it took.',
        'Turn on the plan with "\\set EXPLAIN ANALYZE on" so every query prints its plan.',
        'Read the plan from the top: the first line is the cost estimate, and the tree below is the order the rows actually flow.'
      ],
      code: '\\timing\n\\set EXPLAIN ANALYZE on\nEXPLAIN ANALYZE\nSELECT * FROM orders WHERE customer_id = 42;'
    }
  ]
};

/** The chapter material, keyed by the chapter name the track shows. */
export const SQL_CHAPTERS = {
  PostgreSQL: {
    goal: 'Install Postgres, reach its console, create a schema and read and write rows with SQL.',
    material: [
      {
        title: 'The server and the client are two things',
        body: 'PostgreSQL ships as a server that runs in the background and a client that talks to it. The server holds the data and enforces the rules; the client is the program you type into. This split is why you can have several clients and one server, and why a server can be moved to another machine without touching your work.',
        code: 'sudo systemctl status postgresql   is the server running?\nsudo systemctl start postgresql    start it\nsudo systemctl restart postgresql  apply a config change\npsql --version                    is the client installed?',
        chart: {
          kind: 'bar',
          title: 'Where the pieces live',
          caption: 'The server is the database itself. The client is the program that talks to it, and it may be on a different machine entirely.',
          data: [
            { label: 'Server', value: 1, color: '#95ffa4' },
            { label: 'Client library', value: 1, color: '#65b2ff' },
            { label: 'Client program', value: 1, color: '#ffb86c' },
            { label: 'psql', value: 1, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'The client authentication file',
        body: 'Before the client may talk to the server, the server checks a table of rules in pg_hba.conf. Each line says what kind of connection, which database, which user and which method. The method `peer` checks the operating system user matches, and `md5` asks for a password that is hashed. The first line that matches wins, so the order of the lines matters.',
        code: 'local   all   postgres                peer\nlocal   all   all                     peer\nhost    all   all   127.0.0.1/32       md5\nhost    all   all   ::1/128              md5'
      },
      {
        title: 'Connecting and looking around',
        body: 'The `psql` client takes a user and, optionally, a database. Once inside, a few meta commands do the work: `\\l` lists databases, `\\dt` lists tables, `\\d` describes one table and `\\q` leaves. These are not SQL, they are psql commands, which is why they start with a backslash.',
        code: 'psql -U postgres\n\\l            list the databases\n\\dt           list the tables\n\\d customers  describe one table\n\\q            quit'
      },
      {
        title: 'Creating a table that holds together',
        body: 'A table is a type plus a set of rules. Each column has a type, and each rule is a constraint: a primary key for identity, a NOT NULL for required values, a UNIQUE for values that cannot repeat and a CHECK for values that must be in range. The constraints are what stop bad data arriving, so they belong in the table and not in the code that fills it.',
        code: 'CREATE TABLE customers (\n  id         SERIAL PRIMARY KEY,\n  name       VARCHAR(120) NOT NULL,\n  email      VARCHAR(200) UNIQUE,\n  country    VARCHAR(2)  NOT NULL,\n  created_at TIMESTAMPTZ DEFAULT now()\n);'
      },
      {
        title: 'Reading rows',
        body: '`SELECT` asks for columns and `FROM` names the table. `WHERE` keeps only the rows that match a condition, `ORDER BY` sorts them and `LIMIT` takes only the first few. The order of the clauses is fixed, so a query always reads SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT.',
        code: 'SELECT name, country FROM customers\nWHERE country = \'BD\'\nORDER BY created_at DESC\nLIMIT 20;'
      },
      {
        title: 'Writing rows, and taking them back',
        body: '`INSERT` adds a row, `UPDATE` changes one and `DELETE` removes one. The most common mistake is forgetting the `WHERE` clause: an UPDATE without it changes every row in the table. When you are learning, write the SELECT first and check it, then turn it into the UPDATE.',
        code: 'INSERT INTO customers (name, email, country)\nVALUES (\'Sabbir Imon\', \'sabbir@example.com\', \'BD\');\n\nUPDATE customers SET country = \'SG\' WHERE id = 7;\nDELETE FROM customers WHERE id = 42;'
      }
    ],
    exam: 'Install and start the server, change the client authentication rules in pg_hba.conf, create a table with a primary key and a NOT NULL column, and run an insert, an update with a WHERE clause and a delete.',
    outcome: 'You can install Postgres, reach its console and build a small table with the constraints that keep the data clean.'
  },
  MySQL: {
    goal: 'Install MySQL, move between databases and use the commands that are specific to it.',
    material: [
      {
        title: 'The server, the client and the socket',
        body: 'MySQL is also a server and a client, and it talks over a Unix socket on the same machine and over TCP to everything else. A local connection with no host uses the socket; a connection with `-h 127.0.0.1` uses TCP. That distinction explains why a user allowed from localhost can be refused over TCP.',
        code: 'mysql -u root -p                 local, over the socket\nmysql -u root -p -h 127.0.0.1   over TCP\nmysql -u root -p -P 3306        TCP on another port\n\nSHOW VARIABLES LIKE "socket";'
      },
      {
        title: 'Reaching the console and choosing a database',
        body: 'The `mysql` command takes you straight into the console. From there `SHOW DATABASES` lists what is there and `USE` picks one, which every later statement applies to. If you forget the `USE`, the server says "No database selected", which is the clearest error message in the trade.',
        code: 'mysql -u root -p\nSHOW DATABASES;\nUSE shop;\nSHOW TABLES;\nSELECT DATABASE();'
      },
      {
        title: 'The statement you use to see everything',
        body: '`SHOW CREATE TABLE` prints the full definition of a table, exactly as the server holds it. It is the quickest way to check a column type or a foreign key without guessing, and it is the answer to most "what does this table look like" questions.',
        code: 'SHOW CREATE TABLE customers\\G\n\nDESCRIBE customers;\nSHOW COLUMNS FROM orders;',
        chart: {
          kind: 'bar',
          title: 'The statements that show you the state',
          caption: 'These three answer most of the questions asked of a database that is misbehaving.',
          data: [
            { label: 'SHOW DATABASES', value: 1, color: '#65b2ff' },
            { label: 'SHOW TABLES', value: 1, color: '#95ffa4' },
            { label: 'SHOW CREATE TABLE', value: 1, color: '#ffb86c' },
            { label: 'EXPLAIN', value: 1, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'The MySQL types worth knowing',
        body: 'MySQL has types for numbers, strings, dates and JSON. `VARCHAR` is a string with a length limit, `TEXT` is a long string, `INT` and `DECIMAL` are numbers, and `JSON` stores a document and lets you query inside it with `->` and `->>`. `AUTO_INCREMENT` is the MySQL way of numbering rows automatically.',
        code: 'CREATE TABLE products (\n  id         INT AUTO_INCREMENT PRIMARY KEY,\n  name       VARCHAR(180) NOT NULL,\n  price      DECIMAL(10, 2) NOT NULL,\n  attrs      JSON,\n  created_at DATETIME DEFAULT CURRENT_TIMESTAMP\n);',
        chart: {
          kind: 'bar',
          title: 'The types worth knowing',
          caption: 'The size of the type decides the storage and the index, so the smallest type that holds the data is the right one.',
          data: [
            { label: 'TINYINT', value: 1, color: '#65b2ff' },
            { label: 'INT', value: 4, color: '#95ffa4' },
            { label: 'BIGINT', value: 8, color: '#ffb86c' },
            { label: 'DECIMAL(10,2)', value: 10, color: '#b9a6ff' },
            { label: 'VARCHAR(255)', value: 255, color: '#63f2f1' },
            { label: 'DATETIME', value: 8, color: '#f92672' }
          ]
        }
      },
      {
        title: 'Reading rows, MySQL style',
        body: 'The syntax is the same standard SQL, with a few MySQL touches. `LIMIT` takes a count and an offset, `LIKE` matches a pattern with `%` for anything and `_` for one character, and `IS NULL` finds the rows where a column was never filled in. `NOW()` and `CURDATE()` give the current date and time.',
        code: 'SELECT id, name, price FROM products\nWHERE name LIKE \'%shirt%\' AND created_at >= CURDATE() - INTERVAL 30 DAY\nORDER BY price DESC\nLIMIT 10 OFFSET 20;'
      },
      {
        title: 'Users and privileges',
        body: 'MySQL keeps its own users, separate from the operating system accounts, and each one is given privileges on a schema. `CREATE USER` makes one, `GRANT` gives it rights and `FLUSH PRIVILEGES` applies them. Granting only what is needed is the whole point: a reporting user should not be able to drop tables.',
        code: 'CREATE USER \'report\'@\'localhost\' IDENTIFIED BY \'s3cret\';\nGRANT SELECT, INSERT ON shop.* TO \'report\'@\'localhost\';\nSHOW GRANTS FOR \'report\'@\'localhost\';\nFLUSH PRIVILEGES;'
      }
    ],
    exam: 'Install MySQL, log into the console, switch databases with USE, print a table definition with SHOW CREATE TABLE, and create a user with only the privileges it needs.',
    outcome: 'You can install MySQL, move around its console and use the commands MySQL has that standard SQL does not.'
  },
  'Queries and filters': {
    goal: 'Ask a table a precise question and get back exactly the rows you meant.',
    material: [
      {
        title: 'The clauses and the order they come in',
        body: 'A SELECT statement is read in one fixed order: the columns, the tables, the filter, the grouping, the filter on the groups, the sort and the limit. The database reorders the work it does, but the text you write has to be in this order or it will not parse. Writing the clauses in order is also how you think about the query: what do I want, from where, filtered how, grouped how, sorted how, how many.',
        code: 'SELECT   column\nFROM     table\nWHERE    row filter\nGROUP BY group column\nHAVING   group filter\nORDER BY sort column\nLIMIT    count;'
      },
      {
        title: 'Comparison, membership and range',
        body: 'A WHERE clause is a list of tests on one row. `=` matches a value, `<>` matches anything else, and `IN` matches any value in a list, which is the readable way to write a chain of ORs. `BETWEEN` matches a range and is inclusive at both ends. `IS NULL` is the only correct way to test for a missing value, because `= NULL` is never true.',
        code: 'SELECT id, name FROM customers\nWHERE country IN (\'BD\', \'SG\')\n  AND created_at BETWEEN \'2026-01-01\' AND \'2026-06-30\'\n  AND email IS NOT NULL\n  AND name <> \'Unknown\';'
      },
      {
        title: 'Patterns with LIKE',
        body: '`LIKE` matches a string against a pattern. `%` stands for any number of characters and `_` stands for exactly one. The pattern is not a regular expression and it is not anchored, so a `%shirt%` matches the word anywhere in the value. On a large table this is the slowest filter you can write, because the database has to read every row.',
        code: 'SELECT * FROM products\nWHERE name LIKE \'%shirt%\'      -- word anywhere\nWHERE code LIKE \'A_B\'          -- A, one character, B\nWHERE name NOT LIKE \'%draft%\'   -- everything else\n\n-- Postgres adds a case-insensitive match\nWHERE name ILIKE \'%shirt%\''
      },
      {
        title: 'Sorting, and the difference between the two LIMITs',
        body: '`ORDER BY` sorts the result and takes a column or an expression, with `ASC` for the default and `DESC` for the other way. The direction applies to the whole list unless each column is given its own. `OFFSET` skips rows and `LIMIT` takes them, and the two are always written together with `LIMIT` first. The expensive part is the sort, and it happens before the offset discards anything.',
        code: 'SELECT name, price FROM products\nORDER BY price DESC, name ASC\nLIMIT 10 OFFSET 20;\n\n-- The same three rows, described three ways\nORDER BY created_at DESC LIMIT 3\nORDER BY created_at DESC OFFSET 0 LIMIT 3\nFETCH FIRST 3 ROWS ONLY'
      },
      {
        title: 'Null is not a value',
        body: 'A column with no value holds NULL, which means "not known here" rather than "empty" or "zero". Every comparison with NULL gives an answer of unknown, and a WHERE clause keeps only the rows that are definitely true, so a row with a NULL in the tested column disappears from the result. That is why `WHERE deleted_at IS NULL` is the query you write and `WHERE deleted_at = NULL` is the query that returns nothing.',
        code: '-- These two rows differ\nSELECT * FROM customers WHERE nickname = \'\';   -- empty string\nSELECT * FROM customers WHERE nickname IS NULL; -- no value\n\n-- The trap\nWHERE cancelled = FALSE        -- drops the NULL rows\nWHERE cancelled IS NOT TRUE    -- keeps them'
      },
      {
        title: 'Aliases, expressions and computed columns',
        body: 'A column can be renamed with `AS`, and anything you can compute can be selected: arithmetic, a function call, a string concatenation. An alias can be used in `ORDER BY` and `GROUP BY` but not in `WHERE`, because the filter runs before the output names exist. When you need a computed value in a filter, repeat the expression or wrap the query and filter on the outside.',
        code: 'SELECT\n  name,\n  price * quantity AS line_total,\n  UPPER(country) AS country_code\nFROM orders\nORDER BY line_total DESC\nLIMIT 5;\n\n-- WHERE cannot see the alias\nWHERE price * quantity > 100   -- wrong, unknown column\nHAVING SUM(price * quantity) > 100  -- right'
      }
    ],
    exam: 'Write one query that returns the customers in one country created this year, sorted by name, showing a computed column, and explain why IS NULL is not written with an equals sign.',
    outcome: 'You can write a query that returns exactly the rows you meant, and you know why a NULL behaves differently from a value.'
  },
  Joins: {
    goal: 'Combine two tables that share a key, and know which join you actually wanted.',
    material: [
      {
        title: 'A foreign key is the link',
        body: 'A join matches the rows of two tables where a column in one equals a column in the other. The usual case is a foreign key: `orders.customer_id` points at `customers.id`. The join does not copy anything; it lines the two tables up side by side for the length of the query and throws the extra columns away when the rows are sent back.',
        code: 'CREATE TABLE orders (\n  id          SERIAL PRIMARY KEY,\n  customer_id INTEGER NOT NULL REFERENCES customers(id),\n  total       NUMERIC(10,2) NOT NULL,\n  placed_at   TIMESTAMPTZ DEFAULT now()\n);'
      },
      {
        title: 'The inner join keeps only the matches',
        body: 'An INNER JOIN returns the rows where the join condition holds on both sides. A customer with no orders does not appear, and an order whose customer was deleted does not appear either. This is the join you get by accident when you forget to write the type, and it is the reason a report comes back with fewer rows than expected.',
        code: 'SELECT c.name, o.total\nFROM customers c\nINNER JOIN orders o ON o.customer_id = c.id\nORDER BY o.total DESC;'
      },
      {
        title: 'The left join keeps everything on the left',
        body: 'A LEFT JOIN returns every row of the left table, with the columns of the right table filled in where a match exists and NULL where it does not. It is the join for "show me everything and whatever detail exists", and the NULLs are not a bug — they are the answer. The one rule to remember: put the table you must not lose on the left.',
        code: 'SELECT c.name, COUNT(o.id) AS order_count\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.name\nORDER BY order_count DESC;'
      },
      {
        title: 'Full, right and cross',
        body: 'FULL OUTER JOIN keeps the unmatched rows from both sides. RIGHT JOIN is the mirror of LEFT JOIN and is rarely written because it reads badly; use LEFT JOIN with the tables swapped. CROSS JOIN is every row of one table against every row of the other, which is what an accidental missing ON clause produces and is the reason a report suddenly returns a million rows.',
        code: '-- Both sides, matched or not\nSELECT c.name, o.total\nFROM customers c\nFULL OUTER JOIN orders o ON o.customer_id = c.id;\n\n-- Every customer against every product\nSELECT c.name, p.name FROM customers c, products p;'
      },
      {
        title: 'Joining more than two tables',
        body: 'A join is written one at a time, and each one adds a table to the result. When three tables are involved the condition is often spread across two ON clauses, and the order matters: the first join pairs the rows, and the second join pairs the result. An INNER JOIN followed by a LEFT JOIN keeps every left row, while a LEFT JOIN followed by an INNER JOIN quietly drops the rows that had no match.',
        code: 'SELECT c.name, o.total, p.name AS product\nFROM customers c\nJOIN orders o       ON o.customer_id = c.id\nJOIN order_items oi ON oi.order_id = o.id\nJOIN products p     ON p.id = oi.product_id\nWHERE p.category = \'shirts\';'
      },
      {
        title: 'The filter belongs on the right table',
        body: 'A WHERE clause on a joined table turns an outer join into an inner one, because the rows with no match have NULL there and NULL fails the comparison. To keep the outer behaviour and still filter, move the test into the ON clause, where it decides which rows match rather than which rows survive.',
        code: '-- This drops the customers with no recent orders\nLEFT JOIN orders o ON o.customer_id = c.id\nWHERE o.total > 100\n\n-- This keeps them, with NULL\nLEFT JOIN orders o ON o.customer_id = c.id AND o.total > 100'
      }
    ],
    exam: 'Write a LEFT JOIN that lists every customer with their order count, explain what an INNER JOIN would drop, and show why a WHERE on the joined table changes the result.',
    outcome: 'You can pick the join that matches the question, and you know why an outer join silently becomes an inner one.'
  },
  Aggregation: {
    goal: 'Reduce many rows to a summary, and know the difference between the two filter positions.',
    material: [
      {
        title: 'COUNT, SUM, AVG, MIN and MAX',
        body: 'An aggregate function takes many rows and returns one value. COUNT counts rows, SUM adds them, AVG averages them, and MIN and MAX return the ends. COUNT(*) counts the rows themselves while COUNT(column) counts the rows where that column is not NULL, which is why the two can disagree.',
        code: 'SELECT\n  COUNT(*)        AS orders,\n  COUNT(discount) AS with_discount,\n  SUM(total)     AS revenue,\n  AVG(total)     AS average_order,\n  MIN(placed_at) AS first_order,\n  MAX(placed_at) AS last_order\nFROM orders;'
      },
      {
        title: 'GROUP BY collects and then reduces',
        body: 'GROUP BY splits the rows into groups by the value of one or more columns, and then the aggregate runs once per group. Every column in the SELECT that is not inside an aggregate has to be one of the grouping columns, because the database has to know which row the value belongs to. That rule is the whole of GROUP BY.',
        code: 'SELECT country, COUNT(*) AS customers, SUM(total) AS revenue\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nGROUP BY country\nORDER BY revenue DESC;'
      },
      {
        title: 'HAVING filters the groups',
        body: 'WHERE runs before the grouping and filters rows; HAVING runs after and filters groups. A HAVING clause almost always contains an aggregate, because a group that failed the filter is gone entirely rather than shrunk. The order is fixed: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT.',
        code: '-- Only customers who have placed at least three orders\nSELECT c.name, COUNT(*) AS orders, SUM(o.total) AS spent\nFROM customers c\nJOIN orders o ON o.customer_id = c.id\nWHERE o.placed_at >= \'2026-01-01\'   -- filters rows first\nGROUP BY c.name\nHAVING COUNT(*) >= 3               -- filters groups after\nORDER BY spent DESC;'
      },
      {
        title: 'COUNT with DISTINCT',
        body: 'A join that fans out rows changes what COUNT counts. One customer with five orders is five joined rows, so COUNT(*) says five and COUNT(DISTINCT o.id) says one. Whenever a join can multiply rows, the count that means "how many things" needs the DISTINCT, and the count that means "how many joined rows" does not.',
        code: '-- How many orders\nCOUNT(*)                -- joined rows\nCOUNT(DISTINCT o.id)    -- actual orders\n\n-- How many distinct customers placed one\nCOUNT(DISTINCT c.id)'
      },
      {
        title: 'FILTER and CASE inside an aggregate',
        body: 'Postgres has FILTER, which adds a condition to an aggregate directly, and every database has CASE, which returns a value per row and can be summed. Both let you compute several figures in one pass instead of running several queries and joining the answers.',
        code: '-- Postgres FILTER\nSELECT\n  COUNT(*) FILTER (WHERE status = \'paid\') AS paid,\n  COUNT(*) FILTER (WHERE status = \'refunded\') AS refunded\nFROM orders;\n\n-- Works everywhere\nSELECT\n  SUM(CASE WHEN status = \'paid\' THEN total ELSE 0 END) AS paid_revenue\nFROM orders;'
      },
      {
        title: 'Grouping sets and the cube',
        body: 'GROUPING SETS asks for several groupings in one query and stacks the results, with NULL marking the columns that were not grouped on. It saves a round trip when a report wants the total, the per-category figures and the per-region figures together, and a CUBE adds every combination of the grouping columns.',
        code: 'SELECT region, category, SUM(total) AS revenue\nFROM orders\nGROUP BY GROUPING SETS (\n  (region, category),\n  (region),\n  (category),\n  ()          -- the grand total\n);'
      }
    ],
    exam: 'Write a query that groups orders by customer, keeps only the customers with three or more orders, and reports both the order count and the revenue.',
    outcome: 'You can reduce a table to a summary and know which of the two filters belongs where.'
  },
  'Subqueries, CTEs and views': {
    goal: 'Ask a question of a question, and name a result so you can use it again.',
    material: [
      {
        title: 'A subquery is a query inside a query',
        body: 'A subquery is a SELECT in parentheses that runs first and hands its rows to the outer query. A scalar subquery returns one value and is used where a value is expected. An IN subquery returns a list and answers "is this value in the list". A correlated subquery refers to the outer row, so it runs once per row, which is the reason correlated subqueries are slow on a large table.',
        code: '-- Scalar: one value\nSELECT name FROM customers\nWHERE id = (SELECT customer_id FROM orders ORDER BY total DESC LIMIT 1);\n\n-- IN: a list\nSELECT name FROM customers\nWHERE id IN (SELECT customer_id FROM orders WHERE total > 500);\n\n-- Correlated: runs per row\nSELECT name FROM customers c\nWHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);'
      },
      {
        title: 'EXISTS asks whether there is anything',
        body: 'EXISTS is a boolean: true when the subquery returns at least one row. It stops at the first match, so it is the right way to ask "is there an order for this customer" without counting or listing them. `NOT EXISTS` finds the rows with no match at all, which is how you find the customers with no orders.',
        code: '-- Customers who have never ordered\nSELECT c.name\nFROM customers c\nWHERE NOT EXISTS (\n  SELECT 1 FROM orders o WHERE o.customer_id = c.id\n);\n\n-- The same thing written with a join and a null test\nSELECT c.name FROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nWHERE o.id IS NULL;'
      },
      {
        title: 'A CTE is a named query',
        body: 'A common table expression is a query given a name with WITH, and it is then used like a table. It is the readable way to break a query into steps, and it is the standard way to write a recursive query. The materialised form is a hint to the planner to compute it once; the default form may be folded into the outer query.',
        code: 'WITH recent AS (\n  SELECT customer_id, total\n  FROM orders\n  WHERE placed_at >= \'2026-01-01\'\n),\nspend AS (\n  SELECT customer_id, SUM(total) AS spent\n  FROM recent\n  GROUP BY customer_id\n)\nSELECT c.name, spend.spent\nFROM spend JOIN customers c ON c.id = spend.customer_id\nWHERE spend.spent > 1000;'
      },
      {
        title: 'The recursive CTE',
        body: 'A recursive CTE has two parts: the anchor, which is the starting row, and the recursive part, which refers back to the CTE itself. Postgres writes it as one statement with `WITH RECURSIVE`, and the anchor comes first. It is how a hierarchy is walked, whether the tree is employees under managers or categories under categories.',
        code: 'WITH RECURSIVE tree AS (\n  SELECT id, name, parent_id, 1 AS depth\n  FROM categories WHERE parent_id IS NULL\n  UNION ALL\n  SELECT c.id, c.name, c.parent_id, t.depth + 1\n  FROM categories c\n  JOIN tree t ON c.parent_id = t.id\n)\nSELECT * FROM tree ORDER BY depth, name;'
      },
      {
        title: 'A view is a query with a name',
        body: 'A view stores a query and returns its rows whenever it is asked. A normal view is expanded into the outer query each time, so it is a naming device and not a performance one. A materialised view stores the result on disk and has to be refreshed, which makes it fast to read and stale until you refresh it.',
        code: 'CREATE VIEW active_customers AS\nSELECT id, name, email FROM customers WHERE deleted_at IS NULL;\n\nSELECT * FROM active_customers;\n\n-- Postgres materialised view\nCREATE MATERIALIZED VIEW monthly_revenue AS\nSELECT date_trunc(\'month\', placed_at) AS month, SUM(total) AS revenue\nFROM orders GROUP BY 1;\n\nREFRESH MATERIALIZED VIEW monthly_revenue;'
      },
      {
        title: 'Lateral joins and the row-at-a-time query',
        body: 'A LATERAL join lets the inner query see the outer row, which is how you ask for the top three orders of each customer in one query. The alternative is a window function, which is usually the better answer because it does not repeat the scan. Knowing both is what makes the difference between a query that runs and a query that runs at scale.',
        code: '-- Top three orders per customer, with a window\nSELECT customer_id, id, total\nFROM (\n  SELECT id, customer_id, total,\n    ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY total DESC) AS rn\n  FROM orders\n) ranked\nWHERE rn <= 3;\n\n-- The same thing with LATERAL\nSELECT c.id, o.id, o.total\nFROM customers c\nCROSS JOIN LATERAL (\n  SELECT id, total FROM orders\n  WHERE customer_id = c.id\n  ORDER BY total DESC LIMIT 3\n) o;'
      }
    ],
    exam: 'Write a query that finds the customers who have never ordered using NOT EXISTS, and write the same answer with a CTE that totals each customer\'s spending this year.',
    outcome: 'You can express a question that needs its own answer, and you can name that answer so the rest of the query can use it.'
  },
  'Transactions and locking': {
    goal: 'Make a group of statements either all happen or none of them happen, and know when they will fight each other.',
    material: [
      {
        title: 'What a transaction promises',
        body: 'A transaction is a group of statements the database treats as one unit. It gives four guarantees, usually called ACID: atomicity, so either every statement lands or none does; consistency, so the rules on the data still hold at the end; isolation, so a concurrent transaction does not see half of your work; and durability, so a committed change survives a crash.',
        code: 'BEGIN;\n  UPDATE account SET balance = balance - 100 WHERE id = 1;\n  UPDATE account SET balance = balance + 100 WHERE id = 2;\nCOMMIT;\n\n-- If anything goes wrong before the COMMIT\nROLLBACK;'
      },
      {
        title: 'BEGIN, COMMIT and ROLLBACK',
        body: '`BEGIN` opens a transaction, `COMMIT` makes it permanent and `ROLLBACK` undoes it. Most clients also have an autocommit mode, where every statement is its own transaction, and that mode is the default. A transaction is not free, so the habit to build is to open one only when several statements must agree.',
        code: '-- Autocommit is on by default: each statement commits itself\nBEGIN;\n  INSERT INTO orders (customer_id, total) VALUES (1, 50);\n  UPDATE stock SET quantity = quantity - 1 WHERE product_id = 9;\nCOMMIT;\n\n-- Anything that fails leaves the transaction open\n-- and its changes invisible until you decide.'
      },
      {
        title: 'The four isolation levels',
        body: 'Isolation is how much of another transaction a query may see. READ UNCOMMITTED lets it see uncommitted changes, which is the fastest and the dirtiest. READ COMMITTED sees only committed data and is the Postgres default. REPEATABLE READ keeps one snapshot for the whole transaction, so the same query gives the same answer twice. SERIALIZABLE makes transactions behave as if they ran one after another, and the database will abort one of them if it cannot guarantee that.',
        code: 'SET TRANSACTION ISOLATION LEVEL READ COMMITTED;\nSET TRANSACTION ISOLATION LEVEL REPEATABLE READ;\nSET TRANSACTION ISOLATION LEVEL SERIALIZABLE;'
      },
      {
        title: 'The three problems isolation prevents',
        body: 'Dirty read is reading another transaction\'s uncommitted change, so it reads a value that may never exist. Non-repeatable read is reading the same row twice in one transaction and getting two different values because someone changed it in between. Phantom read is a query that reads a set of rows and finds more rows the second time because someone inserted a matching row.',
        code: '-- A repeatable-read transaction does not change under it\nBEGIN ISOLATION LEVEL REPEATABLE READ;\n  SELECT count(*) FROM orders WHERE total > 100;  -- 12\n  -- another transaction inserts 5 matching rows\n  SELECT count(*) FROM orders WHERE total > 100;  -- still 12\nCOMMIT;'
      },
      {
        title: 'Row locks and the two kinds of conflict',
        body: 'When two transactions touch the same row, one waits for the other. The lock is taken by `SELECT ... FOR UPDATE`, which locks the rows it read so nobody may change them until the transaction ends. `FOR SHARE` locks them too but only against a change, so many readers may hold it. The two kinds of conflict are a write lock waiting for a write lock, and a read waiting for a write.',
        code: 'BEGIN;\n  SELECT total FROM orders WHERE id = 42 FOR UPDATE;\n  -- nobody else may change this row now\n  UPDATE orders SET total = 60 WHERE id = 42;\nCOMMIT;\n\n-- Lock only against changes\nSELECT total FROM orders WHERE id = 42 FOR SHARE;'
      },
      {
        title: 'Deadlock, and how the database gets out of it',
        body: 'A deadlock is two transactions each waiting for a lock the other holds. The database notices the cycle and kills one of them, so the survivor finishes and the victim gets an error and has to try again. The way to avoid causing one is to lock in the same order every time, and to keep transactions short so locks are not held for long.',
        code: '-- Transaction A locks 1 then 2\nBEGIN;\n  SELECT * FROM account WHERE id = 1 FOR UPDATE;\n  SELECT * FROM account WHERE id = 2 FOR UPDATE;\nCOMMIT;\n\n-- Transaction B locks 2 then 1: deadlock\n-- Always take the locks in the same order.'
      }
    ],
    exam: 'Write a transaction that moves money between two accounts and rolls back if the second update fails, and name the isolation level that stops a second read seeing a different answer.',
    outcome: 'You can group statements so they land together or not at all, and you know what a lock is waiting on.'
  },
  Replication: {
    goal: 'Set up a primary and a standby, and know what the replication settings mean.',
    material: [
      {
        title: 'What replication is for',
        body: 'Replication copies changes from one server to another. The copy is called a standby, the original is called a primary, and the direction is one way unless you build logical replication for the other way. The uses are three: a hot standby if the primary dies, a read replica so heavy reports do not slow the live server, and a copy you can restore from.',
        code: 'primary  --changes-->  standby\n\nThree reasons:\n  1. Fail over when the primary is down\n  2. Serve reads from the standby\n  3. Keep a copy you can restore from'
      },
      {
        title: 'WAL and the log files',
        body: 'PostgreSQL writes every change to a write-ahead log before it changes the data, and that log is what ships to the standby. Postgres calls it WAL and uses logical decoding to turn row changes into events. MySQL calls its equivalent the binary log and ships those events. In both cases the log is the thing that travels.',
        code: 'Postgres:  WAL        pg_wal/000000010000000000000001\nMySQL:    binlog     mysql-bin.000001\n\nSHOW binary LOGS;\nSHOW REPLICA STATUS\\G'
      },
      {
        title: 'The three levels of replication',
        body: 'Asynchronous is the default: the primary commits and answers the client without waiting for the standby, so the standby can fall behind. Synchronous waits for the standby to acknowledge before committing, at the cost of latency. Logical replication sends the row changes as events and lets you filter them, which is how you replicate a subset of a table to a different server.',
        code: 'Postgres levels:\n  asynchronous     the default, no wait\n  synchronous      commit waits for the standby\n  logical         row events, filterable\n\nMySQL:  asynchronous, semi-synchronous, group replication',
        chart: {
          kind: 'bar',
          title: 'The three levels of replication',
          caption: 'Asynchronous does not wait, synchronous waits for one standby, and quorum waits for a majority. The trade is speed against the guarantee.',
          data: [
            { label: 'Asynchronous — speed', value: 100, max: 100, color: '#95ffa4' },
            { label: 'Synchronous — guarantee', value: 50, max: 100, color: '#ffb86c' },
            { label: 'Quorum — guarantee', value: 90, max: 100, color: '#65b2ff' }
          ]
        }
      },
      {
        title: 'The connection and the user',
        body: 'The standby needs a way to reach the primary, and that is a replication connection: a host, a port and a user with the right privileges. In Postgres the file is pg_hba.conf and the setting is `primary_conninfo`; in MySQL it is `CHANGE MASTER TO` with the host, the user and the log file and position to start from.',
        code: 'Postgres:\n  primary_conninfo = \'host=10.0.0.2 user=replicator password=secret\'\n\nMySQL:\n  CHANGE MASTER TO\n    MASTER_HOST=\'10.0.0.2\',\n    MASTER_USER=\'replicator\',\n    MASTER_LOG_FILE=\'mysql-bin.000001\',\n    MASTER_LOG_POS=154;'
      },
      {
        title: 'Starting the standby',
        body: 'Postgres ships a base backup and then replays the WAL from it, so you take the backup, copy it to the standby, write the recovery settings and start the server. MySQL starts from a binlog file and position instead. Either way the standby then applies changes continuously and stays caught up.',
        code: '# Postgres\npg_basebackup -D /var/lib/postgresql/16/main -U replicator -h 10.0.0.2 -R\n\n# standby.signal and postgresql.auto.conf:\nprimary_conninfo = \'host=10.0.0.2 user=replicator\'\nstandby_mode = on'
      },
      {
        title: 'Knowing whether it works',
        body: 'The question is always the same: is the standby caught up, and is the copy healthy? Postgres shows the last received and replayed WAL positions; MySQL shows the seconds behind and the last error. A standby that is far behind is not a failover plan, it is a hope, and the lag is the number to watch.',
        code: 'Postgres:\n  SELECT * FROM pg_stat_replication;\n\nMySQL:\n  SHOW REPLICA STATUS\\G\n  Seconds_Behind_Source: 0\n  Last_Error:'
      },
      {
        title: 'Failing over, and the split brain',
        body: 'Failing over means promoting the standby to be the primary, which is a decision and not an automatic event. The danger is split brain, where both servers believe they are primary and accept writes, and the two sets of writes then conflict. A fencing token, a single writer election or a deliberate pause before promotion is what prevents it.',
        code: '-- Promote the standby by hand, after the primary is stopped\nSELECT pg_promote(true, 60);\n\n-- The rule: never promote while the old primary can still write'
      }
    ],
    exam: 'Explain what a standby is for, name the three replication levels, and show the command that points a standby at its primary.',
    outcome: 'You can set up a standby, and you can tell from the status output whether the copy is healthy and caught up.'
  },
  'Schema design': {
    goal: 'Shape the tables so the data is hard to get wrong and easy to change later.',
    material: [
      {
        title: 'Normalisation, and when to stop',
        body: 'A table is normalised when each fact is stored once. First normal form says no repeating groups, so a list of values belongs in its own table. Second normal form says every non-key column depends on the whole key. Third normal form says no column depends on a column that is not part of the key. The rule of thumb is to normalise until you are sure, and then stop before the joins become the slow part.',
        code: '-- Not normalised: the phone number lives in the row\nCREATE TABLE customer (\n  id INT PRIMARY KEY, name VARCHAR(80), phone VARCHAR(20)\n);\n\n-- Normalised: each fact once\nCREATE TABLE phone (\n  customer_id INT REFERENCES customer(id),\n  number VARCHAR(20),\n  PRIMARY KEY (customer_id, number)\n);'
      },
      {
        title: 'The keys and what they promise',
        body: 'A primary key identifies a row and is never null. A foreign key points at a row in another table and is what stops the reference from going stale. A unique constraint says no two rows may share the value. The difference between a unique key and a primary key is that the primary key is the identity of the row, and a table has exactly one.',
        code: 'CREATE TABLE order_item (\n  id          SERIAL PRIMARY KEY,\n  order_id    INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,\n  product_id  INTEGER NOT NULL REFERENCES products(id),\n  quantity    INTEGER NOT NULL CHECK (quantity > 0),\n  unit_price  NUMERIC(10,2) NOT NULL,\n  UNIQUE (order_id, product_id)\n);'
      },
      {
        title: 'The constraints that keep the data honest',
        body: 'NOT NULL says a value must be there, UNIQUE says it cannot repeat, CHECK says it must satisfy a rule, and the REFERENCES clause says it must point at a real row. All four are enforced by the database, which means they hold no matter which application writes the row. That is the whole argument for putting them in the schema rather than in the code.',
        code: 'ALTER TABLE products\n  ADD CONSTRAINT products_price_positive CHECK (price > 0),\n  ADD CONSTRAINT products_sku_unique UNIQUE (sku),\n  ALTER COLUMN name SET NOT NULL;'
      },
      {
        title: 'The types decide what the data can be',
        body: 'The type of a column is a promise about what will always be true of its values. An integer column will always be a whole number, a timestamp column will always be a point in time, and a boolean column will never be null unless you say it may be. Choosing `TEXT` for everything loses every one of those promises and pushes the checking into every application that reads the data.',
        code: 'CREATE TABLE account (\n  id         SERIAL PRIMARY KEY,\n  email      VARCHAR(254) NOT NULL UNIQUE,\n  balance    NUMERIC(12,2) NOT NULL DEFAULT 0,\n  is_active  BOOLEAN NOT NULL DEFAULT true,\n  created_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);'
      },
      {
        title: 'One big table or many small ones',
        body: 'A table with a nullable column for every kind of record is a table with two shapes in it, and the code that reads it has to check which shape it has. Splitting it means each table has one shape and the query says which one it wants, joined. The cost is a join; the benefit is that the constraints can be real instead of conditional.',
        code: '-- One table, two shapes\nCREATE TABLE thing (id INT PRIMARY KEY, name TEXT, file_path TEXT, url TEXT);\n\n-- Two tables, one shape each\nCREATE TABLE document (id INT PRIMARY KEY, name TEXT, file_path TEXT);\nCREATE TABLE bookmark  (id INT PRIMARY KEY, name TEXT, url TEXT);'
      },
      {
        title: 'Naming and the columns you add later',
        body: 'Names should say what the value is, not where it came from: `created_at` rather than `ts_from_import`. Timestamps should be `TIMESTAMPTZ` and stored in UTC, because a timezone-less timestamp is a timestamp nobody can compare across machines. And every table should carry a primary key, because a table without one cannot be replicated and cannot be read reliably in a transaction.',
        code: 'ALTER TABLE products ADD COLUMN created_at TIMESTAMPTZ NOT NULL DEFAULT now();\nALTER TABLE products ADD COLUMN updated_at TIMESTAMPTZ;\n\n-- Every table, always\nid BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY'
      }
    ],
    exam: 'Design a schema for orders and order items with the keys, the constraints and the types that keep bad data out, and say which one of the constraints stops a row pointing at an order that does not exist.',
    outcome: 'You can shape a schema so the database itself refuses the mistakes, and you can explain why each constraint is there.'
  },
  'Performance and the plan': {
    goal: 'Find out why a query is slow and fix it with an index or a rewrite.',
    material: [
      {
        title: 'The plan is the answer',
        body: 'Before you change anything, ask the database what it did. `EXPLAIN` shows the plan it intends and `EXPLAIN ANALYZE` shows the plan it actually ran, with the real time and the real number of rows at each step. The plan is read from the top down: each line is a step, the indented lines under it are the children it pulled from, and the order of the lines is the order the rows flow.',
        code: 'EXPLAIN\nSELECT * FROM orders WHERE customer_id = 42;\n\nEXPLAIN ANALYZE\nSELECT * FROM orders WHERE customer_id = 42;'
      },
      {
        title: 'Reading the two costs',
        body: 'Every plan line carries two numbers: the cost the planner estimated, and the actual time and rows. When the estimate is far from the actual, the planner chose the wrong plan, and the usual reason is stale statistics. `ANALYZE` refreshes them. When the estimates are close but the actual time is high, the plan is fine and the operation itself is the cost.',
        code: '-- The estimate says 1 row, the reality says 50000\nSeq Scan on orders (cost=0.00..8.30 rows=1 width=64)\n  Filter: (customer_id = 42)\n  Rows Removed by Filter: 49999\n\n-- Fix the estimate\nANALYZE orders;'
      },
      {
        title: 'The scan types',
        body: 'A sequential scan reads the whole table, and on a small table that is the fastest thing there is. An index scan reads an index and then fetches the rows it points at. A bitmap index scan reads the index for the matching rows and then reads the rows in one go, which is better when the match is a large fraction of the table. Nested loop, hash join and merge join are how two inputs are combined.',
        code: '-- Small table: sequential scan is right\nSeq Scan on products  (cost=0.00..5.00 rows=200 width=32)\n\n-- Large table with a selective index\nIndex Scan using orders_customer_idx on orders\n  Index Cond: (customer_id = 42)\n\n-- Many matches: bitmap scan\nBitmap Index Scan on orders_created_idx'
      },
      {
        title: 'The index, and what it buys',
        body: 'An index is a second copy of the data in the order of one column, which lets the database find rows without reading the table. A B-tree index works for equality, ranges and ordering. It speeds up reads and slows down writes, because every insert has to update it too. An index on a column used in a WHERE, a JOIN or an ORDER BY is the one that pays.',
        code: 'CREATE INDEX orders_customer_idx ON orders (customer_id);\nCREATE INDEX orders_created_idx ON orders (placed_at DESC);\n\n-- Two columns, in order: useful for customer and then date\nCREATE INDEX orders_customer_date_idx ON orders (customer_id, placed_at);'
      },
      {
        title: 'Composite indexes and the order of the columns',
        body: 'A composite index on (a, b) is sorted by a and then by b within each a. That means it can be used for a query on a alone, on a and b, or on a with b ordered, but not for b alone. Postgres also uses an index for a query only if the columns before the one you filter on are all constrained, so the leftmost column is the one that decides.',
        code: '-- index on (customer_id, placed_at)\nWHERE customer_id = 42              -- uses the index\nWHERE customer_id = 42 AND placed_at > ...  -- uses the index\nWHERE placed_at > ...              -- cannot use it\n\n-- Postgres will sometimes scan the index in order instead\nSET enable_seqscan = off;'
      },
      {
        title: 'Fixing a slow query, in order',
        body: 'The order that works: read the plan, look for the step that removes the most rows, and decide whether it is slow because the index is missing, because the index is not selective enough, or because the query asks for more than it needs. The last is the common one, and `SELECT *` on a wide table is the usual culprit. Only after that is it worth adding an index.',
        code: '-- 1. Look at the plan\nEXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 42;\n\n-- 2. Ask for less\nSELECT id, total, placed_at FROM orders WHERE customer_id = 42;\n\n-- 3. Add the index that matches the filter\nCREATE INDEX CONCURRENTLY orders_customer_idx ON orders (customer_id);\n\n-- 4. Check it is used\nEXPLAIN ANALYZE SELECT id FROM orders WHERE customer_id = 42;'
      }
    ],
    exam: 'Read an EXPLAIN ANALYZE plan for a slow query, say which step is the expensive one, and give the index that would fix it.',
    outcome: 'You can read a query plan, find the expensive step, and choose the index that removes it.'
  },
  'Data services · Merkle tree state': {
    goal: 'Represent a whole directory of files with a single hash, so two devices can be compared without reading every file.',
    material: [
      {
        title: 'What a Merkle tree is for',
        body: 'A Merkle tree is a way of summarising a lot of data with one small value. Every file becomes a leaf that holds its hash. Every parent holds the hash of its children. The root holds the hash of its children, and so on to the top. Two directories are identical exactly when their root hashes are identical, and comparing two root hashes is one string comparison no matter how many gigabytes sit underneath.',
        code: 'leaf(file)   = sha256(file contents)\nparent(a, b) = sha256(a || b)\nroot         = the hash at the top of the tree'
      },
      {
        title: 'Why the shape matters',
        body: 'The value of the tree is that the hash of a parent depends only on its children. Change one leaf and only the path from that leaf to the root changes — a tree of a million files has a depth of about twenty, so a single changed file rewrites twenty hashes, not a million. That is what makes the comparison cheap: when two roots differ, the paths that differ point at the files that differ.',
        code: '// The root changed, so walk down to find what changed\ncompare(rootA, rootB):\n  if rootA == rootB: return "identical"\n  for each child pair:\n    if childA.hash != childB.hash:\n      compare(childA, childB)'
      },
      {
        title: 'Storing the tree',
        body: 'The tree is usually kept in a table with one row per node: the node id, its parent, its hash, and for the leaves the path and the hash of the file. The parent column is what makes it a tree rather than a list, and an index on it makes the walk down the tree cheap. The root is found by asking for the node that has no parent.',
        code: 'CREATE TABLE sync_nodes (\n  id        BIGSERIAL PRIMARY KEY,\n  parent_id BIGINT REFERENCES sync_nodes(id),\n  path      TEXT,\n  hash      TEXT NOT NULL,\n  is_leaf   BOOLEAN NOT NULL DEFAULT FALSE\n);\n\nCREATE INDEX sync_nodes_parent_idx ON sync_nodes (parent_id);\n\n-- The root is the only node with no parent\nSELECT id, hash FROM sync_nodes WHERE parent_id IS NULL;'
      },
      {
        title: 'The root hash is the sync state',
        body: 'A client holds a root hash. It sends that hash to the server and asks for the files the server has that the client does not. The server compares hashes and answers with a list of paths. The client stores the new root, and the next request is cheap again. The hash is a fingerprint of the whole tree, so it stands for the state of the directory without standing for the directory itself.',
        code: '// The client sends its root, the server answers with what is missing\nPOST /sync { "root": "9f2b..." }\n\n// The server walks its own tree against that root\n// and answers:\n{ "missing": ["docs/notes.md", "src/app.js"], "root": "4c71..." }'
      }
    ],
    exam: 'Explain what a Merkle root hash stands for, say why changing one file changes only a small part of the tree, and describe how two devices find the files that differ by comparing their roots.',
    outcome: 'You can represent a directory of files with one hash, and you can explain how two devices compare that hash to find the files that differ.'
  },
  'Data services · Metadata storage': {
    goal: 'Keep the facts about a file — where it is, how big it is, what it hashes to — in the database, so the server never has to guess.',
    material: [
      {
        title: 'What a metadata row holds',
        body: 'The tree says what changed; the metadata says what the file is. A metadata row carries the path the user knows the file by, the size and the modification time the client reported, the hash that puts the file in the tree, and the permanent key that names it in the object store. The object itself is not in the database. The database holds the pointer, and the pointer is the cheap thing to query.',
        code: 'CREATE TABLE files (\n  id          BIGSERIAL PRIMARY KEY,\n  path        TEXT NOT NULL UNIQUE,\n  size        BIGINT NOT NULL,\n  hash        TEXT NOT NULL,\n  object_key  TEXT NOT NULL,\n  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()\n);'
      },
      {
        title: 'The path is the identity',
        body: 'A file is identified by its path, so the path is unique. That uniqueness is what lets the client ask "have I got this file?" with one lookup, and it is what stops the same path being stored twice with different contents. The object key is separate, because the path is the user-facing name and the key is the server-side name; the two are allowed to drift apart when a file moves.',
        code: '-- Is this file already known?\nSELECT id, object_key FROM files WHERE path = $1;\n\n-- The path is unique, so this can never happen\nINSERT INTO files (path, size, hash, object_key)\nVALUES ($1, $2, $3, $4)\nON CONFLICT (path) DO UPDATE\n  SET size = EXCLUDED.size, hash = EXCLUDED.hash, updated_at = now();'
      },
      {
        title: 'Storing a hash',
        body: 'A hash is not text to be searched, it is a fingerprint to be compared. Postgres has a `bytea` type for binary and a `text` type for the hex form. The choice matters less than the discipline: store the hash the same way every time, and index it if you will look rows up by it. A `text` column with a fixed length is fine and is much easier to read in a query.',
        code: 'CREATE TABLE files (\n  id   BIGSERIAL PRIMARY KEY,\n  hash TEXT NOT NULL          -- 64 hex characters for sha256\n);\n\nCREATE INDEX files_hash_idx ON files (hash);'
      },
      {
        title: 'When a file changes',
        body: 'A changed file is not a new row. It is the same path with a new hash and a new modification time, so the update is an upsert on the unique path. The old hash leaves the tree and the new one enters it, which is exactly the change the Merkle comparison will find. Keeping the history in a separate table is optional; most sync systems keep only the current state, because the tree already tells you what changed.',
        code: '-- The client reports the same path with a new hash\nINSERT INTO files (path, size, hash, object_key, updated_at)\nVALUES ($1, $2, $3, $4, now())\nON CONFLICT (path) DO UPDATE SET\n  size       = EXCLUDED.size,\n  hash       = EXCLUDED.hash,\n  object_key = EXCLUDED.object_key,\n  updated_at = EXCLUDED.updated_at;'
      }
    ],
    exam: 'Design the metadata table for a sync service, say which column identifies a file, and write the query that records a file that has changed.',
    outcome: 'You can keep the facts about a file in the database and update them without creating a second row for the same path.'
  },
  'Data services · Permanent object keys': {
    goal: 'Store the permanent name of an object and mint a short-lived link on demand, so a file is never lost because a URL expired.',
    material: [
      {
        title: 'Why not a presigned URL in the database',
        body: 'A presigned URL carries its own permission and its own expiry, baked in when it was signed. Store one and it works until it expires, and then it stops working forever. That is fine for a download link you hand to a browser once, and wrong for a file you expect to be able to fetch again in a year. So the database keeps the permanent key, and the URL is minted when someone asks for it.',
        code: '-- Stored: the permanent name of the object\nINSERT INTO files (path, object_key) VALUES ($1, $2);\n\n-- NOT stored: a URL that will expire\nINSERT INTO files (path, object_key, url) VALUES ($1, $2, $3);  -- wrong'
      },
      {
        title: 'The permanent key',
        body: 'The key is the object\'s name inside the store. It is chosen by the server, and it never changes for the life of the object. A common shape is to derive it from the user and the path, so two users cannot collide and a file keeps its key when it is renamed. The key is what the store authenticates against, so it is part of the security boundary and not just an address.',
        code: '// Derived, so it is unique per user and stable per file\nkey = "users/" + userId + "/" + sha256(path).slice(0, 32)\n\n// The path may change; the key does not\npath: "notes/todo.md"   key: "users/42/a1b2c3..."'
      },
      {
        title: 'Minting a link on demand',
        body: 'When a client asks for a file, the server looks up the permanent key, signs a URL that is valid for a short time, and returns it. The window should be as short as the work needs and no longer. Five minutes is typical. The link then dies on its own, and nothing stored in the database ever does.',
        code: '// The server mints a link each time one is asked for\nconst key = await lookupKey(path);\nconst url = await store.sign(key, { expiresIn: 300 });\nres.json({ path, url });'
      },
      {
        title: 'Checking the request before minting',
        body: 'The permanent key never leaves the server, and it is never given to a client. The client sends a path; the server decides whether that client may have that path; only then does the server mint a link. Doing it in that order is what keeps the key from becoming the thing that leaks.',
        code: '// 1. Who is asking?\nconst user = authenticate(req);\n\n// 2. May they have it?\nconst file = await lookupByPath(user.id, req.path);\nif (!file) return res.status(404).end();\n\n// 3. Only now mint a link\nres.json({ url: await store.sign(file.object_key, { expiresIn: 300 }) });'
      }
    ],
    exam: 'Explain why a presigned URL is the wrong thing to store in a database, say what the permanent key should be, and write the order of checks a server goes through before minting a link.',
    outcome: 'You can store a permanent object key and hand out short-lived links, and you know why the key itself never reaches a client.'
  },
  'Data services · Watching for changes': {
    goal: 'Notice that a file changed without reading the whole directory, and send only what changed.',
    material: [
      {
        title: 'The watcher',
        body: 'A file watcher asks the operating system to tell it when something under a directory changes. Linux has inotify, macOS and Windows have their own equivalent, and Node exposes all of them behind one interface. The watcher reports the path and the kind of change, and nothing more: it does not read the file and it does not know what the change means.',
        code: 'import { watch } from "node:fs";\n\nwatch("./sync", { recursive: true }, (event, filename) => {\n  console.log(event, filename);   // "change" "notes.md"\n});'
      },
      {
        title: 'The events are not enough',
        body: 'An editor saves by writing a temporary file and renaming it over the original, which fires a rename and a change for a file the user never touched. Several writes in a row fire several events for one save. So a watcher is a hint, not an answer. The rule that makes it usable: when the watcher fires, re-read the file and hash it, and let the hash decide whether anything really changed.',
        code: 'watch(dir, { recursive: true }, async (event, filename) => {\n  await debounce(filename, 200);      // wait for the writes to settle\n  const hash = await hashFile(filename);\n  if (hash === knownHash(filename)) return;   // nothing really changed\n  await send(filename, hash);\n});'
      },
      {
        title: 'Hashing and collecting the metadata',
        body: 'When a file really has changed, the client hashes it and builds its metadata: the path, the size, the modification time and the hash. The hash is computed over the contents, so it is the same on every machine that has the same file. The size and the time are hints for the server; the hash is the fact.',
        code: 'const buffer = await readFile(path);\nconst hash = sha256(buffer);\n\nconst metadata = {\n  path,\n  size: buffer.length,\n  modified: (await stat(path)).mtime,\n  hash\n};'
      },
      {
        title: 'Only the changed files are sent',
        body: 'This is the point of keeping the tree. The client does not upload the directory; it uploads the files whose hash has changed. On a first sync that is everything, and after that it is the handful of files the user edited this morning. The unchanged files cost nothing, because their hashes already matched and the server never had to look at their contents.',
        code: '// After the watcher fires and the hash really changed\nconst changed = client.files.filter(f => f.hash !== serverHash(f.path));\n\n// Only these are uploaded\nfor (const file of changed) await upload(file);'
      }
    ],
    exam: 'Explain why a watcher event on its own cannot be trusted, and describe what the client does after the watcher fires that makes the change real.',
    outcome: 'You can watch a directory for changes and send only the files whose contents actually changed.'
  },
  'Data services · Comparing two trees': {
    goal: 'Find the files that differ between two devices by walking down from the root, instead of comparing every file.',
    material: [
      {
        title: 'The comparison, from the top',
        body: 'Two devices are in step when their root hashes are equal, and that is the only case where nothing has to be transferred. When the roots differ, the client asks the server for the children of the root, compares those hashes, and descends only into the pairs that differ. Each level costs a round trip, and the tree is shallow, so the number of round trips is small no matter how many files there are.',
        code: '// The client holds rootA, the server holds rootB\nif (rootA === rootB) return [];      // identical, nothing to do\n\nconst missing = [];\nwalk(clientNode, serverNode):\n  if (clientNode.hash === serverNode.hash) return;\n  if (clientNode.isLeaf) { missing.push(clientNode.path); return; }\n  for (const child of clientNode.children)\n    walk(child, serverChild(child.path));'
      },
      {
        title: 'Only the differing files are transferred',
        body: 'The walk stops as soon as a pair matches, so a branch that is identical is never expanded. What is left at the end is exactly the set of files that are on one device and not the other, or that differ between them. Those are the only files transferred, which is what makes the sync proportional to the change rather than to the size of the directory.',
        code: '// The walk produced exactly the differing files\n[\n  "notes/todo.md",      // changed on the client\n  "photos/new.jpg"       // exists only on the client\n]'
      },
      {
        title: 'A file that exists on one side only',
        body: 'A missing node is a difference in itself, and it is not hashed against anything. If the client has a file the server has never seen, the whole branch is missing, and the client sends those files without asking about them one at a time. If the server has a file the client has never seen, the server sends it down instead. The comparison decides who has what; the transfer moves it.',
        code: '// The client asks about a path it does not know\nGET /sync/file?path=photos/new.jpg\n\n// 404 means the server has never seen it, so the client uploads\n// 200 means the server has it, so the client downloads'
      },
      {
        title: 'When the roots match but the files do not',
        body: 'This should not happen: the root is a hash of everything under it. If the roots match and a file differs, then the hash function has collided or something has corrupted the tree. The practical response is to trust the tree and re-upload the odd file, and the useful lesson is that the tree is only as good as the hash function under it — which is why the hash function is part of the design and not an implementation detail.',
        code: '// Roots match: the trees agree\nif (rootA === rootB) {\n  // A file that still differs is a collision or a corrupt node.\n  // Re-hash it and, if it really changed, force it through.\n  const fresh = await hashFile(path);\n  if (fresh !== knownHash(path)) await upload(path, fresh);\n}'
      }
    ],
    exam: 'Describe how two devices find the files that differ by comparing their roots, and explain what happens when one device has a file the other has never seen.',
    outcome: 'You can compare two trees from the root and transfer only the files that actually differ.'
  },
  'Data services · Authentication': {
    goal: 'Know who is calling the API, and keep the password out of the database in a form that cannot be reversed.',
    material: [
      {
        title: 'Why the API needs to know',
        body: 'The API is reached over HTTP, and an HTTP request carries no proof of who sent it. Every rule in the system — which files you may read, which keys you may see, whose directory you may sync — needs an identity to apply to. So the first thing the server does is turn the request into a user, or refuse the request. Authentication is that step; authorisation is what it does with the answer.',
        code: '// The token says who. The rules say what they may do.\nconst user = verifyToken(req.headers.authorization);\nif (!user) return res.status(401).end();\n\nconst file = await lookupByPath(user.id, req.path);\nif (!file) return res.status(404).end();'
      },
      {
        title: 'The password is stored as a hash',
        body: 'A password hash is a one-way function with a salt built in. bcrypt, Argon2 and scrypt are all deliberately slow, because a slow hash is what makes guessing a stolen hash expensive. The salt is stored with the hash and is different for every user, so two users with the same password do not have the same hash and one rainbow table does not cover both. The point is that the database never holds the password.',
        code: 'import bcrypt from "bcryptjs";\n\nconst hash = await bcrypt.hash(password, 12);   // 12 rounds of work\n\n// The check is built into the comparison, so it is timing-safe\nconst ok = await bcrypt.compare(password, hash);'
      },
      {
        title: 'What a token carries',
        body: 'A JSON Web Token is a small JSON document, signed with a secret or a key. It carries the identity — who the user is, when the token was issued and when it expires — and nothing that should not be readable by the user who holds it. The signature is what makes it trustworthy: the server verifies it and knows nobody has edited the contents. A JWT is signed, not encrypted, so it must never carry a secret.',
        code: 'const token = jwt.sign(\n  { sub: user.id, email: user.email },\n  process.env.JWT_SECRET,\n  { expiresIn: "1h" }\n);\n\n// The server verifies the signature and the expiry\nconst payload = jwt.verify(token, process.env.JWT_SECRET);'
      },
      {
        title: 'The order of the checks',
        body: 'Verify the token first, because everything after it depends on who is calling. Then check what that user may do — the authorisation step — and only then touch any data. The password check belongs at the point of login, not on every request: after the first successful check the client holds a token and sends that instead of the password.',
        code: '// Login: the password is checked once\nPOST /login { email, password }\n  -> verify with bcrypt.compare\n  -> issue a token\n\n// Every later request: the token is checked, the password is not\nGET /sync\nAuthorization: Bearer <token>'
      }
    ],
    exam: 'Say how a password is stored so it cannot be reversed, what a JWT carries, and why the password is checked at login and not on every request.',
    outcome: 'You can authenticate an API call, keep passwords in a form that cannot be reversed, and know what a token carries.'
  }
};
