/**
 * The extra SQL Lab exercises.
 *
 * The first SQL pass had three chapters and twenty-three exercises. The
 * deeper course has nine chapters, and the four new ones need exercises
 * of their own: the query language, the joins, the aggregation and the
 * transactions.
 *
 * The exercises are written as SQL scripts because that is what the
 * learner actually types. The checker reads the language-agnostic rules,
 * so a rule asks for a word or a pattern rather than a tag.
 *
 * Run: node scripts/sql-exercises-deep.mjs [--dry]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const docs = path.join(here, '..', 'docs');

/**
 * The exercises to add.
 *
 * Each entry carries the chapter it belongs to, the file it is written
 * to, and the rules the checker uses. The `says` text turns each rule
 * into a sentence, so the feedback says what is missing rather than
 * showing the rule.
 */
const EXERCISES = [
  /* -- the query language ------------------------------------------- */
  {
    id: 'sql-001-clause-order-and-filters',
    chapter: 'Queries and filters',
    language: 'sql',
    xp: 20,
    title: 'Filter a table with WHERE, IN and BETWEEN',
    brief: 'A query asks for the columns, names the table, filters the rows with WHERE, sorts them with ORDER BY and takes only as many as are asked for with LIMIT. The clauses always come in that order, and the filter is where most of the work is done.\n\nWrite a query that returns the customers from one country that were created this year, sorted by name, showing only the name, the country and the date it was created.',
    code: 'SELECT name, country, created_at\nFROM customers\nWHERE country IN (\'BD\', \'SG\')\n  AND created_at BETWEEN \'2026-01-01\' AND \'2026-12-31\'\nORDER BY name ASC\nLIMIT 20;',
    mustContain: ['SELECT', 'FROM', 'WHERE', 'ORDER BY', 'LIMIT'],
    mustMatch: ['SELECT\\s+[\\s\\S]*?FROM', 'WHERE\\s+country\\s+IN', 'ORDER\\s+BY\\s+name', 'LIMIT\\s+\\d+'],
    says: {
      'SELECT\\s+[\\s\\S]*?FROM': 'a SELECT ... FROM query',
      'WHERE\\s+country\\s+IN': 'a WHERE clause that filters with IN',
      'ORDER\\s+BY\\s+name': 'an ORDER BY on the name column',
      'LIMIT\\s+\\d+': 'a LIMIT with a count'
    }
  },
  {
    id: 'sql-002-like-patterns-and-null',
    chapter: 'Queries and filters',
    language: 'sql',
    xp: 20,
    title: 'Match a pattern and find the missing values',
    brief: 'LIKE matches a string against a pattern, where % stands for any number of characters and _ stands for exactly one. A column with no value holds NULL, and NULL is never equal to anything, so the only correct test for it is IS NULL.\n\nWrite a query that finds every product whose name contains "shirt", and a second that finds every order that has no discount recorded.',
    code: 'SELECT * FROM products WHERE name LIKE \'%shirt%\';\n\nSELECT * FROM orders WHERE discount IS NULL;',
    mustContain: ['SELECT', 'LIKE', 'IS NULL'],
    mustMatch: ['LIKE\\s+\'%.*%', 'IS\\s+NULL'],
    says: {
      'LIKE\\s+\'%.*%': 'a LIKE pattern with the % wildcard',
      'IS\\s+NULL': 'an IS NULL test'
    }
  },
  {
    id: 'sql-003-aliases-and-computed-columns',
    chapter: 'Queries and filters',
    language: 'sql',
    xp: 20,
    title: 'Compute a column and give it a name',
    brief: 'Anything you can calculate can be selected, and AS gives the result a name. The name may then be used in ORDER BY and in GROUP BY, but not in WHERE, because the filter runs before the output names exist.\n\nWrite a query that lists each order with a computed column for the line total, named line_total, sorted by that column from the largest down.',
    code: 'SELECT\n  id,\n  quantity * unit_price AS line_total\nFROM order_item\nORDER BY line_total DESC\nLIMIT 10;',
    mustContain: ['SELECT', 'AS', 'ORDER BY'],
    mustMatch: ['AS\\s+line_total', 'ORDER\\s+BY\\s+line_total'],
    says: {
      'AS\\s+line_total': 'an alias named line_total',
      'ORDER\\s+BY\\s+line_total': 'an ORDER BY that sorts on the alias'
    }
  },

  /* -- the joins ---------------------------------------------------- */
  {
    id: 'sql-004-inner-and-left-join',
    chapter: 'Joins',
    language: 'sql',
    xp: 25,
    title: 'Join two tables on a foreign key',
    brief: 'A join lines two tables up side by side where a column in one equals a column in the other. The usual link is a foreign key. An INNER JOIN keeps only the rows that match on both sides; a LEFT JOIN keeps every row of the left table and fills the right side with NULL where there is no match.\n\nWrite a query that lists every customer with the total they have spent, including the customers who have never ordered.',
    code: 'SELECT c.name, SUM(o.total) AS spent\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.name\nORDER BY spent DESC;',
    mustContain: ['LEFT JOIN', 'ON', 'GROUP BY'],
    mustMatch: ['LEFT\\s+JOIN\\s+\\w+(?:\\s+\\w+)?\\s+ON\\s+', 'GROUP\\s+BY\\s+c\\.name'],
    says: {
      'LEFT\\s+JOIN\\s+\\w+(?:\\s+\\w+)?\\s+ON\\s+': 'a LEFT JOIN with an ON condition',
      'GROUP\\s+BY\\s+c\\.name': 'a GROUP BY on the customer name'
    }
  },
  {
    id: 'sql-005-join-three-tables',
    chapter: 'Joins',
    language: 'sql',
    xp: 25,
    title: 'Join three tables together',
    brief: 'A join is written one at a time, and each one adds a table to the result. When three tables are involved the condition is usually spread across two ON clauses, and the first join pairs the rows while the second pairs the result.\n\nWrite a query that lists the name of each customer, the total of their order and the name of the product they bought, showing only the shirts.',
    code: 'SELECT c.name, o.total, p.name AS product\nFROM customers c\nJOIN orders o       ON o.customer_id = c.id\nJOIN order_items oi ON oi.order_id = o.id\nJOIN products p     ON p.id = oi.product_id\nWHERE p.category = \'shirts\';',
    mustContain: ['JOIN', 'ON'],
    mustMatch: ['JOIN\\s+orders\\b', 'JOIN\\s+products\\b', 'WHERE\\s+p\\.category'],
    says: {
      'JOIN\\s+orders\\b': 'a join to the orders table',
      'JOIN\\s+products\\b': 'a join to the products table',
      'WHERE\\s+p\\.category': 'a filter on the product category'
    }
  },
  {
    id: 'sql-006-filter-on-the-right-table',
    chapter: 'Joins',
    language: 'sql',
    xp: 30,
    title: 'Keep the outer join when you filter',
    brief: 'A WHERE clause on a joined table quietly turns an outer join into an inner one, because the rows with no match hold NULL there and NULL fails the comparison. To keep the outer behaviour and still filter, the test belongs in the ON clause, where it decides which rows match instead of which rows survive.\n\nWrite a query that lists every customer and their order count, where only orders over 100 are counted and a customer with none still appears.',
    code: 'SELECT c.name, COUNT(o.id) AS order_count\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id AND o.total > 100\nGROUP BY c.name\nORDER BY order_count DESC;',
    mustContain: ['LEFT JOIN', 'AND', 'COUNT'],
    mustMatch: ['LEFT\\s+JOIN\\s+\\w+(?:\\s+\\w+)?\\s+ON\\s+[\\s\\S]*?AND\\s+o\\.total\\s*>', 'COUNT\\(o\\.id\\)'],
    says: {
      'LEFT\\s+JOIN\\s+\\w+(?:\\s+\\w+)?\\s+ON\\s+[\\s\\S]*?AND\\s+o\\.total\\s*>': 'the filter inside the ON clause, not in a WHERE',
      'COUNT\\(o\\.id\\)': 'a COUNT of the joined order id'
    }
  },

  /* -- the aggregation ---------------------------------------------- */
  {
    id: 'sql-007-group-by-and-having',
    chapter: 'Aggregation',
    language: 'sql',
    xp: 25,
    title: 'Group the rows and filter the groups',
    brief: 'GROUP BY splits the rows into groups and the aggregate runs once per group. WHERE filters rows before the grouping; HAVING filters the groups afterwards, which is why a HAVING clause almost always holds an aggregate.\n\nWrite a query that totals each customer\'s spending, keeps only the customers with three or more orders, and reports the order count and the revenue.',
    code: 'SELECT c.name, COUNT(*) AS orders, SUM(o.total) AS revenue\nFROM customers c\nJOIN orders o ON o.customer_id = c.id\nGROUP BY c.name\nHAVING COUNT(*) >= 3\nORDER BY revenue DESC;',
    mustContain: ['GROUP BY', 'HAVING', 'COUNT', 'SUM'],
    mustMatch: ['GROUP\\s+BY\\s+c\\.name', 'HAVING\\s+COUNT\\(\\*\\)\\s*>=', 'ORDER\\s+BY\\s+revenue'],
    says: {
      'GROUP\\s+BY\\s+c\\.name': 'a GROUP BY on the customer name',
      'HAVING\\s+COUNT\\(\\*\\)\\s*>=': 'a HAVING clause that counts the rows',
      'ORDER\\s+BY\\s+revenue': 'an ORDER BY on the revenue'
    }
  },
  {
    id: 'sql-008-count-distinct-after-a-join',
    chapter: 'Aggregation',
    language: 'sql',
    xp: 25,
    title: 'Count the things, not the joined rows',
    brief: 'A join that fans out rows changes what COUNT counts. One customer with five orders is five joined rows, so COUNT(*) says five and COUNT(DISTINCT o.id) says one. Whenever a join can multiply rows, the count that means how many things needs the DISTINCT.\n\nWrite a query that counts how many distinct orders each customer has placed, ignoring the customers with none.',
    code: 'SELECT c.name, COUNT(DISTINCT o.id) AS order_count\nFROM customers c\nJOIN orders o ON o.customer_id = c.id\nGROUP BY c.name\nORDER BY order_count DESC;',
    mustContain: ['COUNT', 'DISTINCT', 'GROUP BY'],
    mustMatch: ['COUNT\\(DISTINCT\\s+o\\.id\\)', 'GROUP\\s+BY\\s+c\\.name'],
    says: {
      'COUNT\\(DISTINCT\\s+o\\.id\\)': 'a COUNT DISTINCT over the order id',
      'GROUP\\s+BY\\s+c\\.name': 'a GROUP BY on the customer name'
    }
  },
  {
    id: 'sql-009-case-inside-an-aggregate',
    chapter: 'Aggregation',
    language: 'sql',
    xp: 30,
    title: 'Split a total by status with CASE',
    brief: 'CASE returns a value for each row, and the result can be handed to an aggregate. It lets one pass over the table produce several figures at once, instead of running several queries and joining the answers together afterwards.\n\nWrite one query that returns the revenue of the paid orders and the revenue of the refunded orders, as two columns.',
    code: 'SELECT\n  SUM(CASE WHEN status = \'paid\' THEN total ELSE 0 END) AS paid_revenue,\n  SUM(CASE WHEN status = \'refunded\' THEN total ELSE 0 END) AS refunded_revenue\nFROM orders;',
    mustContain: ['CASE', 'WHEN', 'SUM'],
    mustMatch: ['SUM\\(CASE\\s+WHEN\\s+status\\s*=\\s*\'paid\'', 'SUM\\(CASE\\s+WHEN\\s+status\\s*=\\s*\'refunded\''],
    says: {
      'SUM\\(CASE\\s+WHEN\\s+status\\s*=\\s*\'paid\'': 'a SUM over a CASE for the paid orders',
      'SUM\\(CASE\\s+WHEN\\s+status\\s*=\\s*\'refunded\'': 'a SUM over a CASE for the refunded orders'
    }
  },

  /* -- the subqueries and the CTEs ---------------------------------- */
  {
    id: 'sql-017-subquery-and-exists',
    chapter: 'Subqueries, CTEs and views',
    language: 'sql',
    xp: 30,
    title: 'Find the rows with no match using NOT EXISTS',
    brief: 'A subquery is a SELECT in parentheses that runs first. EXISTS is a boolean: it is true when the subquery returns at least one row, and it stops at the first match. NOT EXISTS finds the rows with no match at all, which is how you find the customers who have never ordered without counting or listing the orders.\n\nWrite the query that finds the customers who have never placed an order, using NOT EXISTS.',
    code: 'SELECT c.name\nFROM customers c\nWHERE NOT EXISTS (\n  SELECT 1 FROM orders o WHERE o.customer_id = c.id\n);',
    mustContain: ['SELECT', 'NOT EXISTS', 'FROM'],
    mustMatch: ['WHERE\\s+NOT\\s+EXISTS\\s*\\(', 'FROM\\s+orders\\s+o\\s+WHERE\\s+o\\.customer_id\\s*=\\s*c\\.id'],
    says: {
      'WHERE\\s+NOT\\s+EXISTS\\s*\\(': 'a NOT EXISTS test',
      'FROM\\s+orders\\s+o\\s+WHERE\\s+o\\.customer_id\\s*=\\s*c\\.id': 'the subquery that looks for an order'
    }
  },
  {
    id: 'sql-018-cte-and-recursive-cte',
    chapter: 'Subqueries, CTEs and views',
    language: 'sql',
    xp: 35,
    title: 'Name a query with a CTE and walk a tree with a recursive one',
    brief: 'A common table expression is a query given a name with WITH, and it is then used like a table. The recursive form has two parts: the anchor, which is the starting row, and the recursive part, which refers back to the CTE itself. It is how a hierarchy is walked.\n\nWrite the recursive query that lists every category in a category tree, with the depth of each one below the top level.',
    code: 'WITH RECURSIVE tree AS (\n  SELECT id, name, parent_id, 1 AS depth\n  FROM categories\n  WHERE parent_id IS NULL\n  UNION ALL\n  SELECT c.id, c.name, c.parent_id, t.depth + 1\n  FROM categories c\n  JOIN tree t ON c.parent_id = t.id\n)\nSELECT * FROM tree ORDER BY depth, name;',
    mustContain: ['WITH RECURSIVE', 'UNION ALL', 'JOIN'],
    mustMatch: ['WITH\\s+RECURSIVE\\s+tree\\s+AS', 'WHERE\\s+parent_id\\s+IS\\s+NULL', 'JOIN\\s+tree\\s+t\\s+ON\\s+c\\.parent_id\\s*=\\s*t\\.id'],
    says: {
      'WITH\\s+RECURSIVE\\s+tree\\s+AS': 'the recursive CTE named tree',
      'WHERE\\s+parent_id\\s+IS\\s+NULL': 'the anchor, the top level',
      'JOIN\\s+tree\\s+t\\s+ON\\s+c\\.parent_id\\s*=\\s*t\\.id': 'the recursive part that joins the tree to itself'
    }
  },
  {
    id: 'sql-019-view-and-materialised-view',
    chapter: 'Subqueries, CTEs and views',
    language: 'sql',
    xp: 30,
    title: 'Store a query as a view',
    brief: 'A view stores a query and returns its rows whenever it is asked. A normal view is expanded into the outer query each time, so it is a naming device and not a performance one. A materialised view stores the result on disk and has to be refreshed, which makes it fast to read and stale until you refresh it.\n\nWrite a view of the active customers, and then a materialised view of the revenue per month, with the statement that refreshes it.',
    code: 'CREATE VIEW active_customers AS\nSELECT id, name, email FROM customers WHERE deleted_at IS NULL;\n\nCREATE MATERIALIZED VIEW monthly_revenue AS\nSELECT date_trunc(\'month\', placed_at) AS month, SUM(total) AS revenue\nFROM orders GROUP BY 1;\n\nREFRESH MATERIALIZED VIEW monthly_revenue;',
    mustContain: ['CREATE VIEW', 'MATERIALIZED VIEW', 'REFRESH'],
    mustMatch: ['CREATE\\s+VIEW\\s+\\w+\\s+AS', 'CREATE\\s+MATERIALIZED\\s+VIEW\\s+\\w+\\s+AS', 'REFRESH\\s+MATERIALIZED\\s+VIEW\\s+\\w+'],
    says: {
      'CREATE\\s+VIEW\\s+\\w+\\s+AS': 'the view',
      'CREATE\\s+MATERIALIZED\\s+VIEW\\s+\\w+\\s+AS': 'the materialised view',
      'REFRESH\\s+MATERIALIZED\\s+VIEW\\s+\\w+': 'the refresh of the materialised view'
    }
  },

  /* -- the transactions --------------------------------------------- */
  {
    id: 'sql-010-transaction-with-commit-and-rollback',
    chapter: 'Transactions and locking',
    language: 'sql',
    xp: 30,
    title: 'Move money inside a transaction',
    brief: 'A transaction is a group of statements the database treats as one unit. BEGIN opens it, COMMIT makes it permanent and ROLLBACK undoes it. A transfer is the classic example, because taking the money from one account and giving it to another must either happen or not happen at all.\n\nWrite the transaction that moves 100 from account 1 to account 2, and rolls it back if the second update fails.',
    code: 'BEGIN;\n  UPDATE account SET balance = balance - 100 WHERE id = 1;\n  UPDATE account SET balance = balance + 100 WHERE id = 2;\nCOMMIT;\n\n-- If either update fails, undo the whole thing\nROLLBACK;',
    mustContain: ['BEGIN', 'COMMIT', 'ROLLBACK', 'UPDATE'],
    mustMatch: ['UPDATE\\s+account\\s+SET\\s+balance\\s*=\\s*balance\\s*-\\s*100', 'UPDATE\\s+account\\s+SET\\s+balance\\s*=\\s*balance\\s*\\+\\s*100'],
    says: {
      'UPDATE\\s+account\\s+SET\\s+balance\\s*=\\s*balance\\s*-\\s*100': 'the update that takes the money away',
      'UPDATE\\s+account\\s+SET\\s+balance\\s*=\\s*balance\\s*\\+\\s*100': 'the update that gives the money back'
    }
  },
  {
    id: 'sql-011-isolation-levels',
    chapter: 'Transactions and locking',
    language: 'sql',
    xp: 30,
    title: 'Set the isolation level of a transaction',
    brief: 'Isolation is how much of another transaction a query may see. READ COMMITTED sees only committed data and is the Postgres default. REPEATABLE READ keeps one snapshot for the whole transaction, so the same query gives the same answer twice. SERIALIZABLE makes transactions behave as if they ran one after another, and the database aborts one of them if it cannot guarantee that.\n\nWrite the transaction that runs at the REPEATABLE READ level and counts the large orders twice to show the count does not change.',
    code: 'BEGIN ISOLATION LEVEL REPEATABLE READ;\n  SELECT COUNT(*) FROM orders WHERE total > 100;\n  -- nobody can change the result underneath us\n  SELECT COUNT(*) FROM orders WHERE total > 100;\nCOMMIT;',
    mustContain: ['BEGIN', 'ISOLATION LEVEL', 'COMMIT'],
    mustMatch: ['BEGIN\\s+ISOLATION\\s+LEVEL\\s+REPEATABLE\\s+READ', 'SELECT\\s+COUNT\\(\\*\\)\\s+FROM\\s+orders'],
    says: {
      'BEGIN\\s+ISOLATION\\s+LEVEL\\s+REPEATABLE\\s+READ': 'a BEGIN that sets the isolation level',
      'SELECT\\s+COUNT\\(\\*\\)\\s+FROM\\s+orders': 'the count that runs twice'
    }
  },
  {
    id: 'sql-012-row-locking-and-deadlock',
    chapter: 'Transactions and locking',
    language: 'sql',
    xp: 35,
    title: 'Lock a row and avoid the deadlock',
    brief: 'SELECT ... FOR UPDATE locks the rows it reads so nobody may change them until the transaction ends. FOR SHARE locks them only against a change, so many readers may hold it. Two transactions each waiting for a lock the other holds is a deadlock, and the way to avoid causing one is to take the locks in the same order every time.\n\nWrite the transaction that locks account 1 and then account 2, with FOR UPDATE, so that a second transaction taking the same locks waits rather than deadlocking.',
    code: 'BEGIN;\n  SELECT * FROM account WHERE id = 1 FOR UPDATE;\n  SELECT * FROM account WHERE id = 2 FOR UPDATE;\n  UPDATE account SET balance = balance - 100 WHERE id = 1;\nCOMMIT;',
    mustContain: ['BEGIN', 'COMMIT', 'FOR UPDATE'],
    mustMatch: ['WHERE\\s+id\\s*=\\s*1\\s+FOR\\s+UPDATE', 'WHERE\\s+id\\s*=\\s*2\\s+FOR\\s+UPDATE'],
    says: {
      'WHERE\\s+id\\s*=\\s*1\\s+FOR\\s+UPDATE': 'the first row lock, on account 1',
      'WHERE\\s+id\\s*=\\s*2\\s+FOR\\s+UPDATE': 'the second row lock, on account 2'
    }
  },

  /* -- the schema design -------------------------------------------- */
  {
    id: 'sql-013-schema-with-constraints',
    chapter: 'Schema design',
    language: 'sql',
    xp: 30,
    title: 'Build a table whose constraints keep the data clean',
    brief: 'The constraints on a table are what stop bad data arriving, and the database enforces them whatever the application does. NOT NULL says a value must be there, UNIQUE says it cannot repeat, CHECK says it must satisfy a rule and REFERENCES says it must point at a real row.\n\nWrite the CREATE TABLE for order_item with a primary key, a foreign key to orders, a quantity that must be positive and a unique pair of order and product.',
    code: 'CREATE TABLE order_item (\n  id         SERIAL PRIMARY KEY,\n  order_id   INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,\n  product_id INTEGER NOT NULL REFERENCES products(id),\n  quantity   INTEGER NOT NULL CHECK (quantity > 0),\n  unit_price NUMERIC(10,2) NOT NULL,\n  UNIQUE (order_id, product_id)\n);',
    mustContain: ['CREATE TABLE', 'PRIMARY KEY', 'REFERENCES', 'CHECK', 'UNIQUE'],
    mustMatch: ['order_id\\s+INTEGER\\s+NOT\\s+NULL\\s+REFERENCES\\s+orders', 'quantity\\s+INTEGER\\s+NOT\\s+NULL\\s+CHECK\\s*\\(\\s*quantity\\s*>\\s*0'],
    says: {
      'order_id\\s+INTEGER\\s+NOT\\s+NULL\\s+REFERENCES\\s+orders': 'the foreign key to the orders table',
      'quantity\\s+INTEGER\\s+NOT\\s+NULL\\s+CHECK\\s*\\(\\s*quantity\\s*>\\s*0': 'a CHECK that the quantity is positive'
    }
  },
  {
    id: 'sql-014-alter-a-table-safely',
    chapter: 'Schema design',
    language: 'sql',
    xp: 30,
    title: 'Change a table that already holds data',
    brief: 'A table that already holds rows cannot always be changed in one step. Adding a NOT NULL column needs a default or a second statement, and changing a type may need a new column and a copy. The rule is that the migration must work against the data that is already there, not against an empty table.\n\nWrite the statements that add a created_at timestamp column that is not null and defaults to now, then add a unique constraint on the sku column.',
    code: 'ALTER TABLE products\n  ADD COLUMN created_at TIMESTAMPTZ NOT NULL DEFAULT now();\n\nALTER TABLE products\n  ADD CONSTRAINT products_sku_unique UNIQUE (sku);',
    mustContain: ['ALTER TABLE', 'ADD COLUMN', 'NOT NULL', 'DEFAULT', 'UNIQUE'],
    mustMatch: ['ADD\\s+COLUMN\\s+created_at\\s+TIMESTAMPTZ\\s+NOT\\s+NULL\\s+DEFAULT\\s+now\\(\\)', 'ADD\\s+CONSTRAINT\\s+\\w+\\s+UNIQUE\\s*\\(\\s*sku\\s*\\)'],
    says: {
      'ADD\\s+COLUMN\\s+created_at\\s+TIMESTAMPTZ\\s+NOT\\s+NULL\\s+DEFAULT\\s+now\\(\\)': 'the new column, not null, defaulting to now',
      'ADD\\s+CONSTRAINT\\s+\\w+\\s+UNIQUE\\s*\\(\\s*sku\\s*\\)': 'the named unique constraint on the sku'
    }
  },

  /* -- the plan ------------------------------------------------------ */
  {
    id: 'sql-015-read-the-query-plan',
    chapter: 'Performance and the plan',
    language: 'sql',
    xp: 30,
    title: 'Read the plan of a slow query',
    brief: 'Before you change anything, ask the database what it did. EXPLAIN shows the plan it intends and EXPLAIN ANALYZE shows the plan it actually ran, with the real time and the real number of rows at each step. Each line is a step, the indented lines under it are the children it pulled from, and the order of the lines is the order the rows flow.\n\nWrite the EXPLAIN ANALYZE for a query that reads the orders of one customer, and then the index that would let the database find those rows without reading the whole table.',
    code: 'EXPLAIN ANALYZE\nSELECT * FROM orders WHERE customer_id = 42;\n\nCREATE INDEX orders_customer_idx ON orders (customer_id);',
    mustContain: ['EXPLAIN ANALYZE', 'CREATE INDEX', 'SELECT'],
    mustMatch: ['EXPLAIN\\s+ANALYZE', 'CREATE\\s+INDEX\\s+\\w+\\s+ON\\s+orders\\s*\\(\\s*customer_id\\s*\\)'],
    says: {
      'EXPLAIN\\s+ANALYZE': 'the EXPLAIN ANALYZE that runs the query',
      'CREATE\\s+INDEX\\s+\\w+\\s+ON\\s+orders\\s*\\(\\s*customer_id\\s*\\)': 'the index on the customer id'
    }
  },
  {
    id: 'sql-016-composite-index-order',
    chapter: 'Performance and the plan',
    language: 'sql',
    xp: 35,
    title: 'Build a composite index and know its order',
    brief: 'A composite index on (a, b) is sorted by a and then by b within each a. It can be used for a query on a alone, on a and b, or on a with b in order, but never for b alone. The leftmost column decides whether the index is usable at all.\n\nWrite the composite index on the customer and the date, and then a query that uses it: the customer, and only their orders from this year, newest first.',
    code: 'CREATE INDEX orders_customer_date_idx ON orders (customer_id, placed_at DESC);\n\nSELECT id, total, placed_at\nFROM orders\nWHERE customer_id = 42\n  AND placed_at >= \'2026-01-01\'\nORDER BY placed_at DESC;',
    mustContain: ['CREATE INDEX', 'ORDER BY', 'WHERE'],
    mustMatch: ['CREATE\\s+INDEX\\s+\\w+\\s+ON\\s+orders\\s*\\(\\s*customer_id\\s*,\\s*placed_at', 'WHERE\\s+customer_id\\s*=\\s*42'],
    says: {
      'CREATE\\s+INDEX\\s+\\w+\\s+ON\\s+orders\\s*\\(\\s*customer_id\\s*,\\s*placed_at': 'the composite index, customer first',
      'WHERE\\s+customer_id\\s*=\\s*42': 'the filter on the leftmost column'
    }
  }
];

