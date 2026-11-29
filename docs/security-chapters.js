/**
 * The Cybersecurity Lab chapters.
 *
 * The course follows the Security+ path: the threats, the attacks, the controls that stop them, the cryptography underneath, the identity that proves who you are, the network where the traffic happens, the endpoint and the data, and the operations that hold it all together.
 *
 * Every chapter carries a goal, the study material with worked
 * examples, the exam instructions and the outcome, so the panel
 * above the rail teaches before the task is attempted.
 */

/** The course card the catalog shows for this track. */
export const SECURITY_COURSE = {
  name: 'The Security Bench: Defending the Systems',
  level: 'Intermediate',
  hours: 'About 50 hours',
  free: true,
  topics: [
    'The threat vocabulary: the threat, the vulnerability, the exploit and the control',
    'Social engineering: phishing, pretexting, baiting and the tailgating door',
    'The technical attacks: injection, cross-site scripting, and the broken access control',
    'The network attacks: the man in the middle, the denial of service and the rogue host',
    'The cryptographic primitives: the hash, the symmetric key and the public key',
    'Hashing, key derivation, the key exchange and the certificate chain',
    'The identity: the user, the role, the least privilege and the separation of duties',
    'Federation, MFA, conditional access and the service identity',
    'The network controls: the firewall, the segmentation, the IDS and the VPN',
    'The endpoint: the host firewall, the patch, the encryption and the permissions',
    'The data: the classification, the loss prevention and the backup',
    'The secure development: the input validation, the output encoding and the secret handling',
    'The incident: the timeline, the containment, the eradication and the recovery',
    'The governance: the logging, the retention and the evidence'
  ],
  outcome: 'You can recognise the attack, explain which control stops it, and run the response when it happens anyway.',
  needs: 'You need to know the shell and a little Python. Every script in this course runs against a file or a list you make yourself, so nothing here touches a real system.',
  tools: [
    {
      name: 'Wireshark',
      purpose: 'The packet analyser. It is where an attack that only exists as traffic becomes visible, and it is the fastest way to learn what the protocols actually put on the wire.',
      download: 'https://www.wireshark.org/download.html',
      linkText: 'The Wireshark docs',
      tutorial: [
        'Install it and capture on the loopback interface.',
        'Filter with "http" and then with "tcp.flags.syn == 1" to find the connection setup.',
        'Follow a stream with "tcp.stream eq 0" to read one conversation.',
        'Look for the handshake in the TLS filter list to see the certificate names.'
      ],
      code: 'tshark -i lo -f "tcp port 443" -w capture.pcap\n\n# in the filter box\nhttp\ntcp.flags.syn == 1\ntcp.stream eq 0\ntls.handshake.type == 11'
    },
    {
      name: 'Metasploit',
      purpose: 'The framework the offensive courses use. Knowing how the framework works is how you learn what the defender\'s log looks like when it is used against you.',
      download: 'https://docs.metasploit.com/',
      linkText: 'The Metasploit docs',
      tutorial: [
        'Install it and start it with "msfconsole".',
        'List the modules with "search type:exploit" and read what one does before running it.',
        'Use "show options" to see what it will do before you set anything.',
        'Practise only against a machine you own or a deliberately vulnerable one on your own network.'
      ],
      code: 'msfconsole\nsearch type:exploit name:http\nshow options\nuse exploit/...\nshow options\nset RHOSTS 192.168.1.10\nrun'
    },
    {
      name: 'OpenSSL',
      purpose: 'The cryptography toolkit. It generates the keys, signs the certificates, runs the TLS handshake and shows you exactly what is in a certificate.',
      download: 'https://www.openssl.org/source/',
      linkText: 'The OpenSSL site',
      tutorial: [
        'Generate a key pair with "openssl genrsa -out key.pem 2048".',
        'Make a self-signed certificate with "openssl req -new -x509 -key key.pem -out cert.pem".',
        'Read a remote certificate with "openssl s_client -connect example.com:443 -servername example.com".',
        'Check a file against a digest with "openssl dgst -sha256 file".'
      ],
      code: 'openssl genrsa -out key.pem 2048\nopenssl req -new -x509 -key key.pem -out cert.pem -days 365\nopenssl s_client -connect example.com:443 -servername example.com\nopenssl dgst -sha256 file'
    },
    {
      name: 'Hashcat',
      purpose: 'The password cracker. It is on the list because you need to know what the attack looks like to know which policy stops it.',
      download: 'https://hashcat.net/hashcat/',
      linkText: 'The Hashcat site',
      tutorial: [
        'Install it and check the GPUs with "hashcat -I".',
        'Run the benchmark with "hashcat -b" to see what your machine can do.',
        'Try a mode against a test hash you created yourself, never against a hash you did not create.',
        'Read the rules and the masks: that is how a real attack is shaped.'
      ],
      code: 'hashcat -I\nhashcat -b\nhashcat -m 0 -a 0 hash.txt wordlist.txt\n\n# the mask that tries every 8-character password\n?a?a?a?a?a?a?a?a'
    }
  ]
};

