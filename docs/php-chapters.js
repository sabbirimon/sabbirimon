/**
 * The PHP Lab chapters.
 *
 * The PHP path in eleven chapters, from the syntax through the arrays,
 * the functions and the superglobals, to the sessions, the files, the
 * databases and the classes.
 *
 * Every chapter carries a goal, the study material with worked
 * examples, the exam instructions and the outcome, so the panel
 * above the rail teaches before the task is attempted.
 */

/** The course card the catalog shows for this track. */
export const PHP_COURSE = {
  name: 'The PHP Bench: Server-Side Web',
  level: 'Beginner to Intermediate',
  hours: 'About 40 hours',
  free: true,
  topics: [
    'The syntax and how PHP runs',
    'Control flow and loops',
    'Arrays, both kinds',
    'Functions, arguments and return values',
    'The superglobals and the request',
    'Sessions and cookies',
    'Files, uploads and directories',
    'JSON and dates',
    'Talking to a database with PDO',
    'Classes, inheritance and interfaces',
    'Composer and the autoloader'
  ],
  outcome: 'Write server-side PHP that reads a request, does the work, and talks to a database safely.',
  needs: 'No prior PHP experience needed. PHP is free, and the built-in development server is enough for the whole course.',
  tools: [
    {
      name: 'PHP',
      purpose: 'The language and its runtime. The manual on php.net is the reference for every function, and the built-in server is all you need for local work.',
      download: 'https://www.php.net/downloads/',
      linkText: 'Free from php.net',
      tutorial: [
        'Install PHP, or use Docker with the official image if you would rather not install it.',
        'Check it works with "php -v", which prints the version and the build.',
        'See the loaded modules with "php -m" — this is how you know whether PDO or SQLite is available.',
        'Start a server with "php -S localhost:8000" from the folder holding your files.',
        'Write a file with <?php echo "hello"; ?> and open it in the browser.'
      ],
      code: 'php -v           the version\nphp -m           the loaded modules\nphp -S localhost:8000   the development server\n\n<?php\necho "hello";'
    },
    {
      name: 'Composer',
      purpose: 'The package manager for PHP. It installs the libraries, writes the autoloader and records the dependencies so another machine can install exactly the same set.',
      download: 'https://getcomposer.org/download/',
      linkText: 'Get it from getcomposer.org',
      tutorial: [
        'Download the installer and run it with "php composer-setup.php" from a folder in your project.',
        'Check it with "composer --version".',
        'Run "composer require vendor/package" to add a dependency and update the lock file.',
        'Run "composer install" on another machine to install exactly what composer.lock says.',
        'The autoloader lives at vendor/autoload.php and every entry point starts by requiring it.'
      ],
      code: 'composer require vlucas/phpdotenv\ncomposer install        # from composer.lock\n\n// index.php\nrequire __DIR__ . "/vendor/autoload.php";'
    },
    {
      name: 'MySQL',
      purpose: 'The database behind most PHP applications. PHP talks to it with PDO, which is the driver you should be using because it supports prepared statements.',
      download: 'https://dev.mysql.com/downloads/mysql/',
      linkText: 'Free from dev.mysql.com',
      tutorial: [
        'Install the MySQL server and start it.',
        'Connect with "mysql -u root -p" and create the database with "CREATE DATABASE shop;".',
        'Check which PHP drivers are installed with "php -m | grep pdo".',
        'Test a connection from PHP with a short script that catches the PDOException.',
        'Use "mysql -u root -p -e \\"USE shop; SHOW TABLES;\\"" to look at the tables.'
      ],
      code: '<?php\ntry {\n  $pdo = new PDO("mysql:host=127.0.0.1;dbname=shop", "root", "secret");\n  echo "connected";\n} catch (PDOException $e) {\n  echo $e->getMessage();\n}'
    }
  ]
};

