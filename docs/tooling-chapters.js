/**
 * The Tooling Lab chapters.
 *
 * The work around the work: version control, the shell, regular
 * expressions, testing and the pipeline that runs it all. Each chapter
 * carries a goal, the study material with worked examples, the exam
 * instructions and the outcome, so the panel above the rail teaches
 * before the task is attempted.
 */

/** The course card the catalog shows for this track. */
export const TOOLING_COURSE = {
  name: 'The Workbench: Git, Shell, Regex & Pipelines',
  level: 'Beginner to Intermediate',
  hours: 'About 35 hours',
  free: true,
  topics: [
    'Repositories, staging and commits',
    'Branches, merges and the history',
    'The shell: globs, ranges and history',
    'Environment variables and aliases',
    'Regular expressions and the tools that use them',
    'Writing assertions and running a suite',
    'Measuring coverage',
    'Pipeline definitions, triggers and caching',
    'Exit codes and scripting that fails loudly'
  ],
  outcome: 'Set up the work around the work: a repository you understand, a shell you can move around in, tests that catch mistakes and a pipeline that runs them.',
  needs: 'No prior tooling experience needed. Git and Bash are free and come with macOS and Linux. Every exercise is a command you can run in a terminal.',
  tools: [
    {
      name: 'Git',
      purpose: 'The version control system every project uses. It records the history of your work, lets you try something risky on a branch, and is the reason you can undo a mistake.',
      download: 'https://git-scm.com/downloads',
      linkText: 'Free from git-scm.com',
      tutorial: [
        'Install Git and open a terminal. Run "git --version" to confirm it is there.',
        'Set your name and email once with "git config --global user.name" and "git config --global user.email".',
        'Make a folder, run "git init" inside it, and run "git status" to see the empty repository.',
        'Create a file, run "git add" on it, then "git commit -m" to record it.',
        'Run "git log --oneline" to see the history you have just built.'
      ],
      code: 'git init                  start a repository\ngit status                what has changed\ngit add file.txt          stage a file\ngit commit -m "message"    record it\ngit log --oneline         read the history'
    },
    {
      name: 'Bash',
      purpose: 'The shell most of the world runs commands in. It globs, pipes, expands variables and scripts, and it is where a pipeline definition becomes a command you can run locally first.',
      download: 'https://www.gnu.org/software/bash/',
      linkText: 'The shell at gnu.org',
      tutorial: [
        'Open a terminal. On macOS use Terminal, on Linux use your desktop terminal, and on Windows use Git Bash.',
        'Run "echo $SHELL" to see which shell you are in, and "echo $BASH_VERSION" for its version.',
        'Run "ls" then "ls -la" to see the same directory the second time with the hidden files.',
        'Try the pipeline "ls -la | grep .json | wc -l" and count the JSON files.',
        'Write "history" and then use the up arrow to recall a command you have already run.'
      ],
      code: 'ls -la | grep .json | wc -l    a pipeline\nls *.txt                     a glob\necho $HOME                   a variable\nhistory | tail -5             what you have run'
    },
    {
      name: 'GitHub Actions',
      purpose: 'The pipeline runner. It checks out your code, installs what it needs and runs your tests on every push, which is where the pipeline file in this course comes from.',
      download: 'https://github.com/features/actions',
      linkText: 'Free from github.com/actions',
      tutorial: [
        'Put a file called "pipeline.yaml" in a folder called ".github/workflows" in your repository.',
        'Give it a "name" and a list of "on" triggers, such as push and pull_request.',
        'Add a job with a "runs-on" of ubuntu-latest and a list of "steps".',
        'Use the actions/checkout step to get the code, then actions/setup-node to install the runtime.',
        'Push the file and open the Actions tab on your repository to watch the run.'
      ],
      code: 'name: build\non:\n  push:\n    branches: [main]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm test'
    }
  ]
};

