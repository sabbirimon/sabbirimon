/**
 * The SQL Lab chapters.
 *
 * The SQL path in three chapters: the two databases the exercises run
 * against, and the replication that keeps one of them available.
 *
 * Every chapter carries a goal, the study material with worked
 * examples, the exam instructions and the outcome, so the panel
 * above the rail teaches before the task is attempted.
 */

/** The course card the catalog shows for this track. */
export const SQL_COURSE = {
  name: 'The SQL Bench: Databases',
  level: 'Beginner to Intermediate',
  hours: 'About 40 hours',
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
    'Users, grants and the configuration files'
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
        'Install it and open it, then choose File > New Database Connection.',
        'Pick the PostgreSQL or MySQL driver and type in the host, the port and the database name.',
        'Test the connection with the Test Connection button before saving it.',
        'Open the SQL editor and run a query to see the grid of results.',
        'Right-click a table in the browser and choose "View Data" to see the rows that are really in it.'
      ],
      code: 'Host: localhost   Port: 5432\nDatabase: shop    User: postgres\n\nTest the connection first, then save it.'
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
        body: 'Before the client may talk to the server, the server checks a table of rules in pg_hba.conf. Each line says what kind of connection, which database, which user and which method. The method `peer` checks the operating system user matches, and `md5` asks for a password that is hashed.',
        code: 'local   all   postgres                peer\nlocal   all   all                     peer\nhost    all   all   127.0.0.1/32       md5\nhost    all   all   ::1/128              md5'
      },
      {
        title: 'Connecting and looking around',
        body: 'The `psql` client takes a user and, optionally, a database. Once inside, a few meta commands do the work: `\\l` lists databases, `\\dt` lists tables, `\\d` describes one table and `\\q` leaves. These are not SQL, they are psql commands, which is why they start with a backslash.',
        code: 'psql -U postgres\n\\l            list the databases\n\\dt           list the tables\n\\d customers  describe one table\n\\q            quit',
        video: {
          url: 'https://www.youtube.com/watch?v=FjxtntY5sO0',
          title: 'How to Join Tables in SQL',
          author: 'Maven Analytics',
          caption: 'The joins drawn out so you can see which rows on each side end up next to each other — the same picture the query planner works from.'
        }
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
        },
        video: {
          url: 'https://www.youtube.com/watch?v=BxAj3bl00-o',
          title: 'SQL Indexes, visually explained',
          author: 'Data with Baraa',
          caption: 'Why a column that is indexed is fast to look up and why the same column in a different order changes the answer.'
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
        code: 'Postgres:  WAL        pg_wal/000000010000000000000001\nMySQL:    binlog     mysql-bin.000001\n\nSHOW binary LOGS;\nSHOW REPLICA STATUS\\G',
        video: {
          url: 'https://www.youtube.com/watch?v=GAe5oB742dw',
          title: 'ACID properties in databases',
          author: 'ByteByteGo',
          caption: 'The four guarantees a transaction makes, which is the contract the WAL and the standby are there to keep.'
        }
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
      }
    ],
    exam: 'Explain what a standby is for, name the three replication levels, and show the command that points a standby at its primary.',
    outcome: 'You can set up a standby, and you can tell from the status output whether the copy is healthy and caught up.'
  }
};
