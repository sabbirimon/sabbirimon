/**
 * The Linux Lab chapters.
 *
 * The course is the open source path: what Linux is, how Ubuntu is put
 * together, and how to work in it from the shell up to running the
 * services that a machine is for. Ten chapters, each with a goal, the
 * study material with worked examples, the exam instructions and the
 * outcome, so the panel above the rail teaches before the task is
 * attempted.
 */

/** The course card the catalog shows for this track. */
export const LINUX_COURSE = {
  name: 'The Linux Bench: Ubuntu & Open Source',
  level: 'Beginner to Intermediate',
  hours: 'About 45 hours',
  free: true,
  topics: [
    'What Linux is and how Ubuntu is put together',
    'The shell and how to move around it',
    'Files, directories and permissions',
    'Users, groups and the ownership model',
    'Packages, repositories and apt',
    'Processes, services and systemd',
    'Networking on the command line',
    'Filesystems, disks and storage',
    'The shell in earnest: pipes, text and scripts',
    'Staying safe on a server'
  ],
  outcome: 'Work on a Linux machine from the command line with confidence: find your way around, manage packages and services, read the network, and script the repetitive parts.',
  needs: 'No prior Linux experience needed. Everything here runs on Ubuntu, which is free. If you have no machine of your own, a virtual machine or a container is enough to follow the whole course.',
  terminal: {
    title: 'The terminal this course is taught in',
    body: 'Every command in this course is written for a terminal like this one. The workbench on the right is a real terminal emulator drawn in the browser: it highlights your script the way Ghostty does, and every command you write here runs the same way it would on your own machine.',
    caption: 'Ghostty is a free, fast terminal for macOS, Linux and Windows. It is the one this course is written against.',
    link: 'https://ghostty.org/',
    linkText: 'Get Ghostty',
    animation: 'ghostty',
    alt: 'The Ghostty mascot, drawn in ASCII art and slowly changing shape.'
  },
  tools: [
    {
      name: 'Ubuntu',
      purpose: 'The distribution the course is written against. It is free, it installs on a spare machine or a virtual machine, and it is the version most server documentation is written for.',
      download: 'https://ubuntu.com/download/desktop',
      linkText: 'Free from ubuntu.com',
      tutorial: [
        'Download the LTS image and write it to a USB stick with Balena Etcher or Rufus.',
        'Boot the stick and choose "Try Ubuntu" before installing anything, so nothing is at risk.',
        'Open a terminal with Ctrl+Alt+T and run "uname -a" to confirm the kernel is running.',
        'Run "cat /etc/os-release" to see the release name and the version number.',
        'Run "lsb_release -a" for the same information in one line, if the command is installed.'
      ],
      code: 'uname -a          — the kernel and the machine\ncat /etc/os-release — the distribution release\nlsb_release -a     — the same, tidier\nuname -r           — just the kernel version'
    },
    {
      name: 'VirtualBox or VMware',
      purpose: 'A virtual machine lets you break a Linux install without breaking anything else, which is the only safe way to practise partitioning and system recovery.',
      download: 'https://www.virtualbox.org/wiki/Downloads',
      linkText: 'Free from virtualbox.org',
      tutorial: [
        'Install VirtualBox and enable hardware virtualization in the BIOS if it is not already on.',
        'Create a virtual machine with 2 CPUs, 4 GB of memory and a 25 GB virtual disk.',
        'Attach the Ubuntu ISO to the virtual optical drive and start the machine.',
        'Install Ubuntu and try rebooting into it before making any change to the host.',
        'Take a snapshot of the working machine so you can always go back.'
      ],
      code: 'A comfortable virtual machine:\n  CPU      2 vCPU\n  Memory   4 GB\n  Disk     25 GB dynamic\n  Network  NAT, with port forwarding for SSH'
    },
    {
      name: 'The GNOME Terminal',
      purpose: 'The terminal is where Linux work happens. Almost every server you will ever touch has no desktop at all.',
      download: 'https://help.gnome.org/users/gnome-terminal/stable/',
      linkText: 'Part of Ubuntu already',
      tutorial: [
        'Open the terminal with Ctrl+Alt+T, or find "Terminal" in the applications list.',
        'Press the Up arrow to walk back through the commands you have run.',
        'Type a command in half and press Tab to finish it for you.',
        'Right-click in the terminal to paste, or use Ctrl+Shift+V.',
        'Use Ctrl+L to clear the screen and Ctrl+C to stop a command that is running.'
      ],
      code: 'Tab      finish the word\nCtrl+A   go to the start of the line\nCtrl+E   go to the end of the line\nCtrl+C   stop the running command\nCtrl+L   clear the screen\nUp       the last command'
    }
  ]
};

