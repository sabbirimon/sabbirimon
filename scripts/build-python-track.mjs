/**
 * The Python and data track.
 *
 * The exercises follow the w3schools Python topic list: the language
 * itself first, then the parts of the standard library a data job
 * needs, and then NumPy, pandas and Matplotlib.
 *
 * The Python track already holds the exercises harvested from the
 * IMON gRPC labs, so they are kept and the language lessons are
 * added around them.
 */

import fs from 'node:fs';
import { exercise, writeTrack } from './language-track-lib.mjs';

const L = 'python';
const C = 'Python · ';

const exercises = [
  exercise({
    id: 'py-01-hello-world', title: 'Print your first line', chapter: C + 'Basics', language: L, xp: 15,
    brief: 'A Python program prints with the `print` function. Write a statement that prints the text "Hello World".',
    solution: "print('Hello World')",
    words: ['print', 'Hello World'], shapes: ['print\\s*\\(\\s*["\']Hello World["\']']
  }),
  exercise({
    id: 'py-02-variables', title: 'Hold a value in a variable', chapter: C + 'Basics', language: L, xp: 15,
    brief: 'A variable holds a value and its name is written plainly. Assign the string "Hello" to a variable named `name` and print it.',
    solution: "name = 'Hello'\nprint(name)",
    words: ['name', 'print'], shapes: ['name\\s*=\\s*["\']Hello["\']']
  }),
  exercise({
    id: 'py-03-numbers', title: 'Work with numbers', chapter: C + 'Basics', language: L, xp: 15,
    brief: 'Python does arithmetic directly. Write a statement that adds 10 and 5 and prints the result.',
    solution: "print(10 + 5)",
    words: ['print'], shapes: ['10\\s*\\+\\s*5']
  }),
  exercise({
    id: 'py-04-float', title: 'Use a decimal number', chapter: C + 'Basics', language: L, xp: 15,
    brief: 'A number with a decimal point is a float. Assign the value 2.5 to a variable named `price` and print it.',
    solution: "price = 2.5\nprint(price)",
    words: ['price', 'print'], shapes: ['price\\s*=\\s*2\\.5']
  }),
  exercise({
    id: 'py-05-multiple-assignment', title: 'Give several names at once', chapter: C + 'Basics', language: L, xp: 15,
    brief: 'One line can give values to several names. Assign 1 to `x` and 2 to `y` in a single statement using the comma form.',
    solution: "x, y = 1, 2",
    words: ['x', 'y'], shapes: ['x\\s*,\\s*y\\s*=\\s*1\\s*,\\s*2']
  }),
  exercise({
    id: 'py-06-strings', title: 'Work with strings', chapter: C + 'Strings', language: L, xp: 20,
    brief: 'A string is written between quotes. Assign the text "Python" to a variable named `language` and print its length with `len`.',
    solution: "language = 'Python'\nprint(len(language))",
    words: ['language', 'len', 'print'], shapes: ['language\\s*=\\s*["\']Python["\']', 'len\\s*\\(']
  }),
  exercise({
    id: 'py-07-string-index', title: 'Take a character from a string', chapter: C + 'Strings', language: L, xp: 20,
    brief: 'The first character of a string is at index 0. Assign the text "Python" to `word` and print the character at index 0 with `word[0]`.',
    solution: "word = 'Python'\nprint(word[0])",
    words: ['word', 'print'], shapes: ['word\\s*\\[\\s*0\\s*\\]']
  }),
  exercise({
    id: 'py-08-string-slice', title: 'Cut a piece out of a string', chapter: C + 'Strings', language: L, xp: 20,
    brief: 'A slice takes a range out of a string. Assign the text "Python" to `word` and print the first three characters with `word[0:3]`.',
    solution: "word = 'Python'\nprint(word[0:3])",
    words: ['word', 'print'], shapes: ['word\\s*\\[\\s*0\\s*:\\s*3\\s*\\]']
  }),
  exercise({
    id: 'py-09-string-methods', title: 'Use the string methods', chapter: C + 'Strings', language: L, xp: 20,
    brief: 'A string carries its own methods. Assign the text "python" to `word` and print it in capitals with `word.upper()`.',
    solution: "word = 'python'\nprint(word.upper())",
    words: ['word', 'upper', 'print'], shapes: ['word\\.upper\\s*\\(']
  }),
  exercise({
    id: 'py-10-fstring', title: 'Put a value inside a string', chapter: C + 'Strings', language: L, xp: 20,
    brief: 'An f-string lets a value sit inside the text. Assign the name "Sara" to `name` and print `f"Hello, {name}"`.',
    solution: "name = 'Sara'\nprint(f'Hello, {name}')",
    words: ['name'], shapes: ['f["\'][^"\']*\\{name\\}[^"\']*["\']']
  }),
  exercise({
    id: 'py-11-boolean', title: 'Hold a yes or no', chapter: C + 'Booleans', language: L, xp: 15,
    brief: 'A boolean is `True` or `False`. Assign `True` to a variable named `is_ready` and print it.',
    solution: "is_ready = True\nprint(is_ready)",
    words: ['is_ready', 'True', 'print'], shapes: ['is_ready\\s*=\\s*True']
  }),
  exercise({
    id: 'py-12-comparison', title: 'Compare two values', chapter: C + 'Booleans', language: L, xp: 20,
    brief: 'A comparison gives a boolean. Write an expression that is `True` when the variable `age` is at least 18, and print it.',
    solution: "age = 18\nprint(age >= 18)",
    words: ["age"], shapes: ['age\\s*>=\\s*18']
  }),
  exercise({
    id: 'py-13-if-statement', title: 'Branch on a condition', chapter: C + 'Conditionals', language: L, xp: 20,
    brief: 'An `if` runs its block only when the condition holds. Write an `if` that prints "Adult" when `age` is at least 18.',
    solution: "age = 18\nif age >= 18:\n    print('Adult')",
    words: ['if', 'age', 'Adult'], shapes: ['if\\s+\\w+\\s*>=\\s*18']
  }),
  exercise({
    id: 'py-14-elif', title: 'Chain the conditions', chapter: C + 'Conditionals', language: L, xp: 20,
    brief: 'An `elif` is checked when the first condition failed. Write an `if` and `elif` that print "Child" under 13 and "Teen" under 18.',
    solution: "age = 15\nif age < 13:\n    print('Child')\nelif age < 18:\n    print('Teen')",
    words: ['if', 'elif'], shapes: ['elif\\s+\\w+']
  }),
  exercise({
    id: 'py-15-else', title: 'Add the other branch', chapter: C + 'Conditionals', language: L, xp: 20,
    brief: 'An `else` runs when nothing above matched. Write an `if` and `elif` for the age checks and an `else` that prints "Adult".',
    solution: "age = 20\nif age < 13:\n    print('Child')\nelif age < 18:\n    print('Teen')\nelse:\n    print('Adult')",
    words: ['if', 'elif', 'else', 'Adult'], shapes: ['else\\s*:']
  }),
  exercise({
    id: 'py-16-ternary', title: 'Write a conditional expression', chapter: C + 'Conditionals', language: L, xp: 25,
    brief: 'A conditional expression picks one of two values. Write an expression that gives "yes" when `n` is even and "no" otherwise, using the `%` operator.',
    solution: "n = 4\nresult = 'yes' if n % 2 == 0 else 'no'\nprint(result)",
    words: ['n', 'yes', 'no'], shapes: ['["\']yes["\']\\s+if\\s+.*%\\s*2\\s*==\\s*0\\s+else\\s+["\']no["\']']
  }),
  exercise({
    id: 'py-17-while-loop', title: 'Repeat with a while loop', chapter: C + 'Loops', language: L, xp: 20,
    brief: 'A `while` loop runs as long as its condition holds. Write a loop that counts an `i` from 1 up to 5 and prints each number.',
    solution: "i = 1\nwhile i < 6:\n    print(i)\n    i += 1",
    words: ['while', 'i'], shapes: ['while\\s+\\w+\\s*<\\s*']
  }),
  exercise({
    id: 'py-18-for-loop', title: 'Repeat with a for loop', chapter: C + 'Loops', language: L, xp: 20,
    brief: 'A `for` loop walks through a sequence. Write a `for` loop that prints the numbers from 1 to 5 using `range`.',
    solution: "for number in range(1, 6):\n    print(number)",
    words: ['for', 'range', 'print'], shapes: ['for\\s+\\w+\\s+in\\s+range\\s*\\(']
  }),
  exercise({
    id: 'py-19-range', title: 'Use a range', chapter: C + 'Loops', language: L, xp: 20,
    brief: 'The `range` function makes the numbers a loop walks through. Write a loop over `range(1, 6)` that prints each number.',
    solution: "for number in range(1, 6):\n    print(number)",
    words: ['for', 'range', 'print'], shapes: ['for\\s+\\w+\\s+in\\s+range\\s*\\(\\s*1\\s*,\\s*6\\s*\\)']
  }),
  exercise({
    id: 'py-20-loop-else', title: 'Use the else of a loop', chapter: C + 'Loops', language: L, xp: 25,
    brief: 'A `for` loop can have an `else` that runs when the loop finished without a `break`. Write a loop over `range(1, 6)` with an `else` that prints "done".',
    solution: "for number in range(1, 6):\n    print(number)\nelse:\n    print('done')",
    words: ['for', 'range', 'else', 'done'], shapes: ["for\\s+\\w+\\s+in\\s+range\\s*\\(\\s*1\\s*,\\s*6\\s*\\)\\s*:\\s*\\n(?:[ \\t]+[^\\n]+\\n)+else\\s*:"]
  }),
  exercise({
    id: 'py-21-list', title: 'Make a list', chapter: C + 'Lists', language: L, xp: 15,
    brief: 'A list holds values in order. Make a list named `fruits` holding "apple", "pear" and "plum", then print it.',
    solution: "fruits = ['apple', 'pear', 'plum']\nprint(fruits)",
    words: ['fruits', 'print'], shapes: ['fruits\\s*=\\s*\\[']
  }),
  exercise({
    id: 'py-22-list-index', title: 'Take an item from a list', chapter: C + 'Lists', language: L, xp: 20,
    brief: 'The first item of a list is at index 0. Make a list `fruits` holding "apple", "pear" and "plum" and print the first item with `fruits[0]`.',
    solution: "fruits = ['apple', 'pear', 'plum']\nprint(fruits[0])",
    words: ['fruits', 'print'], shapes: ['fruits\\s*\\[\\s*0\\s*\\]']
  }),
  exercise({
    id: 'py-23-list-slice', title: 'Cut a piece out of a list', chapter: C + 'Lists', language: L, xp: 20,
    brief: 'A slice takes a range out of a list. Make a list `numbers` holding 1 to 5 and print the first two items with `numbers[:2]`.',
    solution: "numbers = [1, 2, 3, 4, 5]\nprint(numbers[:2])",
    words: ['numbers', 'print'], shapes: ['numbers\\s*\\[\\s*:\\s*2\\s*\\]']
  }),
  exercise({
    id: 'py-24-list-methods', title: 'Use the list methods', chapter: C + 'Lists', language: L, xp: 20,
    brief: 'A list can be asked for its length and can be sorted. Make a list `numbers` holding 3, 1 and 2 and print its length with `len`.',
    solution: "numbers = [3, 1, 2]\nprint(len(numbers))",
    words: ['numbers', 'len', 'print'], shapes: ['len\\s*\\(\\s*numbers\\s*\\)']
  }),
  exercise({
    id: 'py-25-list-append', title: 'Add to a list', chapter: C + 'Lists', language: L, xp: 20,
    brief: 'The `append` method adds an item to the end of a list. Make a list `fruits` holding "apple" and append "pear" to it with `fruits.append`.',
    solution: "fruits = ['apple']\nfruits.append('pear')",
    words: ['fruits', 'append'], shapes: ['fruits\\.append\\s*\\(']
  }),
  exercise({
    id: 'py-26-list-comprehension', title: 'Build a list from a loop', chapter: C + 'Lists', language: L, xp: 25,
    brief: 'A list comprehension builds a list from a loop in one line. Write a comprehension that puts the squares of 0 to 4 into a list called `squares`.',
    solution: "squares = [number * number for number in range(5)]",
    words: ['squares'], shapes: ['\\[[^\\]]*for\\s+\\w+\\s+in\\s+range\\s*\\([^\\]]*\\]']
  }),
  exercise({
    id: 'py-27-dictionary', title: 'Make a dictionary', chapter: C + 'Dictionaries', language: L, xp: 20,
    brief: 'A dictionary holds values under names. Make a dictionary `person` with the key "name" set to "Sara" and the key "age" set to 30.',
    solution: "person = {'name': 'Sara', 'age': 30}",
    words: ['person', 'name', 'Sara', 'age'], shapes: ['person\\s*=\\s*\\{', '["\']name["\']\\s*:']
  }),
  exercise({
    id: 'py-28-dictionary-access', title: 'Read a value out of a dictionary', chapter: C + 'Dictionaries', language: L, xp: 20,
    brief: 'A value is read with its key in square brackets. Make a dictionary `person` with the key "name" set to "Sara" and print `person["name"]`.',
    solution: "person = {'name': 'Sara'}\nprint(person['name'])",
    words: ['person', 'name', 'print'], shapes: ['person\\s*\\[\\s*["\']name["\']\\s*\\]']
  }),
  exercise({
    id: 'py-29-dictionary-loop', title: 'Walk through a dictionary', chapter: C + 'Dictionaries', language: L, xp: 25,
    brief: 'A `for` loop can walk through the keys and the values of a dictionary together. Write a loop over the dictionary `person` that prints each key and each value.',
    solution: "person = {'name': 'Sara', 'age': 30}\nfor key, value in person.items():\n    print(key, value)",
    words: ['person', 'for', 'print'], shapes: ['for\\s+\\w+\\s*,\\s*\\w+\\s+in\\s+\\w+\\.items\\s*\\(']
  }),
  exercise({
    id: 'py-30-function', title: 'Write a function', chapter: C + 'Functions', language: L, xp: 20,
    brief: 'A function is defined with `def` and gives a value back with `return`. Write a function called `greet` that takes a `name` and returns "Hello, " followed by the name.',
    solution: "def greet(name):\n    return 'Hello, ' + name",
    words: ['def', 'greet', 'name', 'return'], shapes: ['def\\s+greet\\s*\\(\\s*name\\s*\\)\\s*:']
  }),
  exercise({
    id: 'py-31-function-default', title: 'Give an argument a default', chapter: C + 'Functions', language: L, xp: 25,
    brief: 'An argument can have a default value. Write a function called `greet` that takes a `name` and a `greeting` that defaults to "Hello", and returns the two joined.',
    solution: "def greet(name, greeting='Hello'):\n    return greeting + ', ' + name",
    words: ['def', 'greet', 'greeting', 'Hello', 'return'],
    shapes: ['def\\s+greet\\s*\\(\\s*name\\s*,\\s*greeting\\s*=\\s*["\']Hello["\']']
  }),
  exercise({
    id: 'py-32-function-keyword', title: 'Call with a keyword', chapter: C + 'Functions', language: L, xp: 25,
    brief: 'An argument can be named at the call. Write a function called `greet` that takes a `name` and a `greeting`, and call it with `greeting="Hi"`.',
    solution: "def greet(name, greeting):\n    return greeting + ', ' + name\n\nprint(greet('Sara', greeting='Hi'))",
    words: ['def', 'greet', 'greeting'], shapes: ['greeting\\s*=\\s*["\']Hi["\']']
  }),
  exercise({
    id: 'py-33-function-args', title: 'Take any number of arguments', chapter: C + 'Functions', language: L, xp: 25,
    brief: 'A `*args` parameter gathers the arguments that are left over. Write a function called `total` that takes `*numbers` and returns their sum.',
    solution: "def total(*numbers):\n    return sum(numbers)",
    words: ['def', 'total', 'numbers', 'return'], shapes: ['def\\s+total\\s*\\(\\s*\\*numbers\\s*\\)']
  }),
  exercise({
    id: 'py-34-function-kwargs', title: 'Take named arguments', chapter: C + 'Functions', language: L, xp: 25,
    brief: 'A `**kwargs` parameter gathers the named arguments. Write a function called `build` that takes `**options` and returns the options.',
    solution: "def build(**options):\n    return options",
    words: ['def', 'build', 'options', 'return'], shapes: ['def\\s+build\\s*\\(\\s*\\*\\*options\\s*\\)']
  }),
  exercise({
    id: 'py-35-lambda', title: 'Write a lambda', chapter: C + 'Functions', language: L, xp: 25,
    brief: 'A lambda is a small function written on one line. Write a lambda that takes an `x` and returns `x` multiplied by 2.',
    solution: "double = lambda x: x * 2",
    words: ['lambda', 'x'], shapes: ['lambda\\s+\\w+\\s*:\\s*\\w+\\s*\\*\\s*2']
  }),
  exercise({
    id: 'py-36-module-import', title: 'Import a module', chapter: C + 'Modules', language: L, xp: 20,
    brief: 'A module is brought in with `import`. Write a statement that imports the `math` module and prints `math.sqrt` of 16.',
    solution: "import math\n\nprint(math.sqrt(16))",
    words: ['import', 'math', 'sqrt', 'print'], shapes: ['import\\s+math', 'math\\.sqrt\\s*\\(']
  }),
  exercise({
    id: 'py-37-class', title: 'Write a class', chapter: C + 'Classes and objects', language: L, xp: 25,
    brief: 'A class is defined with `class` and its own method with `def`. Write a class called `Dog` with an `__init__` that takes a `name` and a `speak` method that returns "Woof".',
    solution: "class Dog:\n    def __init__(self, name):\n        self.name = name\n\n    def speak(self):\n        return 'Woof'",
    words: ['class', 'Dog', 'def', 'name', 'speak', 'return'], shapes: ['class\\s+Dog\\s*:', 'def\\s+__init__\\s*\\(']
  }),
  exercise({
    id: 'py-38-object', title: 'Make an object', chapter: C + 'Classes and objects', language: L, xp: 25,
    brief: 'An object is made by calling the class. Make an object called `rex` of the class `Dog` with the name "Rex" and print `rex.speak()`.',
    solution: "class Dog:\n    def __init__(self, name):\n        self.name = name\n\n    def speak(self):\n        return 'Woof'\n\nrex = Dog('Rex')\nprint(rex.speak())",
    words: ['Dog', 'rex', 'print'], shapes: ['rex\\s*=\\s*Dog\\s*\\(']
  }),
  exercise({
    id: 'py-39-class-attribute', title: 'Set a class attribute', chapter: C + 'Classes and objects', language: L, xp: 25,
    brief: 'A class attribute belongs to the class rather than to one object. Write a class called `Dog` with a class attribute `species` set to "Canis familiaris".',
    solution: "class Dog:\n    species = 'Canis familiaris'",
    words: ['class', 'Dog', 'species'], shapes: ['class\\s+Dog\\s*:\\s*\\n\\s+species\\s*=']
  }),
  exercise({
    id: 'py-40-inheritance', title: 'Inherit from a class', chapter: C + 'Classes and objects', language: L, xp: 25,
    brief: 'A child class takes everything from its parent. Write a class called `Puppy` that extends `Dog` and overrides `speak` to return "Yip".',
    solution: "class Dog:\n    def speak(self):\n        return 'Woof'\n\nclass Puppy(Dog):\n    def speak(self):\n        return 'Yip'",
    words: ['class', 'Puppy', 'Dog', 'speak', 'Yip', 'return'], shapes: ['class\\s+Puppy\\s*\\(Dog\\s*\\):']
  }),
  exercise({
    id: 'py-41-file-write', title: 'Write to a file', chapter: C + 'Files', language: L, xp: 25,
    brief: 'A file is opened with `open` and written with `write`. Write a `with` block that opens "notes.txt" for writing and writes the line "Hello" into it.',
    solution: "with open('notes.txt', 'w', encoding='utf-8') as file:\n    file.write('Hello\\n')",
    words: ['with', 'open', 'notes.txt', 'write'], shapes: ['with\\s+open\\s*\\(\\s*["\']notes\\.txt["\']\\s*,\\s*["\']w["\']']
  }),
  exercise({
    id: 'py-42-file-read', title: 'Read a file', chapter: C + 'Files', language: L, xp: 25,
    brief: 'A file is read with `read` or line by line. Write a `with` block that opens "notes.txt" for reading and prints what it holds with `read()`.',
    solution: "with open('notes.txt', 'r', encoding='utf-8') as file:\n    print(file.read())",
    words: ['with', 'open', 'notes.txt', 'read', 'print'], shapes: ['with\\s+open\\s*\\(\\s*["\']notes\\.txt["\']\\s*,\\s*["\']r["\']']
  }),
  exercise({
    id: 'py-43-json', title: 'Work with JSON', chapter: C + 'Modules', language: L, xp: 25,
    brief: 'JSON becomes Python with `json.loads`. Write a statement that decodes the string `{"a": 1}` into a variable named `data`.',
    solution: "import json\n\ndata = json.loads('{\"a\": 1}')\nprint(data)",
    words: ['json', 'loads', 'data'], shapes: ['json\\.loads\\s*\\(']
  }),
  exercise({
    id: 'py-44-numpy-array', title: 'Make an array with NumPy', chapter: 'Data · NumPy', language: L, xp: 20,
    brief: 'NumPy holds numbers in an array. Write a statement that makes an array called `values` holding 1, 2 and 3 with `np.array`.',
    solution: "import numpy as np\n\nvalues = np.array([1, 2, 3])\nprint(values)",
    words: ['np', 'array', 'values'], shapes: ["\\bvalues\\s*=\\s*np\\.array\\s*\\(\\s*\\[\\s*1\\s*,\\s*2\\s*,\\s*3\\s*,?\\s*\\]"]
  }),
  exercise({
    id: 'py-45-numpy-mean', title: 'Take the mean of an array', chapter: 'Data · NumPy', language: L, xp: 20,
    brief: 'NumPy finds the mean of an array. Write a statement that makes an array `values` of 1, 2 and 3 and prints its mean with `np.mean`.',
    solution: "import numpy as np\n\nvalues = np.array([1, 2, 3])\nprint(np.mean(values))",
    words: ['np', 'mean', 'print'], shapes: ['np\\.mean\\s*\\(']
  }),
  exercise({
    id: 'py-46-pandas-series', title: 'Make a pandas Series', chapter: 'Data · pandas', language: L, xp: 20,
    brief: 'A pandas Series is a column of values with a label. Write a statement that makes a Series called `scores` from the list 80, 90 and 70 with `pd.Series`.',
    solution: "import pandas as pd\n\nscores = pd.Series([80, 90, 70])\nprint(scores)",
    words: ['pd', 'Series', 'scores'], shapes: ["\\bscores\\s*=\\s*pd\\.Series\\s*\\(\\s*\\[\\s*80\\s*,\\s*90\\s*,\\s*70\\s*,?\\s*\\]"]
  }),
  exercise({
    id: 'py-47-pandas-dataframe', title: 'Make a DataFrame', chapter: 'Data · pandas', language: L, xp: 25,
    brief: 'A DataFrame holds rows and columns. Write a statement that makes a DataFrame called `df` from a dictionary of lists with `pd.DataFrame`.',
    solution: "import pandas as pd\n\ndf = pd.DataFrame({\"name\": [\"Mina\", \"Sara\"], \"score\": [72, 91]})\nprint(df)",
    words: ['pd', 'DataFrame', 'df'], shapes: ['pd\\.DataFrame\\s*\\(']
  }),
  exercise({
    id: 'py-48-pandas-filter', title: 'Filter the rows of a DataFrame', chapter: 'Data · pandas', language: L, xp: 25,
    brief: 'A boolean condition picks the rows that match it. Write a statement that keeps only the rows of `df` where the column "score" is at least 80.',
    solution: "import pandas as pd\n\ndf = pd.DataFrame({\"name\": [\"Mina\", \"Sara\", \"Noah\"], \"score\": [72, 91, 80]})\npassing = df.loc[df[\"score\"] >= 80]\nprint(passing)",
    words: ['df', 'score'], shapes: ["\\bdf(?:\\.loc)?\\s*\\[\\s*df\\s*\\[\\s*(['\"])score\\1\\s*\\]\\s*>=\\s*80\\b"]
  }),
  exercise({
    id: 'py-49-matplotlib-plot', title: 'Draw a plot with Matplotlib', chapter: 'Data · Matplotlib', language: L, xp: 25,
    brief: 'Matplotlib draws a figure. Write a statement that imports `matplotlib.pyplot` as `plt`, makes a plot of the list 1, 2 and 3 with `plt.plot` and shows it with `plt.show`.',
    solution: "import matplotlib.pyplot as plt\n\nplt.plot([1, 2, 3])\nplt.show()",
    words: ['matplotlib', 'plt', 'plot', 'show'], shapes: ['import\\s+matplotlib\\.pyplot\\s+as\\s+plt', 'plt\\.plot\\s*\\(']
  }),
  exercise({
    id: 'py-50-matplotlib-labels', title: 'Label the axes', chapter: 'Data · Matplotlib', language: L, xp: 25,
    brief: 'A plot is easier to read when it has labels. Write a statement that draws a plot and then labels the x axis with `plt.xlabel("x")` and the y axis with `plt.ylabel("y")`.',
    solution: "import matplotlib.pyplot as plt\n\nplt.plot([1, 2, 3])\nplt.xlabel(\"x\")\nplt.ylabel(\"y\")\nplt.show()",
    words: ['plt', 'xlabel', 'ylabel'], shapes: ["plt\\.xlabel\\s*\\(\\s*(['\"])x\\1","plt\\.ylabel\\s*\\(\\s*(['\"])y\\1"]
  })
];

// The gRPC labs that were harvested from the IMON collection are
// kept, so the file holds both the language lessons and the labs.
const file = new URL('../docs/data/lab-track-python.json', import.meta.url);
const existing = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : { exercises: [] };
const harvested = (existing.exercises || []).filter(e => String(e.source || '').startsWith('imon-labs#'));
const ids = new Set(harvested.map(e => e.id));
const added = exercises.filter(e => !ids.has(e.id));

await writeTrack('python', [...exercises.slice(0, 0), ...harvested, ...added]);