/**
 * Build the exercise record the curriculum reads.
 *
 * The starter is a comment block naming the task, so the learner opens
 * the exercise and sees what is expected without being handed the answer.
 */
function toEntry(spec) {
  const starter = `# ${spec.title}\n# Write the commands that complete this lab.\n\n`;
  const entry = {
    id: spec.id,
    language: spec.language,
    chapter: spec.chapter,
    xp: spec.xp,
    brief: spec.brief,
    starter: { html: '', css: '', js: starter },
    mustContain: spec.mustContain,
    mustMatch: spec.mustMatch,
    origin: 'Written for the SQL Bench course',
    source: 'imon-sql#course-exercises',
    says: spec.says,
    title: spec.title
  };
  // The solution is the reference answer. It is shown to nobody in the
  // lab, but it is what the notes panel reads.
  entry.solution = spec.code;
  return entry;
}

const dry = process.argv.includes('--dry');
const file = path.join(docs, 'data', 'lab-track-sql.json');
const payload = JSON.parse(fs.readFileSync(file, 'utf8'));

const known = new Set(payload.exercises.map(exercise => exercise.id));
const added = [];

for (const spec of EXERCISES) {
  if (known.has(spec.id)) {
    console.log(`skipped ${spec.id} (already there)`);
    continue;
  }
  added.push(toEntry(spec));
}

if (!dry && added.length) {
  payload.exercises = [...payload.exercises, ...added];
  fs.writeFileSync(file, JSON.stringify(payload, null, 2) + '\n', 'utf8');
}

console.log(`${dry ? 'would add' : 'added'} ${added.length} exercises`);
for (const entry of added) console.log(`  ${entry.chapter} :: ${entry.id}`);
