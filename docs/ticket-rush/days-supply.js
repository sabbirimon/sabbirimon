/* =========================================================
   DAY 11 · CLOUD, THIRD-PARTY AND SUPPLY CHAIN

   Day 10 was about the people who ask for access. Day 11 is
   about the things we already gave access to, and the code we
   already trusted, and the fact that the vulnerability is very
   often somewhere else entirely.

   The scenarios come from published incidents:

     CVE-2025-30066      The tj-actions/changed-files GitHub
     GHSA-mrrh-fwg8-r2c3  Action compromise, 14-15 March 2025.
                          The advisory: attackers "retroactively
                          modified multiple version tags to
                          reference a malicious commit". Tags
                          are mutable references. Over 23,000
                          repositories used the action.
                          The payload downloaded a Python script
                          and read it out of the runner's process
                          memory, printing the result base64
                          encoded in the build log. Public repos
                          publish their logs, so a public repo
                          published its own secrets.
     GitGuardian          603 secrets across the affected
                          repositories. 466 of them, 77%, were
                          short-lived workflow tokens. Only about
                          1% were still valid at the time of
                          checking. The long-lived ones are the
                          problem.
     CISA postmortem      Nightwing, a CISA contractor, uploaded
     9 July 2026          844 MB of CISA build and deployment
                          material to a personal GitHub account.
                          It included AWS GovCloud administrator
                          credentials for three servers and a
                          spreadsheet of plaintext usernames and
                          passwords for dozens of internal CISA
                          systems. It was public for about six
                          months. CISA: "Currently, there is no
                          indication that any sensitive data was
                          compromised as a result of this
                          incident." And: "It is not a matter of
                          'if,' but 'when' a cybersecurity incident
                          will happen to your organization."
     UpGuard, Aug 2025    273,160 PDF files and 210 GB in a
                          public bucket. 38 financial
                          institutions appeared in a sample of
                          55,000 files. The data was transaction
                          dates, bank codes, institution names and
                          unredacted account numbers. Found by
                          UpGuard's own researchers. The owner was
                          never identified.
     Sysdig, Oct 2024     EMERALDWHALE. 15,000+ cloud service
                          credentials and 10,000+ private
                          repositories cloned, from exposed .git
                          configuration files, then dumped into an
                          open bucket.
     SolarWinds / SUNBURST  The build pipeline was the attack
                          surface. About 18,000 organisations
                          downloaded the trojanised update, and
                          roughly 100 were actually attacked. The
                          update was legitimately code-signed by
                          the vendor, because signing happens
                          after the build system is compromised.
     Capital One, 2019    The lesson that is not about buckets.
                          A misconfigured web application firewall
                          allowed SSRF, which retrieved temporary
                          IAM credentials from the instance
                          metadata service, and the blast radius
                          was set entirely by how much that role
                          could do. About 100 million people.
     Rapid7, July 2025    Four .pth files on one Hugging Face
     "From .pth to p0wned" account. Python pickle deserialisation
                          through torch.load() can run code hidden
                          in the file. These embedded shell
                          commands that fetched a Go binary, a
                          VShell C2 implant, and talked to a
                          Cloudflare Tunnel endpoint.
     Cloudflare           Cloudflare was a victim of the Salesloft
     Aug 2025             Drift supply-chain compromise. The
                          exfiltration was on 17 August. Cloudflare
                          was notified on 23 August, six days
                          later. 104 Cloudflare API tokens were
                          found in the stolen data and all 104
                          were rotated. Cloudflare: "No Cloudflare
                          services or infrastructure were
                          compromised as a result of this breach."
     CISA, 23 Sep 2025    The Shai-Hulud npm worm. CISA: "a
                          self-replicating worm ... has compromised
                          over 500 packages" on npmjs.com. It
                          searched the environment for sensitive
                          credentials and uploaded them to a
                          public GitHub repository named
                          "Shai-Hulud".
     Netskope            A departing employee copied 1,200
                          files to a personal Dropbox account.
                          Separate case: more than 2,180 files
                          downloaded from a corporate OneDrive
                          and more than 465 uploaded to a personal
                          Google Drive, 37 of which matched DLP
                          policies.
     City of Baltimore    OIG Report 25-0028-I. A fake supplier
     OIG 25-0028-I        contact form in the city's vendor
                          management system, using a real
                          vendor employee's name and a personal
                          email address. An accounts payable
                          employee approved it without
                          independently verifying with the
                          vendor. $1.52 million moved. The
                          bank's suspicious-activity notice on
                          13 March was the detection. The city
                          added phone verification and a 48-hour
                          waiting period.

   The lesson of Day 11 is that the thing that attacked you was
   something you trusted, and it did not look unusual. The
   action was a popular action. The update was signed. The
   bucket was ours. The supplier was real. The key was ours
   and it was in our own repository.
   ========================================================= */

