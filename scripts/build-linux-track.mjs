/**
 * The Linux track.
 *
 * The exercises follow the Linux course: what Linux is, the shell, the
 * filesystem, the accounts, the packages, the services, the network,
 * the storage, the shell in earnest and keeping a machine safe.
 *
 * The track already holds the Linux, Bash, systemd and SSH labs that
 * were harvested from the IMON collection, so they are kept and the
 * course lessons are added around them.
 */

import fs from 'node:fs';
import { exercise, writeTrack } from './language-track-lib.mjs';

const L = 'bash';
const C = 'Linux · ';

const exercises = [
  exercise({
    id: 'linux-01-find-the-kernel', title: 'Find the kernel version', chapter: C + 'What Linux is', language: L, xp: 15,
    brief: 'The `uname` command with the `-a` flag prints the kernel version, the architecture and the hostname all at once. Run it and show the result.',
    words: ['uname'], shapes: ['uname\\s+-a']
  }),
  exercise({
    id: 'linux-02-find-the-release', title: 'Read the release file', chapter: C + 'What Linux is', language: L, xp: 15,
    brief: 'The file `/etc/os-release` says which distribution and release this is. Show it with `cat`.',
    words: ['cat', '/etc/os-release'], shapes: ['cat\\s+/etc/os-release']
  }),
  exercise({
    id: 'linux-03-who-am-i', title: 'Say who you are', chapter: C + 'What Linux is', language: L, xp: 15,
    brief: 'The `whoami` command prints the account you are running as, and `id` prints it with every group you belong to. Show both.',
    words: ['whoami', 'id'], shapes: ['whoami', '^id\\s*$|\\sid\\s']
  }),
  exercise({
    id: 'linux-04-hostname', title: 'Read the machine name', chapter: C + 'What Linux is', language: L, xp: 15,
    brief: 'The `hostname` command prints the name of the machine. Run it and show the result.',
    words: ['hostname'], shapes: ['hostname']
  }),
  exercise({
    id: 'linux-05-where-am-i', title: 'Print the current directory', chapter: C + 'The shell', language: L, xp: 15,
    brief: 'The `pwd` command prints the directory you are standing in. Run it and show the result.',
    words: ['pwd'], shapes: ['pwd']
  }),
  exercise({
    id: 'linux-06-change-directory', title: 'Move to a directory', chapter: C + 'The shell', language: L, xp: 15,
    brief: 'The `cd` command changes directory and `~` is your home directory. Change into your home directory and print where you ended up.',
    words: ['cd', 'pwd'], shapes: ['cd\\s+~?', 'pwd']
  }),
  exercise({
    id: 'linux-07-go-back', title: 'Go back to the previous directory', chapter: C + 'The shell', language: L, xp: 20,
    brief: 'The `cd -` shortcut returns to the directory you were in before the last `cd`. Use it and print where you are.',
    words: ['cd', 'pwd'], shapes: ['cd\\s+-']
  }),
  exercise({
    id: 'linux-08-list-files', title: 'List the files', chapter: C + 'The shell', language: L, xp: 15,
    brief: 'The `ls` command lists what is in a directory. List the files with the long format so the permissions and sizes show.',
    words: ['ls'], shapes: ['ls\\s+-l']
  }),
  exercise({
    id: 'linux-09-hidden-files', title: 'Show the hidden files too', chapter: C + 'The shell', language: L, xp: 20,
    brief: 'A file whose name starts with a dot is hidden, and `ls -a` shows them. List every file including the hidden ones with the long format.',
    words: ['ls'], shapes: ['ls\\s+-[a-zA-Z]*a']
  }),
  exercise({
    id: 'linux-10-list-a-directory', title: 'List another directory', chapter: C + 'The shell', language: L, xp: 20,
    brief: 'The `ls` command takes the directory to list. List the contents of `/etc` and show the result.',
    words: ['ls', '/etc'], shapes: ['ls\\s+/etc']
  }),
  exercise({
    id: 'linux-11-cat-a-file', title: 'Read a file', chapter: C + 'The shell', language: L, xp: 15,
    brief: 'The `cat` command prints the whole of a file. Show the contents of `/etc/hostname`.',
    words: ['cat', '/etc/hostname'], shapes: ['cat\\s+/etc/hostname']
  }),
  exercise({
    id: 'linux-12-head-and-tail', title: 'Read the first and last lines', chapter: C + 'The shell', language: L, xp: 20,
    brief: 'The `head` command prints the first lines of a file and `tail` the last. Show the first five lines of `/etc/passwd`.',
    words: ['head', '/etc/passwd'], shapes: ['head\\s+(-\\w+\\s+)*\\d*\\s*/etc/passwd|head\\s+-n\\s*5\\s+/etc/passwd']
  }),
  exercise({
    id: 'linux-13-man-page', title: 'Open the manual page', chapter: C + 'The shell', language: L, xp: 20,
    brief: 'The `man` command opens the manual page for a command. Open the manual page for `ls` and show the first section of it.',
    words: ['man', 'ls'], shapes: ['man\\s+ls']
  }),
  exercise({
    id: 'linux-14-copy-a-file', title: 'Copy a file', chapter: C + 'The shell', language: L, xp: 20,
    brief: 'The `cp` command copies a file and takes the source and the target. Copy `/etc/hostname` to a file called `hostname.copy` in the current directory.',
    words: ['cp', '/etc/hostname', 'hostname.copy'], shapes: ['cp\\s+/etc/hostname\\s+hostname\\.copy']
  }),
  exercise({
    id: 'linux-15-move-and-rename', title: 'Rename a file', chapter: C + 'The shell', language: L, xp: 20,
    brief: 'The `mv` command renames a file when the target is a new name. Rename `hostname.copy` to `hostname.bak`.',
    words: ['mv', 'hostname.copy', 'hostname.bak'], shapes: ['mv\\s+hostname\\.copy\\s+hostname\\.bak']
  }),
  exercise({
    id: 'linux-16-copy-a-directory', title: 'Copy a whole directory', chapter: C + 'The shell', language: L, xp: 25,
    brief: 'Copying a directory needs the `-r` flag. Copy the directory `/etc/ssl` into a new directory called `ssl-backup` in the current directory.',
    words: ['cp', '-r', '/etc/ssl', 'ssl-backup'], shapes: ['cp\\s+-[a-zA-Z]*r[a-zA-Z]*\\s+/etc/ssl\\s+ssl-backup']
  }),
  exercise({
    id: 'linux-17-remove-a-file', title: 'Remove a file', chapter: C + 'The shell', language: L, xp: 20,
    brief: 'The `rm` command removes a file and there is no undo. Remove the file `hostname.bak` that you made.',
    words: ['rm', 'hostname.bak'], shapes: ['rm\\s+(-[a-zA-Z]+\\s+)*hostname\\.bak']
  }),
  exercise({
    id: 'linux-18-remove-a-directory', title: 'Remove a directory', chapter: C + 'The shell', language: L, xp: 25,
    brief: 'Removing a directory needs the `-r` flag. Remove the directory `ssl-backup` and everything in it.',
    words: ['rm', '-r', 'ssl-backup'], shapes: ['rm\\s+-[a-zA-Z]*r[a-zA-Z]*\\s+ssl-backup']
  }),
  exercise({
    id: 'linux-19-ls-permissions', title: 'Read the permissions of a file', chapter: C + 'Files and permissions', language: L, xp: 20,
    brief: 'The permissions of a file are shown by `ls -l`. Show the long listing of `/etc/passwd` and point out the permissions.',
    words: ['ls', '-l', '/etc/passwd'], shapes: ['ls\\s+-[a-zA-Z]*l[a-zA-Z]*\\s+/etc/passwd']
  }),
  exercise({
    id: 'linux-20-chmod-numeric', title: 'Set permissions with numbers', chapter: C + 'Files and permissions', language: L, xp: 25,
    brief: 'A mode of 644 gives the owner read and write and everyone else read. Set the file `notes.txt` to mode 644.',
    words: ['chmod', '644', 'notes.txt'], shapes: ['chmod\\s+644\\s+notes\\.txt']
  }),
  exercise({
    id: 'linux-21-chmod-symbolic', title: 'Set permissions with letters', chapter: C + 'Files and permissions', language: L, xp: 25,
    brief: 'The symbolic form adds or removes rights for the owner, the group or others. Add the execute right for the owner only on the file `deploy.sh`.',
    words: ['chmod', 'u+x', 'deploy.sh'], shapes: ['chmod\\s+u\\+x\\s+deploy\\.sh']
  }),
  exercise({
    id: 'linux-22-private-key-permissions', title: 'Protect a private key', chapter: C + 'Files and permissions', language: L, xp: 25,
    brief: 'A private key must not be readable by anyone else. Set the file `id_ed25519` to mode 600.',
    words: ['chmod', '600', 'id_ed25519'], shapes: ['chmod\\s+600\\s+id_ed25519']
  }),
  exercise({
    id: 'linux-23-private-directory', title: 'Make a private directory', chapter: C + 'Files and permissions', language: L, xp: 25,
    brief: 'The `.ssh` directory holds the keys and must be reachable only by its owner. Set the directory `~/.ssh` to mode 700.',
    words: ['chmod', '700', '.ssh'], shapes: ['chmod\\s+700\\s+(~\\s*)?\\.ssh|chmod\\s+700\\s+[^\\s]*\\.ssh']
  }),
  exercise({
    id: 'linux-24-chown', title: 'Change the owner of a file', chapter: C + 'Files and permissions', language: L, xp: 25,
    brief: 'The `chown` command changes the owner of a file. Give the file `report.txt` to the user `sara` and the group `devs`.',
    words: ['chown', 'sara', 'devs', 'report.txt'], shapes: ['chown\\s+(\\S+:)?sara(:\\S+)?\\s+report\\.txt']
  }),
  exercise({
    id: 'linux-25-find-by-name', title: 'Find a file by name', chapter: C + 'Files and permissions', language: L, xp: 25,
    brief: 'The `find` command walks the tree and matches on the name. Find every file under `/var/log` whose name ends in `.log`.',
    words: ['find', '/var/log', '-name', '.log'], shapes: ['find\\s+/var/log\\s+.*-name\\s+["\']?\\*\\.log']
  }),
  exercise({
    id: 'linux-26-find-by-size', title: 'Find a file by size', chapter: C + 'Files and permissions', language: L, xp: 25,
    brief: 'The `-size` flag of `find` matches on the size in blocks. Find every file under `/home` that is bigger than 100 megabytes.',
    words: ['find', '/home', '-size', '+100M'], shapes: ['find\\s+/home\\s+.*-size\\s+\\+100M']
  }),
  exercise({
    id: 'linux-27-grep-in-file', title: 'Search inside a file', chapter: C + 'Files and permissions', language: L, xp: 25,
    brief: 'The `grep` command searches the contents of a file. Find every line in `/etc/passwd` that mentions the user `root`.',
    words: ['grep', '/etc/passwd', 'root'], shapes: ['grep\\s+(-[a-zA-Z]+\\s+)*root\\s+/etc/passwd|grep\\s+(-[a-zA-Z]+\\s+)*/etc/passwd\\s+root']
  }),
  exercise({
    id: 'linux-28-grep-recursive', title: 'Search a whole tree', chapter: C + 'Files and permissions', language: L, xp: 25,
    brief: 'The `-r` flag of `grep` searches every file under a directory. Find every file under `/etc` whose contents mention `PermitRootLogin`.',
    words: ['grep', '-r', '/etc', 'PermitRootLogin'], shapes: ['grep\\s+(-[a-zA-Z]+\\s+)*-r\\w*\\s+.*PermitRootLogin|grep\\s+-r\\w*\\s+/etc']
  }),
  exercise({
    id: 'linux-29-read-passwd', title: 'Read the account database', chapter: C + 'Users and groups', language: L, xp: 20,
    brief: 'The accounts live in `/etc/passwd`. Show the line for the user `root` with `grep`.',
    words: ['grep', '/etc/passwd', 'root'], shapes: ['grep\\s+(-[a-zA-Z]+\\s+)*root\\s+/etc/passwd|grep\\s+(-[a-zA-Z]+\\s+)*/etc/passwd\\s+root']
  }),
  exercise({
    id: 'linux-30-read-groups', title: 'Read the group database', chapter: C + 'Users and groups', language: L, xp: 20,
    brief: 'The groups live in `/etc/group`. Show the contents of that file.',
    words: ['cat', '/etc/group'], shapes: ['cat\\s+/etc/group']
  }),
  exercise({
    id: 'linux-31-id-command', title: 'Show the groups you are in', chapter: C + 'Users and groups', language: L, xp: 20,
    brief: 'The `id` command prints your account and every group you belong to. Run it and show the result.',
    words: ['id'], shapes: ['^id\\s*$|\\sid\\s']
  }),
  exercise({
    id: 'linux-32-add-a-user', title: 'Add an account', chapter: C + 'Users and groups', language: L, xp: 25,
    brief: 'The `useradd` command makes an account and the `-m` flag gives it a home directory. Create the user `tom` with a home directory.',
    words: ['sudo', 'useradd', '-m', 'tom'], shapes: ['sudo\\s+useradd\\s+(-[a-zA-Z]+\\s+)*-m\\s+tom']
  }),
  exercise({
    id: 'linux-33-add-to-group', title: 'Give an account a group', chapter: C + 'Users and groups', language: L, xp: 25,
    brief: 'The `usermod` command changes an account, and the `-G` flag adds it to a group. Add the user `sara` to the `sudo` group.',
    words: ['sudo', 'usermod', '-aG', 'sudo', 'sara'], shapes: ['usermod\\s+(-[a-zA-Z]+\\s+)*-aG\\s+\\S*sudo\\s+sara']
  }),
  exercise({
    id: 'linux-34-sudo-list', title: 'See what you may run as root', chapter: C + 'Users and groups', language: L, xp: 25,
    brief: 'The `sudo -l` command lists the commands you are allowed to run as root. Show that list.',
    words: ['sudo', '-l'], shapes: ['sudo\\s+-l']
  }),
  exercise({
    id: 'linux-35-apt-update', title: 'Refresh the package lists', chapter: C + 'Packages', language: L, xp: 20,
    brief: 'Before apt can install anything it needs an up to date list of the packages that are available. Refresh the lists with `apt update`.',
    words: ['sudo', 'apt', 'update'], shapes: ['sudo\\s+apt\\s+update']
  }),
  exercise({
    id: 'linux-36-apt-install', title: 'Install a package', chapter: C + 'Packages', language: L, xp: 25,
    brief: 'The `apt install` command installs a package and everything it needs. Install the package `htop`.',
    words: ['sudo', 'apt', 'install', 'htop'], shapes: ['sudo\\s+apt\\s+install\\s+htop']
  }),
  exercise({
    id: 'linux-37-apt-remove', title: 'Remove a package', chapter: C + 'Packages', language: L, xp: 25,
    brief: 'The `apt remove` command takes a package off the machine but leaves its configuration files in place. Remove the package `htop`.',
    words: ['sudo', 'apt', 'remove', 'htop'], shapes: ['sudo\\s+apt\\s+remove\\s+htop']
  }),
  exercise({
    id: 'linux-38-apt-search', title: 'Search for a package', chapter: C + 'Packages', language: L, xp: 25,
    brief: 'The `apt search` command looks through the package lists. Search for a package whose name is `nginx`.',
    words: ['apt', 'search', 'nginx'], shapes: ['apt\\s+search\\s+nginx']
  }),
  exercise({
    id: 'linux-39-dpkg-list', title: 'List the installed packages', chapter: C + 'Packages', language: L, xp: 25,
    brief: 'The `dpkg -l` command lists everything that is installed. Show the list.',
    words: ['dpkg', '-l'], shapes: ['dpkg\\s+-l']
  }),
  exercise({
    id: 'linux-40-dpkg-files', title: 'Find the files of a package', chapter: C + 'Packages', language: L, xp: 25,
    brief: 'The `dpkg -L` command lists every file a package owns. Show the files that the package `bash` owns.',
    words: ['dpkg', '-L', 'bash'], shapes: ['dpkg\\s+-L\\s+bash']
  }),
  exercise({
    id: 'linux-41-ps-list', title: 'List the running processes', chapter: C + 'Processes and services', language: L, xp: 20,
    brief: 'The `ps aux` command lists every process on the machine with the user that owns it. Show the list.',
    words: ['ps', 'aux'], shapes: ['ps\\s+aux']
  }),
  exercise({
    id: 'linux-42-top', title: 'Watch the processes live', chapter: C + 'Processes and services', language: L, xp: 20,
    brief: 'The `top` command shows the processes live, updating as you watch. Run it and show the output.',
    words: ['top'], shapes: ['top']
  }),
  exercise({
    id: 'linux-43-systemctl-status', title: 'Check a service', chapter: C + 'Processes and services', language: L, xp: 25,
    brief: 'The `systemctl status` command says whether a service is running and shows the last few lines of its log. Check the status of `ssh`.',
    words: ['sudo', 'systemctl', 'status', 'ssh'], shapes: ['systemctl\\s+status\\s+(\\S+\\s+)?ssh']
  }),
  exercise({
    id: 'linux-44-systemctl-restart', title: 'Restart a service', chapter: C + 'Processes and services', language: L, xp: 25,
    brief: 'A service picks up a change to its configuration when it is restarted. Restart the `ssh` service.',
    words: ['sudo', 'systemctl', 'restart', 'ssh'], shapes: ['systemctl\\s+restart\\s+(\\S+\\s+)?ssh']
  }),
  exercise({
    id: 'linux-45-systemctl-enable', title: 'Start a service at boot', chapter: C + 'Processes and services', language: L, xp: 25,
    brief: 'A service that is enabled starts when the machine boots. Enable the `ssh` service so it starts on its own.',
    words: ['sudo', 'systemctl', 'enable', 'ssh'], shapes: ['systemctl\\s+enable\\s+(\\S+\\s+)?ssh']
  }),
  exercise({
    id: 'linux-46-daemon-reload', title: 'Reread the unit files', chapter: C + 'Processes and services', language: L, xp: 25,
    brief: 'systemd reads the unit files at boot, so a change to one needs telling. Reload the unit files and then restart `ssh`.',
    words: ['sudo', 'systemctl', 'daemon-reload'], shapes: ['systemctl\\s+daemon-reload']
  }),
  exercise({
    id: 'linux-47-journalctl', title: 'Read the service log', chapter: C + 'Processes and services', language: L, xp: 25,
    brief: 'The `journalctl` command reads what a service has written. Show the log of the `ssh` service with the `-u` flag.',
    words: ['sudo', 'journalctl', '-u', 'ssh'], shapes: ['journalctl\\s+(-[a-zA-Z]+\\s+)*-u\\s+ssh']
  }),
  exercise({
    id: 'linux-48-journalctl-follow', title: 'Follow a log as it grows', chapter: C + 'Processes and services', language: L, xp: 25,
    brief: 'The `-f` flag of `journalctl` keeps showing new lines as they arrive. Follow the log of the `ssh` service.',
    words: ['journalctl', '-u', 'ssh', '-f'], shapes: ['journalctl\\s+.*-u\\s+ssh.*-f|journalctl\\s+.*-f.*-u\\s+ssh']
  }),
  exercise({
    id: 'linux-49-ip-addresses', title: 'Show the addresses of this machine', chapter: C + 'Networking', language: L, xp: 25,
    brief: 'The `ip -br addr` command shows every interface and its address on one line each. Show the addresses.',
    words: ['ip', '-br', 'addr'], shapes: ['ip\\s+-br\\s+addr']
  }),
  exercise({
    id: 'linux-50-ip-route', title: 'Show the routing table', chapter: C + 'Networking', language: L, xp: 25,
    brief: 'The `ip route` command shows where the traffic goes, and the first line is the default route. Show the table.',
    words: ['ip', 'route'], shapes: ['ip\\s+route']
  }),
  exercise({
    id: 'linux-51-ping', title: 'Check that a host answers', chapter: C + 'Networking', language: L, xp: 20,
    brief: 'The `ping` command sends a packet and waits for the answer. Ping the gateway `192.168.1.1` four times.',
    words: ['ping', '-c', '4', '192.168.1.1'], shapes: ['ping\\s+(-c\\s+4\\s+)?192\\.168\\.1\\.1']
  }),
  exercise({
    id: 'linux-52-traceroute', title: 'See the path a packet takes', chapter: C + 'Networking', language: L, xp: 25,
    brief: 'The `traceroute` command shows every hop a packet goes through. Trace the path to `example.com`.',
    words: ['traceroute', 'example.com'], shapes: ['traceroute\\s+example\\.com']
  }),
  exercise({
    id: 'linux-53-listening-ports', title: 'Find the listening ports', chapter: C + 'Networking', language: L, xp: 25,
    brief: 'The `ss -tulpn` command shows every port something is listening on and which process owns it. Show the list.',
    words: ['ss', '-tulpn'], shapes: ['ss\\s+(-[a-zA-Z]+\\s+)*-tulpn|ss\\s+-[a-zA-Z]*t[a-zA-Z]*p[a-zA-Z]*n']
  }),
  exercise({
    id: 'linux-54-dns-lookup', title: 'Resolve a name', chapter: C + 'Networking', language: L, xp: 25,
    brief: 'The `dig` command asks a nameserver a question and shows the answer. Look up the address of `example.com` with the `+short` flag.',
    words: ['dig', 'example.com', '+short'], shapes: ['dig\\s+(\\+\\w+\\s+)?example\\.com|dig\\s+example\\.com\\s+\\+short']
  }),
  exercise({
    id: 'linux-55-hosts-file', title: 'Read the local name file', chapter: C + 'Networking', language: L, xp: 20,
    brief: 'The `/etc/hosts` file maps names to addresses for this machine only, and it wins over the resolver. Show its contents.',
    words: ['cat', '/etc/hosts'], shapes: ['cat\\s+/etc/hosts']
  }),
  exercise({
    id: 'linux-56-ufw-status', title: 'Check the firewall', chapter: C + 'Networking', language: L, xp: 25,
    brief: 'The `ufw status` command shows the rules and the default policy of the firewall. Show the status.',
    words: ['sudo', 'ufw', 'status'], shapes: ['ufw\\s+status']
  }),
  exercise({
    id: 'linux-57-ufw-allow', title: 'Open a port in the firewall', chapter: C + 'Networking', language: L, xp: 25,
    brief: 'A port has to be allowed before the firewall will pass the traffic. Allow port 80 over TCP.',
    words: ['sudo', 'ufw', 'allow', '80/tcp'], shapes: ['ufw\\s+allow\\s+80/tcp']
  }),
  exercise({
    id: 'linux-58-lsblk', title: 'List the disks and partitions', chapter: C + 'Storage', language: L, xp: 25,
    brief: 'The `lsblk` command shows the block devices, their partitions and what is on them. Show the list.',
    words: ['lsblk'], shapes: ['lsblk']
  }),
  exercise({
    id: 'linux-59-df-h', title: 'Show the space on each filesystem', chapter: C + 'Storage', language: L, xp: 20,
    brief: 'The `df -h` command shows how much space is used on each filesystem in a form a human can read. Show it.',
    words: ['df', '-h'], shapes: ['df\\s+-h']
  }),
  exercise({
    id: 'linux-60-df-inodes', title: 'Check the free inodes', chapter: C + 'Storage', language: L, xp: 25,
    brief: 'A filesystem can run out of inodes before it runs out of bytes. The `df -i` command shows the inodes. Show it.',
    words: ['df', '-i'], shapes: ['df\\s+-i']
  }),
  exercise({
    id: 'linux-61-du-largest', title: 'Find where the space went', chapter: C + 'Storage', language: L, xp: 25,
    brief: 'The `du` command adds up the size of everything under a directory. Show the size of each thing under `/var` with `du -sh`.',
    words: ['du', '-sh', '/var'], shapes: ['du\\s+-sh\\s+/var']
  }),
  exercise({
    id: 'linux-62-mkfs', title: 'Make a filesystem', chapter: C + 'Storage', language: L, xp: 30,
    brief: 'The `mkfs.ext4` command makes an ext4 filesystem on a partition. Make one on `/dev/sdb1`.',
    words: ['sudo', 'mkfs.ext4', '/dev/sdb1'], shapes: ['mkfs\\.ext4\\s+/dev/sdb1']
  }),
  exercise({
    id: 'linux-63-fsck', title: 'Check a filesystem', chapter: C + 'Storage', language: L, xp: 30,
    brief: 'The `fsck.ext4` command checks a filesystem and repairs what it can. Check `/dev/sdb1`.',
    words: ['sudo', 'fsck.ext4', '/dev/sdb1'], shapes: ['fsck\\.ext4\\s+/dev/sdb1']
  }),
  exercise({
    id: 'linux-64-fstab', title: 'Read the mount table', chapter: C + 'Storage', language: L, xp: 25,
    brief: 'The `/etc/fstab` file says which filesystem is mounted where at boot. Show its contents.',
    words: ['cat', '/etc/fstab'], shapes: ['cat\\s+/etc/fstab']
  }),
  exercise({
    id: 'linux-65-pipe-grep-wc', title: 'Join three commands together', chapter: C + 'The shell in earnest', language: L, xp: 30,
    brief: 'A pipe sends the output of one command into the next. Count the lines of `/var/log/syslog` that contain the word `error` by piping `cat` into `grep` into `wc -l`.',
    words: ['cat', 'grep', 'wc', '-l'], shapes: ['cat\\s+/var/log/syslog\\s*\\|\\s*grep[^|]*\\|\\s*wc\\s+-l']
  }),
  exercise({
    id: 'linux-66-redirect-output', title: 'Send the output to a file', chapter: C + 'The shell in earnest', language: L, xp: 25,
    brief: 'The `>` operator sends the output of a command into a file instead of the screen. Write the output of `ls /etc` into a file called `etc-listing.txt`.',
    words: ['ls', '/etc', '>', 'etc-listing.txt'], shapes: ['ls\\s+/etc\\s*>\\s*etc-listing\\.txt']
  }),
  exercise({
    id: 'linux-67-append-output', title: 'Add to a file', chapter: C + 'The shell in earnest', language: L, xp: 25,
    brief: 'The `>>` operator adds to the end of a file rather than replacing it. Append the output of `date` to a file called `log.txt`.',
    words: ['date', '>>', 'log.txt'], shapes: ['date\\s*>>\\s*log\\.txt']
  }),
  exercise({
    id: 'linux-68-cut-and-sort', title: 'Take columns and order them', chapter: C + 'The shell in earnest', language: L, xp: 30,
    brief: 'The `cut` command takes columns apart and `sort` orders the lines. Take the first field of each line of `/etc/passwd` with `cut -d: -f1` and sort the result.',
    words: ['cut', '-d:', '-f1', 'sort'], shapes: ['cut\\s+-d:\\s+-f1[^|]*\\|\\s*sort|cut\\s+-d:\\s+-f1']
  }),
  exercise({
    id: 'linux-69-uniq-count', title: 'Count the repeated lines', chapter: C + 'The shell in earnest', language: L, xp: 30,
    brief: 'The `uniq -c` command counts how many times each line appears, but it only sees lines that are next to each other. Sort the shells from `/etc/passwd` and count each one with `uniq -c`.',
    words: ['cut', 'sort', 'uniq', '-c'], shapes: ['uniq\\s+-c']
  }),
  exercise({
    id: 'linux-70-awk-field', title: 'Pull a field out with awk', chapter: C + 'The shell in earnest', language: L, xp: 30,
    brief: 'The `awk` command reads a line at a time and can print one field of it. Print the first field of every line of `/etc/passwd` with `awk -F: \'{print $1}\'`.',
    words: ['awk', '-F:', '$1'], shapes: ['awk\\s+-F:\\s*[\'"]\\{print\\s+\\$1\\}']
  }),
  exercise({
    id: 'linux-71-write-a-script', title: 'Write your first script', chapter: C + 'The shell in earnest', language: L, xp: 30,
    brief: 'A script is a file of commands with a shebang line at the top. Write a script called `hello.sh` that starts with `#!/bin/bash` and prints "Hello from a script".',
    words: ['#!/bin/bash', 'echo', 'Hello from a script'], shapes: ['#!\\s*/bin/bash', 'echo\\s+["\']Hello from a script']
  }),
  exercise({
    id: 'linux-72-make-executable', title: 'Make the script runnable', chapter: C + 'The shell in earnest', language: L, xp: 25,
    brief: 'A script needs the execute bit before it can be run directly. Give `hello.sh` the mode 755.',
    words: ['chmod', '755', 'hello.sh'], shapes: ['chmod\\s+755\\s+hello\\.sh']
  }),
  exercise({
    id: 'linux-73-run-the-script', title: 'Run the script', chapter: C + 'The shell in earnest', language: L, xp: 25,
    brief: 'A script in the current directory is run with `./` in front of its name. Run `hello.sh` and show the output.',
    words: ['./hello.sh'], shapes: ['\\./hello\\.sh']
  }),
  exercise({
    id: 'linux-74-script-arguments', title: 'Take an argument in a script', chapter: C + 'The shell in earnest', language: L, xp: 30,
    brief: 'A script reads its arguments as `$1` and `$2`. Write a script called `greet.sh` that prints the first argument it was given.',
    words: ['#!/bin/bash', '$1', 'echo'], shapes: ['#!\\s*/bin/bash', '\\$1']
  }),
  exercise({
    id: 'linux-75-script-if', title: 'Branch inside a script', chapter: C + 'The shell in earnest', language: L, xp: 30,
    brief: 'A script can make a decision with `if` and a test in square brackets. Write a script called `check.sh` that tests whether the first argument is "yes" and prints "confirmed" when it is.',
    words: ['#!/bin/bash', 'if', '[', '"$1"', 'confirmed'], shapes: ['#!\\s*/bin/bash', 'if\\s+\\[', 'confirmed']
  }),
  exercise({
    id: 'linux-76-script-loop', title: 'Loop inside a script', chapter: C + 'The shell in earnest', language: L, xp: 30,
    brief: 'A `for` loop walks through a list. Write a script called `count.sh` that loops over `range` style numbers 1 2 3 4 5 and prints each one.',
    words: ['#!/bin/bash', 'for', 'in', 'echo'], shapes: ['#!\\s*/bin/bash', 'for\\s+\\w+\\s+in\\s+']
  }),
  exercise({
    id: 'linux-77-ssh-keygen', title: 'Make a key pair', chapter: C + 'Staying safe', language: L, xp: 30,
    brief: 'The `ssh-keygen` command makes the key pair that is the way into a server. Make an ed25519 key pair with a comment saying it belongs to sara.',
    words: ['ssh-keygen', '-t', 'ed25519', '-C', 'sara'], shapes: ['ssh-keygen\\s+(-[a-zA-Z]+\\s+)*-t\\s+ed25519']
  }),
  exercise({
    id: 'linux-78-ssh-copy-id', title: 'Put the public key on the server', chapter: C + 'Staying safe', language: L, xp: 30,
    brief: 'The `ssh-copy-id` command puts your public key into the authorized keys file on the server. Copy your key to the account `sara` on the host `server`.',
    words: ['ssh-copy-id', 'sara@server'], shapes: ['ssh-copy-id\\s+sara@server']
  }),
  exercise({
    id: 'linux-79-sshd-config', title: 'Change the ssh configuration', chapter: C + 'Staying safe', language: L, xp: 30,
    brief: 'The ssh daemon is configured in `/etc/ssh/sshd_config`. Show the current settings and change `PermitRootLogin` to `no`.',
    words: ['/etc/ssh/sshd_config', 'PermitRootLogin', 'no'],
    shapes: ['/etc/ssh/sshd_config', 'PermitRootLogin\\s+no']
  }),
  exercise({
    id: 'linux-80-sshd-test', title: 'Test the configuration before reloading', chapter: C + 'Staying safe', language: L, xp: 30,
    brief: 'A broken ssh configuration locks you out of the machine. The `sshd -t` command checks the file without applying it. Test the configuration and show that it is good.',
    words: ['sudo', 'sshd', '-t'], shapes: ['sshd\\s+-t']
  }),
  exercise({
    id: 'linux-81-disable-passwords', title: 'Turn off password login', chapter: C + 'Staying safe', language: L, xp: 30,
    brief: 'Once the keys work, the passwords can be turned off so they cannot be guessed. Set `PasswordAuthentication` to `no` in `/etc/ssh/sshd_config` and reload the service.',
    words: ['PasswordAuthentication', 'no', 'systemctl', 'reload'],
    shapes: ['PasswordAuthentication\\s+no', 'systemctl\\s+reload\\s+ssh']
  }),
  exercise({
    id: 'linux-82-unattended-upgrades', title: 'Let the updates install themselves', chapter: C + 'Staying safe', language: L, xp: 30,
    brief: 'The `unattended-upgrades` package installs the security updates without being asked. Install it and then reconfigure it with `dpkg-reconfigure`.',
    words: ['sudo', 'apt', 'install', 'unattended-upgrades', 'dpkg-reconfigure'],
    shapes: ['apt\\s+install\\s+unattended-upgrades', 'dpkg-reconfigure']
  }),
  exercise({
    id: 'linux-83-backup-with-rsync', title: 'Back a tree up', chapter: C + 'Staying safe', language: L, xp: 30,
    brief: 'The `rsync` command copies a tree and only moves what changed. Back up `/home/sara` into `/backup/sara` with `rsync -avz`.',
    words: ['rsync', '-avz', '/home/sara', '/backup/sara'], shapes: ['rsync\\s+(-[a-zA-Z]+\\s+)*-avz\\s+/home/sara\\s+/backup/sara']
  }),
  exercise({
    id: 'linux-84-verify-backup', title: 'Prove the backup works', chapter: C + 'Staying safe', language: L, xp: 30,
    brief: 'A backup that has never been restored is only a hope. List the contents of the archive `backup-2026-01-12.tar.gz` with `tar -tzf` and show the first few entries.',
    words: ['tar', '-tzf', 'backup-2026-01-12.tar.gz'], shapes: ['tar\\s+-tzf\\s+backup-2026-01-12\\.tar\\.gz']
  }),
  exercise({
    id: 'linux-85-journal-auth', title: 'Read the login history', chapter: C + 'Staying safe', language: L, xp: 25,
    brief: 'The `last` command shows who logged in and when. Show the login history.',
    words: ['last'], shapes: ['last']
  }),
  exercise({
    id: 'linux-86-failed-logins', title: 'Look for the failed logins', chapter: C + 'Staying safe', language: L, xp: 25,
    brief: 'The `lastb` command shows the logins that failed. Show the failed login history, which is where a brute force attempt shows up.',
    words: ['lastb'], shapes: ['lastb']
  })
];

