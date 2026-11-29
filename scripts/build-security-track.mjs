/**
 * The Cybersecurity track.
 *
 * The course follows the CompTIA Security+ path: the threats, the
 * attacks, the controls that stop them, the cryptography underneath,
 * the identity that proves who you are, the network where the traffic
 * happens, the endpoint and the data, and the operations that hold it
 * all together.
 *
 * The exercises are Python, Bash and YAML, because defensive work is
 * mostly reading logs, writing a rule, checking a configuration and
 * writing a script that proves the check works. The material is written
 * from the published objectives and from the behaviour of the tools, not
 * from a vendor's marketing.
 */

import { exercise, writeTrack } from './language-track-lib.mjs';

const PY = 'python';
const SH = 'bash';
const YML = 'yaml';

const C = 'Security · ';

const exercises = [
  /* -- Threats and attacks -------------------------------------------- */
  exercise({
    id: 'sec-01-phishing-inspect', title: 'Read the phishing message', chapter: C + 'Threats', language: PY, xp: 25,
    brief: 'A message arrives claiming to be from the payroll team and asking for the password to be re-entered on a link. Write a function called `inspect_message` that takes `sender`, `subject` and `body` and returns a list of the warning signs it found.',
    words: ['def', 'inspect_message', 'sender', 'subject', 'body'], shapes: ['def\\s+inspect_message']
  }),
  exercise({
    id: 'sec-02-password-strength', title: 'Score the password', chapter: C + 'Threats', language: PY, xp: 30,
    brief: 'A weak password is the first door left open. Write a function called `score_password` that takes a password and returns a score from 0 to 4 based on its length and the number of character classes it uses.',
    words: ['def', 'score_password'], shapes: ['def\\s+score_password']
  }),
  exercise({
    id: 'sec-03-brute-force-detect', title: 'Spot the brute force', chapter: C + 'Threats', language: PY, xp: 35,
    brief: 'One address tried two hundred passwords in a minute. Write a function called `detect_brute_force` that takes a list of events and returns the addresses that exceeded the threshold of ten failed attempts.',
    words: ['def', 'detect_brute_force'], shapes: ['def\\s+detect_brute_force']
  }),
  exercise({
    id: 'sec-04-log-parse', title: 'Parse the authentication log', chapter: C + 'Threats', language: PY, xp: 35,
    brief: 'The authentication log is one line per attempt. Write a function called `parse_log` that takes the text of the log and returns a list of the failed user names.',
    words: ['def', 'parse_log', 'failed'], shapes: ['def\\s+parse_log']
  }),
  exercise({
    id: 'sec-05-malware-signature', title: 'Match the signature', chapter: C + 'Threats', language: PY, xp: 35,
    brief: 'A scanner matches a known pattern of bytes. Write a function called `matches_signature` that takes `sample` and `signature` and returns a boolean saying whether the signature appears in the sample.',
    words: ['def', 'matches_signature', 'sample', 'signature'], shapes: ['def\\s+matches_signature']
  }),
  exercise({
    id: 'sec-06-sql-injection-test', title: 'Test the input for injection', chapter: C + 'Threats', language: PY, xp: 40,
    brief: 'A value that reaches the query unescaped is a value an attacker controls. Write a function called `is_injection` that takes `value` and returns a boolean saying whether it contains a SQL metacharacter.',
    words: ['def', 'is_injection', 'value'], shapes: ['def\\s+is_injection']
  }),
  exercise({
    id: 'sec-07-xss-check', title: 'Look for the script tag', chapter: C + 'Threats', language: PY, xp: 35,
    brief: 'A stored value that comes back inside a page must not carry markup. Write a function called `has_script` that takes `value` and returns a boolean saying whether it contains a script tag or an event handler.',
    words: ['def', 'has_script', 'value'], shapes: ['def\\s+has_script']
  }),
  exercise({
    id: 'sec-08-ddos-signal', title: 'Tell a flood from a bug', chapter: C + 'Threats', language: PY, xp: 40,
    brief: 'Traffic spikes are not always attacks. Write a function called `is_ddos` that takes `requests_per_second`, `unique_ips` and `baseline` and returns a boolean saying whether the traffic looks like a flood.',
    words: ['def', 'is_ddos', 'requests_per_second', 'unique_ips', 'baseline'], shapes: ['def\\s+is_ddos']
  }),
  exercise({
    id: 'sec-09-insider-risk', title: 'Flag the unusual access', chapter: C + 'Threats', language: PY, xp: 40,
    brief: 'An account reading far more than it normally does is worth a look. Write a function called `anomalous_access` that takes `baseline` and `current` and returns a boolean saying whether the current figure is over three times the baseline.',
    words: ['def', 'anomalous_access', 'baseline', 'current'], shapes: ['def\\s+anomalous_access']
  }),
  exercise({
    id: 'sec-10-threat-model', title: 'Write the threat model', chapter: C + 'Threats', language: PY, xp: 45,
    brief: 'A threat model names the asset, the actor and the way in. Write a function called `threat_model` that takes `asset`, `actor` and `entry_point` and returns the entry describing the threat.',
    words: ['def', 'threat_model', 'asset', 'actor', 'entry_point'], shapes: ['def\\s+threat_model']
  }),

  /* -- Cryptography ---------------------------------------------------- */
  exercise({
    id: 'sec-11-hash-password', title: 'Hash the password properly', chapter: C + 'Cryptography', language: PY, xp: 30,
    brief: 'A password is stored as a slow salted hash, never as a plain digest. Write the code that hashes the password with `bcrypt` using a generated salt and a cost of twelve rounds.',
    words: ['bcrypt', 'gensalt', 'hashpw', '12'], shapes: ['bcrypt\\.gensalt[\\s\\S]*12', 'hashpw']
  }),
  exercise({
    id: 'sec-12-verify-password', title: 'Verify the password', chapter: C + 'Cryptography', language: PY, xp: 30,
    brief: 'The stored hash and the entered password are compared without ever revealing the hash. Write the code that checks a password against a stored bcrypt hash using `checkpw`.',
    words: ['bcrypt', 'checkpw'], shapes: ['checkpw']
  }),
  exercise({
    id: 'sec-13-symmetric-key', title: 'Encrypt with a symmetric key', chapter: C + 'Cryptography', language: PY, xp: 40,
    brief: 'The same key encrypts and decrypts. Write a function called `encrypt` that takes `plaintext` and `key` and returns the encrypted bytes, using the Fernet cipher from `cryptography`.',
    words: ['def', 'encrypt', 'plaintext', 'key', 'Fernet'], shapes: ['Fernet', 'def\\s+encrypt']
  }),
  exercise({
    id: 'sec-14-asymmetric-key', title: 'Sign with the private key', chapter: C + 'Cryptography', language: PY, xp: 40,
    brief: 'A signature proves the message came from the holder of the private key. Write a function called `sign_data` that takes `data` and `private_key` and returns the signature bytes.',
    words: ['def', 'sign_data', 'data', 'private_key', 'sign'], shapes: ['def\\s+sign_data']
  }),
  exercise({
    id: 'sec-15-verify-signature', title: 'Verify the signature', chapter: C + 'Cryptography', language: PY, xp: 40,
    brief: 'A signature is checked with the public key. Write a function called `verify_signature` that takes `data`, `signature` and `public_key` and returns a boolean saying whether the signature is genuine.',
    words: ['def', 'verify_signature', 'data', 'signature', 'public_key', 'verify'], shapes: ['def\\s+verify_signature']
  }),
  exercise({
    id: 'sec-16-tls-cert', title: 'Read the certificate', chapter: C + 'Cryptography', language: SH, xp: 35,
    brief: 'A certificate says who the host is and when it expires. Write the `openssl` command that reads the certificate from the host `example.com` on port 443 and prints it.',
    words: ['openssl', 's_client', 'example.com', '443'], shapes: ['openssl\\s+s_client']
  }),
  exercise({
    id: 'sec-17-key-rotation', title: 'Rotate the key', chapter: C + 'Cryptography', language: PY, xp: 40,
    brief: 'A key that has been in use for a year should be replaced. Write a function called `rotate_key` that takes `key_id` and `generate` and returns the new key version that was stored.',
    words: ['def', 'rotate_key', 'key_id', 'generate'], shapes: ['def\\s+rotate_key']
  }),
  exercise({
    id: 'sec-18-pbkdf2', title: 'Derive the key from the passphrase', chapter: C + 'Cryptography', language: PY, xp: 40,
    brief: 'A passphrase becomes a key through a key derivation function. Write a function called `derive_key` that takes `passphrase` and `salt` and returns the derived key using PBKDF2 with HMAC-SHA256.',
    words: ['def', 'derive_key', 'passphrase', 'salt', 'PBKDF2', 'sha256'], shapes: ['PBKDF2', 'def\\s+derive_key']
  }),
  exercise({
    id: 'sec-19-password-vault', title: 'Keep the secret out of the code', chapter: C + 'Cryptography', language: PY, xp: 40,
    brief: 'A secret in the repository is a secret in every clone. Write a function called `read_secret` that takes `name` and `vault` and returns the secret value read from the vault rather than from the code.',
    words: ['def', 'read_secret', 'name', 'vault'], shapes: ['def\\s+read_secret']
  }),
  exercise({
    id: 'sec-20-random-password', title: 'Generate the random password', chapter: C + 'Cryptography', language: PY, xp: 30,
    brief: 'A generated password must not come from a predictable source. Write a function called `generate_password` that takes a `length` and returns a password built with the `secrets` module.',
    words: ['def', 'generate_password', 'length', 'secrets'], shapes: ['import\\s+secrets|secrets\\.', 'def\\s+generate_password']
  }),

  /* -- Identity and access --------------------------------------------- */
  exercise({
    id: 'sec-21-least-privilege', title: 'Cut the permissions down', chapter: C + 'Access', language: PY, xp: 40,
    brief: 'A user should hold only the permissions the job needs. Write a function called `least_privilege` that takes `assigned` and `required` and returns the permissions that can be removed.',
    words: ['def', 'least_privilege', 'assigned', 'required'], shapes: ['def\\s+least_privilege']
  }),
  exercise({
    id: 'sec-22-sso-policy', title: 'Write the conditional access policy', chapter: C + 'Access', language: YML, xp: 40,
    brief: 'A conditional policy decides when a sign-in is allowed. Write the policy with a `state` of `enabled`, a condition on `location` that is not `allowed` and the action `blockSignIn`.',
    words: ['state', 'enabled', 'location', 'blockSignIn', 'conditions'], shapes: ['blockSignIn', 'state\\s*:\\s*enabled']
  }),
  exercise({
    id: 'sec-23-mfa-policy', title: 'Require the second factor', chapter: C + 'Access', language: YML, xp: 35,
    brief: 'Some accounts must carry a second factor. Write the policy that includes the administrator role and sets `requireMfa` to `true`.',
    words: ['include', 'requireMfa', 'true', 'roles'], shapes: ['requireMfa\\s*:\\s*true']
  }),
  exercise({
    id: 'sec-24-privileged-account', title: 'Separate the administrator', chapter: C + 'Access', language: PY, xp: 40,
    brief: 'The administrator account is not used for the day job. Write a function called `admin_separation` that takes `accounts` and `daily_role` and returns the accounts that hold the administrator role and are used as the daily account.',
    words: ['def', 'admin_separation', 'accounts', 'daily_role'], shapes: ['def\\s+admin_separation']
  }),
  exercise({
    id: 'sec-25-session-timeout', title: 'Close the idle session', chapter: C + 'Access', language: YML, xp: 35,
    brief: 'An unattended session is an open door. Write the policy with the `maximumInteractiveSessionMinutes` set to `30` and the `isSingleSession` setting turned on.',
    words: ['maximumInteractiveSessionMinutes', '30', 'isSingleSession'], shapes: ['maximumInteractiveSessionMinutes\\s*:\\s*30']
  }),
  exercise({
    id: 'sec-26-service-account', title: 'Give the service its own identity', chapter: C + 'Access', language: YML, xp: 40,
    brief: 'A service that runs on a schedule uses a managed identity rather than a stored key. Write the resource that names the identity `pipeline-runner` and gives it the role `Storage Blob Data Contributor`.',
    words: ['pipeline-runner', 'role', 'Storage Blob Data Contributor'], shapes: ['Storage Blob Data Contributor', 'role']
  }),
  exercise({
    id: 'sec-27-review-access', title: 'Review who has access', chapter: C + 'Access', language: PY, xp: 40,
    brief: 'Access that nobody needs is still access. Write a function called `stale_access` that takes `assignments` and `last_used` and returns the assignments that have not been used in ninety days.',
    words: ['def', 'stale_access', 'assignments', 'last_used'], shapes: ['def\\s+stale_access']
  }),
  exercise({
    id: 'sec-28-password-policy', title: 'Write the password policy', chapter: C + 'Access', language: YML, xp: 35,
    brief: 'The policy sets the floor. Write the password policy with `minLength` of `14`, `requireNumbers` turned on and `passwordHistoryCount` of `24`.',
    words: ['minLength', '14', 'requireNumbers', 'passwordHistoryCount'], shapes: ['minLength\\s*:\\s*14', 'requireNumbers']
  }),

  /* -- Network defence -------------------------------------------------- */
  exercise({
    id: 'sec-29-firewall-rule', title: 'Open only what is needed', chapter: C + 'Network', language: YML, xp: 35,
    brief: 'A firewall rule that allows everything is no rule at all. Write the security group rule with the port range `443` and the source `10.0.0.0/8`, with no wide-open source.',
    words: ['443', '10.0.0.0/8', 'from_port', 'to_port'], shapes: ['10\\.0\\.0\\.0/8', '443']
  }),
  exercise({
    id: 'sec-30-segments', title: 'Split the network into segments', chapter: C + 'Network', language: PY, xp: 40,
    brief: 'A workstation in the guest network must not reach the database. Write a function called `segment_allowed` that takes `source_segment`, `target_segment` and `rules` and returns a boolean saying whether the traffic is allowed.',
    words: ['def', 'segment_allowed', 'source_segment', 'target_segment', 'rules'], shapes: ['def\\s+segment_allowed']
  }),
  exercise({
    id: 'sec-31-vpn-tunnel', title: 'Check the tunnel is up', chapter: C + 'Network', language: SH, xp: 35,
    brief: 'A site-to-site tunnel has to be verified. Write the command that shows the tunnel interface and its status, using `ipsec status`.',
    words: ['ipsec', 'status'], shapes: ['ipsec\\s+status']
  }),
  exercise({
    id: 'sec-32-ids-rule', title: 'Write the intrusion rule', chapter: C + 'Network', language: SH, xp: 40,
    brief: 'An intrusion rule matches a traffic pattern. Write the `suricata` command that lists the rules loaded from the file `ids.rules`.',
    words: ['suricata', '-S', 'ids.rules'], shapes: ['suricata', '-S']
  }),
  exercise({
    id: 'sec-33-dns-blocklist', title: 'Block the known bad names', chapter: C + 'Network', language: SH, xp: 35,
    brief: 'A resolver that refuses to answer for known malicious domains stops a lot of traffic. Write the command that points the resolver at the blocklist file `malware.lists` using `dnsmasq`.',
    words: ['dnsmasq', 'addn-hosts', 'malware.lists'], shapes: ['addn-hosts']
  }),
  exercise({
    id: 'sec-34-tls-policy', title: 'Require the modern protocols', chapter: C + 'Network', language: YML, xp: 40,
    brief: 'Old protocols are the ones with the known breaks. Write the TLS policy that allows TLS 1.2 and TLS 1.3 only, with `minVersion` set to `1.2`.',
    words: ['minVersion', '1.2', '1.3', 'tls'], shapes: ['minVersion\\s*:\\s*[\'"]?1\\.2']
  }),
  exercise({
    id: 'sec-35-bastion-host', title: 'Reach the servers through the bastion', chapter: C + 'Network', language: SH, xp: 35,
    brief: 'The servers have no public address. Write the command that opens an interactive shell on `app-01` by going through the bastion host `bastion.example.com`.',
    words: ['ssh', '-J', 'bastion.example.com', 'app-01'], shapes: ['ssh[\\s\\S]*-J[\\s\\S]*bastion']
  }),
  exercise({
    id: 'sec-36-netflow', title: 'Read the flow record', chapter: C + 'Network', language: PY, xp: 40,
    brief: 'Flow records say who talked to whom and how much. Write a function called `top_talkers` that takes a list of flow records and returns the ten addresses with the most bytes sent.',
    words: ['def', 'top_talkers'], shapes: ['def\\s+top_talkers']
  }),

  /* -- Endpoint, data and the host -------------------------------------- */
  exercise({
    id: 'sec-37-firewall-host', title: 'Turn on the host firewall', chapter: C + 'Endpoint', language: SH, xp: 30,
    brief: 'The host firewall is the last line. Write the `ufw` command that allows inbound SSH and then enables the firewall.',
    words: ['ufw', 'allow', '22', 'enable'], shapes: ['ufw[\\s\\S]*allow[\\s\\S]*enable']
  }),
  exercise({
    id: 'sec-38-disk-encryption', title: 'Check the disk encryption', chapter: C + 'Endpoint', language: SH, xp: 30,
    brief: 'A stolen laptop with an unencrypted disk hands over everything. Write the `lsblk` command that shows the block devices and their encryption type, using the `--output` flag.',
    words: ['lsblk', '--output', 'NAME,TYPE,FSTYPE'], shapes: ['lsblk', '--output']
  }),
  exercise({
    id: 'sec-39-file-permissions', title: 'Fix the permissions', chapter: C + 'Endpoint', language: SH, xp: 30,
    brief: 'A world-readable private key is a leaked private key. Write the `chmod` command that gives the owner read and write only on `id_rsa`.',
    words: ['chmod', '600', 'id_rsa'], shapes: ['chmod\\s+600\\s+id_rsa']
  }),
  exercise({
    id: 'sec-40-patch-check', title: 'Find the missing patches', chapter: C + 'Endpoint', language: SH, xp: 35,
    brief: 'An unpatched host is the usual way in. Write the `apt` command that lists the packages that have an upgrade available.',
    words: ['apt', 'list', '--upgradable'], shapes: ['apt[\\s\\S]*--upgradable']
  }),
  exercise({
    id: 'sec-41-edr-heartbeat', title: 'Spot the agent that stopped', chapter: C + 'Endpoint', language: PY, xp: 40,
    brief: 'An endpoint agent that stops reporting is usually an agent that was stopped. Write a function called `stale_agents` that takes `heartbeats` and `threshold_minutes` and returns the hosts that have not reported within the threshold.',
    words: ['def', 'stale_agents', 'heartbeats', 'threshold_minutes'], shapes: ['def\\s+stale_agents']
  }),
  exercise({
    id: 'sec-42-data-classify', title: 'Classify the data', chapter: C + 'Data', language: PY, xp: 40,
    brief: 'Different data gets different protection. Write a function called `classify` that takes `data` and returns the classification, which is `restricted` when it holds a national id number and `internal` otherwise.',
    words: ['def', 'classify', 'data', 'restricted', 'internal'], shapes: ['def\\s+classify']
  }),
  exercise({
    id: 'sec-43-dlp-rule', title: 'Write the loss prevention rule', chapter: C + 'Data', language: YML, xp: 45,
    brief: 'A card number must never leave the organisation. Write the DLP rule that matches the pattern `credit_card` with the action `block` and the severity `high`.',
    words: ['credit_card', 'block', 'high', 'severity'], shapes: ['credit_card', 'block']
  }),
  exercise({
    id: 'sec-44-backup-restore-test', title: 'Prove the restore works', chapter: C + 'Data', language: SH, xp: 35,
    brief: 'A backup that has never been restored is not a backup. Write the `pg_restore` command that restores the dump `nightly.dump` into the database `analytics` with verbose output.',
    words: ['pg_restore', 'nightly.dump', 'analytics', '-v'], shapes: ['pg_restore[\\s\\S]*nightly\\.dump']
  }),
  exercise({
    id: 'sec-45-secure-delete', title: 'Destroy the key material', chapter: C + 'Endpoint', language: SH, xp: 35,
    brief: 'A key on a retired disk has to be unrecoverable. Write the `shred` command that overwrites the file `disk.key` three times and then removes it.',
    words: ['shred', 'disk.key', '-n', '3', '-z'], shapes: ['shred[\\s\\S]*disk\\.key']
  }),

  /* -- Operations and response ------------------------------------------ */
  exercise({
    id: 'sec-46-isolate-host', title: 'Isolate the host', chapter: C + 'Response', language: SH, xp: 35,
    brief: 'A compromised host has to be cut off before it is examined. Write the `iptables` command that drops all the inbound traffic to the host.',
    words: ['iptables', '-I', 'INPUT', '-j', 'DROP'], shapes: ['iptables[\\s\\S]*INPUT[\\s\\S]*DROP']
  }),
  exercise({
    id: 'sec-47-collect-evidence', title: 'Collect the evidence', chapter: C + 'Response', language: SH, xp: 40,
    brief: 'The order of the evidence matters. Write the command that captures the memory of the host into the file `memory.dmp` using `avml`.',
    words: ['avml', 'memory.dmp'], shapes: ['avml']
  }),
  exercise({
    id: 'sec-48-hash-evidence', title: 'Hash the evidence', chapter: C + 'Response', language: SH, xp: 30,
    brief: 'The hash proves the file has not changed. Write the `sha256sum` command that writes the hash of `disk.img` into the file `disk.sha256`.',
    words: ['sha256sum', 'disk.img', 'disk.sha256'], shapes: ['sha256sum[\\s\\S]*disk\\.img']
  }),
  exercise({
    id: 'sec-49-incident-timeline', title: 'Build the timeline', chapter: C + 'Response', language: PY, xp: 40,
    brief: 'An incident is read from a timeline, not from a single log. Write a function called `build_timeline` that takes a list of events and returns them sorted by their timestamp.',
    words: ['def', 'build_timeline'], shapes: ['def\\s+build_timeline', 'sort']
  }),
  exercise({
    id: 'sec-50-containment', title: 'Contain the incident', chapter: C + 'Response', language: PY, xp: 45,
    brief: 'Containment stops the spread while the investigation continues. Write a function called `contain` that takes `affected_hosts` and `actions` and returns the containment steps for each host.',
    words: ['def', 'contain', 'affected_hosts', 'actions'], shapes: ['def\\s+contain']
  }),
  exercise({
    id: 'sec-51-eradication', title: 'Eradicate the cause', chapter: C + 'Response', language: PY, xp: 45,
    brief: 'Eradication removes the route in, not just the intruder. Write a function called `eradicate` that takes `root_cause` and `remediation` and returns the list of actions that close the root cause.',
    words: ['def', 'eradicate', 'root_cause', 'remediation'], shapes: ['def\\s+eradicate']
  }),
  exercise({
    id: 'sec-52-recovery', title: 'Restore and watch', chapter: C + 'Response', language: PY, xp: 45,
    brief: 'A recovery that is not watched is a repeat waiting to happen. Write a function called `recovery_plan` that takes `services` and `monitoring_days` and returns the recovery steps with the monitoring period attached.',
    words: ['def', 'recovery_plan', 'services', 'monitoring_days'], shapes: ['def\\s+recovery_plan']
  }),
  exercise({
    id: 'sec-53-log-retention', title: 'Keep the logs long enough', chapter: C + 'Response', language: YML, xp: 35,
    brief: 'The logs have to outlive the investigation. Write the retention policy with a `retentionInDays` of `365` and the storage class set to `archive`.',
    words: ['retentionInDays', '365', 'archive'], shapes: ['retentionInDays\\s*:\\s*365']
  }),
  exercise({
    id: 'sec-54-compliance-evidence', title: 'Prove the control works', chapter: C + 'Response', language: PY, xp: 40,
    brief: 'An audit asks for evidence, not an assurance. Write a function called `control_evidence` that takes `control`, `period` and `records` and returns the evidence bundle for that period.',
    words: ['def', 'control_evidence', 'control', 'period', 'records'], shapes: ['def\\s+control_evidence']
  }),
  exercise({
    id: 'sec-55-vulnerability-scan', title: 'Read the scan report', chapter: C + 'Response', language: PY, xp: 40,
    brief: 'A scanner reports thousands of findings and the team can fix three. Write a function called `prioritise` that takes `findings` and returns them ordered by severity and by whether the asset is exposed.',
    words: ['def', 'prioritise', 'findings'], shapes: ['def\\s+prioritise', 'sort']
  }),
  exercise({
    id: 'sec-56-secure-baseline', title: 'Check the baseline', chapter: C + 'Response', language: PY, xp: 40,
    brief: 'A baseline is the list of settings that must hold. Write a function called `check_baseline` that takes `settings` and `baseline` and returns the settings that do not match.',
    words: ['def', 'check_baseline', 'settings', 'baseline'], shapes: ['def\\s+check_baseline']
  })
];

writeTrack('security', exercises);