/** The chapter material, keyed by the chapter name the track shows. */
export const LINUX_CHAPTERS = {
  'Linux · What Linux is': {
    goal: 'Know what Linux is, what Ubuntu adds to it, and how the pieces fit together.',
    material: [
      {
        title: 'Linux is the kernel, and nothing else',
        body: 'The most common confusion at the start is that "Linux" means the whole system. It does not. Linux is the kernel: the program that owns the hardware and decides which program gets which piece of it. Everything else — the shell, the tools, the desktop, the package manager — sits on top of the kernel and can be swapped for something else.',
        code: 'The layers, from the metal upwards:\n\n  hardware          the disk, the network card, the keyboard\n  kernel (Linux)    owns the hardware, schedules the work\n  system libraries  the calls a program makes\n  shell + tools     what a person types\n  desktop / server  what the person sees'
      },
      {
        title: 'What the open source model actually means',
        body: 'Open source is not the same as free to use without conditions. It means the source code is published under a licence that grants the right to read it, change it and share it, and that names the conditions you must honour. Linux itself is GPL, which requires that a derivative kernel must also be published as source.',
        code: 'The licences you will meet:\n\n  GPL        change and share the source, including your changes\n  LGPL       the library may stay closed if you link it dynamically\n  MIT        very permissive, keep the copyright notice\n  Apache 2.0 permissive, includes an explicit patent grant\n  BSD        permissive, no requirement at all',
        chart: {
          kind: 'bar',
          title: 'The licences you will meet',
          caption: 'The permissive licences put no condition on the code you write; the copyleft ones require you to publish the source of anything derived from them.',
          data: [
            { label: 'MIT', value: 4, color: '#95ffa4' },
            { label: 'Apache 2.0', value: 3, color: '#95ffa4' },
            { label: 'BSD', value: 2, color: '#95ffa4' },
            { label: 'LGPL', value: 1, color: '#ffb86c' },
            { label: 'GPL', value: 1, color: '#f92672' }
          ]
        }
      },
      {
        title: 'What Ubuntu adds',
        body: 'Ubuntu is a distribution: the kernel plus the tools plus the installer plus the package list and the update machinery, all chosen and tested together. It ships every six months, with the even-year releases in April being the long term support ones that get five years of updates. That support window is the whole reason an organisation picks Ubuntu over the upstream kernel.',
        code: 'apt        installs and updates the software\ndpkg        the low-level package tool under apt\nsystemd     starts and supervises the services\nGNOME       the desktop\nsnap        the newer self-contained package format\nDebian      the distribution Ubuntu is derived from',
        chart: {
          kind: 'bar',
          title: 'How long each Ubuntu release is supported',
          caption: 'Even-year releases are the long term support ones. Odd-year releases get nine months, which is enough to try something and not enough to run a server on.',
          data: [
            { label: '24.04 LTS', value: 60, color: '#65b2ff' },
            { label: '22.04 LTS', value: 60, color: '#65b2ff' },
            { label: '20.04 LTS', value: 60, color: '#65b2ff' },
            { label: '26.04 LTS', value: 60, color: '#a7ff80' },
            { label: '25.10', value: 9, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'The three ways you will meet a Linux machine',
        body: 'A physical server, a virtual machine and a container are the same kernel with different amounts of everything else around it. A container shares the host kernel and has its own filesystem and process space, so it starts in milliseconds and cannot change the kernel. A virtual machine has its own kernel and takes minutes to start but can run a different operating system entirely. Knowing which one you are in explains most of the differences you will meet.',
        code: 'Physical server   own hardware, own kernel\nVirtual machine   own kernel, hardware is emulated\nContainer         shared kernel, own filesystem and namespaces',
        chart: {
          kind: 'meters',
          title: 'How heavy each form is',
          caption: 'A container is the lightest because it shares the kernel. A virtual machine carries its own, which is why it can boot a different operating system.',
          data: [
            { label: 'Container', value: 100, max: 400, color: '#95ffa4' },
            { label: 'Virtual machine', value: 400, max: 400, color: '#ffb86c' },
            { label: 'Physical server', value: 400, max: 400, color: '#65b2ff' }
          ]
        }
      },
      {
        title: 'Find out what you are running on',
        body: 'Before anything else, ask the machine what it is. The kernel version comes from `uname`, the distribution from the release file, and the identity of the user from `whoami`. These four commands answer most of the "what am I in?" questions before you have touched anything.',
        code: 'uname -a              kernel version, architecture, hostname\ncat /etc/os-release    the distribution and its release\nwhoami                the user you are running as\nid                   the user and every group it belongs to\nhostname              the name of this machine',
        chart: {
          kind: 'bar',
          title: 'What each command tells you',
          caption: 'Four commands cover the questions you ask about a machine you have just been given.',
          data: [
            { label: 'uname -a', value: 1, color: '#65b2ff' },
            { label: 'cat /etc/os-release', value: 1, color: '#65b2ff' },
            { label: 'whoami', value: 1, color: '#95ffa4' },
            { label: 'id', value: 1, color: '#95ffa4' }
          ]
        }
      },
    ],
    exam: 'Answer these on the command line: what kernel is running, what distribution and release is this, and what is the name of this machine.',
    outcome: 'You can say what Linux is, what a distribution adds to it, and which kind of machine you are sitting at.'
  },

  'Linux · The shell': {
    goal: 'Move around a machine from the command line and understand where you are.',
    material: [
      {
        title: 'The prompt tells you where you are',
        body: 'The prompt is the little text waiting for you. The part before the `$` is the user and the host, and the part after it is the current directory. That last part matters more than it looks: half of the mistakes on a command line are running a command in the wrong place. `pwd` prints the current directory whenever you are unsure.',
        code: 'user@host:~/projects/api$\n  user   who you are\n  host   which machine\n  ~      your home directory\n  projects/api   where you are\n\npwd        print the current directory\ncd        change directory\nls        list the directory\n'
      },
      {
        title: 'Paths are absolute or relative',
        body: 'An absolute path starts at the root and looks like `/home/sara/docs`. A relative path starts from where you are and looks like `../docs`. The root of the whole tree is `/`, and every absolute path begins there. `~` is a shortcut for your home directory, `..` is the directory above, and `.` is the directory you are in.',
        code: '/            the root of the filesystem\n/home/sara   the home directory of sara\n~            your home directory\n..           the parent directory\n.            the current directory\n*            any number of characters in a name\n?            exactly one character in a name',
        chart: {
          kind: 'bar',
          title: 'Where each path starts',
          caption: 'An absolute path is written from the root and works from anywhere. A relative path depends on where you are, which is why it fails in a script.',
          data: [
            { label: 'Absolute path', value: 1, color: '#95ffa4' },
            { label: 'Relative path', value: 0, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The flags you will use every day',
        body: 'A command is a program with a name, and the flags change what it does. The long form with two dashes is easier to read and easier to look up, and once you know a command well enough to use it daily you will prefer it. `ls -l` shows the permissions, owner, size and date of each file, and `ls -a` shows the dot files as well.',
        code: 'ls -l          long format: permissions, owner, group, size, date\nls -la         long format including the hidden files\nls -lh         the sizes in a form a human can read\ncd -           go back to the directory you were in\ncd ~           go to your home directory'
      },
      {
        title: 'Reading a file without opening an editor',
        body: '`cat` prints the whole file, `head` prints the first lines and `tail` the last. `less` pages through it and is the one to reach for when the file is long. `tail -f` keeps watching the end of a file, which is how you follow a log while something runs.',
        code: 'cat file.txt        print the whole file\nhead -n 5 file.txt   the first five lines\ntail -n 5 file.txt   the last five lines\ntail -f /var/log/syslog   follow a log as it grows\nless file.txt        page through it, q to quit'
      },
      {
        title: 'Copying, moving and removing',
        body: '`cp` copies, `mv` moves and also renames, and `rm` removes. There is no undo for `rm`, so the habit worth building is to make it a deliberate act. `cp -r` copies a directory and everything in it, and `rm -r` removes one. Naming the target directory in `mv` is what renames the file.',
        code: 'cp source.txt copy.txt       copy a file\ncp -r folder backup/          copy a directory and its contents\nmv old.txt new.txt            rename\nmv file.txt /other/place/     move a file\nrm file.txt                   remove a file\nrm -r folder/                 remove a directory and its contents'
      },
      {
        title: 'The man page is the real documentation',
        body: 'Every command on the machine has a man page that is written by the same people who wrote the command. `man ls` opens it, `/pattern` searches inside it, `n` goes to the next match and `q` leaves. The page ends with a "SEE ALSO" section that links to the related commands, which is the fastest way into a subject you do not know.',
        code: 'man ls              the manual page for ls\nman 5 passwd         section 5: the file format\napropos mount        find a command by what it does\nwhatis mount        a one-line description\nman -k "copy file"  search the descriptions'
      },
      {
        title: 'The command that does not need a manual',
        body: '`command --help` gives a short summary of the flags for almost everything, and it is faster than the man page when you only want to know one switch. `history` shows what you have run, and the `!!` repeats the last command. `echo` and `printf` write text, and `which` finds where a command lives.',
        code: 'ls --help       the flags, briefly\nhistory         what you have run\n!!              the last command again\n!$              the last argument of the last command\nwhich ls        where is this program\ntype ls         is it a program, a builtin or an alias'
      },
      {
        title: 'The file types',
        body: 'Every file carries a type as well as a name. The `ls -l` output shows it in the first character: a dash for a regular file, `d` for a directory, `l` for a symlink. The `file` command looks inside and says what it really is, which is the honest answer when the name lies.',
        code: 'ls -l\n-rw-r--r--   regular file\ndrwxr-xr-x   directory\nlrwxrwxrwx   symbolic link\n\nfile script.sh    # "Bourne-Again shell script, ASCII text executable"\nfile image       # "PNG image data, 1920 x 1080"',
      },
      {
        title: 'Making directories and moving through them',
        body: '`mkdir` makes a directory and `rmdir` removes an empty one. `mkdir -p` creates the whole path and does not complain if it already exists, which makes it safe to put in a script. `cd` with no argument goes home.',
        code: 'mkdir reports          make one directory\nmkdir -p a/b/c       make the whole path, ignoring what exists\nrmdir empty           remove an empty directory\ncd                    go to your home directory\ncd -                  go back to the previous directory\npwd                   where am I now'
      },
      {
        title: 'Finding things',
        body: '`find` walks the tree and matches on more than the name; `locate` looks up a database that is built periodically. `grep` searches inside files. Between them they answer "where is it" and "which files mention it".',
        code: 'find . -name "*.log"          by name\nfind . -name "*.log" -mtime -1  changed in the last day\nfind . -type d -name node_modules  by type\nfind / -name config.json 2>/dev/null\n\ngrep -r "apiKey" .       which files mention it\ngrep -rn "apiKey" .      with line numbers\nlocate nginx.conf      from the database'
      },
      {
        title: 'The wildcards',
        body: 'The shell expands a wildcard before the command ever runs, so `*.txt` becomes a list of file names and the command sees those names as ordinary arguments. This is why quoting matters: a quoted wildcard is passed through unexpanded.',
        code: 'ls *.txt            every .txt file in this directory\nrm *.tmp            careful\nls "*.txt"          the literal characters, not a match\n\nls ?.log            one character\nls [a-c].log        one character from the set\nls *.{js,ts}        either extension'
      },
      {
        title: 'Hidden files and the home directory',
        body: 'A name that starts with a dot is hidden — not secret, just skipped by a plain `ls`. Most of the configuration for a tool lives in one, which is why `ls -a` is the flag you use most.',
        code: 'ls -a            show the dot files\nls -la           with the details\n\n~/.bashrc         what the shell reads when it starts\n~/.profile        what a login shell reads\n~/.ssh/           your keys and the known hosts file'
      },
      {
        title: 'Reading and writing files',
        body: 'A heredoc gives a command its input from the text you type, which is the tidy way to write a file without opening an editor. `tee` writes to a file and still prints to the screen, so you can watch what you are doing.',
        code: 'cat > notes.txt <<EOF\nfirst line\nsecond line\nEOF\n\ncat <<EOF > config.json\n{ "port": 8080 }\nEOF\n\ncat file | tee copy.txt    write to the file and to the screen'
      },
      {
        title: 'The exit status',
        body: 'Every command ends with a number. Zero means success, anything else means failure. It is the only thing another program can rely on, and it is what lets a script decide whether to continue.',
        code: 'ls /nonexistent\necho $?        # 2, could not find it\n\ntrue;  echo $?   # 0\necho $?         # 0\n\nfalse; echo $?   # 1'
      },
      {
        title: 'Permissions in one line',
        body: 'The numeric form is the one to memorise: 644 for a file that only you can write, 755 for a program everyone can run. The rest of the forms are for when you need to change exactly one letter of an existing set.',
        code: 'chmod 644 file.txt    rw-r--r--\nchmod 755 script.sh   rwxr-xr-x\nchmod 600 file.txt    rw-------\nchmod +x script.sh    make it runnable\n\nls -l file.txt\n# -rw-r--r--  1 sara  devs  2048  notes.txt'
      },
      {
        title: 'Environment variables',
        body: 'A variable set without `export` lives only in the shell. Exported, it is copied into the environment of every program that runs, which is how `PATH`, `HOME` and `LANG` reach the programs that need them.',
        code: 'NAME="Imon"\necho $NAME          # the shell variable\n\nexport NAME\necho $NAME          # now the programs see it too\n\nenv | sort         the whole environment\nprintenv PATH'
      },
      {
        title: 'The shell is not one program',
        body: 'What you type goes to a shell, which is usually bash but can be zsh, fish or dash. The syntax differs a little between them, so a script that works in one may not in another — which is why the shebang names the one you meant.',
        code: '#!/bin/bash      the script runs under bash\n#!/bin/sh        under the plain POSIX shell\n#!/usr/bin/env bash  under bash, found on the PATH\n\necho $SHELL      the shell you are sitting in\ncat /etc/shells the shells the system knows'
      },
      {
        title: 'Tab completion and history',
        body: 'Tab completes a filename, a command or an argument, and pressing it twice lists what matches. The history is a file you can search with Ctrl+R, which is usually faster than remembering the exact name of a flag.',
        code: 'Tab        complete, Tab Tab list the matches\nCtrl+R      search the history backwards\nCtrl+A      start of the line\nCtrl+E      end of the line\nCtrl+U      delete to the start\nCtrl+L      clear the screen\nCtrl+C      abandon the current line'
      },
      {
        title: 'The things that bite',
        body: 'A missing space breaks the command, an unquoted space splits it, and a `rm` with a glob can remove far more than you meant. These four cause most of the damage on a command line.',
        code: 'rm file.txt      correct\nrmfile.txt       wrong, no such command\nrm my file.txt   wrong, two arguments\nrm -rf /         very wrong\n\nAlways quote the variable:\nrm -rf "$DIR"/    not rm -rf $DIR/'
      },
      {
        title: 'Getting help when you are stuck',
        body: 'The manual page is the reference, `--help` is the summary, and the messages a tool prints on a mistake are usually more useful than either. When a command fails, read the error before changing anything.',
        code: 'command --help\nman command\nman -k "keyword"    search by description\n\nsudo apt install manpages  # the docs, if they are missing'
      }
    ],
    exam: 'From the command line: find your current directory, list the files including the hidden ones with their permissions, and read the manual page for one command you use every day.',
    outcome: 'You can move around a machine, find files, read the documentation and get back out of a directory you did not mean to enter.'
  },

  'Linux · Files and permissions': {
    goal: 'Understand who can read, write and run a file, and how to set it.',
    material: [
      {
        title: 'Every file has an owner and a group',
        body: 'Each file belongs to one user and one group. The permissions then say what the owner, the group and everyone else may do with it. This is the whole of the Linux security model for files, and it is why a file your account cannot read may still be readable by a program running as a different user.',
        code: 'ls -l\n\n-rw-r--r--  1 sara  devs  2048 Jan 12 09:14 notes.txt\n |  ||||||  |   |    |\n |  ||||||  |   |    +-- the group\n |  ||||||   |   +------- the size in bytes\n |  |||||    +----------- the date\n |  ||||----------------- the permissions\n |  ||+------------------- other: rwx\n |  +-------------------- group: rwx\n +----------------------- owner: rwx'
      },
      {
        title: 'Read, write and execute',
        body: 'The three letters are read, write and execute. On a directory the same three letters mean something different: read lists the names inside, write allows files to be created and removed, and execute allows the directory to be entered. This is why a directory you cannot enter shows nothing, even when its permissions look generous.',
        code: 'r  read the file, or list the names in a directory\nw  write to the file, or create and remove names in a directory\nx  run the file, or enter and traverse the directory\n\nOn a directory, w without x is useless: you can\ncreate names but you cannot reach them afterwards.',
        video: {
          url: 'https://www.youtube.com/watch?v=o_2aXxEqtao',
          title: 'Linux file permissions: chmod, umask and ACLs',
          author: 'WhiteboardDoodles',
          caption: 'The three bits on each of three groups, and what each combination actually lets you do.'
        }
      },
      {
        title: 'Setting the permissions',
        body: '`chmod` changes the permissions. The symbolic form names who and what: `u` owner, `g` group, `o` others, and `+`, `-`, `=` to add, remove or set. The numeric form is three digits for owner, group and others, where 4 is read, 2 is write and 1 is execute. `chown` changes the owner and `chgrp` the group.',
        code: 'chmod 644 file.txt     rw-r--r--   the usual for a file\nchmod 755 script.sh     rwxr-xr-x   the usual for a program\nchmod u+x script.sh     add execute for the owner only\nchmod go-rw file.txt    take away group and other rights\nchown sara file.txt     change the owner\nchgrp devs file.txt     change the group',
        chart: {
          kind: 'bar',
          title: 'The numeric permissions, digit by digit',
          caption: 'Each digit is the sum of read (4), write (2) and execute (1), for the owner, the group and everyone else in that order.',
          data: [
            { label: '4 — read', value: 4, color: '#65b2ff' },
            { label: '2 — write', value: 2, color: '#ffb86c' },
            { label: '1 — execute', value: 1, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'The directory permissions that catch people out',
        body: 'To reach a file you need execute on every directory along the path. To list a directory you need read on it. To create a file inside it you need write and execute on it. A directory with mode 700 is private to its owner, which is why `~/.ssh` is set that way and why a key inside it is protected even though the key file itself may be readable.',
        code: 'To list a directory:        r on it\nTo create a file in it:      w and x on it\nTo reach a file inside it:   x on it and on every parent\n\nchmod 700 ~/.ssh            the usual for a private key\nchmod 600 ~/.ssh/id_ed25519',
        chart: {
          kind: 'pie',
          title: 'What a 700 directory allows',
          caption: 'A mode of 700 is private to the owner, which is why ~/.ssh is set that way: the key inside is protected even when the key file itself is readable.',
          data: [
            { label: 'The owner', value: 100, color: '#95ffa4' },
            { label: 'The group', value: 0, color: '#2a3049' },
            { label: 'Everyone else', value: 0, color: '#2a3049' }
          ]
        }
      },
      {
        title: 'Links: two names for one file',
        body: 'A hard link is another name for the same inode, and it cannot cross a filesystem. A symbolic link is a file that holds a path, and it can point anywhere including across filesystems, but it breaks if the target moves. `ln -s` makes a symbolic link, which is what you want for a version switch such as a "current" release.',
        code: 'ln source.txt hardlink.txt     another name for the same file\nln -s /opt/app/v2 current        a symbolic link to a directory\n\nls -l shows a symbolic link with an arrow\nreadlink current   where the link points'
      },
      {
        title: 'Finding things',
        body: '`find` walks the tree and matches on more than the name: type, size, time and permissions. `locate` is faster because it searches an index, but the index is only as fresh as the last update. `grep` searches inside files, and `grep -r` searches a whole tree. `which` and `type` answer "where is this program" for a single name.',
        code: 'find /var/log -name "*.log"        by name\nfind /home -type f -size +100M         by size\nfind . -mtime -1                       changed in the last day\nfind . -perm -u+w                     files anyone can write\nlocate nginx.conf                     from the index\ntype -a python3      every python3 on the path'
      }
    ],
    exam: 'Read the permissions of a file with `ls -l`, explain each part of the line, then set a script to mode 755 and a private key to mode 600.',
    outcome: 'You can read any `ls -l` line at a glance and set permissions that do what you meant.'
  },

  'Linux · Users and groups': {
    goal: 'Work with accounts, groups and the access they give.',
    material: [
      {
        title: 'Every process runs as somebody',
        body: 'Linux has no notion of a person logging in. It has users, and each process belongs to one of them. That user then owns the files it creates and inherits the groups it belongs to. This is why a service that drops its privileges can no longer read the files of the account it started as.',
        code: 'whoami        the account you are running as\nid             the account and every group\nid sara         the same for another account\ngroups         the groups you are in\nwho            who is logged in\nw               who is logged in and what they are doing'
      },
      {
        title: 'The passwd file',
        body: 'The accounts themselves live in `/etc/passwd`, one per line, with the name, a marker for the password, the user id, the group id, a home directory and a login shell. The password itself is not here; it is a hash in `/etc/shadow`, which only root can read. The user id of 0 is root, and it is the only account that can do anything regardless of permissions.',
        code: 'root:x:0:0:root:/root:/bin/bash\nsara:x:1000:1000:Sara:/home/sara:/bin/bash\n |    |  |   |    |        |\n |    |  |   |    |        +-- the login shell\n |    |  |   |    +----------- the home directory\n |    |  |   +--------------- the primary group id\n |    |  +------------------- the user id, 0 is root\n |    +---------------------- the password marker, x\n +--------------------------- the account name'
      },
      {
        title: 'Groups and the groups file',
        body: 'A group lets several accounts share access to a set of files without making the files world-readable. Each account has one primary group and can belong to any number of others. The group ids live in `/etc/group`, where the third field lists the accounts that are members.',
        code: '/etc/group\n\ndevs:x:1000:sara,omar\nsudo:x:27:sara\n\nEach account gets a group of its own by default,\nwhich is why a file is usually owned by one user\nand one group.'
      },
      {
        title: 'Adding and removing accounts',
        body: '`useradd` creates an account and `userdel` removes one. `adduser` on Ubuntu is the friendlier wrapper that asks sensible questions. A new account needs a home directory, and the `-m` switch of `useradd` makes one. The `-G` switch adds the account to groups, which is how you give someone `sudo`.',
        code: 'sudo adduser sara              on Ubuntu, asks the questions\nsudo useradd -m -G devs tom     the low-level tool\nsudo passwd sara                set the password\nsudo userdel tom                remove the account\nsudo usermod -aG sudo sara      give an account sudo\nsudo groupadd devs              make a group'
      },
      {
        title: 'Running as somebody else',
        body: '`sudo` runs one command as root and asks for the password. `su` opens a shell as another account. The `sudo -l` command lists what you are allowed to run. Giving `sudo` to an account is a deliberate act, and the rule of thumb is to give it to people rather than to programs.',
        code: 'sudo command       run one command as root\nsu - sara         open a shell as sara\nsu -               open a shell as root\nsudo -l           what am I allowed to run\nsudo -u sara ls    run ls as sara\nid                confirm who you are now'
      },
      {
        title: 'The password rules that matter',
        body: 'A good password is long rather than strange, because length buys more than complexity does. On Ubuntu, `passwd` sets the password and `chage` sets how long it lasts. The lock and unlock commands are worth knowing: a locked account with a password set cannot log in, and unlocking it restores that password.',
        code: 'sudo passwd sara            set the password\nsudo passwd -l sara           lock the account\nsudo passwd -u sara           unlock it\nsudo chage -M 90 sara         expire the password in 90 days\nsudo chage -l sara            see the policy'
      }
    ],
    exam: 'Find out who you are and which groups you belong to, read the passwd entry for your own account, and explain what the third field of each group line means.',
    outcome: 'You can read the account database, tell which groups give an account its access, and give or take that access on purpose.'
  },

  'Linux · Packages': {
    goal: 'Install, update and remove software the way the distribution intends.',
    material: [
      {
        title: 'apt is the front door',
        body: 'Debian and Ubuntu use apt to install software from a list of known-good repositories. The list itself lives in `/etc/apt/sources.list` and in the `.list` files under `/etc/apt/sources.list.d`. The package database is a local index that apt updates before it installs, so the index is what tells apt which versions are available.',
        code: 'sudo apt update                 refresh the package lists\nsudo apt upgrade                upgrade what is installed\nsudo apt install nginx           install a package\nsudo apt remove nginx            remove it, keeping the config\nsudo apt autoremove              remove what nothing needs\napt search nginx                 search the index\napt show nginx                  the details of one package'
      },
      {
        title: 'Where a package comes from',
        body: 'The repositories are declared with a line that names the source, the suite and the components. On Ubuntu the suite is the release name such as `noble` or `jammy`, and the components are `main`, `restricted`, `universe` and `multiverse`. A package from `universe` is community-maintained, which is fine but worth knowing when you care about support.',
        code: 'deb http://archive.ubuntu.com/ubuntu noble main universe\n\nmain         free, the core of the distribution\nrestricted    free but with a licence that blocks some uses\nuniverse     community maintained, not the same support\nmultiverse  packages whose licence allows more than one thing',
        chart: {
          kind: 'bar',
          title: 'Where a package can come from',
          caption: 'The repository is the normal answer. The others are for the software that is not in it, and each one needs a different level of trust.',
          data: [
            { label: 'Ubuntu repository', value: 90, color: '#95ffa4' },
            { label: 'PPA', value: 60, color: '#65b2ff' },
            { label: 'Snap store', value: 50, color: '#ffb86c' },
            { label: 'Flatpak remote', value: 50, color: '#b9a6ff' },
            { label: 'Built from source', value: 20, color: '#f92672' }
          ]
        }
      },
      {
        title: 'Finding what is installed and what depends on it',
        body: '`dpkg` is the low-level tool that actually unpacks a package, and `apt` sits on top of it. `dpkg -l` lists everything installed, `dpkg -L` lists the files a package owns, and `dpkg -S` finds which package owns a file. `apt list --installed` gives the same list in a form that is easier to read.',
        code: 'dpkg -l                  everything installed\ndpkg -L nginx              the files a package owns\ndpkg -S /usr/sbin/nginx    which package owns this file\ndpkg -S nginx              search for a package name\napt list --installed       the installed list, tidier\nwhich nginx                where the program actually is'
      },
      {
        title: 'Adding a repository the right way',
        body: 'A third-party repository needs a key and a source line, and the key has to be stored in a file under `/etc/apt/keyrings` that apt can read. Adding the source without the key gives a warning that apt ignores, and the install fails later with a confusing message about the signature.',
        code: 'sudo apt install curl gpg\nsudo mkdir -p /etc/apt/keyrings\nsudo curl -fsSL <url> | sudo gpg --dearmor \\\n     -o /etc/apt/keyrings/<vendor>.gpg\necho "deb [signed-by=/etc/apt/keyrings/<vendor>.gpg] <url>" | \\\n     sudo tee /etc/apt/sources.list.d/<vendor>.list\nsudo apt update'
      },
      {
        title: 'Snap, flatpak and the difference',
        body: 'Apt installs packages that were built for the release, which is the right choice for a server. Snap and flatpak install self-contained bundles that carry their own dependencies, so they are bigger but do not disturb the rest of the system. They also update on their own schedule, which is a surprise on a machine where you want to pin a version.',
        code: 'snap list              the installed snaps\nsudo snap install <name>\nsudo snap refresh       update them all\n\nApt packages integrate with the system.\nSnap packages are isolated but update themselves.',
        chart: {
          kind: 'meters',
          title: 'How each format carries the dependencies',
          caption: 'A Debian package lists what it needs. A snap and a flatpak carry everything with them, which is why they are bigger and why they behave the same on another machine.',
          data: [
            { label: 'apt package', value: 1, max: 3, color: '#ffb86c' },
            { label: 'snap', value: 3, max: 3, color: '#95ffa4' },
            { label: 'flatpak', value: 3, max: 3, color: '#65b2ff' }
          ]
        }
      },
      {
        title: 'Building from source',
        body: 'Some software is not packaged and has to be built. The steps are the same nearly every time: configure, make, install. `configure` works out where everything goes and what the machine supports, `make` builds it, and `make install` copies the result into place. Read the `INSTALL` file first — it is there because the order is not always the standard one.',
        code: 'tar xzf package.tar.gz\ncd package-1.2.3\n./configure --prefix=/usr/local\nmake -j$(nproc)\nsudo make install\n\nThe prefix decides where the files end up.'
      }
    ],
    exam: 'Refresh the package lists, install a small package, find which package owns a particular program, and list the files one installed package owns.',
    outcome: 'You can install and remove software from a repository, find what owns a file, and add a third-party repository correctly.'
  },

  'Linux · Processes and services': {
    goal: 'Watch what is running, and start and stop the services a machine depends on.',
    material: [
      {
        title: 'Every running program is a process',
        body: 'A process has a process id, a parent, a user, and a set of file descriptors. The first process of a machine is `init`, which on modern Linux is systemd, and everything else descends from it. `ps` shows what is running and `top` shows it live, updating as you watch.',
        code: 'ps aux                 every process, with the user\nps -ef                  the same, in another style\ntop                     the live view, q to leave\nhtop                    a nicer live view if installed\nps -p 1234 -o pid,cmd    one process in detail\nkill -l                  the signals you can send'
      },
      {
        title: 'Signals are how you ask a process to stop',
        body: 'A signal is a message to a process. `SIGTERM` asks it to stop cleanly and is the one to use first. `SIGKILL` cannot be caught or ignored, so it is the last resort and it leaves cleanup undone. `SIGINT` is what Ctrl+C sends, and `SIGHUP` is what a terminal sends when it closes.',
        code: 'kill 1234             ask politely, SIGTERM\nkill -9 1234           do not give it a choice\nkill -HUP 1234          ask it to reload its config\npkill nginx             stop by name\nkillall nginx           the same, for every process of that name',
        chart: {
          kind: 'bar',
          title: 'The signals you will send',
          caption: 'SIGTERM asks politely and can be caught. SIGKILL cannot be caught or ignored, which is why it is the last resort and not the first.',
          data: [
            { label: 'SIGTERM (15)', value: 15, color: '#95ffa4' },
            { label: 'SIGINT (2)', value: 2, color: '#65b2ff' },
            { label: 'SIGHUP (1)', value: 1, color: '#ffb86c' },
            { label: 'SIGKILL (9)', value: 9, color: '#f92672' }
          ]
        }
      },
      {
        title: 'systemd runs the services',
        body: 'A unit file describes a service: what runs, as whom, when it should start, and what to do if it stops. The directory is `/etc/systemd/system` for the services of this machine and `/lib/systemd/system` for the ones the distribution ships. `systemctl` is the tool that talks to systemd.',
        code: 'systemctl status nginx     is it running, and what happened\nsystemctl start nginx      start it now\nsystemctl stop nginx       stop it now\nsystemctl restart nginx    stop and start it\nsystemctl enable nginx     start it at boot\nsystemctl disable nginx    do not start it at boot\nsystemctl list-units        what is running now',
        chart: {
          kind: 'bar',
          title: 'The commands that run a service',
          caption: 'The same four verbs apply to every unit: start it, stop it, ask it to reload, and see what it is doing.',
          data: [
            { label: 'status', value: 1, color: '#65b2ff' },
            { label: 'start', value: 1, color: '#95ffa4' },
            { label: 'stop', value: 1, color: '#ffb86c' },
            { label: 'restart', value: 1, color: '#b9a6ff' },
            { label: 'enable', value: 1, color: '#63f2f1' }
          ]
        }
      },
      {
        title: 'Reading a unit file',
        body: 'A unit file is a small set of sections. `Unit` says what it is and what it depends on, `Service` says what actually runs and as whom, and `Install` says when it should be enabled at boot. The `ExecStart` line is the command itself, and `Restart=on-failure` is what makes systemd put a crashed service back.',
        code: '[Unit]\nDescription=NGINX HTTP server\nAfter=network.target\n\n[Service]\nType=simple\nUser=www-data\nExecStart=/usr/sbin/nginx -g "daemon off;"\nRestart=on-failure\n\n[Install]\nWantedBy=multi-user.target'
      },
      {
        title: 'When a change to a unit does nothing',
        body: 'systemd reads the unit files at boot. After you edit one you have to tell systemd to read them again, and then restart the service. Forgetting the reload step is the most common reason a configuration change appears to be ignored.',
        code: 'sudo systemctl daemon-reload\nsudo systemctl restart nginx\n\nsystemctl daemon-reload   reread the unit files\nsystemctl restart         apply the change'
      },
      {
        title: 'The logs a service writes',
        body: 'systemd collects what a service writes to its output and puts it in the journal. `journalctl` reads the journal, and it can follow it, filter it and show it since a given time. For a service that writes its own log files instead, `/var/log` is where they usually go.',
        code: 'journalctl -u nginx              the log of one unit\njournalctl -u nginx -f            follow it live\njournalctl -u nginx --since today\njournalctl -p err                the errors only\njournalctl --disk-usage          how much space it takes\nls /var/log                     the log files'
      }
    ],
    exam: 'Find the running process that owns a listening port, stop a service cleanly, read the last twenty lines of its log, and enable it so it starts at boot.',
    outcome: 'You can see what is running, stop it the right way, start it at boot and read what it has been saying.'
  },

  'Linux · Networking': {
    goal: 'Read and change the network settings of a machine from the command line.',
    material: [
      {
        title: 'The name of the interface',
        body: 'Every interface has a name and an address. Older systems named them `eth0` and `wlan0`; modern Linux names them predictably by type: `en` for ethernet, `wl` for wireless, `lo` for loopback. The predictable names are set from the hardware address so they stay the same across reboots, unlike the old ones.',
        code: 'ip -br addr        the addresses, one line each\nip -br link        the interfaces and their state\nip addr show       the long form\nhostname -I        the addresses of this machine\nip route           where the traffic goes'
      },
      {
        title: 'Reading the routes',
        body: 'A route says which way a packet should leave. The default route is the one that catches everything else, and it points at the gateway. A connected route appears automatically for each network the machine is on. `traceroute` shows the path a packet takes and `mtr` keeps showing it.',
        code: 'ip route\n\ndefault via 192.168.1.1 dev eth0 src 192.168.1.10\n192.168.1.0/24 dev eth0 proto kernel scope link src 192.168.1.10\n\ntraceroute example.com\nmtr example.com',
        chart: {
          kind: 'bar',
          title: 'What each route field tells you',
          caption: 'The destination and the mask say which addresses the route covers; the gateway says where the traffic goes; the metric breaks a tie between two routes to the same place.',
          data: [
            { label: 'Destination', value: 1, color: '#65b2ff' },
            { label: 'Gateway', value: 1, color: '#95ffa4' },
            { label: 'Flags', value: 1, color: '#ffb86c' },
            { label: 'Metric', value: 1, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'Finding out who is on the network',
        body: '`ip neigh` shows the addresses the machine has seen on the network and how it learned them. `ping` checks that a host answers. `nmap` scans a range of ports, and `arp` shows the address-to-hardware mapping on a local network. A machine that will not reach the outside is often stuck at the first hop, and `traceroute` shows where.',
        code: 'ip neigh\nping -c 4 192.168.1.1\nping -c 4 example.com\ntraceroute example.com\nnmap -sn 192.168.1.0/24       who is alive\nnmap -p 22,80,443 host       which ports are open'
      },
      {
        title: 'Name resolution',
        body: '`/etc/hosts` maps names to addresses for this machine only, and it wins over the resolver, which is useful for testing. The resolver itself is set in `/etc/resolv.conf`, which usually points at a nameserver run by the network. `dig` asks a nameserver a question and shows the answer in full, while `nslookup` is the older tool.',
        code: 'cat /etc/hosts\ncat /etc/resolv.conf\ndig example.com\ndig example.com +short\nhost example.com\nnslookup example.com'
      },
      {
        title: 'Listening sockets and the services behind them',
        body: 'A socket in the LISTEN state is a port something is waiting on. `ss` shows them, and it is the modern replacement for `netstat`. Knowing which port belongs to which process is the first step in almost every network fault, because the port tells you which service to go and look at.',
        code: 'ss -tulpn            the listening ports and who owns them\nss -tulpn | grep :80   just the web one\nss -ant                every connection\nlsof -i :8080           the process on a port\nnetstat -tulpn         the older tool'
      },
      {
        title: 'Changing the configuration',
        body: 'Netplan holds the file-based configuration on Ubuntu, and it is rendered into the network manager or the network scripts underneath. The files live in `/etc/netplan` and are YAML. A change needs an apply, and the `try` option is the safe one, because it rolls back if the change takes the connection away.',
        code: 'ls /etc/netplan\nsudo nano /etc/netplan/00-config.yaml\nsudo netplan try      safe, rolls back\nsudo netplan apply    make it permanent\nsudo netplan get     show the result'
      },
      {
        title: 'A firewall on the machine',
        body: '`ufw` is the firewall Ubuntu ships. It has rules for incoming traffic and a default policy for what to do with anything not matched. `iptables` and `nftables` are the lower-level tools underneath, and what you will meet in the documentation of other software.',
        code: 'sudo ufw status\nsudo ufw allow 22/tcp\nsudo ufw allow 80/tcp\nsudo ufw default deny incoming\nsudo ufw enable\nsudo ufw disable\n\niptables -L -n      the rules underneath'
      }
    ],
    exam: 'Read the addresses of this machine, find the default route, check which ports are listening and which process owns port 80, and resolve a name with dig.',
    outcome: 'You can see how a machine is addressed, where its traffic goes, what is listening, and what a name resolves to.'
  },

  'Linux · Storage': {
    goal: 'Understand the disks, the filesystem and how the space is used.',
    material: [
      {
        title: 'The block devices and the partitions',
        body: 'A disk appears as a block device such as `/dev/sda` or `/dev/nvme0n1`. It is divided into partitions, and each partition usually holds a filesystem. `/dev/sda1` is the first partition of the first disk, and `/dev/nvme0n1p1` is the first partition of an NVMe disk, where the `p` separates the partition from the disk name.',
        code: 'lsblk              the disks and their partitions\nlsblk -f            with the filesystem and the label\nfdisk -l            the partition table in detail\nblkid               the UUIDs and the labels\n\n/dev/sda1      first partition of a SCSI or SATA disk\n/dev/nvme0n1p1  first partition of an NVMe disk'
      },
      {
        title: 'The filesystem and how it is mounted',
        body: 'A filesystem is the structure that gives a partition its files. The mount table in `/etc/fstab` says which filesystem goes where at boot, and it is read by `mount -a`. The mount point `/` is the root of the tree. Everything else hangs off it, which is why a separate disk can be mounted anywhere inside it.',
        code: 'mount                  what is mounted now\ndf -h                  the space on each filesystem\ndf -i                  the inodes, the number of files\nfindmnt                the mount table, tidier\ncat /etc/fstab         what is mounted at boot\n\nUUID=xxxx  /  ext4  defaults  0  1'
      },
      {
        title: 'The space has gone somewhere',
        body: 'When a disk is full, `df` tells you which filesystem is full and `du` tells you what inside it is using the space. `du` walks the tree and adds up; `ncdu` does the same interactively and is far faster when hunting. A deleted file that is still held open by a running process keeps the space used until the process lets go.',
        code: 'du -sh *             the size of each thing here\ndu -sh /var/* | sort -h   the biggest first\nncdu /                the interactive version\ndf -h                  the filesystem that is full\n\nlsof +L1               deleted files still held open',
        chart: {
          kind: 'pie',
          title: 'Where the space on a full disk usually is',
          caption: 'Logs, caches and old images are the three that fill a disk without anybody noticing, and all three are safe to clear.',
          data: [
            { label: 'Logs', value: 40, color: '#f92672' },
            { label: 'Caches', value: 30, color: '#ffb86c' },
            { label: 'Old images', value: 20, color: '#65b2ff' },
            { label: 'Real data', value: 10, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'The inodes and the limit on files',
        body: 'An inode is the record of one file. A filesystem can run out of inodes before it runs out of bytes, which shows up as a disk that has plenty of space but cannot create a file. The number of inodes is fixed when the filesystem is made, and `df -i` shows how many are left.',
        code: 'df -i              the inodes used and free\ndf -i /             just for the root filesystem\n\nAn empty disk with no free inodes is a\nfilesystem full of directory entries, not bytes.'
      },
      {
        title: 'Making and checking a filesystem',
        body: '`mkfs` makes a filesystem on a partition and `fsck` checks and repairs one. Both are destructive in the sense that you should know exactly which partition you are pointing at. `mke2fs` is the ext4 tool, and `fsck.ext4` is the checker for the same filesystem.',
        code: 'sudo mkfs.ext4 /dev/sdb1\nsudo fsck.ext4 /dev/sdb1\nsudo blkid /dev/sdb1\n\nAlways check the partition with lsblk first.\nA partition with the wrong name gets formatted.'
      },
      {
        title: 'Logical volumes and the snapshot',
        body: 'LVM puts a layer of flexibility between the disk and the filesystem. A logical volume can be grown, shrunk and snapshotted, and several volumes can share one physical disk. A snapshot is a copy-on-write view of a volume at one moment, which is how you back up a database without stopping it.',
        code: 'sudo vgs              the volume groups\nsudo vss /             the snapshots\nsudo lvcreate -L 10G -n data vg0\nsudo lvextend -L +5G /dev/vg0/data\nsudo lvconvert --merge vg0/snap1   merge a snapshot back\n\nLVM needs the LVM tools installed.'
      }
    ],
    exam: 'List the disks and their partitions, show the filesystem table, find the biggest directory under /var, and explain why a disk with free space can still refuse to create a file.',
    outcome: 'You can find the disks, see what is mounted where, find where the space went, and tell the difference between a full disk and a full filesystem.'
  },

  'Linux · The shell in earnest': {
    goal: 'Combine small commands, handle text, and write a script that does the work.',
    material: [
      {
        title: 'Standard input, output and error',
        body: 'Every program has three streams: what it reads, what it writes and where it reports what went wrong. The shell connects them with the pipe character and the redirection operators. This is the whole idea behind the Unix tools, and it is why a program that does one thing well is enough.',
        code: '>   write to a file, replacing it\n>>  write to a file, adding to it\n<   read from a file\n2>  write the errors to a file\n2>&1  send the errors where the output went\n|   pass the output of one into the next'
      },
      {
        title: 'Pipes are the point',
        body: 'A pipe sends the output of one command into the input of the next. `cat` reads a file, `grep` selects the lines that match and `wc` counts what is left. Chaining them is how you answer a question about a log without writing any code.',
        code: 'cat access.log | grep "404" | wc -l\n\nequivalently, and better:\n\ngrep "404" access.log | wc -l\n\ngrep -c "404" access.log\n\nwhoops  — the missing piece is that grep -c\nalready counts, so the pipe is not needed',
        chart: {
          kind: 'line',
          title: 'What a pipeline does to a stream',
          caption: 'Each stage reads the previous stage’s output and writes its own. The exit status of the whole pipeline is the one of the last stage, unless pipefail is set.',
          data: [
            { label: 'read', group: 'bytes', value: 1000, color: '#65b2ff' },
            { label: 'grep', group: 'bytes', value: 120, color: '#65b2ff' },
            { label: 'sort', group: 'bytes', value: 120, color: '#65b2ff' },
            { label: 'head', group: 'bytes', value: 10, color: '#65b2ff' },
            { label: 'read', group: 'lines', value: 100, color: '#95ffa4' },
            { label: 'grep', group: 'lines', value: 12, color: '#95ffa4' },
            { label: 'sort', group: 'lines', value: 12, color: '#95ffa4' },
            { label: 'head', group: 'lines', value: 1, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'Working with text',
        body: '`cut` takes columns apart, `paste` puts them together, `sort` orders them, `uniq` removes the repeats that are next to each other, and `tr` changes characters. `awk` reads a line at a time and pulls the fields out of it. Together these turn a log into a report.',
        code: 'cut -d, -f1,3 data.csv          two columns\nsort names.txt | uniq -c          count each name\ntr a-z A-Z < file.txt            change the case\nawk -F, \'{print $1}\' data.csv     the first field of each line\nawk \'{sum += $1} END {print sum}\' numbers.txt\nsed \'s/old/new/g\' file.txt       replace everywhere'
      },
      {
        title: 'The script itself',
        body: 'A script is a file of commands that runs as one. The first line names the interpreter, and every line is run as though it were typed. A script needs the execute bit set before it can be run directly, and the `$?` variable holds the exit status of the last command.',
        code: '#!/bin/bash\n# backup.sh\nset -euo pipefail\n\nSOURCE="/home/sara/data"\nDEST="/backup"\nSTAMP=$(date +%Y%m%d)\n\ntar -czf "$DEST/data-$STAMP.tar.gz" "$SOURCE"\necho "backed up to $DEST/data-$STAMP.tar.gz"\n\nchmod +x backup.sh\n./backup.sh'
      },
      {
        title: 'Guessing and testing',
        body: 'The shell checks a condition with `test` or its shorter form `[`, and combines the results with `&&` and `||`. `&&` runs the second command only when the first succeeded, and `||` runs it only when the first failed. `if`, `for` and `while` build the larger shapes out of the same idea.',
        code: 'if [ -f "$FILE" ]; then\n  echo "it is there"\nfi\n\n[ -d "$DIR" ] && echo "a directory"\n[ -z "$EMPTY" ] || echo "not empty"\n\nfor file in *.txt; do\n  echo "found $file"\ndone\n\nwhile read -r line; do\n  echo "$line"\ndone < input.txt'
      },
      {
        title: 'Arguments and the exit status',
        body: 'A script receives its arguments as `$1`, `$2` and so on, and `$#` is how many there are. `$@` holds them all, and `$0` is the name of the script itself. The exit status is zero for success and anything else for failure, and it is what lets another program know how it went.',
        code: '#!/bin/bash\nif [ $# -lt 2 ]; then\n  echo "usage: $0 <name> <value>" >&2\n  exit 1\nfi\n\necho "name is $1"\necho "value is $2"\nexit 0\n\n>&2   write to the errors\n$?     the status of the last command'
      },
      {
        title: 'Job control and the shell around you',
        body: 'A long command can be put in the background with `&` and brought back with `fg`. A job can be stopped with Ctrl+Z. The environment holds the variables a program reads, and `export` is what makes one of them visible to the programs that are run.',
        code: 'longcommand &\njobs                 what is running\nfg                   bring it back\nCtrl+Z               stop it for now\nbg                   let it run on\nexport EDITOR=vim     put it in the environment\necho $PATH            where programs are looked for'
      },
      {
        title: 'Set -euo pipefail, line by line',
        body: 'The three settings at the top of a script are what stop a failure from passing quietly. Without them a script carries on after an error and the failure shows up much later, somewhere else.',
        code: 'set -e    stop at the first command that fails\nset -u    treat an unset variable as an error\nset -o pipefail  a pipeline fails if any stage fails\nset -x    print each command before running it\nset +e    turn the error exit off again',
      },
      {
        title: 'Reading a file line by line',
        body: 'The `while read` loop is the one to reach for when each line matters. The `-r` matters too: without it a backslash at the end of a line escapes the newline and joins two lines together.',
        code: 'while IFS= read -r line; do\n  echo "got: $line"\ndone < file.txt\n\n# reading the whole file at once\nwhile read -r line; do\n  echo "$line"\ndone < <(find . -name "*.log")'
      },
      {
        title: 'Command substitution',
        body: 'Putting a command in `$(...)` runs it and puts its output where the value would go. The older backtick form does the same thing but cannot be nested cleanly and is easy to get wrong.',
        code: 'STAMP=$(date +%Y%m%d)\nCOUNT=$(ls | wc -l)\nDIR=$(dirname "$FILE")\n\n# the backtick form, older and worse:\nSTAMP=`date +%Y%m%d`\n\n# nest it:\nOUT=$(echo "$(hostname)" | tr a-z A-Z)'
      },
      {
        title: 'Arithmetic',
        body: 'The shell does arithmetic in `$(( ))`. It works on integers only, and it is far quicker than calling out to a program for a loop counter.',
        code: 'X=$(( 3 + 4 ))        # 7\nY=$(( X * 2 ))        # 14\n\nfor (( i = 0; i < 5; i++ )); do\n  echo "$i"\ndone\n\n(( X > 10 )) && echo "big"'
      },
      {
        title: 'Functions',
        body: 'A shell function takes arguments the same way a script does and returns its value by printing it. The last command in the function is what its exit status becomes.',
        code: 'greet() {\n  echo "hello, $1"\n}\n\ngreet "Imon"\n\n# a function that returns a value\ncount_lines() {\n  wc -l < "$1"\n}\nN=$(count_lines file.txt)',
      },
      {
        title: 'Arrays',
        body: 'Bash has indexed arrays and associative arrays. The indexed one is a list, and the associative one is a map from key to value.',
        code: 'FILES=(a.txt b.txt c.txt)\necho "${FILES[0]}"       the first\necho "${FILES[@]}"       all of them\necho "${#FILES[@]}"      how many\n\ndeclare -A CONFIG\nCONFIG["host"]="localhost"\necho "${CONFIG["host"]}"',
      },
      {
        title: 'Reading input from a person',
        body: 'A script that needs an answer reads it from standard input. The `-p` prompt goes on standard error, so it does not end up in the captured output when the script is used in a pipeline.',
        code: 'read -p "Name: " NAME\necho "hello, $NAME"\n\nread -s -p "Password: " PASS   # hidden as you type\necho\n\nread -r -t 5 -n 1 KEY       # one char, with a timeout'
      },
      {
        title: 'Trapping signals',
        body: 'A trap runs your code when a signal arrives, which is how a script cleans up after itself instead of leaving a half-written file behind.',
        code: 'cleanup() {\n  rm -f "$TMPFILE"\n  echo "cleaned up"\n}\ntrap cleanup EXIT\ntrap "echo interrupted" INT TERM\n\nTMPFILE=$(mktemp)\necho "working"\n# Ctrl+C now runs cleanup and exits',
      },
      {
        title: 'The temporary file',
        body: '`mktemp` creates a file or a directory with a name nothing else will pick, which is the safe way to work in `/tmp`. Creating a predictable name there is how two processes end up fighting over the same file.',
        code: 'TMPFILE=$(mktemp)\nTMPDIR=$(mktemp -d)\n\necho "hello" > "$TMPFILE"\nrm -f "$TMPFILE"\n\n# never this:\n# echo "hello" > /tmp/myfile.txt'
      },
      {
        title: 'Debugging a script',
        body: 'Run it with `bash -x` to see every command as it executes, and with `bash -n` to check the syntax without running anything. Both are faster than adding print statements and forgetting to remove them.',
        code: 'bash -n script.sh      check the syntax only\nbash -x script.sh      print each command as it runs\n\n# a trap in the script:\ntrap \'echo "line $LINENO"\' DEBUG',
      },
      {
        title: 'Portability',
        body: 'Bash has features that POSIX `sh` does not: arrays, `[[ ]]`, process substitution, `local`. A script with `#!/bin/sh` should avoid them, or it will break on a machine where `sh` is dash.',
        code: '#!/bin/bash      bash features are safe\n\n# [[ ]] is bash-only\nif [[ "$x" == "a b" ]]; then echo yes; fi\n\n# in POSIX sh, quote instead:\nif [ "$x" = "a b" ]; then echo yes; fi',
      },
      {
        title: 'ssh and the remote machine',
        body: 'You can run the same tools on a remote machine. `ssh` gives you a shell there, and with the quotes on the remote side the command runs where you want it to.',
        code: 'ssh server                  a shell on the remote machine\nssh server "uptime"          one command\nssh server "cd /var/log && ls"  the quotes keep it on the remote side\n\n# copy a file both ways\nscp file.txt server:/tmp/\nscp server:/tmp/file.txt .',
      },
      {
        title: 'What the pipeline does not tell you',
        body: 'The exit status of `a | b` is the status of `b`, not of `a`. A command that fails quietly in the first stage of a long pipeline is the reason the second stage produces an empty result, and `pipefail` is what makes that visible.',
        code: 'false | true; echo $?     # 0, the last stage succeeded\n\nset -o pipefail\nfalse | true; echo $?     # 1, now the failure shows',
      },
      {
        title: 'Doing it once, well',
        body: 'A script that does one thing and does it properly is a tool. Give it a name, a usage message, a way to check its arguments and a way to fail loudly, and it will still work in a year.',
        code: '#!/usr/bin/env bash\nset -euo pipefail\n\nusage() {\n  echo "usage: $(basename "$0") <file> <word>" >&2\n  exit 1\n}\n\n[ $# -eq 2 ] || usage\n\nCOUNT=$(grep -c "$2" "$1" || true)\necho "$COUNT"',
      }
    ],
    exam: 'Write a script that takes a log file and a word, and prints how many lines of the log contain that word. Use a pipe and `grep -c` inside the script, and make it executable.',
    outcome: 'You can join commands together, work on text, and write a script that does a job on its own.'
  },

  'Linux · Staying safe': {
    goal: 'Work on a server without losing data or leaving a door open.',
    material: [
      {
        title: 'The keys and the lock',
        body: 'A key pair is the way in. The private key stays on your machine and never leaves it; the public key goes into the `authorized_keys` file on the server. The server keeps the public key, so a stolen server file gives nothing away. Password login is turned off once the keys work.',
        code: 'ssh-keygen -t ed25519 -C "sara@laptop"\nssh-copy-id sara@server\nssh sara@server\n\nchmod 700 ~/.ssh\nchmod 600 ~/.ssh/authorized_keys\nchmod 700 ~/.ssh/id_ed25519\n\nIn authorized_keys one key per line.'
      },
      {
        title: 'Hardening the ssh daemon',
        body: 'The sshd configuration lives in `/etc/ssh/sshd_config`. The settings that matter most are the ones that stop a password being guessed a thousand times a minute. After any change, test the file with `sshd -t` before reloading, because a broken config locks you out.',
        code: 'sudo nano /etc/ssh/sshd_config\n\nPermitRootLogin no\nPasswordAuthentication no\nPubkeyAuthentication yes\nPort 22\n\nsudo sshd -t              test the config first\nsudo systemctl reload ssh'
      },
      {
        title: 'The firewall and the ports',
        body: 'Only the ports that have to be open should be open, and the firewall should refuse everything else by default. The ssh port must stay open or you lock yourself out, so allow it before you enable the firewall and before you turn off the passwords.',
        code: 'sudo ufw default deny incoming\nsudo ufw default allow outgoing\nsudo ufw allow OpenSSH\nsudo ufw allow 80/tcp\nsudo ufw enable\nsudo ufw status verbose\n\nAllow ssh BEFORE enabling, or you lose the session.'
      },
      {
        title: 'The updates and the unattended ones',
        body: 'Security updates come out every day and a machine that has not been updated is a machine waiting to be found. `unattended-upgrades` installs the security ones by itself. The automatic reboot is worth thinking about carefully, because a service that comes back after a reboot may not be the one you expect.',
        code: 'sudo apt update && sudo apt upgrade\n\nsudo apt install unattended-upgrades\nsudo dpkg-reconfigure -plow unattended-upgrades\n\ncat /etc/apt/apt.conf.d/20auto-upgrades\n\nUnattended-Upgrade::Automatic-Reboot "true";',
        chart: {
          kind: 'bar',
          title: 'How long the security update takes to arrive',
          caption: 'The delay is the time between the fix being published upstream and it reaching your machine, which is what the unattended upgrades are there to shorten.',
          data: [
            { label: 'Upstream publishes', value: 0, color: '#65b2ff' },
            { label: 'Ubuntu builds it', value: 2, color: '#ffb86c' },
            { label: 'Your machine installs it', value: 3, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'Logs and the audit trail',
        body: 'The journal records what the system and its services did, and the auth log records who logged in. When something has happened that you did not do, these are the first places to look. The journal is not stored forever, so a machine that matters should ship its logs somewhere else.',
        code: 'journalctl -u ssh --since yesterday\njournalctl _UID=0               what root did\nlast                      the login history\nlastb                     the failed logins\nauth.log                  the authentication log\n\njournalctl --vacuum-time=30d   keep 30 days'
      },
      {
        title: 'Backups that have been tried',
        body: 'A backup that has never been restored is a hope, not a backup. The three numbers that matter are the three copies: the live copy, the local copy and the copy somewhere else. `rsync` copies trees well, `tar` makes an archive, and the restore is the part you must practise.',
        code: 'rsync -avz --delete /home/sara/ /backup/sara/\ntar -czf backup-$(date +%F).tar.gz /home/sara\n\n# Then prove it works:\ntar -tzf backup-2026-01-12.tar.gz | head\n\n3-2-1: three copies, two media, one off-site.'
      },
      {
        title: 'Least privilege, in practice',
        body: 'Run as the least privileged account that does the job. A service that only serves static files does not need to be root. A script that reads a file does not need to write anywhere. Every privilege given away is a privilege an attacker inherits, and root makes that inheritance total.',
        code: 'Run the service as its own user:\nsystemctl edit nginx\n\n[Service]\nUser=www-data\nGroup=www-data\n\nGive the script only what it needs:\nchmod 750 deploy.sh\nchown deploy:deploy deploy.sh\n\nDo not run the whole thing as root to save time.',
        chart: {
          kind: 'bar',
          title: 'The three checks before an account is made',
          caption: 'The habit is to ask whether the account is needed, what it is allowed to reach, and when it stops being needed.',
          data: [
            { label: 'Is it needed?', value: 1, color: '#95ffa4' },
            { label: 'What can it reach?', value: 1, color: '#65b2ff' },
            { label: 'When does it end?', value: 1, color: '#ffb86c' }
          ]
        }
      },
    ],
    exam: 'Set up a key pair, check the ssh config with `sshd -t`, allow only the ports that are needed in the firewall, and confirm that the updates are set to install themselves.',
    outcome: 'You can log in with keys, keep the firewall tight, keep the machine updated and know that your backups would actually restore.'
  }
};
