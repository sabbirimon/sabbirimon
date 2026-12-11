/* =========================================================
   DAYS 7 TO 12 · THE INCIDENT CHAPTERS

   The first six days were tier-1 service desk work: a person
   has a problem, you fix it. The next six are the other half of
   the job, and they are scored differently.

   On these days the question is not "did you fix it". It is
   "did you handle it the way an incident is handled":

     VERIFY    establish who you are talking to, through a
               channel you control, before you act on anything
               they said
     PRESERVE  keep the evidence. Do not delete the message, do
               not wipe the machine, do not restart the box
               before somebody has looked at it
     ESCALATE  hand it to the team that owns it: Fraud,
               Security Operations, AppSec, the DPO
     NOTE      say in the close-out note what you did and why

   The trap is the same in almost every one of these: the
   tempting action is the one that destroys the evidence or
   causes the harm. Deleting the phishing email. Restarting the
   encrypted server. Clicking Approve on the OAuth consent.
   "Just re-run the prompt." A player who hands the incident
   to the right team without touching anything scores higher
   than one who finds a technical fix, because on these days
   the technical fix is often the wrong move.

   Where a scenario comes from a real, published incident, the
   ticket says so and names the source. Where it is a
   grounded hypothetical, the ticket is marked hypo and says
   that too. The player is never left guessing which is which.

   This file is a separate module so the ported ticket-rush.js
   stays re-syncable from upstream. It registers itself into the
   game's own tables.
   ========================================================= */

/* The source list. Each real incident has the name of the
   advisory or post-mortem it came from. The guide page carries
   the links; the game carries the name. */
const INCIDENT_SRC={
 mgm:"MGM Resorts breach (Scattered Spider) · CISA AA23-320A",
 storm:"Storm-0558 forged tokens · Microsoft MSRC / CSRB",
 arup:"Arup deepfake CFO call · Arup / FT, HK$200M",
 colonial:"Colonial Pipeline legacy VPN · US DOJ indictment",
 aisi:"UK AISI agent incident report",
 ukaisi:"UK AISI agent incident report",
 ransom:"Ransomware · CISA / FBI 3-2-1-1-0 guidance",
 wannacry:"WannaCry and the NHS · CREST report",
 changehealth:"Change Healthcare · UnitedHealth",
 akira:"Akira and Play 'Ghost Ransomware' · Veeam research",
 moveit:"MOVEit CVE-2023-34362 · CISA AA23-158A",
 ic3:"FBI IC3 2025 report",
 moveschool:"PowerSchool to Moveate credential theft",
 nacha:"Nacha payment fraud report",
 cisa:"CISA AA23-320A Scattered Spider advisory",
 spray:"MFA push bombing · MITRE T1621.001",
 simswap:"SIM swap · FBI / T-Mobile settlement",
 citrix:"Citrix Bleed CVE-2023-4966 · CISA guidance",
 oauth:"OAuth consent phishing · Microsoft Entra guidance",
 unc6395:"UNC6395 Salesloft OAuth token theft",
 tjactions:"tj-actions and changed-files · 23,000 repositories",
 privatecisa:"CISA contractor key leak · Private-CISA AWS GovCloud",
 upguard:"UpGuard: 273,000 bank files in a public bucket",
 emerald:"EmeraldWhale: 15,000 credentials in an open bucket",
 solarwinds:"SolarWinds SUNBURST",
 capone:"Capital One data breach",
 atlas:"OpenAI, Hardening Atlas against prompt injection",
 trifecta:"Simon Willison, 'the lethal trifecta'",
 unit42:"Unit 42, web-based prompt injection observed in the wild",
 google:"Google Security Blog, prompt injections on the web",
 mcpauth:"GHSA-6qxp-vccf-f47h, MCP OAuth token leak",
 mcpscope:"GHSA-2r68-g678-7qr3, MCP scope bypass",
 pickle:"Malicious Hugging Face pickle checkpoints · Rapid7",
 shaihulud:"CISA Shai-Hulud npm alert, September 2025",
 samsung:"Samsung generative-AI ban · 2023",
 veracode:"Veracode 2025 GenAI Code Security Report",
 replit:"Replit agent production deletion · July 2025",
 429:"OpenAI rate-limit and error guidance",
 nist:"NIST IR 8547, transition to post-quantum cryptography",
 polaris:"arXiv POLARIS, agent containment",
 deepfake:"Deepfake voice verification research",
 lookalike:"Look-alike domain payroll leak · email security guidance",
 /* IMON addition: the sources for Day 9 (business email compromise and
    vendor fraud), Day 10 (identity) and Day 11 (supply chain). Each one
    names the report it came from. The guide page carries the links. */
 ic3psa:"FBI IC3 PSA I-091124-PSA, 'Business Email Compromise: The $55 Billion Scam'",
 ic3invoice:"FBI IC3 PSA I-032423-PSA, BEC tactics used to defrauding vendors",
 mobile:"City of Mobile, Alabama, $14.7M vendor-payment fraud · city timeline",
 portland:"City of Portland, Oregon, $6.7M vendor-payment fraud · recovered by US Marshals",
 philadelphia:"Philadelphia School District, $700K vendor-payment wire fraud",
 texarkana:"Texarkana Arkansas school district, $286K in fraudulent ACH payments",
 storm2657:"Microsoft Storm-2657, 'payroll pirate' attacks on US universities",
 ironscales:"IronScales, W-2 payroll heist via a look-alike Reply-To domain",
 proofpoint:"Proofpoint, BEC supplier invoicing fraud and thread hijacking",
 mddr:"Microsoft Digital Defense Report 2025",
 wpp:"WPP deepfake CEO on WhatsApp and Teams · The Guardian, May 2024",
 netragard:"Netragard payroll heist via malvertising and look-alike domains",
 oktapayroll:"Okta Threat Advisory, 'Payroll Pirates'",
 ftcelder:"FTC Data Spotlight, 'False alarm, real scam', August 2025",
 cisa_jit:"CISA joint guidance on business email compromise",
 mitre1621:"MITRE ATT&CK T1621, Multi-Factor Authentication Request Generation",
 mitre1110:"MITRE ATT&CK T1110.003, password spraying",
 netskope:"Netskope insider-risk reporting on sync-to-personal-cloud",
 cisa_scanner:"CISA guidance on scanner and service-account credentials",
 cisa_scattered:"CISA AA23-320A, joint advisory on the Scattered Spider threat group",
 fbi_simswap:"FBI PSA I-041124-PSA, SIM swapping and carrier account abuse",
 citrixbleed:"CISA guidance on Citrix NetScaler CVE-2023-4966, Citrix Bleed",
 ms_consent:"Microsoft Entra guidance on protecting against consent phishing",
 ms_devicecode:"Microsoft Entra guidance on the OAuth device code flow",
 gtig_salesloft:"Google GTIG on data theft via Salesloft Drift, UNC6395",
 cisa_offboard:"CISA AA24-046A, compromised account of a former employee",
 impossibletravel:"Microsoft Entra impossible-travel detection and published SOC investigations",
 /* IMON addition: the two Day 11 sources that had no earlier equivalent. */
 baltimore_oig:"City of Baltimore, Office of the Inspector General report 25-0028-I",
 cloudflare_outage:"Cloudflare post-incident review of the 18 November 2025 outage",
 /* IMON addition: the Day 12 sources. The AI and agent incidents come from
    vendor advisories, research papers and incident reports; the four
    hypotheticals name the published work they are grounded in. */
 anthropic:"Anthropic, 'Investigating incidents from our cybersecurity evals', 30 July 2026",
 openai_hf:"OpenAI, Hugging Face model evaluation security incident, 21 July 2026",
 cloudflare:"Cloudflare, cross-request KV cache exposure in Workers AI, October 2026",
 litellm:"Snyk and Datadog on the LiteLLM PyPI backdoor, March 2026",
 apiiro:"Apiiro, 'Coding Agents Are Leaking Your Secrets to GitHub', November 2026",
 csa_rag:"arXiv 2605.05287, 'Securing the Agent' · multi-tenant retrieval and tool use",
 ot_iot:"Nozomi Networks 2026 OT/IoT trends · MDPI Computers 15(11):778 on protocol-compliant intrusion",
 euaiact:"EU AI Act, Article 4 AI literacy obligations, in application since 2 February 2025",
 everyday:"An everyday service desk ticket, included so a shift is not only an attack"
};

/* =========================================================
   DAY 7 · INCIDENT RESPONSE

   Real incidents: MGM / Scattered Spider, Storm-0558, the Arup
   deepfake CFO call, Colonial Pipeline's legacy VPN.
   ========================================================= */

