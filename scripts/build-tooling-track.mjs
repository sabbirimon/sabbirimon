/**
 * The Tooling track.
 *
 * The exercises follow the w3schools tooling topic list: version
 * control, the shell, regular expressions, testing and the pipelines
 * that put it all together.
 */

import { exercise, writeTrack } from './language-track-lib.mjs';

const L = 'bash';
const C = 'Tooling · ';

const exercises = [
  exercise({
    id: 'tooling-01-git-init',
    solution: "git init", title: 'Start a repository', chapter: C + 'Version control', language: L, xp: 15,
    brief: 'A repository is a directory that git watches. Make a repository in the current directory with `git init`.',
    words: ['git', 'init'], shapes: ['git\\s+init']
  }),
  exercise({
    id: 'tooling-02-git-status',
    solution: "git status", title: 'See what has changed', chapter: C + 'Version control', language: L, xp: 15,
    brief: 'The `git status` command shows the files that are changed, the files that are staged and the files that are new. Show the status.',
    words: ['git', 'status'], shapes: ['git\\s+status']
  }),
  exercise({
    id: 'tooling-03-git-add',
    solution: "git add notes.md", title: 'Stage a file', chapter: C + 'Version control', language: L, xp: 15,
    brief: 'Staging says which changes go into the next commit. Stage the file `notes.md` with `git add`.',
    words: ['git', 'add', 'notes.md'], shapes: ['git\\s+add\\s+notes\\.md']
  }),
  exercise({
    id: 'tooling-04-git-commit',
    solution: "git commit -m \"first commit\"", title: 'Make a commit', chapter: C + 'Version control', language: L, xp: 20,
    brief: 'A commit records the staged changes with a message. Commit the staged changes with the message "first commit".',
    words: ['git', 'commit', '-m', 'first commit'], shapes: ['git\\s+commit\\s+-m\\s+["\']first commit["\']']
  }),
  exercise({
    id: 'tooling-05-git-log',
    solution: "git log --oneline", title: 'Read the history', chapter: C + 'Version control', language: L, xp: 20,
    brief: 'The `git log` command shows the commits, newest first. Show the history with one line per commit.',
    words: ['git', 'log'], shapes: ['git\\s+log']
  }),
  exercise({
    id: 'tooling-06-git-diff',
    solution: "git diff -- notes.md", title: 'See the difference', chapter: C + 'Version control', language: L, xp: 20,
    brief: 'The `git diff` command shows what has changed since the last commit. Show the difference for the file `notes.md`.',
    words: ['git', 'diff', 'notes.md'], shapes: ['git\\s+diff\\s+--?\\s*notes\\.md|git\\s+diff\\s+notes\\.md']
  }),
  exercise({
    id: 'tooling-07-git-branch',
    solution: "git branch feature", title: 'Make a branch', chapter: C + 'Version control', language: L, xp: 20,
    brief: 'A branch is a line of work that can be moved and merged. Make a branch called `feature` from the current branch.',
    words: ['git', 'branch', 'feature'], shapes: ['git\\s+(checkout\\s+-b|switch\\s+-c|branch)\\s+feature']
  }),
  exercise({
    id: 'tooling-08-git-merge',
    solution: "git switch main && git merge feature", title: 'Merge a branch', chapter: C + 'Version control', language: L, xp: 25,
    brief: 'Merging brings the work of another branch into the current one. Switch to `main` and merge the branch `feature` into it.',
    words: ['git', 'merge', 'feature'], shapes: ['git\\s+merge\\s+feature']
  }),
  exercise({
    id: 'tooling-09-git-remote',
    solution: "git remote -v", title: 'Look at the remotes', chapter: C + 'Version control', language: L, xp: 20,
    brief: 'A remote is the other place the repository lives. Show the remotes with `git remote -v`.',
    words: ['git', 'remote', '-v'], shapes: ['git\\s+remote\\s+-v']
  }),
  exercise({
    id: 'tooling-10-git-push',
    solution: "git push origin HEAD", title: 'Send the work up', chapter: C + 'Version control', language: L, xp: 25,
    brief: 'Pushing sends the commits to the remote. Push the current branch to the remote `origin`.',
    words: ['git', 'push', 'origin'], shapes: ['git\\s+push\\s+(\\S+\\s+)?origin']
  }),
  exercise({
    id: 'tooling-11-git-clone',
    solution: "git clone https://github.com/example/project.git", title: 'Copy a repository', chapter: C + 'Version control', language: L, xp: 20,
    brief: 'Cloning makes a copy of a remote repository. Clone the repository at `https://github.com/example/project.git`.',
    words: ['git', 'clone', 'https://github.com/example/project.git'],
    shapes: ['git\\s+clone\\s+https://github\\.com/example/project\\.git']
  }),
  exercise({
    id: 'tooling-12-git-stash',
    solution: "git stash push", title: 'Put the work aside', chapter: C + 'Version control', language: L, xp: 25,
    brief: 'Stashing puts the uncommitted changes away so you can work on something else. Stash the current changes.',
    words: ['git', 'stash'], shapes: ['git\\s+stash']
  }),
  exercise({
    id: 'tooling-13-git-tag',
    solution: "git tag v1.0.0", title: 'Mark a version', chapter: C + 'Version control', language: L, xp: 20,
    brief: 'A tag names a particular commit so you can come back to it. Tag the current commit as `v1.0.0`.',
    words: ['git', 'tag', 'v1.0.0'], shapes: ['git\\s+tag\\s+(-\\w+\\s+)?v1\\.0\\.0']
  }),
  exercise({
    id: 'tooling-14-shell-glob',
    solution: "ls *.log", title: 'Match names with a glob', chapter: C + 'The shell', language: L, xp: 20,
    brief: 'The shell expands a pattern before the command sees it. List every file that ends in `.log` by writing the pattern yourself.',
    words: ['ls', '*.log'], shapes: ['ls\\s+\\*\\.log']
  }),
  exercise({
    id: 'tooling-15-shell-brace',
    solution: "echo a{1..3}", title: 'Expand a range', chapter: C + 'The shell', language: L, xp: 20,
    brief: 'The brace expansion makes several words out of one. Echo the words `a1` through `a3` by writing `{1..3}`.',
    words: ['echo', '{1..3}'], shapes: ['echo\\s+\\S*\\{1\\.\\.3\\}']
  }),
  exercise({
    id: 'tooling-16-shell-history',
    solution: "history", title: 'Recall the earlier commands', chapter: C + 'The shell', language: L, xp: 20,
    brief: 'The shell remembers the commands you have run. Show the list of them with the `history` command.',
    words: ['history'], shapes: ['^\\s*history\\s*$']
  }),
  exercise({
    id: 'tooling-17-shell-alias',
    solution: "alias ll='ls -la'", title: 'Make an alias', chapter: C + 'The shell', language: L, xp: 25,
    brief: 'An alias is another name for a command. Make an alias called `ll` that runs `ls -la`.',
    words: ['alias', 'll', 'ls -la'], shapes: ['alias\\s+ll=["\']ls\\s+-la["\']']
  }),
  exercise({
    id: 'tooling-18-shell-env',
    solution: "echo \"$PATH\"", title: 'Read the environment', chapter: C + 'The shell', language: L, xp: 20,
    brief: 'The environment holds the variables the programs read. Show the value of `PATH`.',
    words: ['echo', '$PATH'], shapes: ['echo\\s+"?\\$PATH"?']
  }),
  exercise({
    id: 'tooling-19-shell-quoting',
    solution: "ls \"my documents\"", title: 'Quote the spaces', chapter: C + 'The shell', language: L, xp: 25,
    brief: 'Without quotes the shell splits a name at every space. List the files in a directory called `my documents` by quoting the path.',
    words: ['ls', '"my documents"'], shapes: ['ls\\s+["\']my documents["\']']
  }),
  exercise({
    id: 'tooling-20-regex-character-class',
    solution: "grep -E '[aeiou]' /etc/passwd", title: 'Match one of several characters', chapter: C + 'Regular expressions', language: L, xp: 25,
    brief: 'A character class matches any one of the characters inside it. Use `grep` with a pattern that matches a single letter `a`, `e`, `i`, `o` or `u` in `/etc/passwd`.',
    words: ['grep', '-E', '[aeiou]'], shapes: ['grep\\s+-E\\s+["\']?\\[aeiou\\]']
  }),
  exercise({
    id: 'tooling-21-regex-anchor',
    solution: "grep '^root:' /etc/passwd", title: 'Anchor the pattern', chapter: C + 'Regular expressions', language: L, xp: 25,
    brief: 'The `^` anchors a pattern to the start of a line. Find the lines in `/etc/passwd` that start with the word `root`.',
    words: ['grep', '^root'], shapes: ['grep\\s+["\']\\^root']
  }),
  exercise({
    id: 'tooling-22-regex-quantifier',
    solution: "grep -E ':/bin/bash{1}$' /etc/passwd", title: 'Say how many times', chapter: C + 'Regular expressions', language: L, xp: 25,
    brief: 'A quantifier says how many times the thing before it appears. Find the lines in `/etc/passwd` where the shell field is exactly `/bin/bash` by using `grep -E` and a pattern with `{1}`.',
    words: ['grep', '-E', '/bin/bash'], shapes: ['grep\\s+-E\\s+["\'][^"\']*/bin/bash']
  }),
  exercise({
    id: 'tooling-23-regex-extended',
    solution: "grep -E 'root|nobody' /etc/passwd", title: 'Use the extended syntax', chapter: C + 'Regular expressions', language: L, xp: 25,
    brief: 'The `-E` flag turns on the extended syntax, where `|` means "or" and `+` means "one or more". Find the lines in `/etc/passwd` that contain either `root` or `nobody`.',
    words: ['grep', '-E', 'root|nobody'], shapes: ['grep\\s+-E\\s+["\'][^"\']*root[^"\']*\\|[^"\']*nobody']
  }),
  exercise({
    id: 'tooling-24-regex-inverted',
    solution: "grep -v 'n' /etc/passwd", title: 'Match what is not there', chapter: C + 'Regular expressions', language: L, xp: 25,
    brief: 'A caret at the start of a character class inverts it. Find the lines in `/etc/passwd` that do not contain the letter `n`.',
    words: ['grep', '-v', 'n'], shapes: ['grep\\s+(-v\\s+|-[^\\s]*v[^\\s]*\\s+)["\']?n']
  }),
  exercise({
    id: 'tooling-25-regex-capture',
    solution: "grep -oE '(/[^:]*)$' /etc/passwd", title: 'Capture a group', chapter: C + 'Regular expressions', language: L, xp: 30,
    brief: 'A group in parentheses is captured and can be pulled out. Use `grep -oE` to pull out the shell path from each line of `/etc/passwd`.',
    words: ['grep', '-oE'], shapes: ['grep\\s+-oE\\s+["\'][^"\']*\\([^"\']+\\)[^"\']*']
  }),
  exercise({
    id: 'tooling-26-regex-sed',
    solution: "sed 's/root/admin/g' /etc/passwd > passwd.new", title: 'Change the text with sed', chapter: C + 'Regular expressions', language: L, xp: 30,
    brief: 'The `sed` command rewrites lines. Replace every occurrence of the word `root` with `admin` in a copy of `/etc/passwd` and write the result to `passwd.new`.',
    words: ['sed', 's/root/admin/g'], shapes: ['sed\\s+["\']s/root/admin/g["\']']
  }),
  exercise({
    id: 'tooling-27-test-assert',
    solution: "test -f notes.md && echo \"Found notes.md\"", title: 'Write an assertion', chapter: C + 'Testing', language: L, xp: 25,
    brief: 'A test checks that a result is what it should be. Write a shell test that fails unless the file `notes.md` exists, using `test -f` and `&&`.',
    words: ['test', '-f', 'notes.md'], shapes: ['test\\s+-f\\s+notes\\.md']
  }),
  exercise({
    id: 'tooling-28-test-exit-code',
    solution: "git diff --quiet\nif [ \"$?\" -eq 0 ]; then echo clean; fi", title: 'Check the exit status', chapter: L + 'Testing', language: L, xp: 25,
    brief: 'A command reports success with the exit status 0. Write a check that runs `git diff --quiet` and prints "clean" only when the status is 0.',
    words: ['git', 'diff', '--quiet', '$?', 'clean'], shapes: ['\\$\\?']
  }),
  exercise({
    id: 'tooling-29-test-runner',
    solution: "npm test", title: 'Run the test suite', chapter: C + 'Testing', language: L, xp: 25,
    brief: 'A test suite is run with one command. Run the test suite of the project with `npm test`.',
    words: ['npm', 'test'], shapes: ['npm\\s+test']
  }),
  exercise({
    id: 'tooling-30-test-coverage',
    solution: "npm test -- --coverage", title: 'Measure the coverage', chapter: C + 'Testing', language: L, xp: 30,
    brief: 'Coverage says how much of the code the tests actually reach. Run the tests with coverage using `npm test -- --coverage`.',
    words: ['npm', 'test', '--coverage'], shapes: ['npm\\s+test\\s+--\\s+--coverage']
  }),
  exercise({
    id: 'tooling-31-ci-workflow-file',
    solution: "name: CI\non:\n  push:\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 22\n      - run: npm ci\n      - run: npm test", title: 'Write a pipeline definition', chapter: C + 'Pipelines', language: L, xp: 30,
    brief: 'A pipeline is defined in a file. Write a GitHub Actions workflow at `.github/workflows/ci.yml` that runs on `push` and runs the tests.',
    words: ['on', 'push', 'npm', 'test'], shapes: ['on:\\s*\\n?\\s*push', 'run:\\s*npm\\s+test']
  }),
  exercise({
    id: 'tooling-32-ci-trigger',
    solution: "on:\n  pull_request:", title: 'Choose what triggers the run', chapter: C + 'Pipelines', language: L, xp: 25,
    brief: 'A pipeline can run on a push, on a pull request or on a schedule. Write the `on` block of a workflow that runs on `pull_request`.',
    words: ['on', 'pull_request'], shapes: ['on:\\s*\\n?\\s*pull_request']
  }),
  exercise({
    id: 'tooling-33-ci-matrix',
    solution: "name: Node versions\non: [push]\njobs:\n  test:\n    strategy:\n      matrix:\n        node-version: [18, 20, 22]\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: ${{ matrix.node-version }}\n      - run: npm ci\n      - run: npm test", title: 'Run against several versions', chapter: C + 'Pipelines', language: L, xp: 30,
    brief: 'A matrix runs the same job against several versions. Write a workflow with a `strategy` and a `matrix` over the `node-version` values 18, 20 and 22.',
    words: ['strategy', 'matrix', 'node-version', '18', '20', '22'], shapes: ['matrix:', 'node-version']
  }),
  exercise({
    id: 'tooling-34-ci-cache',
    solution: "- uses: actions/cache@v4\n  with:\n    path: ~/.npm\n    key: ${{ runner.os }}-npm-${{ hashFiles('**/package-lock.json') }}", title: 'Cache the dependencies', chapter: C + 'Pipelines', language: L, xp: 30,
    brief: "Caching the dependencies makes the run faster. Write a workflow step that uses `actions/cache` with a key built from `hashFiles` over `package-lock.json`.",
    words: ['actions/cache', 'package-lock.json'], shapes: ['actions/cache@', 'hashFiles\\(']
  }),
  exercise({
    id: 'tooling-35-ci-artifact',
    solution: "- uses: actions/upload-artifact@v4\n  with:\n    name: build\n    path: dist/", title: 'Keep the build output', chapter: C + 'Pipelines', language: L, xp: 30,
    brief: 'An artifact is a file the run keeps after it finishes. Write a workflow step that uploads the `dist` folder with `actions/upload-artifact`.',
    words: ['actions/upload-artifact', 'dist'], shapes: ['actions/upload-artifact@', 'dist']
  }),
  exercise({
    id: 'tooling-36-ci-lint',
    solution: "- name: Lint\n  run: npm run lint", title: 'Check the style in the pipeline', chapter: C + 'Pipelines', language: L, xp: 25,
    brief: 'A linter catches the mistakes a compiler will not. Write a workflow step that runs the linter with `npm run lint`.',
    words: ['npm', 'run', 'lint'], shapes: ['run:\\s*npm\\s+run\\s+lint']
  })
];

await writeTrack('tooling', exercises);
