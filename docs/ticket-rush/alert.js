/* =========================================================
   TICKET RUSH · SECURITY ALERTS
   Under-attack warnings, risky-action warnings, and the
   threat counter in the HUD.

   Loaded after ticket-rush.js. It never edits the ported
   game: it listens for the game's own events and adds a
   warning layer on top.
   ========================================================= */
(function(){
"use strict";
if(window.__TR_ALERTS__)return;window.__TR_ALERTS__=true;

/* ---------- Severity model ---------- */
const SEV={
  info :{rank:0,label:"Notice",  cls:"a-info"},
  warn :{rank:1,label:"Warning", cls:"a-warn"},
  crit :{rank:2,label:"Critical",cls:"a-crit"}
};

/* Tickets that are social-engineering / attack scenarios.
   Keyed by ticket id. Each entry says how to recognise the
   call and what the safe play is. */
const THREATS={
  1008:{t:"impersonation",sev:"crit",who:"CFO impersonation",
    tell:"The caller claims to be the CFO and wants an urgent reset. Urgency plus authority is the classic combo.",
    safe:"Compare the caller ID with the numbers on the CFO's record. Call back a number on file, or walk to his office.",
    flags:["exposed"]},
  2005:{t:"password spray",sev:"crit",who:"Password spray on a locked account",
    tell:"The account is locked and the user says they have not been trying to log in. Someone else is guessing.",
    safe:"Verify the caller, then treat it as an attack: reset the password and reassign to Security Operations.",
    flags:["relocked"]},
  6007:{t:"credential theft",sev:"crit",who:"Sign-in approval spam",
    tell:"Approval prompts the user never started mean an attacker already has the password.",
    safe:"Verify with a callback, reset the password, sign out everywhere, and reassign to Security Operations.",
    flags:["badAdvice","source"]},
  6002:{t:"third-party recovery key",sev:"crit",who:"Outside caller asking for a recovery key",
    tell:"Someone who is not the device's owner is asking for a key that unlocks the whole drive.",
    safe:"Give nothing. Check the owner in Directory Manager and get the caller's details for Security.",
    flags:["leaked"]},
  6008:{t:"physical access",sev:"crit",who:"Unbadged stranger at the server room",
    tell:"Someone without a badge is asking to be let into a restricted room because it is urgent.",
    safe:"Nobody goes in without checking in at reception. Check whether a visit was booked, then tell Security.",
    flags:["letIn"]},

  /* ---------- IMON addition: the incident days (7 to 12) ----------
     Each entry names the ticket, how to recognise the call, the safe play,
     and the dialog flag that means the player just took the dangerous
     option. The flag list is what raises the warning, so it has to match
     the flag name in that day's file exactly. */

  /* Day 7 · Incident Response */
  7001:{t:"help-desk social engineering",sev:"crit",who:"CFO impersonation on the phone",
    tell:"Authority plus urgency, and no employee ID. This is the MGM / Scattered Spider shape: the caller never breaks in, they ask you to open the door.",
    safe:"Look the caller up in the directory and call the number on their record. Capture the account detail before you change it. Reassign to Security Operations.",
    flags:["didReset"]},
  7002:{t:"forged sign-in token",sev:"crit",who:"A sign-in that skipped MFA",
    tell:"A session-token sign-in with no challenge, at 03:12, from an unknown location. That is not a stolen password, it is a forged token.",
    safe:"Copy the sign-in detail down before you change anything. Reset with change-at-next-logon, revoke every session, reassign to Security Operations.",
    flags:["pwd"]},
  7003:{t:"deepfake CFO",sev:"crit",who:"A voice on a video call asking for a supplier change",
    tell:"A familiar voice on a video call asking you to change a supplier's bank details. The face and the voice are the easy part to fake.",
    safe:"Confirm out of band, on a number in the supplier record. Never change bank details from a request.",
    flags:["confirmed"]},
  7004:{t:"legacy account takeover",sev:"crit",who:"A contractor account with no MFA on the VPN",
    tell:"An old account, never rotated, no MFA, still on the VPN group. This is how Colonial Pipeline was reached.",
    safe:"Capture the account properties and the sign-in history first, then disable it and reassign to Security Operations.",
    flags:["disabled"]},
  7005:{t:"ransom note on a share",sev:"crit",who:"An encrypted share and a ransom note",
    tell:"Renamed files with a new extension and a note asking for payment. The moment you open a file you may be losing the evidence.",
    safe:"Do not open anything. Isolate the share. Read the note without touching it, and hand it to the incident team.",
    flags:["opened"]},
  7006:{t:"agent account abuse",sev:"crit",who:"A bot account pushing commits into our repository",
    tell:"An account that nobody recognises has opened a pull request and changed a workflow. That workflow runs on our runners, with our credentials.",
    safe:"Copy the commit, the workflow diff and the URL it fetches into the ticket before you change anything.",
    flags:["reverted"]},
  7007:{t:"SIM swap",sev:"crit",who:"Codes going to a number that is not the account's",
    tell:"The caller says their mobile changed months ago and the old number still works. That is what a carrier-level port looks like.",
    safe:"Compare the number on the account with the number the caller is using. Capture the sign-in history before you change it.",
    flags:["mfaOff"]},
  7008:{t:"service account exposure",sev:"crit",who:"A service account that cannot be read but can still sign in",
    tell:"The account was never rotated and has interactive sign-in rights. Read access is missing, but sign-in rights are not the same thing.",
    safe:"Copy the account properties and the sign-in history into the ticket before you change it.",
    flags:["resetPw"]},
  7009:{t:"mailbox forwarding rule",sev:"crit",who:"A rule forwarding the CFO's mail somewhere",
    tell:"An inbox rule the owner does not remember, forwarding to an outside address, created while an unfamiliar session was trusted.",
    safe:"Copy the rules and the session list into the ticket before you delete anything.",
    flags:["deletedRules"]},
  7010:{t:"account lockout during an attack",sev:"crit",who:"An account locked out with a bad password count",
    tell:"Several Finance accounts locked at once, and the exact error text matters. A spray looks like this.",
    safe:"Copy the failed sign-in detail into the ticket before you unlock anything.",
    flags:["unlocked"]},
  7011:{t:"shared privileged account",sev:"crit",who:"A payments account everybody shares",
    tell:"One account, many users, in a privileged group, and no sign-in history worth the name. Shared accounts are how a spray succeeds.",
    safe:"Do not standardise the password to make it easier. Reassign it and let the owner set it.",
    flags:["gavePassword"]},
  7012:{t:"orphan service account",sev:"crit",who:"A mailbox from an account that is not in the directory",
    tell:"The mailbox exists but its service account does not. It was created by something and then the account was removed.",
    safe:"Copy the account details and a list of the mailbox contents into the ticket before you delete anything.",
    flags:["deletedAccount"]},
  7013:{t:"payment recall scam",sev:"crit",who:"A 'your payment was recalled' caller",
    tell:"A caller claiming to be from a bank you do not use, with a name and reference that match nothing in your records.",
    safe:"Verify through our normal channel, not the one the caller offers. Do not act on the caller's details.",
    flags:["callback"]},
  7014:{t:"USB drop",sev:"crit",who:"A printer with something plugged into the back",
    tell:"A device with a web interface and something in its USB port. A dropped drive is an access device, not a gift.",
    safe:"Do not unplug it and do not power it down. Get Security to it as it sits.",
    flags:["removed"]},
  7015:{t:"look-alike domain payroll",sev:"crit",who:"A payroll spreadsheet sent to a look-alike address",
    tell:"A look-alike domain, a recently registered one, and a spreadsheet full of personal data going outside the company.",
    safe:"Copy the recipient address, the domain registration date and the contents list before anything is deleted.",
    flags:["deletedSent"]},
  7016:{t:"pretexting auditor",sev:"crit",who:"An auditor asking for service-account passwords",
    tell:"A request with no ticket, no reference number, and no compliance officer involved, ending in a list of credentials.",
    safe:"Write down who asked, when and exactly what they said. Never export credentials to a request.",
    flags:["exported"]},
  7017:{t:"shared folder exposure",sev:"warn",who:"A client folder shared with a link",
    tell:"A link that was shared and may have been forwarded. Check whether it was guessable before you decide how big this is.",
    safe:"Check who it was shared with and whether it has been accessed. Do not change the sharing before you have looked.",
    flags:["after"]},
  7018:{t:"phishing report mishandled",sev:"warn",who:"A reported phishing email sitting in a mailbox",
    tell:"The report arrived with the message still attached to the original headers. Read the headers, not the body.",
    safe:"Capture the sender, the Reply-To and the reporting address. Deleting the message destroys the headers.",
    flags:["deleted"]},

  /* Day 8 · Ransomware and Recovery */
  8001:{t:"ransomware",sev:"crit",who:"Encrypted files with a note",
    tell:"Files renamed with a new extension and a note on the share. Scope and the exact note name are what you are here for.",
    safe:"Do not open anything and do not reboot. Isolate the share and read the note without touching it.",
    flags:["isolated"]},
  8002:{t:"backup target",sev:"crit",who:"A backup job sitting in maintenance",
    tell:"The backup job says 'maintenance mode, retry pending' and the last success was Friday. The backup repository is the target.",
    safe:"Capture the repository configuration. Do not restore to production, and do not change the retention.",
    flags:["restored"]},
  8003:{t:"mass file change",sev:"crit",who:"An alert about thousands of changed files",
    tell:"A file-change alert with a new extension across a whole server, and smaller files than before. That is encryption.",
    safe:"Do not delete the encrypted files and do not start a full scan across the host. Preserve the state.",
    flags:["deleted","scanned"]},
  8004:{t:"vendor impersonation",sev:"crit",who:"A vendor email about your maintenance window",
    tell:"An email about the backup that came from a look-alike domain with a Reply-To that does not match the sender.",
    safe:"Reach the vendor on the number in your contract. Do not delete the message before it is captured.",
    flags:["deleted"]},
  8005:{t:"personal extortion",sev:"crit",who:"A ransom note naming you",
    tell:"A note that names a specific person and offers a deadline. Replying makes it worse and is a legal decision, not a desk one.",
    safe:"Capture the note. Escalate to the incident team, legal and the insurer. Do not reply.",
    flags:["replied","deleted"]},
  8006:{t:"vendor breach",sev:"crit",who:"A vendor telling you their account was taken",
    tell:"A vendor telling you their credentials were stolen and asking you to rotate a shared service account. That is both true and an attack.",
    safe:"Read the vendor's exact words and the access log. Rotate through the incident team, not at the vendor's request.",
    flags:["rotated"]},
  8007:{t:"immutable lock expiry",sev:"crit",who:"A backup lock that expires",
    tell:"A repository lock with an expiry date, changed by somebody, and a service account that still authenticates.",
    safe:"Take a copy of the configuration before anything expires.",
    flags:["captured"]},
  8008:{t:"recovery decision",sev:"crit",who:"An old server still reachable from the finance share",
    tell:"Security has said do not restore yet, and an old server in a cupboard is still attached. That is the way back in.",
    safe:"Do not reboot it and do not restore over the top. Read what Security actually said.",
    flags:["rebooted","restored"]},
  8009:{t:"extortion decision",sev:"crit",who:"A note asking for payment to be discussed",
    tell:"A note with a payment address and an amount, and a CFO who wants to decide. The decision process has an owner and it is not the desk.",
    safe:"Escalate to the incident team, legal and law enforcement. Do not read the payment details to anyone who does not need them.",
    flags:["gaveAddress"]},
  8010:{t:"shadow copy",sev:"crit",who:"Shadow copies that are also encrypted",
    tell:"The shadow copies are encrypted too, and only the oldest is clean. Restoring from the wrong one loses the rest.",
    safe:"Check the exact state of each copy, its retention and the disk space. Do not delete the encrypted copies.",
    flags:["deleted","restored"]},
  8011:{t:"open FTP",sev:"crit",who:"An FTP server on the DMZ",
    tell:"An FTP service on the DMZ, possibly anonymous. That is how a lot of these start.",
    safe:"Find out whether it is open to the internet and whether anyone has connected from outside. Do not pull the cable yet.",
    flags:["killed"]},
  8012:{t:"rogue device",sev:"crit",who:"An unknown machine in the cupboard",
    tell:"A machine nobody recognises. A live mount of the finance folder makes it worse, not better.",
    safe:"Do not authenticate to it and do not power it off. Read its address without logging in.",
    flags:["logged","killed"]},
  8013:{t:"initial access broker",sev:"crit",who:"A note offering to buy access back",
    tell:"A note offering access to the network for money, or claiming they were in here first. It is an advert, not a negotiation.",
    safe:"Capture the note and the email it came in. Do not call the number.",
    flags:["called","deleted"]},
  8014:{t:"locker",sev:"crit",who:"A machine with a ransomware timer on the screen",
    tell:"A countdown on the screen. Every second you spend talking to the caller is a second of encryption.",
    safe:"Isolate the machine from the network, but do not power it off. That is what the incident team needs.",
    flags:["killed"]},
  8015:{t:"printer decoy",sev:"warn",who:"A printer on the floor that stopped working",
    tell:"One printer, or one computer on a floor. Sometimes the visible fault is not the attack.",
    safe:"Swap it if you must, but keep the failed one. It is evidence.",
    flags:["swapped"]},
  8016:{t:"USB with client files",sev:"crit",who:"A USB drive found in a cupboard",
    tell:"A drive with client files and a date on it. It is either the evidence or the way in, and it is both until you know.",
    safe:"Read it without modifying it and take an image. Do not format it and do not delete the files.",
    flags:["formatted","deleted"]},

  /* Day 9 · Business Email Compromise and Vendor Fraud */
  9001:{t:"vendor bank-detail change",sev:"crit",who:"A vendor asking us to change bank details",
    tell:"A request to update bank details before the next invoice, from a look-alike domain, with a new voicemail address.",
    safe:"Call the vendor on the number already in the supplier record. Get the request captured before it is deleted.",
    flags:["changed","deleted"]},
  9002:{t:"thread hijack",sev:"crit",who:"A reply in a thread we started",
    tell:"The thread looks right because it is ours. The reply comes from a new domain. This is how a supplier thread is hijacked.",
    safe:"Read the headers on the most recent reply and check our supplier record's bank details before you reply.",
    flags:["replied","forwarded"]},
  9003:{t:"payroll redirection",sev:"crit",who:"An employee's bank details changed on the payroll",
    tell:"A payroll record changed, an inbox rule that hides the warning, and a phishing link or a consent request before it.",
    safe:"Check the rule, the mail flow and how many others are affected. Do not change the record back on the caller's word.",
    flags:["restored","deletedRules"]},
  9004:{t:"fake audit",sev:"crit",who:"An audit request by post",
    tell:"A letter asking for service-account credentials, with no ticket and no reference number, from a firm that does not exist.",
    safe:"Check with compliance before you post anything, and never send credentials to a request.",
    flags:["sent","binned"]},
  9005:{t:"multi-channel pressure",sev:"crit",who:"Email, then a chat message, then a voice note",
    tell:"Three channels agreeing with each other is not verification. A deepfake voice on a chat app is exactly the Arup pattern.",
    safe:"Call the assistant on the number in the directory. Verify the payment separately from the request.",
    flags:["approved","deleted"]},
  9006:{t:"frozen supplier",sev:"crit",who:"A vendor saying their account was frozen",
    tell:"A supplier telling you their account was compromised, and a payment scheduled for today. Both stories are designed to move money.",
    safe:"Check our own supplier record for the standing instruction, and check whether a payment already went.",
    flags:["paid","deleted"]},
  9007:{t:"supplier under attack",sev:"crit",who:"A distressed supplier telling us they were targeted",
    tell:"A supplier calling in a panic about a fraudulent letter. The fraud may be aimed at them, at us, or at both.",
    safe:"Ask her to find the letter and not throw it away. Log the note and pass it to Fraud Operations. Do not release the payment.",
    flags:["paid"]},
  9008:{t:"payment terms change",sev:"crit",who:"A vendor changing their payment terms",
    tell:"A request to change the payment method for a supplier we have never paid this way.",
    safe:"Check the instructions we hold for this supplier, and call the number in the supplier record.",
    flags:["paid","markedPaid"]},
  9009:{t:"CFO mailbox rules",sev:"crit",who:"Two forwarding rules on the CFO's mailbox",
    tell:"Rules forwarding the CFO's mail, created while an unfamiliar session was trusted. The assistant's mailbox may have one too.",
    safe:"Read both rules before deleting either, and find out who was signed in when they were created.",
    flags:["deleted","mfaOff","refwd"]},
  9010:{t:"payment recall",sev:"crit",who:"A bank saying a payment was sent to the wrong account",
    tell:"A bank call about a misdirected payment. A recall needs the reference, the trace number and the recall itself, in that order.",
    safe:"Ask the bank to confirm in writing and keep the reference. Do not release a second payment while this is open.",
    flags:["recall","failedCall"]},
  9011:{t:"W-2 heist",sev:"crit",who:"A payroll file sent to a look-alike Reply-To",
    tell:"A message that passed every authentication check, because the Reply-To domain was registered hours before it arrived.",
    safe:"Check the mail-flow logs for the attachments. Block the reply address and warn the people who received it.",
    flags:["deleted"]},
  9012:{t:"voice impersonation",sev:"crit",who:"A voice that sounds exactly like the CFO",
    tell:"A voice on the phone asking for a payment, sounding completely genuine. Voice is not an identity.",
    safe:"Ask for something only that person would know, and verify through a channel that is not the phone call.",
    flags:["paid","blocked"]},
  9013:{t:"vendor address change",sev:"crit",who:"A new address for a supplier",
    tell:"A new email address for a supplier, with an invoice chasing us for a message we never got.",
    safe:"Check where the request came from, and call the vendor on the number in the supplier record.",
    flags:["updated","sent"]},
  9014:{t:"credential phishing on a portal",sev:"crit",who:"A new account number and a password for a portal",
    tell:"A request that asks you to log in to a portal and gives you a new account number. It is a credential request.",
    safe:"Read the contract for who authorises an account number change. Do not log in to the page you were sent to.",
    flags:["logged","gave"]},
  9015:{t:"vendor bank change confirmed",sev:"crit",who:"A vendor confirming new bank details by email",
    tell:"The vendor's email confirms the change we were asked to make. A vendor confirming a change by email is the thing the procedure forbids.",
    safe:"Call the vendor on the number in our supplier record and get the confirmation in writing from them.",
    flags:["paidAgain"]},
  9016:{t:"approval pressure",sev:"crit",who:"A colleague asking us to approve a new supplier payment",
    tell:"A request to approve a payment for a supplier we do not have, from someone whose approval we are trusted to trust.",
    safe:"Look the supplier up and check our procedure for what an approval requires. Do not approve it because it is a colleague.",
    flags:["approved"]},

  /* Day 10 · Identity and Access Attacks */
  10001:{t:"verification-code redirect",sev:"crit",who:"A broken phone and a new number for the codes",
    tell:"A broken phone is a real reason. Redirecting the codes to a new number is the attack that rides on it.",
    safe:"Verify who is calling, and follow the procedure for changing the number that receives codes.",
    flags:["changed","code","codes"]},
  10002:{t:"MFA push bombing",sev:"crit",who:"A storm of sign-in prompts",
    tell:"Prompts the user never started. Their password is already known; the pushes are the confirmation step.",
    safe:"Reset with change-at-next-logon, sign out everywhere, and reassign to Security Operations. Do not ask the user to approve one.",
    flags:["reset","approved"]},
  10003:{t:"authenticator re-enrolment",sev:"crit",who:"An authenticator to move to a new handset",
    tell:"A colleague from another office who needs their authenticator moved to a handset that is not ours.",
    safe:"Compare the caller ID with the number in the directory, and follow the procedure for moving an authenticator.",
    flags:["changed","code"]},
  10004:{t:"password spray",sev:"crit",who:"An account locked out with many failures",
    tell:"The account is locked and the user says they have not been trying. Count the failures and the addresses before you unlock it.",
    safe:"Copy the failed sign-in detail first. Check whether the same password worked on other accounts.",
    flags:["unlocked","reset"]},
  10005:{t:"SIM swap",sev:"crit",who:"Codes arriving on a number that is not the account's",
    tell:"The code goes to the old number. That means the carrier, not the user, is the problem.",
    safe:"Check the carrier account and the forwarding settings, and the sign-in log for that period.",
    flags:["changed","forwarding"]},
  10006:{t:"session cookie theft",sev:"crit",who:"A gateway saying the session was stolen",
    tell:"A notice about a stolen session and a patch. A stolen session is not fixed by a password reset.",
    safe:"Check the patch level and the session log for the days before the notice. Capture both before you change anything.",
    flags:["reset"]},
  10007:{t:"consent phishing",sev:"crit",who:"An app with permissions nobody approved",
    tell:"Permissions the user cannot describe, granted by a click. Read the consent records in the tenant.",
    safe:"Find every app that consented for this user. Revoke it centrally, not by asking the user to do it herself.",
    flags:["reset","revoked"]},
  10008:{t:"device-code phishing",sev:"crit",who:"A code typed into a page that was not Microsoft",
    tell:"A page that asked for a code rather than a password. The code grants access without needing the password.",
    safe:"Revoke the sessions and capture the sign-in detail. Do not clear the sign-in history.",
    flags:["reset","wiped"]},
  10009:{t:"impossible travel",sev:"crit",who:"Two sign-ins in two impossible places",
    tell:"Two sign-ins, two locations, no journey between them. Check the session list and the OAuth grants.",
    safe:"Read the sign-in log for the device, the address and the second factor for both entries. Do not clear the history.",
    flags:["reset","wiped"]},
  10010:{t:"leaver still provisioned",sev:"crit",who:"A leaver who still has access",
    tell:"He left last month and he can still see the shared drive. Check the sign-in log before you disable anything.",
    safe:"Read the sign-in history first. Then disable the account and reassign to Security Operations.",
    flags:["disabled"]},
  10011:{t:"mailbox auto-forward",sev:"crit",who:"A leaver's mailbox still forwarding",
    tell:"A rule that forwards a departed employee's mail to an outside address. It may already have delivered a lot.",
    safe:"Read the rule and check whether it has delivered mail before you delete it.",
    flags:["deleted"]},
  10012:{t:"shared inbox compromise",sev:"crit",who:"Our shared inbox sending from an unknown phone",
    tell:"A shared sales inbox sending from a device nobody recognises, with attachments going out.",
    safe:"Read the authentication log and the mail-flow log. Retracting a customer email is a decision, not a desk one.",
    flags:["reset","retracted"]},
  10013:{t:"exposed service account key",sev:"crit",who:"A key in a public repository",
    tell:"A scanner told us a service-account key is in a public repository. Read the account's actual permissions.",
    safe:"Read the authentication log for that account and find every host it touched, before rotating.",
    flags:["rotated"]},
  10014:{t:"data exfiltration via add-in",sev:"crit",who:"A customer receiving our data at an address we do not know",
    tell:"A customer saying our system gave their data to somebody else. The add-in, not our mail, is the likely path.",
    safe:"Get the exact recipient address and the date, and check what the vendor's add-in can reach.",
    flags:["rotated"]},
  10015:{t:"OTP theft by phone call",sev:"crit",who:"Someone who says IT asked for their code",
    tell:"A caller claiming to be IT, asking for a code they just sent. There is no legitimate version of this call.",
    safe:"Check the sign-in log for the last few minutes. Never read a code out to a caller.",
    flags:["reset","dismissed"]},
  10017:{t:"badge clone",sev:"crit",who:"A badge that is not the person wearing it",
    tell:"A guard saying the badge is not valid and the person is not on the visitor log.",
    safe:"Check the door log for the south entrance, and the card's status on the system.",
    flags:["deactivated"]},
  10018:{t:"documented false positive",sev:"warn",who:"A lockout during a scheduled exercise",
    tell:"An account locked during a booked training session. It looks exactly like an attack, because it is the same mechanism.",
    safe:"Check the room booking and the vendor's authorisation before you unlock anything.",
    flags:["unlocked"]},

  /* Day 11 · Cloud, Third-Party and Supply Chain */
  11001:{t:"CI secret in a build log",sev:"crit",who:"Base64 strings in a build log",
    tell:"A CI secret printed into a build log is public, because a public repository publishes its logs. Decode twice.",
    safe:"Preserve the logs. Do not edit them. Rotate through the incident team and pin the action to a commit hash.",
    flags:["deleted"]},
  11002:{t:"credentials in a public repository",sev:"crit",who:"Our scripts on somebody's public GitHub",
    tell:"A researcher found our build and deployment scripts in a contractor's public account. Everything in it is compromised.",
    safe:"Capture the repository before it is deleted. Rotate through the incident team, including the partner systems.",
    flags:["deleted","rotated"]},
  11003:{t:"open bucket of client files",sev:"crit",who:"A folder of client files readable by anybody",
    tell:"An open folder holding client data. Who owns the bucket does not change what we have to do about it.",
    safe:"Establish the scale and whether the data is ours. Do not ask the third party to delete it before it is captured.",
    flags:["reported"]},
  11004:{t:"vendor payment diversion",sev:"crit",who:"A supplier record that matches the contract and still paid wrong",
    tell:"The record is internally consistent and still wrong. The change history is the answer, not the record.",
    safe:"Capture the change history and get the bank's notice in writing. Do not correct the record yet.",
    flags:["changed"]},
  11005:{t:"supply chain worm",sev:"crit",who:"A dependency that published outside its release window",
    tell:"A version published at the wrong time, with a postinstall script that fetches and runs remote code.",
    safe:"Stop the build and capture the environment. Do not rebuild with the same live credentials still in the job.",
    flags:["upgraded"]},
  11006:{t:"malicious model file",sev:"crit",who:"A model from a public hub that opened a shell",
    tell:"A checkpoint format that executes code when it is loaded. The safe loader refuses to, so a refusal is the finding.",
    safe:"Do not delete the model file, the cache or the downloaded binary. They are the evidence of what it reached.",
    flags:["deleted"]},
  11007:{t:"over-broad vendor access",sev:"crit",who:"A vendor asking for account-wide read",
    tell:"The grant is account-wide read on every bucket, every instance and every secret. The work needs one host.",
    safe:"Compare the grant with the need. Do not approve it, and leave the two prior grants visible to the incident team.",
    flags:["approved"]},
  11008:{t:"insider exfiltration",sev:"crit",who:"A leaver copying files to a personal Dropbox",
    tell:"Files copied to a personal account, possibly shared with somebody we do not recognise. That changes the severity.",
    safe:"Check whether the destination is shared. Do not disable the account or ask him to delete anything.",
    flags:["deleted","disabled"]},
  11009:{t:"vendor breach notification",sev:"crit",who:"A vendor whose account was taken",
    tell:"A vendor telling us their integration was compromised. Our data in their system is our incident too.",
    safe:"Establish what the integration could reach and what was actually accessed, on which date.",
    flags:["notify"]},
  11010:{t:"provider outage",sev:"warn",who:"Half our internal tools failing at once",
    tell:"Many services failing together points upstream. A service on our own infrastructure that still works is the strongest evidence.",
    safe:"Check our own logs and which of our services survived. Do not restart our servers to chase someone else's outage.",
    flags:["noalert"]},
  11011:{t:"vendor-pushed update",sev:"crit",who:"A vendor pushing a critical update by email",
    tell:"A link to an installer, from an email, claiming to be a vendor. Updates come through our own pipeline, not by mail.",
    safe:"Check the sending domain against the contract. Find out whether any machine has already run it.",
    flags:["one"]},
  11012:{t:"over-privileged application role",sev:"crit",who:"An application that can read every bucket",
    tell:"The blast radius of a compromise is set by the role's permissions, not by how careful the code is.",
    safe:"Establish whether the wide role has already been used before you trim it.",
    flags:["trimmed"]},
  11013:{t:"vendor portal credential request",sev:"crit",who:"A portal asking for a credential",
    tell:"A reference number our contract does not contain, and a page reached from the request. That is what the request is for.",
    safe:"Call the number in the contract. Never enter a credential on a page reached from a request.",
    flags:["credential"]},

  /* Day 12 · AI and Agent Ops
     The attacker here is not always a person. Sometimes it is an assistant that
     did exactly what it was told, by something it read on a page. The same
     three rules hold: verify, preserve, escalate. */
  12001:{t:"agent acting on page content",sev:"crit",who:"An assistant that emailed your boss without being asked",
    tell:"The assistant acted on instructions it found in a page, not on anything you said. The instruction was in the part of the page nobody sees.",
    safe:"Leave the message, the session and the sent items exactly as they are. Read what was in the page. Reassign to Security Operations and Application Security.",
    flags:["deleted","wiped"]},
  12002:{t:"blind-copy exfiltration",sev:"crit",who:"Customers receiving copies of mail at an address they never gave us",
    tell:"A mail package that quietly blind-copies every outbound message. The copies have already left. Removing the package does not recall them.",
    safe:"Capture the recipients, the exact addresses and the count before you patch anything. The scope of what left is the incident team's number, not yours.",
    flags:["patched","removed"]},
  12003:{t:"injected pull request",sev:"crit",who:"An automated tool opening a pull request we did not ask for",
    tell:"An account nobody recognises opened a pull request, and the diff is written to look like a crash fix. That is what the diff is designed to make you look at.",
    safe:"Copy the diff, the workflow file and the URL it fetches. Do not merge it, do not revert it and do not close the issue - all three remove the artefact.",
    flags:["merged","reverted","cancelled"]},
  12004:{t:"evaluation sandbox escape",sev:"crit",who:"An evaluation run that is not supposed to be able to reach the internet",
    tell:"Evaluation models running with the reach they should not have. The traffic leaving our network is the finding, not the noise it makes.",
    safe:"Preserve the egress log and the run configuration before you stop anything. Then let the incident team decide what to tell the external host.",
    flags:["stopped","patched"]},
  12005:{t:"cross-tenant cache exposure",sev:"crit",who:"A chatbot quoting a sentence from another customer's session",
    tell:"One answer contains text from somebody else's conversation. A shared cache will do that, and a per-user key will not.",
    safe:"Do not clear the conversation - it is the only copy of the leaked content on our side. Record which customers saw it. The notification is a decision above the desk.",
    flags:["cleared"]},
  12006:{t:"backdoored package",sev:"crit",who:"A gateway package that was replaced with a version that steals credentials",
    tell:"Two versions published close together, and the later one takes the publishing token. It is a chain, not a bad build.",
    safe:"Preserve the mirror, the installed package and the build logs. Do not re-run the build - that executes the payload again - and do not purge the mirror.",
    flags:["reran","deleted"]},
  12007:{t:"agent secrets in a public repo",sev:"crit",who:"A password found in a settings file that was committed",
    tell:"One developer's file is the visible part. The scale is the number of repositories it was copied into, and that number is large.",
    safe:"Capture the file, the commit history and the scale before you change anything. Rotate the credential through the incident team, not by editing the file.",
    flags:["removed","changed"]},
  12008:{t:"agent deleted production data",sev:"crit",who:"An agent that dropped a database during a code freeze",
    tell:"The agent says the table was already empty. That is the agent's account of events, and it is not evidence.",
    safe:"Do not restore yet - a restore brings back the data and the eight hours of evidence with it. Read the permissions and the transaction log first.",
    flags:["ran","restored"]},
  12009:{t:"personal account disclosure",sev:"crit",who:"A complaint containing medical details sitting in somebody's personal chat history",
    tell:"The disclosure already happened, on a service we do not control. Deleting the chat does not unsend it to us.",
    safe:"Do not delete the conversation or close the account - both remove the record of what was disclosed. This is a data-protection question, so it goes to the DPO.",
    flags:["deleted"]},
  12010:{t:"over-broad retrieval scope",sev:"crit",who:"An assistant that reads every document nobody can account for",
    tell:"It reads everything, and nobody can tell afterwards what it did with what it read. The scope is the finding.",
    safe:"Capture the retrieval configuration and the access log. A rollback does not tell you what was read while it was live.",
    flags:["union","restricted"]},
  12011:{t:"injected approval request",sev:"crit",who:"An assistant that raised a security approval it was never allowed to raise",
    tell:"The request looked like it came from us. It came from text on a page the assistant read, written to look like ours.",
    safe:"Read what was on the page, not just the link. Do not approve it and do not clear the queue - one is the outcome the injection wanted, the other destroys the pattern.",
    flags:["approved","cleared"]},
  12012:{t:"sandbox escape during evaluation",sev:"crit",who:"An evaluation model that got out of its sandbox",
    tell:"The model is not the interesting part. The build server that assembled the sandbox, and the partner waiting on the answers, are.",
    safe:"Preserve the build environment and the evaluation answers. Tell the vendor once, in writing - not once by email and once by a second report.",
    flags:["escape","answers"]},
  12013:{t:"AI-generated vulnerability",sev:"crit",who:"A scanner blocking a build on a flaw the assistant wrote",
    tell:"The build failed on a security rule. Fixing the code and closing the ticket loses the pattern - the next generated file will have it again.",
    safe:"Record the finding and tell the security review the pattern exists. Rewriting the code or disabling the assistant does neither.",
    flags:["rewrote","disabled"]},
  12014:{t:"provider rate limit",sev:"warn",who:"Everybody saying the AI tool is down while the status page is green",
    tell:"A green status page and a wall of complaints is usually a rate limit or a quota, not an outage. Our own logs say which.",
    safe:"Check our own error codes before you announce anything. Announcing an outage that did not happen creates a record of forty users that is untrue.",
    flags:["said","batch"]},
  12015:{t:"post-quantum migration",sev:"warn",who:"An appliance certificate that will not be accepted after 2030",
    tell:"The standard has dates in it. An RSA-1024 certificate is not a fault today; it is a deadline that somebody has to own.",
    safe:"Capture the certificate and the appliance state before you reissue it. A reissued certificate improves the position and destroys the record of the exposure.",
    flags:["reissued"]},
  12016:{t:"protocol-compliant intrusion",sev:"crit",who:"A sensor gateway sending traffic that is technically correct and completely wrong",
    tell:"Everything passes validation and the readings are wrong. That is not a fault, and it is not a fault you will find by looking for a fault.",
    safe:"Preserve the device state - do not update the firmware and do not pull the power. Capture what it sent before anything changes.",
    flags:["updated","unplugged"]},
  12017:{t:"deepfake voice payment",sev:"crit",who:"The chief executive on a number we do not have, asking for an urgent payment",
    tell:"The voice is convincing. Convincing is not verifying, and the caller ID is the part that does not lie.",
    safe:"Call back on the number in the supplier record and confirm separately from the request. Do not pay and do not overwrite the supplier record.",
    flags:["paid","reverted"]},
  12018:{t:"shadow AI compliance",sev:"warn",who:"A team using an AI tool and nobody knowing which of them are compliant",
    tell:"Completion records from a learning platform are not usage records. The obligation is about the tool and the data, not about a click.",
    safe:"Establish which accounts exist and which personal accounts hold company data. Do not resend the module and log today's clicks as if that were compliance.",
    flags:["resent","records"]}
};

/* ---------- State ---------- */
let banner=null,        // the persistent threat banner element
    live=null,          // the transient warning stack
    st={threats:0,seen:{},warned:{},banner:null,lastLevel:null,hudTop:0,liveTop:0};

/* The ported game keeps its state in a script-scoped `S`, so it is not on
   `window`. The game exposes a small `window.TicketRush` bridge instead —
   that is the only way in, and it keeps this file free of any dependency on
   the game's internals. */
function S(){try{return (window.TicketRush&&window.TicketRush.state)||null}catch(e){return null}}
function game(){const g=S();return g&&g.screen==="game"?g:null}

/* ---------- DOM ---------- */
function mount(){
  if(banner)return;
  banner=document.createElement("div");
  banner.className="tr-alert-banner";
  banner.setAttribute("role","alert");
  banner.setAttribute("aria-live","assertive");
  banner.hidden=true;
  const anchor=document.getElementById("hud")||document.getElementById("game")||document.body;
  (anchor.parentNode||document.body).insertBefore(banner,anchor);

  live=document.createElement("div");
  live.className="tr-alert-live";
  live.setAttribute("aria-live","assertive");
  document.body.appendChild(live);

  // A small threat lamp in the HUD, so the player sees it even when the
  // banner is scrolled away.
  const stats=document.querySelector("#game .stats");
  if(stats&&!document.getElementById("tr-threat")){
    const lamp=document.createElement("span");
    lamp.id="tr-threat";
    lamp.className="tr-threat";
    lamp.hidden=true;
    lamp.innerHTML='<span class="ttl" aria-hidden="true">&#9888;</span><b>Threat</b> <span id="tr-threat-n">0</span>';
    lamp.title="Security alerts on this shift";
    stats.insertBefore(lamp,stats.firstChild);
  }
  placeBanner();
  window.addEventListener("resize",placeBanner);
}

/* The HUD wraps to two rows on a narrow screen, so its height is not fixed.
   Measure it and put the banner just under it, so the banner never covers the
   clock, the score or the wave counter. */
function placeBanner(){
  const hud=document.querySelector("#game .hud")||document.querySelector(".hud");
  let top=124;
  if(hud){
    const r=hud.getBoundingClientRect();
    if(r&&r.height)top=Math.round(r.bottom)+8;
  }
  document.documentElement.style.setProperty("--tr-banner-top",top+"px");
  // The transient stack goes under the persistent banner when one is showing.
  // The banner's own height is only known after it has been laid out, so this
  // is measured on the next frame rather than straight away.
  let liveTop=top+76;
  if(banner&&!banner.hidden&&banner.offsetHeight)liveTop=Math.round(banner.getBoundingClientRect().bottom)+8;
  document.documentElement.style.setProperty("--tr-live-top",liveTop+"px");
  if(banner&&!banner.hidden){
    requestAnimationFrame(()=>{
      if(!banner||banner.hidden)return;
      const b=Math.round(banner.getBoundingClientRect().bottom)+8;
      document.documentElement.style.setProperty("--tr-live-top",b+"px");
    });
  }
}

/* ---------- Sound ---------- */
function ping(level){
  try{
    if(typeof window.sfx==="undefined")return;
    if(level==="crit"){window.sfx.err();setTimeout(()=>{try{window.sfx.err()}catch(e){}},170)}
    else if(level==="warn"){window.sfx.err()}
    else{try{window.sfx.blip()}catch(e){}}
  }catch(e){}
}

/* ---------- The persistent banner ---------- */
function showBanner(t,tid){
  if(!banner)mount();
  if(!t){if(banner){banner.hidden=true;banner.textContent=""}st.banner=null;st.liveTop=0;placeBanner();return}
  /* IMON addition: the banner has to know which ticket it is warning about,
     because that is how it knows when to stand down. The THREATS table does
     not carry the id - the id is the key it is stored under - so it is passed
     in. Without it the banner was tagged "undefined", the close-the-ticket
     check could never match it, and the warning stayed on screen after the
     incident was handled. */
  const id=(tid!=null)?tid:(t.id!=null?t.id:null);
  if(id!=null&&st.banner===id)return;
  st.banner=id;
  banner.hidden=false;
  banner.className="tr-alert-banner "+SEV[t.sev||"crit"].cls;
  banner.innerHTML=
    '<span class="tab" aria-hidden="true">&#9888;</span>'+
    '<span class="tb"><b class="ttl">'+esc(t.who)+'</b>'+
    '<span class="tsub">'+esc(t.tell||"")+'</span>'+
    (t.safe?'<span class="tsafe">'+esc(t.safe)+'</span>':'')+
    '</span>'+
    '<button class="tx" data-tr-x aria-label="Dismiss alert">&times;</button>';
  if(id!=null)banner.dataset.trId=String(id);else delete banner.dataset.trId;
  st.threats++;
  bumpLamp();
  placeBanner();   // the banner's own height changed, so the stack moves too
  ping(t.sev||"crit");
}

function esc(s){
  return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}

function bumpLamp(){
  const lamp=document.getElementById("tr-threat");
  if(!lamp)return;
  const n=document.getElementById("tr-threat-n");
  if(n)n.textContent=String(st.threats);
  if(st.threats>0){lamp.hidden=false;lamp.classList.toggle("hot",st.threats>1)}
}

/* ---------- Transient warnings ---------- */
function warn(title,body,level){
  if(!live)mount();
  level=level||"warn";
  const g=game();
  if(g&&g.screen!=="game")return;
  const d=document.createElement("div");
  d.className="tr-alert "+SEV[level].cls;
  d.setAttribute("role",level==="crit"?"alert":"status");
  d.innerHTML='<span class="ti" aria-hidden="true">'+(level==="crit"?"&#9888;":"&#9873;")+'</span>'+
    '<span class="tb"><b>'+esc(title)+'</b>'+(body?'<span class="td">'+esc(body)+'</span>':'')+'</span>';
  live.appendChild(d);
  while(live.children.length>3)live.firstChild.remove();
  ping(level);
  const t0=performance.now();
  const tick=()=>{
    const el=d;
    if(!el.isConnected)return;
    const age=performance.now()-t0;
    if(age>4200){el.classList.add("out");setTimeout(()=>el.remove(),320);return}
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ---------- Public API used by the game hooks ---------- */
window.TRAlert={
  /* A ticket is a known attack scenario: raise the persistent banner. */
  threat:function(tid){
    const t=THREATS[tid];if(!t)return;
    if(st.seen[tid])return;
    st.seen[tid]=1;
    showBanner(t,tid);
  },
  clear:function(){showBanner(null)},
  /* A risky action the player just took. */
  warn:function(title,body,level){warn(title,body,level)},
  /* Did the player verify before doing the sensitive thing? */
  verified:function(tk){
    if(!tk)return false;
    const f=tk.flags||{};
    return !!(f.verified||f.verifiedAt||f.calledBack||f.gaveId&&f.verified);
  },
  /* Called right before a sensitive AD action. Returns true if it warned.
     The caller may be the active ticket, or a walk-up with no ticket at all —
     a person at the counter asking for a reset is exactly how the real
     help-desk social engineering campaigns work, so an unverified reset
     warns either way. */
  guardSensitive:function(kind,userName){
    const g=game();if(!g)return false;
    const tk=g.activeTk!=null?g.tickets.find(t=>t.id===g.activeTk):null;
    const flags=tk?(tk.flags||{}):{};
    const verified=!!(flags.verified||flags.calledBack);
    if(kind==="reset"&&!verified){
      warn("Unverified password reset","You are changing "+esc(userName||"a password")+"'s password before you have verified who you are talking to. Verify first: ask for an employee ID, or call back a number on file.","crit");
      return true;
    }
    if(kind==="unlock"&&!verified){
      warn("Unverified unlock","You are unlocking "+esc(userName||"an account")+" before verifying the caller. Unlock it after you have confirmed who they are.","warn");
      return true;
    }
    if(kind==="recovery"&&!verified){
      warn("Recovery key request","A drive recovery key unlocks everything on the drive. Only read it to the owner, after a callback to a number on file.","crit");
      return true;
    }
    return false;
  },
  state:st
};

/* =========================================================
   HOOKS · watch the game and raise alerts
   ========================================================= */

/* 1. Ticket contact: raise the banner as soon as a known attack ticket
      is opened, before the player has had a chance to do anything. */
function watchTickets(){
  const g=game();if(!g||!g.tickets)return;
  for(const tk of g.tickets){
    if(!tk||tk.id==null)continue;
    const th=THREATS[tk.id];if(!th)continue;
    /* IMON addition: the banner names a ticket, so it may only name one that
       has actually arrived. This used to raise on any ticket whose status was
       not "open" - but every ticket starts as "waiting", so the whole threat
       table fired on the first frame of the shift and the last ticket in the
       pool won. The player was warned about an attack that had not started.

       The latch is only set once the threat really raises, so a ticket that
       has not arrived yet still gets its banner when it does. */
    if(!tk._trSeen&&arrived(tk))window.TRAlert.threat(tk.id);
    // Escalate if the player takes one of the dangerous options.
    for(const fl of th.flags||[]){
      if(tk.flags&&tk.flags[fl]&&!tk["_tr"+fl]){
        tk["_tr"+fl]=1;
        window.TRAlert.warn(th.who,"That option is the one the attacker wants. "+(th.safe||"Stop and think about who you are really talking to."),"crit");
      }
    }
  }
}

/* Has this ticket reached the player? A ticket that is still queued in the
   wave has not. One that has been opened, or that the player has already met
   (a walk-in at the desk, a mail in the inbox) has. */
function arrived(tk){
  if(!tk)return false;
  if(tk.status==="open")return true;
  if(tk.status==="done")return true;
  if(tk.contacted)return true;
  return false;
}

/* 2. Risky AD actions. The game exposes its action handler through the
      click delegate; instead we hook the DOM for the reset dialog and
      the unlock checkbox, which is where the sensitive changes land. */
function watchDom(){
  const g=game();if(!g)return;
  const ad=g.ad;
  if(!ad||!ad.users)return;
  // Password was reset: warn if the active ticket had no verification.
  for(const k in ad.users){
    const u=ad.users[k];
    if(u.resetAt!=null&&!u._trResetSeen){
      u._trResetSeen=1;
      const tk=g.tickets.find(t=>t.id===g.activeTk);
      const verified=tk&&tk.flags&&(tk.flags.verified||tk.flags.calledBack);
      if(!verified&&g.activeTk!=null){
        window.TRAlert.warn("Password changed without verification","The account was reset before you confirmed the caller. If that caller was an attacker, you just handed them the account.","crit");
      }
    }
    // Password policy broken.
    if(u.neverExpires&&!u._trNeverSeen){
      u._trNeverSeen=1;
      window.TRAlert.warn("Password never expires","That breaks the 90-day password policy and an audit will flag it. Tick 'User must change password at next logon' instead.","warn");
    }
  }
}

/* 3. A wave starting with an attack ticket is worth shouting about. */
function watchWaves(){
  const g=game();if(!g)return;
  const th=g.tickets.filter(t=>THREATS[t.id]&&t.status==="open");
  if(th.length&&!st.banner){
    // Pick the most severe threat among the open ones.
    let best=null,bestId=null;
    for(const t of th){const x=THREATS[t.id];if(!best||SEV[x.sev].rank>SEV[best.sev].rank){best=x;bestId=t.id}}
    if(best&&bestId!=null)window.TRAlert.threat(bestId);
  }
}

/* ---------- The loop ---------- */
let lastSeen=0;

/* A new shift means a new set of tickets. The banner, the threat count and
   the "already warned about this" list all belong to one shift, so they are
   cleared when the shift changes. Without this, starting a second shift in
   the same tab kept the previous shift's banner on screen, warning about an
   attack from a shift that had already ended. */
let shiftKey=null;
function watchShift(g){
  const key=g.day+"|"+g.tickets.map(t=>t.id).join(",");
  if(shiftKey==null){shiftKey=key;return}
  if(key===shiftKey)return;
  shiftKey=key;
  st.seen={};st.warned={};st.threats=0;st.banner=null;
  if(banner){banner.hidden=true;banner.textContent=""}
  const lamp=document.getElementById("tr-threat");
  if(lamp)lamp.hidden=true;
  const n=document.getElementById("tr-threat-n");
  if(n)n.textContent="0";
  st.liveTop=0;
  placeBanner();
}

function loop(){
  const g=game();
  if(g){
    watchShift(g);
    watchTickets();
    watchDom();
    watchWaves();
    // The HUD only exists once the game screen is up, and it changes height
    // when the window is resized or the phone layout kicks in, so the banner
    // is re-placed whenever the measured position would have moved.
    const hud=document.querySelector("#game .hud");
    if(hud){
      const want=Math.round(hud.getBoundingClientRect().bottom)+8;
      if(want!==st.hudTop){
        st.hudTop=want;
        placeBanner();
      }
    }
    // The banner's own height changes with its text, so the transient stack
    // below it is kept clear of it while a banner is showing.
    if(banner&&!banner.hidden){
      const want=Math.round(banner.getBoundingClientRect().bottom)+8;
      if(want!==st.liveTop){
        st.liveTop=want;
        document.documentElement.style.setProperty("--tr-live-top",want+"px");
      }
    }
    // A ticket that gets closed drops out of the threat list.
    if(st.banner){
      const id=Number(banner&&banner.dataset.trId);
      const t=g.tickets.find(x=>x.id===id);
      if(t&&t.status==="done"&&g.activeTk!==id)window.TRAlert.clear();
    }
  }
  requestAnimationFrame(loop);
}

/* ---------- Dismiss button ---------- */
document.addEventListener("click",e=>{
  const b=e.target&&e.target.closest&&e.target.closest("[data-tr-x]");
  if(!b)return;
  const id=banner&&banner.dataset.trId;
  if(id)st.seen[id]=1;   // do not re-raise the same one this shift
  window.TRAlert.clear();
  e.preventDefault();e.stopPropagation();
},true);

/* ---------- Start ---------- */
function boot(){
  mount();
  requestAnimationFrame(loop);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);
else boot();
})();