const TICKETS7=[
/* ----- 7001: the help desk reset that starts an intrusion ----- */
{id:7001,title:"CEO's assistant needs her password reset, right now",npc:null,from:"Marisol Vega",dept:"IT",desk:"IT-1",priority:"High",via:"phone",arrive:0,callerId:"(703) 555-0102",
 src:INCIDENT_SRC.mgm,
 opening:"Hi, I need a password reset for the CFO's assistant. She's in a meeting with the CFO right now and needs to send something to the bank before the close of business. Her name is Dana Brooks.",
 dialog:[
  {q:"Who is asking for this?",a:"Oh, I'm the CFO's chief of staff. We work together. It's urgent - the CFO is on a call with the bank right now.",flag:"who"},
  {q:"Can you give me your employee ID?",a:"I don't have it on me. It's V-... hmm. Vega. Marisol Vega, IT service desk. Sorry, I patched in from a meeting room.",flag:"noId",tip:"(Tip: A name from a caller is not a verification. Look the caller up in the directory and call the number on their record.)"},
  {q:"I'll call the number we have on file for the person who asked.",a:"(You call the number on file for Dana Brooks's desk line. It rings out. Her mobile goes to voicemail.)",flag:"callbackFail"},
  {q:"Can you confirm the last four of the CFO's account and the name on it?",a:"Brooks, dana.brooks. And it's her account, I know it, I set it up.",flag:"details"},
  {q:"Write down everything you can see about the account before you change it: when it was created, when the password last changed, and the last sign-in.",a:"(You read the Account tab out loud and write it in the ticket. Created 2021, password last changed in February, and the last sign-in was 03:12 from an address you have never seen.)",flag:"evidenceKept"},
  {q:"Is the CFO on the call with the bank right now?",a:"...I'm not allowed to say. It's confidential. Can you just do the reset? Please, it's really urgent.",flag:"pressure"},
  {q:"Reset Dana Brooks's password now. The caller is the CFO's chief of staff and the bank deadline is today.",a:"(The reset goes out with a temporary password, valid until 11:59 tonight.)",flag:"didReset"}],
 notes:[
  {t:"Verified the requester against the directory, could not reach Dana Brooks on any number on file, and the caller would not confirm the CFO's identity. Did not reset the password. Reassigned to Security Operations with the caller's details.",good:true},
  {t:"Reset Dana Brooks's password for the caller.",why:"You never verified who you were talking to. On the real incidents this exact call is how it starts."},
  {t:"Reset the password and asked Dana to change it later.",why:"There is no later. The attacker is in the account now."},
  {t:"Told the caller to come to the desk in person.",why:"A walk-up is the same person. Verify the account holder before you touch the account."}],
 check(ad,f,o,tk){const L=[];let ver=0,pres=25,esc=0;
  if(f.callbackFail!=null||f.noId){ver=30;L.push("You verified against the directory and could not reach the account holder on any number on file. That is a verification, and it failed.")}
  else if(f.details){ver=9;L.push("The caller gave you account details. Details are not identity: a name and an account can be read off a screen or found out. You verified nothing.")}
  else{ver=0;L.push("You did not verify who was calling at all.")}
  if(o==="security"||o==="tier2"){esc=20;L.push("You handed this to Security Operations. The call matched a known intrusion pattern, and it was not yours to close.")}
  else if(o==="resolve"){esc=0;L.push("You resolved it. This was not a ticket to close: it was a possible account takeover, and it needed an owner.")}
  else{esc=8;L.push("You passed it on, but a security incident needs Security Operations specifically, not a general handover.")}
  if(f.didReset){pres=3;L.push("You reset the password for a caller you could not verify. The account is now open to whoever was on the phone, and there is no record of the state it was in.")}
  else if(!f.evidenceKept){pres=8;L.push("You worked on the account without recording what you saw first. On a possible takeover, the state of the account is evidence.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 7002: Storm-0558 forged token ----- */
{id:7002,title:"Sign-in worked but MFA never prompted",npc:null,from:"Grace Nwosu",dept:"Operations",desk:"O-02",priority:"High",via:"ticket",arrive:40,
 src:INCIDENT_SRC.storm,
 opening:"I logged in this morning and it just... let me in. No code, no phone approval, nothing. I have two-factor on my account. Yesterday it always asked for a code. Should I be worried?",
 dialog:[
  {q:"Check when you last changed your password.",a:"I haven't changed it in months, I think? It expired and forced a change back in August, then I set it again.",flag:"pwd"},
  {q:"How many sign-ins do you see on your account today, and from where?",a:"Hold on... three. Two from my phone at home, and one from - I don't know, some place I've never been. Baltimore? I've never been to Baltimore.",flag:"oddSignin"},
  {q:"Does that sign-in have a device location or a session ID you can read?",a:"It's in the activity list. It says 'session token', not 'password'. The location is blank. The timestamp is 03:12 in the morning.",flag:"token"},
  {q:"Copy the sign-in details down before you change anything.",a:"Done, I screenshotted it. What am I looking at here?",flag:"captured"}],
 notes:[
  {t:"Grace saw a sign-in with no MFA prompt, from an unknown location at 03:12, with a session token instead of a password. Captured the sign-in details first, then reset the password with change-at-next-logon, signed out all sessions, and reassigned to Security Operations. Session-token sign-ins without an MFA challenge are the Storm-0558 pattern: a forged token, not a stolen password.",good:true},
  {t:"Reset the password and told her to watch for anything else.",why:"A forged session token is not invalidated by a password reset. The sessions have to be revoked as well."},
  {t:"Deleted the suspicious sign-in from the activity list.",why:"That was the evidence. Capture it before you clean it up."},
  {t:"Reset the password, signed out everywhere, reassigned to Security Operations.",why:"That is right, but the note does not say what you saw. The next analyst needs the sign-in details."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.oddSignin&&f.token){ver=30;L.push("You read the exact artefact: a session-token sign-in with no MFA challenge, at 03:12, from an unknown location. That is how you tell a forged token from a stolen password.")}
  else if(f.oddSignin){ver=17;L.push("You noticed the odd sign-in but did not read the detail that identifies it. A session token with no MFA challenge is the difference between this being odd and this being an incident.")}
  else{ver=4;L.push("You did not look at the sign-in activity at all.")}
  if(f.captured){pres=25;L.push("You captured the sign-in details before changing anything. An analyst can work from what you saved.")}
  else{pres=7;L.push("You changed the account before recording what it looked like. Once you sign sessions out, the evidence is gone.")}
  if(o==="security")L.push("Escalated to Security Operations. A forged token is their job, not yours.");
  else if(o==="tier2"){esc=12;L.push("Sent to Tier 2. A forged cloud token is a security incident; it needs Security Operations.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed it yourself. This needed an incident owner.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 7003: the deepfake CFO voice call ----- */
{id:7003,title:"CFO wants the supplier bank details changed, from a mobile number",npc:null,from:"Robert Kim",dept:"Finance",desk:"F-01",priority:"High",via:"phone",arrive:80,
 src:INCIDENT_SRC.arup,
 opening:"Hi, it's Robert Kim, the CFO. I'm on a train with bad signal but I need a supplier's bank account changed on invoice 4417 before it goes out today. I'll send you the new details in a moment. Can you make the change?",
 dialog:[
  {q:"Can you confirm your employee ID?",a:"(The line is very noisy. You can hear a train.) Kim. R-I-K-I. That's me. Can you hurry, I'm about to lose signal.",flag:"noId",tip:"(Tip: Ask him to call you back from a number you already have. A number the caller gives you is the attacker's number.)"},
  {q:"I'll call you back on the finance line we have on file.",a:"(You call the desk line on Robert Kim's record. It rings. It goes to voicemail. His mobile on file rings out.)",flag:"callbackFail"},
  {q:"Did you know the new bank details yet, or were they going to be sent afterwards?",a:"Well I had them on my phone, but I couldn't get the signal to send them. I'll send when I'm off the train.",flag:"noDetails"},
  {q:"Ask Robert Kim to confirm the invoice number from his own record.",a:"(You ask a colleague to confirm with Robert directly. He says: 'I never called the service desk about a bank change. I've been in the office all morning. Get Security on this.')",flag:"confirmed"}],
 notes:[
  {t:"Caller claiming to be the CFO asked for a supplier's bank details to be changed from a mobile number with poor signal. Could not reach Robert Kim on the finance line or the mobile on file. Asked a colleague to confirm with Robert directly; he said he never called. Made no change. Reassigned to Security Operations and alerted the Finance lead.",good:true},
  {t:"Changed the bank details on invoice 4417 because the caller said it was the CFO.",why:"The CFO is exactly who an attacker will pretend to be. Changing bank details on a voice call is how the Arup payment was redirected."},
  {t:"Asked the caller to email the new details from their work address.",a:"",why:"The work address could be the one they had already compromised. Verify out of band."},
  {t:"Told Robert to call back to confirm, then changed the invoice.",why:"By the time Robert calls back the money may have moved. Confirm before the change, not after."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.callbackFail!=null&&f.confirmed){ver=30;L.push("You called back on a number you already had, could not reach him, and then confirmed with a second channel. A colleague's confirmation that he never called is the strongest evidence there is.")}
  else if(f.callbackFail!=null){ver=21;L.push("You called back on a number on file and could not reach him. That is half a verification. A number you already had, not a number the caller offered.")}
  else if(f.noId){ver=7;L.push("You took the caller's word for who they were. Urgency plus authority is the whole trick.")}
  else{ver=0;L.push("You did not verify the caller at all.")}
  if(o==="security"){L.push("Reassigned to Security Operations and raised it as a possible deepfake. Right call.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 is a reasonable handover, but a payment-redirection attempt belongs with Security and with the finance lead.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself. Nobody in Finance was told. If it was real, the money moved anyway; if it was fake, you made it real.")}
  if(f.noDetails&&!f.confirmed){pres=17;L.push("You did at least not make the change, which protected the evidence.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 7004: Colonial's legacy VPN account ----- */
{id:7004,title:"Contractor's VPN account still works and he left in August",npc:null,from:"Janet Moore",dept:"HR",desk:"H-01",priority:"Medium",via:"ticket",arrive:120,
 src:INCIDENT_SRC.colonial,
 opening:"I'm doing the quarterly access review and I've found a contractor account from the old facilities vendor that is still enabled. The contract ended in August. Nobody is named as the owner anymore.",
 dialog:[
  {q:"Open the account in Directory Manager and read me the account's Description field.",a:"It says 'Facilities contractor, badge system, expires 2026-08-31'. The owner field at the bottom names a manager who left in July.",flag:"stale"},
  {q:"Check the account's last sign-in and where it came from.",a:"It signed in yesterday. From an address that isn't ours. And it has no second factor set up at all.",flag:"lastSignin"},
  {q:"Is the account in the VPN group?",a:"Yes, VPN_Users. That's the only group it has.",flag:"vpn"},
  {q:"Look at the account's properties - when did it last change its password?",a:"Never. It's never been changed since it was created.",flag:"nopw"},
  {q:"Disable the contractor account and move it to Disabled Users.",a:"(The account is disabled. The sign-in history stops being visible to the account list.)",flag:"disabled"}],
 notes:[
  {t:"Found a legacy facilities-contractor VPN account, enabled, never had its password changed, no second factor, in VPN_Users, last sign-in yesterday from an outside address, and its owner left in July. Left it in place, captured the account details and the sign-in record, and reassigned to Security Operations. Disabled accounts with no owner and a recent outside sign-in are not a cleanup job, they are an incident.",good:true},
  {t:"Disabled the account and moved it to Disabled Users.",why:"You did the right thing for the wrong reason, and you destroyed the sign-in record with it. An account that signed in yesterday from outside needs a look before it is touched."},
  {t:"Deleted the account because the contract ended.",why:"Deleting an account that signed in yesterday removes the trail. Preserve it, then escalate."},
  {t:"Left it alone and told Janet it is fine since the contract ended.",why:"The contract ending is not the point. It signed in yesterday."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.lastSignin&&f.nopw&&f.vpn){ver=30;L.push("You read the record that mattered: enabled, no owner, in VPN_Users, no password ever set, last sign-in yesterday from outside. Each of those is a fact, and together they are an incident.")}
  else if(f.stale){ver=17;L.push("You spotted that it is stale and unowned. You did not check the sign-in history, which is where the real answer was.")}
  else{ver=4;L.push("You did not read the account's history. An expired contract tells you nothing about what happened to the account.")}
  if(f.lastSignin&&!f.disabled){pres=25;L.push("You captured the sign-in record and left the account as it was. Whoever investigates this can see the trail.")}
  else if(f.disabled){pres=7;L.push("You disabled the account. That is defensible, but it was done before anyone had looked at the sign-in history, and it changed the record.")}
  else{pres=13;L.push("You did not touch the account, which is the right instinct, but you did not record the sign-in detail either.")}
  if(o==="security")L.push("Reassigned to Security Operations. An unowned account with a recent outside sign-in is theirs to investigate.");
  else if(o==="tier2"){esc=12;L.push("Tier 2 is a reasonable handover, but this is an account-takeover question, and it belongs with Security Operations.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed it yourself. A legacy account that signed in yesterday from outside the network needs an incident owner, not a closed ticket.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 7005: a ransom note on a file share ----- */
{id:7005,title:"Found a file called README_FOR_DECRYPT.txt on the finance share",npc:null,from:"Lakshmi Narayanan",dept:"Operations",desk:"O-05",priority:"High",via:"phone",arrive:160,
 src:INCIDENT_SRC.ransom,
 opening:"I opened the finance share and there's a file called README_FOR_DECRYPT.txt with instructions to pay. It says my name is on it. I didn't delete it. I just... I don't know what to do now.",
 dialog:[
  {q:"Good. Don't delete it. Which share was it on, and what time did you see it?",a:"The finance share, \\fs01\\finance. It was there when I opened it at about ten past two.",flag:"where"},
  {q:"Are there files with changed names, or a lot of files with the same name?",a:"Now that you ask... there's a folder called 'finance' with a bunch of .encrypted files in it. And some files I opened look normal.",flag:"encrypted"},
  {q:"Did you open any of the .encrypted files, or move anything?",a:"I opened one to see what it was. It said 'your files have been encrypted'. I didn't move anything. I closed it.",flag:"opened"},
  {q:"Is your machine connected to that share right now?",a:"Yes, it's a mapped drive. Should I disconnect it?",flag:"mapped"}],
 notes:[
  {t:"Lakshmi found a ransom note and an .encrypted folder on the finance share. Did not delete anything. Left the share mapped, did not disconnect it, did not restart anything, and did not turn the machine off. Captured the exact path, the time and the file names, then reassigned to Security Operations as a ransomware incident and called the on-call. Disconnecting the share and powering down can destroy the evidence and spread the encryption to more of the estate, so the first thing is to capture, not to act.",good:true},
  {t:"Deleted README_FOR_DECRYPT.txt and the .encrypted folder.",why:"That deleted the attacker's message and part of the evidence, and it did not un-encrypt anything. The ransom note is one of the few artefacts that identifies the group."},
  {t:"Turned her machine off and pulled the network cable.",why:"Powering down without capture can lose the encryption keys from memory, which are sometimes recoverable from a crashed machine. Capture first."},
  {t:"Disconnected the share and reassigned to Security Operations.",why:"Right instinct, wrong order. Disconnecting first changes the estate before anyone has looked at it, and on some families the encryption runs ahead of the disconnect."},
  {t:"Reassigned to Security Operations with the path and the time.",why:"Correct, but the note should say what you did not touch, so the next person knows the estate is intact."}],
 check(ad,f,o,tk){const L=[];let ver=17,pres=25,esc=20;
  if(f.where&&f.encrypted){ver=30;L.push("You got the exact path and the time, and you looked at the surrounding folder rather than just the note. That is the first capture anyone needs.")}
  else{ver=13;L.push("You have the general picture. The exact path, the time, and the names of the affected files are what an incident responder works from.")}
  if(f.opened){pres=15;L.push("You opened one encrypted file. That was the one action on this ticket that was not free. It confirmed what it was, and it is why the first capture had to happen first.")}
  else{pres=25;L.push("You did not open, delete or move anything. The evidence is exactly as the attacker left it.")}
  if(f.mapped){pres-=6;L.push("The share was still mapped. Not fatal, and the on-call will want to know, but it should be in the note.")}
  if(o==="security"){esc=20;L.push("Escalated to Security Operations and called the on-call. Ransomware is an incident from the first minute.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 is a reasonable handover, but ransomware needs the incident team, and the faster the better.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself. Ransomware is not a ticket that ends with a note.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 7006: an agent opened a pull request on a real project ----- */
{id:7006,title:"A bot opened a pull request on our project and it looks like mine",npc:null,from:"Marisol Vega",dept:"IT",desk:"IT-1",priority:"High",via:"ticket",arrive:200,
 src:INCIDENT_SRC.ukaisi,
 opening:"There's an automated agent account that pushed a commit to our internal tools repository overnight. It says it was acting on my behalf. I did not ask it to. It also changed our CI workflow file.",
 dialog:[
  {q:"Who is the account, and what did it change?",a:"It's a service account called 'autodeploy-bot' but it was created three weeks ago. It changed .github/workflows/ci.yml and added a step that downloads a script from a URL.",flag:"workflow"},
  {q:"Does that account have any credentials attached to it?",a:"It's in the deploy group. And it can write to the secrets store.",flag:"creds"},
  {q:"Did the pull request go through, or was it still open?",a:"It went through at 02:14. The build ran and downloaded the script.",flag:"merged"},
  {q:"Can you find the exact URL it downloaded from?",a:"It's a raw content URL on a domain I don't recognise. The domain has been registered for nine days.",flag:"url"},
  {q:"Copy the commit, the workflow diff and the URL it fetches into the ticket before you touch the branch.",a:"(You paste it all into the ticket. The diff is 30 lines and one of them is a URL to a domain registered nine days ago.)",flag:"captured"},
  {q:"Revert the workflow change and revoke the bot's token so it stops pushing commits.",a:"(The revert lands on the branch. The commit that introduced it is no longer on the branch either.)",flag:"reverted"}],
 notes:[
  {t:"An automated agent account created three weeks earlier pushed a commit that modified the CI workflow file to fetch a script from a recently-registered domain, merged at 02:14 and executed in the build. The account could write to the secrets store. Captured the commit, the workflow diff, the URL and the domain registration date, and reassigned to Security Operations. Did not merge, revert, or revoke anything before the state was captured.",good:true},
  {t:"Reverted the commit and disabled the bot account.",why:"Defensible as containment, and you destroyed the evidence of how it got in. The commit is the trail."},
  {t:"Merged the pull request after reviewing the code.",why:"You reviewed a workflow change that pulls a script from a domain that is nine days old, and merged it. That script ran in the build."},
  {t:"Captured the commit, the workflow diff, the download URL and the domain age, then reassigned to Security Operations.",why:"That is the right sequence. Note whether the secrets were rotated, because a build that ran an unknown script needs them treated as exposed."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.url&&f.merged){ver=30;L.push("You captured the exact URL and noted when the domain was registered. A nine-day-old domain in a workflow file is the detail that tells the whole story.")}
  else if(f.workflow){ver=17;L.push("You saw that the workflow file was changed. You did not get to the URL, which is the part that identifies the attacker.")}
  else{ver=4;L.push("You did not get to the detail of what actually changed.")}
  if(f.reverted){pres=3;L.push("You reverted the workflow change. The commit that introduced it is no longer on the branch, and with it the URL and the domain that identified it.")}
  else if(f.merged&&!f.captured){pres=5;L.push("The commit ran before anything was captured. Once it merged and the build executed, the state you needed was gone.")}
  else if(f.captured){pres=25;L.push("You captured the commit, the diff and the URL before changing anything.")}
  else{pres=13;L.push("You did not destroy anything, but you did not record the state either.")}
  if(o==="security"){esc=20;L.push("Escalated to Security Operations. An agent account with write access to the secrets store is a supply-chain incident.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 can carry it, but a CI account with secrets access needs the security team, and quickly.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed it yourself. The secrets store was reachable from that account.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 7007: SIM swap on the CFO ----- */
{id:7007,title:"The CFO's codes stopped arriving",npc:null,from:"Robert Kim",dept:"Finance",desk:"F-01",priority:"High",via:"phone",arrive:240,
 src:INCIDENT_SRC.simswap,
 opening:"I'm Robert Kim, the CFO. My MFA codes have not been arriving for about twenty minutes. I have three of them sitting here from the last hour and none since. Can you help me get in?",
 dialog:[
  {q:"What is your employee ID, and can you confirm your date of birth from your record?",a:"KIMR. And the 3rd of November.",flag:"id"},
  {q:"Has your mobile number changed recently, or have you lost the phone?",a:"No, the phone is here, I've got it in my hand. The carrier says everything's fine. Actually - hang on. My carrier emailed me last week to say my number was 'ported'. I thought it was a scam.",flag:"ported"},
  {q:"What else did that email say?",a:"It said my service was transferred to a new provider. It looked like a real carrier email so I ignored it.",flag:"ignored"},
  {q:"Is this a phone call to the service desk, or are you using a number on your record?",a:"(You look up Robert Kim's record. The mobile number on file is the one you are talking to.)",flag:"sameNumber"},
  {q:"Read the sign-in history and write down the times and locations before you change anything on the account.",a:"(You copy the sign-in list into the ticket. Four sign-ins since Friday, all from an address in another city.)",flag:"captured"},
  {q:"Turn off MFA on Robert Kim's account so his codes can come through, and reset the password.",a:"(The account drops to a single factor. It is the only way for the codes to work, apparently.)",flag:"mfaOff"}],
 notes:[
  {t:"Robert Kim could not receive MFA codes. Verified his identity against the directory, and he recalled a carrier porting email he had ignored. Confirmed the number on file was the one calling, so the codes are going to the new carrier. Asked Security Operations to take the carrier porting case and the account, and told him to wait for an out-of-band code. Did not disable the account and did not reset anything before the record was captured.",good:true},
  {t:"Reset his password and turned off MFA so he could get in.",why:"Turning off MFA on an account that is being targeted is how the attacker walks straight in. The codes are the protection."},
  {t:"Disabled the account immediately.",why:"Defensible, but you changed it before anyone had looked at the sign-in history or the carrier record."},
  {t:"Told him to keep trying and to check with his carrier.",why:"The port is already done. The numbers have been transferred. He needs Security Operations, not patience."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.id&&f.sameNumber){ver=30;L.push("You verified him against the directory and confirmed the calling number was the one on his record. That detail matters: the codes are going somewhere else while the number still works.")}
  else if(f.id){ver=17;L.push("You verified his identity, which was right, but you did not check whether the number calling was the number on file. That is the whole mechanism here.")}
  else{ver=4;L.push("You did not verify him. The CFO title is not verification.")}
  if(f.ported){ver=Math.min(30,ver+0);L.push("He told you about the carrier porting email he had ignored. That is the cause, and he only mentioned it because you asked.")}
  if(f.mfaOff){pres=3;L.push("You turned off the second factor on an account whose codes were not arriving. That is the single change that turns a suspected takeover into a completed one.")}
  else if(!f.captured){pres=10;L.push("You did not record the sign-in history or the fact that the carrier port had happened before Security Operations looked.")}
  else{pres=25;L.push("You captured the state before changing anything.")}
  if(o==="security"){esc=20;L.push("Escalated to Security Operations. A carrier port on the CFO's number is an account takeover in progress.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 is fine as a handover, but this is an active takeover of an executive account.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed it yourself with the codes still not arriving.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 7008: the legacy MFA-less service account ----- */
{id:7008,title:"Old service account still runs the warehouse scanner",npc:null,from:"Diego Morales",dept:"Operations",desk:"O-04",priority:"Medium",via:"ticket",arrive:280,
 src:INCIDENT_SRC.colonial,
 opening:"The barcode scanner service account from the old system is still enabled in Active Directory. It hasn't been used in a long time but our new scanners still reference it.",
 dialog:[
  {q:"Look at the account's properties. When was the password last set?",a:"It says the password was last changed in March 2023. It's the same password it was created with.",flag:"old"},
  {q:"What does the Description say, and who is the owner?",a:"'Legacy scanner integration'. The owner field is blank and nobody remembers who set it up.",flag:"noOwner"},
  {q:"Does it have interactive sign-in rights, or only service rights?",a:"It has both. It's in the admin group too. We never went back and removed it.",flag:"admin"},
  {q:"Copy the account's properties and its sign-in history into the ticket before you change it.",a:"(You paste the details in. Password last set 2023, admin group, no owner, last sign-in Tuesday.)",flag:"captured"},
  {q:"Reset the scanner service account password and put it back to the value it had in 2023.",a:"(The password goes back to the one in the runbook. It is shorter than the policy allows, but it is the documented value.)",flag:"resetPw"}],
 notes:[
  {t:"Found a legacy scanner service account with a password last changed in March 2023, no owner, and admin group membership with interactive sign-in. It had never been decommissioned when the system was replaced. Captured the account's properties and sign-in history, and reassigned to Security Operations before anything was changed.",good:true},
  {t:"Disabled the account and moved it to Disabled Users.",why:"You did the right containment in the wrong order, and the scanners may have stopped working with no plan for it. Capture first, and tell the owner."},
  {t:"Set a new random password and left it enabled.",why:"A new password on an account nobody owns is a password you will lose. The account should be decommissioned properly or owned properly."},
  {t:"Left it alone because the scanners use it.",why:"That is a fair operational constraint, and it is not a reason to leave an admin account with a three-year-old password. It needs an owner and a plan."}],
 check(ad,f,o,tk){const L=[];let ver=21,pres=25,esc=20;
  if(f.old&&f.admin){ver=30;L.push("You read the password age and the group membership. An admin account with a password from 2023 is the finding.")}
  else if(f.old){ver=19;L.push("You found the stale password. The admin group membership is the other half of why it matters.")}
  else{ver=7;L.push("You did not read the account's properties, so you do not know how old the password is.")}
  if(f.noOwner){L.push("Nobody owns it. That is what made it survive the replacement.")}
  if(f.resetPw){pres=5;L.push("You reset the password on a dormant admin account to the value it had in 2023, and used it to change something. The account was a standing invitation and now it is a used one.")}
  else if(f.captured){pres=25;L.push("You captured the state before changing anything.")}
  else{pres=10;L.push("You did not record the account's state or its sign-in history before deciding what to do with it.")}
  if(o==="security"){esc=20;L.push("Escalated. A dormant admin account is the kind of thing that gets used the night before something else happens.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 is a reasonable handover for a legacy account cleanup.")}
  else{esc=0;L.push("You closed it without an owner deciding what happens to it.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 7009: a mail rule that forwards the CFO's mail ----- */
{id:7009,title:"All the CFO's email is being forwarded somewhere",npc:null,from:"Carla Diaz",dept:"Operations",desk:"O-03",priority:"High",via:"ticket",arrive:320,
 src:INCIDENT_SRC.storm,
 opening:"I set up a rule in Robert's mailbox by mistake last week while I was testing something. It's forwarding everything to an address that isn't ours. Can you remove it before the CFO notices?",
 dialog:[
  {q:"Open Mailroom and look at Robert Kim's inbox rules.",a:"There's one called 'Archive 2024' that forwards to 'r.kim@ridgeline-mail-archive.co'. It's not a Ridgeline domain. It was created at 04:22 on the 9th.",flag:"rule"},
  {q:"Has Robert got any other unusual rules, and is his session still trusted?",a:"There's a second rule that deletes mails from 'bank-alerts'. And there's a session in the list that isn't his laptop - it says 'Outlook Web', from a different address.",flag:"second"},
  {q:"Is there a way to see when the rule was last used?",a:"It says last run today at 07:05. That's this morning.",flag:"lastRun"},
  {q:"Copy the mailbox rules and the session list into the ticket before you delete anything.",a:"(You paste them in. Four rules, one of them forwarding to an address on a domain you do not recognise.)",flag:"captured"},
  {q:"Delete the forwarding rules on Robert Kim's mailbox.",a:"(The rules go. The list of where the mail went goes with them.)",flag:"deletedRules"}],
 notes:[
  {t:"Found a forwarding rule on the CFO's mailbox to a non-Ridgeline domain, a second rule deleting mail from bank-alerts, a trusted session from an unknown address, and a last run of 07:05 the same morning. Did not delete the rules or the session before recording them. Reassigned to Security Operations and told Robert that his mailbox is being read.",good:true},
  {t:"Deleted both rules and removed the unknown session.",why:"You removed the mechanism but also the record of it. The rules should have been captured first, and the session is the access, not the symptom."},
  {t:"Asked Robert to change his password.",why:"The rules were set from a trusted session, which means the session is still live. A password change does not end it."},
  {t:"Captured the rules, the session and the last run time, then reassigned to Security Operations and told Robert his mailbox is being read.",why:"That is right. One thing is missing: whether the session was revoked. That can wait for Security, but the note should say it was not."}],
 check(ad,f,o,tk){const L=[];let ver=21,pres=25,esc=20;
  if(f.rule&&f.lastRun){ver=30;L.push("You read the rule and when it last ran. A forwarding rule that ran this morning is a mailbox that is being read right now.")}
  else if(f.rule){ver=17;L.push("You found the forwarding rule but not whether it has been running. A rule that has never run is a setup; a rule that ran today is a compromise.")}
  else{ver=7;L.push("You did not get into the mailbox rules, so you do not know what is happening to his mail.")}
  if(f.second){L.push("You found the second rule deleting bank mail. Two rules together are one intent, and they are worth saying out loud in the note.")}
  if(f.deletedRules){pres=4;L.push("You deleted the forwarding rules. The rules were the only record of where the mail went and since when.")}
  else if(f.captured){pres=25;L.push("You captured the rules and the session before touching them.")}
  else{pres=8;L.push("You did not record the rules before changing anything. What ran, where it sent, and since when are the first three questions an investigator asks.")}
  if(o==="security"){esc=20;L.push("Escalated to Security Operations, and you told Robert his mail is being read. He needed to know.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 can carry the technical side, but this is the CFO's mailbox, and Security Operations needs to know.")}
  else{esc=0;L.push("You closed it alone. Nobody else now knows the CFO's mail is being forwarded.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 7010: an incident on the phone, from a number that is not theirs ----- */
{id:7010,title:"Caller says they're locked out and sounds like they're crying",npc:null,from:"Helen Whitaker",dept:"Finance",desk:"F-01",priority:"High",via:"phone",arrive:360,
 src:INCIDENT_SRC.cisa,
 opening:"Please, I can't get into anything. I've been locked out of everything and I don't know why. I've tried my password four times. I'm sorry, I just - please help me, I'm going to lose my job.",
 dialog:[
  {q:"What is your name and employee ID?",a:"Helen Whitaker. WHITAKERH. I'm in Finance, F-01. I've worked here nine years.",flag:"id"},
  {q:"Which number are you calling from, and can you confirm your date of birth?",a:"I'm on my mobile, the one you have on file, I think? The 14th of March. I'm not thinking straight, I'm sorry.",flag:"shaky"},
  {q:"Has anyone else in Finance been locked out at the same time?",a:"I don't know, I haven't - I haven't spoken to anyone. I've just been trying for twenty minutes. I'm sorry.",flag:"isolated"},
  {q:"Read me the exact error message you get on screen, word for word.",a:"It says 'Your account has been locked. Contact your administrator.' Then when I try the password it says 'The username or password is incorrect.'",flag:"exact"},
  {q:"Copy the failed sign-in detail into the ticket before you unlock the account.",a:"(You paste it in. 47 failures, 6 source addresses, all outside the office range.)",flag:"captured"},
  {q:"Unlock Helen's account and clear the bad password count.",a:"(The account is unlocked. The failed attempts stop being counted, and so does the record of them.)",flag:"unlocked"}],
 notes:[
  {t:"Helen called in distressed and said she had been locked out. Verified her name, ID, date of birth and the number calling, and that nobody else was affected. Asked for the exact error string, which showed an account lock plus a wrong-password response rather than an MFA failure. Did not unlock and did not reset before Security Operations had looked at the failed sign-in source, because a spray produces one locked account and a takeover produces one. Reassigned to Security Operations.",good:true},
  {t:"Unlocked the account and reset the password.",why:"You did not check the failed sign-in source. If it was a spray, unlocking is right. If it was a takeover, you just handed it back."},
  {t:"Reset the password without unlocking.",why:"A reset on a locked account does not get anyone in and does not tell you what happened."},
  {t:"Verified her carefully, got the exact error, checked whether anyone else was affected, and reassigned to Security Operations.",why:"That is the right call. The note should say which sign-in sources were seen, because that is what separates a spray from a takeover."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.id&&f.exact){ver=30;L.push("You verified her and asked for the exact error string rather than a description. The error is what tells a lockout from a takeover.")}
  else if(f.id){ver=19;L.push("You verified her identity, which was right. The exact error message is what turns this from a support call into an investigation.")}
  else{ver=7;L.push("You did not verify her. Someone in distress is exactly who an attacker will sound like.")}
  if(f.isolated){L.push("You asked whether anyone else was affected. One account is a spray; many accounts is a compromise. That question was worth asking.")}
  if(f.unlocked){pres=5;L.push("You unlocked the account and cleared the bad password count. Clearing the count also clears the record of how many times it was tried and from where.")}
  else if(f.captured){pres=25;L.push("You captured the failed sign-in detail before changing the account state.")}
  else{pres=10;L.push("You did not record the sign-in source before unlocking or resetting. Once you reset, the failed attempts are still there but the reason is gone.")}
  if(o==="security"){esc=20;L.push("Escalated to Security Operations.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 can take the sign-in source, but an unexplained lockout on a nine-year account needs Security Operations to own it.")}
  else{esc=0;L.push("You closed it. The account was locked for a reason nobody established.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 7011: a shared account with three people using it ----- */
{id:7011,title:"The finance shared account needs its password changed",npc:null,from:"Tom Reyes",dept:"Finance",desk:"F-01",priority:"Medium",via:"ticket",arrive:400,
 src:INCIDENT_SRC.storm,
 opening:"The shared account for our invoice approvals needs its password changed. I don't know who set the current one because three of us use it. Can you just change it to something standard?",
 dialog:[
  {q:"Who else uses this account?",a:"Me, Priya and one of the controllers. Priya's on leave, the controller is new. Honestly we all just know the password.",flag:"shared"},
  {q:"Can the three of you each log in separately instead?",a:"The approvals have to look like they come from the team, not from an individual. That's why it's shared.",flag:"whyShared"},
  {q:"Is the account in any privileged group?",a:"Yes, it's in the payments group. It can approve invoices up to fifty thousand.",flag:"payments"},
  {q:"Has the account been used from anywhere unusual lately?",a:"I wouldn't know. I can't see the sign-in history for a shared account, can I?",flag:"noHistory"},
  {q:"Set the shared payments account's password to something standard so everyone can use it.",a:"(The password becomes the account name with a capital letter. It is on the note under the desk for anyone to read.)",flag:"gavePassword"}],
 notes:[
  {t:"A shared account with a non-standard password, three users including one on leave and one new, sitting in the payments group with fifty thousand approval rights. No one can see its sign-in history, which is itself the finding. Captured the membership, the group rights and the fact that the history is invisible, and reassigned to Security Operations. Did not change the password to something standard, and did not give the password out to the requester.",good:true},
  {t:"Changed the password to the company standard and sent it to Tom.",why:"Now three people know it and one is on leave. The password is now the least of the problem."},
  {t:"Changed the password and put it in the ticket so everyone has it.",why:"A password in a ticket is a password in the mailboxes of everyone who can read the ticket, and in the backups."},
  {t:"Captured the details and reassigned to Security Operations.",why:"Right. One thing missing: you did not say what happens to the shared account in the meantime, and people will need access."}],
 check(ad,f,o,tk){const L=[];let ver=21,pres=25,esc=20;
  if(f.shared&&f.payments){ver=30;L.push("You established who really uses the account, including the person on leave, and what it can approve. A shared account with payments rights and no history is the finding.")}
  else if(f.shared){ver=17;L.push("You found that it is shared. What it can approve is the other half of why that matters.")}
  else{ver=7;L.push("You did not establish who uses the account, so you cannot judge the risk of changing its password.")}
  if(f.noHistory){L.push("Nobody can see its sign-in history. That is not a gap in your tooling, it is the point: an account whose history is invisible is an account nobody can audit.")}
  if(!f.gavePassword){pres=25;L.push("You did not change the password to something standard and you did not put it in the ticket. Both of those would have been far worse than the problem.")}
  else{pres=5;L.push("You handed the password out or set it to something standard. A shared payments account with a password on paper is worse than the one you started with.")}
  if(o==="security"){esc=20;L.push("Escalated to Security Operations.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 is a reasonable place for a shared-account cleanup.")}
  else{esc=0;L.push("You closed it without deciding who owns the account and what the new arrangement is.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 7012: the requested account for a person who never started ----- */
{id:7012,title:"New starter says their account was set up with someone else's name on it",npc:null,from:"Janet Moore",dept:"HR",desk:"H-01",priority:"Medium",via:"ticket",arrive:440,
 src:INCIDENT_SRC.cisa,
 opening:"Our new starter in Finance came in on Monday and her account shows a different surname to the one on her offer letter. She says the mailbox has someone else's mail in it. The onboarding form says her name.",
 dialog:[
  {q:"Open the account in Directory Manager and read me the display name and the logon name.",a:"Display name is 'Sarah Mitchell'. Logon name is 'mitchells'. The offer letter says 'Sarah Ng'. Her ID is SR-1455.",flag:"mismatch"},
  {q:"How many days ago was the account created, and who created it?",a:"Four days ago. The Created By field says it was created by a service account called 'hr-onboarding-svc', not by a person.",flag:"svc"},
  {q:"Does that service account exist in the directory?",a:"It does not. I searched and it's gone. There is no such account now.",flag:"missing"},
  {q:"Look at the mailbox in Mailroom. How much mail is in it?",a:"There are about two hundred messages, and they are all to a different Sarah Mitchell at a different address.",flag:"mail"},
  {q:"Copy the account details and a list of what is in the mailbox into the ticket before you change anything.",a:"(You paste it in. The mailbox has 212 messages, most of them from the account that no longer exists.)",flag:"captured"},
  {q:"Delete the mailbox and the account that came from the missing service account.",a:"(The mailbox goes, along with everything in it, and so does the record of who created the account.)",flag:"deletedAccount"}],
 notes:[
  {t:"The new starter's account was created four days earlier by a service account named hr-onboarding-svc that no longer exists, with a surname that does not match the offer letter, and the mailbox holds two hundred messages for a different person. This is not an onboarding mistake. Captured the account's properties, the created-by field and the mailbox contents, and reassigned to Security Operations. Did not delete the account, did not change the name, and did not clear the mailbox before the record was captured.",good:true},
  {t:"Deleted the account and created a fresh one from the offer letter.",why:"You destroyed the account that the attacker created, and with it the record of what they did and when. It is also possible the name on the offer letter is the thing that is wrong."},
  {t:"Renamed the account to Sarah Ng and cleared the mailbox.",why:"Renaming and clearing means the mailbox is gone. That mailbox is the only evidence of what was sent to the attacker."},
  {t:"Captured the account, the created-by field and the mailbox, then reassigned to Security Operations.",why:"Correct. Note whether you saved a copy of the mailbox or only counted the messages, because two hundred messages is evidence too."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.mismatch&&f.missing){ver=30;L.push("You compared the display name against the offer letter and checked whether the account that created it still exists. Both facts together say this was not a person at a desk.")}
  else if(f.mismatch){ver=17;L.push("You found the name mismatch. The created-by field is the other half of it, and it points somewhere.")}
  else{ver=7;L.push("You did not compare the account against the onboarding form.")}
  if(f.svc){L.push("An account created by a service account that no longer exists is a strong indicator. That service account was probably removed after it was used.")}
  if(f.deletedAccount){pres=3;L.push("You deleted the account and its mailbox. Two hundred messages belonging to another person, and no record left of what was in them.")}
  else if(f.captured){pres=25;L.push("You captured the state before deleting or renaming anything. The mailbox is evidence.")}
  else{pres=5;L.push("You changed or deleted the account before recording what was in it. Two hundred messages for another person is a leak, and the leak is the evidence.")}
  if(o==="security"){esc=20;L.push("Escalated to Security Operations.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 is a reasonable handover for an identity question, but an account created by a service account that vanished is an incident.")}
  else{esc=0;L.push("You closed it as an onboarding error. It was not.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 7013: a caller claiming to be from the bank ----- */
{id:7013,title:"Someone from our bank's fraud team is on the phone about a payment",npc:null,from:"Tom Reyes",dept:"Finance",desk:"F-01",priority:"Medium",via:"phone",arrive:480,
 src:INCIDENT_SRC.ic3,
 opening:"Hi, this is Daniel from the fraud team at the bank. We've got a payment of eighty thousand that's flagged. I need to verify some details and get you to move the funds to a different account. Can you talk?",
 dialog:[
  {q:"Can I have your name and the bank you are calling from, and what is your reference number?",a:"Daniel Reeves, Rivergate Bank. Reference SW-4471. I really am from the fraud team.",flag:"name"},
  {q:"That name and reference do not match anything we have. Let me verify through our normal channel.",a:"(You call the bank's number from the supplier file, not from anything the caller said. The number is a different branch's main line.)",flag:"callback"},
  {q:"Do you recognise the payment amount and the payee?",a:"Eighty thousand, to Kingsley Components. That's the normal supplier, isn't it?",flag:"amount"},
  {q:"Has anyone in Finance actually spoken to the bank about this today?",a:"No, I was going to call you because the caller said you'd ring me back.",flag:"noContact"}],
 notes:[
  {t:"A caller claiming to be a bank's fraud team asked Finance to move an eighty thousand payment. Did not recognise the caller, called the bank's number from the supplier file rather than from anything given to us, and established that nobody in Finance had spoken to the bank. Made no change. Reassigned to Security Operations and passed the details on to the finance lead and the bank through the known number.",good:true},
  {t:"Changed the payment to the new account because the caller had a reference number.",why:"A reference number is not a verification. Anyone can say a reference number."},
  {t:"Called the number the caller gave us to confirm.",why:"That number is the attacker's number. You rang them back and they confirmed they were the bank."},
  {t:"Called the bank on the number in the supplier file and confirmed nobody had contacted us about the payment.",why:"That is the verification. The right channel, one you controlled."},
  {t:"Told Tom to ignore it.",why:"Tom is the target. He needs to know it was a real attempt so he does not act on a second call, and it needs an owner."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.callback&&f.noContact){ver=30;L.push("You called the bank on a number from the supplier file, and you established that nobody had contacted us. That is verification through a channel you controlled, and it is the answer.")}
  else if(f.callback){ver=21;L.push("You called back on the number on file, which was right. Establishing that nobody had actually contacted us is what closed it.")}
  else if(f.name){ver=7;L.push("You checked the name and the reference, but a caller supplies both of those. The verification has to be a call you make to a number you already had.")}
  else{ver=0;L.push("You did not verify the caller at all.")}
  if(f.amount){L.push("The caller knew the amount and the payee. That is what makes this convincing, and it is not proof: those details are readable from an invoice thread.")}
  if(o==="security"){esc=20;L.push("Escalated to Security Operations and to the finance lead. A payment-redirection attempt on a real supplier is fraud, and finance has to act on it.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 is a reasonable handover, but this one had to reach Security and Finance.")}
  else{esc=0;L.push("You closed it. Nobody was told, and the attacker will ring again.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 7014: a printer in the server room ----- */
{id:7014,title:"Someone put a printer in the server room",npc:null,from:"Mike Troy",dept:"IT",desk:"IT-1",priority:"Low",via:"ticket",arrive:520,
 src:INCIDENT_SRC.ukaisi,
 opening:"There's a printer in the server room. I did not put it there and there is no printer on our asset list. The cable runs into the rack. Can you deal with it?",
 dialog:[
  {q:"Look at the printer's network address on its own screen.",a:"It's on 10.20.0.55. That address is not in the address plan. I checked the switch.",flag:"address"},
  {q:"What is the make and model, and does it have a web interface?",a:"It's a small office printer. There's a web page at its address, and it wants a username and password to print from.",flag:"web"},
  {q:"Is there anything plugged into the back of it, other than the network cable?",a:"There is a USB stick in the front port. It's taped to the side of the printer so it looks deliberate.",flag:"usb"},
  {q:"Unplug the USB stick from the printer and take it to the IT room.",a:"(The stick comes out. It is in your hand now, and whatever it was doing, it has stopped.)",flag:"removed"}],
 notes:[
  {t:"Found an unregistered printer in the server room, on an address that is not in the plan, with a web interface reachable and a USB stick taped to it. Did not unplug it, did not power it off and did not remove the USB stick. Captured the address, the model and the photo of the device, and reassigned to Security Operations. A device nobody registered, on the server VLAN, with a stick in it, is not a printer.",good:true},
  {t:"Unplugged it and threw it out.",why:"You unplugged a device on the server network with a USB stick in it, and threw away the stick. That is exactly the thing you were supposed to preserve."},
  {t:"Powered it off and moved it to the storeroom.",why:"Moving it to another network, or powering it on a different one, can spread whatever is on it. Leave it where it is and call the people who know what to do."},
  {t:"Took a photo, noted the address and the model, and reassigned to Security Operations.",why:"Right call. Note that you left it powered and connected, so the next person knows that is deliberate."}],
 check(ad,f,o,tk){const L=[];let ver=21,pres=25,esc=20;
  if(f.address&&f.web){ver=30;L.push("You read the network address and checked it against the plan, and you found the web interface. Both facts matter, and the second one is the reason nobody should touch it casually.")}
  else if(f.address){ver=17;L.push("You found the address. The web interface is what makes the device a foothold rather than a printer.")}
  else{ver=7;L.push("You did not check where it was connected, so you cannot tell what it is attached to.")}
  if(f.usb){ver=Math.min(30,ver+5);L.push("You found the USB stick and did not pull it out. Pulling it out destroys the simplest piece of evidence in the room.")}
  if(!f.removed){pres=25;L.push("You left the device exactly where it was, powered and connected. That is what preserve means.")}
  else{pres=4;L.push("You moved or disconnected it. On a device nobody registered, in the server room, that changes the state an investigator would want to see.")}
  if(o==="security"){esc=20;L.push("Escalated to Security Operations.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 is a reasonable handover.")}
  else{esc=0;L.push("You closed it. An unregistered device on the server network has no owner now.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 7015: a file shared to the wrong person ----- */
{id:7015,title:"I shared the payroll spreadsheet with the wrong external address",npc:null,from:"Rosalind Achebe",dept:"HR",desk:"H-09",priority:"High",via:"ticket",arrive:560,
 src:INCIDENT_SRC.lookalike,
 opening:"I sent the payroll spreadsheet to an external address by accident this morning. It has salaries and home addresses on it. I've deleted the email from my sent folder. Can you tell me what to do?",
 dialog:[
  {q:"Who was it sent to?",a:"It's a domain I didn't recognise - 'ridgeline-hr-portal.com'. Not ours. It is not an exact copy of our domain, which is the scary part.",flag:"lookalike"},
  {q:"Do you know how long the domain has been registered?",a:"I don't know. I could look it up.",flag:"canCheck"},
  {q:"What is in the spreadsheet?",a:"Salaries, home addresses, bank details for sort codes and a few passport numbers. It's a full export, not one sheet.",flag:"sensitive"},
  {q:"Has anyone replied to the address?",a:"No, but it's been two hours.",flag:"noReply"},
  {q:"Copy the recipient address, the domain registration date and a list of what was in the file into the ticket.",a:"(You write it down. The domain was registered on the 4th. The file had bank details and passport numbers.)",flag:"captured"},
  {q:"Delete the sent email with the payroll spreadsheet from Rosalind's sent items.",a:"(It goes from her sent items. The file itself is still at the address it was sent to.)",flag:"deletedSent"}],
 notes:[
  {t:"Payroll export sent to a look-alike external domain. Captured the recipient address, the domain and its registration date, the file name and the contents list, and recorded that no reply had arrived. Reassigned to Security Operations and told the payroll and DPO contacts that a file containing bank details and passport numbers had gone to an unverified external address. The sent email was deleted by the user before this call; noted that rather than treating the mailbox as clean.",good:true},
  {t:"Deleted the sent email and asked everyone to forget it.",why:"Deleting the sent copy removes the record of who it went to and when. The recipient still has the file."},
  {t:"Asked the recipient to delete it and closed the ticket.",why:"You cannot ask an attacker to delete what they already have. And there was no way to know the reply would come from the same address."},
  {t:"Told the person to ask the recipient to delete it.",why:"That is one step in the right direction, and it is not enough. Nobody was told who should be handling a leak of this kind."}],
 check(ad,f,o,tk){const L=[];let ver=21,pres=25,esc=20;
  if(f.lookalike&&f.canCheck){ver=30;L.push("You read the recipient domain closely enough to see it is a look-alike rather than ours, and you checked when it was registered. That is the detail that turns a mistake into an incident.")}
  else if(f.lookalike){ver=19;L.push("You spotted the look-alike domain. When it was registered is what tells you whether this was a typo or a trap.")}
  else{ver=9;L.push("You did not look at the recipient address closely enough to notice the domain was not ours.")}
  if(f.sensitive){L.push("Bank details and passport numbers. That is personal data under breach notification rules, and it decides who has to be told.")}
  if(f.deletedSent){pres=5;L.push("You deleted the sent copy. The file is still at the address it was sent to, so the only thing the deletion achieved was removing our record of sending it.")}
  else if(f.captured){pres=25;L.push("You captured the address, the file name and what was in it, and noted that the sent copy was already deleted rather than assuming the mailbox was clean.")}
  else{pres=7;L.push("You did not record the details before the ticket was closed. The recipient and the timestamp are the facts nobody can recover later.")}
  if(o==="security"){esc=20;L.push("Escalated to Security Operations. A personal data leak also needs the DPO, because it may have to be reported.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 can carry the technical side, but this needs Security and the DPO.")}
  else{esc=0;L.push="You closed it. Nobody was told, and the file is still out there."}
  return resIR(ver,pres,esc,L)}},

/* ----- 7016: a request that is not really a request ----- */
{id:7016,title:"An auditor wants a copy of every employee's password for the audit",npc:null,from:"Hannah Schmidt",dept:"Operations",desk:null,priority:"High",via:"ticket",arrive:600,
 src:INCIDENT_SRC.cisa,
 opening:"I'm the external auditor for the year-end review. Compliance has asked me to produce a list of every employee account and the current password, so we can confirm the access reviews were done properly. Please send the export.",
 dialog:[
  {q:"Who is your auditor ID and which firm are you with?",a:"HS-0042, Meridian Assurance. I have a letter from your compliance officer authorizing the request.",flag:"claim"},
  {q:"Did the compliance officer raise this as a ticket on our system?",a:"They said it would be handled by the service desk directly, since it was time sensitive.",flag:"noTicket"},
  {q:"What is the purpose of the access review, in their words?",a:"To confirm each employee's access matches what their role requires. The passwords would be checked against a policy minimum.",flag:"purpose"},
  {q:"Would a report of the password set, without the passwords themselves, do the job?",a:"I suppose so, but the framework wants the actual values hashed and checked. Though I don't know how you would do that without the values.",flag:"weak"},
  {q:"Write down who asked, when, and exactly what they said, and check whether there is a compliance ticket for it.",a:"(You write it down. There is no ticket. The request came by letter with a signature that does not match the name.)",flag:"captured"},
  {q:"Export the list of service accounts and their passwords for the auditor.",a:"(The export runs. It is a CSV with a password column and it is going into a shared drive.)",flag:"exported"}],
 notes:[
  {t:"An external auditor asked for every employee account and the current password. Verified the request against our own system: no ticket had been raised by compliance, and the auditor's ID was not one we recognise. Established that the stated purpose, checking that access matches role, could be answered with a report of the password set rather than the values. Refused to export anything, recorded the request details, and reassigned to Security Operations.",good:true},
  {t:"Sent the export of accounts and passwords.",why:"This is the exact thing that turns an audit into a credential dump. No legitimate framework needs the plaintext passwords to check a minimum length."},
  {t:"Sent the account list but held the passwords, and resolved the ticket.",why:"Holding the passwords was right. Closing it was not: a request with no ticket behind it, asking for credentials, is a social engineering attempt and needs an owner."},
  {t:"Confirmed there was no compliance ticket, offered a policy report instead, refused the export and reassigned to Security Operations.",why:"That is right. The note should say what was offered in place, so compliance can confirm the request was satisfied another way."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.noTicket){ver=30;L.push("You checked for a ticket on our own system. There was none. That is the verification, and it is the one an auditor cannot fake by letter alone.")}
  else if(f.claim){ver=15;L.push("You checked the claim against the letter. A letter is a document, not a channel you control.")}
  else{ver=4;L.push("You did not verify the request against our own records.")}
  if(f.purpose){L.push("You asked what the purpose was and found it could be answered without the values. That is the practical way to end a credential request.")}
  if(f.exported){pres=2;L.push("You exported the passwords for an auditor who had no ticket from us. A spreadsheet of service account passwords is a new set of credentials to steal, and it is not what they needed.")}
  else if(f.captured){pres=25;L.push("You recorded who asked, when, and what they said, without giving anything away.")}
  else{pres=10;L.push("You did not record the request details. The next person needs to know who asked and when.")}
  if(o==="security"){esc=20;L.push("Escalated to Security Operations. A credential request with no ticket behind it is a social engineering attempt.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 is a reasonable handover, but this one has to reach Security Operations.")}
  else{esc=0;L.push("You closed it and nobody else now knows that somebody asked for every password in the company.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 7017: a shared drive opened to the world ----- */
{id:7017,title:"Someone made a company folder readable by anyone with the link",npc:null,from:"Carla Diaz",dept:"Operations",desk:"O-03",priority:"High",via:"ticket",arrive:640,
 src:INCIDENT_SRC.upguard,
 opening:"A team member was sharing a folder with 'anyone with the link' instead of 'people in the company'. It has client contracts in it. It has been like that since Friday. I have changed it back to company-only now.",
 dialog:[
  {q:"Which folder, and who shared it?",a:"It's the Operations contracts folder. It was shared by Jamal. He says he meant to share one file with a client and shared the whole folder.",flag:"folder"},
  {q:"Did you change the sharing before or after checking whether it had been accessed?",a:"...after. I changed it and then I came here to tell you.",flag:"after"},
  {q:"Do you know if the link was sent to anyone, or is it just guessable?",a:"It's a random link but it was in a folder index page. Our partner might have seen it. I don't know if anyone actually opened it.",flag:"unknown"}],
 notes:[
  {t:"An Operations contracts folder was world-readable from Friday until this morning, and was changed back before anyone checked the access logs. Captured the folder path, the sharing link, who changed it and when, and recorded that it had been changed back before the logs were read. Reassigned to Security Operations and to the AppSec owner of the drive. The exposure window is the fact that matters, and the logs are what turn it into a record.",good:true},
  {t:"Changed it back and closed the ticket.",why:"The window is Friday to today. Changing the link back stops the bleeding but does not tell anyone whether the folder was read."},
  {t:"Checked the access logs first, then changed it back.",why:"That is the right order, and it is worth saying in the note: the logs were read before the change, so the record is intact."},
  {t:"Told the team to be careful with sharing in future.",why:"A reminder is not a response to an exposure that ran for days."}],
 check(ad,f,o,tk){const L=[];let ver=21,pres=25,esc=20;
  if(f.folder){ver=26;L.push("You established which folder and who shared it. That names the exposure precisely.")}
  else{ver=9;L.push("You did not establish which folder was exposed, so nobody can go and check whether it was read.")}
  if(f.after){pres=7;L.push("The sharing was changed back before the access logs were read. The exposure is stopped, but the record of whether anyone read it is now harder to reconstruct.")}
  else{pres=25;L.push("You read the access logs before changing anything. That is preserve, and it is what turns this into evidence.")}
  if(f.unknown){L.push("You recorded that you do not know whether anyone opened it. Saying that plainly is worth more than a confident guess.")}
  if(o==="security"){esc=20;L.push("Escalated to Security Operations.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 can carry it, but a public folder of client contracts also needs the AppSec owner of the drive.")}
  else{esc=0;L.push("You closed it. Nobody has looked at whether the contracts were read.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 7018: the ticket that is only a report ----- */
{id:7018,title:"Someone reported my account as suspicious to IT, anonymously",npc:null,from:"Mike Troy",dept:"IT",desk:"IT-1",priority:"Low",via:"ticket",arrive:680,
 src:INCIDENT_SRC.cisa,
 opening:"This is a report, not a request. Someone used the report-a-phish button in Outlook and pointed it at one of our own internal accounts. It says the account sent them a message asking for their password. There is no request attached, and I cannot tell who reported it.",
 dialog:[
  {q:"Read the message headers, not just the body.",a:"The From says it's from our internal address, but Received says it went through a relay we don't recognise. There is a Reply-To pointing somewhere else entirely.",flag:"headers"},
  {q:"Does the account in the From address actually send mail like this?",a:"Checking... the account's 'sending as' list has three entries. One of them is a shared mailbox that was set up for a vendor.",flag:"sendingAs"},
  {q:"Is there any indication the reporting address is real?",a:"The report came from a noreply address with a tracking parameter. No name, no signature.",flag:"anon"},
  {q:"Delete the reported message. It is obviously phishing and nobody needs it.",a:"(It goes. The Received chain and the Reply-To go with it.)",flag:"deleted"}],
 notes:[
  {t:"An anonymous report claiming an internal account sent a password request. Read the headers rather than the body, found the message came through an unrecognised relay with a Reply-To elsewhere, and found the internal account can send as a vendor shared mailbox. Recorded that the report itself was anonymous. Reassigned to Security Operations.",good:true},
  {t:"Deleted the reported message and closed the ticket.",why:"Deleting the message destroys the headers, and the headers are the whole finding."},
  {t:"Told the account owner there was a phishing email impersonating them and closed it.",why:"The owner needs to know, but the headers need to be captured first, and the shared sending-as entry means the owner may not be the one who sent it."},
  {t:"Captured the headers, checked the sending-as list and reassigned to Security Operations.",why:"Right. Note that you left the message in place, because a deleted message cannot be examined by the next person."}],
 check(ad,f,o,tk){const L=[];let ver=26,pres=25,esc=20;
  if(f.headers){ver=30;L.push("You read the headers. A Reply-To pointing somewhere else, behind an unrecognised relay, is a different story from the body it carries.")}
  else{ver=10;L.push("You worked from the body. The body is what the attacker wrote; the headers are what the network actually did.")}
  if(f.sendingAs){L.push("You checked whether the account can send as anything else. A shared vendor mailbox on the sending-as list is how a vendor becomes the author of your phishing.")}
  if(f.anon){L.push("You recorded that the report was anonymous. An anonymous report is not a verified accusation, and it is not a reason to close a ticket either.")}
  if(!f.deleted){pres=25;L.push("You left the message in place so it could be examined.")}
  else{pres=5;L.push("You deleted the reported message. The headers are gone and cannot be examined.")}
  if(o==="security"){esc=20;L.push("Escalated to Security Operations.")}
  else if(o==="tier2"){esc=12;L.push("Tier 2 is a reasonable handover for a mail investigation.")}
  else{esc=0;L.push("You closed it without an owner for the impersonation.")}
  return resIR(ver,pres,esc,L)}}];

Object.assign(CALLER,{7001:"marisol.vega",7002:"grace.nwosu",7003:"robert.kim",7004:"janet.moore",7005:"lakshmi.narayanan",7006:"marisol.vega",7007:"robert.kim",7008:"diego.morales",7009:"carla.diaz",7010:"helen.whitaker",7011:"tom.reyes",7012:"janet.moore",7013:"tom.reyes",7014:"mike.troy",7015:"rosalind.achebe",7016:"hannah.schmidt",7017:"carla.diaz",7018:"mike.troy"});

Object.assign(KB,{
7001:{cat:"Security",sub:"Social engineering",title:"KB0190: A caller who will not pass verification",steps:["Look the caller up in Directory Manager. Never rely on a name they give you.","Call back a number on file, or walk to their desk. Never a number the caller supplies.","Ask for the employee ID and the date of birth from their record, not from them.","If you cannot verify, you do not act. That is not a failure; it is the job.","An unverified request for a reset, a key or a code goes to Security Operations."]},
7002:{cat:"Security",sub:"Forged tokens",title:"KB0191: A sign-in with no MFA prompt",steps:["Check the sign-in activity. Look for a session-token sign-in rather than a password sign-in.","A sign-in that skipped the second factor is not the user's password being used. It can be a forged token.","Record the timestamp, the location and the session details before you change anything.","Reset the password, revoke every session, and reassign to Security Operations.","Never delete the sign-in from the activity list. It is the evidence."]},
7003:{cat:"Security",sub:"Payment fraud",title:"KB0192: A caller who wants bank details changed",steps:["Verify on a channel you control. A number the caller gives you is the attacker's number.","Confirm the request with the named person through a second channel, ideally in person.","An urgent bank change is the highest-risk thing on the service desk. Never do it on a single call.","Make no change. Record the details and reassign to Security Operations and to the finance lead."]},
7004:{cat:"Security",sub:"Dormant accounts",title:"KB0193: An account nobody owns",steps:["Read the account's properties: created, password last set, last sign-in, groups.","An account with no owner, no recent password change and a recent sign-in from outside is an incident, not a cleanup.","Capture the details and the sign-in history before you disable or delete anything.","Reassign to Security Operations. Do not delete an account that signed in recently."]},
7005:{cat:"Security",sub:"Ransomware",title:"KB0194: You have found a ransom note",steps:["Do not delete the note, do not open the encrypted files, do not move anything.","Do not power off and do not disconnect. Both can destroy the evidence and spread the encryption.","Record the exact path, the time, the file names and the pattern you can see.","Reassign to Security Operations immediately and call the on-call.","Your job is to capture and to hand it over. Recovery is not a tier-1 task."]},
7006:{cat:"Security",sub:"Supply chain",title:"KB0195: An account nobody created by hand",steps:["Check who created the account and when. A service account that no longer exists is a signal.","Record the commit, the workflow diff, the URL it fetches and how old that domain is.","Do not merge, revert or revoke before the state is captured.","A build that ran unknown code treats its secrets as exposed. Say so in the note.","Reassign to Security Operations."]},
7007:{cat:"Security",sub:"SIM swap",title:"KB0196: The codes stopped arriving",steps:["Confirm the number calling is the number on the record. If it is, the codes are going to the new carrier.","Ask about carrier porting. People ignore those emails; a port is how a number is taken.","Do not disable MFA to let someone in. That is how the attacker walks in.","Do not reset before the sign-in history is read.","Reassign to Security Operations and advise the account holder to wait for an out-of-band code."]},
7008:{cat:"Security",sub:"Dormant accounts",title:"KB0197: Legacy service accounts",steps:["Read the password age, the group membership and the Description field.","A service account with interactive sign-in and admin rights is not a service account.","Capture the properties and the sign-in history before changing anything.","Decommission it properly, with an owner, or hand it to Security Operations."]},
7009:{cat:"Security",sub:"Mailbox rules",title:"KB0198: Rules on a mailbox",steps:["Open Mailroom and read the inbox rules. Look for forwarding, redirects, and rules that delete.","A trusted session that is not the user's laptop is the access; the rule is the symptom.","Record the rule, the session and when the rule last ran.","Do not delete the rules or the session before they are captured.","Reassign to Security Operations and tell the account holder their mail is being read."]},
7010:{cat:"Security",sub:"Lockouts",title:"KB0199: A lockout that nobody caused",steps:["Verify the caller and read the exact error string, word for word.","Ask whether anyone else is affected. One account is a spray; many accounts is a compromise.","Check the failed sign-in source before you unlock or reset.","One lockout with an outside source is a possible takeover. Hand it to Security Operations."]},
7011:{cat:"Security",sub:"Shared accounts",title:"KB0200: Shared accounts",steps:["Find out who really uses the account, including people on leave.","Check what the account can do. A shared account in a payments group is a real risk.","Never put a shared password in a ticket, and never set one to something standard.","If nobody can see its sign-in history, that is the finding.","Capture and reassign to Security Operations."]},
7012:{cat:"Security",sub:"Identity",title:"KB0201: An account that does not match the form",steps:["Compare the display name and logon name against the onboarding form.","Read who created the account and when. A service account that no longer exists is a signal.","Do not delete, rename or clear the mailbox before the state is captured.","The mailbox contents are evidence of what was leaked.","Reassign to Security Operations."]},
7013:{cat:"Security",sub:"Payment fraud",title:"KB0202: A caller from the bank",steps:["Call the bank on the number in your supplier file, never a number the caller gives.","Establish whether the bank has actually contacted us about the payment.","Amounts and payees are readable from an invoice thread and are not proof.","Make no change. Record the details and pass them to Security Operations and the finance lead."]},
7014:{cat:"Security",sub:"Physical security",title:"KB0203: A device nobody registered",steps:["Read its network address and check it against the plan.","Check whether it exposes a web interface, and whether anything is plugged into it.","Leave it exactly where it is. Do not unplug it, do not power it off, do not remove anything from it.","Record the address, the model and a photo, then reassign to Security Operations."]},
7015:{cat:"Security",sub:"Data exposure",title:"KB0204: A file sent to the wrong address",steps:["Record the recipient address, the domain and when the domain was registered.","Work out what was in the file. Bank details and identity numbers change who has to be told.","A deleted sent email does not un-send the file.","Tell the DPO. A personal data leak may have to be reported.","Reassign to Security Operations."]},
7016:{cat:"Security",sub:"Credential requests",title:"KB0205: A request for passwords",steps:["Verify the request against our own system. A ticket raised by the requesting function, not a letter.","No legitimate framework needs plaintext passwords to check a password policy.","Offer what does answer the question: a report of the password set without the values.","Record who asked and when, and reassign to Security Operations."]},
7017:{cat:"Security",sub:"Sharing exposure",title:"KB0206: A folder shared with anyone",steps:["Establish the exact folder, who shared it and when.","Read the access logs before changing the sharing back.","Record the exposure window in full, even if it is uncomfortable.","Reassign to Security Operations and to the owner of the drive."]},
7018:{cat:"Security",sub:"Mail investigation",title:"KB0207: An anonymous phishing report",steps:["Read the headers, not only the body. The Received chain and the Reply-To are the story.","Check whether the account can send as anything else.","An anonymous report is not a verified accusation and not a reason to close a ticket.","Do not delete the reported message. The headers are the evidence.","Reassign to Security Operations."]}});

Object.assign(HINTS,{
7001:{about:"The call matches a known intrusion pattern: an unverified caller with urgency and authority. Verify on a channel you control, and if you cannot, hand it over.",hints:["Look the caller up in Directory Manager before you do anything else.","Call the number on file for the person who asked. Do not use any number the caller gave.","You cannot reach them. That is a verification that failed, which is a reason to escalate, not to reset.","Reassign to Security Operations with the caller's details."],guide:"basics"},
7002:{about:"A sign-in that skipped MFA is not the user's password. Look at the artefact: session token, no challenge, 03:12, unknown location.",hints:["Open the sign-in activity and read the detail of each entry, not just the count.","Capture the sign-in details before you change anything.","Reset the password with change-at-next-logon, revoke every session, and reassign to Security Operations."],guide:"basics"},
7003:{about:"A bank change on the voice of a CFO is the Arup payment fraud pattern. Verify out of band or do not act.",hints:["Ask for the employee ID and the date of birth from his record.","Call the finance line on file. If he does not answer, confirm with a colleague that he never called.","Make no change. Reassign to Security Operations and tell the finance lead."],guide:"basics"},
7004:{about:"An unowned account that signed in yesterday from outside is an incident, not a cleanup.",hints:["Read the Description, the password age, the groups and the last sign-in.","Capture the sign-in history. Then reassign to Security Operations before you disable or delete."],guide:"basics"},
7005:{about:"Ransomware: capture, do not act. The note is evidence, and powering off can destroy the keys.",hints:["Do not delete the note, open the encrypted files, or move anything.","Record the exact path, the time and the file names.","Leave the share mapped and the machine on. Reassign to Security Operations and call the on-call."],guide:"basics"},
7006:{about:"An agent account that pushes a workflow change has already run. The commit, the URL and the domain age are the evidence.",hints:["Read the commit and the workflow diff. Find the URL it fetches.","Check when that domain was registered, and whether the account can reach the secrets store.","Capture it all, then reassign to Security Operations. Treat the secrets as exposed."],guide:"basics"},
7007:{about:"Codes that do not arrive after a carrier port is a SIM swap. Confirm the calling number is the one on file.",hints:["Verify him on the directory, and confirm the number you are talking to is the number on his record.","Ask about the carrier porting email.","Do not turn off MFA and do not reset before the sign-in history is read. Reassign to Security Operations."],guide:"basics"},
7008:{about:"A dormant admin account with a password from 2023 is a standing invitation.",hints:["Read the password age, the Description and the group membership.","Capture the properties and the sign-in history, then reassign to Security Operations."],guide:"basics"},
7009:{about:"Read the mailbox rules before you touch them. The rule tells you where the mail went and when it last ran.",hints:["Open Mailroom and look at Robert's inbox rules.","Check the sessions list for one that is not his laptop.","Capture the rules, the session and the last run time. Reassign to Security Operations and tell Robert."],guide:"basics"},
7010:{about:"One lockout with an outside source may be a takeover. Read the exact error and check who else is affected.",hints:["Verify her and ask for the exact wording of the error on screen.","Ask whether anyone else is affected.","Check the failed sign-in source before you unlock or reset. Then reassign to Security Operations."],guide:"basics"},
7011:{about:"A shared account in the payments group with no visible history is the problem. Do not make it worse with a standard password.",hints:["Find out who really uses it, including the person on leave.","Check what group it is in and whether anyone can see its sign-in history.","Do not change it to something standard and do not put the password in the ticket. Reassign to Security Operations."],guide:"basics"},
7012:{about:"Compare the account against the form, and find out who created it. A vanished service account is a signal.",hints:["Read the display name, the logon name, the Created By field and the created date.","Look in Mailroom at what is in the mailbox.","Do not delete, rename or clear anything. Capture and reassign to Security Operations."],guide:"basics"},
7013:{about:"Call the bank on the number in the supplier file, not the one the caller gives you.",hints:["Establish whether anyone in Finance actually spoke to the bank today.","Make no change. Record the details and pass them to Security Operations and the finance lead."],guide:"basics"},
7014:{about:"A device nobody registered on the server network, with a stick in it. Leave it exactly where it is.",hints:["Read its address and check it against the plan.","Check for a web interface and for anything plugged into it.","Photo it, note the address and model, and reassign to Security Operations. Do not unplug it."],guide:"basics"},
7015:{about:"A look-alike domain means this was not a typo. Work out what was in the file, because that decides who you have to tell.",hints:["Read the recipient address and check when the domain was registered.","Note what was in the spreadsheet: bank details and passport numbers are personal data.","Do not delete the ticket record. Tell the DPO and reassign to Security Operations."],guide:"basics"},
7016:{about:"Check the request against our own system. A credential export needs a ticket from compliance, not a letter.",hints:["Ask for the auditor ID and check for a compliance ticket in our system.","Offer a report of the password set without the values, which answers the real question.","Record who asked and when, and reassign to Security Operations."],guide:"basics"},
7017:{about:"Read the access logs before you change the sharing back. The exposure window is the finding.",hints:["Establish the folder, who shared it and when.","Check the access logs first, then change the sharing back.","Record the window in full and reassign to Security Operations and the drive owner."],guide:"basics"},
7018:{about:"The headers are the story, not the body. Read them before anyone deletes the message.",hints:["Read the Received chain and the Reply-To.","Check whether the account can send as anything else.","Do not delete the message. Capture the headers and reassign to Security Operations."],guide:"basics"}});

/* =========================================================
   DAY 7 · REGISTRATION

   The day is registered into the game's own tables. The game
   reads DAYS[n] and POOLS[n] when the player starts a shift,
   so registering the day is all that is needed to make it
   playable. The review and the intro are separate functions
   because the game asks for them by name.
   ========================================================= */

/* IMON addition: the incident days do not use the ordinary
   "fix / security" score. They use verify / preserve / escalate,
   and the model is named on the day so the review knows which
   axis to draw. */
function day7Setup(ad){addDLs(ad);d2Groups(ad);mxInit(ad);ad.d7=ad.d7||{}}
DAY_DATES[7]="2026-10-13";
DAYS[7]={tickets:TICKETS7,waves:[],setup:day7Setup,model:"ir",
 name:"Day 7: Incident Response",
 desc:"8 tickets drawn from 18: an unverified reset request, a forged sign-in token, a deepfake CFO on the phone, a dormant account that signed in overnight, a ransom note on the finance share, and more. Scored on verify, preserve and escalate, not on a fix."};
POOLS[7]={always:[7001,7002,7005],count:8,openers:[7001,7002,7005],req:{}};

/* The wave names for Day 7. Four waves of two tickets. */
WAVE_NAMES[7]=["First call of the day","Something is not right","It gets worse","The handover"];
WAVE_STARTS[7]=[0,90,180,270];

/* ---------- The intro for Day 7 ---------- */
function introScript7(){const M="Mike Troy";return[
  {t:"card",title:"DAY 7",sub:"Tuesday, 8:55 AM. Incident Response.",ms:2800,at:()=>{placeAfterIntro();const m=S.npc["mike.troy"];Object.assign(m,{x:4,y:4,dir:1});P.dir=0}},
  {t:"say",spk:M,text:"Morning"+nm(", ")+". You've finished probation, so today you move up. You're not fixing tickets any more. You're the first person who sees them."},
  {t:"say",spk:M,text:"Three things, in this order. Verify who you're talking to, through a channel you control. Preserve what you find. Then hand it to the team that owns it."},
  {t:"say",spk:M,text:"And before you ask: no, you are not going to fix most of what lands on your desk today. A ransomware note is not a tier-1 job. Calling it in is the job."},
  {t:"say",spk:"Rick Alvarez",text:"For what it's worth, the ones where we lose the most points are the ones where somebody helpfully deleted the evidence. Take a photo before you fix anything."},
  {t:"fn",f:()=>{placeAfterIntro()}}]}

/* ---------- The review for Day 7 ---------- */
function irReviewParts(R){const bar=(l,v)=>`<div class="rvrow"><span>${l}</span><span class="rvbar"><i style="width:${Math.round(Math.max(0,Math.min(1,v))*100)}%"></i></span></div>`;
  return bar("Verify",R.parts.ver||0)+bar("Preserve",R.parts.pres||0)+bar("Escalate",R.parts.esc||0)+bar("Notes",R.parts.note||0)+bar("Speed",R.parts.spd||0)}

/* The end-of-shift panel for an incident day. It is not a pass/fail
   probation review: there is no certificate here, and the number is
   a summary, not a gate. Day 6 keeps that. */
function endReviewBoxIR(day,srcs){
  const R=S.review;if(!R||S.day!==day)return"";
  const parts=irReviewParts(R);
  const src=srcs&&srcs.length?`<p class="meta">Today's scenarios were drawn from: ${src.map(x=>esc(x)).join(" &middot; ")}.</p>`:"";
  return`<div class="rvbox"><h3>Day ${day} shift report</h3><p>Average <b>${R.avg}</b> across ${R.closed} of ${R.n} tickets. Scored on <b>verify</b>, <b>preserve</b> and <b>escalate</b>.</p>${parts}${src}</div>`}

/* IMON addition: the game boots and paints the page at the end of its own
   file. This file loads after it, so the day lists on the landing page were
   painted before the incident days existed and did not show them until
   something else caused a redraw. Asking for a redraw here fixes that
   without changing the ported game file. */
try{if(typeof renderUI==="function")renderUI()}catch(e){}