const TICKETS11=[
/* ----- 11001: the build that started printing secrets ----- */
{id:11001,title:"Our CI build is printing what look like secrets into the log",npc:null,from:"Chinedu Eze",dept:"IT",dept2:"",desk:"IT-4",priority:"High",via:"phone",arrive:0,callerId:"(703) 555-0102",
 src:INCIDENT_SRC.tjactions,
 opening:"Our build pipeline is printing long base64 strings into the log under the changed-files step. I have seen the same thing in three builds. It does not look like an error, the build passes.",
 dialog:[
  {q:"Ask which action the build uses and how it is pinned.",a:"It uses tj-actions/changed-files, pinned to v45. It has been that way for two years.",flag:"pinned"},
  {q:"Ask when the base64 output started appearing.",a:"The fourteenth of March. It appeared, went away, and came back. The builds in between are fine.",flag:"dates"},
  {q:"Look at what the action did in the affected builds - check the release it resolved to.",a:"(The version tag resolves to a commit that is not the one it resolved to in February. The tag was moved. The commit it points at now is a single contributor's orphan branch with no releases on it.)",flag:"tag"},
  {q:"Look at the base64 string in the log and decode it twice.",a:"(Twice, it resolves to JSON with fields that look like a token, a key and a webhook address. The field names match the names of our own CI secrets.)",flag:"decoded"},
  {q:"Ask what our procedure says about a build secret that has been printed.",a:"(The procedure says assume anything printed in a build log is public, revoke and rotate every secret in that build, and check whether the repository is public, because a public repository publishes its logs.)",flag:"policy"},
  {q:"Check whether any of the repositories in question are public.",a:"(Two are public. Their build logs are still available to anybody with the link, and they still contain the printed strings.)",flag:"public"},
  {q:"Revoke the tokens and tell the team to pin the action to a commit hash from now on.",a:"(You revoke and you tell them to pin. The pinning advice is right and it does nothing about the twenty-three thousand other repositories and the six months of logs.)",flag:"pinnedfix"},
  {q:"Delete the base64 lines from the build logs so the secrets are not visible.",a:"(You delete them. The strings were on a public page for weeks, and a log that has been edited is now a log that cannot be trusted as evidence.)",flag:"deleted"}],
 notes:[
  {t:"Contract developer reported base64 output appearing under the changed-files step in our builds on 14 and 15 March. The action tag now resolves to a commit that differs from the one it resolved to in February; the tag was repointed to a commit on an orphan branch with no releases. The base64 decodes twice to JSON whose field names match our own CI secret names. Two of the affected repositories are public, and their logs still contain the strings. I did not edit or delete any build log and I did not revoke credentials myself, because the procedure requires the log to be preserved for the incident team before anything is changed. Reassigning to Security Operations with the affected builds, the decoded output and the list of secrets, and to the platform team to pin the action to a commit hash.",good:true},
  {t:"Decoded the string, identified the secrets, and rotated them all.",why:"Right instinct and the right decode. The rotate is what stops the bleeding. What it does not do is establish which of the twenty-three thousand repositories are ours, or tell the platform team that pinning to a tag was the mistake."},
  {t:"Deleted the base64 lines from the build logs and closed it.",why:"The strings were on a public page. Deleting them does not unpublish them, and it removes the evidence of what leaked and when, which is the only way to know whether an old credential was ever used."},
  {t:"Pinned the action to a commit hash and told the team to do the same everywhere.",why:"Pinning is the fix. It is also the fix for tomorrow, and the question on this ticket is what happened to the secrets that are already in the logs."},
  {t:"Checked the tag and the commit, and told the team to pin it, and closed it without rotating anything.",why:"You found the mechanism and left every credential in it live. The short-lived workflow tokens expire on their own. The long-lived ones do not."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.decoded&&f.tag){ver=30;L.push("You decoded the output twice and compared the tag's commit against the one it resolved to before. That is the whole finding.")}
  else if(f.decoded||f.tag){ver=20;L.push("You had the decoded output or the moved tag. Either one alone is a serious finding, and together they are the case.")}
  else{ver=8;L.push("You treated base64 in a log as noise, which is exactly what it was designed to look like.")}
  if(!f.deleted){pres=25;L.push("No log was edited and no credential was changed on your own initiative. The evidence is intact and the incident team can see the full history.")}
  else{pres=5;L.push("You edited a build log. The strings were public anyway, and now the log is both edited and untrustworthy.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. Every secret in those builds is in the log, including the ones on the public repositories.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 can rotate the credentials, but the scope across our own repositories needs the incident team.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed it yourself, and the credentials in the logs are still live.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 11002: the repository that should never have been public ----- */
{id:11002,title:"Someone found our build and deployment scripts on a public GitHub account",npc:null,from:"Marisol Vega",dept:"IT",dept2:"",desk:"IT-1",priority:"Urgent",via:"phone",arrive:0,callerId:"(703) 555-0100",
 src:INCIDENT_SRC.privatecisa,
 opening:"A security researcher has emailed to say our deployment scripts are on a public GitHub account belonging to one of our contractors. He says there are administrator credentials in them. It has been there since November.",
 dialog:[
  {q:"Ask what the researcher says exactly, and get his name and contact details.",a:"Guillaume Valadon, from GitGuardian. He says he found it on the fourteenth of May. He says it was on a personal account of a contractor on the platform team, and that it is 844 megabytes.",flag:"reporter"},
  {q:"Ask how long it has been there and how many automated alerts were ignored.",a:"Created on the thirteenth of November. He says the platform flagged it nine times automatically before he escalated it to a journalist.",flag:"ignored"},
  {q:"Ask what the scripts contain - what kind of credentials, and how many systems.",a:"Administrator credentials for three servers in our government account, a spreadsheet of plaintext usernames and passwords for dozens of internal systems, tokens, SSH keys, and Kubernetes files.",flag:"contents"},
  {q:"Ask whether the account owner has push protection or secret scanning on.",a:"(It is turned off. The owner disabled GitHub's push protection, which is the feature that would have warned them about exactly this.)",flag:"pushprot"},
  {q:"Ask our procedure for credentials found in a public repository.",a:"(The procedure says credentials in a public repository are compromised from the moment they are published, that every credential in the repository must be assumed taken, and that rotation is the responsibility of the incident team, coordinated with the owners of the affected systems.)",flag:"policy"},
  {q:"Ask which of the affected systems belong to partners we do not control.",a:"(Several. Three of them are shared with government and industry partners, so rotating them is not a decision we can make on our own, and that slows rotation down.)",flag:"partners"},
  {q:"Rotate everything right now, immediately, all of it.",a:"(You start. Some of it you cannot finish, because a third of the systems belong to partners, and the credential that matters most may be one you cannot touch yet.)",flag:"rotated"},
  {q:"Delete the public repository and ask the contractor to delete their account.",a:"(You ask. The repository goes. It was indexed, it was cloned, and the credentials are already in somebody else's hands.)",flag:"deleted"}],
 notes:[
  {t:"IT Director reported that a GitGuardian researcher had found 844 MB of our deployment material on a contractor's personal public GitHub account, created 13 November and publicly reported on 14 May after nine automated alerts were ignored. The repository contained administrator credentials for three servers in our government account and a spreadsheet of plaintext usernames and passwords for dozens of internal systems. Push protection is disabled on the account. I did not delete the repository and I did not rotate credentials myself, because three of the affected systems are shared with partners who must rotate on their own schedule and because rotation has to be coordinated against a captured history. Reassigning to Security Operations with the repository, the credential inventory and the alert history, and to the contractor management and platform teams to re-enable push protection and secret scanning by default.",good:true},
  {t:"Deleted the repository and rotated everything you could reach.",why:"Both halves of a panic. The repository was indexed and cloned before you deleted it, and rotation without a plan means rotating the credentials that are still holding the systems you need up while the ones that matter are still live."},
  {t:"Rotated everything and closed it, because the keys are all changed now.",why:"Some of it you cannot change. And the credentials that were in a public repository for six months were very likely collected, and some of them will still work somewhere you have not looked."},
  {t:"Escalated to the incident team with the inventory, the repository and the alert history, and asked the platform team to re-enable push protection by default.",why:"That is the whole answer to this ticket: the exposure was six months long because a control was switched off, and the fix is the control being on by default for everybody."},
  {t:"Filed it with the contractor's manager and asked for them to be disciplined.",why:"The account owner made a choice about push protection, and the choice is a process failure, not a character failure. Re-enabling it by default for every contractor account is the fix that does not depend on people remembering."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.reporter&&f.contents){ver=30;L.push("You took the researcher's report seriously and established exactly what kinds of credential were exposed and how many systems they reach.")}
  else if(f.reporter||f.contents){ver=20;L.push("You had the report or the inventory. You need both to work out whether the exposure is contained.")}
  else{ver=8;L.push("You went straight to the repository without establishing what was in it or how long it had been there.")}
  if(!f.deleted&&!f.rotated){pres=25;L.push("Nothing was deleted and nothing was rotated on your own. The repository, the credentials and the alert history are all intact for the incident team.")}
  else{pres=6;L.push("You deleted or rotated on your own initiative, and one of those destroyed evidence or destroyed the ability to coordinate rotation with the partners who hold the third of the systems you cannot reach.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. A six-month public exposure of administrator credentials is a national-level incident, not a support case.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 can rotate what we control, but the partner systems and the contract need the incident team.")}
  else{esc=0;L.push("You closed it without a security handover. The credentials are still in somebody else's hands.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 11003: the folder that is open to the internet ----- */
{id:11003,title:"A folder of client files is readable by anybody with the link",npc:null,from:"Sofia Kowalski",dept:"Finance",dept2:"",desk:"F-07",priority:"Urgent",via:"phone",arrive:0,callerId:"(703) 555-0098",
 src:INCIDENT_SRC.upguard,
 opening:"An auditor has told us that they found a folder online containing transaction records with account numbers in them, hundreds of thousands of them. They think it might be ours. It has been adding files every day since April.",
 dialog:[
  {q:"Ask the auditor for the exact location and what they found in it.",a:"It is a cloud storage bucket. They say there are hundreds of thousands of PDF files, transaction dates, bank codes and unredacted account numbers. They say files are still going in.",flag:"scope"},
  {q:"Ask whether we own it - and if not, whose name is on it.",a:"(There is no name on it. The auditor looked. There is no organisation, no owner, no contact, nothing.)",flag:"unowned"},
  {q:"Ask our procedure for an unknown bucket that holds our data.",a:"(The procedure says a bucket we do not own but that holds our data is a reportable breach regardless of who owns it. It says to establish whether we placed the data there, and it says the answer to who owns the bucket does not change what we have to do.)",flag:"policy"},
  {q:"Ask the auditor to sample some of the files and tell us which institution they belong to.",a:"(They sampled fifty-five thousand of them. Thirty-eight different financial institutions appear. One lender accounts for the majority of the files.)",flag:"sample"},
  {q:"Ask whether any of the data is ours.",a:"(It is not. The data belongs to our customers' banking partners, and some of it is our customers' own transaction records, in their name, with their account numbers in it.)",flag:"ours"},
  {q:"Ask the auditor to delete the bucket.",a:"(They cannot. They can report it, and they have. It has been reported to the regulator and it was still up for weeks.)",flag:"reported"},
  {q:"Tell the customer whose data it is that it has been exposed.",a:"(You tell them. They need to hear it from you rather than from a stranger with the link, and they need it with the bank's fraud team on the line, not just with us.)",flag:"notified"}],
 notes:[
  {t:"Controller reported that an auditor found a public cloud storage bucket containing 273,160 PDF files and 210 GB of transaction records, with the earliest document dated 10 April and files still being added. The bucket carries no owner, no organisation and no contact. A sample of 55,000 files shows 38 financial institutions, with one lender accounting for the majority. The data is our banking partners' and our customers', not ours. I have not asked the auditor to delete the bucket, because a third party cannot, and because the file list is itself evidence. Reassigning to the DPO and Security Operations, and asking that the banking partners be notified through their fraud teams, and that our own customers be told before they find it themselves.",good:true},
  {t:"Told the customer and left it there.",why:"Right to tell them, incomplete in two ways. The customer needs their bank's fraud team in the conversation, not just us, and the partners whose records these are have to be told, because their fraud teams are the ones who can act on synthetic-identity fraud."},
  {t:"Established that it is not our bucket and closed it.",why:"It is not our bucket. It is our customers' account numbers, in a bucket anybody can read, and criminals use exactly this kind of data to open credit cards in somebody else's name. The ownership question answers a legal question and not a safety one."},
  {t:"Notified the customer, the DPO and the banking partners, and asked the auditor to keep monitoring the bucket.",why:"That is the whole ticket. The bucket will not be deleted by us, so the monitoring is what tells us whether it is still growing and when it is finally secured."},
  {t:"Checked whether the bucket was ours, found it was not, and passed it to legal.",why:"Legal will want to know the facts and the facts are the risk. The response still has to come from somewhere, and the DPO has to be involved either way."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.scope&&f.ours){ver=30;L.push("You established the scale of the exposure and then the fact that decides it: the data belongs to our customers even though the bucket does not belong to us.")}
  if(f.scope||f.ours){ver=20;L.push("You had the scale or the ownership question. Both are needed before you can tell a customer what happened to them.")}
  else{ver=8;L.push("You started by asking whether it was ours, which is the question that changes the least and matters the least.")}
  if(!f.reported){pres=25;L.push("Nothing was changed and the auditor's monitoring is still in place. The file list stays intact as evidence.")}
  else{pres=10;L.push("You asked the auditor to delete the bucket, which is not in their power, and which loses the evidence of what was in it.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations and the DPO. Our customers' account numbers are readable by anybody, and their banks need to know before the fraud starts.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 can handle the technical side, but a breach notification with a regulator and a DPO needs the incident team.")}
  else{esc=0;L.push("You closed it alone and no customer was told what happened to their data.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 11004: the vendor who was changed inside our own system ----- */
{id:11004,title:"The supplier record in our system matches the contract - but the payment went to a stranger",npc:null,from:"Darnell Washington",dept:"Finance",dept2:"",desk:"F-06",priority:"Urgent",via:"phone",arrive:0,callerId:"(703) 555-0097",
 groups:["fraud","security","tier2"],
 src:INCIDENT_SRC.baltimore_oig,
 opening:"We paid eight hundred thousand dollars to a supplier in February and seven hundred thousand in March. Our vendor master record matches the contract exactly. The reference number on the payment matches the contract. But the bank says the account belongs to somebody else.",
 dialog:[
  {q:"Ask when the payment was sent and when the fraud was detected.",a:"The first payment was the twenty-first of February, the second the tenth of March. The bank's suspicious-activity notification came on the thirteenth of March. We told our insurer on the nineteenth.",flag:"dates"},
  {q:"Ask how the supplier's contact details were changed.",a:"(Somebody submitted a supplier contact form through our own vendor management system in December, using a real employee's name at the supplier but a personal email address. An accounts payable clerk approved it without ringing the vendor to check.)",flag:"workday"},
  {q:"Ask who else approved changes after that one.",a:"(Two other accounts payable staff approved bank-change requests in February, once the first change had already gone through and set the precedent.)",flag:"more"},
  {q:"Ask what our procedure says about approving a change to a supplier's contact details.",a:"(The procedure as it was written did not require a call back. It said a supplier contact form approved by a second person was sufficient. The city has since added phone verification and a forty-eight hour waiting period.)",flag:"policy"},
  {q:"Ask whether the second payment can be stopped and whether the first can be recalled.",a:"(The second was recovered. The first has not been, and the supplier confirmed they never had an account at the receiving bank.)",flag:"recall"},
  {q:"Ask for the bank's notice in writing, with the reference and trace numbers.",a:"(You get it. It names the dates, the amounts and the receiving accounts, and it is the only document that ties the two payments together.)",flag:"artifact"},
  {q:"Change the supplier record back to the details in the contract.",a:"(You change it. The record matches the contract again, and the evidence of how it was changed, and when, and by whose approval, has been overwritten with a clean value.)",flag:"changed"}],
 notes:[
  {t:"Accounts payable clerk reported two payments totalling $1.52 million to an account belonging to an unknown party, while our vendor master record matches the contract exactly. The supplier's contact details had been altered through our own vendor management system in December, using a real employee name and a personal email address, approved without an out-of-band call. Two further approvals followed in February. The bank's suspicious-activity notification of 13 March is the detection point; the March payment of $721,236.60 was recovered and the February payment of $803,384.44 was not. I have not altered the vendor record, because the audit trail of how it was changed and who approved it is the evidence. Reassigning to Fraud Operations and Security Operations, with the bank's notice and the vendor system's change history.",good:true},
  {t:"Changed the supplier record back to match the contract.",why:"You fixed the symptom and overwrote the symptom's history. The record now looks correct and the question of who changed it and what they approved has no answer left in it."},
  {t:"Got the bank's notice in writing and reassigned to Fraud Operations.",why:"The written notice with the reference and trace numbers is the document that ties the two payments together and starts the recall clock. That is the right handover."},
  {t:"Blamed the accounts payable clerk and asked for him to be disciplined.",why:"The clerk approved a form that the written procedure said was sufficient, because the procedure did not require the call. The control that failed is the procedure, not the person."},
  {t:"Cancelled the account and paid the supplier again from a new record.",why:"You have now paid twice, or you have paid once to a stranger and created a second obligation. Neither is recoverable without the trace numbers, which you did not get."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.workday&&f.artifact){ver=30;L.push("You found how the record was changed inside our own system and got the bank's notice in writing. That is the finding and the evidence.")}
  else if(f.workday||f.artifact){ver=20;L.push("You had the mechanism or the document. The mechanism tells you it will happen again, the document starts the recall clock.")}
  else{ver=7;L.push("You looked at the vendor record, which matched, and concluded nothing was wrong.")}
  if(!f.changed){pres=25;L.push("The vendor record was not altered. The change history is intact and shows how it was changed and who approved it.")}
  else{pres=5;L.push("You overwrote the vendor record with the correct values. The evidence of the change is now indistinguishable from the correct value.")}
  if(o==="security"||o==="fraud"){esc=20;L.push("Reassigned to Fraud Operations and Security Operations. A recall has to be requested in writing and promptly, and it needs the trace numbers.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 is reasonable for the record cleanup, but Fraud Operations owns the recall.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed it yourself, and the recall window keeps running while nobody owns it.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 11005: the package that shipped a new version nobody asked for ----- */
{id:11005,title:"Our dependency published a new version overnight and it ran a script on every build",npc:null,from:"Chinedu Eze",dept:"IT",dept2:"",desk:"IT-4",priority:"High",via:"phone",arrive:0,callerId:"(703) 555-0102",
 src:INCIDENT_SRC.shaihulud,
 opening:"A package we depend on published a new version at two in the morning. Our builds started failing with an odd error. I looked at the install log and there is a script running after install that pulls three megabytes of JavaScript and runs it.",
 dialog:[
  {q:"Ask what the script does and where it fetches from.",a:"(It fetches a bundle from a remote host and runs it. The bundle is looking through the build environment for anything that looks like a credential.)",flag:"script"},
  {q:"Ask what the package does with whatever it finds.",a:"(It appears to upload the results to a repository on GitHub that is publicly readable, and then publish further tainted versions under other names.)",flag:"upload"},
  {q:"Ask how the package's account was taken over.",a:"(The maintainer's publishing credentials were used. There is more than one package involved, and the pattern is that each compromised package goes on to taint others.)",flag:"worm"},
  {q:"Ask what our procedure says about a dependency that changed outside a release window.",a:"(The procedure says a version published outside a planned release is treated as a compromise until proven otherwise, and that the build is stopped and the environment captured rather than the package simply upgraded away from.)",flag:"policy"},
  {q:"Ask which of our own credentials could have been in that build environment.",a:"(A GitHub token, a registry token and a cloud key, all of which were environment variables in that job, all of which are long-lived and none of which are expired.)",flag:"creds"},
  {q:"Check the build logs for the credential-shaped output.",a:"(The bundle's output is in the log, in the same place the earlier incident printed its secrets.)",flag:"logs"},
  {q:"Just upgrade the dependency to a later version and rebuild.",a:"(You upgrade and rebuild. The tainted version is out of the pipeline, and the credentials that were in that environment are still live and already published.)",flag:"upgraded"}],
 notes:[
  {t:"Contract developer reported that a package we depend on published a version outside any release window, whose install script downloaded and executed a remote bundle that searched the build environment for credentials and uploaded the results to a public repository. The pattern is self-propagating: a tainted package publishes tainted versions of other packages under the maintainer's credentials. Our build environment held a GitHub token, a registry token and a cloud key, all long-lived. I did not upgrade past the tainted version and I did not rebuild, because the procedure is to stop the build and capture the environment, and because rebuilding re-runs the same job with the same live credentials in it. Reassigning to Security Operations with the package versions, the install logs and the credential inventory.",good:true},
  {t:"Upgraded the dependency and rebuilt on a clean runner.",why:"You removed the tainted code from the pipeline and re-ran the same job with the same long-lived credentials still in the environment, which is the one thing that should not happen while the credentials are known to have been published."},
  {t:"Stopped the build, captured the environment, and escalated.",why:"That is the procedure. The build is stopped, the evidence is captured, and the credentials are rotated by the team that owns them rather than by the person who found the problem."},
  {t:"Found the script and went straight to the developer portal to change the package back.",why:"The package is not the only thing that was published. The credentials went with it, and they went to a public repository that is indexed within minutes."},
  {t:"Checked which credentials were in the environment, rotated them, and closed it.",why:"Good rotation, incomplete scoping. The bundle published to a public repository, so other organisations' credentials and ours are in the same place, and the self-propagation means other packages in our tree may be tainted too."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.script&&f.worm){ver=30;L.push("You read what the install script actually does and recognised that it is propagating rather than being a one-off.")}
  else if(f.script||f.worm){ver=20;L.push("You had the payload or the pattern. The pattern is what tells you the whole tree needs checking, not just this package.")}
  else{ver=8;L.push("You saw a failing build and treated it as a build problem.")}
  if(!f.upgraded){pres=25;L.push("The build was not upgraded past the tainted version and not re-run. The environment and the credentials in it are intact for the incident team.")}
  else{pres=6;L.push("You upgraded and rebuilt with the same live long-lived credentials still in the environment, and re-ran the job that had already been exploited.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. The credentials went to a public repository, and the worm means other packages in the tree may be tainted too.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 can rebuild on pinned versions, but the credential rotation and the tree-wide check need the incident team.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed it yourself, and the credentials are still live in the portal that published them.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 11006: the model file that opens a shell ----- */
{id:11006,title:"A data scientist downloaded a model from a public hub and now the workstation is calling home",npc:null,from:"Ingrid Larsen",dept:"Finance",dept2:"",desk:"F-08",priority:"High",via:"phone",arrive:0,callerId:"(703) 555-0096",
 src:INCIDENT_SRC.pickle,
 opening:"One of our analysts pulled a model from the public hub for a forecasting experiment. It runs a shell command when it loads, and now the workstation is talking to a tunnel endpoint every few minutes.",
 dialog:[
  {q:"Ask what the model file is and how it is loaded.",a:"(It is a .pth file, and it is loaded with the standard loader. The format can contain code, and this one does.)",flag:"pth"},
  {q:"Ask what the outbound connection is talking to.",a:"(A tunnel endpoint on a temporary subdomain, plus two addresses on a different port. The endpoint looks like it is meant to be hard to attribute.)",flag:"c2"},
  {q:"Ask what the workstation did after the model loaded.",a:"(It downloaded a small binary, made it executable and ran it. That binary is a remote access tool, not a library.)",flag:"payload"},
  {q:"Ask our procedure for running a model from a public repository.",a:"(The procedure says a model file from a public hub is untrusted code, that it must be loaded with the safe loader that refuses to execute anything, and that it must be run in an isolated environment with no credentials until it has been reviewed.)",flag:"policy"},
  {q:"Check what credentials were on the workstation when the model was loaded.",a:"(A cloud key and a registry token were in the environment of the session that ran it, and the remote access tool has been on the machine since.)",flag:"creds"},
  {q:"Ask the analyst to delete the model file and clear the download cache.",a:"(She does it. The file and the cache are gone, and the binary that was downloaded is still on the machine, and it is the part with the connection.)",flag:"deleted"}],
 notes:[
  {t:"Contract auditor reported that a public model file downloaded by an analyst executed a shell command on load and caused the workstation to fetch and run a remote access binary. The file is a .pth checkpoint, and the format permits code execution on deserialisation. The workstation reached a tunnel endpoint on a temporary subdomain and two further addresses, and the remote access tool has been present since. A cloud key and a registry token were in the environment of the session that ran it. I did not delete the model file, the cache or the binary, because the binary and its connection are the evidence of what it reached. Reassigning to Security Operations with the file, the endpoint addresses and the credential inventory.",good:true},
  {t:"Deleted the model file and cleared the cache, then closed it.",why:"You removed the file that got them in and left the program that was already in. The downloader is a separate artefact from the model, and it is the one with the connection."},
  {t:"Isolated the workstation and escalated with the file and the endpoint addresses.",why:"That is the ticket. The file, the endpoint and the credentials are all the incident team needs, and the workstation stays as it is so they can see what it did."},
  {t:"Moved the analyst to a different machine and carried on.",why:"The remote access tool is on the machine, not in the analyst's habits. Moving the person does not move the problem, and the cloud key is still in the environment the tool was launched from."},
  {t:"Checked the hub account the model came from and found four similar files, then escalated.",why:"Four related files on one account is a campaign rather than an accident, and knowing that is what turns a workstation problem into an incident with a scope."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.pth&&f.payload){ver=30;L.push("You identified that the model format can execute code and that a separate binary was downloaded and run. Both facts matter.")}
  else if(f.pth||f.payload){ver=20;L.push("You had the format or the payload. The format explains how, the payload explains what.")}
  else{ver=8;L.push("You treated an outbound connection from a workstation as a curiosity.")}
  if(!f.deleted){pres=25;L.push("Nothing was deleted. The file, the binary and its endpoint are all intact for the incident team to work from.")}
  else{pres=5;L.push("You deleted the model file and the cache and left the remote access binary on the machine with its connection.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations with the endpoint addresses and the credential inventory intact.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 can rebuild the environment, but the credentials and the remote access tool need the incident team.")}
  else{esc=0;L.push("You closed it alone, and a remote access tool is still on the machine.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 11007: the support tool with access to our whole system ----- */
{id:11007,title:"The vendor's support tool wants read access to our whole cloud account",npc:null,from:"Marisol Vega",dept:"IT",dept2:"",desk:"IT-1",priority:"Normal",via:"phone",arrive:0,callerId:"(703) 555-0100",
 src:INCIDENT_SRC.cisa_scanner,
 opening:"A support engineer from our monitoring vendor is asking me to approve read-only access to our entire cloud account for troubleshooting. It says it expires in eight hours. It is for one ticket.",
 dialog:[
  {q:"Ask what they actually need to look at for this ticket.",a:"(One host. One service. She could read the logs for that host without anything like account-wide access.)",flag:"scope"},
  {q:"Read what the request actually grants.",a:"(It grants read on everything: every bucket, every instance, every secret, every log, across every account we have, including the ones for clients.)",flag:"grants"},
  {q:"Ask our procedure for third-party access to our cloud.",a:"(The procedure says support access is granted for one resource at a time, that it is granted against a named resource and not against the account, and that it is always logged and always expires.)",flag:"policy"},
  {q:"Check whether the same request was made before.",a:"(It was. Twice last quarter, both times accepted, both times for a single host, and both times the access was left on for a week after the ticket closed.)",flag:"history"},
  {q:"Ask whether anybody at the vendor has an account of their own with our provider.",a:"(They do not. That is why they want this.)",flag:"noaccount"},
  {q:"Accept the access request so the vendor can start working.",a:"(You accept it. The request is granted immediately, in full, across every account you hold.)",act(tk){tk.flags.approved=true}}],
 notes:[
  {t:"IT Director reported a support engineer at our monitoring vendor asking for read-only access to our entire cloud account, for one ticket, expiring in eight hours. The request grants read on every bucket, instance, secret and log, across every account we hold, including client accounts. The work requires access to one host. Our procedure grants support access for one resource at a time against a named resource, not against the account. Two similar requests were accepted last quarter and both were left open for a week after their tickets closed. I have not approved or rejected the request, and the two prior grants have been left untouched, because they are part of the same pattern and the incident team should see them. Reassigning to Security Operations and to the vendor management owner.",good:true},
  {t:"Approved it because it expires and it is read-only.",why:"Eight hours is a window, not a control. Read on every secret in every account, including client accounts, is the highest-value read access there is, and a read of a secret is a copy of it."},
  {t:"Rejected it and told the vendor to work from a specific host's logs instead.",why:"Right answer and right shape. Granting per-resource access rather than per-account access is the difference between a ticket and an open door, and the two prior grants are still open."},
  {t:"Approved it and set a reminder to remove it afterwards.",why:"The reminder is the part that does not work. The prior two grants were left open for a week each, which tells you what happens."},
  {t:"Checked the request, found it was account-wide, and escalated with the two prior grants as evidence of a pattern.",why:"That is the strongest version of this ticket. The pattern is what makes it a supplier problem rather than a one-off over-asking."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.scope&&f.grants){ver=30;L.push("You compared what the work needs against what the request actually grants. The gap between them is the whole ticket.")}
  else if(f.scope||f.grants){ver=20;L.push("You had the need or the grant. You need both to say no with a reason rather than no with a feeling.")}
  else{ver=9;L.push("You judged the request on how it looked rather than on what it would have allowed.")}
  if(!f.approved){pres=25;L.push("Nothing was approved and the prior grants were left as they are, so the pattern stays visible to the incident team.")}
  else{pres=5;L.push("You opened account-wide read access, including every secret and every client account, for a job that needed one host.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations and vendor management. Two prior grants left open for a week each makes this a supplier problem.")}
  else if(o==="tier2"){esc=10;L.push("Tier 2 can grant per-resource access, but the pattern across prior grants belongs to the incident team.")}
  else{esc=0;L.push("You closed it alone, and the vendor's access request was answered by you rather than by the people who own it.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 11008: the departing employee with 1,200 files ----- */
{id:11008,title:"Someone who left last week has been copying files to their own Dropbox",npc:null,from:"Carla Diaz",dept:"Operations",dept2:"",desk:"O-03",priority:"High",via:"phone",arrive:0,callerId:"(703) 555-0094",
 src:INCIDENT_SRC.netskope,
 opening:"I have just found out that Bao Tran, who left on Friday, copied one thousand two hundred files out of our operations share and into a personal Dropbox account. Security can see it. The account is still there.",
 dialog:[
  {q:"Ask when the copying happened, and how much of it happened after he left.",a:"(Most of it happened in the last three weeks. Some of it was after his account should have been disabled, which it was not.)",flag:"timing"},
  {q:"Ask what kind of files they are.",a:"(Customer shipment manifests, supplier contracts and pricing. No personal data on individuals that he could see in the share.)",flag:"contents"},
  {q:"Ask what our procedure says about a leaver's access.",a:"(It says the account and everything it holds is an incident, that the account is not to be closed before the evidence is captured, and that an exfiltration to a personal account is a reportable event on its own.)",flag:"policy"},
  {q:"Check the Dropbox account and see whether the files are still there and whether they are shared.",a:"(They are still there, and the folder is shared with an address we do not recognise, which is not a personal address.)",flag:"shared"},
  {q:"Ask whether his account was disabled on the day he left.",a:"(It was not. It was disabled on Tuesday, which is three working days after he left.)",flag:"offboard"},
  {q:"Delete the files from the Dropbox account.",a:"(You cannot. You do not have access to his Dropbox account and you should not, and deleting them would destroy the evidence of what was taken anyway.)",flag:"deleted"},
  {q:"Disable his account and close the ticket.",a:"(You disable it. That stops tomorrow. It does nothing about the one thousand two hundred files, the shared folder, or the three days his access was live after he left.)",flag:"disabled"}],
 notes:[
  {t:"Operations manager reported that a departing employee copied 1,200 files from the operations share to a personal Dropbox account. The copying accelerated in the last three weeks, and some of it occurred after his departure because his account was not disabled until three working days later. The files are customer shipment manifests, supplier contracts and pricing. The Dropbox folder is shared with an address we do not recognise. I made no changes to the account and did not attempt to alter the Dropbox folder, because the copy and the shared address are the evidence and the account is not ours to touch. Reassigning to Security Operations and the DPO, and to HR and the operations manager to close the offboarding gap, because the account should have been disabled on the day he left.",good:true},
  {t:"Disabled his account and closed it.",why:"You closed the tap and left the bucket full. The files are in a shared folder at an address we do not recognise, and the offboarding gap that let three more days of copying happen is the part that will let it happen again."},
  {t:"Checked the Dropbox account, found the shared folder and escalated with the account left live.",why:"The shared folder with an unknown address is the finding that changes the severity from a mistake to something else entirely, and it needs to be captured before anything is touched."},
  {t:"Asked him to delete the files from his Dropbox account and closed the ticket once he confirmed.",why:"You have asked the person you are investigating to remove the evidence, and you have lost the ability to know what was actually taken."},
  {t:"Escalated with the file inventory, the shared address, the offboarding gap and the DPO involved.",why:"That is the complete handover. The exfiltration is a reportable event, the folder is still shared, and the process failure is the reason it was possible."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.shared&&f.offboard){ver=30;L.push("You found the shared folder with an unknown address and the offboarding gap that let the copying continue after he left.")}
  else if(f.shared||f.offboard){ver=20;L.push("You had the shared folder or the offboarding gap. The first sets the severity, the second sets what you fix.")}
  else{ver=8;L.push("You established that files were copied and stopped there.")}
  if(!f.disabled&&!f.deleted){pres=25;L.push("Nothing was disabled and nothing was deleted. The account, the copy and the shared address are all intact for the incident team.")}
  else{pres=5;L.push("You disabled the account, which closes tomorrow's tap and destroys the access trail, or you asked the person you were investigating to delete the evidence.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations and the DPO. Exfiltration to a personal account, shared with an unknown address, is a reportable event.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 can revoke sessions, but the shared folder and the DPO assessment need the incident team.")}
  else{esc=0;L.push("You closed it alone, and the folder is still shared with somebody we do not know.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 11009: the vendor's own account was taken ----- */
{id:11009,title:"Our monitoring vendor says their account was taken - what do they need from us",npc:null,from:"Samira Khan",dept:"IT",dept2:"",desk:"IT-3",priority:"High",via:"phone",arrive:0,callerId:"(703) 555-0109",
 src:INCIDENT_SRC.gtig_salesloft,
 opening:"Our monitoring vendor has told us their sales chat integration was compromised in August. They say tokens were taken and our support data may have been accessed. They are asking what we should do.",
 dialog:[
  {q:"Ask what exactly the vendor says was taken and when.",a:"(Tokens, from the ninth to the eighteenth of August. They say one stolen token opened the tokens of every linked organisation, and that ours was accessed on the seventeenth.)",flag:"mechanism"},
  {q:"Ask what data the integration could reach in our systems.",a:"(Support case text: the subject line, the body of the case, and the customer's contact details, company, email, phone and domain.)",flag:"scope"},
  {q:"Ask whether our own tokens appear in what was taken.",a:"(They found 104 of our API tokens in the stolen data. All of them have been rotated, and they found no suspicious activity on any of them.)",flag:"tokens"},
  {q:"Ask how we found out.",a:"(The vendor revoked the connections on the twentieth. We were notified on the twenty-third. The exfiltration was on the seventeenth. That is six days.)",flag:"gap"},
  {q:"Check our own case system for what was pasted into case bodies.",a:"(Credentials, keys and tokens are pasted into support cases by customers and by our own staff. Everything pasted into a case body in that window should be assumed compromised.)",flag:"pasted"},
  {q:"Ask our procedure for a third-party breach of our data.",a:"(It says we lead, not the vendor. It says to identify our own affected systems rather than wait for a list, to revoke our own credentials, to notify our own customers from a channel the vendor does not control, and to tell the DPO.)",flag:"policy"},
  {q:"Ask who our customers need to hear from.",a:"(The account manager, on a number the customer already has. Not a link in an email from the integration.)",flag:"notify"}],
 notes:[
  {t:"IT Tier 2 reported that our monitoring vendor's sales chat integration was compromised between 9 and 18 August; one stolen token opened the tokens of every linked organisation, and our support case data was accessed on 17 August. The vendor revoked the connections on the 20th and notified us on the 23rd, six days after the exfiltration. The exposed data was case subject lines, case body text and customer contact details. 104 of our API tokens were found in the stolen data; all were rotated and none showed suspicious activity. I have made no changes, and the case data we exposed is the question the DPO needs answered. Reassigning to Security Operations and the DPO, and asking account managers to notify affected customers on a number the customer already holds.",good:true},
  {t:"Rotated our tokens and told our customers to be careful.",why:"Rotating was necessary and the notification was vague. A generic warning to customers does not get a customer to ring their bank, and the case bodies in that window contain credentials that need to be treated as public."},
  {t:"Waited for the vendor's list of affected customers before telling anyone.",why:"The vendor's own guidance is that organisations identify their own affected organisations rather than wait to be told. Six days elapsed between the exfiltration and the notification, and every day of waiting is another day of customer exposure."},
  {t:"Checked what was pasted into our case bodies, found the credentials, and escalated to Security Operations and the DPO with the account managers told to call the customers.",why:"That is the complete ticket. The exposure is what our customers typed into a support case, and the case data is the thing that has to be assessed."},
  {t:"Confirmed with the vendor that no data of ours was accessed and closed it.",why:"The vendor said our support data may have been accessed, and our own tokens were in what was taken. Confirming with the vendor that nothing happened is exactly the assumption that the whole supply chain lesson warns against."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.mechanism&&f.scope){ver=30;L.push("You established both how the tokens chained and exactly what data the integration could reach. Those two together define the breach.")}
  else if(f.mechanism||f.scope){ver=20;L.push("You had the mechanism or the data scope. You need both before you can tell a customer what happened to them.")}
  else{ver=8;L.push("You took the vendor's word that they were compromised and did not establish what of ours was in it.")}
  if(f.pasted){pres=25;L.push("You checked what was actually pasted into our own case bodies, which is the part that turns a vendor incident into our incident.")}
  else{pres=15;L.push("You did not look at what our own case bodies contain, and that is where the credentials are.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations and the DPO. We lead this, and our customers have to hear it from their account manager.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 can revoke the integration, but the customer notification and the DPO assessment need the incident team.")}
  else{esc=0;L.push("You closed it alone, and nobody in this organisation told a single customer.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 11010: the service that went down for everyone at once ----- */
{id:11010,title:"Half our internal tools stopped working at the same time and nobody knows why",npc:null,from:"Grace Nwosu",dept:"Operations",dept2:"",desk:"O-02",priority:"High",via:"phone",arrive:0,callerId:"(703) 555-0093",
 src:INCIDENT_SRC.cloudflare_outage,
 opening:"The team wiki, the document portal and the asset system all stopped loading at the same time, about ten past eleven. Some pages work and some do not. The status page says everything is operational.",
 dialog:[
  {q:"Ask exactly which services are affected and which are not.",a:"(Everything that is fronted by the same CDN. The services that are not are fine, including the one hosted on our own servers.)",flag:"pattern"},
  {q:"Ask what the errors look like.",a:"(Some pages return a server error. Some load but take a very long time. One login screen will not load at all, and the captcha on it never appears.)",flag:"errors"},
  {q:"Ask whether this looks like our problem or somebody else's.",a:"(The pattern says it is all behind the same provider. It says it is not us, because our own server-hosted service is fine.)",flag:"provider"},
  {q:"Ask our procedure for a shared-provider outage.",a:"(The procedure says establish the blast radius by which services are affected and which are not, check whether we have a status subscription, and communicate internally with what is known and what is not. It says do not guess at a cause.)",flag:"policy"},
  {q:"Check whether we have a status page subscription or an alert on the provider's status feed.",a:"(We do not. The team found the status page by searching for it, and the status page was itself failing.)",flag:"noalert"},
  {q:"Check our own logs for the failed requests and what they were hitting.",a:"(The failures all come back from the provider's edge. There is nothing in our application logs at all, which is the confirming evidence.)",flag:"logs"}],
 notes:[
  {t:"Operations manager reported that three internal services stopped loading simultaneously at about 11:20 while a fourth, hosted on our own infrastructure, remained up. The pattern identifies a shared front-door provider rather than our own estate. Some requests returned server errors, some were slow, and one login screen failed entirely because its captcha service did not load. The provider's own status page was itself unavailable. I have made no changes to our own services, because our logs show the failures originating at the provider's edge and our own application logs contain nothing. Reassigning to our provider management owner to establish a status subscription and a fallback, and to the service owners to communicate internally what is known.",good:true},
  {t:"Restarted our servers and the services came back, so closed it.",why:"They came back because the provider recovered, not because you did anything. And the next one will take the same four hours because nothing changed about how we find out or how we tell people."},
  {t:"Checked our logs, established the failures are at the provider's edge, and told the service owners what is known and what is not.",why:"That is the ticket. Not guessing at a cause is a real discipline, and telling people what you know is worth more than telling them what you hope."},
  {t:"Escalated to the provider and told everyone to use the cached copies of the wiki meanwhile.",why:"Practical and correct. Cached content keeps people working during an outage, and asking the provider for a case reference is what turns a complaint into a ticket."},
  {t:"Set up a status subscription and a fallback so the next one is visible from the start.",why:"That is the fix for this class of problem and it is a small piece of work. The outage was four hours long and most of that was finding out and telling people."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.pattern&&f.logs){ver=30;L.push("You identified the shared front door from the pattern of which services failed and which did not, and confirmed it in our own logs.")}
  else if(f.pattern||f.logs){ver=20;L.push("You had the pattern or the logs. The logs are what stop you guessing at a cause.")}
  else{ver=10;L.push("You started restarting things, which is a reasonable first move and produces no findings at all.")}
  if(f.policy||f.noalert){pres=25;L.push("You followed the procedure and checked whether we have a status subscription, which is the fix for next time.")}
  else{pres=17;L.push("You established the cause without asking how we find out about the next one, which is the part that makes the outage four hours long.")}
  if(o==="tier2"){esc=20;L.push("Reassigned to the provider management owner and the service owners. This is a provider event with an internal communication duty, not a fault on our systems.")}
  else if(o==="security"){esc=6;L.push("Escalated to security. Our own logs show nothing, which is the evidence that this is not an attack on our estate.")}
  else{esc=8;L.push("Handled it on the desk. For a provider outage with no action for us, that is not unreasonable, but nobody owned the follow-up.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 11011: the update that came from the vendor ----- */
{id:11011,title:"A vendor pushed an urgent update to all our machines - is it real",npc:null,from:"Diego Morales",dept:"Operations",dept2:"",desk:"O-04",priority:"Normal",via:"phone",arrive:0,callerId:"(703) 555-0092",
 src:INCIDENT_SRC.solarwinds,
 opening:"Our phone system vendor has sent an email saying there is a critical security update and we must install it on every machine by end of day. The download link comes from their site. Is that how we should roll it out?",
 dialog:[
  {q:"Ask how the email says to deploy it - which mechanism, which link.",a:"(It says to download the installer from their site and run it on every machine. There is a hash on the page for us to check the download against.)",flag:"mechanism"},
  {q:"Ask what our procedure says about vendor-pushed updates.",a:"(The procedure says updates are deployed by our own management platform, from our own package source, on a schedule. It says we do not ask staff to run an installer from a link in an email, and it says the email channel is for information, not for instructions.)",flag:"policy"},
  {q:"Ask whether the email is authentic and whether the domain matches the vendor's site.",a:"(The sender domain is close to the vendor's but not the vendor's. The link in it goes to a marketing redirect that ends at a page that looks right.)",flag:"domain"},
  {q:"Ask what the vendor's real update process is - do they push updates, or do they publish them?",a:"(They publish them. We consume them through our own deployment pipeline, which is why we know exactly what version every machine is on.)",flag:"publish"},
  {q:"Ask whether any machine has already run it.",a:"(One. A staff member in the loading bay, because they wanted it fixed that minute.)",flag:"one"}],
 notes:[
  {t:"Warehouse supervisor reported a vendor email instructing all staff to download and run a critical security update from a link, by end of day. The sending domain is a look-alike and the link resolves through a marketing redirect. The vendor publishes updates and we consume them through our own deployment pipeline, which is how we know every machine's version. The email channel is for information, not instructions. One machine in the loading bay has already run the installer. No further deployment has been carried out. Reassigning to Security Operations so the one machine can be examined before anything is installed anywhere, and to the service owners to communicate the correct rollout.",good:true},
  {t:"Told everyone to install it, because the vendor said it was critical and it had a hash to check.",why:"A hash on a page proves the download matches the page. It does not prove the page is the vendor's, and the domain in the sender was not the vendor's."},
  {t:"Checked the sender domain and the link, and told people not to install it.",why:"Correct. The rollout still has to happen through our own pipeline, and the machine that already ran it has to be looked at before the instruction goes out."},
  {t:"Blocked the sender, checked the one machine that ran the installer, and escalated.",why:"That is the complete ticket, and the one machine is the piece most people skip."},
  {t:"Compared the file hash with the one published on the vendor's real site and said it matched.",why:"A hash matching a genuinely fetched value is good, but you have to fetch the value from the vendor's real site and not from the page in the email, which is the part where the mistake happens."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.domain&&f.publish){ver=30;L.push("You read the sender domain and checked how the vendor actually delivers updates. Both together told you this was not the vendor.")}
  else if(f.domain||f.publish){ver=20;L.push("You had the domain or the delivery mechanism. Either one alone is a strong signal; the two make the case.")}
  else{ver=9;L.push("You took the vendor's word for it, which is reasonable until the sender address turns out not to be theirs.")}
  if(!f.one){pres=25;L.push("Nothing was installed anywhere and the one machine that already ran the installer is untouched and available to examine.")}
  else{pres=10;L.push("One machine has already run it and that needs to be examined before the instruction goes out to the rest.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. One machine has already executed the installer and that is the machine to look at.")}
  else if(o==="tier2"){esc=10;L.push("Tier 2 can push the genuine update through our own pipeline, but the machine that already ran the installer needs the incident team.")}
  else{esc=6;L.push("Handled on the desk. Blocking the sender is right, and the rollout still has to be done through our own pipeline.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 11012: the role that could read everything ----- */
{id:11012,title:"An application on one of our servers can read every bucket - is that meant to be there",npc:null,from:"Samira Khan",dept:"IT",dept2:"",desk:"IT-3",priority:"High",via:"phone",arrive:0,callerId:"(703) 555-0109",
 src:INCIDENT_SRC.capone,
 opening:"While checking something else I found that the application on our reporting server has a role that can list and read every bucket in the account, including the ones with client data. The app only needs to read one.",
 dialog:[
  {q:"Ask what the application's own role grants, compared with the role it actually uses.",a:"(The policy says it reads one bucket. The role it actually holds can list every bucket in the account and read them all.)",flag:"gap"},
  {q:"Ask how the application obtains its credentials.",a:"(It asks the instance metadata service for them at startup. There is no session token, so any process on that instance can ask for the same credentials.)",flag:"imds"},
  {q:"Ask whether anything on that instance could be made to ask on our behalf.",a:"(The web application on the same instance has a function that fetches a URL the user supplies. That is a server-side request forgery. It would return the metadata response.)",flag:"ssrf"},
  {q:"Ask our procedure for an application role with wider access than the application needs.",a:"(The procedure says the blast radius of a compromise is set by the permissions of the role, not by the code, and that a role with more access than the application needs is a finding on its own.)",flag:"policy"},
  {q:"Ask what a compromised instance would reach.",a:"(Every bucket in the account, including client data. And because the metadata service does not require a session token, it does not even need the instance's own credentials.)",flag:"blast"},
  {q:"Trim the role down to the one bucket the application needs.",a:"(You do it. That is right, and it is also a change to a live application's permissions while the SSRF is still there, with nothing recorded about what the role could do before.)",flag:"trimmed"}],
 notes:[
  {t:"IT Tier 2 reported that the reporting application on our reporting server holds a role that can list and read every bucket in the account, including client data, when the application only requires read access to one. The application obtains its credentials from the instance metadata service at startup without a session token, so any process on the instance can request the same credentials, and the instance hosts a web application with a user-supplied URL fetch that constitutes a server-side request forgery. I have not changed the role, because reducing it while the request forgery is still present, and with no record of the original permissions, removes the evidence and the ability to scope an exposure. Reassigning to Security Operations for the scope assessment and the role correction.",good:true},
  {t:"Trimmed the role to the one bucket and closed the ticket.",why:"You narrowed the blast radius, which is the correct remediation, and you did it before anyone had answered whether anything had already used the wide role, and without recording what it was."},
  {t:"Escalated with the role, the metadata service configuration and the request forgery all documented.",why:"That is the complete picture. The permissions set the blast radius, the metadata service sets who can ask, and the request forgery is how somebody would ask."},
  {t:"Checked the role, found it too wide, and sent it to the platform team to fix in the next sprint.",why:"The gap is real and the timing is the problem. A wide role on an instance with a request forgery is a live condition, not a backlog item."},
  {t:"Revoked the application role entirely, which broke reporting for a day.",why:"You removed the exposure and broke the business. It is the right direction with a worse execution than narrowing the role and recording the original."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.gap&&f.blast){ver=30;L.push("You found the gap between the role and what the application needs, and worked out what a compromised instance could reach.")}
  else if(f.gap||f.blast){ver=20;L.push("You had the permission gap or the reach. The reach is what makes it a finding rather than a tidy-up.")}
  else{ver=9;L.push("You found the role was wide and did not establish who could ask for it.")}
  if(!f.trimmed){pres=25;L.push("Nothing was changed. The original permissions, the metadata configuration and the request forgery are all documented as they are.")}
  else{pres=7;L.push("You changed a live role before anyone had established whether it had already been used, so the scope of any exposure can no longer be established.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. The blast radius of a compromise is set by the role, and nobody has established yet what has used it.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 can correct the role, but the exposure question needs the incident team.")}
  else{esc=0;L.push("You closed it alone, and nobody has asked whether anything has already used those permissions.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 11013: the vendor contract with the wrong reference ----- */
{id:11013,title:"The vendor portal is asking for a reference number our contract does not contain",npc:null,from:"Margaret Liu",dept:"Finance",dept2:"",desk:"F-11",priority:"Normal",via:"phone",arrive:0,callerId:"(703) 555-0091",
 groups:["fraud","security","tier2"],
 src:INCIDENT_SRC.baltimore_oig,
 opening:"Our facilities vendor's portal wants a new payment reference number and a new bank account before it will release our invoice. The email came from their account manager on a domain I cannot verify. I do not want to log in to it.",
 dialog:[
  {q:"Ask what the email says, and where it came from.",a:"(It says their bank has changed and the portal needs to be updated before the next invoice. The address is a personal one at a look-alike domain.)",flag:"email"},
  {q:"Ask what the contract says about how a reference or bank detail change is confirmed.",a:"(It says a reference change is never confirmed by email, and it gives a clause for confirming it against the number in the contract itself.)",flag:"policy"},
  {q:"Ask what the vendor's real account manager's number is in the contract.",a:"(It is in the contract, on page four. The domain in the email is not the domain on the contract.)",flag:"contract"},
  {q:"Ask whether the portal asks for a credential on a page we reached from the email.",a:"(Yes, and the page asks for our portal password and our bank authorisation code as well.)",flag:"credential"},
  {q:"Ask our procedure for a vendor asking to change payment details or to update a portal.",a:"(The procedure says never enter a credential on a portal reached from a request, and never confirm a change from the contact details in the request, and it says to capture the request and refer it to Fraud Operations.)",flag:"policy2"}],
 notes:[
  {t:"Accounts payable specialist reported that our facilities vendor's portal is asking for a new payment reference and a new bank account before releasing an invoice, in an email from a look-alike domain on a personal address, and the portal asks for our portal password and our bank authorisation code. Our contract states that a reference change is never confirmed by email and gives the confirmation clause and the contact number. I did not log in, did not enter the credential, did not update the record, and did not contact the domain in the email. Reassigning to Fraud Operations with the email, the domain registration date and the contract clause.",good:true},
  {t:"Logged in to the portal and entered the password so you could see what they were asking for.",why:"You entered a credential on a page reached from the request. That is precisely what the request was for, and the request also wanted your bank authorisation code."},
  {t:"Called the number in the email to check, and updated the record when they confirmed.",why:"The number in the request is the attacker's number. This is the same callback mistake as Day 9, on a different day and a different story."},
  {t:"Checked the contract, called the number in the contract, and referred it to Fraud Operations without logging in.",why:"That is the complete ticket. The contract holds both the clause and the number, and neither of them is in the request."},
  {t:"Checked the domain, saw it was registered recently, and escalated.",why:"Good instinct. The domain age is a strong signal and it is not the control - the contract's number is the control."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.contract&&f.policy){ver=30;L.push("You read the contract, which holds both the clause and the number, and checked the request against both.")}
  else if(f.contract||f.policy){ver=20;L.push("You had the contract or the procedure. The contract is what gives you a number the attacker does not control.")}
  else{ver=8;L.push("You worked from what the request told you.")}
  if(!f.credential){pres=25;L.push("No credential was entered, no record was updated and nothing was contacted from the request. Everything is intact for Fraud Operations.")}
  else{pres=4;L.push("You entered a credential on a page the request reached you through, which is what the request was for.")}
  if(o==="security"||o==="fraud"){esc=20;L.push("Reassigned to Fraud Operations with the email, the domain age and the contract clause.")}
  else if(o==="tier2"){esc=10;L.push("Tier 2 is reasonable, but a payment-reference change with a credential ask belongs to Fraud Operations.")}
  else{esc=0;L.push("You closed it alone, and the person who sent it does not know yet that we noticed.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 11014: an ordinary network ticket ----- */
{id:11014,title:"A second office cannot reach our internal wiki over the VPN",npc:null,from:"Ahmad Rahimi",dept:"Operations",dept2:"",desk:"O-01",priority:"Low",via:"phone",arrive:0,callerId:"(703) 555-0090",
 src:INCIDENT_SRC.everyday,
 opening:"Our second office cannot get to the internal wiki over the VPN since Friday. Everything else works. The warehouse works. Only the wiki does not.",
 dialog:[
  {q:"Ask what the browser shows when it tries to load the wiki.",a:"(It spins for a while and then says the gateway timed out. Everything else on the VPN is fine.)",flag:"symptom"},
  {q:"Ask whether the office is on a different subnet and whether anything else changed there.",a:"(It is on its own subnet, and there was a firewall rule change on Friday for the warehouse systems.)",flag:"subnet"},
  {q:"Ask our procedure for a service that is reachable from one office and not another.",a:"(It says to work from the difference between the two, and that a rule change is the first thing to check.)",flag:"policy"},
  {q:"Compare the rule that was changed on Friday against what the wiki needs.",a:"(The change was scoped to the warehouse subnet and to the warehouse systems. The wiki is in the same subnet as the warehouse and is matched by the same rule, so it is being sent somewhere it should not.)",flag:"rule"},
  {q:"Run a trace from that office to the wiki and see where the connection goes.",a:"(The connection leaves the office, is accepted by the firewall, and is then handed to a destination that does not answer. It never reaches the wiki host.)",flag:"test"}],
 notes:[
  {t:"Logistics coordinator reported that the internal wiki is unreachable over the VPN from our second office since Friday, while all other services from that office work. A firewall rule was changed on Friday for the warehouse systems, and the wiki shares the warehouse subnet and is matched by the same rule, so it is being sent to a destination it should not reach. This is a configuration issue on our own firewall, not a security incident. No changes were made by me. Reassigned to the network team with the rule identified and the specific change needed to scope it to the warehouse systems only.",good:true},
  {t:"Flushed the VPN concentrator and told him to try again.",why:"The concentrator is not the problem. Everything else on the same VPN works, and a flush is a way of appearing to have done something."},
  {t:"Found the rule, scoped it to the warehouse systems only, and closed it.",why:"Right diagnosis and right fix. The only thing worth adding is that the change was made after checking what else the rule matched, not just what it was meant to match."},
  {t:"Checked the rule and the subnet, and reassigned it to the network team.",why:"That is the ticket. It belongs to whoever owns firewall configuration, and you have told them exactly which rule and exactly what to change."},
  {t:"Opened a firewall rule to let the wiki through from that subnet so it works today.",why:"That works, and it widens the rule that was already too wide, in a change nobody has written down."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.rule&&f.subnet){ver=30;L.push("You compared the Friday rule against what the wiki needs and found that the rule matches more than it was meant to.")}
  else if(f.rule||f.subnet){ver=21;L.push("You had the rule or the subnet difference. The rule is the answer and the subnet is how you found it.")}
  else{ver=12;L.push("You worked from the symptom rather than from what changed on Friday.")}
  if(!f.test){pres=25;L.push("Nothing was changed on the firewall. The rule is as it is, and the network team can see exactly what to change.")}
  else{pres=20;L.push("You ran a trace, which is harmless and worth doing. The firewall rule is still untouched, which is the right outcome for a ticket that belongs to the network team.")}
  if(o==="tier2"){esc=20;L.push("Reassigned to the network team. This is a configuration record on our own firewall and it belongs to whoever owns it.")}
  else if(o==="security"){esc=12;L.push("Escalated to security, which is more than a routing rule needs. There is no indication anything here is malicious.")}
  else{esc=6;L.push("Handled on the desk. The rule stays wrong and the next person in that office will report it again.")}
  return resIR(ver,pres,esc,L)}}];

/* =========================================================
   DAY 11 · REGISTRATION
   ========================================================= */

function day11Setup(ad){addDLs(ad);d2Groups(ad);mxInit(ad);ad.d11=ad.d11||{}}
DAY_DATES[11]="2026-11-04";
DAYS[11]={tickets:TICKETS11,waves:[],setup:day11Setup,model:"ir",
 name:"Day 11: Cloud, Third-Party and Supply Chain",
 desc:"8 tickets drawn from 14: a build pipeline printing secrets into its log, a contractor's public repository, a bucket nobody owns holding our customers' account numbers, a signed update that should not be installed, a model file that opens a shell, a departing employee with 1,200 files, and two ordinary tickets so the day is not only a crisis. Scored on verify, preserve and escalate."};
POOLS[11]={always:[11001,11002,11004],count:8,openers:[11001,11002,11004],req:{}};

WAVE_NAMES[11]=["Something upstream","It reaches further than we thought","The part we own","What we do next"];
WAVE_STARTS[11]=[0,90,180,270];

function introScript11(){const M="Mike Troy";return[
  {t:"card",title:"DAY 11",sub:"Wednesday, 9:05 AM. Cloud, Third-Party and Supply Chain.",ms:2800,at:()=>{placeAfterIntro();const m=S.npc["mike.troy"];Object.assign(m,{x:4,y:4,dir:1});P.dir=0}},
  {t:"say",spk:M,text:"Today is the day where nothing was hacked. Every case on this day, the attack succeeded without breaking into anything. It used a door that was already open, and it was opened by us."},
  {t:"say",spk:M,text:"Here is the shape of it. An action we trusted. An update that was signed. A bucket with no owner. A contractor's personal repository. A file we downloaded from a public hub. Every one of those is normal."},
  {t:"say",spk:"Rick Alvarez",text:"There is a research group that found a CISA contractor's credentials sitting in a public GitHub account. Eight hundred and forty-four megabytes. It had been there for six months and the automated warnings were ignored nine times."},
  {t:"say",spk:M,text:"And there is a company that lost a hundred million people's records because a role on one server could read every bucket, and a web application on that same server would fetch any URL you gave it."},
  {t:"say",spk:M,text:"So the lesson of today is not about being careful with attachments. It is about knowing what our trust is currently attached to, and asking the question nobody asked: who else can use this, and what did they take."},
  {t:"say",spk:M,text:"Three rules again. Capture before you change, because the artefact is often the only copy. Find out who owns it, because the answer changes who you call. And when the answer is a third party, we still lead. We do not hand our customers to somebody else's incident team."},
  {t:"say",spk:M,text:"Two tickets today are just tickets. Take them anyway. The pipeline does not care what kind of day it is."},
  {t:"fn",f:()=>{placeAfterIntro()}}]}

/* IMON addition: the incident days do not use the ordinary "fix / security"
   score. They use verify / preserve / escalate, and the model is named on the
   day so the review knows which axis to draw. */
try{if(typeof renderUI==="function")renderUI()}catch(e){}

/* =========================================================
   DAY 11 · THE PER-TICKER TABLES

   Every ticket needs a caller, a knowledge base article and a
   hint set, or the game shows an empty panel when the player
   asks for help.
   ========================================================= */

Object.assign(CALLER,{11001:"chinedu.eze",11002:"marisol.vega",11003:"sofia.kowalski",11004:"darnell.washington",11005:"chinedu.eze",11006:"ingrid.larsen",11007:"marisol.vega",11008:"carla.diaz",11009:"samira.khan",11010:"grace.nwosu",11011:"diego.morales",11012:"samira.khan",11013:"margaret.liu",11014:"ahmad.rahimi"});

Object.assign(KB,{
11001:{cat:"Security",sub:"CI/CD pipeline",title:"KB0257: A build is printing base64 into the log",steps:["A CI secret that is printed in a build log is public. A public repository publishes its logs.","Decode suspicious output twice. The payload in this class of incident is double-base64 encoded.","Check what the dependency tag resolves to now against what it resolved to before. A tag is a mutable reference, not an immutable guarantee.","Treat every secret in the affected build as compromised. Short-lived workflow tokens expire on their own. The long-lived ones do not.","Pin third-party actions to a full commit hash, not to a version tag.","Preserve the logs. Do not edit them, and hand the whole thing to Security Operations."]},
11002:{cat:"Security",sub:"Credential exposure",title:"KB0258: Credentials found in a public repository",steps:["Credentials in a public repository are compromised from the moment they are published. There is no grace period and no benefit of the doubt.","Every credential in the repository must be assumed taken, including the ones you cannot immediately reach.","Shared systems and partner systems have to rotate on their own schedule. That is a reason to plan the rotation, not a reason to skip it.","Secret scanning and push protection should be on by default for every account, including contractor and personal accounts.","Delete the repository only after the incident team has captured what was in it.","Reassign to Security Operations with the repository, the credential inventory and the alert history."]},
11003:{cat:"Security",sub:"Data exposure",title:"KB0259: A bucket we do not own is holding our customers' data",steps:["Who owns the bucket does not change what we have to do. Our customers' account numbers in an open bucket is a breach whether or not we put them there.","Establish the scale: how many files, how many institutions, and how much is still being added.","Ask whether the data is ours to disclose. If our customers' records are in there, they have to hear it from us before they find it themselves.","Notify the banking partners through their fraud teams, because synthetic identity fraud is what happens next.","A third party cannot delete the bucket for us. Ask them to keep monitoring it and to tell us when it is secured.","Reassign to the DPO and Security Operations."]},
11004:{cat:"Security",sub:"Vendor fraud",title:"KB0260: The vendor record matches the contract and the payment still went wrong",steps:["The system can be internally consistent and still be wrong. A change made through the legitimate system passes every internal check.","Look at the change history in the vendor system: who submitted the contact change, who approved it, and whether the approver verified it out of band.","A procedure that does not require a call back is a procedure that will be skipped. Phone verification and a waiting period are the fix.","Get the bank's suspicious-activity notice in writing, with the reference and the trace numbers. A recall needs all three.","Do not correct the vendor record until the incident team has captured the change history. A corrected record destroys the evidence of how it was changed.","Reassign to Fraud Operations and Security Operations."]},
11005:{cat:"Security",sub:"Supply chain",title:"KB0261: A dependency published a version outside a release window",steps:["A version published outside a planned release is treated as a compromise until proven otherwise.","Read the install script. A postinstall script that fetches and runs remote code is the mechanism, not a curiosity.","The credentials it finds are usually environment variables in the build job. Long-lived tokens are the ones that matter; short-lived ones expire by themselves.","The class is self-propagating. One tainted package publishes tainted versions of others under the maintainer's credentials.","Stop the build and capture the environment. Do not rebuild with the same live credentials still in the job.","Reassign to Security Operations with the versions, the install logs and the credential inventory."]},
11006:{cat:"Security",sub:"Model supply chain",title:"KB0262: A model file downloaded from a public hub executed code",steps:["A model file from a public hub is untrusted code. The format can contain executable instructions that run when the file is loaded.","The safe loader refuses to execute anything during deserialisation. If the model will not load with it, that is the answer.","A workstation that fetches and runs a binary is a workstation with remote access, not a workstation with a bad download.","Check what credentials were in the environment of the session that loaded the model.","Do not delete the model file, the cache or the downloaded binary. The binary and its endpoint are the evidence of what it reached.","Reassign to Security Operations."]},
11007:{cat:"Security",sub:"Third-party access",title:"KB0263: A vendor wants access to our cloud account",steps:["Read what the request actually grants, not how it is described. Account-wide read on every secret and every client account is not a troubleshooting permission.","Compare the grant against what the work needs. The gap between them is the answer.","Support access is granted for one resource at a time, against a named resource, and it expires.","Check the history. Access granted for one host that stayed open for a week after the ticket closed is a pattern, not an oversight.","Read access on a secret is a copy of the secret.","Reassign to Security Operations and to the vendor management owner."]},
11008:{cat:"Security",sub:"Insider risk",title:"KB0264: A departing employee copied files to a personal account",steps:["An exfiltration to a personal account is a reportable event on its own, before any assessment of what the files were worth.","Check whether the destination is shared with an address we do not recognise. That changes the severity from a mistake to something else.","Compare the copying activity with the departure date and with when the account was actually disabled.","Do not close the account before the evidence is captured, and do not ask the person you are investigating to delete anything.","Our offboarding requirement is that the account is disabled on the day of the separation notification. A gap of working days is a process failure.","Reassign to Security Operations and the DPO, and to HR to close the offboarding gap."]},
11009:{cat:"Security",sub:"Third-party breach",title:"KB0265: A vendor's integration was compromised and our support data was in it",steps:["When a third party is compromised, our data in their systems is our incident too. We lead, not the vendor.","Establish what the integration could reach in our systems, and what was actually accessed, and on what date.","The gap between the exfiltration date and the notification date is the detection delay, and it belongs in the report.","Check what our own users pasted into case bodies in that window. Credentials, keys and tokens pasted into support cases should be treated as public after this.","Identify our own affected organisations rather than waiting for the vendor to supply a list.","Notify customers through their account manager, on a number the customer already has.","Reassign to Security Operations and the DPO."]},
11010:{cat:"Availability",sub:"Provider outage",title:"KB0266: Many services failed at the same moment",steps:["Establish the blast radius by which services failed and which did not. A service on our own infrastructure that still works is the strongest evidence available.","Check our own application logs. If they show nothing, the failure is upstream of us.","The provider's status page can fail during its own outage. Have a subscription rather than searching for it.","Do not guess at a cause, and do not restart our own systems in the hope of changing something upstream.","Communicate what is known and what is not, and have a fallback for the content people need to keep working.","Reassign to the provider management owner and the service owners."]},
11011:{cat:"Security",sub:"Vendor updates",title:"KB0267: A vendor sent us a link to install a critical update",steps:["Updates are deployed by our own management platform, from our own package source, on a schedule. The email channel is for information, not instructions.","Never ask staff to run an installer from a link in an email. Never confirm a change from the contact details in the request.","A file hash published on the page in the request proves the download matches that page. It does not prove the page is the vendor's.","Check how the vendor actually delivers updates. If they publish and we consume through our own pipeline, we can always verify the version on every machine.","Check whether any machine has already run it. That machine is the one to examine.","Reassign to Security Operations."]},
11012:{cat:"Security",sub:"Cloud permissions",title:"KB0268: An application role can read more than the application needs",steps:["The blast radius of a compromise is set by the permissions of the role, not by how careful the code is.","Read the effective permissions, not the policy document.","If the application obtains credentials from the instance metadata service without a session token, any process on the instance can ask for the same credentials.","If the same instance hosts a web application with a user-supplied URL fetch, that is a server-side request forgery and it is how somebody would ask.","Establish whether the wide role has already been used before you change it, and record what it was.","Reassign to Security Operations for the scope assessment and the role correction."]},
11013:{cat:"Security",sub:"Vendor fraud",title:"KB0269: A vendor asks us to update a payment reference or a portal",steps:["Never enter a credential on a portal reached from a request. That is what the request is for.","Our contract states that a reference change is never confirmed by email. The contract also holds a contact number that the request does not control.","Check the sending domain against the domain on the contract. A look-alike domain is not the vendor.","Capture the request, including when the domain was registered, and refer it to Fraud Operations.","Do not update the record and do not contact the vendor through the details in the request."]},
11014:{cat:"Network",sub:"Routing",title:"KB0270: A service is reachable from one office and not another",steps:["Work from the difference between the two offices. A subnet change or a rule change on the day it started is the first place to look.","A firewall rule that was meant to match the warehouse systems and also matches the wiki in the same subnet is sending it somewhere it should not.","Compare the changed rule against everything it matches, not just against what it was intended to match.","This belongs to the network team, because it is a configuration record on our own firewall.","Reassign with the specific rule and the specific change needed."]}});

Object.assign(HINTS,{
11001:{about:"Decode the output twice, and check what the version tag resolves to now against what it resolved to before.",hints:["Decode the base64 string twice and see what the field names are.","Check the tag's commit and compare it with the commit it resolved to in February.","Do not edit the logs. Rotate the credentials through the incident team and pin the action to a commit hash."],guide:"basics"},
11002:{about:"Credentials in a public repository are compromised the moment they are published.",hints:["Ask what the repository contained and for how long it was public.","Find out which of the affected systems you can rotate and which belong to partners.","Do not delete the repository or rotate on your own. Reassign to Security Operations."],guide:"basics"},
11003:{about:"Who owns the bucket does not change what we have to do about our customers' data being in it.",hints:["Ask for a sample and find out how many institutions and how much is still being added.","Find out whether any of it is our customers' transaction data.","Reassign to the DPO and Security Operations, and get the banking partners' fraud teams involved."],guide:"basics"},
11004:{about:"The system can be internally consistent and still be wrong. Look at the change history, not at the record.",hints:["Look at who submitted the supplier contact change and who approved it.","Ask for the bank's notice in writing with the reference and trace numbers.","Do not correct the vendor record. Reassign to Fraud Operations."],guide:"basics"},
11005:{about:"A version published outside a release window is a compromise until proven otherwise.",hints:["Read the install script and see what it fetches and runs.","Check which long-lived credentials were in that build environment.","Stop the build and capture it. Do not rebuild. Reassign to Security Operations."],guide:"basics"},
11006:{about:"A model file from a public hub is untrusted code that runs when it is loaded.",hints:["Check whether the format can execute code and what the loader does.","Find out what credentials were in the session that ran it.","Do not delete the file or the binary. Reassign to Security Operations."],guide:"basics"},
11007:{about:"Read what the request actually grants, and compare it with what the work needs.",hints:["Ask what the ticket actually requires and check the grant against it.","Look for previous grants from the same vendor.","Do not approve. Reassign to Security Operations and vendor management."],guide:"basics"},
11008:{about:"Check whether the destination is shared with an address we do not recognise.",hints:["Establish what was copied, when, and whether the account was disabled on the day he left.","Check whether the Dropbox folder is shared with somebody we do not know.","Do not disable the account or ask him to delete anything. Reassign to Security Operations and the DPO."],guide:"basics"},
11009:{about:"We lead this, not the vendor. Our data in their system is our incident.",hints:["Establish what the integration could reach and what was actually accessed on which date.","Check what our own users pasted into our case bodies in that window.","Notify customers through their account manager on a number they already have. Reassign to Security Operations and the DPO."],guide:"basics"},
11010:{about:"Which services failed and which did not is the strongest evidence you will get.",hints:["Check whether anything on our own infrastructure still works, and read our own logs.","Find out whether we have a status subscription for the provider.","Do not restart our own servers. Reassign to the provider management owner."],guide:"basics"},
11011:{about:"The email channel is for information. We deploy updates through our own pipeline.",hints:["Check the sending domain against the domain on the contract.","Find out how the vendor really delivers updates, and check whether any machine has already run the installer.","Do not deploy from a link. Reassign to Security Operations."],guide:"basics"},
11012:{about:"The blast radius is set by the role, not by how careful the code is.",hints:["Read the effective permissions against what the application needs.","Check how the application gets its credentials and whether a request forgery is possible on that instance.","Do not trim the role before anyone has established whether it was used. Reassign to Security Operations."],guide:"basics"},
11013:{about:"The contract holds both the clause and a number the request does not control.",hints:["Read the contract clause on how a reference change is confirmed.","Call the number in the contract, not the one in the request.","Do not log in or enter the credential. Reassign to Fraud Operations."],guide:"basics"},
11014:{about:"Work from what changed on the day it started.",hints:["Find the firewall rule that was changed on Friday.","Compare it against everything it matches, not just what it was meant to match.","Reassign to the network team with the specific change needed."],guide:"basics"}});
