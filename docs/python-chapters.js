/**
 * The Python & Data Lab chapters.
 *
 * The data workbench: Python for the analysis, NumPy and pandas for the
 * numbers, Matplotlib for the picture, and gRPC for talking to another
 * service. Each chapter carries a goal, the study material with worked
 * examples, the exam instructions and the outcome, so the panel above
 * the rail teaches before the task is attempted.
 */

/** The course card the catalog shows for this track. */
export const PYTHON_COURSE = {
  name: 'The Data Bench: Python, NumPy, pandas & Matplotlib',
  level: 'Beginner to Intermediate',
  hours: 'About 40 hours',
  free: true,
  topics: [
    'Values, names and the basic types',
    'Strings and what you can do to them',
    'Booleans and comparisons',
    'Conditionals and the conditional expression',
    'Loops and the else of a loop',
    'Lists and the list methods',
    'Dictionaries and walking through them',
    'Functions, defaults, args and kwargs',
    'Modules, packages and JSON',
    'Classes, objects and inheritance',
    'Reading and writing files',
    'NumPy arrays and the arithmetic on them',
    'pandas Series and DataFrames',
    'Matplotlib and a labelled plot',
    'gRPC services and clients'
  ],
  outcome: 'Do the data work: write Python that reads, cleans and summarises a dataset, put it in the right shape with pandas and show it with a plot.',
  needs: 'No prior Python experience needed. Python, NumPy, pandas and Matplotlib are all free and install with one command. Every exercise is a snippet you can run.',
  tools: [
    {
      name: 'Python',
      purpose: 'The language the whole data stack is written in. The interpreter runs the code, and the standard library covers files, JSON, dates, maths and the rest without anything else installed.',
      download: 'https://www.python.org/downloads/',
      linkText: 'Free from python.org',
      tutorial: [
        'Download the installer for your platform and run it. On Windows tick "Add python.exe to PATH" before you install.',
        'Open a terminal and run "python3 --version". On Windows the command may be "python" instead.',
        'Run "python3" on its own to get a prompt where you type Python and see the answer straight away.',
        'Write a file called hello.py and run "python3 hello.py" to execute it.',
        'Install the extra libraries with "python3 -m pip install numpy pandas matplotlib".'
      ],
      code: 'python3 --version      the interpreter\npython3 script.py      run a file\npython3                the prompt\npython3 -m pip install numpy pandas matplotlib'
    },
    {
      name: 'NumPy',
      purpose: 'The array library underneath pandas and every scientific calculation in Python. A NumPy array holds numbers in one block of memory, and the arithmetic on it happens to every element at once without a Python loop.',
      download: 'https://numpy.org/install/',
      linkText: 'Install guide at numpy.org',
      tutorial: [
        'Install it with "python3 -m pip install numpy".',
        'Open a terminal and run "python3" to get the prompt.',
        'Type "import numpy as np" and then "np.array([1, 2, 3])" to make your first array.',
        'Type "arr * 2" and watch every element double, which is the thing a plain Python list cannot do.',
        'Check the version with "np.__version__" so you know what you have installed.'
      ],
      code: 'import numpy as np\n\narr = np.array([1, 2, 3])\nprint(arr * 2)        # [2 4 6]\nprint(arr.mean())    # 2.0\nprint(arr.shape)     # (3,)'
    },
    {
      name: 'pandas',
      purpose: 'The table library. It holds the data in rows and columns with labels on both, which is what makes it possible to ask a dataset a question without writing the loop yourself.',
      download: 'https://pandas.pydata.org/docs/getting_started/install.html',
      linkText: 'Install guide at pandas.pydata.org',
      tutorial: [
        'Install it with "python3 -m pip install pandas".',
        'Make a DataFrame from a dictionary of lists: "df = pd.DataFrame({"name": ["a"], "score": [42]})".',
        'Print "df.head()" to see the first rows and "df.describe()" to see the summary of every column.',
        'Filter it: "df[df[\'score\'] >= 50]" keeps only the rows that match.',
        'Install matplotlib as well so a chart is one call away: "pip install matplotlib".'
      ],
      code: 'import pandas as pd\n\ndf = pd.DataFrame({"name": ["Imon", "Ada"], "score": [42, 91]})\nprint(df.head())\nprint(df[df["score"] >= 50])'
    }
  ]
};

