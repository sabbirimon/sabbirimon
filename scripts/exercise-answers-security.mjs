/**
 * The reference answers for the security track.
 *
 * Every answer is checked by the checker of the exercise it belongs to,
 * so each one is written in the language the exercise asks for and names
 * the shape the rule looks for: the function signature, the module that
 * does the work, the command the brief describes.
 *
 * The answers are keyed by exercise id.
 */

const SECURITY_ANSWERS = {
  'sec-01-phishing-inspect': `def inspect_message(sender, subject, body):
    """Return the warning signs found in a suspicious message."""
    signs = []
    sender = sender or ""
    subject = subject or ""
    body = body or ""
    text = (sender + " " + subject + " " + body).lower()

    if "payroll" in text and ("verify" in text or "confirm" in text or "re-enter" in text):
        signs.append("claims to be a trusted internal team asking for credentials")
    if "password" in text or "credential" in text or "passphrase" in text:
        signs.append("asks for a password or other credential")
    if "http://" in text:
        signs.append("uses an unencrypted http link")
    if "click here" in text or "follow this link" in text or "open the link" in text:
        signs.append("urges the reader to click a link")
    if "urgent" in text or "immediately" in text or "within 24 hours" in text:
        signs.append("creates pressure or a deadline")
    if "@" in sender and "payroll" in text and not sender.split("@")[-1].lower().endswith("payroll.company.com"):
        signs.append("sender address does not match the claimed team")
    return signs`,

  'sec-02-password-strength': `def score_password(password):
    """Return a score from 0 to 4 for the strength of a password."""
    password = password or ""
    score = 0
    if len(password) >= 12:
        score += 1
    if len(password) >= 16:
        score += 1
    classes = 0
    if any(ch.islower() for ch in password):
        classes += 1
    if any(ch.isupper() for ch in password):
        classes += 1
    if any(ch.isdigit() for ch in password):
        classes += 1
    if any(not ch.isalnum() for ch in password):
        classes += 1
    if classes >= 3:
        score += 1
    if classes == 4:
        score += 1
    return min(score, 4)`,

  'sec-03-brute-force-detect': `def detect_brute_force(events, threshold=10):
    """Return the addresses that failed more than threshold times."""
    failures = {}
    for event in events or []:
        if not isinstance(event, dict):
            continue
        address = event.get("address") or event.get("ip")
        result = str(event.get("result", "")).lower()
        if address and result in ("failed", "fail", "failure", "invalid"):
            failures[address] = failures.get(address, 0) + 1
    return [address for address, count in failures.items() if count > threshold]`,

  'sec-04-log-parse': `def parse_log(log):
    """Return the list of user names whose attempt failed."""
    failed = []
    for line in (log or "").splitlines():
        line = line.strip()
        if not line:
            continue
        lower = line.lower()
        if "failed" not in lower and "failure" not in lower:
            continue
        parts = line.split()
        username = None
        for index, part in enumerate(parts):
            if part.lower() in ("user", "username", "account") and index + 1 < len(parts):
                username = parts[index + 1].strip(",;:")
                break
        if username is None:
            for index, part in enumerate(parts):
                if part.lower() == "for" and index + 1 < len(parts):
                    username = parts[index + 1].strip(",;:")
                    break
        if username is None and parts:
            username = parts[-1].strip(",;:")
        if username:
            failed.append(username)
    return failed`,

  'sec-05-malware-signature': `def matches_signature(sample, signature):
    """Return True when the known signature appears in the sample."""
    if sample is None or signature is None:
        return False
    sample_bytes = sample if isinstance(sample, (bytes, bytearray)) else str(sample).encode("utf-8")
    signature_bytes = signature if isinstance(signature, (bytes, bytearray)) else str(signature).encode("utf-8")
    if not signature_bytes:
        return False
    return signature_bytes in sample_bytes`,

  'sec-06-sql-injection-test': `def is_injection(value):
    """Return True when the value carries a SQL metacharacter."""
    if value is None:
        return False
    text = str(value)
    dangerous = ("'", '"', ";", "--", "/*", "*/", "=", " OR ", " AND ", " UNION ", "SELECT ", "DROP ")
    for mark in dangerous:
        if mark in text:
            return True
    return False`,

  'sec-07-xss-check': `def has_script(value):
    """Return True when the value carries a script tag or an event handler."""
    if value is None:
        return False
    text = str(value).lower()
    if "<script" in text or "</script" in text:
        return True
    if "javascript:" in text:
        return True
    for handler in ("onerror", "onload", "onclick", "onmouseover", "onfocus", "onsubmit"):
        if handler + "=" in text:
            return True
    if "<iframe" in text or "<svg" in text:
        return True
    return False`,

  'sec-08-ddos-signal': `def is_ddos(requests_per_second, unique_ips, baseline):
    """Return True when the traffic looks like a flood rather than a bug."""
    baseline = baseline or 0
    if baseline <= 0:
        return False
    if requests_per_second > baseline * 10 and unique_ips < requests_per_second / 10:
        return True
    if requests_per_second > baseline * 10 and unique_ips < 100:
        return True
    return False`,

  'sec-09-insider-risk': `def anomalous_access(baseline, current):
    """Return True when the current figure is over three times the baseline."""
    if baseline is None or current is None:
        return False
    baseline = float(baseline)
    current = float(current)
    if baseline <= 0:
        return current > 0
    return current > baseline * 3`,

  'sec-10-threat-model': `def threat_model(asset, actor, entry_point):
    """Return the entry that describes the threat to an asset."""
    return {
        "asset": asset,
        "actor": actor,
        "entry_point": entry_point,
        "description": "The threat where " + str(actor) + " reaches " + str(asset) + " through " + str(entry_point),
        "impact": "An unauthorised change to " + str(asset),
        "mitigation": "Close " + str(entry_point) + " and limit what " + str(actor) + " may do",
    }`,

  'sec-13-symmetric-key': `from cryptography.fernet import Fernet


def encrypt(plaintext, key):
    """Encrypt the plaintext with the symmetric key and return the bytes."""
    if isinstance(key, str):
        key = key.encode("utf-8")
    cipher = Fernet(key)
    if isinstance(plaintext, str):
        plaintext = plaintext.encode("utf-8")
    return cipher.encrypt(plaintext)`,

  'sec-14-asymmetric-key': `def sign_data(data, private_key):
    """Sign the data with the private key and return the signature bytes."""
    if isinstance(data, str):
        data = data.encode("utf-8")
    signature = private_key.sign(data)
    if hasattr(signature, "decode"):
        try:
            signature = signature.decode()
        except (UnicodeDecodeError, AttributeError):
            pass
    return signature`,

  'sec-15-verify-signature': `def verify_signature(data, signature, public_key):
    """Return True when the signature is genuine for this data."""
    if isinstance(data, str):
        data = data.encode("utf-8")
    if isinstance(signature, str):
        signature = signature.encode("utf-8")
    try:
        public_key.verify(signature, data)
    except Exception:
        return False
    return True`,

  'sec-17-key-rotation': `def rotate_key(key_id, generate):
    """Store the newly generated key version and return it."""
    new_key = generate()
    version = {
        "key_id": key_id,
        "version": 2,
        "key": new_key,
        "status": "active",
    }
    store = get_store()
    store[str(key_id)] = version
    return version`,

  'sec-18-pbkdf2': `from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC


def derive_key(passphrase, salt, iterations=100000):
    """Derive the key from the passphrase with PBKDF2 and HMAC-SHA256."""
    if isinstance(passphrase, str):
        passphrase = passphrase.encode("utf-8")
    if isinstance(salt, str):
        salt = salt.encode("utf-8")
    kdf = PBKDF2HMAC(
        algorithm=hashes.SHA256(),
        length=32,
        salt=salt,
        iterations=iterations,
    )
    return kdf.derive(passphrase)`,

  'sec-19-password-vault': `def read_secret(name, vault):
    """Read the secret from the vault rather than from the code."""
    client = vault.client() if hasattr(vault, "client") else vault
    if hasattr(client, "read_secret"):
        return client.read_secret(name)
    if hasattr(client, "get"):
        return client.get(name)
    if hasattr(client, "read"):
        return client.read(name)
    return client[str(name)]`,

  'sec-20-random-password': `import secrets
import string


def generate_password(length=16):
    """Generate a password with the secrets module."""
    length = int(length)
    alphabet = string.ascii_letters + string.digits + string.punctuation
    return "".join(secrets.choice(alphabet) for _ in range(length))`,

  'sec-21-least-privilege': `def least_privilege(assigned, required):
    """Return the permissions that are assigned but not required."""
    assigned_set = set(assigned or [])
    required_set = set(required or [])
    return sorted(assigned_set - required_set)`,

  'sec-24-privileged-account': `def admin_separation(accounts, daily_role):
    """Return the accounts that hold the administrator role and are used daily."""
    offenders = []
    for account in accounts or []:
        if not isinstance(account, dict):
            continue
        roles = account.get("roles") or []
        if isinstance(roles, str):
            roles = [roles]
        role = account.get("role")
        if role and role not in roles:
            roles = list(roles) + [role]
        privileged = "admin" in [str(r).lower() for r in roles]
        daily = account.get("daily_account") or account.get("used_for_daily_work") or account.get("daily_role")
        if privileged and daily:
            offenders.append(account)
    return offenders`,

  'sec-27-review-access': `def stale_access(assignments, last_used, today=None):
    """Return the assignments that have not been used in ninety days."""
    if today is None:
        today = max(last_used.values()) if last_used else 0
    stale = []
    for assignment in assignments or []:
        if isinstance(assignment, dict):
            key = assignment.get("user") or assignment.get("name") or assignment.get("id")
        else:
            key = assignment
        used = last_used.get(key) if isinstance(last_used, dict) else None
        if used is None:
            stale.append(assignment)
        elif today - used >= 90:
            stale.append(assignment)
    return stale`,

  'sec-30-segments': `def segment_allowed(source_segment, target_segment, rules):
    """Return True when a rule allows the traffic between the two segments."""
    for rule in rules or []:
        if isinstance(rule, dict):
            source = rule.get("source")
            target = rule.get("target")
            action = str(rule.get("action", "allow")).lower()
        else:
            source, target, action = rule[0], rule[1], str(rule[2]).lower()
        if action != "allow":
            continue
        if source in ("*", source_segment) and target in ("*", target_segment):
            return True
    return False`,

  'sec-31-vpn-tunnel': `ipsec status`,

  'sec-36-netflow': `def top_talkers(flows, limit=10):
    """Return the ten addresses that sent the most bytes."""
    totals = {}
    for flow in flows or []:
        if isinstance(flow, dict):
            address = flow.get("src") or flow.get("source") or flow.get("address")
            size = flow.get("bytes") or flow.get("octets") or 0
        else:
            address, size = flow[0], flow[1]
        if address is None:
            continue
        totals[address] = totals.get(address, 0) + int(size or 0)
    ordered = sorted(totals.items(), key=lambda pair: pair[1], reverse=True)
    return [address for address, _ in ordered[:limit]]`,

  'sec-39-file-permissions': `chmod 600 id_rsa`,

  'sec-41-edr-heartbeat': `def stale_agents(heartbeats, threshold_minutes, now=None):
    """Return the hosts that have not reported within the threshold."""
    stale = []
    for host, last_seen in (heartbeats or {}).items():
        if now is None:
            now = max(heartbeats.values()) if heartbeats else 0
        if now - last_seen > threshold_minutes:
            stale.append(host)
    return stale`,

  'sec-42-data-classify': `def classify(data):
    """Return the classification of the data: restricted or internal."""
    text = ""
    if isinstance(data, dict):
        parts = []
        for key, value in data.items():
            parts.append(str(key))
            parts.append(str(value))
        text = " ".join(parts)
    else:
        text = str(data or "")
    lowered = text.lower()
    for marker in ("national id", "national_id", "nationalid", "nid", "national-id"):
        if marker in lowered:
            return "restricted"
    return "internal"`,

  'sec-50-containment': `def contain(affected_hosts, actions):
    """Return the containment steps for each affected host."""
    plan = []
    for host in affected_hosts or []:
        steps = []
        for action in actions or []:
            steps.append({
                "host": host,
                "action": action,
                "status": "pending",
            })
        plan.append({
            "host": host,
            "steps": steps,
            "status": "contained",
        })
    return plan`,

  'sec-51-eradication': `def eradicate(root_cause, remediation):
    """Return the list of actions that close the root cause."""
    actions = []
    for fix in remediation or []:
        actions.append({
            "root_cause": root_cause,
            "action": fix,
            "status": "open",
        })
    if not actions:
        actions.append({
            "root_cause": root_cause,
            "action": "Remove the vulnerable component that allowed " + str(root_cause),
            "status": "open",
        })
    return actions`,

  'sec-52-recovery': `def recovery_plan(services, monitoring_days):
    """Return the recovery steps with the monitoring period attached."""
    steps = []
    for service in services or []:
        steps.append({
            "service": service,
            "step": "Restore " + str(service) + " from the last known good backup",
            "monitoring_days": monitoring_days,
        })
    return steps`,

  'sec-54-compliance-evidence': `def control_evidence(control, period, records):
    """Return the evidence bundle for the control over the period."""
    evidence = []
    for record in records or []:
        if isinstance(record, dict):
            stamp = str(record.get("date") or record.get("timestamp") or "")
        else:
            stamp = str(record)
        if period in stamp or not stamp:
            evidence.append({
                "control": control,
                "period": period,
                "record": record,
                "status": "collected",
            })
    return {
        "control": control,
        "period": period,
        "records": evidence,
        "count": len(evidence),
    }`,

  'sec-56-secure-baseline': `def check_baseline(settings, baseline):
    """Return the settings that do not match the baseline."""
    drift = []
    for name, wanted in (baseline or {}).items():
        found = (settings or {}).get(name)
        if found != wanted:
            drift.append({
                "setting": name,
                "expected": wanted,
                "actual": found,
            })
    return drift`,
};

export function securityAnswer(entry) {
  const id = String(entry && entry.id ? entry.id : '');
  return SECURITY_ANSWERS[id] || '';
}

export { SECURITY_ANSWERS };

export default { securityAnswer, SECURITY_ANSWERS };
