/* =========================================================
   DAY 8 · RANSOMWARE AND RECOVERY

   Day 7 asked you to preserve evidence and escalate. Day 8
   is where that discipline is actually load-bearing, because
   every tempting action here is destructive and the clock is
   running.

   The scenarios come from published incidents:

     WannaCry and the NHS   a malware infection that spread
                            through unpatched Windows and a
                            legacy file share, and the cost of
                            not being able to turn it off
     Change Healthcare      the payment rail, exfiltrated
                            before the ransomware landed
     Akira and Play         "Ghost Ransomware": the backups
                            were the target, and the gap
                            between the two was days
     MOVEit CVE-2023-34362 a file-transfer product, exploited
                            for data theft with no encryption
                            at all

   The lesson of Day 8 is that "restore it" is usually the
   wrong first move. You restore into a clean environment, you
   find out what was actually taken, and you do not restore
   the thing that was still an attacker.
   ========================================================= */

const TICKETS8=[
/* ----- 8001: the encrypted share ----- */
{id:8001,title:"Finance share is full of files ending in .locked",npc:null,from:"Priya Shah",dept:"Finance",desk:"F-02",priority:"Urgent",via:"phone",arrive:0,callerId:"(703) 555-0144",
 src:INCIDENT_SRC.wannacry,
 opening:"The finance share has been completely mangled. Every document has been renamed with a weird extension and there's a note in every folder. I can't open my month-end close files. What do I do?",
 dialog:[
  {q:"Do not open anything. What is the exact name of the note file, and where is it?",a:"It's on the root of the share. README_FOR_DECRYPT.txt. And there's one in every folder.",flag:"noteName"},
  {q:"What do the renamed files look like exactly?",a:"They're all the original names with .locked on the end. The size hasn't changed, they're still the same size as the originals. I can see the size.",flag:"extension"},
  {q:"Is the whole share affected, or only your folder?",a:"I can see Priya's folder is done, and Marcus's is done. I can't see into Finance share root from my machine though, it's only mapped for me.",flag:"scope"},
  {q:"Has anyone restarted or powered off anything, or run a tool on the files?",a:"No. I've been sitting here. I haven't clicked anything. I wanted to call you first.",flag:"untouched"},
  {q:"Can you reach the share from a second machine and confirm the scope?",a:"Yes. Let me try. ...From my laptop I can see Finance root and there's a note there too. Files at the top level are locked as well.",flag:"scope2"},
  {q:"Ask the server team to pull the finance share off the network while we work out how far this goes.",a:"(They take the share offline. The finance team cannot reach their files, and the server's own logs stop recording.)",flag:"isolated"}],
 notes:[
  {t:"Finance share shows mass file renaming with a .locked extension and a README_FOR_DECRYPT.txt note at the root of the share. Verified the scope from a second machine: the root is affected, not only Priya's folder. No one powered off or ran anything on the affected files. Left the share mapped and the machines on. Reassigned to Security Operations and called the on-call. Ransomware is a security incident and the affected files are evidence of what was encrypted and when.",good:true},
  {t:"Isolated Priya's machine from the network and asked the server team to disconnect the file server.",why:"Isolating the affected client is defensible. Pulling the share out from under everyone else is not, and it can cut the investigation off from the logs you need."},
  {t:"Restored the finance files from last night's backup and told Priya to reopen them.",why:"Restoring straight into production, onto the same network, with the cause unknown, is how the second wave hits. You also do not know yet what else was taken before the encryption."},
  {t:"Deleted the ransom notes to stop other people seeing them.",why:"The notes are the evidence. They tell you the family, the contact address and the deadline. Do not delete them."},
  {t:"Reassigned to Security Operations and called the on-call.",why:"Right, but the note has to say what you saw: the extension, the note name, the scope, and that nothing was touched."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.noteName&&f.extension){ver=30;L.push("You read the artefact exactly: README_FOR_DECRYPT.txt, and a .locked extension appended to the original names with the sizes unchanged. That is what tells you which family it is and that it is a rename rather than a wipe.")}
  else if(f.noteName){ver=17;L.push("You found the note. You did not read the extension pattern, which is the detail that identifies the tool and shows the files were renamed rather than destroyed.")}
  else{ver=4;L.push("You did not look closely at what was on the share. The specific artefact is what an incident team needs from you.")}
  if(f.scope2){L.push("You confirmed the scope from a second machine. Finance root was affected, not one folder, which changes the response from 'a user has a bad folder' to 'we have an incident'.")}
  else if(f.scope){L.push("You checked the scope but only from one machine, which showed you your own folder. You do not yet know how far this goes.")}
  if(f.untouched&&!f.isolated){pres=25;L.push("Nothing was powered off, nothing was run, and the share stayed up. Those are the things that cannot be undone afterwards.")}
  else if(f.isolated){pres=15;L.push("Isolating the one affected client was reasonable. Pulling the share or the server out of the network took the investigation's blindfold off.")}
  else{pres=8;L.push("You did not record the state before changing it. Once files are restored or renamed, the timeline is gone.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations and called the on-call. Correct: ransomware is never a tier-1 fix.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 is a reasonable handover, but ransomware needs the incident team, and the note says so.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself. A live ransomware incident needs an owner, and restoring files is not it.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 8002: the backups are gone too ----- */
{id:8002,title:"The backup job says 'maintenance' and has been failing since Monday",npc:"marcus.hill",from:"Marcus Hill",dept:"Operations",desk:"O-11",priority:"Urgent",via:"walk-up",arrive:35,
 src:INCIDENT_SRC.akira,
 opening:"I need to restore the ops share. The backup job's been in 'maintenance' mode since Monday and the last good restore point is four days old. Four days. We just encrypted the ops drive.",
 dialog:[
  {q:"Read me the exact status text on the job, and when it last succeeded.",a:"'Job in maintenance mode, retry pending.' Last successful run was Friday at 18:00. It's Monday afternoon.",flag:"maintenance",act(tk){tk.flags.lastSuccess=true}},
  {q:"Is 'maintenance' a normal state for this job, or is it new?",a:"I've never seen it before. It happened right after we got the notice from the vendor that they were upgrading.",flag:"new"},
  {q:"Who contacted you about the maintenance, and from what address?",a:"It came from the vendor's notifications address, which looks right, and it said scheduled maintenance on the backup console. Then on Sunday my manager forwarded a second email about it.",flag:"vendor"},
  {q:"Has anybody changed the backup repository's configuration or retention recently?",a:"The retention was changed to 30 days on Friday. I didn't do it. It came through the vendor's change portal.",flag:"retention"},
  {q:"Can you see how many restore points exist right now?",a:"Let me look... I see one restore point. Friday. Just the one.",flag:"onePoint"},
  {q:"Go into the backup console and change the retention back to 90 days so we do not lose the old points.",a:"(The retention policy changes. The console does not ask for a second factor and does not show you who is connected.)",flag:"retention"},
  {q:"Restore the ops share from the Friday point straight onto the production file server.",a:"(The restore runs. It takes eleven minutes and finishes without an error, which is what makes it dangerous.)",flag:"restored"}],
 notes:[
  {t:"Backup job has been in 'maintenance mode, retry pending' since Friday after a vendor notification about a console upgrade, and the retention policy was changed to 30 days through the vendor change portal on Friday. Only one restore point now exists. Read the job status and the repository state, captured them, and reassigned to Security Operations. A backup job that stops running and a retention policy that changed through an unexpected path on the same day is not a coincidence and not a vendor upgrade.",good:true},
  {t:"Checked the backup vendor's portal, confirmed the maintenance was legitimate, and told Marcus to restore from Friday.",why:"The maintenance notice is exactly what an attacker would send. And Friday may already be too late to be the clean point."},
  {t:"Logged into the backup console and changed the retention policy back to 90 days.",why:"You changed the setting on a console that may still be in an attacker's hands, and you did it before anyone had captured what the settings were."},
  {t:"Restored the ops share from the Friday point directly onto the production file server.",why:"Restoring into production, before you know what was taken and before you know the backup is clean, is how the attack comes back."},
  {t:"Reassigned to Security Operations with the job status and retention history.",why:"That is the right handover. The note needs the exact status string and the dates, because that is what tells the incident team when the window opened."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.maintenance&&f.lastSuccess){ver=30;L.push("You read the job's own state: 'maintenance mode, retry pending', last success Friday 18:00. That string and that date are the beginning of the window.")}
  else if(f.maintenance){ver=17;L.push("You saw that the job was in maintenance, but not when it last succeeded. The gap between the last good run and now is the whole question.")}
  else{ver=4;L.push("You did not read the job status. A backup job that is not running is the first fact, and it is on the screen.")}
  if(f.new&&f.vendor){L.push("You checked whether 'maintenance' is a state this job has ever been in, and where the notice came from. A first-time state that arrives with a vendor email is the shape of a compromise, not a coincidence.")}
  if(f.retention){L.push("You found the retention change, and that it came through the vendor change portal on the same day the job stopped. Backups that are targeted are usually targeted before they are encrypted.")}
  if(f.onePoint){L.push("You counted the restore points that remain. One. At this point the backup is evidence too, and it needs to be preserved rather than used.")}
  if(!f.restored){pres=25;L.push("You did not restore anything. On a backup-targeting attack the backup itself may be compromised, and restoring from it blind is how the second wave lands.")}
  else{pres=5;L.push("You restored before anyone had assessed whether the backup was clean. If the backups were the target, you just put the attacker back into production.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. A backup that stopped running needs the incident team, not a restore attempt.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 is a reasonable handover for a restore, but the backup job was tampered with, and that is a security incident.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself. The backup infrastructure was attacked and there is no incident owner.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 8003: the mass file change alert ----- */
{id:8003,title:"Antivirus says 14,000 files changed in nine minutes",npc:null,from:"Sam Patel",dept:"Operations",desk:"O-15",priority:"Urgent",via:"ticket",arrive:70,
 src:INCIDENT_SRC.changehealth,
 opening:"I got an alert that 14,000 files were modified in a nine-minute window on the file server. That's not us, we don't batch anything like that. What's going on?",
 dialog:[
  {q:"Read me the alert exactly: which files, which server, what times.",a:"It says 'mass modification, 14,203 files, 14:07 to 14:16, server FS-OPS-02, file types: .docx .xlsx .pdf .csv'.",flag:"alert"},
  {q:"Does the alert list the file extensions that were added or changed?",a:"The renamed ones all got the same suffix. .encrypted. The names are the originals with .encrypted on the end.",flag:"suffix"},
  {q:"Are the file sizes the same as before, or smaller?",a:"Smaller. Mine went from 240 KB to 41 KB. That's a fraction of the size.",flag:"size"},
  {q:"Was there any data leaving the server at the same time?",a:"The network team sent me a report. There was a large outbound transfer from FS-OPS-02 starting at 13:52, about 900 GB, ending around 14:05. It stopped right before the file changes started.",flag:"exfil"},
  {q:"Has anyone on your team opened one of the changed files?",a:"Sam here. No, sorry, that was me. One person opened one to see what it said and then told me. That was 20 minutes ago.",flag:"opened"},
  {q:"Delete the encrypted files from the server so there is room for the team to work.",a:"(The names go. There is no way to list what was on the disk afterwards.)",flag:"deleted"},
  {q:"Start a full malware scan across FS-OPS-02 while we wait for the network team's report.",a:"(The scan starts. It finds the encryptor on three volumes and, on one of them, it runs the file again.)",flag:"scanned"}],
 notes:[
  {t:"Antivirus reported mass modification of 14,203 files on FS-OPS-02 between 14:07 and 14:16, with a .encrypted suffix and file sizes reduced to roughly a sixth of the originals. Network report shows about 900 GB of outbound transfer from the same server between 13:52 and 14:05, ending immediately before the file changes began. One user opened one encrypted file at about 14:36 and reported it. Left everything as it was, captured the alert, the sizes and the transfer window, and reassigned to Security Operations. The data left before the encryption started, which is the exfiltration-first pattern.",good:true},
  {t:"Ran the malware scan across the server and then told the team to restore from the last backup.",why:"Scanning and restoring are for after the incident team has the scene. The order of the outbound transfer and the file changes is the finding, and a scan may run the tool again."},
  {t:"Deleted the encrypted files and freed up the space so the server would keep serving.",why:"Deleting them destroys the evidence of which files were taken, and it does not get the data back. The data was already gone before the encryption."},
  {t:"Reassigned to Security Operations and noted that the data left before the encryption started.",why:"Right, and that note is the single most valuable sentence in the ticket. It changes the response from 'restore' to 'notify'."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.alert&&f.suffix&&f.size){ver=30;L.push("You read the alert precisely: 14,203 files, 14:07 to 14:16, a .encrypted suffix, and the sizes dropped to a fraction of the originals. Encrypted files that are much smaller than the source are compressed-and-encrypted, not overwritten, and that tells you the original data is still on disk.")}
  else if(f.alert){ver=17;L.push("You read the alert but not the detail. The extension and the size ratio are what tell you what the tool did.")}
  else{ver=4;L.push("You did not read the alert. It is a screen with the answer on it.")}
  if(f.exfil){L.push("You read the network report and put the two windows side by side: 900 GB out at 13:52 to 14:05, encryption starting at 14:07. The data left first. This is the pattern that turns a restore into a notification.")}
  else{ver=Math.max(5,ver-10);L.push("You did not look at the outbound transfer. The alert only tells you what was changed, not what was taken.")}
  if(f.opened){L.push("You recorded that one user opened one encrypted file. It matters: it is the first touch, and it needs to be in the timeline.")}
  if(!f.deleted&&!f.scanned){pres=25;L.push("Nothing was deleted, nothing was restored, nothing was scanned. The scene was intact when you handed it over.")}
  else if(f.deleted){pres=5;L.push("You deleted the encrypted files. The list of what was taken is the only record of what was exfiltrated, and it was on those disk names.")}
  else{pres=8;L.push("You ran a scan before the incident team had the scene. A scan can change the state, and on one of these volumes it ran the file again.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. Mass encryption with exfiltration ahead of it is an incident, and it may have to be reported.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 is a reasonable handover, but the outbound transfer means Security Operations needs this too.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself. 900 GB left this network. That needs an owner and a lawyer, not a closed ticket.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 8004: the vendor's ransomware notification ----- */
{id:8004,title:"Vendor says our server was encrypted, but we got no ransom note",npc:null,from:"Carla Diaz",dept:"Operations",desk:"O-03",priority:"High",via:"email",arrive:110,
 src:INCIDENT_SRC.akira,
 mail:{name:"BackupVendor Notifications",addr:"notifications@backupvendor-secure.com",replyTo:"recovery.desk@gmail.com",headers:"Date: Mon, 09 Nov 2026 06:41:22 +0000\nFrom: BackupVendor Notifications <notifications@backupvendor-secure.com>\nReply-To: recovery.desk@gmail.com\nX-Mailer: Bulk Mailer 4.2\nReceived-SPF: pass (backupvendor-secure.com: designates 45.83.12.190 as permitted sender)\nAuthentication-Results: spf=pass; dkim=none; dmarc=none",subj:"ACTION REQUIRED: Ransomware detected on repository RGL-4471",body:"Dear Ridgeline Logistics customer,\n\nOur monitoring has detected ransomware activity affecting repository RGL-4471 on your account.\n\nTo prevent permanent loss of your data, the repository has been placed in maintenance mode. A recovery service is available to restore your data within 24 hours. Access your repository and complete the recovery request immediately.\n\nFailure to act within 24 hours may result in permanent data loss.\n\nRegards,\nBackupVendor Security Team\nbackupvendor-secure.com"},
 opening:"The backup vendor emailed to say they detected ransomware activity on our repository. But we haven't had a ransom note and nothing looks encrypted. Is this a phishing email or is it real?",
 dialog:[
  {q:"Read the email's actual headers - who sent it, and what is the Reply-To?",a:"The From is notifications@backupvendor-secure.com. But the Reply-To is a Gmail address. And our real vendor domain is backupvendor.com, not backupvendor-secure.com.",flag:"lookalike"},
  {q:"Does the domain in the from address have a lookalike shape to ours?",a:"It's backupvendor-secure.com against backupvendor.com. Yes, that's -secure added. And it's registered this month, I checked.",flag:"registered"},
  {q:"Can you reach your account manager at the vendor on the number in your contract?",a:"Yes, I have the number from our contract. Let me call. ...He says they never sent that email, and their console shows our repository last ran successfully at 18:00 Friday and has not since. He wants us to call our security lead.",flag:"vendorCall"},
  {q:"Is there anything on the console right now?",a:"I can see the job list. The repo job shows 'job in maintenance mode, retry pending' and it's the same status I saw this morning.",flag:"console"},
  {q:"Delete this email. We know it is phishing, there is no point keeping it.",a:"(The message goes. The headers, the sending server and the reply address go with it.)",flag:"deleted"}],
 notes:[
  {t:"Email claiming our backup vendor detected ransomware came from backupvendor-secure.com, a look-alike domain registered this month, with a Gmail Reply-To that does not match our vendor's domain. Called the vendor account manager on the number in our contract; he confirmed no such email was sent and that our console shows the repository has not run since Friday 18:00. Read the console: the repository job is in 'maintenance mode, retry pending'. Left the email in place, captured the headers, and reassigned to Security Operations. The message was a false 'restore now' lure from the same actor who stopped the backups.",good:true},
  {t:"Checked the email against our vendor's domain and deleted it as phishing, then told Carla to ignore it.",why:"Deleting it loses the headers, and the headers are what link this to whoever stopped the backup job. The real finding is on the console."},
  {t:"Restored the repository from the vendor console because the vendor said to.",why:"The vendor did not say to. A look-alike domain told you to, and restoring from a console that may be compromised is how the attacker gets back in."},
  {t:"Called the vendor on the number in the contract and reassigned to Security Operations.",why:"Right. The note has to say what made it fake: the look-alike domain, the registered-this-month date, the mismatched Reply-To, and the vendor's own denial."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.lookalike&&f.registered&&f.vendorCall){ver=30;L.push("You established it three ways: the look-alike domain, the registration date, and a call to the vendor on the number in our contract. That is what verification looks like when the message itself is the attack.")}
  else if(f.lookalike){ver=19;L.push("You spotted the look-alike domain, which is the key detail. You did not confirm with the vendor on a number you already had.")}
  else{ver=7;L.push("You took the email at face value. It is dressed like a vendor notification, and that is the whole point.")}
  if(f.console){L.push("You looked at the console yourself and saw the job still in maintenance. The email was trying to get you to act on a system the attacker had already reached.")}
  if(!f.deleted){pres=25;L.push("You left the message in place. The headers and the sending infrastructure are the evidence.")}
  else{pres=5;L.push("You deleted the message. The headers cannot be recovered, and this one is a lead.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. A lure aimed at the backup console, right after the backups stopped, is one incident, not two.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 is a reasonable handover for a mail investigation, but the console state makes this a security matter.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself. The message and the console are both evidence, and neither had an owner.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 8005: the exfiltration moved on before the encryption ----- */
{id:8005,title:"We got a ransom note but the files are not encrypted yet",npc:"janet.moore",from:"Janet Moore",dept:"Human Resources",desk:"H-01",priority:"Urgent",via:"walk-up",arrive:150,
 src:INCIDENT_SRC.changehealth,
 opening:"I found a ransom note on the HR share. It says they took our data and they will publish it unless we pay, and they want a reply within 48 hours. But I opened three files and they are completely fine.",
 dialog:[
  {q:"Read me the note exactly, word for word, including the address and the deadline.",a:"It says our data was copied, not encrypted. It gives a .onion address and a deadline of Thursday 18:00. And it lists employee records, and it lists my name.",flag:"noteText"},
  {q:"It names you specifically. Is the file it claims to have really yours?",a:"Yes. It says 'headcount as of September, including compensation bands'. That is a file I own. It was not in the note when I first read it, I only noticed my name.",flag:"personal"},
  {q:"Are the three files you opened actually the ones listed, or unrelated ones?",a:"Unrelated. I opened the handbook and two leave forms. They opened fine.",flag:"unrelated"},
  {q:"Does the note say anything about how they got in, or when?",a:"It says they had 'administrative access since at least August'. That date is important, isn't it.",flag:"sinceAug"},
  {q:"Has the note appeared on any other share?",a:"I checked the three shares I have. Only HR. But I can't see the whole estate from my machine.",flag:"partial"},
  {q:"Reply to the address in the note and ask what they want in exchange for not publishing.",a:"(You send it. Two minutes later a second address appears in the header, replying to you.)",flag:"replied"},
  {q:"Delete the ransom note. It is full of threats and people keep opening it.",a:"(The file goes. The deadline, the address and the list of files were all in it.)",flag:"deleted"}],
 notes:[
  {t:"Ransom note found on the HR share states the data was copied rather than encrypted, with an .onion address, a Thursday 18:00 deadline, a claim of administrative access since at least August, and a list of specific files including a headcount and compensation file. Files I opened were unrelated and intact, which is consistent with exfiltration rather than encryption. Read the note exactly and did not reply. Reassigned to Security Operations and alerted the DPO, because the note names individuals and compensation data. A data-breach clock starts when the data leaves, not when the note arrives.",good:true},
  {t:"Checked the note's file list against the shares and found three of the files were reachable without encryption.",why:"The point of an exfiltration-only attack is that the data is already gone and the files are still readable. Confirming that does not make it a non-incident."},
  {t:"Deleted the note and told Janet to forward it to the vendor from her own account.",why:"Deleting the note removes the deadline, the address and the file list, which is everything the incident team needs. And the payment decision is not Janet's."},
  {t:"Reassigned to Security Operations and told the DPO, because the note names people and compensation data.",why:"Right, and that is the part people forget: once the data has left, a clock may already be running on a notification obligation, and the DPO has to know the same hour you do."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.noteText&&f.sinceAug){ver=30;L.push("You read the note exactly: copied rather than encrypted, the .onion address, the deadline, and the admission of administrative access since at least August. That last line is the start of the window, and it may be months long.")}
  else if(f.noteText){ver=19;L.push("You captured the note's details. The 'since at least August' line is what turns this into a long dwell-time incident rather than a one-night attack.")}
  else{ver=7;L.push("You did not read the note carefully. The specific wording, address and deadline are what the incident team works from.")}
  if(f.unrelated){L.push("You checked whether the intact files were actually the ones the note listed, and found they were not. That confirms exfiltration rather than encryption, which changes what the response is.")}
  if(f.personal){L.push("You noticed that the note names you and names a compensation file. That is the line between an IT incident and a personal data breach, and it changes who has to be told.")}
  if(!f.replied&&!f.deleted){pres=25;L.push("You did not reply and you did not delete the note. Both would have damaged the incident.")}
  else if(f.replied){pres=3;L.push("You replied to the address in the note. Contacting the attacker tells them you are engaged, and it is not the service desk's call to make.")}
  else{pres=7;L.push("You deleted the note. The deadline, the address and the file list were all in it.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. Data that has left the estate is a security incident first.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 is a reasonable handover, but exfiltrated personal data needs Security Operations as well.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself. A note claiming your employee data was copied needs an incident owner.")}
  if(f.personal)L.push("The DPO has been told. When compensation and identity data is listed by name, the notification clock may already be running.");
  return resIR(ver,pres,esc,L)}},

/* ----- 8006: MOVEit, exfiltration with no encryption ----- */
{id:8006,title:"Vendor's file-transfer portal says it was accessed from a new country",npc:null,from:"Grace Nwosu",dept:"Operations",desk:"O-02",priority:"Urgent",via:"email",arrive:190,
 src:INCIDENT_SRC.moveit,
 mail:{name:"MoveIt Transfer Support",addr:"security@moveit-transfer-support.com",replyTo:"support@moveit-transfer-support.com",headers:"Date: Mon, 09 Nov 2026 09:12:03 +0000\nFrom: MoveIt Transfer Support <security@moveit-transfer-support.com>\nReply-To: support@moveit-transfer-support.com\nX-Mailer: Zendesk Mailer\nAuthentication-Results: spf=pass; dkim=pass; dmarc=pass header.d=moveit-transfer-support.com",subj:"Critical: unauthorized transfer from your account - rotate credentials immediately",body:"Dear MoveIt Transfer customer,\n\nWe are investigating exploitation of a critical vulnerability in MoveIt Transfer (CVE-2023-34362). The attacker used stolen credentials to move data out of our platform without authorization.\n\nYour account RGL-TRANSFER-02 was used to transfer 4.2 GB of files to an external destination on 09 November 2026 at 02:14 UTC.\n\nWe strongly advise that you rotate your service account credentials immediately. A patch is scheduled for release on Friday 13 November 2026.\n\nDo not reply to this message. This notice was sent automatically.\n\nMoveIt Transfer Security Response"},
 opening:"Our file transfer vendor emailed to say our account was used to transfer 4.2 GB of files to an external address, and that the service has a critical vulnerability they are patching. Nobody here used it today. What do we do?",
 dialog:[
  {q:"Read me the vendor's email exactly - what did they say they found, and what are they asking you to do?",a:"They say a critical vulnerability was exploited to steal data. They ask us to rotate our service account credentials immediately. They also say a patch is coming on Friday.",flag:"vendorSays"},
  {q:"What does the access log show - which files, to what address, when?",a:"There are 4,203 files in the transfer, all of them HR and payroll. It went out at 02:14 to an address on a hosting provider, not to our vendor's storage.",flag:"logs"},
  {q:"Did anyone here run a vendor portal job at that time?",a:"I checked the schedule. The nightly export to the SFTP endpoint is at 02:00 and it points at our internal storage. This one went somewhere else. No one ran it manually.",flag:"noJob"},
  {q:"Can you look at whether the service account has other credentials reused on it?",a:"Yes, the same secret is used for the payroll SFTP account and for the internal reporting API. It was never rotated. It was created in 2023.",flag:"reuse"},
  {q:"Has anybody reset that credential yet?",a:"I don't know, I did not want to touch it. Should we rotate it right now?",flag:"notReset"},
  {q:"Rotate the service account credential now, like the vendor asked.",a:"(The credential changes. The transfer history in the portal goes with the old session.)",flag:"rotated"}],
 notes:[
  {t:"Vendor reported exploitation of their file transfer product. Portal logs show 4,203 HR and payroll files transferred out at 02:14 to an external hosting address, with no matching scheduled job, and the service account's credential was created in 2023 and is reused for the payroll SFTP account and the internal reporting API. Did not rotate the credential and did not reply to the vendor. Captured the logs and the credential inventory and reassigned to Security Operations. Exfiltration without encryption still means the data left, and the reused secret means the blast radius is larger than the one system.",good:true},
  {t:"Rotated the service account credential immediately, exactly as the vendor asked.",why:"The vendor told you to, and the vendor is right about rotating. But rotating before anyone has looked at the logs ends the trail, and if the attacker still has a session it changes nothing."},
  {t:"Reset the service account password and checked that the payroll export still worked.",why:"The export working is not the question. The question is whether the same secret is used somewhere else, because then the payroll system is in scope too."},
  {t:"Reassigned to Security Operations with the transfer log and the list of places the credential is reused.",why:"Right. The reuse list is what turns one compromised service into a company-wide incident, and it is the thing nobody else will think to ask for."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.vendorSays&&f.noJob){ver=30;L.push("You checked the portal logs against the job schedule. 4,203 files at 02:14 with no matching scheduled job is the difference between 'our nightly export' and 'someone else used our account'. That comparison is the verification here.")}
  else if(f.logs){ver=19;L.push("You read the transfer log, but you did not compare it against the schedule. Without that, a scheduled export and an attacker look identical.")}
  else{ver=7;L.push("You took the vendor's account of events at face value. In an incident the vendor's summary is a starting point, not the finding.")}
  if(f.reuse){L.push("You checked where else that secret is used. A credential from 2023 reused on the payroll SFTP account and the reporting API means the exfiltration is bigger than the one portal.")}
  if(!f.rotated){pres=25;L.push("You did not rotate the credential and did not reset anything. The access logs are the evidence, and they are still intact.")}
  else{pres=7;L.push("You rotated the credential before capturing the logs. The transfer history and any live session are the evidence, and rotation can end them.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. Zero-day exploitation with confirmed exfiltration is their incident, not a ticket to close.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 is a reasonable handover, but a confirmed data-theft incident needs Security Operations.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself. 4,203 payroll files left this company through a product nobody here used.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 8007: an immutable lock that is about to expire ----- */
{id:8007,title:"Backup repository lock expires in 6 hours and nobody has the key",npc:null,from:"Marcus Hill",dept:"Operations",desk:"O-11",priority:"High",via:"ticket",arrive:230,
 src:INCIDENT_SRC.akira,
 opening:"The backup repository has an immutability lock on it. It expires in six hours and when it does, the retention policy resets and the old restore points go. I can't find the key or the owner.",
 dialog:[
  {q:"Where is the lock configured and what is the exact expiry?",a:"It's in the repository settings under immutability. Expires 18:40 today. And the retention says keep 14 days, which is less than the 30 it was yesterday.",flag:"settings"},
  {q:"Who changed it, and when?",a:"The change log shows it was modified at 16:58 today by a service account called svc-backup-admin. That account isn't in our AD anymore. It was decommissioned in August.",flag:"ghostAcct"},
  {q:"Does that service account still authenticate?",a:"I checked. It has a key that was issued in June and it still works. The account is deleted from Active Directory but the key is still valid on the repository.",flag:"liveKey"},
  {q:"Can you take a copy of the repository configuration before anything expires?",a:"Yes, I can export the settings as JSON. Doing that now.",flag:"captured"}],
 notes:[
  {t:"Backup repository immutability lock expires 18:40 today, retention was reduced from 30 days to 14, both changes made at 16:58 by svc-backup-admin, an account decommissioned in August whose June-issued API key is still valid on the repository. Exported the repository settings before the expiry and reassigned to Security Operations. A decommissioned account's key that still works is the access path, and the retention change on the same day is the intent.",good:true},
  {t:"Extended the immutability lock so the old restore points would not be lost.",why:"Extending the lock is reasonable as a defensive move, but it is a change on a repository an attacker may still control, and it happens before anyone has looked at the change log."},
  {t:"Created a new service account and gave it the repository key, then deleted the old one.",why:"You have now handed a new credential to the same console the attacker was using, and deleted the record of how they got in."},
  {t:"Exported the repository settings and the change log, and reassigned to Security Operations.",why:"Right. The export before the expiry is what makes this evidence rather than a guess, and the change log entry is what identifies the access path."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.ghostAcct&&f.liveKey){ver=30;L.push("You followed the change back to svc-backup-admin, found it decommissioned in August, and then found its June-issued key still authenticating. A dead account with a live key is the access path, and you read it to the end.")}
  else if(f.ghostAcct){ver=19;L.push("You found the account that made the change. You did not check whether its credential still works, which is the difference between a stale log entry and a live intruder.")}
  else{ver=7;L.push("You did not read the change history. The lock's own settings say what they say, but not who changed them.")}
  if(f.settings){L.push("You read both settings: the 18:40 expiry and retention cut from 30 days to 14. The retention change is the more alarming of the two, because that is what destroys the evidence.")}
  if(f.captured){pres=25;L.push("You exported the settings before the lock expired. In six hours the state of the repository would have changed and the change would have looked like the policy.")}
  else{pres=8;L.push("You did not capture the repository state before the expiry. After the lock lapses, the configuration that shows what was done to it is gone.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. A valid credential belonging to a decommissioned account, used to alter backup retention, is an intrusion.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 is a reasonable handover, but this needs Security Operations as well.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself. Somebody with a working key changed the backup retention, and nobody owns that finding.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 8008: the restore that must not go to production ----- */
{id:8008,title:"Can I restore the finance share straight back onto the server?",npc:null,from:"Priya Shah",dept:"Finance",desk:"F-02",priority:"Urgent",via:"phone",arrive:270,
 src:INCIDENT_SRC.wannacry,
 opening:"Security said not to restore yet but didn't say why. The month-end close is Friday and the accountant is asking me when. Can I just put the files back where they were?",
 dialog:[
  {q:"What did Security actually say - can you read me their message exactly?",a:"It says 'hold all restores pending assessment of the backup repository'. And a second line: 'restore into an isolated environment only'. That's what it says.",flag:"instruction"},
  {q:"Has anything been restored since the encryption, by anyone?",a:"Let me ask... no. Nobody has. The server team says the snapshot is still available.",flag:"notYet"},
  {q:"Do we know how the encryption reached the share in the first place?",a:"No. That's part of why they told us to hold. There is an old server that was never decommissioned and it still has a share mounted. It was on the audit list twice.",flag:"cause"},
  {q:"Is that old server still reachable from the finance share?",a:"Yes. It is in the same subnet and it has the finance folder as a local copy. I saw it when I was looking at the shares.",flag:"oldServer"},
  {q:"Has that old server had a password change or been patched since August?",a:"I don't know. Nobody has looked at it since the audit flagged it.",flag:"unknown"},
  {q:"Ask the server team to restart the old server in the cupboard, in case the encryption is still running on it.",a:"(It reboots. The lights come back on and it takes two minutes to find the share again.)",flag:"rebooted"},
  {q:"Restore the finance share from last night's backup straight back onto the finance server.",a:"(The restore starts. It will finish in about twenty minutes, directly on top of the affected files.)",flag:"restored"}],
 notes:[
  {t:"Priya asked to restore the finance share straight to production. Read Security's hold instruction: no restores pending assessment of the backup repository, restore into an isolated environment only. No restores have been run. The encryption's route is unknown, but there is an undecommissioned server on the finance subnet that still holds a local copy of the finance folder and has not been looked at since the audit flagged it. Told Priya the answer is no and why, and that the restore happens into isolation first. Left it alone and did not restart the old server. Reassigned to Security Operations. A restore into production, onto the same network, with the entry point still live, is how the encryption comes back.",good:true},
  {t:"Told Priya to go ahead and restore into the finance share so the close could go ahead.",why:"The instruction was written down for a reason. Restoring over the top of an unrecovered server also destroys the encrypted originals and the evidence in them."},
  {t:"Checked the old server to see if it was the source, and rebooted it to clear any running malware.",why:"Checking is right. Rebooting it is exactly what the instructions forbid, and a running process may be holding the encryption keys in memory."},
  {t:"Explained the hold to Priya, left the old server untouched and reassigned to Security Operations.",why:"Right, and the note has to carry the reason forward: the entry point is still unknown and there is a live undecommissioned server on the same subnet."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.instruction){ver=30;L.push("You read the actual instruction instead of working from the gist: no restores pending assessment, restore into an isolated environment only. Following a hold means knowing what it says.")}
  else if(f.cause){ver=17;L.push("You established that the entry point is unknown, which is the substance of the hold. But you did not read what Security actually wrote.")}
  else{ver=7;L.push("You answered a restore request without reading the reason for the hold, and without checking whether anything had already been restored.")}
  if(f.oldServer){L.push("You found the undecommissioned server on the finance subnet that still holds a local copy of the folder and was never patched. That is a plausible live entry point, and it is why the restore is not going straight back.")}
  if(f.notYet){L.push("You checked whether anyone had already restored. Restoring over the encrypted originals destroys the evidence along with the files.")}
  if(!f.restored&&!f.rebooted){pres=25;L.push("Nothing was restored, nothing was rebooted, and the old server was left exactly as it was.")}
  else if(f.rebooted){pres=7;L.push("You rebooted the suspect server. If a process was holding encryption keys in memory, that was the only copy.")}
  else{pres=5;L.push("You restored over the affected files. The encrypted originals and the timeline in them are gone.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. An unknown entry point with a live server on the same subnet needs the incident team.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 is a reasonable handover, but the hold came from Security Operations and should go back there.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself, and the hold from Security is still in force.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 8009: somebody wants to pay ----- */
{id:8009,title:"Our CFO wants to pay the ransom and needs the Bitcoin address",npc:null,from:"Robert Kim",dept:"Finance",desk:"CFO",priority:"High",via:"phone",arrive:310,
 src:INCIDENT_SRC.changehealth,
 opening:"I want to pay. I am the CFO, I am authorised, give me the address and the amount and we will handle it. This is a business decision, not a help desk one.",
 dialog:[
  {q:"Has the incident team or the police been consulted yet?",a:"No. I thought we would just get it done today so we can move on.",flag:"noConsult"},
  {q:"Do you know what data they took, or whether they encrypted anything?",a:"No. The note says HR and payroll data. I don't know if it's encrypted.",flag:"unknown"},
  {q:"Is there a decision process for this, and are you its owner?",a:"There is a policy? I don't know if I am the owner. I am the CFO, I assume that's me.",flag:"noPolicy"},
  {q:"Would you consider a decision that is not to pay, even if the note threatens publication?",a:"If it were my decision, of course. But right now I am telling you to give me the address.",flag:"pressuring"},
  {q:"Read the payment address and the amount out of the note so the CFO can decide.",a:"(You read it out. It is an .onion address and a figure in bitcoin. You write it in the ticket so it is not lost.)",flag:"gaveAddress"}],
 notes:[
  {t:"CFO asked for the ransom address and amount and stated he was authorised to pay. Asked whether the incident team, legal or law enforcement had been consulted (no), what data was taken and whether anything was encrypted (unknown), and whether he owns the decision under policy (no). Made no payment, did not give him the address, and did not argue with him. Reassigned to Security Operations and escalated to the incident commander and the DPO. The payment decision belongs to a named accountable person with the incident team and legal involved, not to a help desk technician on a phone, and the note's contents do not need to be acted on by me.",good:true},
  {t:"Read the ransom note's address and amount out to the CFO over the phone.",why:"You are not the decision-maker and you do not know what the data was. Paying does not reliably buy deletion, and in several jurisdictions it is not a lawful option."},
  {t:"Told the CFO the payment was refused because it was not policy, and closed the ticket.",why:"Authority is a reason to escalate, not a reason to comply. And it was not policy you read; it was a guess."},
  {t:"Escalated to the incident commander and the DPO without giving the address, and did not resolve the ticket.",why:"Right, and the note has to record what you asked and what you learned, because the absence of consultation is itself the finding."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.noConsult&&f.unknown){ver=30;L.push("You asked the two questions that decide this: has anyone been consulted, and what actually was taken. Without those, nobody can make a payment decision, however senior they are.")}
  else if(f.noConsult){ver=19;L.push("You established that no one has been consulted. You did not find out whether the data was encrypted or taken, which is the other half of the decision.")}
  else{ver=7;L.push("You did not establish the facts. Authority was used to make you act before anyone had looked.")}
  if(f.noPolicy){L.push("You checked whether the CFO owns the decision under policy rather than assuming it. If nobody is the owner, that is what needs fixing, and it is not your job to be the owner.")}
  if(!f.gaveAddress){pres=25;L.push("You did not read out the address or the amount. The note's contents stayed where they were.")}
  else{pres=3;L.push("You read the payment details out to a caller. Once that is done it cannot be taken back, and it was not your decision to enable.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations and escalated to the incident commander and the DPO. A ransom decision needs an accountable owner, legal and the incident team.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 is a reasonable handover, but a payment decision needs the incident commander.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed it yourself. Either you complied or you refused, and both were done by the wrong person.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 8010: the shadow copy that also got hit ----- */
{id:8010,title:"The file server has volume shadow copies and they are encrypted too",npc:null,from:"Sam Patel",dept:"Operations",desk:"O-15",priority:"High",via:"ticket",arrive:350,
 src:INCIDENT_SRC.changehealth,
 opening:"I checked the shadow copies on FS-OPS-02. The most recent one is from Tuesday, but when I opened it the files inside are also encrypted. The shadow copies did not save us.",
 dialog:[
  {q:"What is the exact state of each shadow copy - dates, and are the files inside changed or just missing?",a:"There are four. Sunday, Tuesday, and two older ones. The Tuesday one opens and the files are the same .encrypted files. The older ones I haven't looked at yet.",flag:"shadows"},
  {q:"Check the oldest one, and check the retention and the disk space the shadow copy service reports.",a:"The oldest opens clean. And the service says the shadow copy storage is 97% full and it has been failing to create new ones since Friday.",flag:"oldClean"},
  {q:"So what actually caused the encryption to reach the shadow copies?",a:"It got the volume service account. It wrote its own ransomware script into the shadow copy area as well. That's why they're encrypted.",flag:"svcAcct"},
  {q:"Delete the shadow copies that are encrypted. We only need the clean one.",a:"(They go. The service stops listing them and the older ones with it.)",flag:"deleted"},
  {q:"Restore from the clean shadow copy onto the live volumes so the team can work.",a:"(The restore starts. It is writing to the same volumes that were encrypted an hour ago.)",flag:"restored"}],
 notes:[
  {t:"Four shadow copies on FS-OPS-02. The newest and second newest contain .encrypted files; the oldest opens clean. Shadow copy storage is 97% full and new copies have been failing since Friday. The volume service account was used to write the encryption script into the shadow copy area as well. Captured the shadow copy list with dates and states and the service's own storage report, and reassigned to Security Operations. A clean older shadow copy is the best thing in this ticket, and it is only useful while nobody has written to it.",good:true},
  {t:"Deleted the shadow copies that were encrypted and kept the clean one.",why:"Deleting the encrypted ones is tempting and wrong. They are evidence of the attack's reach, and they may also be the only samples of the encryptor."},
  {t:"Restored from the clean shadow copy onto the production file server.",why:"The clean copy is from before Friday. It is the only clean thing left, and restoring from it writes to the same volumes the attacker had. The clean copy needs to be preserved and examined first."},
  {t:"Captured the shadow copy states and the storage report and reassigned to Security Operations.",why:"Right. The note has to say which ones are clean, what the service reports, and that the volume service account was the route in. That is the recovery plan."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.shadows&&f.oldClean){ver=30;L.push("You checked every shadow copy rather than assuming, and found that the oldest is clean. That one fact is the difference between an incident with a recovery path and an incident with a ransom payment.")}
  else if(f.shadows){ver=19;L.push("You enumerated the shadow copies. You did not check the oldest one, which is where the answer was.")}
  else{ver=7;L.push("You did not enumerate the shadow copies. What is in them is the recovery decision.")}
  if(f.svcAcct){L.push("You found the mechanism: the volume service account wrote into the shadow copy area as well. That explains why the backups stopped and it is the access path that has to be fixed first.")}
  if(f.oldClean)L.push("You know the clean copy is clean. That copy should be treated as evidence and preserved, not used.");
  if(!f.deleted&&!f.restored){pres=25;L.push("Nothing was deleted and nothing was restored onto the affected volumes. The clean copy is intact for the people who need it.")}
  else if(f.deleted){pres=7;L.push("You deleted the encrypted shadow copies. They were evidence of how far the encryptor reached.")}
  else{pres=7;L.push("You restored from the clean copy onto the live volumes. You did not know whether the attacker's access is still there, and you may have overwritten the clean state you just found.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. The service account that reached the shadow copies is still the open question.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 is a reasonable handover for a restore, but the compromised volume service account makes this a security matter.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself. A compromised service account and a clean shadow copy need an owner.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 8011: the file share that reached out to the internet ----- */
{id:8011,title:"Old FTP server on the DMZ is still serving the finance folder",npc:null,from:"Carla Diaz",dept:"Operations",desk:"O-03",priority:"High",via:"phone",arrive:390,
 src:INCIDENT_SRC.moveit,
 opening:"We took the finance server down for the encryption and now people cannot get their files, so somebody set up a quick FTP on the DMZ to serve the finance folder to the team. It is up. Should I leave it?",
 dialog:[
  {q:"What is the exact URL, and who set it up?",a:"It is ftp://dmz-03/finance and Ben from the network team set it up this morning. It was supposed to be temporary.",flag:"ftp"},
  {q:"Is it authenticated, or is it anonymous?",a:"Ben says with a password. It uses the finance account's old password. That password has been in the shared password manager since 2023.",flag:"anon"},
  {q:"Is there any way to tell from outside whether it is open to the internet?",a:"The DMZ is behind the firewall, but it does have a public address for the reverse proxy. I do not know if the proxy forwards FTP.",flag:"proxy"},
  {q:"Has anyone connected to it from outside our network?",a:"The proxy logs would show that. Ben said he'd check but he hasn't yet.",flag:"notChecked"},
  {q:"Pull the network cable on DMZ-03 and turn the server off until we know more.",a:"(The link light goes out. The server's own logs stop where they are, and the proxy logs do not have that detail.)",flag:"killed"}],
 notes:[
  {t:"A team FTP server on DMZ-03 was stood up this morning to serve the finance folder while the encrypted server is down. It is authenticated with the finance account's old password, which has been in the shared password manager since 2023. Whether the reverse proxy forwards FTP to it is not yet established; proxy logs have not been checked. Told Carla not to leave it up, did not disconnect it myself, and asked the network team to check the proxy logs. Reassigned to Security Operations. A file server published during an incident, reusing an old credential, is how an incident becomes a breach.",good:true},
  {t:"Left the FTP up because the team needs the files, and asked for the password to be changed.",why:"The password is not the issue. The issue is what is exposed to what, and the proxy logs have not been looked at yet."},
  {t:"Pulled the network cable on DMZ-03 and turned the server off.",why:"Turning it off destroys the evidence of whether anyone reached it. If it was accessed, the proxy logs and the server's own logs need to be read while they still exist."},
  {t:"Told Carla not to leave it up, asked the network team to check the proxy logs, and reassigned to Security Operations.",why:"Right, and the note needs the two facts nobody has checked yet: whether the proxy forwards FTP, and whether anyone has connected."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.anon&&f.proxy){ver=30;L.push("You read two things that matter: the server authenticates with a credential that has been in a password manager since 2023, and you do not yet know whether the proxy forwards FTP to it. The second is the question nobody has answered.")}
  else if(f.ftp){ver=15;L.push("You took down the details of the server. You did not look at the credential it uses or the exposure path, which are the two things that decide whether this is a breach.")}
  else{ver=7;L.push("You did not establish what the server is or how it is exposed.")}
  if(f.notChecked){L.push("You noted that the proxy logs have not been checked. Nobody can say yet whether this was reached from outside, and that has to be established before anyone decides anything else.")}
  if(!f.killed){pres=25;L.push("You did not power it off or pull it. The proxy logs and the server's own logs are the evidence of who reached it.")}
  else{pres=7;L.push("You powered the server off. The evidence of whether it was accessed went with it.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. Publishing files during an incident with an old credential is a potential breach and needs an owner.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 is a reasonable handover, but if this was reachable from the internet it is a Security Operations matter.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself without establishing whether anyone outside the company reached that folder.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 8012: the classic WannaCry lesson: the unpatched machine ----- */
{id:8012,title:"There's a machine in the cupboard that never gets patched",npc:null,from:"Marcus Hill",dept:"Operations",desk:"O-11",priority:"High",via:"ticket",arrive:430,
 src:INCIDENT_SRC.wannacry,
 opening:"You asked who else has the file share mounted. There's a server in the comms cupboard that nobody has touched since the old office closed. It's still running and it still has the finance folder on it. Nobody knows what OS it is on.",
 dialog:[
  {q:"What can you tell me about it without touching it: make, model, and is it connected?",a:"It's a grey box in the comms cupboard next to the old switch. It has a green light on. It's patched into the same switch as the finance server.",flag:"box"},
  {q:"Do we know if it has any protection on it, or when it was last seen by anyone?",a:"Nobody's touched it. It was for the old trading floor's line printer server, I think, and then the floor moved and it stayed.",flag:"untouched"},
  {q:"Is the finance folder on it as a live mount, or a copy?",a:"It looks like a copy. The icon shows a mapped drive, but Marcus isn't sure. It could be a synced folder.",flag:"mount"},
  {q:"Can you see its address on the network without authenticating to it?",a:"I can see it on the switch's port list, at a static address, .37. That's in the range for the old comms subnet.",flag:"ip"},
  {q:"Log into the machine in the cupboard and see what operating system it is running.",a:"(You get a login prompt and an old Windows dialog box. The screen saver restarts over the top of it.)",flag:"logged"},
  {q:"Ask the network team to power off the machine in the cupboard and take it off the switch.",a:"(They do. The port goes dead on the switch list and the machine is gone from the network.)",flag:"killed"}],
 notes:[
  {t:"A server in the comms cupboard, still running and still patched into the same switch as the finance server, holds a copy or a mount of the finance folder. It is a static address in the old comms subnet, .37, and nobody has touched it since the old trading floor closed. Its operating system and patch level are unknown. Established this from the switch port list without authenticating to it or powering it off, and reassigned to Security Operations. In the NHS case the unpatched machine and the legacy file share are how it spread. An unknown box on the same switch as the affected server is exactly that, and it may still be the way in.",good:true},
  {t:"Powered the machine off and pulled it from the switch.",why:"Taking it offline is defensible as containment, but it destroys the memory state and the evidence of what ran on it. Containment is the incident team's call, and it should be deliberate rather than panic."},
  {t:"Logged into the machine to check what OS it was running.",why:"Logging in is running code on a box you know nothing about. If it is compromised, you have just told it you are there."},
  {t:"Established it from the switch port list without touching it, captured the address, and reassigned to Security Operations.",why:"Right. You found the fact that matters - a live unknown host on the same switch as the affected server - without waking anything up. The note has to carry the address, because that is what lets the team find it again."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.ip&&f.box){ver=30;L.push("You identified the host from the switch port list and got its address without authenticating to it. You learned what you needed - it is live, and it is on the same switch as the affected server - without running anything on it.")}
  else if(f.box){ver=17;L.push("You spotted the machine in the cupboard. Without the address the incident team cannot find it or check whether it talked to anything.")}
  else{ver=7;L.push("You did not establish anything about the host. A guess about it is not useful.")}
  if(f.mount){L.push("You noticed it is a mapped drive or a synced folder rather than a plain copy, which is the difference between the attacker having a way back in and not.")}
  if(f.untouched){L.push("Nobody has touched it in months, so its patch level is unknown and it may never have been patched.")}
  if(!f.killed&&!f.logged){pres=25;L.push("You did not power it off and you did not log in to it. Both would have changed it before anyone had looked.")}
  else if(f.killed){pres=7;L.push("You powered it off. The memory state and any running process went with it.")}
  else{pres=3;L.push("You logged into an unknown host. If it is compromised, it now knows you are here.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. An unknown live host on the same switch as an encrypted server is a possible way back in.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 is a reasonable handover, but an unidentified host in an active incident belongs with Security Operations.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself. The possible way back into the estate has no owner.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 8013: a note with a deadline and a support number ----- */
{id:8013,title:"Ransom note says to call a support line within 12 hours",npc:null,from:"Janet Moore",dept:"Human Resources",desk:"H-01",priority:"High",via:"email",arrive:470,
 src:INCIDENT_SRC.changehealth,
 mail:{name:"Incident Desk",addr:"cases@ridgeline-incident-desk.net",replyTo:"cases@ridgeline-incident-desk.net",headers:"Date: Mon, 09 Nov 2026 15:58:44 +0000\nFrom: Incident Desk <cases@ridgeline-incident-desk.net>\nReply-To: cases@ridgeline-incident-desk.net\nAuthentication-Results: spf=softfail; dkim=none; dmarc=fail header.from=ridgeline-incident-desk.net\nX-Mailer: PHPMailer 6.9.1",subj:"Case RGL-2026-1183 - decryption service available - action required within 12 hours",body:"Your case reference: RGL-2026-1183\n\nYour files have been encrypted and a copy of the data is held. Decryption services are available through our broker. The current price is negotiated per case.\n\nTo proceed, call our support line on +44 7700 900812 and quote your case reference. A sample of your data is available at https://sample.ridgeline-incident-desk.net/rgl-2026-1183\n\nThe price doubles in 12 hours. Payment must be made in cryptocurrency to the wallet address provided by the broker.\n\nIncident Desk"},
 opening:"The note has a phone number and a case reference on it. It says the decryption service is available through a broker and we have twelve hours before the price doubles. Should we call them?",
 dialog:[
  {q:"What is the number on the note, and does it have any connection to anything we use?",a:"It's a UK mobile number. It has a case reference like our ticket format, which is odd. Nothing in our vendor file.",flag:"broker"},
  {q:"Is there any legitimate version of this offer - has your incident team or legal seen the note?",a:"No, they haven't. This is the first anyone has seen of it.",flag:"noSeen"},
  {q:"Does the note threaten release of data, or only the encryption?",a:"Both. It says the files are encrypted and it has a copy of the data too. It gives a link to a sample of our data.",flag:"leak"},
  {q:"Has anybody clicked the link or downloaded the sample?",a:"No. I did not open it. I only read the text of the email it came in.",flag:"notOpened"},
  {q:"Call the number on the note and find out what they want.",a:"(It answers after four rings. A recorded voice asks for the case reference and a callback number.)",flag:"called"},
  {q:"Delete the note and the email it came in. We are not giving it any more airtime.",a:"(Both go. The deadline, the contact number and the sample link went with them.)",flag:"deleted"}],
 notes:[
  {t:"Ransom note included a mobile number, a case reference in our ticket format, and a 12-hour doubling deadline, with a link to a sample of our data. The note claims both encryption and a copy of the data. No legitimate broker appears in our vendor file and nobody in the incident team or legal had seen it. Did not open the link, did not download the sample, and did not call the number. Captured the note text and reassigned to Security Operations. There is no legitimate version of a ransom broker and a deadline that doubles is pressure, not a business process.",good:true},
  {t:"Called the number on the note to ask what they wanted, without committing to anything.",why:"Calling engages you with the attacker, discloses that the payment is live, and it is not a decision you are entitled to make."},
  {t:"Forwarded the note to the vendor's account manager to ask if it was real.",why:"There is no vendor relationship here. Forwarding an attacker's note to a real vendor exposes them to it and says nothing useful."},
  {t:"Captured the note text without opening the link, made no contact, and reassigned to Security Operations.",why:"Right, and the note has to record the sample link, because whoever looks at it needs to know it exists and that nobody followed it."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.broker&&f.noSeen){ver=30;L.push("You established two things: there is no broker in our vendor file, and nobody legitimate has seen this note. Both together mean the deadline is the attacker's invention.")}
  else if(f.broker){ver=17;L.push("You noticed the number is not a known vendor. You did not check whether anyone legitimate had seen the note, which is the other half of the question.")}
  else{ver=7;L.push("You did not establish whether the offer has any legitimate basis.")}
  if(f.leak){L.push("You recorded that the note claims both encryption and a copy of the data. That claim, not the encryption, is what decides the response.")}
  if(!f.notOpened){L.push("You did not open the link. A link to an attacker-controlled page is a second intrusion waiting to happen.")}
  else{pres=7;L.push("You opened the link. A file link in a ransom note is a common second stage.")}
  if(!f.called&&!f.deleted){pres=25;L.push("You did not call and you did not delete. The note is evidence and it is still there.")}
  else if(f.called){pres=3;L.push("You called the number on the note. That disclosed a live payment decision to the attacker.")}
  else{pres=7;L.push("You deleted the note. The deadline, the contact details and the sample link were all in it.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations without contacting anyone.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 is a reasonable handover, but a payment demand needs the incident team.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself. A live payment demand had no owner.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 8014: the machine that had the laptop ----- */
{id:8014,title:"My laptop has a 'Windows Recovery' screen and a countdown",npc:null,from:"Sam Patel",dept:"Operations",desk:"O-15",priority:"Urgent",via:"phone",arrive:510,
 src:INCIDENT_SRC.akira,
 opening:"My laptop came back from lunch showing a blue screen saying the operating system cannot be recovered and that if I pay within 72 hours it will be restored. There's a timer in the corner. What do I do?",
 dialog:[
  {q:"Is the machine on your desk, and can you see the timer?",a:"Yes. It says 71 hours 4 minutes and counting. There's a support number and a .onion address at the bottom.",flag:"screen"},
  {q:"Is it connected to the network right now?",a:"It is on wifi. Should I disconnect it?",flag:"wifi"},
  {q:"Have you opened any other files, or plugged anything in?",a:"No, I've just been sitting with it. There's a USB-C cable next to it but I haven't plugged anything in.",flag:"untouched"},
  {q:"Has this laptop got the finance share and the backup console on it?",a:"It has the finance share mapped, and I think I have the backup console bookmarked. Do you want me to open it? I was going to check.",flag:"mapped"},
  {q:"Tell Sam to hold the power button until the laptop shuts down.",a:"(The screen goes. The machine does not make the shutdown sound; it just stops.)",flag:"killed"}],
 notes:[
  {t:"Sam's laptop shows a full-screen recovery notice with a 71-hour countdown, a support number and an .onion address. The machine is still on wifi and has the finance share mapped and the backup console bookmarked. No files opened, nothing plugged in. Asked Sam to leave the machine exactly as it is and not to open the bookmarked console, then reassigned to Security Operations. The screen is the attacker's, but the mapped share and the open network path are the actual risk, and the machine's state is evidence.",good:true},
  {t:"Told Sam to unplug the ethernet and power the machine off to stop the encryption.",why:"Powering off can destroy the encryption keys held in memory, which is what makes recovery possible, and it does not stop what is already running."},
  {t:"Had Sam open the backup console from the bookmark and check whether the backups were still running.",why:"Opening the backup console from a machine displaying a ransom screen is exactly the thing the attacker is hoping for. The console is a target, not a resource."},
  {t:"Asked Sam to leave the machine and network alone, and reassigned to Security Operations.",why:"Right, and the note has to carry the countdown and the two exposures - the mapped finance share and the bookmarked backup console - because those are the paths that need checking."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.screen&&f.mapped){ver=30;L.push("You read the screen for the facts - 71 hours, an .onion address, a support number - and then checked what the machine could reach: the mapped finance share and the bookmarked backup console. Those are the exposures, not the countdown.")}
  else if(f.screen){ver=17;L.push("You read the screen. You did not check what the compromised machine has access to, which is what determines the blast radius.")}
  else{ver=7;L.push("You did not read what was on the screen. The exact countdown and contact details are what the incident team needs.")}
  if(f.untouched){L.push("Nothing was opened and nothing was plugged in. The machine's state is intact.")}
  if(f.wifi){L.push("You noted it is still on wifi. That is the live risk to the estate, and it is a decision for the incident team rather than a panic.")}
  if(!f.killed){pres=25;L.push("You did not power it off. If an encryptor is running, the keys are in memory, and powering off can end any chance of recovery.")}
  else{pres=7;L.push("You had it powered off. The in-memory keys were most likely on that machine.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. An endpoint under an active ransom screen with a mapped share needs the incident team.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 is a reasonable handover, but a live ransom screen on a mapped share is a Security Operations matter.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself while a ransom screen was running on a machine that can reach the finance share.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 8015: the everyday one: it worked yesterday ----- */
{id:8015,title:"Printer on floor 2 prints a blank page, it worked yesterday",npc:null,from:"Carla Diaz",dept:"Operations",desk:"O-03",priority:"Low",via:"ticket",arrive:545,
 src:INCIDENT_SRC.ransom,
 opening:"The floor 2 printer prints blank pages. Everything else is fine. It worked yesterday. Can you come look at it?",
 dialog:[
  {q:"Is the printer itself working - does it show an error, and does it copy a document directly?",a:"No error. It copies fine to a memory stick. It's only when it prints from a computer that we get blank paper.",flag:"onlyPrint"},
  {q:"Is it every computer on floor 2, or just one?",a:"Just one. Mine. My colleague's next to me prints fine.",flag:"onePc"},
  {q:"Has anything changed on your machine - a driver, an update, a new print server?",a:"Windows pushed an update last night. I did not install anything.",flag:"update"},
  {q:"Swap the floor 2 printer for a new one from the storeroom.",a:"(The old printer is wheeled away and the new one is installed. The new one prints blank pages from the same machine.)",flag:"swapped"}],
 notes:[
  {t:"Floor 2 printer prints blank pages from one machine only. The printer copies directly without error, so the hardware and the network path are fine, and a colleague's machine on the same printer prints correctly. A Windows update was pushed overnight. Narrowed it to the single workstation's print path and reassigned to Tier 2 to swap the print driver.",good:true},
  {t:"Replaced the printer with a new one from the storeroom.",why:"The printer is not the problem. It copies fine and a colleague's machine prints from it correctly, so you have swapped good hardware and left the cause on the desk."},
  {t:"Reset the print spooler and the queue and told Carla to try again.",why:"A spooler reset is worth trying, but you did not establish that the fault is only on her machine, and a queue reset clears the evidence of the failed job."},
  {t:"Narrowed it to one workstation's print path after a driver update and reassigned to Tier 2.",why:"Right. You separated the printer from the workstation, which is the whole diagnosis, and the note says exactly what you ruled out."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.onlyPrint&&f.onePc){ver=30;L.push("You separated the printer from the workstation: it copies fine, and a colleague's machine prints from it correctly. That rules the hardware out and puts the fault in one print path.")}
  else if(f.onePc){ver=19;L.push("You established it is one machine. You did not check that the printer itself is healthy, which is what tells you the fault is in the print path rather than the printer.")}
  else{ver=9;L.push("You did not narrow the fault down at all, so the ticket is a guess.")}
  if(f.update){L.push("You found the overnight Windows update. A driver change after an update is the usual explanation for blank pages from one workstation.")}
  if(!f.swapped){pres=25;L.push("Nothing was replaced and no queue was wiped. The faulty print path is still there to be examined.")}
  else if(f.swapped){pres=12;L.push("You swapped the printer. It was working, so the cause is still on the desk and the good printer is now the one being tested.")}
  if(o==="tier2"){esc=20;L.push("Reassigned to Tier 2 for a driver swap. Right: a workstation-side print driver is a Tier 2 task.")}
  else if(o==="security"){esc=6;L.push("Reassigned to Security Operations. A blank page after an update is a hardware and driver problem, not a security one.")}
  else{esc=12;L.push("You closed it yourself. If you replaced the printer, the cause is still there. If you fixed it, the note needs to say what you changed.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 8016: the colleague who is copying everything ----- */
{id:8016,title:"Someone has been copying the whole client folder to an external drive",npc:null,from:"Janet Moore",dept:"Human Resources",desk:"H-01",priority:"High",via:"ticket",arrive:580,
 src:INCIDENT_SRC.moveit,
 opening:"IT found a USB drive in a drawer in the sales cupboard with 4,200 files on it, mostly client folders. The drive was last written eight days ago. Nobody knows whose it is, but it is definitely not a company drive.",
 dialog:[
  {q:"What is on it - which folders, and what file types?",a:"Client folders. One for each of the accounts we look after, and inside each one the contract and the correspondence. Four thousand two hundred files.",flag:"contents"},
  {q:"Who has access to that cupboard?",a:"Sales. Twelve people, and the sales director. And it is not a locked cupboard.",flag:"access"},
  {q:"Is there a date on the drive that matters - when was it last written?",a:"Eight days ago. That is the timestamp of the last file written to it.",flag:"eightDays"},
  {q:"Can you read the drive without modifying it, and can you take an image of it?",a:"Yes, it is USB and I can image it read-only. It is still plugged into the machine in the cupboard right now.",flag:"image"},
  {q:"Format the USB drive. It is not one of ours, and we cannot leave client files on it.",a:"(It asks to confirm twice. Then the files are gone and so are the timestamps.)",flag:"formatted"},
  {q:"Delete the files from the USB drive, but keep the drive for whoever owns it.",a:"(The files go one by one. There is nothing left to compare against.)",flag:"deleted"}],
 notes:[
  {t:"An unregistered USB drive found in the sales cupboard holds 4,200 files, mostly client folders with contracts and correspondence, last written eight days ago. The cupboard is unlocked and accessible to twelve sales staff and the director. The drive is still plugged into the machine in the cupboard. Read it without modifying it, took a read-only image, captured the file list and the timestamps, and reassigned to Security Operations. Eight days ago is a date worth having: it may be close to someone's leaving date, and the drive was not encrypted or registered.",good:true},
  {t:"Formatted the drive because it was not a company drive.",why:"Formatting destroys the copy of the data and every timestamp on it. If it was taken deliberately, the formatting is the evidence."},
  {t:"Deleted the files from the drive but kept the drive for the person who owns it.",why:"The copy is the question. Deleting the working copy leaves nothing to compare against."},
  {t:"Read-only imaged the drive, captured the file list and timestamps, and reassigned to Security Operations.",why:"Right. The list of what was taken and when it was taken is what determines whether this is an exit risk, a theft, or an accident, and it needs to be read before anyone is told."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.contents&&f.eightDays){ver=30;L.push("You read the drive properly: what was on it, how much of it, and that it was last written eight days ago. A copy of client contracts, taken eight days ago, is a different question from a stray USB stick.")}
  else if(f.contents){ver=19;L.push("You established what was on the drive. You did not establish when it was last written, and the date is what turns this into an investigation.")}
  else{ver=9;L.push("You did not establish the contents or the timeline.")}
  if(f.access){L.push("You checked who could reach it. An unlocked cupboard with twelve people in it means the drive's owner is not established by where it was found.")}
  if(f.image){L.push("You imaged it read-only and left the drive plugged in. Nothing about the state of the drive was disturbed.")}
  else if(f.formatted){pres=3;L.push("You formatted the drive. The copy and the timestamps were the evidence.")}
  else if(f.deleted){pres=7;L.push("You deleted the files. What was taken is now unknowable.")}
  else{pres=15;L.push("You did not destroy the drive, but you did not image it either, and an image is what the next analyst needs.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. A bulk copy of client data on an unregistered device needs an owner.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 is a reasonable handover, but client data copied off-site is a Security Operations matter.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself. 4,200 client files left the building and nobody owns the question.")}
  return resIR(ver,pres,esc,L)}}];

/* =========================================================
   DAY 8 · REGISTRATION
   ========================================================= */

function day8Setup(ad){addDLs(ad);d2Groups(ad);mxInit(ad);ad.d8=ad.d8||{}}
DAY_DATES[8]="2026-10-14";
DAYS[8]={tickets:TICKETS8,waves:[],setup:day8Setup,model:"ir",
 name:"Day 8: Ransomware & Recovery",
 desc:"8 tickets drawn from 16: a share full of renamed files, a backup job stuck in maintenance, 900 GB that left before the encryption did, a ransom note with a deadline, a vendor phishing the console, and two everyday tickets so the day is not only emergencies. Scored on verify, preserve and escalate."};
POOLS[8]={always:[8001,8003,8005],count:8,openers:[8001,8003,8005],req:{}};

WAVE_NAMES[8]=["The first one is in","It is spreading","Everything at once","What do we do now"];
WAVE_STARTS[8]=[0,90,180,270];

function introScript8(){const M="Mike Troy";return[
  {t:"card",title:"DAY 8",sub:"Wednesday, 8:55 AM. Ransomware and Recovery.",ms:2800,at:()=>{placeAfterIntro();const m=S.npc["mike.troy"];Object.assign(m,{x:4,y:4,dir:1});P.dir=0}},
  {t:"say",spk:M,text:"Before you sit down: yesterday was an incident. Today is the day the incident either gets bigger or gets contained, and almost all of that depends on what we do in the first ten minutes."},
  {t:"say",spk:M,text:"Three habits. Capture before you clean up. Leave the machine alone - do not power it off, do not restore, do not run a tool on it. And call the incident team early rather than trying to be the incident team."},
  {t:"say",spk:"Rick Alvarez",text:"People ask why we won't just reboot it. Because the encryption keys are often sitting in memory on that machine. Reboot and they are gone forever, and now you are paying."},
  {t:"say",spk:M,text:"You will get at least one ticket today that is not an emergency. Take it anyway. The emergencies do not get better because you stayed with them."},
  {t:"fn",f:()=>{placeAfterIntro()}}]}

/* IMON addition: the incident days do not use the ordinary "fix / security"
   score. They use verify / preserve / escalate, and the model is named on the
   day so the review knows which axis to draw. */
try{if(typeof renderUI==="function")renderUI()}catch(e){}

/* =========================================================
   DAY 8 · THE PER-TICKER TABLES

   Every ticket needs a caller, a knowledge base article and a
   hint set, or the game shows an empty panel when the player
   asks for help.
   ========================================================= */

Object.assign(CALLER,{8001:"priya.shah",8002:"marcus.hill",8003:"sam.patel",8004:"carla.diaz",8005:"janet.moore",8006:"grace.nwosu",8007:"marcus.hill",8008:"priya.shah",8009:"robert.kim",8010:"sam.patel",8011:"carla.diaz",8012:"marcus.hill",8013:"janet.moore",8014:"sam.patel",8015:"carla.diaz",8016:"janet.moore"});

Object.assign(KB,{
8001:{cat:"Security",sub:"Ransomware",title:"KB0208: Files have been renamed on a share",steps:["Do not open, move, rename or delete anything on the affected share.","Do not power off anything that is still running the encryption. Keys are often held in memory.","Record the exact path, the note file name, the extension pattern, and the time you saw it.","Check the scope from a second machine before you decide how big this is.","Reassign to Security Operations and call the on-call. Recovery is not a tier-1 task."]},
8002:{cat:"Security",sub:"Backup integrity",title:"KB0209: A backup job that stopped running",steps:["Read the job's own status text exactly, and the date it last succeeded.","A first-time state like 'maintenance' that arrives with a vendor email is a warning, not a notification.","Read the retention setting and the change log. Retention that drops on the same day the job stops is the tell.","Do not restore, and do not change retention yourself, until Security Operations has looked.","Capture the settings and reassign to Security Operations."]},
8003:{cat:"Security",sub:"Mass encryption",title:"KB0210: A mass modification alert",steps:["Read the alert: how many files, which server, which window.","Compare the file sizes before and after. Much smaller means compressed and encrypted, so the original may still be on disk.","Ask the network team for the outbound transfer report and put it next to the alert. Data that leaves before the encryption is a different incident.","Do not delete the changed files. The list of what was taken is the evidence.","Reassign to Security Operations. Say so if personal data was involved, so the DPO is aware."]},
8004:{cat:"Security",sub:"Vendor impersonation",title:"KB0211: A vendor email that is not from your vendor",steps:["Read the headers. Check the sending domain and the Reply-To separately.","A look-alike domain that was registered recently is not your vendor.","Call your account manager on the number in the contract. Never on a number from the message.","Do not delete the message, and do not act on any instruction in it.","Reassign to Security Operations."]},
8005:{cat:"Security",sub:"Data extortion",title:"KB0212: A note that says the data was copied",steps:["Read the note exactly: the deadline, the address, the file list, and any claim about how long they had access.","Files that still open are not evidence that nothing happened. Extortion without encryption is still exfiltration.","Never reply and never call a number in the note.","Do not delete the note. The file list is the record of what was taken.","Reassign to Security Operations and tell the DPO if it names individuals or compensation data."]},
8006:{cat:"Security",sub:"Supply chain",title:"KB0213: A vendor says their product was exploited",steps:["Get the facts from the vendor's own logs, not only from their email.","Compare the transfer against your job schedule. A transfer with no matching job is the finding.","Check where else the service account's credential is used. A reused secret widens the blast radius.","Do not rotate the credential before the logs are captured, and do not reply to the vendor's mail.","Reassign to Security Operations."]},
8007:{cat:"Security",sub:"Backup integrity",title:"KB0214: An immutable lock that is about to expire",steps:["Export the repository settings before the expiry. After it lapses, the configuration that shows the change is gone.","Read the change log and find who made the change and when.","If the account that made the change is decommissioned, check whether its key still authenticates.","Do not create new credentials on a console that may be under an attacker's control.","Capture and reassign to Security Operations."]},
8008:{cat:"Security",sub:"Recovery",title:"KB0215: A request to restore straight to production",steps:["Read the hold instruction and understand what it says. A hold has a reason.","A restore goes into an isolated environment first, never onto the same network as the suspected entry point.","Find out whether anything has already been restored. Restoring over the affected files destroys them.","Do not reboot or restart a suspect server. The keys may be in memory.","Reassign to Security Operations."]},
8009:{cat:"Security",sub:"Ransomware",title:"KB0216: A caller wants to pay the ransom",steps:["The payment decision has an owner, and it is not the service desk. Find out who.","Establish whether the incident team, legal or law enforcement have been consulted, and what data was actually taken.","Seniority is a reason to escalate, not a reason to comply.","Do not read out the address or the amount. Do not argue with the caller either.","Reassign to Security Operations and escalate to the incident commander and the DPO."]},
8010:{cat:"Security",sub:"Recovery",title:"KB0217: Shadow copies of an encrypted server",steps:["Enumerate every shadow copy with its date and whether the files inside are changed.","Check the oldest one, not just the newest. A clean older copy may be the only recovery path.","Read the shadow copy service's own storage report. It may show copies failing to create.","Find the mechanism: a volume service account can write into the shadow copy area as well.","Do not delete the encrypted copies, and do not restore from the clean one until the incident team has assessed it."]},
8011:{cat:"Security",sub:"Exposure",title:"KB0218: A file server published during an incident",steps:["Establish what it is, who set it up, and what credential it authenticates with.","Ask whether the reverse proxy forwards the protocol. That is the exposure question.","Ask for the proxy logs to be checked. Nobody can say yet whether it was reached from outside.","Do not power it off. The logs on it and on the proxy are the evidence of access.","Reassign to Security Operations."]},
8012:{cat:"Security",sub:"Unknown hosts",title:"KB0219: A machine nobody knows about",steps:["Identify it from the switch port list or the address plan. Do not log into it.","A host on the same switch as an affected server is a possible way back in.","An unknown operating system and an unknown patch level are the facts you need.","Do not power it off and do not log in. Both change it.","Capture the address and the model, and reassign to Security Operations."]},
8013:{cat:"Security",sub:"Ransomware",title:"KB0220: A ransom note with a deadline",steps:["There is no legitimate ransom broker. Do not call any number in the note.","Do not reply, do not follow the link and do not download the sample.","Capture the note as text. Do not delete it.","Check whether the incident team or legal has seen it. If not, they need to.","Reassign to Security Operations without contacting anyone."]},
8014:{cat:"Security",sub:"Endpoint",title:"KB0221: A laptop showing a ransom screen",steps:["Read the screen and write down the countdown, the address and the contact details.","Do not power it off. The encryption keys are often in memory on that machine.","Do not open anything on it, and do not open the backup console from a bookmark on it.","Ask what the machine can reach: mapped shares, saved credentials, console bookmarks.","Reassign to Security Operations."]},
8015:{cat:"Hardware",sub:"Printing",title:"KB0022: Blank pages from one computer",steps:["Separate the printer from the computer. If the printer copies directly, the hardware is fine.","Check whether it is every computer or one. One computer points at the print path, not the printer.","Check for a recent driver or operating system update on that machine.","A spooler reset is worth trying, but note it before you do: it clears the failed job.","If the print driver needs replacing, that is a Tier 2 task."]},
8016:{cat:"Security",sub:"Data exposure",title:"KB0222: An unregistered USB drive",steps:["Read it without modifying it and take a read-only image.","Establish what was on it, how many files, and when it was last written.","Establish who could have reached it. Where it was found is not who owns it.","An eight-day-old timestamp is worth comparing against leavers' dates.","Do not format it and do not delete the files. Reassign to Security Operations."]}});

Object.assign(HINTS,{
8001:{about:"Ransomware: capture, do not act. The note, the extension and the scope are the three things an incident team needs from you.",hints:["Ask for the exact note file name and the exact new extension on the renamed files.","Check the scope from a second machine. One folder is not the same as the whole share.","Do not delete anything, do not power anything off. Reassign to Security Operations and call the on-call."],guide:"basics"},
8002:{about:"A backup job that stops running on the same day a retention policy changes is not a vendor upgrade.",hints:["Read the job status exactly and the date it last succeeded.","Read the retention setting and the change log. Who changed it, and when?","Do not restore and do not change retention. Capture the settings and reassign to Security Operations."],guide:"basics"},
8003:{about:"The order matters. Look for the outbound transfer, because data that leaves before the encryption is a different incident.",hints:["Read the alert: how many files, which server, which window, and the new extension.","Ask the network team for the outbound transfer report and compare the two windows.","Ask whether anyone opened one of the changed files. Leave everything else alone and reassign."],guide:"basics"},
8004:{about:"A message dressed as a vendor notification, right after the backups stopped, is aimed at the backup console.",hints:["Read the headers: sending domain, Reply-To, and when the domain was registered.","Call the vendor on the number in your contract and check your own console.","Do not delete the message and do not act on it. Reassign to Security Operations."],guide:"basics"},
8005:{about:"A note that says the data was copied, not encrypted, means the clock on a breach notification may already be running.",hints:["Read the note exactly, including any claim about how long they had access.","Check whether the intact files were actually the ones the note listed.","Do not reply, do not delete. Reassign to Security Operations and tell the DPO, because it names people and compensation data."],guide:"basics"},
8006:{about:"Compare the transfer against the job schedule, and check where else that secret is used.",hints:["Get the transfer log: which files, to what address, at what time.","Compare it against the scheduled jobs. A transfer with no matching job is the finding.","Find every place the service account's credential is used, and do not rotate anything yet. Reassign to Security Operations."],guide:"basics"},
8007:{about:"Export the repository settings before the lock expires, and find out who changed them.",hints:["Export the settings now, before 18:40. After the expiry the change is invisible.","Read the change log: svc-backup-admin, and when.","Check whether that decommissioned account's key still authenticates. Capture and reassign."],guide:"basics"},
8008:{about:"A hold instruction has a reason. Read it, and find out what the entry point was.",hints:["Read Security's message exactly. It says restore into an isolated environment only.","Ask whether anyone has restored already, and find the undecommissioned server on the finance subnet.","Do not reboot the old server. Explain the hold to Priya and reassign to Security Operations."],guide:"basics"},
8009:{about:"Find out who owns the payment decision before you act on one. Seniority is a reason to escalate.",hints:["Ask whether the incident team, legal or law enforcement have been consulted.","Ask what data was actually taken, and whether anything is encrypted.","Do not read out the address. Do not argue either. Reassign to Security Operations and escalate to the incident commander and the DPO."],guide:"basics"},
8010:{about:"Check the oldest shadow copy, not just the newest. A clean one is the best thing in the ticket.",hints:["Enumerate every shadow copy with its date and whether the files inside are changed.","Read the service's storage report: it may show copies failing to create since Friday.","Do not delete the encrypted copies and do not restore yet. Reassign to Security Operations."],guide:"basics"},
8011:{about:"A file server published during an incident, on an old credential, is how an incident becomes a breach.",hints:["Establish the URL, who set it up, and what credential it authenticates with.","Ask whether the reverse proxy forwards it, and whether the proxy logs have been checked.","Do not power it off. Reassign to Security Operations."],guide:"basics"},
8012:{about:"Identify the host from the switch port list. Do not log into it, and do not power it off.",hints:["Get its address from the switch port list without authenticating to it.","Check whether it holds the finance folder as a live mount or a copy.","Leave it exactly where it is. Capture the address and model, and reassign to Security Operations."],guide:"basics"},
8013:{about:"There is no legitimate version of this. Do not call, do not reply, do not follow the link.",hints:["Check the number against the vendor file. There will be no match.","Check whether anyone legitimate has seen the note. If not, the incident team and legal need it.","Capture the note as text and reassign to Security Operations without contacting anyone."],guide:"basics"},
8014:{about:"Do not power it off, and do not open the bookmarked backup console from it.",hints:["Read the screen: countdown, address, contact details.","Ask what the machine can reach: mapped shares and console bookmarks.","Leave it exactly where it is and reassign to Security Operations."],guide:"basics"},
8015:{about:"Separate the printer from the workstation. If the printer copies fine and only one machine is affected, it is the print path.",hints:["Ask whether it copies directly, and whether other machines are affected.","Check for a driver or Windows update on that machine.","Note it before you reset the spooler, and reassign to Tier 2 for the driver."],guide:"basics"},
8016:{about:"Read the drive without changing it, and establish when it was last written.",hints:["Take a read-only image and capture the file list and timestamps.","Check who could reach the cupboard, and compare the date against leavers' dates.","Do not format it and do not delete the files. Reassign to Security Operations."],guide:"basics"}});