/** The chapter material, keyed by the chapter name the track shows. */
export const SECURITY_CHAPTERS = {
  'Security · Threats': {
    goal: 'Name the attack, describe what it does, and know which control stops it.',
    material: [
      {
        title: 'The vocabulary',
        body: 'A threat is what someone wants. A vulnerability is the weakness they want to use. An exploit is the specific technique that uses it. A risk is the likelihood times the impact. A control is what you put in between. Being able to say which of the five you are looking at is what stops the conversation turning into a list of scary words.',
        code: 'threat       someone wants the data\nvulnerability the way in\n exploit      the technique that uses it\nrisk         likelihood × impact\ncontrol      what stops it',
        chart: {
          kind: 'bar',
          title: 'The five words and how they relate',
          caption: 'An asset has a vulnerability, a threat exploits it, and a control reduces the resulting risk.',
          data: [
            { label: 'Asset — what you protect', value: 1, color: '#65b2ff' },
            { label: 'Vulnerability — the weakness', value: 1, color: '#ffb86c' },
            { label: 'Threat — the cause of harm', value: 1, color: '#f92672' },
            { label: 'Control — the measure', value: 1, color: '#95ffa4' },
            { label: 'Risk — what you measure', value: 1, color: '#b9a6ff' }
          ]
        }
      },
      {
        title: 'Social engineering',
        body: 'Social engineering attacks the person rather than the machine, and it works because it uses a real situation: a payroll problem, an urgent deadline, a familiar name. The controls that work are not technical. They are a verification procedure that is followed even when it is inconvenient, a way to contact someone through a channel the requester did not choose, and a limit on what a single request can move.',
        code: 'the warning signs in a message:\n  a request that bypasses the normal process\n  urgency that removes the chance to check\n  a link whose text and destination differ\n  an authority that cannot be questioned\n  a payment or a credential that is asked for directly'
      },
      {
        title: 'The phishing message, read properly',
        body: 'Reading a message for its warning signs is a skill, and the checks are mechanical: does the sender domain match the organisation, does the reply-to differ, does the link text match the destination, does the request need a decision that is genuinely urgent. A script that scores these makes the habit automatic, which is the only way it survives a busy week.',
        code: 'def inspect_message(sender, subject, body):\n    warnings = []\n    if "@" not in sender or sender.split("@")[1] not in ALLOWED_DOMAINS:\n        warnings.append("sender domain is not one of ours")\n    if "urgent" in body.lower() or "immediately" in body.lower():\n        warnings.append("the message is asking for urgency")\n    if "password" in body.lower() or "credential" in body.lower():\n        warnings.append("the message is asking for a credential")\n    return warnings'
      },
      {
        title: 'The password and its stored form',
        body: 'A password that is stored as a fast hash is a password that can be recovered at billions of guesses a second. A password that is stored as a slow salted hash with a modern algorithm cannot be, and that is the entire difference. The control is not a rule about capital letters; it is the algorithm and the cost factor the hash is created with.',
        code: '# fast: 1 billion guesses a second on a GPU\nmd5, sha1, sha256\n\n# slow: 10,000 guesses a second on the same hardware\nbcrypt cost 12, argon2id, scrypt, pbkdf2 with a high iteration count'
      },
      {
        title: 'The scoring and the policy',
        body: 'A length rule beats a complexity rule, because length multiplies the work and complexity adds a small constant. The modern guidance is a long passphrase, a check against the known-breached list, no forced rotation on a schedule, and a check at the moment the password is set rather than a rule the user has to satisfy while typing.',
        code: 'length: at least 14 characters\ncheck: against the breached-password list\nrotation: only when there is evidence of compromise\nstorage: a slow salted hash, never reversible\nreuse: blocked, because reuse defeats everything above',
        chart: {
          kind: 'bar',
          title: 'What drives the score',
          caption: 'Severity alone is an input; the asset value and the exploitability decide the order.',
          data: [
            { label: 'Severity', value: 1, color: '#ffb86c' },
            { label: 'Exploitability', value: 1, color: '#f92672' },
            { label: 'Asset value', value: 1, color: '#65b2ff' }
          ]
        }
      },
      {
        title: 'Injection and the parameterised query',
        body: 'Injection happens when untrusted input is concatenated into a command. The fix is not to filter the input — it is to stop building the command out of the input at all. A parameterised query sends the query and the values separately, so the value can never become part of the syntax.',
        code: '# wrong: the value becomes part of the statement\nquery = f"SELECT * FROM users WHERE name = \'{name}\'"\n\n# right: the value is a value, whatever it contains\nquery = "SELECT * FROM users WHERE name = %s"\nresult = db.execute(query, (name,))'
      },
      {
        title: 'Cross-site scripting and the output',
        body: 'An XSS is a value that comes back inside a page and is treated as markup. The fix is encoding the output for the context it lands in — HTML body, attribute, URL, JavaScript — and the context matters, because the same string needs a different encoding in each. A content security policy is the second layer: it limits what a page is allowed to execute even when something gets through.',
        code: '<!-- the value is data, not markup -->\n<p>{{ value }}</p>       <!-- escaped by the template -->\n\n# and the second layer\nContent-Security-Policy: default-src \'self\'; script-src \'self\''
      },
      {
        title: 'Broken access control',
        body: 'The most common serious vulnerability in a web application is not an injection: it is the server trusting the client about what the user may do. Changing an identifier in a request and getting another user\'s data is horizontal privilege escalation. Reaching a function that was never meant to be called is vertical. The control is to check the authorisation on the server for every request, not only for the ones the user interface offers.',
        code: '# the bug: the id comes from the request and is used directly\norder = db.get_order(request.args["id"])\n\n# the control: the owner is checked on the server\norder = db.get_order(request.args["id"])\nif order.owner_id != current_user.id:\n    abort(403)'
      },
      {
        title: 'The denial of service',
        body: 'A flood and a bug look the same on a dashboard: the traffic goes up and the service goes down. The difference is in the shape — a flood arrives from many addresses with the same request, a bug arrives from the normal addresses doing something unusual. The controls are a rate limit at the edge, a size limit on the request, a timeout on the expensive operation, and a cache in front of the thing that is expensive.',
        code: 'def is_ddos(requests_per_second, unique_ips, baseline):\n    if requests_per_second < baseline * 5:\n        return False\n    # many addresses, all asking the same thing\n    return unique_ips / max(requests_per_second, 1) > 0.5'
      },
      {
        title: 'The insider',
        body: 'The insider threat is not a different kind of attack, it is the same attacks with a valid credential. The controls are the ordinary ones applied harder: least privilege, separation of duties, logging of what the privileged accounts read, and alerts on the access that is unusual rather than on the access that is forbidden.',
        code: 'the questions to ask about any account:\n  does it need this much?\n  is anyone else using it?\n  is the access reviewed on a schedule?\n  would we notice if it were used at 03:00?'
      }
    ],
    exam: 'Read a phishing message and name its warning signs, explain why a slow salted hash is a control and a fast digest is not, show why a parameterised query stops an injection, describe the difference between horizontal and vertical privilege escalation, and write the script that tells a flood from a traffic spike.',
    outcome: 'You can look at an attack and say what it is, what it is for and which control is supposed to stop it.'
  },
  'Security · Cryptography': {
    goal: 'Use the right primitive for the job and know what each one does and does not give you.',
    material: [
      {
        title: 'The three primitives',
        body: 'A hash is one-way and fixed length. A symmetric cipher is reversible with the same key. An asymmetric cipher is reversible with the other half of a key pair, and it is slow. Almost every confusion in cryptography comes from using one of these when another was wanted — hashing a password with an asymmetric cipher, or "encrypting" something with a hash and expecting to get it back.',
        code: 'hash       one-way, fixed length    integrity, passwords\nsymmetric  reversible, one key        bulk encryption (AES)\nasymmetric reversible, key pair      signatures, key exchange (RSA, ECDSA)',
        chart: {
          kind: 'bar',
          title: 'The three primitives and what each one gives',
          caption: 'Hashing checks equality, symmetric encryption hides data, asymmetric encryption signs and agrees.',
          data: [
            { label: 'Hashing — integrity', value: 1, color: '#65b2ff' },
            { label: 'Symmetric — confidentiality', value: 1, color: '#b9a6ff' },
            { label: 'Asymmetric — authenticity', value: 1, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'Hashing a password',
        body: 'The parameters matter as much as the algorithm. The salt makes two identical passwords hash differently, so a table of cracked hashes does not help. The cost factor makes each hash deliberately slow, so the attacker\'s guesses per second is low. Both are set when the hash is created and stored with it, because a hash without its salt and cost cannot be checked later.',
        code: 'salt = bcrypt.gensalt(rounds=12)\nhashed = bcrypt.hashpw(password.encode(), salt)\n\n# and later\nbcrypt.checkpw(password.encode(), hashed)'
      },
      {
        title: 'The symmetric cipher and the nonce',
        body: 'AES with a mode that provides authenticated encryption is what you want: it encrypts and it proves the ciphertext was not altered. The mode matters more than the key length. A nonce or an IV must never repeat with the same key, and in the modes that need it a repeat breaks the encryption outright rather than weakening it.',
        code: 'from cryptography.fernet import Fernet\n\nkey = Fernet.generate_key()\ncipher = Fernet(key)\ntoken = cipher.encrypt(b"the payload")\nplain = cipher.decrypt(token)',
        chart: {
          kind: 'bar',
          title: 'Why the nonce is never reused',
          caption: 'The same key and the same nonce give the same ciphertext, and that is what breaks it.',
          data: [
            { label: 'Unique nonce — safe', value: 1, color: '#95ffa4' },
            { label: 'Reused nonce — safe', value: 0, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The asymmetric cipher and the signature',
        body: 'Asymmetric cryptography is slow, so it is not used to encrypt the data. It is used to sign it, which is the reverse: the private key signs, the public key verifies, and the signature proves the message came from the holder of the private key and has not changed. The public key can be given to anyone, which is what makes the identity work without a shared secret.',
        code: 'from cryptography.hazmat.primitives import hashes\nfrom cryptography.hazmat.primitives.asymmetric import padding\n\nsignature = private_key.sign(\n    data,\n    padding.PSS(mgf=padding.MGF1(hashes.SHA256()), salt_length=32),\n    hashes.SHA256()\n)\n\npublic_key.verify(signature, data, padding.PSS(...), hashes.SHA256())'
      },
      {
        title: 'The key exchange and the certificate',
        body: 'TLS gets its session key from a key exchange, and the certificate is what binds that key to a name. The certificate names the subject, the issuer and the validity period, and the chain says who signed it. The hostname check is what makes the certificate useful: a valid certificate for the wrong name is the classic man in the middle.',
        code: 'openssl s_client -connect example.com:443 -servername example.com\n\n# what the certificate says\nsubject=CN=example.com\nissuer=C=US, O=Let\'s Encrypt, CN=R3\nnotBefore=Nov 1 00:00:00 2026 GMT\nnotAfter=Nov 29 00:00:00 2026 GMT'
      },
      {
        title: 'The key derivation function',
        body: 'A passphrase is not a key. A key derivation function turns a passphrase of any length into a key of exactly the right length, and it does it slowly enough that guessing the passphrase is expensive. The salt is per-passphrase and is stored with the result; the iteration count is what makes it slow, and it should be raised as hardware gets faster.',
        code: 'dk = hashlib.pbkdf2_hmac(\n    "sha256",\n    passphrase.encode(),\n    salt,\n    iterations=600_000,\n    dklen=32\n)',
        chart: {
          kind: 'bar',
          title: 'Why the work factor exists',
          caption: 'The factor is set so that each guess costs the attacker far more than it costs the server.',
          data: [
            { label: 'Server cost per login', value: 1, color: '#95ffa4' },
            { label: 'Attacker cost per guess', value: 100000, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The rotation',
        body: 'A key that never rotates is a key that will eventually leak, and the leak will be found long after it happened. Rotation means the secret store holds several versions, the consumer is told which is current, and the old one keeps working for a window so the switch does not break the running system. The rotation has to be designed, because a rotation that causes an outage gets cancelled.',
        code: 'versions = ["v1", "v2", "v3"]\ncurrent = "v3"\n\n# the consumer accepts the current and the previous\naccepted = {current, previous}',
        chart: {
          kind: 'bar',
          title: 'What rotating the key bounds',
          caption: 'How much data one key ever protects, and therefore how much a leak costs.',
          data: [
            { label: 'Days one key protects', value: 90, color: '#65b2ff' },
            { label: 'Days one key protects without rotation', value: 3650, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The secret that is not in the code',
        body: 'A secret in the repository is in every clone, in every build log and in every fork. The secret store is where it belongs, and the application reads it from the environment at run time. The store has to be reachable, the rotation has to work and the audit trail has to say who read what, because a secret store without an audit trail is just a place to keep secrets badly.',
        code: '# the application\npassword = os.environ["DB_PASSWORD"]\n\n# never this\npassword = "hunter2"   # in the repository'
      },
      {
        title: 'Randomness',
        body: 'A generated password must come from a cryptographically secure source. `random` is a fast pseudo-random generator seeded from the clock, and a generator seeded from the clock is reproducible by anyone who can guess the seed. The difference between `random` and `secrets` is not style; it is whether the output can be predicted.',
        code: 'import secrets\n\npassword = "".join(\n    secrets.choice("abcdefghijkmnpqrstuvwxyz23456789")\n    for _ in range(20)\n)'
      }
    ],
    exam: 'Hash a password with bcrypt and a cost of twelve, verify it, encrypt with Fernet, sign and verify a payload, derive a key with PBKDF2 and a high iteration count, read a remote certificate with OpenSSL, and generate a password with the secrets module.',
    outcome: 'You can pick the right primitive for each job, use it with the right parameters, and explain what each one does not give you.'
  },
  'Security · Data': {
    goal: 'Know what data you hold, what it is allowed to do, and prove that the copy you would fall back on actually works.',
    material: [
      {
        title: 'Classification is what the protection follows',
        body: 'Different data gets different protection, and the classification is what decides which. The usual four levels run from public through internal and confidential to restricted. The label is not decoration: it is the input to every control that follows — whether the data is encrypted at rest, whether it may leave the network, how long it is kept and who may read it. Data that is never classified gets the default protection, and the default is rarely the right one.',
        code: 'public      published on purpose\ninternal    the organisation only\nconfidential sensitive, limited to a named group\nrestricted  the highest: national ids, card data, credentials'
      },
      {
        title: 'Writing the classification',
        body: 'A classifier takes the data and returns the label. It looks for the things that make a field restricted rather than internal, and a national id number is the clearest case: it identifies a person, it cannot be changed, and it cannot be reset when the person asks. That combination — permanent, identifying, and not reissuable — is what puts it at the top of the scale, along with card data and credentials.',
        code: 'def classify(data):\n    """Return the classification of a piece of data."""\n    if contains_national_id(data):\n        return "restricted"\n    return "internal"'
      },
      {
        title: 'The rule that stops it leaving',
        body: 'Data loss prevention is a set of rules that watch what is being sent, sent or uploaded, and act when a pattern matches. A rule has a pattern, an action and a severity. For a card number the action is to block, because there is no acceptable version of sending one out, and the severity is high so it is escalated rather than merely logged. The rule is the control; the policy document is not.',
        code: '{\n  "pattern": "credit_card",\n  "action": "block",\n  "severity": "high"\n}'
      },
      {
        title: 'Classification has to reach the data, not just a spreadsheet',
        body: 'A label in a document is a label in a document. For the classification to do any work it has to be attached to the data itself — a column marked as restricted, a field that is masked by default, a bucket that cannot be read by the wrong service. This is the difference between classifying data and classifying a list of data, and the second is what most organisations actually have.',
        code: 'classified at the column:\n  national_id   restricted   masked, encrypted, audited\n  email        internal     visible\n\nclassified in a spreadsheet:\n  a document saying which is which'
      },
      {
        title: 'A backup that has never been restored is not a backup',
        body: 'The backup is only worth what the restore is worth, and the restore is the thing that is never tested. A dump that cannot be restored is a file, and the failure it causes arrives at the worst possible moment. So the restore is part of the backup: run it on a schedule, into a scratch database, and check that the data is there. The check is a command and an assertion, and it belongs on a schedule like any other.',
        code: '# take the dump\npg_dump -Fc -d analytics -f nightly.dump\n\n# restore it into a scratch database, verbosely\npg_restore -d analytics -v nightly.dump\n\n# and then prove the data is actually there\npsql -d analytics -c "SELECT count(*) FROM events;"'
      },
      {
        title: 'The restore has to be into somewhere else',
        body: 'Restoring over the live database proves nothing, and it is the reason some teams believe their backups work. The restore belongs into a separate database on a separate machine, and the check is that the row counts and the latest timestamps match what the production system had at the time of the dump. A restore that goes to the same place cannot be trusted, because the source may be the thing that is broken.',
        code: '# a scratch database, not the live one\ncreatedb analytics_restore_test\npg_restore -d analytics_restore_test -v nightly.dump\n\n# compare the two\npsql -d analytics           -c "SELECT count(*) FROM events;"\npsql -d analytics_restore_test -c "SELECT count(*) FROM events;"'
      }
    ],
    exam: 'Write a function that classifies data as restricted when it holds a national id number, write the DLP rule that blocks a card number leaving the organisation, and give the pg_restore command that proves a nightly dump can be restored.',
    outcome: 'You can classify data, write the rule that stops it leaving, and prove that your backups can actually be restored.'
  },
  'Security · Access': {
    goal: 'Control who may do what, and make the machine identities as disciplined as the human ones.',
    material: [
      {
        title: 'Least privilege',
        body: 'Least privilege says each identity gets exactly the permissions its work needs and nothing more. It is measured by three things: whether the permission was granted at all, whether it is still needed, and whether it is used. The first is caught by the review of what a role contains, the second by the review of who holds it, and the third by the usage data — and the third is the one that finds the grants nobody noticed.',
        code: 'def least_privilege(assigned, required):\n    return sorted(set(assigned) - set(required))',
        chart: {
          kind: 'bar',
          title: 'The permissions a role actually needs',
          caption: 'Every extra permission is risk with no benefit until somebody uses it.',
          data: [
            { label: 'Permissions needed', value: 3, color: '#95ffa4' },
            { label: 'Permissions granted', value: 12, color: '#f92672' }
          ]
        }
      },
      {
        title: 'Separation of duties',
        body: 'One person being able to request a payment, approve it and issue it means one compromised account can move money. Splitting the three across two people means one account cannot. The same logic applies to the administrator account, which should not be the one used for the day job — that separation is what makes the logs meaningful.',
        code: 'the three-person rule for a payment:\n  requester   may create the request\n  approver    may approve it\n  payer       may issue it\n\n# and the administrator account is never the daily account'
      },
      {
        title: 'The roles and the policy',
        body: 'A role is a named bundle of permissions. A policy is the document that says what a role may do, and it has three parts: the effect, the actions and the resources. The commonest and most dangerous mistake is the wildcard — an effect of Allow with an action of `*` and a resource of `*` is the same as no policy at all, and it is what most of the examples on the internet show.',
        code: '{\n  "Effect": "Allow",\n  "Action": ["s3:GetObject", "s3:ListBucket"],\n  "Resource": ["arn:aws:s3:::reports", "arn:aws:s3:::reports/*"]\n}\n\n# and the one that is really a wildcard\n"Action": "*", "Resource": "*"',
        chart: {
          kind: 'bar',
          title: 'The three parts of a policy',
          caption: 'Effect, actions and resources — and the wildcard stands in for all three at once.',
          data: [
            { label: 'Effect', value: 1, color: '#65b2ff' },
            { label: 'Actions', value: 1, color: '#b9a6ff' },
            { label: 'Resources', value: 1, color: '#ffb86c' },
            { label: 'Wildcards', value: 1, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The boundary',
        body: 'A permissions boundary caps what an identity can ever do, whatever else grants it. It sits below the identity policy, so the effective permission is the more restrictive of the two. It is the right control for an account that manages other accounts, where the ability to escalate is itself the risk.',
        code: 'aws iam create-user --user-name contractor \\\n  --permissions-boundary arn:aws:iam::123456789012:policy/ContractorBoundary\n\n# the effective permission is the lower of the two policies',
        chart: {
          kind: 'bar',
          title: 'The boundary against what is granted',
          caption: 'A permission boundary is the ceiling on what a delegate can hand on.',
          data: [
            { label: 'Granted by the policy', value: 20, color: '#ffb86c' },
            { label: 'Allowed by the boundary', value: 5, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'The federation',
        body: 'Federation means trusting an identity that was established elsewhere. OpenID Connect is the protocol: the identity provider issues a signed token, the cloud validates it against the issuer and the audience, and the roles come from a claim in it. The trust policy is the security boundary, and its two mistakes — a wrong audience and a wrong issuer — are the two ways in.',
        code: '{\n  "Condition": {\n    "StringEquals": {\n      "token.actions.githubusercontent.com:aud": "sts.amazonaws.com"\n    },\n    "StringLike": {\n      "token.actions.githubusercontent.com:sub": "repo:my-org/my-repo:*"\n    }\n  }\n}'
      },
      {
        title: 'The second factor',
        body: 'Multi-factor authentication changes the arithmetic for an attacker rather than the inconvenience for the user. The factors are something you know, something you have and something you are, and the strong ones are the second and the third, because they cannot be phished. A push approval that can be accepted by reflex is worth much less than one that cannot.',
        code: 'something you know    the password\nsomething you have   the phone, the token, the passkey\nsomething you are    the fingerprint, the face\n\n# the one to avoid: an SMS code and a push that never expires'
      },
      {
        title: 'The conditional access',
        body: 'A conditional access policy is a rule about the circumstances of a sign-in: the location, the device, the time, the risk. Its value is that it makes an impossible sign-in impossible — a sign-in from a country the user has never been in, at three in the morning, from a device that has never been seen, can be blocked outright without knowing anything about the attacker.',
        code: '{\n  "Conditions": {\n    "locations": {\n      "not": {\n        "include": ["Allowed location"]\n      }\n    }\n  },\n  "GrantControls": {\n    "operator": "OR",\n    "builtInControls": ["blockSignIn"]\n  }\n}'
      },
      {
        title: 'The service identity',
        body: 'A workload that runs on a schedule, a CI job and a function all need an identity, and the modern one is a managed identity that the platform vends automatically and rotates. The older pattern — a key stored in the environment of the runner — works until the runner is shared, the log is captured or the secret is copied into a ticket. The managed identity removes the stored secret entirely.',
        code: '# the instance asks for a token and the platform gives it one\naws ec2 describe-instance-credential-specification \\\n  --instance-id i-12345678\n\n# and the function gets it from the environment\ndef handler(event, context):\n    token = os.environ["AWS_CONTAINER_CREDENTIALS_RELATIVE_URI"]'
      },
      {
        title: 'The access review',
        body: 'A review is a periodic answer to the question "does this person still need this". It works when it is a list of exceptions rather than a list of approvals, because the default in a review is that the access stays until someone objects. The access that is most likely to be wrong is the access granted for a project that has ended, and the only way to find it is to look.',
        code: 'def stale_access(assignments, last_used):\n    stale = []\n    for name, role in assignments.items():\n        days = (now() - last_used.get(name, EPOCH)).days\n        if days > 90:\n            stale.append({"user": name, "role": role, "unused_days": days})\n    return stale'
      }
    ],
    exam: 'Write the least-privilege function that names the permissions to remove, write the role policy and the permissions boundary, write the OIDC trust condition, set the conditional access policy that blocks a sign-in from an unlisted location, require MFA for the administrators, and write the access review that finds the grants nobody uses.',
    outcome: 'You can design an identity model where every permission is justified, every machine has its own identity, and the exceptions are the list you look at.'
  },
  'Security · Network': {
    goal: 'Control the traffic, see it, and keep the parts of the network apart.',
    material: [
      {
        title: 'The firewall rule',
        body: 'A firewall rule is a source, a destination, a port and a decision. The rule that matters is the one that opens a port to the whole internet, because that is the difference between a service and an open door. The default-deny posture is the one worth aiming for: deny everything, then add the rules the traffic actually needs.',
        code: 'allow  tcp  443    10.0.0.0/8      # from inside the network only\nallow  tcp  22     203.0.113.7/32   # from one administration address\ndeny   all  all     0.0.0.0/0        # everything else\n\n# "0.0.0.0/0" on port 22 is the rule that ends up in the news',
        chart: {
          kind: 'bar',
          title: 'What a default-deny rule leaves open',
          caption: 'Nothing, which is the point: the rules that follow are the only traffic that passes.',
          data: [
            { label: 'Traffic allowed by default', value: 0, color: '#95ffa4' },
            { label: 'Rules you write explicitly', value: 4, color: '#65b2ff' }
          ]
        }
      },
      {
        title: 'The segmentation',
        body: 'Segmentation divides the network so that a compromise in one part does not reach another. The subnet is the coarse version and the access control list is the fine one; the difference between them is the reason a guest laptop cannot reach the database even though they are on the same physical network. The rule of thumb is that the segment boundary follows the data boundary.',
        code: 'guest       wifi        nothing but the internet\nusers       corporate   the internal services\nservers     isolated    the application and the data\nmanagement  isolated    everything, and nothing else',
        chart: {
          kind: 'bar',
          title: 'The zones and the paths between them',
          caption: 'Segmentation limits the blast radius of a compromised host and makes lateral movement hard.',
          data: [
            { label: 'Zones', value: 3, color: '#b9a6ff' },
            { label: 'Paths allowed between them', value: 2, color: '#ffb86c' },
            { label: 'Paths blocked', value: 4, color: '#95ffa4' }
          ]
        }
      },
      {
        title: 'The intrusion detection system',
        body: 'An IDS watches the traffic for the signatures of known attacks and for the anomalies that do not fit the pattern. The signature rules are cheap to write and easy to evade. The anomaly rules catch what nobody has written a rule for yet, and they are the ones that need tuning, because an anomaly rule that is never right is turned off.',
        code: 'suricata -S ids.rules -l /var/log/suricata\n\n# a signature\nalert tcp any any -> any 445 (msg:"SMB write file"; \\\n  content:"|ff 53 00 2f|"; sid:2027001;)'
      },
      {
        title: 'The modern protocols',
        body: 'The protocols that are old are the ones with the known breaks, and the configuration that matters is the minimum version. TLS 1.0 and 1.1 are deprecated; TLS 1.2 and 1.3 are current. On the cipher side, the suites that do not authenticate are the ones to remove, because they protect the confidentiality of the data but not its integrity.',
        code: 'minVersion: "1.2"\nciphersuites:\n  - TLS_AES_256_GCM_SHA384\n  - TLS_AES_128_GCM_SHA256\n  - TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384'
      },
      {
        title: 'The DNS layer',
        body: 'A resolver that refuses to answer for the domains on the known-malicious list stops a good deal of the traffic before it starts. It is a low-value control that catches a lot, and it is best combined with the others rather than trusted alone. The other DNS control is the resolver configuration in the office, which decides which internal names resolve where.',
        code: '# dnsmasq\naddn-hosts=/etc/dnsmasq.d/malware.lists\nserver=1.1.1.1\n\n# and the split resolver for the internal names'
      },
      {
        title: 'The bastion and the tunnel',
        body: 'The bastion is the host that is allowed to reach the servers, and everything else reaches the servers through it. That means one thing to log, one thing to patch and one thing to watch. The site-to-site VPN does the same thing across sites, joining the office network to the data centre network so the addresses are routable between them.',
        code: 'ssh -J bastion.example.com app-01\n\n# and the tunnel\nipsec status\nip xfrm state'
      },
      {
        title: 'Seeing the traffic',
        body: 'The flow record is the cheapest useful thing you can collect: who talked to whom, on which port, for how long, and how many bytes. It cannot see inside the traffic, which is why it complements the IDS rather than replacing it. Its value is in the baseline: the record that is normal until it is not.',
        code: 'def top_talkers(records):\n    totals = {}\n    for r in records:\n        totals[r["src"]] = totals.get(r["src"], 0) + r["bytes"]\n    return sorted(totals.items(), key=lambda kv: -kv[1])[:10]'
      }
    ],
    exam: 'Write the firewall rules with a default-deny posture, describe the four segments and what each one may reach, write the TLS policy with the minimum version, write the IDS signature, the DNS blocklist line and the bastion command, and write the function that finds the top talkers from the flow records.',
    outcome: 'You can lay out a network that keeps its parts apart, open only the ports the traffic needs, and see what is actually crossing it.'
  },
  'Security · Endpoint': {
    goal: 'Harden the machine, protect the data on it, and keep it patched.',
    material: [
      {
        title: 'The host firewall',
        body: 'The host firewall is the last line, and it is the one that is still there when the network control was misconfigured. The default is to deny the inbound traffic and to allow the outbound, because a server rarely needs to accept a connection from anywhere and almost always needs to fetch things.',
        code: 'ufw default deny incoming\nufw default allow outgoing\nufw allow 22/tcp\nufw allow 443/tcp\nufw enable',
        chart: {
          kind: 'bar',
          title: 'Where the host firewall sits',
          caption: 'It is the last control before a host that has already been reached.',
          data: [
            { label: 'Network firewall', value: 1, color: '#65b2ff' },
            { label: 'Host firewall', value: 1, color: '#b9a6ff' },
            { label: 'Application control', value: 1, color: '#ffb86c' }
          ]
        }
      },
      {
        title: 'The disk encryption',
        body: 'Encryption at rest protects the data when the disk is stolen or the machine is disposed of badly, and it is the control that stops a decommissioned laptop from being a data breach. Full-disk encryption is transparent; per-volume encryption is for the volumes that leave the machine.',
        code: 'lsblk --output NAME,TYPE,FSTYPE,MOUNTPOINT\n\n# and the volume that is not encrypted\nNAME   TYPE  FSTYPE      MOUNTPOINT\nsda    disk  crypto_LUKS\n└─sda1 part  ext4        /\nsdb    disk             <- no filesystem means no encryption',
        chart: {
          kind: 'bar',
          title: 'What encryption at rest does and does not cover',
          caption: 'It protects a stolen disk; it does nothing once the machine is running and unlocked.',
          data: [
            { label: 'A stolen disk — protected', value: 1, color: '#95ffa4' },
            { label: 'A running unlocked machine — protected', value: 0, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The permissions',
        body: 'The permission bits are three sets of three bits: the owner, the group and the others. A private key needs to be readable only by its owner, and the check is the first thing to run on a machine you have been given. The permissions on a secret file are the difference between a key and a published key.',
        code: 'chmod 600 id_rsa     # owner read and write only\nchmod 700 ~/.ssh        # and the directory itself\n\n# and the check\nls -l id_rsa\n-rw------- 1 deploy deploy 1649 Sep 12 10:02 id_rsa'
      },
      {
        title: 'The patch',
        body: 'A machine that is behind on its patches is the usual way in, because the vulnerability is public and the exploit is a script. The unpatched list is the first thing to read, and it is also the thing to measure: the number of days between a patch being released and applied is a number a team can improve and a manager can ask about.',
        code: '# what is waiting\napt list --upgradable\n\n# and how long it has been waiting\napt-get -s upgrade | grep "^Inst"',
        chart: {
          kind: 'bar',
          title: 'Why the deadline is set by risk',
          caption: 'An internet-facing flaw with a known exploit does not wait for the monthly window.',
          data: [
            { label: 'Days to patch an internet-facing flaw', value: 7, color: '#f92672' },
            { label: 'Days to patch an internal flaw', value: 90, color: '#65b2ff' }
          ]
        }
      },
      {
        title: 'The agent that stopped',
        body: 'An endpoint agent that stops reporting is usually an agent that was stopped, either by an attacker or by a mistake. The check is simple and worth automating: a host that has not reported within the interval it promises is an alert, not a statistic. The same check catches the agent that is installed but whose service was never started.',
        code: 'def stale_agents(heartbeats, threshold_minutes):\n    stale = []\n    for host, last in heartbeats.items():\n        if (now() - last).total_seconds() / 60 > threshold_minutes:\n            stale.append(host)\n    return stale'
      },
      {
        title: 'The classification',
        body: 'Classification is what decides how the data is protected: who may read it, where it may be stored, whether it may be copied out and how long it is kept. The categories are public, internal, confidential and restricted, and the controls follow the category. Getting the classification right is what makes the rest of the controls possible, and a dataset nobody has classified cannot be protected deliberately.',
        code: 'public      published, no restriction\ninternal    the organisation\'s own working data\nconfidential limited to a named group, harmful if disclosed\nrestricted  regulated or personal data, regulated handling'
      },
      {
        title: 'The loss prevention rule',
        body: 'Loss prevention looks inside the traffic and the storage for the patterns of the data that must not leave. A card number, a national id and an API key each have a pattern, and the rule says what to do when the pattern appears — block it, quarantine it, or raise an alert. The rules only work if the classification tells them what to look for.',
        code: 'rules:\n  - name: credit_card\n    pattern: "\\\\b\\\\d{13,19}\\\\b"\n    action: block\n    severity: high\n  - name: api_key\n    pattern: "sk-[A-Za-z0-9]{32}"\n    action: quarantine'
      },
      {
        title: 'The backup that is tested',
        body: 'A backup is a copy, and a copy is only useful if it can be restored. The restore test is a scheduled event that restores a backup into a scratch instance and compares the result, because the failure modes are the ones nobody thinks of: the credentials expired, the schema moved on, the disk was full when the backup ran, and the file was written but not flushed.',
        code: 'pg_restore -v -d analytics nightly.dump\n\n# and the check\nSELECT count(*) FROM events;   -- compare with the source'
      },
      {
        title: 'Destroying the key material',
        body: 'When a drive is retired, the data on it has to be unrecoverable, and a normal delete does not do that — the file is removed from the directory and the bytes stay on the disk. Overwriting the file and then removing it is the answer for a spinning disk; for an SSD, the wear levelling means the overwrite does not land where you think, and the drive has to be cryptographically erased.',
        code: 'shred -n 3 -z disk.key\n\n# and on an SSD, the drive has to be erased rather than overwritten'
      }
    ],
    exam: 'Turn on the host firewall with a default-deny posture, check which volumes are encrypted, fix the permissions on the private key, list the patches that are waiting, find the endpoint agents that stopped reporting, write the loss prevention rule for the card number and prove the nightly backup restores.',
    outcome: 'You can harden a machine, check that the hardening is still in place, and know that the data on it is recoverable when it should be and gone when it should be.'
  },
  'Security · Response': {
    goal: 'Run the incident: contain it, prove it, remove the cause and bring the service back.',
    material: [
      {
        title: 'The shape of an incident',
        body: 'An incident has phases and they are not optional. Preparation is the controls and the playbooks. Detection is the alert. Containment stops the spread without destroying the evidence. Eradication removes the route in. Recovery brings the service back and watches it. Lessons learned changes the preparation. Skipping a phase is how a contained incident becomes a breach that is reported.',
        code: 'preparation  the controls, the backups, the playbooks\ndetection     the alert that fires\ncontainment   stop the spread, keep the evidence\neradication   remove the route in\nrecovery      restore and watch\nlessons       change the preparation',
        chart: {
          kind: 'bar',
          title: 'The phases in order',
          caption: 'Preparation comes first, because it is what makes the rest possible.',
          data: [
            { label: 'Preparation', value: 1, color: '#65b2ff' },
            { label: 'Detection and analysis', value: 2, color: '#b9a6ff' },
            { label: 'Containment', value: 3, color: '#ffb86c' },
            { label: 'Eradication', value: 4, color: '#f92672' },
            { label: 'Recovery', value: 5, color: '#95ffa4' },
            { label: 'Lessons learned', value: 6, color: '#63f2f1' }
          ]
        }
      },
      {
        title: 'Contain before you investigate',
        body: 'The instinct after an alert is to look. The instinct after an alert should be to stop the bleeding first, because the investigation can take hours and the attacker is still in. Containment has to be reversible, and it has to be recorded, because the containment is itself evidence of what was happening.',
        code: 'def contain(affected_hosts, actions):\n    steps = []\n    for host in affected_hosts:\n        steps.append({"host": host, "action": "isolate"})\n        steps.append({"host": host, "action": "snapshot"})\n    return steps\n\n# isolate first, then look'
      },
      {
        title: 'The evidence',
        body: 'The evidence is the volatile part: memory holds the running process, the network holds the connections, and both are gone when the machine is rebooted or the session ends. The order of collection matters because each step changes the state. Memory first, because it holds the process; the disk second; and the logs from the network third, because they live somewhere else.',
        code: 'avml memory.dmp            # memory first\nsha256sum disk.img disk.sha256   # then hash it\n\n# and the hash is what proves it did not change afterwards',
        chart: {
          kind: 'bar',
          title: 'What is destroyed by a reboot',
          caption: 'A power-off takes the process list, the connections and the memory with it.',
          data: [
            { label: 'Survives a reboot', value: 1, color: '#95ffa4' },
            { label: 'Lost on a reboot', value: 3, color: '#f92672' }
          ]
        }
      },
      {
        title: 'The timeline',
        body: 'One log tells you one moment. The incident is in the timeline: the first sign, the entry, the persistence, the actions and the exit, put in order and correlated across the systems. Building it from several sources is what turns a pile of alerts into a story, and the story is what tells you what to fix.',
        code: 'def build_timeline(events):\n    return sorted(events, key=lambda e: e["timestamp"])\n\n# then look for the gaps: a gap is where the attacker was quiet'
      },
      {
        title: 'Eradicate the cause',
        body: 'Removing the intruder is not the same as removing the route in. The process is killed, the account is disabled, the key is revoked — and the vulnerability that let them in is still there, so they come back. The remediation closes the hole, and it is the part of the incident that is worth the most afterwards.',
        code: 'def eradicate(root_cause, remediation):\n    return {\n        "root_cause": root_cause,\n        "actions": remediation,\n        "verify": "the same technique fails against the fixed system"\n    }'
      },
      {
        title: 'Recovery and the watch',
        body: 'The recovery restores the service, and the recovery is not finished when the service is back. It is finished when the system has been watched for long enough to be reasonably sure the attacker is not coming back. Coming back is common, because the persistence that was missed is usually still there, and the incident repeats a few days later in a different form.',
        code: 'def recovery_plan(services, monitoring_days):\n    return {\n        "restore": services,\n        "monitor_for_days": monitoring_days,\n        "watch_for": ["re-authentication from new addresses", "new accounts", "outbound traffic"]\n    }'
      },
      {
        title: 'The logging that makes the investigation possible',
        body: 'An incident that cannot be investigated is an incident that cannot be closed. The logs have to be in a place the attacker cannot reach — off the machine, with a retention long enough to cover the discovery delay, which is measured in weeks more often than anyone expects. The retention is a cost, and it is cheaper than the incident it is there to answer.',
        code: 'retentionInDays: 365\nstorageClass: archive\n\n# and the logs go to the account, not to the host'
      },
      {
        title: 'The evidence the auditor wants',
        body: 'An audit asks for evidence, not for assurance. "We have a policy" is an assurance; "here is the report from the last quarter showing every privileged account reviewed and every exception closed" is evidence. The distinction is the difference between a control that exists and a control that operates, and only the second one can be evidenced.',
        code: 'def control_evidence(control, period, records):\n    return {\n        "control": control,\n        "period": period,\n        "records": records,\n        "exceptions": [r for r in records if not r["compliant"]]\n    }'
      },
      {
        title: 'The findings that will not get fixed',
        body: 'A vulnerability scanner reports thousands of findings and a team can fix three. The findings that get fixed are the ones that are exposed and severe; the ones that stay are the internal ones on systems nobody can reach. Sorting by exploitability rather than by raw severity is what makes the list actionable, and it is what stops the report being read once and filed.',
        code: 'def prioritise(findings):\n    def score(f):\n        return f["severity"] * (2 if f["exposed"] else 1)\n    return sorted(findings, key=score, reverse=True)'
      },
      {
        title: 'The baseline',
        body: 'A baseline is the list of settings that must hold on every machine. Checking it is a script, and the script is the control: it runs on every machine on a schedule and reports the ones that have drifted. The list of settings that matter is short — the accounts, the services, the logging, the firewall, the patch level, the permissions — and it should be short, because a long baseline is a baseline nobody reads.',
        code: 'def check_baseline(settings, baseline):\n    drift = []\n    for key, expected in baseline.items():\n        if settings.get(key) != expected:\n            drift.append({"setting": key, "expected": expected, "actual": settings.get(key)})\n    return drift',
        chart: {
          kind: 'bar',
          title: 'How much of the traffic is normal',
          caption: 'A baseline of ordinary behaviour is what makes an unusual use of an ordinary tool visible.',
          data: [
            { label: 'Baseline events per day', value: 100, color: '#65b2ff' },
            { label: 'Events on a quiet day', value: 20, color: '#95ffa4' },
            { label: 'Events on the day of the incident', value: 100, color: '#f92672' }
          ]
        }
      }
    ],
    exam: 'Build the timeline from the events, write the containment that isolates the affected hosts, collect the memory and hash it, write the eradication that closes the root cause, write the recovery plan with the monitoring window, set the log retention, and write the baseline check.',
    outcome: 'You can run an incident from the first alert to the lesson learned, and produce the evidence an auditor will ask for.'
  }
};
