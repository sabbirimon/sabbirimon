/**
 * The PHP track.
 *
 * The exercises follow the w3schools PHP topic list: the language
 * itself first, then the superglobals and the request cycle, then the
 * parts of PHP that hold data.
 */

import { exercise, writeTrack } from './language-track-lib.mjs';

const L = 'php';
const C = 'PHP · ';

const exercises = [
  exercise({
    id: 'php-01-hello-world', title: 'Write your first script', chapter: C + 'Basics', language: L, xp: 15,
    brief: 'A PHP script starts with an opening tag and can print a line with `echo`. Write a script that opens the PHP tag and prints the text "Hello World".',
    words: ['echo', 'Hello World'], shapes: ['<\\?php', 'echo\\s+"Hello World"']
  }),
  exercise({
    id: 'php-02-variables', title: 'Hold a value in a variable', chapter: C + 'Basics', language: L, xp: 15,
    brief: 'A variable holds a value and its name always starts with a dollar sign. Write a script that assigns the string "Hello" to a variable named `$name` and prints it with `echo`.',
    words: ['name', 'Hello', 'echo'], shapes: ['\\$name\\s*=\\s*["\']Hello["\']']
  }),
  exercise({
    id: 'php-03-string-concatenation', title: 'Join two strings', chapter: C + 'Basics', language: L, xp: 15,
    brief: 'Two strings can be joined with the dot operator. Write a script that prints "Hello World" by joining "Hello " and "World" with the `.` operator.',
    words: ['echo'], shapes: ['\\.\\s*["\']World["\']'], avoid: ['\\$a\\s*\\.\\s*\\$b']
  }),
  exercise({
    id: 'php-04-numbers', title: 'Do some arithmetic', chapter: C + 'Basics', language: L, xp: 15,
    brief: 'PHP can do arithmetic on plain numbers. Write a script that adds 10 and 5 and prints the result with `echo`.',
    words: ['echo'], shapes: ['10\\s*\\+\\s*5', 'echo\\s+\\$']
  }),
  exercise({
    id: 'php-05-if-statement', title: 'Branch on a condition', chapter: C + 'Control flow', language: L, xp: 20,
    brief: 'An `if` statement runs its block only when the condition holds. Write a script that checks whether a variable named `$age` is at least 18 and prints "Adult" when it is.',
    words: ['if', 'age', 'Adult'], shapes: ['if\\s*\\(', 'echo\\s+["\']Adult["\']']
  }),
  exercise({
    id: 'php-06-if-else', title: 'Add the other branch', chapter: C + 'Control flow', language: L, xp: 20,
    brief: 'An `else` runs when the `if` condition does not hold. Write a script that prints "Adult" when `$age` is at least 18 and "Minor" otherwise.',
    words: ['if', 'else', 'Minor'], shapes: ['else\\s*\\{?\\s*$|else\\s*\\{']
  }),
  exercise({
    id: 'php-07-elseif', title: 'Chain the conditions', chapter: C + 'Control flow', language: L, xp: 20,
    brief: 'An `elseif` is checked when the first condition failed. Write a script that prints "Child" when `$age` is under 13, "Teen" when it is under 18, and "Adult" otherwise.',
    words: ['if', 'elseif', 'Adult'], shapes: ['elseif\\s*\\(']
  }),
  exercise({
    id: 'php-08-switch', title: 'Choose with a switch', chapter: C + 'Control flow', language: L, xp: 20,
    brief: 'A `switch` compares one value against several cases. Write a `switch` on `$day` that prints "Monday" for the case "Monday" and has a `default` case that prints "Unknown day".',
    words: ['switch', 'case', 'default'], shapes: ['switch\\s*\\(']
  }),
  exercise({
    id: 'php-09-while-loop', title: 'Repeat with a while loop', chapter: C + 'Loops', language: L, xp: 20,
    brief: 'A `while` loop runs as long as its condition holds. Write a loop that starts a counter at 1 and counts up to 5, printing each number.',
    words: ['while'], shapes: ['while\\s*\\(']
  }),
  exercise({
    id: 'php-10-for-loop', title: 'Repeat with a for loop', chapter: C + 'Loops', language: L, xp: 20,
    brief: 'A `for` loop has the start, the condition and the step all in one place. Write a `for` loop that prints the numbers from 1 to 5.',
    words: ['for'], shapes: ['for\\s*\\(\\s*\\$\\w+\\s*=\\s*1']
  }),
  exercise({
    id: 'php-11-foreach-loop', title: 'Walk through an array', chapter: C + 'Loops', language: L, xp: 20,
    brief: 'A `foreach` loop walks through the items of an array. Write a `foreach` over `$fruits` that prints each fruit.',
    words: ['foreach', 'fruits'], shapes: ['foreach\\s*\\(']
  }),
  exercise({
    id: 'php-12-arrays', title: 'Make an array', chapter: C + 'Arrays', language: L, xp: 15,
    brief: 'An array holds a list of values. Write a script that makes an array named `$colors` holding "red", "green" and "blue".',
    words: ['colors', 'red', 'green', 'blue'], shapes: ['\\$colors\\s*=\\s*\\[']
  }),
  exercise({
    id: 'php-13-associative-array', title: 'Make an associative array', chapter: C + 'Arrays', language: L, xp: 20,
    brief: 'An associative array uses names as the keys. Write a script that makes an array named `$person` with the keys "name" set to "Sara" and "age" set to 30.',
    words: ['person', 'name', 'Sara', 'age'], shapes: ['\\$person\\s*=\\s*\\[', '[\'"]name[\'"]\\s*=>']
  }),
  exercise({
    id: 'php-14-array-functions', title: 'Work with the array functions', chapter: C + 'Arrays', language: L, xp: 20,
    brief: 'PHP has functions that count, sort and add to an array. Write a script that makes an array `$numbers`, counts it with `count`, and prints the count.',
    words: ['numbers', 'count', 'echo'], shapes: ['count\\s*\\(']
  }),
  exercise({
    id: 'php-15-function', title: 'Write a function', chapter: C + 'Functions', language: L, xp: 20,
    brief: 'A function takes arguments and returns a value. Write a function called `greet` that takes a `$name` and returns "Hello, $name".',
    words: ['function', 'greet', 'name', 'return'], shapes: ['function\\s+greet\\s*\\(']
  }),
  exercise({
    id: 'php-16-function-arguments', title: 'Pass an argument by reference', chapter: C + 'Functions', language: L, xp: 25,
    brief: 'An argument can be marked with `&` so the function can change the variable of the caller. Write a function called `addOne` that takes a `&$number` and adds 1 to it.',
    words: ['function', 'addOne', 'number'], shapes: ['function\\s+addOne\\s*\\(\\s*&\\s*\\$']
  }),
  exercise({
    id: 'php-17-return-types', title: 'Declare the return type', chapter: C + 'Functions', language: L, xp: 20,
    brief: 'A function can say what it returns. Write a function called `double` that takes an `int` and returns an `int`, doubling the number.',
    words: ['function', 'double', 'int', 'return'], shapes: ['function\\s+double\\s*\\([^)]*\\)\\s*:\\s*int']
  }),
  exercise({
    id: 'php-18-superglobal-get', title: 'Read a query parameter', chapter: C + 'Superglobals', language: L, xp: 20,
    brief: 'The `$_GET` superglobal holds the values from the query string. Write a script that reads `$_GET["name"]` and prints it with `echo`.',
    words: ['GET', 'name', 'echo'], shapes: ['\\$_GET\\s*\\[']
  }),
  exercise({
    id: 'php-19-superglobal-post', title: 'Read a form field', chapter: C + 'Superglobals', language: L, xp: 20,
    brief: 'The `$_POST` superglobal holds the fields of a submitted form. Write a script that reads `$_POST["email"]` and prints it.',
    words: ['POST', 'email', 'echo'], shapes: ['\\$_POST\\s*\\[']
  }),
  exercise({
    id: 'php-20-server-variable', title: 'Read a server value', chapter: C + 'Superglobals', language: L, xp: 20,
    brief: 'The `$_SERVER` superglobal holds values about the request, such as the method. Write a script that prints `$_SERVER["REQUEST_METHOD"]`.',
    words: ['SERVER', 'REQUEST_METHOD', 'echo'], shapes: ['\\$_SERVER\\s*\\[']
  }),
  exercise({
    id: 'php-21-sessions-start', title: 'Start a session', chapter: C + 'Sessions and cookies', language: L, xp: 20,
    brief: 'A session keeps values between requests. Write a script that calls `session_start` and then sets `$_SESSION["user"]` to "admin".',
    words: ['session_start', 'SESSION', 'user'], shapes: ['session_start\\s*\\(\\)']
  }),
  exercise({
    id: 'php-22-session-read', title: 'Read a session value', chapter: C + 'Sessions and cookies', language: L, xp: 20,
    brief: 'Once a session is started its values can be read back. Write a script that starts a session and prints `$_SESSION["user"]`.',
    words: ['session_start', 'SESSION', 'user', 'echo'], shapes: ['\\$_SESSION\\s*\\[']
  }),
  exercise({
    id: 'php-23-cookies', title: 'Set a cookie', chapter: C + 'Sessions and cookies', language: L, xp: 20,
    brief: 'A cookie is set with the `setcookie` function. Write a script that calls `setcookie` to set a cookie named `theme` with the value `dark`.',
    words: ['setcookie', 'theme', 'dark'], shapes: ['setcookie\\s*\\(']
  }),
  exercise({
    id: 'php-24-file-handling', title: 'Read a file', chapter: C + 'Files', language: L, xp: 20,
    brief: 'A file is opened with `fopen` and read with `fread` or `file_get_contents`. Write a script that reads the file "notes.txt" and prints its contents.',
    words: ['notes.txt', 'echo'], shapes: ['file_get_contents\\s*\\(|fread\\s*\\(']
  }),
  exercise({
    id: 'php-25-file-write', title: 'Write to a file', chapter: C + 'Files', language: L, xp: 20,
    brief: 'A file is written with `fwrite`. Write a script that opens "log.txt" for writing and writes the line "Started" into it.',
    words: ['log.txt', 'fwrite'], shapes: ['fwrite\\s*\\(']
  }),
  exercise({
    id: 'php-26-file-upload', title: 'Handle an upload', chapter: C + 'Files', language: L, xp: 25,
    brief: 'An uploaded file is found in `$_FILES`. Write a script that reads `$_FILES["upload"]["tmp_name"]` and copies the file to "uploads/".',
    words: ['FILES', 'upload', 'tmp_name', 'copy'], shapes: ['\\$_FILES\\s*\\[']
  }),
  exercise({
    id: 'php-27-json', title: 'Work with JSON', chapter: C + 'JSON and dates', language: L, xp: 20,
    brief: 'JSON is turned into PHP with `json_decode` and back with `json_encode`. Write a script that decodes the JSON string `{"a":1}` into `$data` with `json_decode`.',
    words: ['json_decode', 'data'], shapes: ['json_decode\\s*\\(']
  }),
  exercise({
    id: 'php-28-date', title: 'Read the date', chapter: C + 'JSON and dates', language: L, xp: 20,
    brief: 'The `date` function gives the current date in a format you choose. Write a script that prints the current date in the format `Y-m-d`.',
    words: ['date'], shapes: ['date\\s*\\(\\s*["\']Y-m-d["\']']
  }),
  exercise({
    id: 'php-29-include', title: 'Include another file', chapter: C + 'Files', language: L, xp: 20,
    brief: 'The `include` statement runs another file as part of this one. Write a script that includes "header.php".',
    words: ['include', 'header.php'], shapes: ['include\\s+["\']header\\.php["\']']
  }),
  exercise({
    id: 'php-30-database-connect', title: 'Connect to a database', chapter: C + 'Databases', language: L, xp: 25,
    brief: 'PDO is the usual way to talk to a database. Write a script that creates a `PDO` connection named `$pdo` to the database `shop` with the user `root`.',
    words: ['PDO', 'pdo', 'shop', 'root'], shapes: ['new\\s+PDO\\s*\\(']
  }),
  exercise({
    id: 'php-31-prepared-statement', title: 'Prepare a statement', chapter: C + 'Databases', language: L, xp: 25,
    brief: 'A prepared statement keeps the values out of the SQL text. Write a script that prepares a statement selecting the users and binds the name `admin` to it.',
    words: ['prepare', 'execute'], shapes: ['->prepare\\s*\\(', '->execute\\s*\\(']
  }),
  exercise({
    id: 'php-32-fetch-result', title: 'Fetch the rows', chapter: C + 'Databases', language: L, xp: 25,
    brief: 'The rows of a result set are fetched with `fetch` or `fetchAll`. Write a script that runs a query with `$pdo->query` and fetches all the rows from it.',
    words: ['fetchAll', 'query'], shapes: ['->fetchAll\\s*\\(']
  }),
  exercise({
    id: 'php-33-class', title: 'Write a class', chapter: C + 'Object oriented PHP', language: L, xp: 25,
    brief: 'A class holds data and the functions that work on it. Write a class called `Car` with a public property `$brand` and a constructor that sets it.',
    words: ['class', 'Car', 'brand', 'public'], shapes: ['class\\s+Car', 'function\\s+__construct\\s*\\(']
  }),
  exercise({
    id: 'php-34-inheritance', title: 'Extend a class', chapter: C + 'Object oriented PHP', language: L, xp: 25,
    brief: 'A child class inherits from its parent. Write a class called `ElectricCar` that extends `Car` and calls the parent constructor.',
    words: ['extends', 'Car', 'parent'], shapes: ['class\\s+ElectricCar\\s+extends\\s+Car', 'parent::__construct']
  }),
  exercise({
    id: 'php-35-abstract-class', title: 'Write an abstract class', chapter: C + 'Object oriented PHP', language: L, xp: 25,
    brief: 'An abstract class cannot be made on its own. Write an abstract class called `Shape` with an abstract method `area` that returns a `float`.',
    words: ['abstract', 'class', 'Shape', 'area', 'float'], shapes: ['abstract\\s+class\\s+Shape', 'abstract\\s+(public\\s+)?function\\s+area']
  }),
  exercise({
    id: 'php-36-interface', title: 'Implement an interface', chapter: C + 'Object oriented PHP', language: L, xp: 25,
    brief: 'A class can promise to match an interface. Write an interface called `Payable` with a method `pay` that takes a `float`, then write a class called `Card` that implements it.',
    words: ['interface', 'Payable', 'pay', 'class', 'Card', 'implements', 'float'], shapes: ['interface\\s+Payable', 'class\\s+Card\\s+implements\\s+Payable']
  })
];

await writeTrack('php', exercises);