// The Linux, Bash, systemd and SSH labs that were harvested from the
// IMON collection are moved here from the tooling track, because
// they belong with this course. The tooling track keeps the rest of
// what it holds.
const linuxFile = new URL('../docs/data/lab-track-linux.json', import.meta.url);
const toolingFile = new URL('../docs/data/lab-track-tooling.json', import.meta.url);

const tooling = JSON.parse(fs.readFileSync(toolingFile, 'utf8'));
const moving = (tooling.exercises || []).filter(e => {
  const source = String(e.source || '');
  if (!source.startsWith('imon-labs#')) return false;
  return /#(linux|bash|systemd|ssh|sshtunnel)-/.test(source);
});

const existingLinux = fs.existsSync(linuxFile)
  ? JSON.parse(fs.readFileSync(linuxFile, 'utf8'))
  : { exercises: [] };

/*
 * The harvested labs come from two places: the ones already filed under
 * this course, and the ones the harvester has just put into the tooling
 * track. A lab that is in both is one lab. The tooling copy is the one
 * the harvester has just written, so it is the fresh one and it wins.
 */
const harvestedById = new Map();
for (const exercise of (existingLinux.exercises || []).filter(e => String(e.source || '').startsWith('imon-labs#'))) {
  harvestedById.set(exercise.id, exercise);
}
for (const exercise of moving) harvestedById.set(exercise.id, exercise);
const harvested = [...harvestedById.values()];