/** The chapter material, keyed by the chapter name the track shows. */
export const TOOLING_CHAPTERS = {
  'Tooling · Version control': {
    goal: 'Use Git properly: record what changed, and read the history back.',
    material: [
      {
        title: 'Three places a file can be',
        body: 'A file is in the working tree, in the staging area, or in the repository. `git add` moves it from the working tree to the staging area, and `git commit` moves it from the staging area into the repository. Knowing which place a file is in explains what each command will do.',
        code: 'git status          where each file is right now\ngit add notes.txt    working tree -> staging area\ngit commit -m "..."  staging area -> repository',
        chart: {
          kind: 'bar',
          title: 'The three places a file can be',
          caption: 'Working is what you are changing now, the index is what you have staged, and the repository is what has been committed.',
          data: [
            { label: 'Working directory', value: 1, color: '#65b2ff' },
            { label: 'Index (staged)', value: 1, color: '#ffb86c' },
            { label: 'Repository (committed)', value: 1, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'init, status and the first commit',
        body: 'A repository is a folder with a `.git` directory inside it. `git init` makes one and `git status` tells you everything you need to know about it, which is the command to run whenever you are unsure.',
        code: 'git init\ngit status\n\n# Untracked files: the file is new and not in the staging area\n# Changes not staged for commit: the file is tracked but edited'
      },
      {
        title: 'A commit is a snapshot with a message',
        body: 'A commit records the files that were staged, together with a message, an author and a parent. The message says what changed and why, and it is the thing you will read in six months.',
        code: 'git add src/topic.js src/topic.test.js\ngit commit -m "Add the Topic class and its tests"\n\ngit log --oneline\ngit show HEAD            the last commit in full'
      },
      {
        title: 'Branches are labels on the history',
        body: 'A branch is a name that points at a commit, so making one is instant and costs nothing. Committing on a branch moves only that label, which is what lets you work on something risky without disturbing the main line.',
        code: 'git branch feature/topics\ngit switch feature/topics   # or: git checkout feature/topics\n\n# do the work and commit on the branch\ngit switch main\ngit merge feature/topics'
      },
      {
        title: 'Merging and conflicts',
        body: 'A merge brings the work of two branches together. When both branches changed the same lines, Git stops and asks you to write the result, marking the conflict with three markers.',
        code: '<<<<<<< HEAD\nscore = 42;\n=======\nscore = 91;\n>>>>>>> feature/topics\n\n# choose one side, delete the markers, then:\ngit add file.txt\ngit commit'
      },
      {
        title: 'Reading and undoing',
        body: 'The history is the safety net. `git log --oneline --graph` shows the shape of it, `git show` shows one commit, and `git restore` throws away edits you have not committed yet.',
        code: 'git log --oneline --graph --all\ngit diff                    unstaged changes\ngit diff --staged           staged changes\ngit restore file.txt       throw away the edit\ngit revert <commit>         record an undo as a new commit'
      }
    ],
    exam: 'Start a repository, stage a file, make a commit with a message, and read the history back with log.',
    outcome: 'You can use Git to record your work, branch safely and read back what happened.'
  },

  'Tooling · The shell': {
    goal: 'Move around a machine from the command line with confidence.',
    material: [
      {
        title: 'Globs match names',
        body: 'A glob is a pattern the shell expands before the command sees it. `*` matches any run of characters and `?` matches exactly one, and the expansion happens before the command runs, so the command receives many files where you typed one.',
        code: 'ls *.txt            every file ending in .txt\nls report-?.md      report-a.md, report-b.md\nls data/*.csv       every .csv inside data\nls [abc]*.log      a.log, b.log, c.log'
      },
      {
        title: 'Brace expansion and ranges',
        body: 'Braces expand before globs do and can build a list. A range of letters or numbers is written with two dots, and it is how you generate a set of names in one command.',
        code: 'ls {a,b,c}.txt        a.txt b.txt c.txt\nls file{1..5}.log     file1.log ... file5.log\nmkdir -p src/{app,lib,test}   three folders at once\ncp notes.txt{,.bak}   notes.txt and notes.txt.bak'
      },
      {
        title: 'The history',
        body: 'The shell keeps what you have typed. The up arrow walks back through it, and a search on the history lets you find an old command without remembering it exactly.',
        code: 'history             everything you have run\nhistory | grep git\n\nCtrl+R    search the history\n!!        run the last command again\n!$       the last argument of the last command'
      },
      {
        title: 'Aliases and functions',
        body: 'An alias is a shortcut the shell expands before running anything. A function is a small script that can take arguments, which is what you want when the shortcut needs to know something.',
        code: 'alias ll="ls -la"\nalias gs="git status"\n\n# in ~/.bashrc, so it survives a new shell\nll() { ls -la "$@"; }\n\nunalias ll'
      },
      {
        title: 'Environment variables',
        body: 'A variable set without `export` is only a shell variable; with `export` it is put into the environment and every command it runs can see it. `env` lists them all.',
        code: 'export EDITOR=vim\nexport API_KEY=secret-value\n\nenv | grep API\n\necho "$EDITOR"          always quote the expansion'
      },
      {
        title: 'Pipes and redirection',
        body: "A pipe sends the output of one command into the input of the next. The greater-than sign writes a command's output to a file, and the two greater-than signs append to it instead of replacing it.",
        code: 'cat notes.txt | grep -c java      count the matches\nls -la > listing.txt                 write to a file\nls -la >> listing.txt                append to it\nsort names.txt | uniq -c | sort -rn     the usual three'
      }
    ],
    exam: 'Match every .json file in a folder with a glob, recall an earlier command from the history and pipe one command into another.',
    outcome: 'You can move around a machine from the command line and combine commands to get what you need.'
  },

  'Tooling · Regular expressions': {
    goal: 'Match text with a pattern and read one you did not write.',
    material: [
      {
        title: 'The characters you will use most',
        body: 'A regular expression is a pattern. `.` matches any single character, `\\d` a digit, `\\w` a word character, and `\\s` any whitespace. Anything in square brackets is a set of allowed characters.',
        code: '\\d   a digit        [0-9] is the same thing\n\\w   a word character\n\\s   whitespace\n.    any single character\n\n[a-z]   a lowercase letter\n[aeiou] one of the vowels\n[^0-9] anything that is not a digit',
        chart: {
          kind: 'bar',
          title: 'The characters you will use most',
          caption: 'These six cover most of the patterns you will write in a shell or an editor.',
          data: [
            { label: '. — any character', value: 1, color: '#65b2ff' },
            { label: '* — zero or more', value: 1, color: '#95ffa4' },
            { label: '+ — one or more', value: 1, color: '#ffb86c' },
            { label: '^ — start of line', value: 1, color: '#b9a6ff' },
            { label: '$ — end of line', value: 1, color: '#63f2f1' },
            { label: '[] — one of', value: 1, color: '#f92672' }
          ]
        }
      },
      {
        title: 'Anchors say where the pattern sits',
        body: 'A pattern matches anywhere in the line unless you say otherwise. The caret anchors it to the start and the dollar sign to the end, which is the difference between finding a word and matching a whole line.',
        code: '^java$       the whole line is exactly "java"\n^java        the line starts with java\njava$        the line ends with java\n\\bjava\\b    java as a whole word'
      },
      {
        title: 'How many times',
        body: 'A quantifier says how many times the thing before it may appear. A question mark means zero or one, a star means zero or any number, and a plus means one or more. A brace count says exactly how many.',
        code: 'colou?r      colour or color\nab*c         a, b, bb, bbb\nab+c         b, bb, bbb (at least one)\n[0-9]{3}      exactly three digits\n[0-9]{2,4}    two to four digits'
      },
      {
        title: 'Groups and alternation',
        body: 'Round brackets group part of the pattern and the pipe means one or the other. What is inside the brackets is remembered, so it can be pulled back out later.',
        code: '(get|post)      GET or POST\n(\\w+)@(\\w+)\\.com   an email, in two groups\n\n# in grep -E:\nfind "^(get|post) /api" access.log'
      },
      {
        title: 'The extended syntax',
        body: 'The extended regular expressions that grep -E and sed -r use add a few conveniences: `+` and `?` work without a backslash, `()` group without one, and `#` starts a comment.',
        code: 'grep -E "^[0-9]{3}-[0-9]{4}$" phones.txt\ngrep -E "(error|warn)" app.log\n\nsed -r "s/([0-9]+)/[$1]/g" numbers.txt'
      },
      {
        title: 'Matching what is not there',
        body: 'A negated character class matches anything except what is listed, and a negative lookahead says a pattern must not be followed by something. Both are how you find the lines that should not be there.',
        code: 'grep -v "^#" config.conf     every line that is not a comment\n\n# in Python:\nre.findall(r"^(?!.*debug).*$", line, re.M)'
      }
    ],
    exam: 'Write a pattern that matches a three digit number at the start of a line, and say what the caret and the dollar sign do.',
    outcome: 'You can write a pattern for the text you are looking for and read one you did not write.'
  },

  'Tooling · Testing': {
    goal: 'Write a test that fails when the code is wrong.',
    material: [
      {
        title: 'A test states one thing',
        body: 'A test names the behaviour it checks, sets up the smallest thing needed, and asserts the result. One assertion per test is the usual rule, because a test that fails for four reasons at once tells you nothing about which one broke.',
        code: 'import assert\n\ndef test_adds_two_numbers():\n    assert add(2, 3) == 5\n\ndef test_rejects_negative_scores():\n    assert add(-1, 3) == 0'
      },
      {
        title: 'The assert is the whole test',
        body: '`assert` raises an error when the condition is false. There is no need to catch it: the test runner is looking for exactly that. The message after the comma is what you see when it fails.',
        code: 'assert actual == expected, f"expected {expected}, got {actual}"\n\n# the common assertions:\nassert result == 5\nassert result != 5\nassert result is None\nassert "java" in topics\nassert len(topics) == 3'
      },
      {
        title: 'Running the suite',
        body: 'The runner finds the test files, runs each test and reports what passed and what failed. A failing test tells you the file, the line and the difference between what you expected and what you got.',
        code: 'pytest                    run everything\npytest test_topic.py       one file\npytest -k "adds"           tests whose name matches\npytest -x                  stop at the first failure\npytest -v                   show each test name'
      },
      {
        title: 'Measuring coverage',
        body: 'Coverage is the share of your code the tests actually ran. It tells you what is untested, and a low number is a hint about where the risk is — not a target to game.',
        code: 'pytest --cov=src --cov-report=term-missing\n\nsrc/topic.py    92%    missing lines 41-44\n\n# 100% coverage with no assertions is still no test at all',
        chart: {
          kind: 'meters',
          title: 'What the coverage figure means',
          caption: 'The number is the share of lines that ran at least once. It says nothing about whether the assertions were right.',
          data: [
            { label: 'Lines covered', value: 82, max: 100, color: '#95ffa4' },
            { label: 'Branches covered', value: 74, max: 100, color: '#65b2ff' },
            { label: 'Functions covered', value: 91, max: 100, color: '#ffb86c' }
          ]
        }
      }
    ],
    exam: 'Write a test with an assertion and a message, run the suite and read a coverage report.',
    outcome: 'You can write a test that fails for the right reason and use the report to find untested code.'
  },

  'bashTesting': {
    goal: 'Check whether a command succeeded and act on it.',
    material: [
      {
        title: 'The exit status',
        body: 'Every command ends by handing back a number. Zero means success and anything else means failure, and that number is what a script reads to decide what to do next.',
        code: 'ls notes.txt\necho $?      # 0, the file is there\n\nls missing.txt\necho $?      # 2, it is not',
        chart: {
          kind: 'bar',
          title: 'The exit statuses you will meet',
          caption: 'Zero means success. Anything else means failure, and the number says which failure it was.',
          data: [
            { label: '0 — success', value: 0, color: '#95ffa4' },
            { label: '1 — general failure', value: 1, color: '#ffb86c' },
            { label: '2 — misuse of the command', value: 2, color: '#f92672' },
            { label: '127 — command not found', value: 127, color: '#b9a6ff' },
            { label: '130 — interrupted', value: 130, color: '#63f2f1' }
          ]
        }
      },
      {
        title: 'Testing it in a script',
        body: 'The `test` command compares things and answers with an exit status. `&&` runs the next command only when the last one succeeded, and `||` runs it only when the last one failed.',
        code: '#!/usr/bin/env bash\nset -euo pipefail\n\nif test -f notes.txt; then\n    echo "found it"\nelse\n    echo "not there"\n    exit 1\nfi\n\ncommand -v jq >/dev/null && echo "jq is installed"\nls missing.txt || echo "that file is missing"'
      },
      {
        title: 'set -e, -u and -o pipefail',
        body: 'A script that does not stop on a failed command will carry on and do the wrong thing later. `set -e` stops at the first failure, `set -u` stops at an unset variable and `set -o pipefail` makes a pipeline fail if any part of it does.',
        code: '#!/usr/bin/env bash\nset -euo pipefail\n\necho "${REQUIRED_TOKEN:?the token must be set}"\n\nls -la | grep notes    # fails the whole script if grep finds nothing'
      },
      {
        title: 'A whole script that fails loudly',
        body: 'The parts of a script worth getting right are the parts that decide whether to continue. A script that always exits zero is a script that cannot tell you anything went wrong.',
        code: '#!/usr/bin/env bash\nset -euo pipefail\n\nBUILD_DIR="${1:-build}"\n\nmkdir -p "$BUILD_DIR"\nif ! npm run build -- --out "$BUILD_DIR"; then\n    echo "the build failed" >&2\n    exit 1\nfi\n\necho "built into $BUILD_DIR"'
      }
    ],
    exam: 'Write a script that checks a file exists, uses set -euo pipefail and exits non-zero when the check fails.',
    outcome: 'You can write a script that stops when something goes wrong and says so with the exit status.'
  },

  'Tooling · Pipelines': {
    goal: 'Describe the build, the tests and the release as a file.',
    material: [
      {
        title: 'A pipeline is a file in the repository',
        body: 'The pipeline definition lives beside the code, so it is reviewed, versioned and changed like anything else. A file called `pipeline.yaml` in `.github/workflows` describes what runs, when it runs and on what.',
        code: 'name: build\non:\n  push:\n    branches: [main]\n  pull_request:\n\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-python@v5\n        with:\n          python-version: "3.12"\n      - run: pytest'
      },
      {
        title: 'Choosing what triggers it',
        body: 'The `on` block says what starts the run. A push to a branch, a pull request against a branch, a tag, a schedule, or a workflow being run by hand. Narrow triggers keep the runs down and the signal up.',
        code: 'on:\n  push:\n    branches: [main]\n    tags: ["v*"]\n  pull_request:\n    branches: [main]\n  schedule:\n    - cron: "0 3 * * 1"     # every Monday at 3am\n  workflow_dispatch:          # the button in the interface'
      },
      {
        title: 'Running against several versions',
        body: 'A matrix runs the same job several times with different values, which is how one definition tests every supported version. The `include` list names the values and the job name is built from them.',
        code: 'jobs:\n  test:\n    strategy:\n      fail-fast: false\n      matrix:\n        python-version: ["3.10", "3.11", "3.12"]\n        os: [ubuntu-latest, macos-latest]\n    runs-on: ${{ matrix.os }}\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-python@v5\n        with:\n          python-version: ${{ matrix.python-version }}\n      - run: pytest'
      },
      {
        title: 'Caching the dependencies',
        body: 'Installing the same dependencies on every run is the slowest part of most pipelines. A cache keyed on the lockfile makes the second run use the packages that are already on the machine.',
        code: "steps:\n  - uses: actions/checkout@v4\n  - uses: actions/cache@v4\n    with:\n      path: ~/.cache/pip\n      key: ${{ runner.os }}-pip-${{ hashFiles('**/requirements.txt') }}\n      restore-keys: |\n        ${{ runner.os }}-pip-\n  - run: pip install -r requirements.txt"
      },
      {
        title: 'Keeping the build output',
        body: 'A step that produces something worth keeping needs an upload step and an artifact name. The artifact then appears on the run, so a failed release can be inspected rather than rebuilt.',
        code: 'steps:\n  - run: npm run build\n  - uses: actions/upload-artifact@v4\n    with:\n      name: site-${{ github.sha }}\n      path: dist/\n      retention-days: 7'
      },
      {
        title: 'Secrets and the environment',
        body: 'A secret is stored by the repository and put into the environment of a run. It is never written into the definition, and it is masked in the logs so it cannot be read out of them.',
        code: 'steps:\n  - run: python scripts/publish.py\n    env:\n      API_TOKEN: ${{ secrets.API_TOKEN }}\n      ENVIRONMENT: staging'
      }
    ],
    exam: 'Write a pipeline definition with a trigger, a matrix of two versions and a caching step, and say what an artifact is.',
    outcome: 'You can describe a build as a file, and you know what makes a pipeline fast and what it produces.'
  }
};