/** The chapter material, keyed by the chapter name the track shows. */
export const PYTHON_CHAPTERS = {
  'Python · Basics': {
    goal: 'Hold values in Python and know what each type is for.',
    material: [
      {
        title: 'Names and values',
        body: 'A name is bound to a value with `=`. A name that does not change is written `const` in some languages and `uppercase` here by convention, but Python has no keyword for it — the convention is the rule.',
        code: 'score = 42\nname = "Imon"\nready = True\n\nprint(score, name, ready)\n\n# PEP 8 says constants are written in capitals:\nMAX_SCORES = 100',
        video: {
          url: 'https://www.youtube.com/watch?v=rfscVS0vtbw',
          title: 'Learn Python — full course for beginners',
          author: 'freeCodeCamp.org',
          caption: 'The whole language in one course, which is worth watching once before you start the exercises.'
        }
      },
      {
        title: 'The types you will meet',
        body: 'Python has an `int` for whole numbers, a `float` for decimals, a `str` for text, a `bool` for yes or no, and a `list` for a sequence. `type` tells you what a value is.',
        code: 'print(type(42))       # <class \'int\'>\nprint(type(19.99))    # <class \'float\'>\nprint(type("hello"))  # <class \'str\'>\nprint(type(True))     # <class \'bool\'>\nprint(type([1, 2]))    # <class \'list\'>'
      },
      {
        title: 'Integers and decimals',
        body: 'Python has two number types and the division operator behaves differently between them. Dividing two integers gives a float, while floor division rounds down toward negative infinity. For negative operands, that is different from dropping the fractional part.',
        code: 'print(7 / 2)      # 3.5   a float, always\nprint(7 // 2)     # 3     the whole part\nprint(7 % 2)      # 1     the remainder\n\nprint(-7 // 2)    # -4    rounds down, not toward zero\nprint(10 ** 3)    # 1000  a power',
        chart: {
          kind: 'bar',
          title: 'What the two number types get wrong',
          caption: 'The floating point number cannot hold 0.1 exactly, so the error accumulates. The Decimal type holds the number as written.',
          data: [
            { label: '0.1 + 0.2 with float', value: 0.30000000000000004, color: '#f92672' },
            { label: '0.1 + 0.2 with Decimal', value: 0.3, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'The Decimal type',
        body: 'A float is stored as a binary fraction, so 0.1 + 0.2 is not exactly 0.3. When the numbers are money or anything else that has to add up exactly, the Decimal type holds the value as a decimal instead.',
        code: 'from decimal import Decimal\n\nprint(0.1 + 0.2)                    # 0.30000000000000004\n\na = Decimal("0.1")\nb = Decimal("0.2")\nprint(a + b)                        # 0.3\nexact = Decimal("19.99") * 3        # 59.97'
      },
      {
        title: 'Several names at once',
        body: 'Python can bind several names in one statement. The values on the right are evaluated before Python assigns them to the names on the left. That is why swapping two names works without a temporary variable.',
        code: 'x, y = 10, 20\nx, y = y, x        # swap\nprint(x, y)        # 20 10\n\na = b = 0        # both start at zero\n\nfirst, *rest = [1, 2, 3, 4]\nprint(first, rest)   # 1 [2, 3, 4]'
      }
    ],
    exam: 'Bind a name to each of the basic types, do a division that gives a float and one that gives a whole number, and say why Decimal is used for money.',
    outcome: 'You can hold values in Python and know what type each one is without checking.'
  },

  'Python · Strings': {
    goal: 'Work with text: index it, cut it, and build it.',
    material: [
      {
        title: 'Strings are sequences',
        body: 'A string is a sequence of characters, and it can be indexed. The index starts at zero, a negative index counts from the end, and indexing past the end is an error.',
        code: 'name = "Imon"\n\nprint(name[0])      # I\nprint(name[-1])     # n, the last character\nprint(len(name))    # 4\n\n# name[10]         IndexError: string index out of range'
      },
      {
        title: 'Slicing',
        body: 'A slice takes a piece out with a start and an end, and the end is not included. Leaving one out means the beginning or the end of the string.',
        code: 'name = "Imon Arab"\n\nprint(name[0:4])     # Imon\nprint(name[5:])      # Arab\nprint(name[:4])      # Imon\nprint(name[-4:])     # Arab\nprint(name[::2])     # Imn rb, every second character'
      },
      {
        title: 'The string methods',
        body: 'The methods on a string do the common jobs. They do not change the string — strings are immutable — so they return a new one.',
        code: 'text = "  Classes, Lists  "\n\nprint(text.strip())          # "Classes, Lists"\nprint(text.upper())          # "  CLASSES, LISTS  "\nprint(text.replace(",", "|")) # "  Classes| Lists  "\nprint(text.split(", "))       # [\'Classes\', \'Lists\']\nprint("Classes".startswith("C"))   # True',
        chart: {
          kind: 'bar',
          title: 'The string methods you will use daily',
          caption: 'Most of the work on a string is done by one of these five.',
          data: [
            { label: 'strip()', value: 1, color: '#65b2ff' },
            { label: 'split()', value: 1, color: '#95ffa4' },
            { label: 'replace()', value: 1, color: '#ffb86c' },
            { label: 'join()', value: 1, color: '#b9a6ff' },
            { label: 'startswith()', value: 1, color: '#63f2f1' }
          ]
        }
      },
      {
        title: 'Interpolation with f-strings',
        body: 'An f-string puts values into a string, and the braces can hold an expression. It is the way to build a message, and it is the readable one.',
        code: 'name = "Imon"\nscore = 42\nprice = 19.99\n\nprint(f"{name} scored {score} points")\nprint(f"the price is {price * 2:.2f}")   # the price is 39.98\nprint(f"{score:>5}|{score:<5}|{score:^5}")  # padded either side'
      },
      {
        title: 'Joining and splitting',
        body: 'A list of strings is joined into one with a separator, and a string is split into a list with one. The two are opposites and they are used together a great deal.',
        code: 'parts = ["Classes", "Lists", "Streams"]\n\nprint("-".join(parts))     # Classes-Lists-Streams\nprint(", ".join(parts))    # Classes, Lists, Streams\n\nline = "Classes, Lists, Streams"\nprint(line.split(", "))    # [\'Classes\', \'Lists\', \'Streams\']\nprint(line.split(", ", 1)) # [\'Classes\', \'Lists, Streams\']'
      }
    ],
    exam: 'Take a character out of a string, cut a slice out of it, and build a message with an f-string.',
    outcome: 'You can pull text apart and put it back together without leaving the language.'
  },

  'Python · Booleans': {
    goal: 'Hold a yes or no and compare values.',
    material: [
      {
        title: 'True and False',
        body: 'A boolean is one of two values. They are written with a capital letter, and they are what a condition is tested against.',
        code: "ready = True\ndone = False\n\nprint(type(ready))    # <class 'bool'>\nprint(ready and done)   # False"
      },
      {
        title: 'Comparing',
        body: 'The comparison operators return a boolean. `==` asks whether two values are equal, `!=` whether they are not, and the ordering ones compare size.',
        code: 'print(42 == 42)        # True\nprint(42 != 43)        # True\nprint(42 < 43)         # True\nprint(42 <= 42)        # True\nprint("a" < "b")        # True, strings compare alphabetically'
      },
      {
        title: 'Chained comparisons',
        body: 'Python lets you write a range as one expression, which reads the way you would say it. `a <= b <= c` asks both questions and short-circuits when the first is false.',
        code: 'score = 72\n\nprint(70 <= score <= 79)     # True\n\n# this is the same as:\nprint(score >= 70 and score <= 79)'
      },
      {
        title: 'Truthiness',
        body: 'Almost anything can be used where a boolean is wanted. Empty things are false and everything else is true, and `bool()` makes the question explicit.',
        code: 'print(bool(0))        # False\nprint(bool(""))       # False\nprint(bool([]))       # False\nprint(bool(None))     # False\nprint(bool(42))       # True\n\nif topics:              # an empty list is false\n    print("there is something")'
      },
      {
        title: 'The boolean operators',
        body: '`and` and `or` short-circuit, which means the right side is not even evaluated when the answer is already known. `not` flips a value.',
        code: 'ready = True\ncount = 0\n\nprint(not ready)         # False\nprint(ready and count)   # 0, the right side is returned\nprint(ready or count)    # True\n\n# and returns the first false, or the last value\n# or returns the first true, or the last value'
      }
    ],
    exam: 'Write a comparison that checks a value is in a range, and say what truthiness means.',
    outcome: 'You can test a value and write a condition that reads the way you would say it.'
  },

  'Python · Conditionals': {
    goal: 'Choose between paths.',
    material: [
      {
        title: 'if, elif, else',
        body: 'The branches are tried in order and the first one that matches runs. The else branch is optional and runs when nothing else did.',
        code: 'score = 72\n\nif score >= 90:\n    print("A")\nelif score >= 70:\n    print("B")\nelse:\n    print("C")'
      },
      {
        title: 'Indentation is the syntax',
        body: 'Python does not use braces. The block under a branch is whatever is indented under it, so the indentation is not decoration — it is the structure of the program.',
        code: 'if ready:\n    print("starting")\n    print("still going")\nprint("always runs")\n\n# four spaces is the convention, and a tab is a different character'
      },
      {
        title: 'The conditional expression',
        body: 'A conditional expression is an if/else in the middle of a value. It is handy in an assignment, and it is worth keeping short, because a long one is harder to read than the block form.',
        code: 'score = 72\n\ngrade = "A" if score >= 90 else "B" if score >= 70 else "C"\n\nlabel = "pass" if score >= 50 else "fail"\nprint(label)'
      },
      {
        title: 'Chained conditions',
        body: 'Boolean operators combine conditions, and `and` binds tighter than `or`. Parentheses make the order explicit, and when the meaning is not obvious you should write them.',
        code: 'age = 21\nhas_ticket = True\n\nif age >= 18 and has_ticket:\n    print("in")\n\nif age < 12 or age > 65:\n    print("free")\n\nif (age < 12 or age > 65) and has_ticket:\n    print("child or senior, with a ticket")'
      }
    ],
    exam: 'Write an if/elif/else chain and a conditional expression, and say what the else branch runs when.',
    outcome: 'You can make a program take different paths and read a condition correctly.'
  },

  'Python · Loops': {
    goal: 'Repeat work over a range, a list or a condition.',
    material: [
      {
        title: 'The for loop',
        body: 'A for loop walks through anything that can be iterated — a list, a string, a range of numbers — and binds each item to the name you give it. The block runs once per item.',
        code: 'topics = ["Classes", "Lists", "Streams"]\n\nfor topic in topics:\n    print(topic)\n\nfor letter in "Hi":\n    print(letter)      # H, then i'
      },
      {
        title: 'range',
        body: '`range` makes the sequence of numbers a for loop walks through. The end is never included, and it can be given a start, a stop and a step.',
        code: 'for i in range(5):\n    print(i)             # 0 1 2 3 4\n\nfor i in range(2, 10, 2):\n    print(i)             # 2 4 6 8\n\nfor i in range(5, 0, -1):\n    print(i)             # 5 4 3 2 1'
      },
      {
        title: 'The while loop',
        body: 'A while loop repeats as long as its condition is true, and the condition is checked before every pass. It is the right loop when you do not know how many passes there will be.',
        code: 'count = 0\n\nwhile count < 3:\n    print(count)\n    count += 1\n\n# the body must change the condition, or it never ends'
      },
      {
        title: 'break and continue',
        body: '`break` leaves the loop. `continue` skips to the next pass. Both apply to the loop they are written in and only that one.',
        code: 'for topic in topics:\n    if topic == "Lists":\n        continue\n    if topic == "Streams":\n        break\n    print(topic)         # only Classes'
      },
      {
        title: 'The else of a loop',
        body: 'A loop can have an else clause, and it runs when the loop finished without a `break`. It is the natural place for the "nothing was found" case.',
        code: 'def find(target):\n    for topic in topics:\n        if topic == target:\n            return topic\n    else:\n        return "not found"\n\nprint(find("Lists"))      # Lists\nprint(find("Generics"))   # not found'
      }
    ],
    exam: 'Write a for loop over a range, a while loop with a counter, and use the else of a loop.',
    outcome: 'You can repeat work in Python and control when the repetition ends.'
  },

  'Python · Lists': {
    goal: 'Hold an ordered list and work with it.',
    material: [
      {
        title: 'Making a list',
        body: 'A list is written with square brackets and holds values in order. A list is mutable, so it can be changed after it is made, and a list of the same size holds values of different types.',
        code: 'empty = []\ntopics = ["Classes", "Lists", "Streams"]\nmixed = ["Classes", 3, 19.99, True]\n\nprint(topics[0])      # Classes\nprint(topics[-1])     # Streams\nprint(len(topics))    # 3'
      },
      {
        title: 'Slicing a list',
        body: 'A list is sliced the same way a string is. The result is a new list, so slicing does not change the original.',
        code: 'topics = ["Classes", "Lists", "Streams", "Generics"]\n\nprint(topics[1:3])     # [\'Lists\', \'Streams\']\nprint(topics[:2])      # [\'Classes\', \'Lists\']\nprint(topics[::2])     # every second item\nprint(topics[::-1])    # reversed'
      },
      {
        title: 'The list methods',
        body: 'The methods on a list are how it is changed. `append` adds to the end, `insert` puts an item at a position, `remove` takes one out by value and `pop` takes one out by position and hands it back.',
        code: 'topics = ["Classes", "Lists"]\n\ntopics.append("Streams")\ntopics.insert(0, "Basics")\ntopics.remove("Lists")\nlast = topics.pop()\n\nprint(topics)      # [\'Basics\', \'Classes\']\nprint(last)        # Streams'
      },
      {
        title: 'Adding to a list',
        body: 'There are four ways to grow a list and they are not the same. `append` adds one item, `extend` adds every item of another list, `insert` puts one item at a position and the `+` operator makes a new list.',
        code: 'a = [1, 2]\nb = [3, 4]\n\na.append(3)          # a is [1, 2, 3]\nb.extend([5, 6])     # b is [3, 4, 5, 6]\na.insert(0, 0)      # a is [0, 1, 2, 3]\nc = a + b            # c is a new list, a and b are unchanged'
      },
      {
        title: 'Building a list from something',
        body: 'A comprehension builds a list out of a loop in one line. It reads as "for this item, give me this", and it is the normal way to transform a list.',
        code: 'scores = [42, 91, 77]\n\ndoubled = [score * 2 for score in scores]\npassed = [score for score in scores if score >= 70]\nlabels = ["F" if score < 50 else "P" for score in scores]\n\nprint(doubled)   # [84, 182, 154]\nprint(passed)    # [91, 77]'
      }
    ],
    exam: 'Make a list, add to it three different ways, slice it and build a new one with a comprehension.',
    outcome: 'You can hold an ordered list in Python and transform it without a loop that builds one by hand.'
  },

  'Python · Dictionaries': {
    goal: 'Hold values under keys.',
    material: [
      {
        title: 'Making a dictionary',
        body: 'A dictionary maps keys to values, and it is written with curly brackets. The keys are unique and they have to be hashable, so a string, a number or a tuple but not a list.',
        code: 'scores = {"Imon": 42, "Ada": 91}\nempty = {}\n\nprint(scores["Imon"])      # 42\nprint(len(scores))          # 2'
      },
      {
        title: 'Reading a value safely',
        body: 'Reading a key that is not there raises a KeyError. `get` gives you a fallback instead, and `in` asks whether the key is there at all.',
        code: 'scores = {"Imon": 42}\n\nprint(scores.get("Ada"))              # None\nprint(scores.get("Ada", 0))          # 0\nprint("Ada" in scores)               # False\n\nscores["Ada"] = 91\nscores.setdefault("Grace", 77)      # adds only if it is missing'
      },
      {
        title: 'Walking through a dictionary',
        body: 'A for loop over a dictionary gives the keys. `.items()` gives the keys and the values together, and `.keys()` and `.values()` give one side each.',
        code: 'scores = {"Imon": 42, "Ada": 91}\n\nfor name in scores:\n    print(name)\n\nfor name, score in scores.items():\n    print(name, score)\n\nprint(list(scores.keys()))\nprint(list(scores.values()))'
      },
      {
        title: 'Counting with a dictionary',
        body: 'A dictionary is the usual way to count things. `get` with a default of zero gives the running count without needing to check whether the key exists first.',
        code: 'words = ["a", "b", "a", "c", "a", "b"]\ncounts = {}\n\nfor word in words:\n    counts[word] = counts.get(word, 0) + 1\n\nprint(counts)   # {\'a\': 3, \'b\': 2, \'c\': 1}'
      },
      {
        title: 'Removing and merging',
        body: '`pop` removes a key and hands back the value, `del` removes it without one, and the `|` operator merges two dictionaries into a new one.',
        code: 'scores = {"Imon": 42, "Ada": 91}\n\nlast = scores.pop("Ada")\ndel scores["Imon"]\n\nmerged = {"Imon": 42} | {"Ada": 91}\nprint(merged)   # {\'Imon\': 42, \'Ada\': 91}'
      }
    ],
    exam: 'Make a dictionary, read a key that may be missing, count how many times each word appears and walk through the pairs.',
    outcome: 'You can hold keyed data in Python and use it to count and group.'
  },

  'Python · Functions': {
    goal: 'Write functions that take what they need and return what they produce.',
    material: [
      {
        title: 'Defining and calling',
        body: '`def` names a function, the parameters go in the brackets and `return` hands a value back. A function that returns nothing just ends.',
        code: 'def greet(name):\n    return f"Hello, {name}"\n\ndef log(message):\n    print(message)\n\nprint(greet("Imon"))'
      },
      {
        title: 'Default arguments',
        body: 'A parameter can have a default, and then the caller may leave it out. The defaults have to come after the ones that do not, because Python matches the arguments by position.',
        code: 'def greet(name, greeting="Hello"):\n    return f"{greeting}, {name}"\n\nprint(greet("Imon"))\nprint(greet("Imon", "Good morning"))'
      },
      {
        title: 'Keyword arguments',
        body: 'A call can name the arguments, and then the order stops mattering. This is what makes a function with several parameters readable at the call site.',
        code: 'def connect(host, port=5432, timeout=30, secure=False):\n    return f"{host}:{port} timeout={timeout} secure={secure}"\n\nprint(connect("db.internal"))\nprint(connect("db.internal", timeout=5, secure=True))'
      },
      {
        title: '*args and **kwargs',
        body: 'A parameter with a single star collects any extra positional arguments into a tuple, and a parameter with a double star collects any extra keyword arguments into a dictionary. It is how a function takes any number of things.',
        code: 'def total(*args):\n    return sum(args)\n\ndef report(**fields):\n    for key, value in fields.items():\n        print(key, value)\n\nprint(total(1, 2, 3))          # 6\nreport(name="Imon", score=42)'
      },
      {
        title: 'Scope',
        body: 'A name assigned inside a function is local to it, and a name assigned outside is global. Reading a global works; assigning to one needs the `global` keyword, and the usual advice is not to.',
        code: 'count = 0\n\ndef add(n):\n    global count      # assignment, so it says so\n    count += n\n\ndef read():\n    return count      # reading a global is fine\n\nadd(5)\nprint(read())        # 5'
      }
    ],
    exam: 'Write a function with a default argument, call it with a keyword argument and write one that takes any number of arguments.',
    outcome: 'You can write functions with a clear signature and reuse them everywhere.'
  },

  'Python · Modules': {
    goal: 'Split a program into files and read and write JSON.',
    material: [
      {
        title: 'Importing',
        body: 'An import brings names in from another module. A plain import gives you the module, a `from` import gives you the names inside it, and `as` renames what you brought in.',
        code: 'import math\nmath.sqrt(16)            # 4.0\n\nfrom pathlib import Path\nPath("notes.txt").exists()\n\nimport numpy as np\nnp.array([1, 2, 3])'
      },
      {
        title: 'Your own modules',
        body: 'A file of Python code with no extension is a module. Put it beside your script and import it by name, and make sure the name is not one of the standard library.',
        code: '# topics.py\nTOPICS = ["Classes", "Lists"]\n\ndef summary():\n    return f"{len(TOPICS)} topics"\n\n# main.py\nimport topics\nprint(topics.summary())\n\n# python3 main.py'
      },
      {
        title: 'The standard library',
        body: 'The standard library is large and it ships with Python. These are the ones a data job reaches for: the maths, the dates, the paths, the random numbers and the statistics.',
        code: 'import math\nimport datetime\nimport random\nimport statistics\nfrom pathlib import Path\n\nprint(math.sqrt(16))\nprint(datetime.date.today())\nprint(random.choice(["a", "b", "c"]))\nprint(statistics.mean([42, 91, 77]))'
      },
      {
        title: 'JSON',
        body: 'JSON is the format APIs and files use for structured text. The `json` module turns it into Python dictionaries and lists and back again.',
        code: 'import json\n\ndata = {"name": "Imon", "scores": [42, 91], "active": True}\n\ntext = json.dumps(data, indent=2)\nprint(text)\n\nback = json.loads(text)\nprint(back["scores"][0])      # 42\n\nwith open("data.json", "w") as handle:\n    json.dump(data, handle, indent=2)'
      }
    ],
    exam: 'Import a module and a name from a module, and write a dictionary out as JSON and read it back.',
    outcome: 'You can split a program into modules and work with the JSON that most data arrives in.'
  },

  'Python · Classes and objects': {
    goal: 'Bundle data and behaviour into a type of your own.',
    material: [
      {
        title: 'A class and an object',
        body: 'A class is a blueprint and an object is one thing made from it. `self` is the object being worked on, and it is the first parameter of every method.',
        code: 'class Topic:\n    def __init__(self, title):\n        self.title = title\n        self.exercises = 0\n\n    def add_exercise(self):\n        self.exercises += 1\n\njava = Topic("Classes")\njava.add_exercise()\n\nprint(java.title)        # Classes\nprint(java.exercises)    # 1'
      },
      {
        title: 'A class attribute',
        body: 'A variable defined in the body of the class belongs to the class itself and is shared by every object. A variable defined with `self` in a method belongs to that one object.',
        code: 'class Topic:\n    collection = "Notes"     # a class attribute\n\n    def __init__(self, title):\n        self.title = title  # an instance attribute\n\nprint(Topic.collection)     # Notes\nprint(Topic("Classes").collection)   # Notes, shared'
      },
      {
        title: 'Methods and the string form',
        body: 'A method is a function defined in the class. `__str__` says how the object should look when it is printed or turned into a string, and it is worth writing.',
        code: 'class Topic:\n    def __init__(self, title, exercises):\n        self.title = title\n        self.exercises = exercises\n\n    def __str__(self):\n        return f"{self.title} ({self.exercises} exercises)"\n\n    def is_complete(self):\n        return self.exercises >= 10\n\njava = Topic("Classes", 12)\nprint(java)             # Classes (12 exercises)\nprint(java.is_complete())   # True'
      },
      {
        title: 'Inheritance',
        body: "A class can extend another and inherit its methods. `super()` calls the parent's version, which is how a child constructor runs the parent's setup first.",
        code: 'class CourseItem:\n    def __init__(self, title):\n        self.title = title\n\n    def describe(self):\n        return f"Item: {self.title}"\n\nclass Topic(CourseItem):\n    def __init__(self, title, exercises):\n        super().__init__(title)\n        self.exercises = exercises\n\n    def describe(self):\n        return super().describe() + f" with {self.exercises} exercises"\n\nprint(Topic("Classes", 12).describe())'
      }
    ],
    exam: 'Write a class with an initialiser, a method and an instance attribute, and say what a class attribute is.',
    outcome: 'You can model a thing as a class and give it the behaviour it needs.'
  },

  'Python · Files': {
    goal: 'Read from and write to files.',
    material: [
      {
        title: 'Reading a whole file',
        body: 'The `open` function opens a file and gives you a handle. The `read` method takes the whole thing, `readline` takes one line and `readlines` takes a list of them. The file is closed with `with`.',
        code: 'with open("notes.txt", "r") as handle:\n    text = handle.read()\n\nwith open("notes.txt") as handle:\n    lines = handle.readlines()\n\nwith open("notes.txt") as handle:\n    first = handle.readline()'
      },
      {
        title: 'Writing',
        body: 'The mode decides what happens. `w` writes and replaces the file, `a` appends to the end, and `x` fails if the file is already there. The `with` block closes the file for you.',
        code: 'with open("notes.txt", "w") as handle:\n    handle.write("Classes\\n")\n    handle.write("Lists\\n")\n\nwith open("notes.txt", "a") as handle:\n    handle.write("Streams\\n")\n\nwith open("new.txt", "x") as handle:   # fails if it exists\n    handle.write("hello")'
      },
      {
        title: 'Walking a file line by line',
        body: 'A file object is iterable, so a for loop over it gives one line at a time. This is the way to read a file that is too big to hold in memory.',
        code: 'with open("notes.txt") as handle:\n    for number, line in enumerate(handle, start=1):\n        print(f"{number}: {line.rstrip()}")'
      },
      {
        title: 'Paths',
        body: 'The `pathlib` module handles paths as objects rather than strings, so joining them and asking whether a file is there does not need string surgery.',
        code: 'from pathlib import Path\n\npath = Path("data") / "notes.txt"\n\nprint(path.name)          # notes.txt\nprint(path.parent)        # data\nprint(path.exists())\nprint(path.suffix)        # .txt\n\nfor file in Path("data").glob("*.txt"):\n    print(file)'
      }
    ],
    exam: 'Write a file, read it back line by line and say why the `with` form is the right one.',
    outcome: 'You can get data into a Python program and put results back out again.'
  },

  'Data · NumPy': {
    goal: 'Hold numbers in an array and do arithmetic on all of them at once.',
    material: [
      {
        title: 'An array',
        body: 'A NumPy array holds numbers of one type in one block of memory. Unlike a list, the arithmetic on it applies to every element, which is both faster and shorter.',
        code: 'import numpy as np\n\nscores = np.array([42, 91, 77])\n\nprint(scores.shape)     # (3,)\nprint(scores.dtype)     # int64\nprint(scores * 2)       # [ 84 182 154]  every element doubled\n\n# a plain Python list would fail here:\n# [42, 91, 77] * 2  ->  [42, 91, 77, 42, 91, 77]'
      },
      {
        title: 'Indexing and slicing',
        body: 'An array is indexed like a list and sliced like a list. The difference is that a slice of an array is a view onto the same memory, so changing it changes the original.',
        code: 'scores = np.array([42, 91, 77, 55])\n\nprint(scores[0])       # 42\nprint(scores[1:3])     # [91 77]\nprint(scores[scores > 60])   # [91 77]  a boolean mask\n\nview = scores[0:2]\nview[0] = 100\nprint(scores[0])       # 100, the same memory\n\ncopy = scores.copy()  # now it is separate'
      },
      {
        title: 'Two-dimensional arrays',
        body: 'A matrix is an array of arrays, and the shape says how many rows and columns it has. The shape is the first thing to check when the arithmetic does not do what you expected.',
        code: 'import numpy as np\n\ngrid = np.array([[1, 2, 3],\n                 [4, 5, 6]])\n\nprint(grid.shape)        # (2, 3)\nprint(grid[0, 1])        # 5\nprint(grid.sum(axis=0))  # [5 7 9]  down the columns\nprint(grid.sum(axis=1))  # [6 15]   across the rows'
      },
      {
        title: 'The summary statistics',
        body: 'NumPy has the summary numbers built in and they all work on the whole array at once. The mean is the average, the median is the middle value and the standard deviation says how spread out the numbers are.',
        code: 'import numpy as np\n\nscores = np.array([42, 91, 77, 55, 88])\n\nprint(scores.mean())   # 70.6\nprint(scores.median())  # 77.0\nprint(scores.std())    # 18.35\nprint(scores.min(), scores.max())\n\nprint(np.argmax(scores))   # 1, the index of the largest',
        chart: {
          kind: 'bar',
          title: 'The summary statistics of one array',
          caption: 'The mean moves with the outliers; the median does not. That difference is why a median is often the safer summary.',
          data: [
            { label: 'Mean', value: 50.5, color: '#65b2ff' },
            { label: 'Median', value: 50.5, color: '#95ffa4' },
            { label: 'Minimum', value: 1, color: '#ffb86c' },
            { label: 'Maximum', value: 100, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'Broadcasting',
        body: 'When two arrays do not have the same shape, NumPy fits the smaller one into the larger one rather than complaining. That is why a row of values can be multiplied by a whole matrix.',
        code: 'import numpy as np\n\ngrid = np.array([[1, 2, 3],\n                 [4, 5, 6]])\n\nprint(grid + np.array([10, 20, 30]))   # each row gets the offsets\nprint(grid * 2)                       # every element\n\n# the shapes do not have to match exactly:\n# [3] fits into [2, 3] by being repeated down each row',
        chart: {
          kind: 'meters',
          title: 'How the shapes are matched',
          caption: 'The smaller shape is repeated across the larger one until the two agree. A dimension of one is the one that repeats.',
          data: [
            { label: 'Column of 3 rows', value: 3, max: 6, color: '#65b2ff' },
            { label: 'Row of 6 columns', value: 6, max: 6, color: '#95ffa4' },
            { label: 'Result', value: 6, max: 6, color: '#ffb86c' }
          ]
        }
      }
    ],
    exam: 'Make an array, take the mean of it, and explain why multiplying the array by two is not the same as multiplying a list by two.',
    outcome: 'You can hold numbers in an array and get the summary of a whole dataset in one line.'
  },

  'Data · pandas': {
    goal: 'Put data in tables and ask questions of them.',
    material: [
      {
        title: 'A Series',
        body: 'A Series is a labelled column of values. The label is the index, and it is what makes a pandas object different from a NumPy array: every value has a name.',
        code: 'import pandas as pd\n\nscores = pd.Series([42, 91, 77], index=["Imon", "Ada", "Grace"])\n\nprint(scores["Ada"])       # 91\nprint(scores.mean())\nprint(scores.sort_values(ascending=False))'
      },
      {
        title: 'A DataFrame',
        body: 'A DataFrame is a table of columns, each one a Series with the same index. The most common way to make one is from a dictionary of lists, and the keys become the column names.',
        code: 'import pandas as pd\n\ndata = {\n    "name": ["Imon", "Ada", "Grace"],\n    "score": [42, 91, 77],\n    "passed": [False, True, True]\n}\n\ndf = pd.DataFrame(data)\nprint(df)\nprint(df.columns.tolist())\nprint(df.shape)        # (3, 3)'
      },
      {
        title: 'Selecting',
        body: 'A column is picked with square brackets and the row index with `loc`. `iloc` selects by position instead of by label, which matters when the index is not a plain range.',
        code: 'import pandas as pd\n\ndf = pd.DataFrame({"name": ["Imon", "Ada"], "score": [42, 91]})\n\nprint(df["score"])             # a column\nprint(df[["name", "score"]])    # two columns\nprint(df.loc[0, "name"])        # a cell, by label\nprint(df.iloc[0, 1])           # a cell, by position\nprint(df.head(1))'
      },
      {
        title: 'Filtering rows',
        body: 'A boolean mask picks the rows where the condition is true. The `.loc` version is the usual one because it reads as "the rows where".',
        code: 'import pandas as pd\n\ndf = pd.DataFrame({"name": ["Imon", "Ada", "Grace"], "score": [42, 91, 77]})\n\npassed = df[df["score"] >= 70]\nprint(passed)\n\nprint(df[(df["score"] >= 70) & (df["score"] < 90)])\n\n# .query() reads a little more like SQL:\nprint(df.query("score >= 70"))'
      },
      {
        title: 'Grouping and summarising',
        body: '`groupby` splits the rows by a key and `agg` collapses each group into a summary. This is the step that turns a table of events into the numbers you actually wanted.',
        code: 'import pandas as pd\n\ndf = pd.DataFrame({\n    "team": ["red", "red", "blue"],\n    "score": [42, 91, 77]\n})\n\nsummary = df.groupby("team")["score"].agg(["count", "mean", "max"])\nprint(summary)',
        chart: {
          kind: 'bar',
          title: 'Sales by region',
          caption: 'A groupby followed by an aggregate turns a table of rows into one number per group.',
          data: [
            { label: 'North', value: 4200, color: '#65b2ff' },
            { label: 'South', value: 3800, color: '#95ffa4' },
            { label: 'East', value: 5100, color: '#ffb86c' },
            { label: 'West', value: 2900, color: '#b9a6ff' }
          ]
        }
      }
    ],
    exam: 'Build a DataFrame from a dictionary, select a column, filter the rows with a condition and group the result.',
    outcome: 'You can put a dataset in a table and ask it the questions you actually have.'
  },

  'Data · Matplotlib': {
    goal: 'Draw a picture of the data and label it.',
    material: [
      {
        title: 'The two layers',
        body: 'Matplotlib has a figure, which is the whole picture, and axes, which is the plotting area inside it. Most of the time you make one of each and work on the axes.',
        code: 'import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot([1, 2, 3], [42, 91, 77])\nplt.show()'
      },
      {
        title: 'The common plots',
        body: 'A line for something over time, a bar for comparing categories, a scatter for two numbers against each other and a histogram for the shape of a distribution.',
        code: 'import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot(months, revenue, marker="o")    # a line\nax.bar(names, scores)                    # bars\nax.scatter(x, y)                         # points\nax.hist(values, bins=20)                 # a distribution\nplt.show()',
        chart: {
          kind: 'bar',
          title: 'The plots you will make most',
          caption: 'Which plot you reach for is decided by the question: a comparison, a distribution, a relationship or a part of a whole.',
          data: [
            { label: 'Bar — comparison', value: 1, color: '#65b2ff' },
            { label: 'Histogram — distribution', value: 2, color: '#95ffa4' },
            { label: 'Scatter — relationship', value: 3, color: '#ffb86c' },
            { label: 'Line — over time', value: 4, color: '#b9a6ff' },
            { label: 'Pie — share', value: 5, color: '#63f2f1' }
          ]
        }
      },
      {
        title: 'Labelling it',
        body: 'A chart without labels is decoration. The axis titles, the chart title and the legend say what is being shown, and they belong on every chart that leaves your screen.',
        code: 'import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot(months, revenue, label="revenue")\n\nax.set_title("Revenue by month")\nax.set_xlabel("Month")\nax.set_ylabel("Revenue (USD)")\nax.legend()\nax.grid(True, alpha=0.3)\nplt.show()'
      },
      {
        title: 'The figure and the axes',
        body: 'One figure can hold several axes, which is how a dashboard is made. `subplots` makes a grid of them and returns the array, and `tight_layout` stops the labels from overlapping.',
        code: 'import matplotlib.pyplot as plt\n\nfig, axes = plt.subplots(1, 2, figsize=(10, 4))\n\naxes[0].plot(months, revenue)\naxes[0].set_title("Revenue")\n\naxes[1].bar(months, costs)\naxes[1].set_title("Costs")\n\nfig.tight_layout()\nplt.show()'
      },
      {
        title: 'Saving it',
        body: 'A chart meant to go in a report is saved with `savefig`, and the resolution is set with `dpi`. The figure is closed afterwards so the memory is released.',
        code: 'import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot(months, revenue)\nax.set_title("Revenue by month")\n\nfig.savefig("revenue.png", dpi=150, bbox_inches="tight")\nplt.close(fig)'
      }
    ],
    exam: 'Draw a line chart, label the title and both axes, and save it to a file.',
    outcome: 'You can show a dataset as a chart that somebody else can read.'
  },

  'gRPC': {
    goal: 'Call a method on a service that is running somewhere else.',
    material: [
      {
        title: 'What gRPC is',
        body: 'gRPC is a way for one program to call a function in another program as if it were local. The interface is written in a `.proto` file, and both sides generate their code from it, so the two ends cannot drift apart.',
        code: 'syntax = "proto3";\n\npackage topics;\n\nservice TopicService {\n  rpc GetTopic (TopicRequest) returns (TopicReply) {}\n  rpc ListTopics (Empty) returns (stream TopicReply) {}\n}\n\nmessage TopicRequest {\n  string id = 1;\n}\n\nmessage TopicReply {\n  string id = 1;\n  string title = 2;\n  int32 exercises = 3;\n}'
      },
      {
        title: 'Generating the code',
        body: 'The protobuf compiler reads the `.proto` file and writes the client and server stubs. Python gets them from the `grpcio-tools` package, and the generated files are usually kept out of the repository.',
        code: 'pip install grpcio grpcio-tools\n\npython -m grpc_tools.protoc -I. \\\n  --python_out=. --grpc_python_out=. \\\n  topics.proto\n\n# generates topics_pb2.py and topics_pb2_grpc.py'
      },
      {
        title: 'The server',
        body: 'The server implements the service, registers it and waits. The stub methods are named after the RPCs, and the server answers with the message the reply type asks for.',
        code: 'import grpc\nimport topics_pb2\nimport topics_pb2_grpc\n\nclass TopicService(topics_pb2_grpc.TopicServiceServicer):\n    def GetTopic(self, request, context):\n        return topics_pb2.TopicReply(id=request.id, title="Classes", exercises=12)\n\ndef serve():\n    server = grpc.server(futures.ThreadPoolExecutor(max_workers=4))\n    topics_pb2_grpc.add_TopicServiceServicer_to_server(TopicService(), server)\n    server.add_insecure_port("localhost:50051")\n    server.start()\n    server.wait_for_termination()\n\nif __name__ == "__main__":\n    serve()'
      },
      {
        title: 'The client',
        body: 'The client creates a channel, makes a stub and calls the method. A channel is a connection to a server and it is cheap to make and should be made once, not once per call.',
        code: 'import grpc\nimport topics_pb2\nimport topics_pb2_grpc\n\nwith grpc.insecure_channel("localhost:50051") as channel:\n    stub = topics_pb2_grpc.TopicServiceStub(channel)\n    reply = stub.GetTopic(topics_pb2.TopicRequest(id="t-1"), timeout=5.0)\n    print(reply.title, reply.exercises)'
      },
      {
        title: 'Streaming and deadlines',
        body: 'A stream RPC sends many messages instead of one. Every call should have a deadline, because a call that never answers will hold the client up for as long as it lives.',
        code: 'import grpc\nimport topics_pb2\nimport topics_pb2_grpc\n\nwith grpc.insecure_channel("localhost:50051") as channel:\n    stub = topics_pb2_grpc.TopicServiceStub(channel)\n    for reply in stub.ListTopics(topics_pb2.Empty(), timeout=10.0):\n        print(reply.title)\n\n# an error is a gRPC exception with a code:\ntry:\n    stub.GetTopic(topics_pb2.TopicRequest(id="missing"), timeout=5.0)\nexcept grpc.RpcError as error:\n    print(error.code())   # grpc.StatusCode.NOT_FOUND'
      }
    ],
    exam: 'Write a `.proto` file with one method, say how the client and server stubs are generated from it, and describe how a call is made.',
    outcome: 'You can define a service interface and call it from another program.'
  }
};