/*
 * The harvested labs keep the chapter names they were collected under,
 * which are the names of the source folders rather than the names of
 * the chapters in this course. A lab is filed under the chapter whose
 * subject it actually teaches, so the study material is the one the
 * learner sees next to the task.
 */
const CHAPTER_BY_SOURCE = {
  linux: C + 'The shell',
  bash: C + 'The shell in earnest',
  systemd: C + 'Processes and services',
  ssh: C + 'Staying safe',
  sshtunnel: C + 'Networking'
};

function chapterForHarvested(exercise) {
  const source = String(exercise.source || '');
  const match = source.match(/#(linux|bash|systemd|ssh|sshtunnel)-/);
  if (!match) return exercise.chapter;
  return CHAPTER_BY_SOURCE[match[1]] || exercise.chapter;
}

for (const exercise of harvested) exercise.chapter = chapterForHarvested(exercise);

/*
 * The authored labs and the harvested ones are written side by side, so
 * the set of ids has to be unique across both. An authored lab whose id
 * is already taken by a harvested lab is left out, so a re-run of this
 * script gives the same result every time.
 */
const ids = new Set(harvested.map(e => e.id));
const added = exercises.filter(e => !ids.has(e.id));

// The labs that moved are taken out of the tooling track so they are
// not offered twice.
tooling.exercises = (tooling.exercises || []).filter(e => !moving.includes(e));
fs.writeFileSync(toolingFile, JSON.stringify(tooling, null, 2) + '\n');
console.log('moved ' + moving.length + ' harvested labs to the linux track');

await writeTrack('linux', [...harvested, ...added]);