/** The chapter material, keyed by the chapter name the track shows. */
export const PHP_CHAPTERS = {
  'PHP · Basics': {
    goal: 'Write a PHP file, mix it with HTML and see how it runs.',
    material: [
      {
        title: 'PHP runs on the server',
        body: 'A PHP file is sent to the server, the server runs it and sends the result to the browser. The browser never sees the PHP itself. The whole language is inside `<?php ?>` tags, and outside them the file is plain HTML that is passed through untouched.',
        code: '<!DOCTYPE html>\n<html>\n<body>\n  <?php echo "Hello from the server"; ?>\n</body>\n</html>\n\n// outside the tags it is literal output',
        chart: {
          kind: 'line',
          title: 'The round trip of a page request',
          caption: 'The request goes to the server, the script runs, and the response comes back. Nothing the browser draws is drawn by the script.',
          data: [
            { label: 'Request', value: 1, group: 'ms', color: '#65b2ff' },
            { label: 'PHP runs', value: 12, group: 'ms', color: '#65b2ff' },
            { label: 'Database', value: 8, group: 'ms', color: '#65b2ff' },
            { label: 'Response', value: 2, group: 'ms', color: '#65b2ff' }
          ]
        }
      },
      {
        title: 'Statements and the semicolon',
        body: 'Every statement ends with a semicolon, and a statement is an instruction. The `echo` keyword prints a value, and `print` does much the same thing. Everything after a `//` to the end of the line is a comment, and `/* ... */` comments out a block.',
        code: '<?php\n$name = "Sabbir";\n$age = 29;\n\necho "Hello, " . $name . "!";\nprint "You are " . $age . "\\n";\n\n// a line comment\n/* a block\n   comment */'
      },
      {
        title: 'Variables',
        body: 'A variable is a name for a value, and it always starts with a dollar sign. PHP does not need a type when you create one: the type is decided by the value you give it. A variable name is letters, digits and underscores, and it cannot start with a digit.',
        code: '<?php\n$name = "Sabbir";     // string\n$age = 29;            // int\n$score = 9.5;         // float\n$active = true;       // bool\n$items = [];          // array\n$nothing = null;      // null\n\necho $name;'
      },
      {
        title: 'The operators',
        body: 'The arithmetic operators are the ones you expect. The string operator is a dot, which joins two strings. The comparison operators come in pairs: `==` compares the value and `===` compares the value and the type, and the strict one is almost always the one you want.',
        code: '"Hello" . " " . "world"     ->  Hello world\n10 + 5 * 2                     ->  20\n(10 + 5) * 2                 ->  30\n10 % 3                         ->  1\n2 ** 10                        ->  1024\n\n"1" == 1        true\n"1" === 1       false'
      },
      {
        title: 'How PHP decides what to run',
        body: 'By default PHP runs a file and sends everything it printed. The `<?php` tag opens the code, and closing it with `?>` switches back to HTML. Inside the tags, a closing tag is optional and is often left out, because a stray newline after `?>` is printed to the browser.',
        code: '<?php\n// no closing tag needed here\n?>\n<p>This is HTML again</p>\n<?php\n// a closing tag followed by a newline prints that newline\necho "done";'
      },
      {
        title: 'The built-in server',
        body: 'The built-in server is for development only, and it is enough for the whole course. It serves the folder you start it in, and the router argument lets you send everything to one front controller, which is how a real application is put together.',
        code: 'php -S localhost:8000\nphp -S localhost:8000 -t public\nphp -S localhost:8000 public/index.php   # a front controller\n\n# check the version and the modules:\nphp -v\nphp -m'
      }
    ],
    exam: 'Write a PHP file that prints a greeting inside HTML, declare three variables of different types and explain the difference between == and ===.',
    outcome: 'You can write a PHP file, run it on the built-in server and read the output.'
  },
  'PHP · Control flow': {
    goal: 'Make the script choose, and check the conditions properly.',
    material: [
      {
        title: 'if, elseif and else',
        body: 'An `if` runs its block when the condition is true, `elseif` tries another condition when the first fails, and `else` catches everything else. Only the first matching block runs, so the order matters.',
        code: '$score = 78;\n\nif ($score >= 90) {\n    echo "A";\n} elseif ($score >= 75) {\n    echo "B";\n} elseif ($score >= 60) {\n    echo "C";\n} else {\n    echo "F";\n}\n\n# the curly braces are optional for one statement'
      },
      {
        title: 'The alternatives to if',
        body: 'The ternary is the short form of an if that produces a value: `condition ? then : otherwise`. The null coalescing operator `??` gives the left side when it exists and the right side when it is null, which is the safe way to read a value that might be missing. The nullsafe operator `?->` does the same for a property on an object that might be null.',
        code: '$label = $score >= 60 ? "Pass" : "Fail";\n\n$name = $user["name"] ?? "Guest";\n$city = $user?->address?->city;'
      },
      {
        title: 'The comparison operators',
        body: 'There are two sets and the difference matters. The loose ones compare after converting: `"abc" == 0` is true because "abc" becomes 0. The strict ones compare the type as well, so `"abc" === 0` is false. Always use the strict ones.',
        code: '"abc" == 0      true   (loose)\n"abc" === 0     false  (strict)\n"10" == 10      true   (loose)\n"10" === 10     false  (strict)\n\n0 == "a"    true, both become 0\nnull == 0  true in PHP 7, false in PHP 8',
        chart: {
          kind: 'bar',
          title: 'The comparison operators',
          caption: 'The loose ones compare after converting, which is why "10 apples" == 10 is true and is almost never what you meant.',
          data: [
            { label: '== loose', value: 1, color: '#f92672' },
            { label: '=== strict', value: 1, color: '#95ffa4' },
            { label: '!= loose', value: 1, color: '#f92672' },
            { label: '!== strict', value: 1, color: '#95ffa4' },
            { label: '<> loose', value: 1, color: '#f92672' }
          ]
        }
      },
      {
        title: 'Logical operators',
        body: '`&&` and `||` are the logical and and or. `and` and `or` do the same thing but bind differently, so `&&` and `||` are safer. `!` negates. The `xor` operator is true when exactly one side is true, and it is easy to misread, so use it sparingly.',
        code: '$age = 20;\n$hasTicket = true;\n\nif ($age >= 18 && $hasTicket) { echo "Welcome"; }\nif ($age < 18 || $age > 65) { echo "Special price"; }\nif (!($age >= 18)) { echo "Minor"; }\n\n// short circuit: the right side is not evaluated if it is not needed\nif ($user !== null && $user->isAdmin) { ... }'
      },
      {
        title: 'The switch',
        body: 'A `switch` compares one value against a list of cases. The comparison is loose, so a string "1" matches the integer 1. Every case needs a `break`, because without it the code falls through into the next case.',
        code: '$status = "live";\n\nswitch ($status) {\n    case "draft":\n        echo "Not published";\n        break;\n    case "live":\n        echo "Published";\n        break;\n    default:\n        echo "Unknown";\n}\n\n// the match expression is the strict alternative:\n$label = match ($status) {\n    "draft", "scheduled" => "Not published",\n    "live" => "Published",\n    default => "Unknown",\n};'
      },
      {
        title: 'The match expression',
        body: 'The `match` expression is the modern way to do a switch. It is an expression, so it produces a value, it compares strictly, and it has no fall-through because each arm returns. It was added in PHP 8, and it throws an exception when nothing matches and there is no `default`.',
        code: '$fee = match (true) {\n    $amount >= 1000 => 0,\n    $amount >= 500  => 5,\n    default          => 10,\n};\n\n// unmatched with no default throws:\n// UnhandledMatchError'
      }
    ],
    exam: 'Write an if chain with three branches, say why the strict comparison is the right one, and explain what match does that switch does not.',
    outcome: 'You can make a script take different paths and you know the comparison you are using is the right one.'
  },
  'PHP · Loops': {
    goal: 'Repeat work, and stop when it is time to stop.',
    material: [
      {
        title: 'for',
        body: 'A `for` loop has three parts: the starting value, the condition that is checked before each turn, and the step that runs after each turn. It is the right loop when you know how many times you are going around.',
        code: 'for ($i = 0; $i < 5; $i++) {\n    echo "Line $i\\n";\n}\n\n// count down\nfor ($i = 10; $i > 0; $i -= 2) {\n    echo $i;\n}'
      },
      {
        title: 'foreach',
        body: '`foreach` walks an array or an object, and it is the loop you will use most. With one variable you get the value, and with two you get the key and the value. The `key => value` form is the one that shows the keys.',
        code: '$scores = ["ali" => 88, "sara" => 74];\n\nforeach ($scores as $name => $score) {\n    echo "$name scored $score\\n";\n}\n\nforeach ([1, 2, 3] as $n) {\n    echo $n;\n}'
      },
      {
        title: 'while and do while',
        body: 'A `while` loop checks the condition before each turn, so it may run zero times. A `do while` runs the body first and then checks, so it always runs at least once. That difference matters when the loop body sets up the condition.',
        code: '$i = 0;\nwhile ($i < 3) {\n    echo $i++;\n}\n\n$j = 10;\ndo {\n    echo $j--;\n} while ($j > 8);   // runs three times, not zero'
      },
      {
        title: 'break and continue',
        body: '`break` leaves the loop entirely. `continue` skips the rest of this turn and starts the next one. In a nested loop, `break 2` leaves both loops and `continue 2` continues the outer one, which is how you leave a double loop early.',
        code: 'foreach ($rows as $row) {\n    foreach ($row as $cell) {\n        if ($cell === "skip") {\n            continue 2;   // skip to the next row\n        }\n        if ($cell === "stop") {\n            break 2;      // leave both loops\n        }\n    }\n}'
      },
      {
        title: 'The loop functions',
        body: '`array_map` applies a function to every element and returns a new array. `array_filter` keeps the elements for which the callback is true. `array_reduce` folds the array into a single value. They take a callback, so the loop is written as a function rather than as a block.',
        code: '$prices = [1200, 800, 1500];\n$withTax = array_map(fn($p) => $p * 1.15, $prices);\n\n$cheap = array_filter($prices, fn($p) => $p < 1000);\n\n$total = array_reduce($prices, fn($carry, $p) => $carry + $p, 0);\n\n$upper = array_map("strtoupper", ["ali", "sara"]);'
      },
      {
        title: 'Iterating over the keys',
        body: 'When you need the key of the current element inside the body, use `array_key_first` and `array_key_last`, or the `key` and `current` functions with a pointer that you move with `next`. The modern way to loop over an array with its keys is `foreach` with two variables, which is what you should reach for.',
        code: '$items = ["a" => 1, "b" => 2];\n\nforeach ($items as $key => $value) {\n    echo "$key => $value\\n";\n}\n\n$first = array_key_first($items);   // "a"\n$last  = array_key_last($items);    // "b"\n\n// flipping the pairs:\n$flipped = array_flip($items);'
      }
    ],
    exam: 'Write a foreach over an associative array, say the difference between while and do while, and name what array_map returns.',
    outcome: 'You can loop over anything and pick the right loop for the job.'
  },
  'PHP · Arrays': {
    goal: 'Use the two kinds of array PHP has, and the functions that work on them.',
    material: [
      {
        title: 'An indexed array',
        body: 'An indexed array is an ordered list with numeric keys that start at zero and are added as you go. The short syntax `[]` builds one, and `$array[] = $value` appends. The `array()` syntax is the older form of the same thing.',
        code: '$fruits = ["apple", "banana", "cherry"];\n$fruits[] = "date";\n\n$old = array("apple", "banana");\n\necho $fruits[0];       // apple\necho count($fruits);  // 4'
      },
      {
        title: 'An associative array',
        body: 'An associative array is a map of keys to values, and the keys are strings or integers you choose. It is the workhorse of PHP, used for configuration, for a row of data and for named arguments alike. You can also build one by converting an indexed array with `array_combine`.',
        code: '$user = [\n    "name" => "Sabbir",\n    "role" => "admin",\n    "active" => true,\n];\n\necho $user["name"];\n\n$keys = ["id", "name"];\n$values = [1, "Sabbir"];\n$row = array_combine($keys, $values);'
      },
      {
        title: 'Adding, changing and removing',
        body: 'You set a value with the square brackets, `unset` removes a key, and `array_key_exists` checks whether a key is there. The `??` operator is the short way to read a key that might not be there without a notice.',
        code: '$user["email"] = "s@example.com";   // add or change\nunset($user["active"]);              // remove\n\nif (array_key_exists("email", $user)) { echo $user["email"]; }\n\necho $user["nickname"] ?? "none";    // no warning if it is missing'
      },
      {
        title: 'The functions that reshape an array',
        body: '`array_slice` takes a part of it, `array_merge` joins two, `array_keys` and `array_values` swap between the two halves, `array_reverse` turns it around and `array_unique` drops the duplicates. Most of them return a new array, which is why you assign the result.',
        code: '$numbers = [1, 2, 3, 4, 5];\n\n$middle = array_slice($numbers, 1, 3);   // [2, 3, 4]\n$all = array_merge($numbers, [6, 7]);\n$keys = array_keys($user);\n$vals = array_values($user);\n$uniq = array_unique([1, 2, 2, 3]);',
        chart: {
          kind: 'bar',
          title: 'The functions that reshape an array',
          caption: 'These take an array and give back an array in a different shape or order.',
          data: [
            { label: 'array_map()', value: 1, color: '#65b2ff' },
            { label: 'array_filter()', value: 1, color: '#95ffa4' },
            { label: 'array_reduce()', value: 1, color: '#ffb86c' },
            { label: 'array_merge()', value: 1, color: '#b9a6ff' },
            { label: 'array_slice()', value: 1, color: '#63f2f1' }
          ]
        }
      },
      {
        title: 'Searching and counting',
        body: '`in_array` looks for a value, `array_search` gives the key where it was found, and `array_key_exists` checks for a key. `count` gives the number of elements and `array_count_values` counts how often each value appears. `isset` is the quick check that a key exists and is not null.',
        code: 'in_array("admin", $roles);            // true or false\n$key = array_search("Sabbir", $names);\narray_key_exists("email", $user);\nisset($user["email"]);\n\ncount($items);\narray_count_values(["a", "b", "a"]);   // ["a" => 2, "b" => 1]'
      },
      {
        title: 'Sorting and the array functions',
        body: 'There is a whole family of sort functions, and the choice between them is about what happens to the keys. `sort` reindexes from zero, `rsort` sorts the other way, `asort` keeps the keys and sorts by value, `ksort` keeps the keys and sorts by key, and `usort` sorts with a comparison function of your own.',
        code: 'sort($numbers);        // reindexed, ascending\nrsort($numbers);       // reindexed, descending\nasort($user);          // keeps the keys, sorted by value\nksort($user);          // keeps the keys, sorted by key\narsort($user);\nkrsort($user);\n\nusort($items, fn($a, $b) => $a["age"] <=> $b["age"]);'
      }
    ],
    exam: 'Build an associative array, add and remove a key safely, and say the difference between sort and asort.',
    outcome: 'You can shape data with arrays and reshape it with the right function.'
  },
  'PHP · Functions': {
    goal: 'Write functions, pass arguments properly and keep the code readable.',
    material: [
      {
        title: 'Defining and calling',
        body: 'A function is named, takes arguments and returns a value. The `return` statement ends the function and gives back the value. A function that returns nothing returns null, which is different from returning false.',
        code: 'function add(int $a, int $b): int\n{\n    return $a + $b;\n}\n\n$total = add(2, 3);   // 5\n\nfunction log(string $message): void\n{\n    echo "[$message]\\n";\n}'
      },
      {
        title: 'The types in the signature',
        body: 'PHP 7 added types to the parameters and the return, and PHP 8 added the union types and the `mixed` type. The types are checked when the function is called, and with `declare(strict_types=1)` at the top of the file they are checked strictly rather than converting the values.',
        code: 'declare(strict_types=1);\n\nfunction add(int $a, int $b): int { return $a + $b; }\n\nfunction describe(int|string $value): string { return gettype($value); }\n\n// without strict_types, "5" would be accepted for an int parameter'
      },
      {
        title: 'Default values and named arguments',
        body: 'A parameter can have a default, and then it is optional. The parameters with defaults come last, because everything after them would be impossible to pass positionally. PHP 8 added named arguments, so you can pass them by name and skip the ones in between.',
        code: 'function connect(string $host, int $port = 5432, bool $ssl = false): string\n{\n    return "$host:$port" . ($ssl ? "?ssl" : "");\n}\n\nconnect("db.local");\nconnect("db.local", 3306);\nconnect(host: "db.local", ssl: true);   // named arguments'
      },
      {
        title: 'Passing by value and by reference',
        body: 'PHP passes arguments by value, so the function gets a copy and the caller\'s variable is unchanged. Adding an `&` to the parameter makes it a reference, so the function can change the original. References are useful for returning several values but are easy to misuse.',
        code: 'function addOne(int $n): int { return $n + 1; }\n\n$x = 5;\naddOne($x);\necho $x;   // still 5\n\nfunction bump(int &$n): void { $n++; }\nbump($x);\necho $x;   // 6'
      },
      {
        title: 'The return values',
        body: 'A function can return more than one value, and it does it with an array. `list()` or the short array syntax pulls the values apart. It is the old way of doing what an object or an array return does better today, but it is everywhere in older code.',
        code: 'function stats(array $numbers): array\n{\n    return [count($numbers), array_sum($numbers) / count($numbers)];\n}\n\n[$count, $average] = stats([80, 90, 70]);\n\n// the older form:\nlist($count, $average) = stats([80, 90, 70]);'
      },
      {
        title: 'The arrow functions and the closures',
        body: 'A closure is a function with no name, written with `function () use ($var)`. An arrow function is the short form: `fn($x) => $x * 2`, and it captures the outer variables automatically, so there is no `use` clause. Arrow functions always return their expression.',
        code: '$factor = 3;\n\n$multiply = fn(int $x): int => $x * $factor;   // $factor is captured\necho $multiply(4);   // 12\n\n$double = function (int $x) use ($factor): int {\n    return $x * 2 * $factor;\n};'
      }
    ],
    exam: 'Write a typed function with a default and a named argument, and say the difference between passing by value and by reference.',
    outcome: 'You can write functions that are checked, readable and easy to call correctly.'
  },
  'PHP · Superglobals': {
    goal: 'Read the request and the server environment.',
    material: [
      {
        title: 'The superglobals',
        body: 'PHP makes the request available through a set of built-in variables called superglobals. `$_GET` holds the query string, `$_POST` the form body, `$_REQUEST` both, `$_SERVER` the server information, `$_SESSION` the session data and `$_COOKIE` the cookies. They are available in every scope without being declared.',
        code: '$_GET       the query string   ?page=2\n$_POST      the form body\n$_REQUEST   both of them\n$_SERVER    information about the request\n$_SESSION   the session data\n$_COOKIE    the cookies sent with the request\n$_FILES     the uploaded files\n$_ENV       the environment variables',
        chart: {
          kind: 'bar',
          title: 'The superglobals and what they hold',
          caption: 'Each one is a different kind of input, and each one needs to be read in a different way.',
          data: [
            { label: '$_GET', value: 1, color: '#65b2ff' },
            { label: '$_POST', value: 1, color: '#95ffa4' },
            { label: '$_SERVER', value: 1, color: '#ffb86c' },
            { label: '$_SESSION', value: 1, color: '#b9a6ff' },
            { label: '$_COOKIE', value: 1, color: '#63f2f1' },
            { label: '$_FILES', value: 1, color: '#f92672' }
          ]
        }
      },
      {
        title: 'GET and POST',
        body: 'A GET puts the values in the URL, which means they are visible, remembered by the browser and safe to be cached. A POST puts them in the body, which is right for anything private or long. Neither is safe on its own: both arrive as text and both have to be validated.',
        code: '// GET\n<a href="list.php?page=2&sort=name">Page 2</a>\n$page = $_GET["page"] ?? 1;\n\n// POST\n<form method="post" action="save.php">\n  <input name="title">\n  <button type="submit">Save</button>\n</form>\n$title = $_POST["title"] ?? "";'
      },
      {
        title: 'Reading the values safely',
        body: 'Reading an array key that is not there raises a warning and gives null, so `??` is the habit worth forming. The `filter_input` family reads a value and applies a filter in one step, which means the raw value never has to be trusted.',
        code: '$id = filter_input(INPUT_GET, "id", FILTER_VALIDATE_INT);\nif ($id === false || $id === null) {\n    http_response_code(400);\n    exit("Bad id");\n}\n\n$email = filter_input(INPUT_POST, "email", FILTER_VALIDATE_EMAIL);\n$name  = trim($_POST["name"] ?? "");'
      },
      {
        title: 'Server information',
        body: '`$_SERVER` holds the request method, the path, the host, the user agent and the address of the client. The method is what you check to decide whether a page was asked for or submitted to, and the remote address is what you rate limit on.',
        code: '$_SERVER["REQUEST_METHOD"]   GET or POST\n$_SERVER["REQUEST_URI"]      /shop/product.php\n$_SERVER["HTTP_HOST"]        example.com\n$_SERVER["REMOTE_ADDR"]      203.0.113.5\n$_SERVER["HTTP_USER_AGENT"]  the browser string\n\nif ($_SERVER["REQUEST_METHOD"] === "POST") { ... }'
      },
      {
        title: 'Escaping the output',
        body: 'Anything that came from a request is untrusted, and it has to be escaped before it goes into HTML. `htmlspecialchars` turns the characters that mean something in HTML into entities, and it is the difference between a comment and a script tag. Use it on every value you print.',
        code: '$name = $_POST["name"] ?? "";\n\necho htmlspecialchars($name, ENT_QUOTES, "UTF-8");\n\n// without it, a name of <script>alert(1)</script> runs in the browser\n\n// in a template, use the same function on every echo'
      },
      {
        title: 'Sending a response',
        body: 'The functions that build the response are `header`, `http_response_code` and `setcookie`. `header` has to be called before anything is printed, because the headers are sent with the first byte of output. The status code comes from `http_response_code`, and 404 and 302 are the ones you will use most.',
        code: 'header("Content-Type: application/json; charset=utf-8");\nheader("X-Content-Type-Options: nosniff");\nhttp_response_code(404);\n\nsetcookie("theme", "dark", [\n    "expires" => time() + 3600,\n    "path" => "/",\n    "httponly" => true,\n    "samesite" => "Lax",\n]);'
      }
    ],
    exam: 'Read a value from the query string with a filter, escape a value for HTML output, and name the two status codes you will use most.',
    outcome: 'You can read a request safely, escape what you print and send a correct response.'
  },
  'PHP · Sessions and cookies': {
    goal: 'Remember a visitor between requests, and do it safely.',
    material: [
      {
        title: 'What a cookie is',
        body: 'A cookie is a small piece of data the server asks the browser to store and send back with every request to the same site. The browser decides how long to keep it and sends it in the `Cookie` header. Cookies are visible to the user and to anything else on the machine, so they must never hold anything secret.',
        code: 'setcookie("theme", "dark", time() + 3600, "/");\n\necho $_COOKIE["theme"] ?? "light";\n\n// deleting a cookie is setting it in the past\nsetcookie("theme", "", time() - 3600, "/");'
      },
      {
        title: 'What a session is',
        body: 'A session keeps the data on the server and gives the browser only an identifier. The identifier goes in a cookie, and the server looks the data up by it. The data never travels with the request, so it is safe for anything private, and the server can expire it.',
        code: 'session_start();\n\n$_SESSION["user_id"] = 42;\n$_SESSION["role"] = "admin";\n\necho $_SESSION["role"] ?? "guest";\n\nsession_destroy();   // end the session'
      },
      {
        title: 'Starting and configuring the session',
        body: '`session_start` has to be called before anything is printed, like `header`. The configuration controls the cookie itself: the name, the lifetime, the path and the flags. `HttpOnly` keeps JavaScript out of it, and `SameSite` stops it being sent with a request from another site, which is what stops most CSRF.',
        code: 'ini_set("session.name", "IMONSESSID");\nini_set("session.cookie_httponly", "1");\nini_set("session.cookie_samesite", "Lax");\nini_set("session.cookie_secure", "1");   // HTTPS only\n\nsession_start();'
      },
      {
        title: 'The session id and the fixation attack',
        body: 'The session identifier is the only secret, so it has to change when the privilege level does. `session_regenerate_id` gives the session a new identifier, and it is the right thing to call the moment a user logs in. Not doing it lets an attacker who set the identifier beforehand walk into the new session.',
        code: 'session_start();\n\nif (login_succeeded()) {\n    session_regenerate_id(true);   // true also deletes the old file\n    $_SESSION["user_id"] = $user->id;\n}\n\nsession_id();   // the current identifier',
        chart: {
          kind: 'bar',
          title: 'The parts of a session',
          caption: 'The identifier is what the browser carries; the data stays on the server. That is why the identifier must be replaced at sign-in.',
          data: [
            { label: 'Session identifier', value: 1, color: '#65b2ff' },
            { label: 'Session data on the server', value: 1, color: '#95ffa4' },
            { label: 'Cookie', value: 1, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'The flash messages',
        body: 'A flash message is set on one request and read on the next, then gone. The pattern is to write it into the session, read it, and unset it in the same request, so it never shows twice.',
        code: '// set it\n$_SESSION["flash"] = "Saved.";\n\n// read and clear it\nif (isset($_SESSION["flash"])) {\n    echo $_SESSION["flash"];\n    unset($_SESSION["flash"]);\n}'
      },
      {
        title: 'Guarding the pages',
        body: 'A page that needs a logged-in user checks the session at the top and stops if it is not there. The check belongs in one place that every protected page includes, or in the front controller, rather than being repeated in each page.',
        code: '// auth.php, included at the top of every protected page\nsession_start();\n\nif (!isset($_SESSION["user_id"])) {\n    header("Location: /login.php");\n    exit;\n}\n\nrequire __DIR__ . "/auth.php";'
      }
    ],
    exam: 'Explain the difference between a cookie and a session, say when to regenerate the session id and why, and name the cookie flags that matter.',
    outcome: 'You can keep state between requests and know which parts of it are safe to put in a cookie.'
  },
  'PHP · Files': {
    goal: 'Read and write files, and handle an upload.',
    material: [
      {
        title: 'Reading a file',
        body: '`file_get_contents` reads a whole file into a string and `fopen` opens a handle for the bigger ones. The `file` function reads a file into an array of lines, which is the quickest way to work through a file line by line.',
        code: '$text = file_get_contents("notes.txt");\n$lines = file("notes.txt", FILE_IGNORE_NEW_LINES);\n\n$handle = fopen("big.log", "r");\nwhile (($line = fgets($handle)) !== false) {\n    echo $line;\n}\nfclose($handle);'
      },
      {
        title: 'Writing a file',
        body: '`file_put_contents` writes a whole string in one call. `fopen` with a mode of "w" creates or truncates the file, "a" appends to it and "x" creates it and fails if it already exists. Writing with "w" overwrites everything, which is the mistake worth guarding against.',
        code: 'file_put_contents("notes.txt", "Hello\\n");\nfile_put_contents("notes.txt", "More\\n", FILE_APPEND);\n\n$handle = fopen("log.txt", "a");\nfwrite($handle, "2026-01-01 request\\n");\nfclose($handle);\n\n// "x" fails if the file exists — safe for a one-time write\nif (file_put_contents("once.txt", "data", LOCK_EX) === false) { ... }'
      },
      {
        title: 'The paths and the directory functions',
        body: 'The magic constants `__DIR__` and `__FILE__` give the directory and the full path of the current file, which is how you build a path that does not depend on where the script was called from. The directory functions list, create, move and delete.',
        code: '__DIR__      the directory of this file\n__FILE__     the full path of this file\n\n$path = __DIR__ . "/data/notes.txt";\n\nis_dir("uploads");      mkdir("uploads", 0755);\nscandir("uploads");\nrename("a.txt", "b.txt");\nunlink("a.txt");\nrmdir("empty-dir");'
      },
      {
        title: 'The upload',
        body: 'A file arrives in `$_FILES` as an array with the name, the type, the temporary path, the size and the error code. You must move it out of the temporary location with `move_uploaded_file`, and you must check the size and the type before you do. Never trust the type the browser sent.',
        code: '$file = $_FILES["avatar"];\n\nif ($file["error"] !== UPLOAD_ERR_OK) { die("upload failed"); }\nif ($file["size"] > 2 * 1024 * 1024) { die("too big"); }\n\n$info = pathinfo($file["name"]);\n$ext = strtolower($info["extension"]);\nif (!in_array($ext, ["jpg", "png", "webp"])) { die("bad type"); }\n\n$name = bin2hex(random_bytes(8)) . "." . $ext;\nmove_uploaded_file($file["tmp_name"], __DIR__ . "/uploads/" . $name);'
      },
      {
        title: 'Checking the type for real',
        body: 'The type in `$_FILES` is sent by the browser and can be anything. `finfo` reads the file itself and reports the real type from its contents, and `getimagesize` gives the dimensions of an image. The name of the uploaded file is also not safe: it is written by the client and can contain a path.',
        code: '$finfo = new finfo(FILEINFO_MIME_TYPE);\n$realType = $finfo->file($_FILES["avatar"]["tmp_name"]);\n\nif (!in_array($realType, ["image/jpeg", "image/png", "image/webp"])) {\n    die("not an allowed image");\n}\n\n[$width, $height] = getimagesize($_FILES["avatar"]["tmp_name"]);'
      },
      {
        title: 'The locks and the atomic write',
        body: 'Two processes writing the same file at the same time can interleave their writes and produce a half-written file. `flock` takes a lock for the duration, and writing to a temporary file and renaming it over the original makes the change atomic: a reader sees either the old file or the new one.',
        code: '$handle = fopen("config.json", "c+");\nflock($handle, LOCK_EX);\n$content = stream_get_contents($handle);\n// ... change it ...\nftruncate($handle, 0);\nrewind($handle);\nfwrite($handle, $newContent);\nflock($handle, LOCK_UN);\nfclose($handle);\n\n// atomic replace\nfile_put_contents("config.json.tmp", $newContent);\nrename("config.json.tmp", "config.json");'
      }
    ],
    exam: 'Write the file handling for an upload that checks the real file type and a generated name, and say why `move_uploaded_file` is used instead of `rename`.',
    outcome: 'You can read and write files safely and accept an upload that cannot be used to overwrite something it should not.'
  },
  'PHP · JSON and dates': {
    goal: 'Encode and decode JSON, and handle dates and times properly.',
    material: [
      {
        title: 'Encoding and decoding',
        body: '`json_encode` turns a PHP value into JSON and `json_decode` turns JSON back into a PHP value. Decoding gives an object by default, and passing `true` as the second argument gives an associative array instead, which is usually what you want.',
        code: '$data = ["name" => "Sabbir", "tags" => ["admin", "dev"]];\n\n$json = json_encode($data);\n// {"name":"Sabbir","tags":["admin","dev"]}\n\n$back = json_decode($json, true);\n// ["name" => "Sabbir", "tags" => ["admin", "dev"]]'
      },
      {
        title: 'The pretty printer and the flags',
        body: 'The second argument of `json_encode` takes flags. `JSON_PRETTY_PRINT` indents the output, `JSON_UNESCAPED_UNICODE` leaves the non-ASCII characters as they are, and `JSON_THROW_ON_ERROR` makes a failure throw instead of returning false. The last one is the habit worth forming.',
        code: '$json = json_encode(\n    $data,\n    JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR\n);\n\ntry {\n    $data = json_decode($raw, true, 512, JSON_THROW_ON_ERROR);\n} catch (JsonException $e) {\n    http_response_code(400);\n    exit("Bad JSON: " . $e->getMessage());\n}'
      },
      {
        title: 'The date and the time',
        body: 'A `DateTime` object holds a point in time and knows its own timezone. `new DateTime("now")` is the moment, and `new DateTime("2026-03-15 14:30:00")` is a given one. The `format` method takes a pattern of letters, each of which is a piece of the date.',
        code: '$now = new DateTime("now");\n$then = new DateTime("2026-03-15 14:30:00");\n\n$then->format("d/m/Y H:i:s");   // 15/03/2026 14:30:00\n$then->format("D, d M Y");    // Sun, 15 Mar 2026\n$then->format("Y-m-d\\TH:i:sP");  // 2026-03-15T14:30:00+06:00'
      },
      {
        title: 'The format characters',
        body: 'The letters in the format string are the pieces of the date: `d` the day with two digits, `j` without, `m` the month with two digits, `M` the short month name, `Y` the four digit year, `H` the hour on a 24 hour clock, `i` the minutes, `s` the seconds, `D` the day name and `A` for AM or PM. A backslash escapes a literal character.',
        code: 'd  15   day, two digits\nj  15   day, no leading zero\nm  03   month, two digits\nM  Mar  month, short name\nY  2026 year, four digits\nH  14   hour, 24 hour clock\nh  02   hour, 12 hour clock\ni  30   minutes\ns  00   seconds\nA  PM   AM or PM'
      },
      {
        title: 'Timezones and the clock',
        body: 'The timezone matters and it is usually the cause of a date being off by a day. The default comes from `date_default_timezone_set` in the settings, and it should be set explicitly. `setTimezone` converts the same moment into a different zone, and `setTimestamp` moves to a specific point in time.',
        code: 'date_default_timezone_set("Asia/Dhaka");\n\n$utc = new DateTime("2026-03-15 08:30:00", new DateTimeZone("UTC"));\n$dhaka = $utc->setTimezone(new DateTimeZone("Asia/Dhaka"));\n\n$dhaka->format("H:i");   // 14:30\n\n$stamp = $utc->getTimestamp();\n$later = (new DateTime())->setTimestamp($stamp + 86400);'
      },
      {
        title: 'The date functions and the intervals',
        body: 'The procedural functions `date`, `strtotime` and `mktime` do the same work as the objects, and the objects are the better choice for anything that involves arithmetic. A `DateInterval` describes a span such as a month or a day, and adding it to a `DateTime` gives a new date.',
        code: '$today = new DateTime("2026-03-15");\n\n$month = new DateInterval("P1M");     // one month\n$later = $today->add($month);\n\n$days = new DateInterval("P7D");      // seven days\n$week = $today->add($days);\n\n// the difference:\n$diff = $today->diff($later);\n$diff->days;      $diff->m;      $diff->y;'
      }
    ],
    exam: 'Encode a value to JSON with the pretty print flag, decode it with an error thrown on bad input, and format a date in a chosen timezone.',
    outcome: 'You can move data between PHP and JSON and handle dates without the off-by-one-day bug.'
  },
  'PHP · Databases': {
    goal: 'Talk to a database safely, with prepared statements.',
    material: [
      {
        title: 'PDO and the connection',
        body: 'PDO is the database layer PHP ships with, and it is the one to use. It supports prepared statements, it works with several database engines behind one interface, and it throws exceptions on error by default. The connection string names the engine, the host and the database.',
        code: 'try {\n    $pdo = new PDO(\n        "mysql:host=127.0.0.1;port=3306;dbname=shop;charset=utf8mb4",\n        "shopuser",\n        "secret",\n        [\n            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,\n            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,\n            PDO::ATTR_EMULATE_PREPARES => false,\n        ]\n    );\n} catch (PDOException $e) {\n    http_response_code(500);\n    exit("Database unavailable");\n}'
      },
      {
        title: 'The prepared statement',
        body: 'A prepared statement sends the SQL and the values separately, so the values are never parsed as SQL. That is what makes it safe from SQL injection. The values go in as parameters with a colon in the SQL and no colon in the array.',
        code: '$stmt = $pdo->prepare(\n    "SELECT id, name, price FROM products WHERE category = :cat AND price < :max"\n);\n$stmt->execute([\n    ":cat" => "outerwear",\n    ":max" => 5000,\n]);\n\n$products = $stmt->fetchAll();',
        video: {
          url: 'https://www.youtube.com/watch?v=KliovApjIDs',
          title: 'PHP and MySQL tutorial for beginners',
          author: 'MD FullStack Developer Hub',
          caption: 'Connecting PHP to a database and running the first query, which is what the prepared statement replaces.'
        }
      },
      {
        title: 'Reading the rows',
        body: '`fetch` returns one row and `fetchAll` returns them all. The fetch mode decides the shape: `FETCH_ASSOC` gives an associative array, `FETCH_OBJ` gives an object and `FETCH_KEY_PAIR` gives a map of the first column to the second. The mode set in the connection options is the default for every query.',
        code: '$row = $stmt->fetch();\n$rows = $stmt->fetchAll();\n\n// a map of id => name\n$map = $pdo->query("SELECT id, name FROM products")->fetchAll(PDO::FETCH_KEY_PAIR);\n\n// one column only\nforeach ($pdo->query("SELECT name FROM products") as $name) {\n    echo $name;\n}'
      },
      {
        title: 'Writing rows',
        body: 'An insert, an update and a delete are all prepared statements with a different SQL. The `lastInsertId` gives the identifier of the row that was just written, which is how you get the key of a new record.',
        code: '$stmt = $pdo->prepare(\n    "INSERT INTO products (name, price, category) VALUES (:name, :price, :cat)"\n);\n$stmt->execute([\n    ":name" => "Cotton shirt",\n    ":price" => 1200,\n    ":cat" => "outerwear",\n]);\n$newId = (int) $pdo->lastInsertId();\n\n$upd = $pdo->prepare("UPDATE products SET price = :price WHERE id = :id");\n$upd->execute([":price" => 1100, ":id" => $newId]);\n\n$del = $pdo->prepare("DELETE FROM products WHERE id = :id");\n$del->execute([":id" => $newId]);'
      },
      {
        title: 'The transactions',
        body: 'A transaction groups several statements so that they all succeed or all fail together. `beginTransaction` starts one, `commit` makes the changes permanent and `rollBack` throws them away. It is what you want when two writes have to happen together, like a transfer between two accounts.',
        code: '$pdo->beginTransaction();\ntry {\n    $stmt = $pdo->prepare("UPDATE accounts SET balance = balance - :amt WHERE id = :from");\n    $stmt->execute([":amt" => 500, ":from" => 1]);\n\n    $stmt = $pdo->prepare("UPDATE accounts SET balance = balance + :amt WHERE id = :to");\n    $stmt->execute([":amt" => 500, ":to" => 2]);\n\n    $pdo->commit();\n} catch (Throwable $e) {\n    $pdo->rollBack();\n    throw $e;\n}'
      },
      {
        title: 'Why the parameters matter',
        body: 'Never build the SQL by pasting a value into the string. A value such as `\'; DROP TABLE users; --` would end the statement and run another. Prepared statements send the value as data, so the database never reads it as SQL, whatever it contains.',
        code: '// never do this\n$sql = "SELECT * FROM users WHERE name = \'$name\'";\n\n// do this\n$stmt = $pdo->prepare("SELECT * FROM users WHERE name = :name");\n$stmt->execute([":name" => $name]);\n\n// even the table name has to come from a whitelist\n$table = in_array($table, ["products", "orders"]) ? $table : "products";',
        chart: {
          kind: 'bar',
          title: 'What a prepared statement changes',
          caption: 'The values never become part of the SQL text, so a quote in the input is just a character.',
          data: [
            { label: 'Statement is parsed once', value: 1, color: '#95ffa4' },
            { label: 'Values are bound', value: 1, color: '#65b2ff' },
            { label: 'Input is treated as data', value: 1, color: '#a7ff80' }
          ]
        }
      },
    ],
    exam: 'Write a prepared select and a prepared insert, explain what lastInsertId gives you, and say why a value is never pasted into the SQL string.',
    outcome: 'You can read and write database rows through PDO without any risk of SQL injection.'
  },
  'PHP · Object oriented PHP': {
    goal: 'Model things with classes, and use inheritance and interfaces well.',
    material: [
      {
        title: 'A class',
        body: 'A class is a template for objects. The properties hold the state, the methods are the behaviour, and the constructor sets the initial state. The visibility keywords decide who may touch what: `public` is everybody, `protected` is the class and its children, and `private` is the class alone.',
        code: 'class Product\n{\n    public function __construct(\n        private string $name,\n        private float $price\n    ) {}\n\n    public function getName(): string { return $this->name; }\n\n    public function priceWithTax(float $rate): float\n    {\n        return $this->price * (1 + $rate);\n    }\n}'
      },
      {
        title: 'Properties and their defaults',
        body: 'A property is declared with a type and can have a default. A typed property without a default is uninitialised, and reading it before it is set is an error. The `readonly` keyword says a property can be set once and then never changed, which is the rule for an identifier.',
        code: 'class Product\n{\n    public string $name = "Unnamed";\n    public readonly string $sku;\n    private int $stock = 0;\n\n    public function __construct(string $sku)\n    {\n        $this->sku = $sku;   // set once\n    }\n}'
      },
      {
        title: 'Static members and the constructor',
        body: 'The constructor runs when the object is made, and the destructor runs when it is garbage collected, which is where you release a resource. A `static` member belongs to the class rather than to an object, so there is one copy of it and it is reached through the class name.',
        code: 'class Counter\n{\n    private static int $count = 0;\n\n    public function __construct() { self::$count++; }\n    public static function total(): int { return self::$count; }\n\n    public function __destruct() { echo "gone\\n"; }\n}\n\nCounter::total();'
      },
      {
        title: 'Inheritance',
        body: 'A child class extends a parent and inherits its properties and methods. `parent::` calls the parent version, which is how the child constructor adds to what the parent did. A method the parent declared `final` cannot be overridden, and a class declared `final` cannot be extended.',
        code: 'class DiscountedProduct extends Product\n{\n    public function __construct(string $name, float $price, private float $rate)\n    {\n        parent::__construct($name, $price);\n        $this->rate = $rate;\n    }\n\n    public function priceWithTax(float $rate): float\n    {\n        return parent::priceWithTax($rate) * (1 - $this->rate);\n    }\n}'
      },
      {
        title: 'Abstract classes and interfaces',
        body: 'An abstract class cannot be made into an object and may hold shared code. An interface is only a promise: it lists the methods a class must have and nothing else. A class extends one abstract class and implements as many interfaces as it likes.',
        code: 'interface Payable\n{\n    public function amount(): float;\n}\n\nabstract class BaseOrder implements Payable\n{\n    public function __construct(protected float $total) {}\n    abstract public function summary(): string;\n}\n\nclass CardOrder extends BaseOrder\n{\n    public function amount(): float { return $this->total; }\n    public function summary(): string { return "Card: {$this->total}"; }\n}'
      },
      {
        title: 'The magic methods',
        body: 'PHP calls certain methods at particular moments. `__construct` and `__destruct` handle the making and the unmaking, `__toString` decides what happens when the object is put in a string, `__get` and `__set` are called when a property is missing or protected, and `__call` catches a method that does not exist.',
        code: 'class Money\n{\n    public function __construct(private int $amount) {}\n    public function __toString(): string { return "Tk " . $this->amount; }\n    public function __get(string $name): mixed { return null; }\n}\n\necho new Money(500);   // Tk 500'
      }
    ],
    exam: 'Write a class with a constructor and a typed property, say the difference between an abstract class and an interface, and name three magic methods.',
    outcome: 'You can model your data with classes and choose between inheritance, abstraction and interfaces on purpose.'
  }
};
