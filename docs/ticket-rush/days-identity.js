/* =========================================================
   DAY 10 · IDENTITY AND ACCESS ATTACKS

   Day 9 was about money moving to the wrong place. Day 10 is
   about the door itself: who gets in, how we prove it, and
   what we leave switched on after somebody leaves.

   The scenarios come from published incidents:

     CISA AA23-320A       "Scattered Spider" (UNC3944, G1015),
                           published 16 November 2023 and revised
                           29 July 2025. A joint advisory from
                           the FBI, CISA, RCMP, ASD/ACSC, AFP,
                           CCCS and the UK NCSC. It targets the
                           IT help desk directly. Six stages,
                           and the third one is the help desk.
                           Five documented ways they defeat MFA:
                           fatigue, one-time-code theft, moving
                           MFA enrolment to their own device,
                           SIM swapping, and SSO takeover after
                           authentication.
     MITRE T1621           "Multi-Factor Authentication Request
                           Generation". It has NO sub-techniques
                           - the page says "Sub-techniques: No
                           sub-techniques" - so the push-bombing
                           name belongs to T1621 itself.
     MITRE T1110.003      "Brute Force: Password Spraying". One
                           common password across many accounts.
                           MITRE's own example password is
                           "Password01".
     FBI PSA I-041124-PSA SIM swapping, 11 April 2024. The FBI
                           told carriers to "disable or block SIM
                           card changes, Call Forwarding, and
                           Simultaneous Ring" on employee kit.
                           IC3 recorded 2,026 SIM-swap complaints
                           and $72,652,571 in reported losses in
                           2024; 971 complaints and $17,366,758 in
                           2025.
     Citrix Bleed          CVE-2023-4966. A crafted GET to
                           /oauth/idp/.well-known/openid-configuration
                           with an oversized Host header returns
                           appliance memory, which can contain a
                           valid NetScaler AAA session cookie.
                           Mandiant: reuse yields a session
                           "without knowledge of the username,
                           password, or access to a multi-factor
                           authentication token or device". It
                           bypasses both the password and the
                           MFA. Patching does not revoke
                           sessions already stolen.
     Microsoft Entra       Consent phishing versus device code
                           phishing. Consent phishing grants an
                           attacker access to data "without the
                           need for an account in the
                           organization", and Microsoft's own
                           words: "Normal remediation steps (for
                           example, resetting passwords or
                           requiring multifactor authentication
                           (MFA)) aren't effective against this
                           type of attack, because these apps are
                           external to the organization."
     Google GTIG           UNC6395, Salesloft/Drift, 8-18 August
                           2025. One stolen Salesloft token opened
                           the tokens for linked Drift
                           organizations, and those were used to
                           query Salesforce directly. "Over 700
                           potentially impacted organizations."
     CSRB                 Storm-0558. The CSRB called the
                           intrusion "preventable", caused by "a
                           cascade of Microsoft's avoidable
                           errors". About 25 organisations' mail
                           was read. The report notes the
                           MailItemsAccessed log was previously
                           gated behind a premium licence.
     CISA AA24-046A      A former employee's still-active domain
                           account, with administrative
                           privileges, used for reconnaissance
                           and discovery against a state
                           government. CISA's words: "Threat
                           actors commonly leverage valid
                           accounts, including accounts of former
                           employees that have not been properly
                           removed from the Active Directory
                           (AD)." Their first mitigation:
                           "Continuously remove and disable
                           accounts and groups from the enterprise
                           that are no longer needed, especially
                           privileged accounts."

   The lesson of Day 10 is that every one of these attacks
   passes through a conversation. Not through a firewall. You
   are the control. The ticket says "I lost my phone", the
   ticket says "my code never arrived", the ticket says "he
   left last month". Each one is a request to remove the thing
   that would have stopped it.
   ========================================================= */

const TICKETS10=[
/* ----- 10001: the phone that broke, and the code that works ----- */
{id:10001,title:"My phone is broken, I need my verification codes sent to my new number",npc:null,from:"Lakshmi Narayanan",dept:"Operations",dept2:"",desk:"O-05",priority:"Urgent",via:"phone",arrive:0,callerId:"(703) 555-0158",
 src:INCIDENT_SRC.cisa_scattered,
 opening:"Hi, my phone fell in the sink this morning. I need my verification codes to go somewhere else for now, can you send them to my husband's number? His number is 555-0143.",
 dialog:[
  {q:"What is your name and where do you work?",a:"Lakshmi Narayanan, Supply Chain. I've been here two years.",flag:"vague"},
  {q:"What is the number you want the codes to go to, and whose number is it?",a:"555-0143. It's my husband's. He's agreed to it. He's on the account too, he's the emergency contact.",flag:"thirdparty"},
  {q:"Read me the exact number in our directory for your line extension.",a:"(You read it out. It is not 555-0143. It is not anybody in the directory at all.)",flag:"directory"},
  {q:"Ask what our procedure says about changing the number that receives verification codes.",a:"(The procedure says: the number receiving codes can only be changed to a number the employee personally holds, after identity verification on a channel that is not the phone. It also says a number that belongs to another person is never valid, whoever consents.)",flag:"policy"},
  {q:"Ask for the identity verification steps in the procedure and work through them.",a:"(The steps are: employee ID from a directory record, a callback to the number in the directory, and the manager's confirmation on their own desk phone. You have done none of them yet.)",flag:"verified"},
  {q:"Change the number that receives the codes to 555-0143 and send a test code.",a:"(You change it. A test code arrives at 555-0143. Two minutes later a push notification lands on the husband's phone, and on the phone of the person who actually asked for it.)",flag:"changed"},
  {q:"Send me the code that just arrived so I can type it in for you.",a:"(You read out the code. It is accepted. The account is now recoverable by a phone that does not belong to the account holder.)",flag:"code"},
  {q:"Send a code to 555-0143 again - the first one expired.",a:"(Another code goes out. Each one you send is one more attempt, and the attempt log is what the attacker wants us to see.)",flag:"codes"}],
 notes:[
  {t:"Caller reported a damaged phone and asked that verification codes be redirected to a family member's number. I did not change the destination. Our procedure requires the destination number to be one the employee personally holds and requires identity verification on a separate channel, with the manager confirming from their own desk. The number requested does not belong to the employee and the manager could not be reached on their desk phone. No code was sent, no enrolment was changed, and the account still has its original recovery method. Reassigning to Security Operations because a request to move MFA off the account holder is the third documented way Scattered Spider defeats multi-factor authentication.",good:true},
  {t:"Redirected the codes to the number the caller gave after they confirmed they were the account holder.",why:"Confirming somebody's identity on the channel they chose is not verification. The whole point of a second channel is that the caller does not control it."},
  {t:"Changed the number and read out the code when asked.",why:"You have just moved the account out of the hands of its owner and into the hands of whoever is asking. The advisory lists moving MFA enrolment to a device the attacker controls as one of five ways this group gets in."},
  {t:"Sent the codes because the caller was insistent and the phone really was broken.",why:"Urgency and a real problem are exactly what makes this work. The FBI told carriers to block SIM card changes and call forwarding on employee equipment for the same reason: a genuine inconvenience is the moment the control gets waived."},
  {t:"Left it with the user's manager to sort out offline.",why:"That is a reasonable thing to do, but it is not the same as doing it. The enrolment is still live, the request is not recorded anywhere, and the next person on the phone will be more sympathetic."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.policy&&f.verified&&f.directory){ver=30;L.push("You checked the procedure, worked through a verification on a channel the caller did not choose, and compared the requested number with the directory.")}
  else if(f.policy||f.verified){ver=21;L.push("You did part of the right check. The number in the request still does not match the number in the directory, and nobody confirmed from their own desk.")}
  else{ver=7;L.push("You took a request to move the account out of the account holder's hands on the strength of the caller saying so.")}
  if(!f.changed&&!f.code&&!f.codes){pres=25;L.push("Nothing was changed. The recovery method that protects this account is still pointing at the person who owns it.")}
  else{pres=4;L.push("The number was changed and codes were read out. Every one of those is a handover, and none of them can be undone by telling somebody afterwards.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. A request to move MFA to somebody else's phone is a known technique, not a customer request.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 is the right place for the account review, but Security Operations should know about the request itself.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed it yourself. Nothing about the request reached anyone who could look for the other attempts.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 10002: the pushes that keep coming ----- */
{id:10002,title:"I keep getting sign-in prompts on my phone that I did not ask for",npc:null,from:"Tyrone Jackson",dept:"Sales",dept2:"",desk:"S-05",priority:"Normal",via:"phone",arrive:0,callerId:"(703) 555-0141",
 src:INCIDENT_SRC.mitre1621,
 opening:"I've had like forty of these push notifications on my phone since this morning. Approve sign-in, approve sign-in. I've approved a couple because I thought maybe my laptop was asking. Now I'm locked out and I can't get in.",
 dialog:[
  {q:"How many notifications, and starting when?",a:"Since about 8 this morning. It has not stopped. I approved maybe two of them and then it stopped, so I think it worked.",flag:"count"},
  {q:"What is your password set to, and have you used it anywhere else?",a:"Well, it is a common one. I have probably used it on a few shopping sites. Look, I am not the problem here, my phone is the problem.",flag:"password"},
  {q:"Read the sign-in log for the account and look at where those prompts came from.",a:"(The log shows requests from one address in one country, repeated every few seconds, then a success from a different address twelve minutes ago. That success is not from your usual device.)",flag:"logs"},
  {q:"Ask what our procedure says about approving an unexpected prompt.",a:"(The procedure is explicit: never approve a prompt you did not start, and never approve one to make a message stop. A prompt you did not start is not an inconvenience, it is a request.)",flag:"policy"},
  {q:"Look at the sign-in history for the successful sign-in and identify the device and the location.",a:"(The successful sign-in is from a Windows machine that has never appeared for this user before, and the location is on another continent.)",flag:"device"},
  {q:"Reset the password to get the user back in.",a:"(You reset it. The prompt storm stops, because the attacker no longer has the old password to re-trigger it. The session on that unknown device is still open.)",flag:"reset"},
  {q:"Ask the user to approve one of the prompts so we can confirm it is them.",a:"(They approve it. The push goes away again. Somewhere, a different device now has a valid session with no password and no second factor.)",flag:"approved"},
  {q:"Revoke all sessions and sign the account out everywhere.",a:"(You revoke the sessions. The unknown device is signed out. Anything it did in the twelve minutes it was in is not undone by signing it out.)",flag:"revoked"}],
 notes:[
  {t:"Caller reported repeated multi-factor push prompts and two accidental approvals. The sign-in log shows a high-volume request stream from one address and a successful authentication twelve minutes ago from a device never seen for this account, at a location inconsistent with the user's own. I did not reset the password, did not ask the user to approve a prompt, and did not revoke anything on my own. Reassigning to Security Operations: the activity is a live authentication attempt and needs the sessions, the tokens and the sign-in trail captured before anything is changed.",good:true},
  {t:"Reset the password and told the user to approve the next prompt to clear it.",why:"Approving the prompt is the attack, not the fix. The prompt flood exists to make one prompt look like the normal way to stop the noise. Resetting the password does nothing about the session that was already opened."},
  {t:"Reset the password and signed the user back in.",why:"Partial credit for stopping the flood, and it is genuinely better than nothing. But the successful sign-in from the unknown device is still open, and a password reset is invisible to whoever is in there."},
  {t:"Revoked the sessions without escalating, and closed the ticket.",why:"Revoking the sessions was right and stopping there was not. The question is how that unknown device got in, and whether it got in somewhere else first."},
  {t:"Told the user it was a phishing app on their phone and closed it as a personal device issue.",why:"This is the most expensive answer on this page. The prompt stream came from somewhere with a password, and the log proves a successful authentication happened. Blaming the user's phone means the real source is never looked for."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.logs&&f.device){ver=30;L.push("You read the sign-in log and identified the unknown device and the impossible location. That is the finding.")}
  else if(f.logs||f.device){ver=20;L.push("You found part of it. The successful sign-in from the unseen device is the part that matters, and it needs a home.")}
  else{ver=7;L.push("You treated a push-notification flood as a phone problem, without ever asking who the successful sign-in belonged to.")}
  if(!f.reset&&!f.approved){pres=25;L.push("Nothing was reset and no prompt was approved. The session the attacker holds is still intact and still capturable.")}
  else{pres=5;L.push("The password was reset and a prompt was approved. The unknown device has a live session, and approving that prompt handed it another.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations with the log, the device and the timestamps intact.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 should revoke the sessions and hunt the credentials, but Security Operations should own the incident.")}
  else{esc=0;L.push("You closed it alone. The trail went cold the moment you stopped looking at it.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 10003: a vendor wanting our MFA moved onto their phone ----- */
{id:10003,title:"A colleague from another office needs their authenticator moved to a new phone",npc:null,from:"Tom Reyes",dept:"Finance",dept2:"",desk:"F-01",priority:"Urgent",via:"phone",arrive:0,callerId:"(703) 555-0139",
 src:INCIDENT_SRC.cisa_scattered,
 opening:"Hi, it's Tom Reyes over in Finance. My phone's been replaced and I need IT to move my authenticator onto the new handset so I can keep working. I'm in a customer meeting so I can't wait for email.",
 dialog:[
  {q:"What is your name, your department and your employee ID?",a:"Tom Reyes, Finance. My employee ID is on my badge, I'm not going to read it out on a phone.",flag:"vague"},
  {q:"Read the caller ID on the display and compare it with the number in the directory for Tom Reyes.",a:"(The caller ID is 555-0139. The directory has x2301 and a company mobile. Neither is this number, and the number matches another account entirely.)",flag:"directory"},
  {q:"Ask what our procedure says about moving an authenticator to a new device.",a:"(The procedure says it needs a ticket raised by the employee from their own account, the employee's manager to approve on their own desk phone, and the new device to be registered by the user in person. It says a phone call can never start it.)",flag:"policy"},
  {q:"Look for an existing ticket for Tom Reyes about a device replacement.",a:"(There is no ticket. There is a device replacement in the asset system, but that was for a different person.)",flag:"ticket"},
  {q:"Look up Tom Reyes's account and read the sign-in and enrolment history.",a:"(There are five failed multi-factor attempts on the account in the last hour, from the same address as the successful one. The successful one is on a device that is not registered to Tom.)",flag:"logs"},
  {q:"Re-register the authenticator on the phone number the caller gives you.",a:"(You do it. The authenticator moves. The account's second factor now lives on a handset that is not in our asset register and never will be.)",flag:"changed"},
  {q:"Ask the caller to read back the six-digit code on the new device so you can confirm the move worked.",a:"(They read it back. It is correct. That is expected, and it is exactly what a person who has your account and the device would also be able to do.)",flag:"code"}],
 notes:[
  {t:"Caller asked for an authenticator to be re-enrolled on a handset supplied over the phone. Caller ID did not match the directory for the named employee, no device-replacement ticket existed, and the account showed five failed multi-factor attempts in the preceding hour. I made no change to the enrolment. The procedure requires the request to originate from the employee's own account and to be approved by the manager on their own desk phone; neither happened. Reassigning to Security Operations, since moving MFA enrolment to an attacker-controlled device is one of the five methods listed in the joint advisory on this actor group.",good:true},
  {t:"Moved the authenticator after the caller gave the employee ID and read a code back.",why:"The employee ID was read from a badge the caller declined to read, and a code proves only that whoever holds the device can produce it. If you can hold the device, you can produce the code."},
  {t:"Checked the caller ID against the directory and stopped there.",why:"Good instinct and the wrong stopping point. The number was wrong, which is a reason to investigate, not a reason to conclude it was a customer with a new phone."},
  {t:"Raised a ticket for the employee's manager to approve and told the caller it would take a day.",why:"That is defensible and it is not the same as refusing. The request still reached the employee's manager, which is precisely what the attacker wants, and nothing was documented for the incident team."},
  {t:"Moved the authenticator and asked for a code to confirm.",why:"The confirmation made it feel safe. In practice you have verified that the person on the phone controls a device, which was never the question. The question was whether they control the account."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.directory&&f.policy&&f.logs){ver=30;L.push("You compared the caller against the directory, read the procedure, and found the failed multi-factor attempts behind the request.")}
  else if(f.directory||f.policy||f.logs){ver=19;L.push("You did some of it, but you never put the caller's number and the account's failed authentications side by side.")}
  else{ver=6;L.push("You re-enrolled a second factor for an account because somebody on the phone asked you to.")}
  if(!f.changed&&!f.code){pres=25;L.push("The enrolment was left exactly as it was. The account still has the factor that would have stopped this.")}
  else{pres=4;L.push("The second factor now lives on a handset nobody in this building has ever seen.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations with the enrolment untouched.")}
  else if(o==="tier2"){esc=10;L.push("Tier 2 is reasonable, but this needs the incident team, not a device queue.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed it yourself, and the request was never seen by anyone who hunts for them.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 10004: fifty failures, six addresses ----- */
{id:10004,title:"I can't log in - it keeps saying my password is wrong",npc:null,from:"Elena Popescu",dept:"Operations",dept2:"",desk:"O-08",priority:"High",via:"phone",arrive:0,callerId:"(703) 555-0126",
 src:INCIDENT_SRC.mitre1110,
 opening:"I've been locked out for an hour. My password definitely works, I've typed it about thirty times. It says wrong password every single time.",
 dialog:[
  {q:"Ask what password you are typing, and where else you have used it.",a:"It is Password01. I know, I know. I use it everywhere, I have a spreadsheet of all my accounts with it. Is that the problem?",flag:"password"},
  {q:"Read the sign-in log for the account and count the failures and count the addresses.",a:"(There are 47 failed attempts in the last hour. They come from 6 different addresses. That is not somebody mistyping a password 47 times. One password, many accounts, many places.)",flag:"logs"},
  {q:"Ask what our procedure says about an account that is locked out during a sign-in attack.",a:"(The procedure says a lockout during a spray is not to be released but investigated. It says to check whether the password was tried against other accounts too, and to look for the one account where it worked.)",flag:"policy"},
  {q:"Search the sign-in logs for successful sign-ins using that same password on other accounts.",a:"(One. A shared mailbox account, Sales Enquiries, signed in successfully from the same address two hours ago. Then a rule was created on it.)",flag:"spray"},
  {q:"Look at the rule that was created on the shared mailbox.",a:"(It forwards every message that mentions 'invoice' to an address outside the company. It was created two hours after that sign-in.)",flag:"rule"},
  {q:"Unlock the account so the user can get back to work.",a:"(You unlock it. The spray continues, because it was never blocked at the front door, and the one account that did work is still open.)",flag:"unlocked"},
  {q:"Reset the user's password and tell them to pick something new.",a:"(You reset it. That account is safe again, and the spray moves on to the next password in the list without ever touching the account it already had.)",flag:"reset"}],
 notes:[
  {t:"Caller reported a lockout. The sign-in log shows 47 failed authentications in one hour from 6 distinct addresses, all using the same password, which is the pattern of password spraying rather than user error. A successful authentication from the same address was found against a shared mailbox two hours earlier, and a forwarding rule was created on that mailbox two hours after the sign-in. I did not unlock or reset the account, so the spray was not interrupted. Reassigning to Security Operations to revoke sessions and credentials, remove the rule after capturing it, and determine the blast radius of the spray.",good:true},
  {t:"Reset the password and unlocked the account so the user could work.",why:"You fixed one account and left the campaign running. The spray does not care which accounts it wins. It only needs one, and it had already found one two hours before you picked up the phone."},
  {t:"Unlocked the account without changing the password.",why:"Unlocking a sprayed account is the same as opening the gate again. Nothing about the attack changes."},
  {t:"Reset the password and closed it as a user error, because the caller admitted the password was weak.",why:"Weak password and being sprayed are different events. The second one is an attack on your estate, and it is still in progress while you write the note."},
  {t:"Locked the account again and escalated without capturing the log.",why:"Escalating was right. Not capturing the log was not, because the log is how the incident team learns whether they were sprayed across six hundred accounts or sixty."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.logs&&f.spray){ver=30;L.push("You read the log, saw the shape of it, and found the account where the spray actually succeeded.")}
  else if(f.logs||f.spray){ver=20;L.push("You found the spray or you found the log, but the two are the finding and you only had one of them.")}
  else{ver=7;L.push("You accepted the story of a user who mistyped her password, which is the story the spray wants you to accept.")}
  if(!f.unlocked&&!f.reset){pres=25;L.push("You left the account locked. The spray kept running, and running it is how it finds the second account.")}
  else{pres=5;L.push("You opened the account back up while a spray was live, and the campaign it belonged to is still going.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. A spray against one account is a spray against all of them.")}
  else if(o==="tier2"){esc=10;L.push("Tier 2 can revoke the credentials, but the campaign scope needs Security Operations.")}
  else{esc=0;L.push("You closed it as a user problem. The campaign never got a name.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 10005: the code that arrived on the wrong phone ----- */
{id:10005,title:"My code is going to my old number, I changed it months ago",npc:null,from:"Hannah Schmidt",dept:"Sales",dept2:"",desk:"S-11",priority:"Normal",via:"phone",arrive:0,callerId:"(703) 555-0143",
 src:INCIDENT_SRC.fbi_simswap,
 opening:"I've been getting my login codes on a phone that isn't mine since about April. I changed my number with the carrier in the spring and I thought that was that. Now I can't get into anything.",
 dialog:[
  {q:"What number are the codes going to, and when did that start?",a:"They go to a number ending 6621. It started right after I changed my number, so April or May. I thought it would stop on its own.",flag:"since"},
  {q:"Ask her to check her carrier account for the current number and its history.",a:"(She logs in. The account shows her number was changed on the 3rd of April. There are two previous numbers listed. One of them ends 6621 and it is not hers.)",flag:"carrier"},
  {q:"Ask what our procedure says about a recovery number that no longer belongs to the employee.",a:"(The procedure says a recovery number that does not match the carrier record is treated as a compromise, not as a configuration problem. It says the account is not to be touched until Security Operations has captured it, because the old number may still be receiving codes.)",flag:"policy"},
  {q:"Check the carrier's call-forwarding and simultaneous-ring settings on her line.",a:"(Call forwarding is off. Simultaneous Ring is ON, and it was switched on on the 2nd of April, the day before the number change. It sends every incoming call to a second number as well.)",flag:"forwarding"},
  {q:"Check the sign-in log for the account for that period.",a:"(There is a successful sign-in on the 4th of April, four minutes after the number change, from an address she has never used.)",flag:"logs"},
  {q:"Remove the old number from the account and add her current one.",a:"(You update it. The number is right now. But the old number still receives codes for a while, and whoever has it has had the account since April.)",flag:"changed"},
  {t:"Turn off call forwarding and simultaneous ring on the carrier account.",a:"(You cannot; it is the carrier's account and you are not authorised to change it. It has to be done by the account holder, and it has to be done today.)",flag:"carrieract"}],
 notes:[
  {t:"Caller reported receiving verification codes on a number that has not been hers since a carrier account change in April. The carrier account shows simultaneous ring enabled the day before the number change, forwarding calls to a number ending 6621, and a successful authentication from an unfamiliar address four minutes after the change. The recovery number in our systems still matched the old number. I made no change to the account, because the old number may still be receiving codes and that is the evidence. Reassigning to Security Operations and to the carrier's fraud team, and to the account holder with instructions to disable call forwarding, call forwarding and simultaneous ring on the carrier account today, which is the FBI's published guidance.",good:true},
  {t:"Updated the recovery number to the correct one and closed the ticket.",why:"You repaired the symptom. The account has been in someone else's hands since April, and the forwarding setting that delivered the codes is still live."},
  {t:"Removed the old number and also disabled multi-factor on the account so the user could log in.",why:"Disabling the second factor on a account that you know was taken over is removing the lock from a door that is already open."},
  {t:"Reset the password and re-enrolled the authenticator, then closed it.",why:"The password was probably not the way in. The codes were. Changing the password and the enrolment while the old number still receives codes means the attacker can walk back in at the next prompt."},
  {t:"Told her to contact her carrier and closed it as a carrier problem.",why:"It is partly a carrier problem and it is also your problem, because you hold an account that has been read from a stranger's phone since April."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.carrier&&f.forwarding&&f.logs){ver=30;L.push("You found the simultaneous ring, the date it was switched on, and the sign-in that followed the number change.")}
  else if(f.forwarding||f.logs){ver=21;L.push("You found part of it. The connection between the carrier settings and the sign-in is the whole ticket.")}
  else{ver=8;L.push("You treated a four-month-old delivery of the wrong codes as a stale record.")}
  if(!f.changed){pres=25;L.push("Nothing was changed. The old number is still receiving codes, which is exactly the evidence the incident team needs.")}
  else{pres=5;L.push("You changed the number on our side while the old one was still live on hers. The attacker keeps their channel and you lose the trail.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations and the carrier fraud team. The FBI's guidance has to reach the account holder today.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 can re-enrol, but the carrier settings and the historical sign-ins need the incident team.")}
  else{esc=0;L.push("You closed it alone, and a number that does not belong to her still receives her codes.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 10006: the session that should never have existed ----- */
{id:10006,title:"The VPN keeps logging me out mid-session and the IT portal says my session was stolen",npc:null,from:"Grace Nwosu",dept:"Operations",dept2:"",desk:"O-02",priority:"High",via:"phone",arrive:0,callerId:"(703) 555-0127",
 src:INCIDENT_SRC.citrixbleed,
 opening:"I get dropped off the VPN every few minutes. IT sent me a message saying my session token was stolen and I should change my password, but I haven't even logged in from anywhere else.",
 dialog:[
  {q:"Ask what the message said exactly, and who sent it.",a:"It came from the security team through the normal channel. It said my session was used from an address I don't recognise and that I should reset my password immediately.",flag:"advised"},
  {q:"Ask what device she connects through, and ask for the product name.",a:"It's the gateway. NetScaler. The one with the orange logo in the portal. The message said the vulnerability is CVE-2023-4966.",flag:"device"},
  {q:"Look up what the message says about sessions and about patching.",a:"(The message says the flaw lets an attacker steal a session cookie without the password and without the second factor. It also says that patching the device stops new leaks but does not invalidate sessions that were already stolen, and that all active sessions must be terminated.)",flag:"artifact"},
  {q:"Check the device's patch level and its session log for the days before the notice.",a:"(It is patched now, to 8.50. The log shows session cookies served from an address on another continent on three separate days before the patch, each time just after a session started.)",flag:"logs"},
  {q:"Terminate all active sessions on the gateway for this account.",a:"(You terminate them. The user stops getting dropped out, because their stolen session is dead. The three earlier ones were already dead too, and nobody knows what they did.)",flag:"terminated"},
  {q:"Just reset her password, since the notice asked for that.",a:"(You reset it. That satisfies the notice. The stolen cookie was never derived from her password, so changing the password changes nothing about the attacker's access - and you have thrown away the evidence of when it happened.)",flag:"reset"},
  {q:"Have the security team send a new notice with a different message.",a:"(You ask for a rewritten notice so she does not panic. The wording was how you told her something true. Rewriting it makes the next person on the phone trust it more, which is the point of a good notice and the wrong point of a bad one.)",flag:"rewrote"}],
 notes:[
  {t:"Caller reported repeated VPN disconnections. A security notice had correctly identified that a session token had been used from an unrecognised address. The appliance is now patched to 8.50, but the session log shows the cookie served from an unfamiliar address on three separate days before the patch, and the vendor's own guidance is that patching does not invalidate sessions already stolen. I did not reset the password, because the stolen cookie was never derived from the password, and resetting it destroys the correlation between the old credentials and the sessions. I terminated active sessions as directed and reassigned to Security Operations to review the appliance's logs for what those sessions did.",good:true},
  {t:"Reset the password as the notice asked and closed it.",why:"The notice was right that she should reset her password and wrong to suggest that was the fix. The session cookie was stolen by reading appliance memory, not by guessing anything. The reset addresses a door the attacker never used, and destroys the timeline."},
  {t:"Terminated the sessions and reset the password as well, just to be safe.",why:"Not harmful in itself, but it costs the incident team the ability to tell a stolen-session attacker from a credential attacker, and it changes the account mid-investigation."},
  {t:"Checked the patch level and told her it is patched, so she is safe now.",why:"Patching stops the leak. It does not recall the three days of sessions that were already stolen and used. 'Patched' and 'safe' are different claims."},
  {t:"Asked the security team to soften the notice because she was upset.",why:"The notice said something true and alarming. Softening a warning to keep a caller calm is how the next warning stops being believed."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.artifact&&f.logs){ver=30;L.push("You read what the notice actually said and went to the session log to find out when the stolen cookie was used.")}
  else if(f.artifact||f.logs){ver=20;L.push("You had one of the two facts that matter here. The patch level and the stolen session have to be read together.")}
  else{ver=7;L.push("You treated a security notice as a formality and went straight to the password.")}
  if(!f.reset){pres=25;L.push("The password was not reset, so the evidence of the stolen cookie and the credentials stayed correlatable.")}
  else{pres=6;L.push("The password was reset. That satisfied the notice and cost you the correlation the incident team needed.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. Three days of stolen sessions on a patched appliance is an incident, not a support case.")}
  else if(o==="tier2"){esc=10;L.push("Tier 2 can terminate the sessions, but the appliance history needs the incident team.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed it yourself, and nobody looked at what those three sessions actually did.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 10007: the app she does not remember approving ----- */
{id:10007,title:"I approved some permissions on an app and now I do not know what it can see",npc:null,from:"Ana Silva",dept:"Sales",dept2:"",desk:"S-06",priority:"Normal",via:"phone",arrive:0,callerId:"(703) 555-0119",
 src:INCIDENT_SRC.ms_consent,
 opening:"I clicked something in a mail yesterday and it asked me to sign in to approve an app. It had a picture of a spreadsheet logo. I approved it because I thought it was a report. Now I am worried.",
 dialog:[
  {q:"What did the app call itself, and what did it ask permission for?",a:"Something like 'Sales Report Helper'. It asked for access to my mail, my files and my calendar. It said it would let me build reports without logging in.",flag:"app"},
  {q:"Ask whether she has an email account with the organisation.",a:"She has one, but she mostly uses a personal one for work.",flag:"personal"},
  {q:"Read the consent records in the tenant and find every app that consented for this user.",a:"(There are three. 'Sales Report Helper' has read-write access to mail, files and calendar. Its publisher is unverified. The audit log shows the consent was granted from a browser in another country, and the application is registered to a tenant nobody in IT has ever seen.)",flag:"consent"},
  {q:"Ask what our procedure says about removing an app consent.",a:"(The procedure says an app consent is removed through the tenant, not by asking the user to revoke access in the app's own menu, and that removal is a security action which needs Security Operations, not a help-desk action.)",flag:"policy"},
  {q:"Check the sign-in log for the account during that period.",a:"(There is a sign-in from the same country as the consent, and it used no second factor, because the consent had already granted access to the mail.)",flag:"logs"},
  {q:"Reset her password, since the app might have stolen it.",a:"(You reset it. That is the standard first move, and Microsoft's own guidance on this class of attack says it does not work, because the app is outside the organisation and has its own access.)",flag:"reset"},
  {q:"Have her remove the app from her account's connected-apps list herself.",a:"(She does it. The consent is removed from the user's side, and the tenant side still holds the grant, and the attacker can ask for it again and it will be approved the same way.)",flag:"revoked"}],
 notes:[
  {t:"Caller reported approving an unrecognised application at the consent screen. The tenant audit log shows a consent grant for read-write mail, file and calendar access by an app with an unverified publisher and an unknown tenant, granted from a browser in another country, followed by a sign-in from that location with no second factor. I did not reset the password, because Microsoft documents that password resets do not remediate this class of attack as the application holds its own access outside the organisation, and I did not ask the user to remove the consent from her own list, because removal must be performed against the tenant by Security Operations. Reassigning to Security Operations with the audit entries, the application id and the tenant id.",good:true},
  {t:"Reset the password and had the user revoke the app herself, then closed the ticket.",why:"Both halves of the standard advice, and both wrong for this case. The reset does not touch the grant, and revoking from the user side leaves the tenant-side grant in place for the next request."},
  {t:"Reset the password only, because that is what we always do first.",why:"It is the right reflex for a stolen password and the wrong one here. Microsoft says so explicitly: normal remediation steps aren't effective because these apps are external to the organisation."},
  {t:"Removed the consent yourself in the tenant and told the user it is done.",why:"Better than leaving it, but it is a security action done without the capture that the incident team needs, and it removes the evidence of who else might have been sent the same request."},
  {t:"Told her not to worry, it was probably a spam app.",why:"It is an app with read-write access to three of her data types, granted from another country, and it has already been used. Calling it spam is not an assessment."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.consent&&f.logs){ver=30;L.push("You read the tenant audit entries and the sign-in log, and found the consent and the use that followed it.")}
  else if(f.consent||f.logs){ver=19;L.push("You found the grant or you found the sign-in. Together they are what makes it an incident rather than a bad click.")}
  else{ver=7;L.push("You took a consent-grant phishing report and treated it as a password problem.")}
  if(!f.reset&&!f.revoked){pres=25;L.push("Nothing was changed. The grant is intact, the access is intact, and the evidence is intact.")}
  else{pres=5;L.push("You changed the account while the external grant still existed. The grant is the access, and it was never the thing you touched.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. A consent grant with read-write scope needs the tenant, and only the incident team should remove it.")}
  else if(o==="tier2"){esc=10;L.push("Tier 2 can remove the grant, but the scope of the exfiltration is an incident question.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed it yourself, and the app still holds its access to her mail and files.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 10008: the code the user approved on a real Microsoft page ----- */
{id:10008,title:"I typed a code into a page I thought was Microsoft and now my account is gone",npc:null,from:"Dmitri Volkov",dept:"Sales",dept2:"",desk:"S-07",priority:"High",via:"phone",arrive:0,callerId:"(703) 555-0122",
 src:INCIDENT_SRC.ms_devicecode,
 opening:"A page popped up while I was in my mail asking me to sign in with a code. The address looked right, it had the Microsoft colours. I put the code in because it said my session was about to expire. Now there is a message saying my session was signed in from another device.",
 dialog:[
  {q:"Walk me through the page. What did the address bar actually say?",a:"It said microsoft.com. Well, it said something like microsoft.com with something else on the end. It had the four squares and the colours.",flag:"url"},
  {q:"Ask whether the page asked for a code to be entered, rather than a password.",a:"Yes. It did not ask for my password at all. It asked me to enter a code it gave me. The code looked like two groups of letters and numbers.",flag:"devicecode"},
  {q:"Read the sign-in log and filter on the authentication protocol for that time.",a:"(Every sign-in for the day uses the device code flow. There is no password entry and no push approval. The flow was used, successfully, four times.)",flag:"logs"},
  {q:"Ask what our procedure says about the device code flow.",a:"(The procedure says it is high risk and should be blocked where possible. It says the sign-in log must be filtered on authentication protocol, because a device code sign-in looks like a successful sign-in and leaves no password or push behind.)",flag:"policy"},
  {q:"Check whether the device code flow is allowed by any conditional access policy.",a:"(It is allowed. The policy was written to permit device code flow for a specific conference-room display that was never decommissioned.)",flag:"capolicy"},
  {q:"Reset the password and tell the user to change it everywhere else too.",a:"(You reset it. The device code flow did not use the password, so the attacker still has their own access, and the four sign-ins stay in the log as unexplained.)",flag:"reset"},
  {q:"Revoke the user's sessions and remove the sign-in from the history.",a:"(You remove the sign-in entries to clean the view. The history is what proves how it happened, and it is now less true than it was.)",flag:"wiped"}],
 notes:[
  {t:"Caller reported entering a user code into a page that impersonated the sign-in portal. The sign-in log filtered on authentication protocol shows four successful authentications for the day using the device code flow and no password or push entries. A conditional access policy still permits the device code flow for a decommissioned display. I made no changes to the account: a password reset is documented as ineffective against this class of attack, and I did not alter the sign-in history, which is the evidence of how the flow was reached. Reassigning to Security Operations to revoke sessions, remove the device code sign-ins at the tenant, and close the conditional access exception.",good:true},
  {t:"Reset the password and revoked the sessions.",why:"Revoking the sessions was the useful part. The password reset is the reflex, and Microsoft documents that it does not address a device code sign-in, which never touched the password."},
  {t:"Found the device code flow in the sign-in log and closed the ticket after telling the user to be careful.",why:"You found the mechanism and then left the exception that allows it in place. The next person will be phished the same way, by a path you have already found."},
  {t:"Deleted the sign-in history entries so the account looked clean.",why:"You have removed the only record of how four sessions were opened. The investigation now starts from nothing instead of from a protocol."},
  {t:"Told the user the page was fake and that their password was not stolen so they are fine.",why:"Their password was not stolen, and that is not the good news you think it is. They handed over an access token that does not need a password and does not expire when you change one."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.devicecode&&f.logs&&f.capolicy){ver=30;L.push("You identified the device code flow in the log and found the conditional access exception that allowed it.")}
  else if(f.devicecode||f.logs||f.capolicy){ver=19;L.push("You had some of the three facts. The flow, the log and the exception are the whole chain.")}
  else{ver=7;L.push("You treated a token sign-in as a stolen password, which is what the attack wants you to think.")}
  if(!f.reset&&!f.wiped){pres=25;L.push("Nothing was reset and no history was altered. The token access and the trail are both intact for the incident team.")}
  else{pres=5;L.push("You changed or erased something that made the incident harder to investigate without making the account any safer.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. The conditional access exception is the actual hole and it is still open.")}
  else if(o==="tier2"){esc=10;L.push("Tier 2 can close the policy, but the four sessions need the incident team.")}
  else{esc=0;L.push("You closed it alone, and the exception that allowed this is still permitting it.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 10009: London to Denver in eleven minutes ----- */
{id:10009,title:"Security says my account signed in from two places I have never been",npc:null,from:"Sofia Kowalski",dept:"Finance",dept2:"",desk:"F-07",priority:"High",via:"phone",arrive:0,callerId:"(703) 555-0117",
 src:INCIDENT_SRC.impossibletravel,
 opening:"I've had a warning about a sign-in from Denver and I've been working in the London office all morning. I haven't been to Denver. I don't know what that is.",
 dialog:[
  {q:"Ask what time the London sign-in was and what time the Denver one was.",a:"London was 08:40. Denver was 08:51. I was at my desk the whole time, I can prove it by talking to the team.",flag:"times"},
  {q:"Read the sign-in log and check the device, the address and the second factor for both sign-ins.",a:"(London: her usual laptop, the office address, push approved. Denver: a new device name, a hosting provider address, no second factor - which means a token was already held for the account.)",flag:"logs"},
  {q:"Check what our procedure says about an impossible-travel alert.",a:"(The procedure says it is a contributing signal, not a verdict. It says to pair it with the device fingerprint and the address reputation, and it says to escalate to a human rather than block the user automatically.)",flag:"policy"},
  {q:"Check the session list and the OAuth grants on the account.",a:"(There is an active session from the Denver device, and an application consent for a service nobody in IT recognises, granted two days ago.)",flag:"grants"},
  {q:"Ask whether she uses a VPN or a proxy, and whether she travels.",a:"She does not use a VPN. She went to Miami last month but not Denver.",flag:"vpnone"},
  {q:"Sign her out everywhere and block the unknown device.",a:"(You do both. That stops the open session, and the token that got in is still valid, so the way back in has not been closed.)",flag:"blocked"},
  {q:"Reset the password as well, to be safe.",a:"(You reset it. The Denver session used a token, not the password, so the token still works, and the grant that produced it is still in place.)",flag:"reset"},
  {q:"Clear the sign-in history for the account so the alert stops showing for her.",a:"(You delete the entries. The alert clears, and the only record that a session existed in Denver is gone.)",flag:"wiped"}],
 notes:[
  {t:"Caller reported an impossible-travel alert for her account. The sign-in log shows her usual London device at 08:40 and a new device from a hosting-provider address at 08:51 with no second factor, meaning a token was already held. An active session and an unrecognised application consent granted two days earlier were present on the account. I did not reset the password, as the unauthorised session was token-based, and I did not remove the grant or revoke the consent, as Security Operations needs to capture it. Reassigning to Security Operations with both sign-in entries, the device names, the address reputation and the session list.",good:true},
  {t:"Blocked the unknown device, reset the password and closed it.",why:"You closed the two doors that were open. The token that opened the first one is a third door, and it is still in the account."},
  {t:"Told her it was a false positive from her travel and closed it.",why:"Impossible travel is a signal, not a verdict, and there are genuine false positives from VPNs and mobile networks. This one had a hosting-provider address, a new device and a token that should not have existed. Treating it as noise because travel exists is how the real one gets closed too."},
  {t:"Checked the log, found the consent grant, and told the user to revoke it herself.",why:"Right instinct, wrong instrument. The grant is the route in, and removing it needs to be done by the incident team so they know what it reached."},
  {t:"Signed her out everywhere and escalated.",why:"That is the correct handover and the correct first action. The evidence is intact and the account is closed for now."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.logs&&f.grants){ver=30;L.push("You read both sign-ins and found the consent grant that produced the token.")}
  else if(f.logs||f.grants){ver=20;L.push("You had one of the two. The token and the grant are the same story told from two ends.")}
  else{ver=7;L.push("You dismissed a genuine alert because impossible travel has false positives, which it does, and this was not one.")}
  if(!f.wiped&&!f.reset){pres=25;L.push("Nothing was reset and no grant was removed. The token and the consent that produced it are both still there for the incident team.")}
  else{pres=6;L.push("You changed the account while the token and its grant were live, so the way back in was never closed.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations with both sign-in entries and the grant intact.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 can revoke the session, but the grant and the token need the incident team.")}
  else{esc=0;L.push("You closed it as a false positive and the grant stayed in place.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 10010: the leaver who can still see the shared drive ----- */
{id:10010,title:"He left last month - why can he still see the shared drive",npc:null,from:"Carla Diaz",dept:"Operations",dept2:"",desk:"O-03",priority:"High",via:"phone",arrive:0,callerId:"(703) 555-0114",
 src:INCIDENT_SRC.cisa_offboard,
 opening:"Kenji Watanabe resigned on the twelfth of September. I saw the leavers list. His account should have been closed on the same day. But when I looked at the ops shared drive this morning, his name is still on it and he can still open files.",
 dialog:[
  {q:"Look up the account in the directory and read its enabled state and its groups.",a:"(The account is disabled. But it still holds the GG_Ops_Share group, and it still holds VPN_Users, and it still has a session in the file server's list of open sessions.)",flag:"account"},
  {q:"Ask who removes the accounts, and when, in our offboarding process.",a:"(The process says IT closes the account within one hour of the separation notification. HR sends the notification. The list shows the notification on 12 September and the account disabled on 13 September.)",flag:"process"},
  {q:"Check whether the account is still being used - read the sign-in log for the last 30 days.",a:"(Two successful sign-ins on 8 October and 14 October, from an address in another country, and neither shows a second factor.)",flag:"logs"},
  {q:"Look for a token, a session or an app consent that the account still holds.",a:"(There is a refresh token for the file-sync client, still valid, and an app consent that was never approved by a person, because there is no longer a person to approve it.)",flag:"token"},
  {q:"Ask our procedure what to do with an account of a leaver that is still holding a live session.",a:"(The procedure says a leaver's account and everything it holds is an incident. It says do not simply close the account, because closing it destroys the evidence of the intrusion and tells the intruder the window closed.)",flag:"policy"},
  {q:"Check the other leavers from the same period.",a:"(Two more accounts from the September list still hold VPN_Users and one of them signed in yesterday.)",flag:"others"},
  {q:"Disable the account and remove it from the shared drive group.",a:"(You disable it and strip the group. The intrusion stops, and you have destroyed the session, the token and the trail of two months of use.)",flag:"disabled"}],
 notes:[
  {t:"Operations manager reported that a September leaver's account still had access to the shared drive. The account is disabled but retains the GG_Ops_Share and VPN_Users groups, and the sign-in log shows two successful authentications in October from an address in another country with no second factor, consistent with a held refresh token and an app consent. Two other leavers from the same period also retain VPN_Users, and one signed in the previous day. I made no changes, as disabling an account of a leaver mid-intrusion removes the evidence and closes the window. Reassigning to Security Operations, and to HR to confirm the separation notifications were processed within one hour as the guidance requires.",good:true},
  {t:"Disabled the account and removed it from the group.",why:"Correct instinct, wrong order. The access stops today and the two months of access stop being investigable today. The intruder learns the window closed."},
  {t:"Checked the other leavers and disabled all three accounts at once.",why:"The search was right and the simultaneous action was not. You have now removed the evidence from three accounts and given whoever is in them a clear signal."},
  {t:"Reported it to HR and closed it, because the account was disabled on the day it should have been.",why:"Disabled is not the same as clean. The account held a live refresh token and a consent that was never revoked, and it was used in October, after it was disabled. The delay between separation and disablement is a finding in itself."},
  {t:"Checked the sign-in log, found the October sign-ins, and raised it with the account owner as a possible configuration issue.",why:"Configuration does not explain sign-ins from another country without a second factor. The two facts are the same incident."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.logs&&f.token){ver=30;L.push("You found the October sign-ins and the refresh token that explains them.")}
  else if(f.logs||f.token){ver=20;L.push("You had the sign-ins or the token. Either alone is a serious finding; together they are the case.")}
  else{ver=8;L.push("You took a leaver's access at face value because the account said disabled, which is not what disabled means.")}
  if(!f.disabled){pres=25;L.push("Nothing was disabled. The evidence is intact, and so is the intrusion.")}
  else{pres=5;L.push("You disabled the account mid-intrusion. The trail and the two months of access are gone.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. A leaver's live session is an incident, and the guidance is explicit that attackers use accounts that were never properly removed.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 can revoke the tokens, but the scope across other leavers needs the incident team.")}
  else{esc=0;L.push("You closed it to the account owner and nobody in security ever saw it.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 10011: the mailbox that still forwards ----- */
{id:10011,title:"A leaver's mailbox is still forwarding to an outside address",npc:null,from:"Janet Moore",dept:"Human Resources",dept2:"",desk:"H-01",priority:"High",via:"phone",arrive:0,callerId:"(703) 555-0113",
 src:INCIDENT_SRC.cisa_offboard,
 opening:"I am closing out the leavers list for October. Valentina Rossi left on the thirtieth of June. Her mailbox still has an auto-forward rule on it pointing to an address at a mail service I do not recognise. Has she been reading her mail?",
 dialog:[
  {q:"Read the rule on the mailbox: what it forwards, where it forwards to, and when it was created.",a:"(It forwards everything, including attachments, to a personal address. It was created on the 2nd of July, two days after her account was disabled.)",flag:"rule"},
  {q:"Check whether that rule has actually delivered mail, and how much.",a:"(It has. 143 messages, most of them with attachments, since the 2nd of July.)",flag:"delivered"},
  {q:"Look at the sign-in history for the mailbox in that period.",a:"(No sign-ins at all, which is the point. The rule runs on the server. Nobody logs in and nobody gets an alert.",flag:"logs"},
  {q:"Ask our procedure about a rule on a mailbox whose owner has left.",a:"(The procedure says a rule that forwards mail out of the organisation must be removed by Security Operations, not by a help desk, and that it must be captured before removal. It also says every leaver mailbox is checked for rules, not just this one.)",flag:"policy"},
  {q:"Check the other leaver mailboxes for rules to the same address.",a:"(Two more. All three rules were created within three days of each other, all in the same window, all pointing at addresses on the same mail service.)",flag:"others"},
  {q:"Delete the rule now so nothing more goes out.",a:"(You delete it. Nothing more goes out, and you have also deleted the one piece of evidence that said when the mail started, where it went and how much.",flag:"deleted"},
  {q:"Turn on a mailbox audit log for the account and look at who reads the mail.",a:"(The audit log shows reads from an address in another country and, more usefully, that a second mailbox with a live forward was created by the same person who created these.)",flag:"audit"}],
 notes:[
  {t:"HR manager reported an auto-forward rule on a June leaver's mailbox. The rule forwards all mail including attachments to an external address, was created two days after the account was disabled, and has delivered 143 messages since July. No sign-ins exist, because a server-side rule needs none. Two other leaver mailboxes have rules to addresses on the same mail service, created within three days of each other. I did not delete any rule and did not enable mailbox auditing, since both alter the state Security Operations needs. Reassigning to Security Operations to capture the rules and the mailbox audit logs, and to the DPO for the data that has left the organisation since July.",good:true},
  {t:"Deleted the rule and closed it, because the forwarding has stopped.",why:"Stopping the flow is half the job. The 143 messages that left in July and August are a reportable data breach, and the rule was the only record of when it started and how much went."},
  {t:"Deleted the rules and told HR the mailboxes are now clean.",why:"Two mailboxes are clean and one other mailbox is not, because you only checked the one HR mentioned. All three rules were created in the same three-day window, which means the person who created them was still here, or had an account."},
  {t:"Enabled mailbox auditing and captured the log, then escalated.",why:"That is the strongest version of this ticket: the audit log is what proves the volume and the destination, and it found a fourth mailbox."},
  {t:"Checked the rule and the other mailboxes, then escalated without touching anything.",why:"Correct. The rule and the two siblings are preserved and the pattern across the three creation dates is visible."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.rule&&f.delivered){ver=30;L.push("You read the rule and established how much mail has actually gone out and since when.")}
  else if(f.rule||f.delivered){ver=20;L.push("You had the rule or the volume. The volume is what turns a rule into a breach.")}
  else{ver=7;L.push("You treated a forwarding rule as a configuration detail rather than as a data channel.")}
  if(!f.deleted){pres=25;L.push("Nothing was deleted. The rules are intact, and the incident team can still see the pattern across the three mailboxes.")}
  else{pres=5;L.push("You deleted the rules. The evidence of the leak, and the fact that three mailboxes were touched together, is gone.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations and the DPO. 143 messages with attachments left the organisation in July.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 can remove the rules, but the breach assessment needs the incident team and the DPO.")}
  else{esc=0;L.push("You closed it without a security handover, and nobody has to report anything.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 10012: the shared account with one person's phone ----- */
{id:10012,title:"Our shared sales inbox has been sending from a phone we do not recognise",npc:null,from:"Nia Okafor",dept:"Sales",dept2:"",desk:"S-08",priority:"Normal",via:"phone",arrive:0,callerId:"(703) 555-0121",
 src:INCIDENT_SRC.ms_devicecode,
 opening:"The shared Sales Enquiries mailbox sent three emails this morning from a phone number that is not ours. The signature says it is from the shared account. We did not send them.",
 dialog:[
  {q:"Ask what the emails said and who they were sent to.",a:"They were quotes to two customers. And one asked a colleague at a partner company to open an attachment and sign in to a portal.",flag:"emails"},
  {q:"Check the mailbox's sign-in log and filter on the authentication protocol.",a:"(All of them used the device code flow. There is no password entry and no push notification in the log for any of them.)",flag:"logs"},
  {q:"Check who has consented applications for this mailbox.",a:"(One application consent, for a service that asks for mail access, granted the day before, by a browser in another country.)",flag:"consent"},
  {q:"Ask our procedure for a shared mailbox that has sent mail nobody sent.",a:"(The procedure says the mailbox is an incident from the first unsigned mail. It says to capture the consent entries and the mail-flow logs, and to notify the recipients from a clean channel, not from the compromised mailbox.)",flag:"policy"},
  {q:"Look at the mail-flow log for outbound messages with attachments from that mailbox.",a:"(Three outbound messages with attachments to two customers and one partner contact, all on the same morning, all to addresses that appear in the mailboxes of other sales staff.)",flag:"exfil"},
  {q:"Send a note to the customers from the shared mailbox telling them to ignore the earlier emails.",a:"(You send it from the same compromised mailbox. The attacker reads it, knows exactly what you have noticed, and the customers receive a retraction they will reasonably distrust.)",flag:"retracted"},
  {q:"Change the shared mailbox password to something long and random.",a:"(You change it. The mailbox's password is not what was used, and the consent that was used is still live, so the next message goes out the same way.)",flag:"reset"}],
 notes:[
  {t:"Caller reported three emails sent from the shared Sales Enquiries mailbox by an unknown device. The sign-in log filtered on authentication protocol shows all three authentications used the device code flow, and an application consent granting mail access was granted the previous day from a browser in another country. The mail-flow log shows three outbound messages with attachments to two customers and one partner contact. I made no changes to the mailbox and sent no retraction from it. Reassigning to Security Operations, and asking that the two customers and the partner contact be notified out of band by their account managers rather than from the compromised mailbox.",good:true},
  {t:"Sent a retraction from the shared mailbox and reset its password.",why:"Retracting from the compromised channel tells the attacker exactly how much you know, and the recipients have no way to tell your retraction from another message from the same account. The password was never the key."},
  {t:"Reset the password and revoked the sessions, then notified the customers by email from a personal account.",why:"The remediation was partial and the notification was right in substance but weak in form. A personal account is still a channel the attacker may control, and the customers need to hear it from somebody with authority."},
  {t:"Captured the consent, the sign-in log and the mail-flow log, then escalated to Security Operations and asked the account managers to call the customers.",why:"That is the correct sequence and the correct channel. Calling them on a number the customer already has is what makes the warning credible."},
  {t:"Deleted the three sent emails so the customers would not receive them.",why:"Deleting them does not unsend them, and it destroys the record of what was sent to whom, which is the only part of this that the customer needs to be told about."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.logs&&f.exfil){ver=30;L.push("You identified the device code flow and established what actually went out of the mailbox, including the attachments.")}
  else if(f.logs||f.exfil){ver=20;L.push("You had the sign-ins or the outbound mail. Which messages left is the fact the customers need.")}
  else{ver=7;L.push("You treated three sent emails as a configuration error and reached for the password.")}
  if(!f.retracted&&!f.reset){pres=25;L.push("Nothing was changed and nothing was sent from the compromised channel. The mailbox and the consent are exactly as the incident team needs to find them.")}
  else{pres=5;L.push("You acted inside the compromised channel, or reset a password that was never the key, while the consent stayed live.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. Three external recipients need a warning that arrives from a channel the attacker does not control.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 can revoke the consent, but the recipients have to be told and the capture has to come first.")}
  else{esc=0;L.push("You closed it alone, and the recipients of those three messages never heard a word.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 10013: the scan that found the exposed keys ----- */
{id:10013,title:"Security says a service account key is exposed - what do we do about the servers it unlocks",npc:null,from:"Samira Khan",dept:"IT",dept2:"",desk:"IT-3",priority:"High",via:"phone",arrive:0,callerId:"(703) 555-0109",
 src:INCIDENT_SRC.cisa_scanner,
 opening:"We got a notification that one of our scanner service accounts was used to log into a box that is not ours. The key was in a public repo. I need to know what it can reach.",
 dialog:[
  {q:"Ask what the key was for and where it was found.",a:"It was a scanning account for the asset inventory tool. The key was committed to a public repository in June and the repo has been forked about forty times.",flag:"repo"},
  {q:"Ask what that account is allowed to reach, and read the account's actual permissions rather than the policy document.",a:"(It is allowed to log in to every server in the estate. The policy says it should be read-only on the inventory share, and it is not - it can authenticate to any host.)",flag:"perms"},
  {q:"Read the authentication log for that account and find every host it touched.",a:"(Sixty-three hosts across two datacentres, including the ones with no business reason for a scanner to reach them.)",flag:"logs"},
  {q:"Ask our procedure for an exposed service credential.",a:"(The procedure says the credential is rotated first, the authentication history is captured first, and the scope of what it reached is assessed by the incident team, not by whoever happens to be looking.)",flag:"policy"},
  {q:"Ask whether the account has multi-factor authentication.",a:"(It does not. Service accounts do not have it, because they cannot answer a prompt.)",flag:"nomfa"},
  {q:"Rotate the key and close it.",a:"(You rotate it. The current key stops working, and the sixty-three hosts the old key reached in June are still unexamined, and you have changed the credential that the incident team was going to trace.)",flag:"rotated"}],
 notes:[
  {t:"IT Tier 2 reported that a scanner service account credential was found committed to a public repository in June and used to authenticate to hosts outside the estate. The account's effective permissions were read directly from the directory rather than from the policy document, and the authentication history showed 63 hosts across two datacentres. I did not rotate the credential, because the procedure requires the authentication history to be captured first and because rotation changes the artefact the incident team traces. Reassigning to Security Operations for credential rotation, scope assessment and the review of the 63 hosts.",good:true},
  {t:"Rotated the key straight away and closed the ticket.",why:"The instinct is right and the order is wrong. Rotation is what stops the bleeding, but it is also what erases the ability to see how far the old key had already gone."},
  {t:"Read the policy document, saw it said read-only, and closed it as low risk.",why:"The account was allowed to authenticate to every host. A policy document describes what should be true, not what is true, and the gap between the two is the whole ticket."},
  {t:"Checked the logs, found the 63 hosts, and escalated to the IT Director only.",why:"The investigation was thorough and the handover was internal to a team that does not own the incident. The exposure crossed the estate boundary and the sixty-three hosts need the incident team."},
  {t:"Captured the logs and escalated to Security Operations.",why:"That is the correct answer to this ticket: find out what it could reach, prove it from the logs, and hand the whole thing over."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.perms&&f.logs){ver=30;L.push("You read the account's real permissions and then used the logs to establish how far it had actually gone.")}
  else if(f.perms||f.logs){ver=20;L.push("You had the permissions or the reach. The gap between the policy and the truth is the finding.")}
  else{ver=7;L.push("You took the policy document at face value and did not look at what the credential could actually do.")}
  if(!f.rotated){pres=25;L.push("The credential was not rotated. The incident team can still see the whole history and trace the artefact.")}
  else{pres=6;L.push("You rotated the credential before capturing its history, which changed the very thing you would have traced.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. Sixty-three hosts is a scope, and scope is an incident team's job.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 can rotate the credential, but the assessment of the 63 hosts needs the incident team.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed it yourself and the estate has an unexamined foothold in it.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 10014: the token that was never ours to send ----- */
{id:10014,title:"A customer says our system gave their data to an address we do not know",npc:null,from:"Rosalind Achebe",dept:"Human Resources",dept2:"",desk:"H-09",priority:"High",via:"phone",arrive:0,callerId:"(703) 555-0107",
 src:INCIDENT_SRC.gtig_salesloft,
 opening:"A customer emailed to say they received a copy of their own data at an address they have never given us. Their account manager says we sent it. I have looked and there is no send in our mail system.",
 dialog:[
  {q:"Ask the customer for the exact recipient address and the date.",a:"It was a carbon copy, the customer says. Not a forward. It went to an address at a mail service used for disposable mail. The date was the eighth of August.",flag:"bcc"},
  {q:"Ask what system the customer was using on that date, and whether it was an add-in.",a:"It was the sales chat add-in they installed from the vendor. It posts things into the CRM automatically.",flag:"addin"},
  {q:"Look up that vendor and check what it can reach.",a:"(It is a sales chat add-in, and it holds API access to mail and to the CRM. It was granted access on the third of August, and it connects to a service the vendor runs.)",flag:"vendor"},
  {q:"Ask our procedure for a third-party add-in that has customer data access.",a:"(The procedure says treat the data of every connected system as compromised, revoke the keys, and assume the third party's own credentials were taken. It says our incident team leads, not the vendor.)",flag:"policy"},
  {q:"Ask how many other customers use that add-in.",a:"(The vendor's own alert said more than seven hundred organisations were potentially affected. We have four hundred and six of them.)",flag:"scale"},
  {q:"Ask the vendor's support for the list of affected organisations and accounts.",a:"(They will not give it to you. The published guidance is to identify the affected organisations ourselves and revoke our own credentials, rather than wait for the vendor to tell us.)",flag:"selfhelp"},
  {q:"Tell the customer we are investigating and that they should rotate any credentials they gave the add-in.",a:"(That is the right advice and the right tone. It should also go to the other four hundred and five organisations, and it does not, because it stops at this one customer.)",flag:"onereply"},
  {q:"Revoke our API keys for the add-in and rotate the credentials we gave it.",a:"(You revoke them. That stops the add-in using our keys, and it also erases the record of what was used with them while they were live.)",flag:"rotated"}],
 notes:[
  {t:"HR business partner reported a customer receiving a carbon copy of their own data at an address we do not recognise, with no matching send in our mail system. The date and the address were captured from the customer. The system in use on that date was a third-party sales chat add-in granted access to mail and the CRM on 3 August; our vendor's published alert states over 700 organisations were potentially affected, and we have 406 of them. I made no changes to our own credentials and did not send a reply to a single customer. Reassigning to Security Operations to lead the response, to revoke our own API keys, and to the DPO, and asking the account managers to identify their affected customers and notify them from a clean channel.",good:true},
  {t:"Told the customer we are investigating and asked them to rotate their credentials.",why:"Right for that customer and incomplete for the other four hundred and five. The vendor's guidance is that you identify your own affected organisations rather than wait to be told, and that is what turns this from a complaint into a response."},
  {t:"Contacted the vendor and asked them to confirm which of our accounts were affected.",why:"The vendor is a victim too, and the published guidance is that organisations must identify their own exposure and revoke their own credentials. Waiting for a list that may never arrive is how four hundred organisations stay exposed for a month."},
  {t:"Revoked our API keys for the add-in and closed it.",why:"Revoking our keys limits further access, but it destroys our own visibility into what was used while the key was live, and it does nothing for the customers."},
  {t:"Told the customer it was the vendor's fault and there was nothing we could do.",why:"It is partly the vendor's fault and it is entirely our problem. Our keys, our customer list and our notification obligation are all ours, and the published guidance puts the lead with the organisations."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.bcc&&f.vendor){ver=30;L.push("You established what the customer actually received, when, and which system was holding their data.")}
  else if(f.bcc||f.vendor){ver=20;L.push("You had the address or the vendor. Both are needed before you can name the cause.")}
  else{ver=7;L.push("You started from our own mail system, which by definition does not contain mail sent by somebody else.")}
  if(!f.rotated&&!f.onereply){pres=25;L.push("Nothing was revoked and no notification went out from a channel under control. The exposure map is still accurate.")}
  else if(f.rotated&&!f.onereply){pres=6;L.push("You revoked the credentials before capturing what was used with them, and the notification stopped at one customer.")}
  else{pres=13;L.push("You warned this customer, which was right, and stopped there. Four hundred and five other organisations were never told.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations and the DPO. Four hundred and six organisations are affected and the lead belongs to us.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 can revoke the keys, but a four-hundred-organisation notification needs the incident team and the DPO.")}
  else{esc=0;L.push("You closed it after answering one customer, and four hundred and five organisations were never told.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 10015: the code on the call, in a hurry ----- */
{id:10015,title:"IT called me and asked for the code they just sent me",npc:null,from:"Jamal Brown",dept:"Operations",dept2:"",desk:"O-06",priority:"Normal",via:"phone",arrive:0,callerId:"(703) 555-0103",
 src:INCIDENT_SRC.cisa_scattered,
 opening:"Someone from IT rang me, said there was a problem with my account, sent me a code on my phone and asked me to read it back to them. It felt off but I read it anyway before I rang you. Sorry.",
 dialog:[
  {q:"Ask him to describe exactly what happened, in order.",a:"They said my mailbox was full and needed verifying. Then a code arrived on my phone. They said it was their own login and I had to confirm it was me. I read it out. Then they said thanks and hung up.",flag:"read"},
  {q:"Ask whether he called that number back, and what he heard.",a:"I called the number back after, and it was IT's general number. They said nobody called me. Well, they said nobody had called to ask for a code.",flag:"callback"},
  {q:"Check the sign-in log for the account and look at what happened in the last few minutes.",a:"(A sign-in succeeded three minutes after the code was read out, from an address in another country, and a new inbox rule was created at the same moment.)",flag:"logs"},
  {q:"Ask what our procedure says about reading out a one-time code to anyone.",a:"(The procedure is blunt: a code is read to nobody. Not to IT, not to a colleague, not to a manager. It says a request for a code is an incident until proven otherwise, and it says the caller's number must be verified in the directory before any action is taken.)",flag:"policy"},
  {q:"Look at the inbox rule that was created.",a:"(It marks mail from the IT address as read, so the warning mail never shows up in the user's inbox.)",flag:"rule"},
  {q:"Reset the password and have him change it on his phone.",a:"(You reset it, which helps. The rule is still there and the session is still live, so the attacker is not locked out, and the next warning will still be hidden from him.)",flag:"reset"},
  {q:"Tell him it is fine, this happens, no need to report it.",a:"(You reassure him. He does not report it, the rule survives, and the account that was read out to a stranger stays in somebody else's hands.)",flag:"dismissed"}],
 notes:[
  {t:"Caller reported that someone telephoned him, said they were from IT, sent him a one-time code and asked him to read it back. He called the number back and IT confirmed no such call was made. The sign-in log shows a successful authentication from an unfamiliar address three minutes after the code was read out, and an inbox rule was created in the same moment that marks IT mail as read. The user's account has not been reset, the rule has not been deleted and no sessions have been revoked, so the incident team has a complete sequence to work from. Reassigning to Security Operations, and the user has been thanked for calling rather than being made to feel stupid.",good:true},
  {t:"Reset the password and had him change it, then closed it.",why:"You secured one thing and left two open: the live session and the rule that hides IT's warnings. He will not see the next one either."},
  {t:"Reset the password, deleted the rule, and closed it without escalating.",why:"The remediation was real and the handover was missing. Whoever phoned him is working on more than one account."},
  {t:"Told him it was fine and not to report it.",why:"He called you, having already given away a code, which is the hardest thing a person can do at work. Telling him not to report it is how the next person in the building does not call you."},
  {t:"Captured the log, the rule and the callback result, then escalated.",why:"The callback to the directory number is the step that turns a hunch into a finding. Everything else follows from it."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.callback&&f.logs){ver=30;L.push("You called the number back and read the log, and the two together are a complete account of what happened.")}
  else if(f.callback||f.logs){ver=20;L.push("You had the callback or the log. The callback proves it was not IT, and the log proves what was done with the code.")}
  else{ver=8;L.push("You took the caller's word that it felt off and reacted to his apology rather than to the event.")}
  if(!f.reset&&!f.dismissed){pres=25;L.push("Nothing was changed. The sequence, the session and the rule are all exactly as the incident team needs to find them.")}
  else{pres=6;L.push("You changed something without capturing it, or you closed it and left the session and the rule live.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. Reading a one-time code to a caller is one of the five documented ways this actor group gets in.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 can revoke the session, but the pattern across other accounts needs the incident team.")}
  else{esc=0;L.push("You closed it alone. The next account they try is somebody else's.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 10016: an ordinary printer ticket ----- */
{id:10016,title:"The label printer in the shipping bay prints blank labels",npc:null,from:"Diego Morales",dept:"Operations",dept2:"",desk:"O-04",priority:"Low",via:"phone",arrive:0,callerId:"(703) 555-0101",
 src:INCIDENT_SRC.everyday,
 opening:"The label printer in the shipping bay is printing blank labels. It has been doing it since this morning. We have a courier collection at four and we cannot print anything.",
 dialog:[
  {q:"Ask what it printed before, and whether anything changed.",a:"It was fine yesterday. The only change is that we moved it onto a different network point on Friday, because the port by the old dock was dead.",flag:"network"},
  {q:"Ask whether the printer is showing an address on the network, or whether the host can see it.",a:"(The host can see it, but it is on the shipping VLAN now, not the office one. It has a new address and a different name on the network.)",flag:"vlan"},
  {q:"Check whether the printer has a reserved address on the office network.",a:"(It had one, on the old office VLAN. The reservation was never moved. The printer got a different address on the shipping VLAN and the queue is still looking for the old one.)",flag:"reservation"},
  {q:"Ask our procedure for a device that moved to a new network point.",a:"(The procedure says a device that changes network gets its reservation moved at the same time, and it says the reservation is what the print queue points at.)",flag:"policy"},
  {q:"Print a test page from the queue.",a:"(The job sends, travels, and produces nothing. It is going to an address that no longer belongs to the printer.)",flag:"test"}],
 notes:[
  {t:"Operations supervisor reported that a shipping-bay label printer prints blank labels since the device was moved to a different network point on Friday. The printer was assigned a new address on the shipping VLAN, and the print queue still points at the old reservation on the office VLAN. No changes were made by me. The reservation record needs to be updated by whoever owns network configuration. Reassigned to the network team, as this is a configuration record rather than a device fault.",good:true},
  {t:"Reinstalled the printer drivers on the host and re-created the print queue.",why:"The queue is not broken. It is correct, and it points at an address that has belonged to a different device since Friday."},
  {t:"Moved the printer back to the port it was on.",why:"That fixes it today and puts a shipping-bay printer on a dead office port, which is not what anyone wanted."},
  {t:"Checked the reservation, found the mismatch, and moved the reservation.",why:"Right diagnosis and right action. If the queue points at the reservation, then moving the reservation is the fix."},
  {t:"Replaced the printer with a spare from the store and closed it.",why:"That works and it hides a configuration record that will cause it again at the next move."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.reservation&&f.policy){ver=30;L.push("You found the reservation mismatch and the procedure that says the reservation is what the queue points at.")}
  else if(f.reservation||f.policy){ver=20;L.push("You had the mismatch or the rule. The mismatch alone is enough to route it.")}
  else{ver=10;L.push("You started on the host, which is where the symptom appears, rather than on the address the queue points at.")}
  if(!f.test){pres=25;L.push("Nothing was changed. The queue and the reservation are still as they are, and the network team can see the mismatch.")}
  else{pres=18;L.push("You ran a test page, which is harmless and worth doing. The configuration itself is still untouched, which is the right outcome for a ticket that belongs to the network team.")}
  if(o==="tier2"){esc=20;L.push("Reassigned to the network team. This is a configuration record and it belongs to whoever owns network configuration.")}
  else if(o==="security"){esc=12;L.push("Escalated to security, which is more than this needs. There is no indication of anything malicious here.")}
  else{esc=5;L.push("You closed it yourself. The reservation record is still pointing at the wrong place.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 10017: the badge that does not match the face ----- */
{id:10017,title:"Security guard says my badge is not mine and I am not on the visitor list",npc:null,from:"Amara Diallo",dept:"Operations",dept2:"",desk:"O-10",priority:"Normal",via:"phone",arrive:0,callerId:"(703) 555-0108",
 src:INCIDENT_SRC.cisa_scattered,
 opening:"The security guard at the loading bay will not let me in. He says the badge I am holding is not registered to me, and that I am not on the visitor list. I have worked here for two years.",
 dialog:[
  {q:"Ask her to read the name on the badge and the badge number.",a:"It says Amara Diallo, and the number is 4417. I have carried this badge since I started.",flag:"badge"},
  {q:"Look the badge number up in the badge system.",a:"(4417 is registered to Amara Diallo, and it is active, and it was last read at the south entrance at 07:52 this morning. The card is hers.)",flag:"records"},
  {q:"Ask what the guard saw when he read it.",a:"She says the reader said the badge was not valid and that the photo on it was of somebody else. That is not me.",flag:"reader"},
  {q:"Ask the guard to read the badge again with the photo covered, and to check the card's status rather than the photo.",a:"(He covers the photo. The badge reads valid. The photo on the physical card is of somebody else.)",flag:"photo"},
  {q:"Ask how she got the badge and when she last saw it on her own lanyard.",a:"She had it on Friday. She sent it to her cousin in another state on Saturday and got it back on Monday by post. She did not open the envelope.",flag:"custody"},
  {q:"Check the door log for the south entrance for the last week.",a:"(There is no read for her badge anywhere since Friday afternoon. The card in the reader is a different card that was cloned, and it has been opening that door since Monday.)",flag:"doorlog"},
  {q:"Deactivate her badge and issue a new one.",a:"(You do that. Her access stops, and the cloned card in that reader keeps working until somebody notices it is not hers.)",flag:"deactivated"}],
 notes:[
  {t:"Shipping clerk reported that a security guard would not admit her at the loading bay because the badge reader rejected the card and the photo on it was of another person. The badge number is registered to her and active; covering the photo makes the reader accept it, so the card is hers and the photo was replaced. She states she posted the badge to a relative out of state over the weekend and received it back without opening the envelope. The door log shows no reads of her badge since Friday, and a card that is not hers has been opening that door since Monday. I made no changes. The badge should stay active and the cloned card should stay in that reader until Security Operations has captured it. Reassigning to Security Operations, and to the badge office to hold a replacement rather than issue one.",good:true},
  {t:"Deactivated the badge and issued a new one.",why:"You fixed the symptom and left the problem. The card that is actually being used at that door is still working, and by deactivating hers you have thrown away the only link between the two."},
  {t:"Checked the badge records, confirmed it was hers, and told the guard to let her in.",why:"The records are right about ownership and wrong about the badge being in her hands. The cloned card has been in that reader since Monday."},
  {t:"Checked the door log, found the clone, and escalated to Security Operations with the badge left active.",why:"That is the correct answer. The badge is evidence and it should stay where the attacker expects it to be."},
  {t:"Told her it was a broken reader and moved on.",why:"The reader is not broken. It read a card that is not hers correctly, and the card that is not hers was read at the south entrance at 07:52 this morning."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.photo&&f.doorlog){ver=30;L.push("You separated the photo from the card and then read the door log, which is how you found the clone.")}
  else if(f.photo||f.doorlog){ver=20;L.push("You had one half of it. The photo explains the reader, the door log finds who used the copy.")}
  else{ver=8;L.push("You took the badge at face value from the fact that it has her name on it.")}
  if(!f.deactivated){pres=25;L.push("Nothing was deactivated. The badge and the cloned card are both still in place for the incident team to work from.")}
  else{pres=5;L.push("You deactivated the badge mid-clone. The card that is actually being used at that door still works.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations with the badge left active and the door log intact.")}
  else if(o==="tier2"){esc=10;L.push("Tier 2 can issue a replacement, but the cloned card needs the incident team.")}
  else{esc=0;L.push("You closed it alone, and the cloned card is still opening that door.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 10018: the shared drive and the five failures ----- */
{id:10018,title:"I am in a workshop and the screen will not accept my password",npc:null,from:"Mateo Fernandez",dept:"Human Resources",dept2:"",desk:"H-06",priority:"Normal",via:"phone",arrive:0,callerId:"(703) 555-0106",
 src:INCIDENT_SRC.mitre1110,
 opening:"I am in a training workshop and we are doing a hands-on exercise. The prompt will not take my password. It says it is incorrect. I have tried it about five times and now it says the account is locked.",
 dialog:[
  {q:"Ask what password he is using and whether he has used it anywhere else.",a:"It is the office one. I have not used it anywhere else, I am quite careful. Actually, the exercise asked us to try a common password to see what happens, and I typed that one instead by mistake.",flag:"exercise"},
  {q:"Ask where the exercise is and who is running it.",a:"In the training room on the second floor. It is run by the HR team. Wait, it is not our HR team, it is a vendor, they are running the security awareness session today.",flag:"vendor"},
  {q:"Read the sign-in log for the account and look at the failures.",a:"(There are five failures, all with that common password, in the last four minutes. They all come from the training room's network, and there are eleven other accounts with the same five failures in the same four minutes.)",flag:"logs"},
  {q:"Check what our procedure says about an account locked during a training exercise.",a:"(The procedure says a lockout during a scheduled exercise is a known false positive and is released, because the exercise tries common passwords on purpose. It also says to confirm the exercise is real and scheduled before releasing anything.)",flag:"policy"},
  {q:"Check the training room booking and the vendor's authorisation.",a:"(The room is booked. The vendor is on the approved list. The session is on the schedule and it started at ten.)",flag:"booking"},
  {q:"Unlock the account so he can get back into the exercise.",a:"(You unlock it, which is correct here, and the eleven other accounts stay locked, and the next exercise attendee has the same problem.)",flag:"unlocked"}],
 notes:[
  {t:"HR analyst reported being locked out during a scheduled security awareness exercise in the training room, run by an approved vendor. The sign-in log shows five failures using a common password in the last four minutes, and eleven other accounts with the same five failures in the same window. The room booking, the vendor's authorisation and the session schedule were confirmed before any account was released. This is the documented false-positive case for our lockout procedure, not a spray. The account was released and the remaining eleven were released with the vendor's coordinator informed so the exercise can continue.",good:true},
  {t:"Unlocked the account immediately and told him to try a different password.",why:"You released the right account without checking that the exercise was real, which is the same muscle memory that releases a real spray."},
  {t:"Treated it as a spray, refused to unlock anything, and escalated to security.",why:"Over-cautious and wrong in the other direction. Your own procedure covers this case, and eleven people are about to sit in a workshop unable to log in."},
  {t:"Checked the booking and the vendor, unlocked the account, and also asked the vendor to stop using common passwords.",why:"Right answer with one wrong recommendation. The exercise is designed to try common passwords, and if the vendor changes it, the session teaches nothing."},
  {t:"Confirmed the room booking and the vendor list and then unlocked all eleven accounts at once.",why:"Confirming first is the whole point. Once that is done, releasing eleven accounts in one go is fine and much better than eleven separate failures."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.booking&&f.policy){ver=30;L.push("You confirmed the exercise was real and scheduled before releasing the account, which is exactly what the procedure asks.")}
  else if(f.booking||f.policy){ver=21;L.push("You checked one of the two things. The booking and the procedure are both needed before you release an account.")}
  else{ver=12;L.push("You released the account on the caller's word, which is right when the cause is genuine and wrong when it is not.")}
  if(f.unlocked){pres=25;L.push("You released the account only after confirming the exercise was real and scheduled, so no evidence was destroyed and the workshop could carry on.")}
  else{pres=20;L.push("Nothing was released, so the attendee stayed locked out of a workshop he was entitled to attend.")}
  if(o==="tier2"){esc=20;L.push("Reassigned to Tier 2, which is right for an account release that needs the vendor's coordinator informed.")}
  else if(o==="security"){esc=8;L.push("Escalated to security over a scheduled exercise. That is a lot of noise for a known false positive.")}
  else{esc=10;L.push("Handled it on the desk. For a confirmed exercise with a documented exception, that is acceptable.")}
  return resIR(ver,pres,esc,L)}}];

/* =========================================================
   DAY 10 · REGISTRATION
   ========================================================= */

function day10Setup(ad){addDLs(ad);d2Groups(ad);mxInit(ad);ad.d10=ad.d10||{}}
DAY_DATES[10]="2026-10-28";
DAYS[10]={tickets:TICKETS10,waves:[],setup:day10Setup,model:"ir",
 name:"Day 10: Identity and Access Attacks",
 desc:"8 tickets drawn from 18: a broken phone and a request to redirect the verification codes, a storm of sign-in prompts, an authenticator to be moved to a handset that is not ours, a spray that succeeded on a shared mailbox, a session cookie stolen from a gateway, an app consent that nobody approved, a leaver who still has access, and two ordinary tickets so the day is not only an attack. Scored on verify, preserve and escalate."};
POOLS[10]={always:[10001,10002,10010],count:8,openers:[10001,10002,10010],req:{}};

WAVE_NAMES[10]=["Someone rings","Something is not adding up","The account is not yours","What we found"];
WAVE_STARTS[10]=[0,90,180,270];

function introScript10(){const M="Mike Troy";return[
  {t:"card",title:"DAY 10",sub:"Wednesday, 9:05 AM. Identity and Access Attacks.",ms:2800,at:()=>{placeAfterIntro();const m=S.npc["mike.troy"];Object.assign(m,{x:4,y:4,dir:1});P.dir=0}},
  {t:"say",spk:M,text:"Every attack we have done so far has been about something. A payment. A file server. A customer list. Today it is about the one thing all of those need first, which is a way in."},
  {t:"say",spk:M,text:"Here is the thing about today. Every single scenario on this day started with a phone call to a desk like yours. Not a firewall. Not a zero day. A call."},
  {t:"say",spk:"Rick Alvarez",text:"There is a joint advisory, CISA with the FBI and four other agencies, about a group that calls themselves Scattered Spider. They do not exploit much. They call the help desk. They are good at it."},
  {t:"say",spk:M,text:"They defeated multi-factor authentication five different ways in that advisory. One of them is simply: ask the help desk to move your authenticator to a new phone."},
  {t:"say",spk:M,text:"So today the control is not a password and it is not a code. The control is knowing who you are talking to, on a channel you chose, before you change anything."},
  {t:"say",spk:M,text:"Three rules. Verify on a channel the caller did not pick. Capture before you change, because the trail is the evidence. And when it is identity, escalate to the people who own identity, not the people who fix printers."},
  {t:"say",spk:M,text:"And you will get two tickets today that are just tickets. Take them anyway. The day does not stop being an attack day because one of them is a printer."},
  {t:"fn",f:()=>{placeAfterIntro()}}]}

/* IMON addition: the incident days do not use the ordinary "fix / security"
   score. They use verify / preserve / escalate, and the model is named on the
   day so the review knows which axis to draw. */
try{if(typeof renderUI==="function")renderUI()}catch(e){}

/* =========================================================
   DAY 10 · THE PER-TICKER TABLES

   Every ticket needs a caller, a knowledge base article and a
   hint set, or the game shows an empty panel when the player
   asks for help.
   ========================================================= */

Object.assign(CALLER,{10001:"lakshmi.narayanan",10002:"tyrone.jackson",10003:"tom.reyes",10004:"elena.popescu",10005:"hannah.schmidt",10006:"grace.nwosu",10007:"ana.silva",10008:"dmitri.volkov",10009:"sofia.kowalski",10010:"carla.diaz",10011:"janet.moore",10012:"nia.okafor",10013:"samira.khan",10014:"rosalind.achebe",10015:"jamal.brown",10016:"diego.morales",10017:"amara.diallo",10018:"mateo.fernandez"});

Object.assign(KB,{
10001:{cat:"Security",sub:"MFA enrolment",title:"KB0239: A request to change the number that receives verification codes",steps:["The number that receives verification codes may only be changed to a number the employee personally holds. A family member's number is never valid, whoever consents.","Identity verification is done on a channel the caller does not choose: a call back to the number in the directory, and the manager confirming from their own desk phone.","The employee ID alone is not verification. It is a fact about the person, not proof that the person is talking.","Moving an authenticator to a new device is never started by a phone call. It needs a ticket raised from the employee's own account.","The advisory on the Scattered Spider group lists moving MFA enrolment to an attacker-controlled device as one of five ways they defeat multi-factor authentication.","Do not send a code. Do not read a code out. Do not change the enrolment. Capture the request and reassign to Security Operations."]},
10002:{cat:"Security",sub:"MFA fatigue",title:"KB0240: A flood of sign-in prompts the user did not start",steps:["An unexpected prompt is a request, not an inconvenience. Never approve one, and never approve one to make the noise stop.","The technique is MITRE ATT&CK T1621, Multi-Factor Authentication Request Generation. It has no sub-techniques; the push-bombing name belongs to T1621 itself.","Look at the sign-in log: the volume of requests, the addresses they come from, and any success among them.","An approval from the user is exactly what the attack wants. A successful sign-in with no second factor means a token was already held.","The password may or may not be the weak point. Resetting it does not end an existing session.","Capture the log, revoke sessions under the incident team's direction, and reassign to Security Operations."]},
10003:{cat:"Security",sub:"MFA enrolment",title:"KB0241: Moving an authenticator to a new device",steps:["Compare the caller ID with the directory before anything else. A mismatch is a reason to investigate, not a reason to conclude it is a new phone.","The procedure requires the request to be raised from the employee's own account, approved by the manager on the manager's own desk phone, and completed by the user in person.","A phone call can never start an authenticator move.","Read the sign-in and enrolment history for the account. Failed multi-factor attempts behind a move request are the finding.","A code proves whoever holds the device can produce it. If the attacker holds the device, they can produce the code too.","Do not re-enrol. Capture and reassign to Security Operations."]},
10004:{cat:"Security",sub:"Password spraying",title:"KB0242: An account locked out during a sign-in attack",steps:["Count the failures and count the addresses. One password across many accounts from many places is a spray, not a user who mistyped.","The technique is MITRE ATT&CK T1110.003. MITRE's own example password is Password01.","A spray only needs one account to succeed. Find the account where it worked, not the one the user called about.","A shared mailbox with a rule created shortly after a successful sign-in is a spray that landed.","Do not unlock and do not reset during a live spray. Our procedure says a lockout during a spray is investigated, not released.","Reassign to Security Operations so the spray's scope can be determined."]},
10005:{cat:"Security",sub:"SIM swapping",title:"KB0243: Verification codes arriving on a number that is not the user's",steps:["Check the carrier account: the current number, the change history, call forwarding, and simultaneous ring.","The FBI told carriers to disable or block SIM card changes, call forwarding and simultaneous ring on employee equipment. These settings are how the codes keep arriving.","A recovery number that does not match the carrier record is a compromise, not a stale configuration.","Read the sign-in log from the date of the number change. A sign-in minutes after a number change is the finding.","Do not change the recovery number while the old one is live. It is the evidence, and the carrier's side must be fixed first.","Reassign to Security Operations and the carrier's fraud team, and tell the account holder to disable forwarding today."]},
10006:{cat:"Security",sub:"Session hijack",title:"KB0244: A stolen session cookie on the VPN gateway",steps:["CVE-2023-4966, Citrix Bleed, returned appliance memory from a crafted request, and that memory can contain a live NetScaler session cookie.","The stolen cookie works without the username, the password and the second factor. Mandiant's wording: without knowledge of the username, password, or access to a multi-factor authentication token or device.","Patching the appliance stops new leaks. It does not invalidate sessions that were already stolen. Sessions must be terminated explicitly.","The session log shows when the cookie was served and from where. Read it before you change anything.","Do not reset the password as the primary action. The attack did not use the password, and the reset destroys the correlation.","Reassign to Security Operations so the appliance history can be reviewed."]},
10007:{cat:"Security",sub:"Consent phishing",title:"KB0245: The user approved an application and now it can read their mail",steps:["Consent phishing grants an attacker access to data without an account in the organisation. Microsoft's words: normal remediation steps such as resetting passwords or requiring MFA aren't effective, because the apps are external to the organisation.","Read the tenant audit log for consent grants: what was granted, to whom, by which browser, and when.","An unverified publisher and a tenant nobody in IT recognises is the pattern. Look also at the sign-in log for the country of the consent and any sign-in with no second factor.","Removal is a security action. It is done against the tenant by Security Operations, not by the user from their own connected-apps list.","Do not reset the password and call it fixed. Reassign to Security Operations with the application id and the tenant id."]},
10008:{cat:"Security",sub:"Device code phishing",title:"KB0246: The user entered a code on a page that looked like the sign-in portal",steps:["Device code phishing abuses the OAuth device authorization grant. The user approves a code on a real page and hands over tokens, after MFA.","It differs from consent phishing in that there is no app registration, no consent screen and no credential theft. It is the user's own approval of a code.","Filter the sign-in log on authentication protocol. Device code sign-ins leave no password entry and no push approval behind.","Our procedure says the device code flow is high risk and should be blocked where possible. Check whether a conditional access policy still permits it.","A password reset does not address it. Revoke the sessions and remove the tenant-side sign-ins.","Reassign to Security Operations and close the conditional access exception."]},
10009:{cat:"Security",sub:"Account takeover",title:"KB0247: An impossible-travel alert on a user's account",steps:["Impossible travel compares two sign-ins and flags them when the elapsed time is shorter than travel between the two locations allows. In practice the threshold is about 1,000 km/h.","It is a contributing signal, not a verdict. VPNs, proxies and mobile network handovers produce genuine false positives.","Read both sign-ins: the device name, the address, and whether a second factor was used. No second factor means a token was already held.","Check the session list and the application consents. A consent granted days earlier is often the route in.","Do not remove the consent yourself. Capture it and reassign to Security Operations."]},
10010:{cat:"Security",sub:"Offboarding",title:"KB0248: A leaver's account still has access",steps:["CISA AA24-046A describes exactly this: a former employee's still-active account used for reconnaissance against a state government. Their words: threat actors commonly leverage valid accounts, including accounts of former employees that have not been properly removed from the Active Directory.","A disabled account can still hold groups, refresh tokens, sessions and application consents. Enabled is not the same as clean.","Our process says IT closes the account within one hour of the separation notification. Find the notification date and the disable date.","Check the sign-in log for a leaver. Any sign-in after the departure date is an incident, not a configuration issue.","Do not disable the account during the intrusion. It destroys the evidence and tells the intruder the window closed.","Reassign to Security Operations and to HR to close the process gap."]},
10011:{cat:"Security",sub:"Offboarding",title:"KB0249: A leaver's mailbox has an auto-forward rule",steps:["A server-side forwarding rule needs no sign-in and produces no alert. That is why it can run for months unnoticed.","Read the rule before you touch it: what it forwards, where it to, and when it was created. Then check the mailbox audit log for what was actually delivered.","A rule created days after a leaver's departure, and two or three rules created in the same window, are one event.","Every leaver mailbox is checked for rules, not only the one HR mentioned.","Do not delete the rule from the desk. Capture it and reassign to Security Operations and the DPO, because data has left the organisation."]},
10012:{cat:"Security",sub:"Third-party access",title:"KB0250: A shared mailbox sent mail nobody sent",steps:["Filter the sign-in log on authentication protocol. A device code sign-in leaves no password and no push behind.","An application consent for mail access granted the day before is the usual route.","The mail-flow log shows what left the mailbox, with recipients and attachments. That list is what the customers need.","Never send a retraction from the compromised mailbox, and never notify customers from it either.","Do not reset the mailbox password as the primary action. The attack did not use the password.","Reassign to Security Operations, and have account managers call the recipients on numbers they already hold."]},
10013:{cat:"Security",sub:"Service credentials",title:"KB0251: A service account credential was found in a public repository",steps:["Read the account's effective permissions from the directory, not from the policy document. The gap between the two is usually the whole incident.","Read the authentication history for that account and establish how many hosts it reached.","Service accounts cannot answer a prompt, so they have no second factor. Treat them as standing credentials.","Our procedure is to capture the authentication history first, then rotate. Rotation changes the artefact you would have traced.","Reassign to Security Operations for the scope assessment and the credential rotation."]},
10014:{cat:"Security",sub:"Third-party access",title:"KB0252: A customer received a copy of their own data at an address we do not know",steps:["A carbon copy, not a forward. The sending system is a third-party add-in, not our mail system, so our mail system will not contain it.","Establish the add-in, the date it was granted access, and what it can reach. It holds API access to mail and the CRM.","Treat the data of every connected system as compromised, and revoke our own API keys. Assume the third party's own credentials were taken.","Do not wait for the vendor to tell us which organisations were affected. Identify our own affected organisations and notify them.","We lead the response, not the vendor. Reassign to Security Operations and the DPO, and use account managers on channels the attacker does not control."]},
10015:{cat:"Security",sub:"Social engineering",title:"KB0253: Somebody from IT asked me to read out a one-time code",steps:["A code is read out to nobody. Not to IT, not to a manager, not to a colleague. If a code is requested, it is an incident until proven otherwise.","Verify the caller's number in the directory before doing anything. In this case the number belonged to somebody else entirely.","The sign-in log will show a success minutes after the code was read out, and an inbox rule created at the same moment to mark the warnings as read.","The rule that hides IT's warnings is part of the attack, not a separate nuisance.","Capture the log and the rule, do not delete or reset before Security Operations has looked, and reassign to Security Operations. Thank the user for reporting it."]},
10016:{cat:"Hardware",sub:"Printing",title:"KB0254: A device moved to a different network point and stopped working",steps:["A print queue points at a reserved address. If the device moved networks, the reservation moves with it.","Check whether the host can see the device and at what address, and compare that with the reservation.","Our procedure is that a device changing network gets its reservation updated at the same time.","This belongs to the network team, because it is a configuration record. Do not reinstall the queue or replace the device.","Confirm the address and the reservation, then reassign."]},
10017:{cat:"Security",sub:"Physical access",title:"KB0255: The badge reader says the badge is not valid",steps:["Read the badge number in the badge system and check its state and its last read.","Read the badge with the photo covered. If it then reads valid, the card is genuine and the photo has been replaced.","Ask how the badge left the employee's possession and when they last had it in hand. A badge posted away and returned unopened is a cloned card waiting to happen.","The door log shows which card has actually been opening that door, and it is often not the badge that was presented.","Do not deactivate the badge during the investigation. Leave it live and reassign to Security Operations, so the cloned card can be captured in the reader."]},
10018:{cat:"Account",sub:"Lockout",title:"KB0256: An account locked out during a scheduled security exercise",steps:["Our procedure has a documented exception: a lockout during a scheduled exercise that deliberately tries common passwords is a known false positive and is released.","Before releasing anything, confirm the exercise is real: the room booking, the vendor's authorisation, and the session schedule.","The sign-in log should show the same few failures, on many accounts, in the same short window, from the exercise room's network.","Ask the vendor's coordinator to release the remaining accounts rather than having each attendee call the desk.","Do not ask the vendor to stop using common passwords. That is the point of the exercise."]}});

Object.assign(HINTS,{
10001:{about:"The destination number must be one the employee personally holds. A family member's number is never valid, whoever consents.",hints:["Read the directory for the line extension and compare it with the number in the request.","Find our procedure for changing the number that receives verification codes. It asks for two independent things.","Do not send a code and do not change the enrolment. Reassign to Security Operations."],guide:"basics"},
10002:{about:"An unexpected prompt is a request, not an inconvenience. Never approve one, even to stop the noise.",hints:["Read the sign-in log: how many requests, from how many addresses, and did any of them succeed?","Find our procedure on approving an unexpected prompt. It says never.","Do not reset the password or ask the user to approve anything. Reassign to Security Operations."],guide:"basics"},
10003:{about:"The caller ID is not in the directory, no ticket exists, and the account has failed multi-factor attempts behind the request.",hints:["Compare the caller ID with the directory for the named employee.","Check the account's sign-in and enrolment history for failures behind the request.","Do not re-enrol the authenticator. Reassign to Security Operations."],guide:"basics"},
10004:{about:"47 failures from 6 addresses is not a user who mistyped. Count both, and find the account where it worked.",hints:["Read the log and count the failures and the distinct addresses.","Search the log for a successful sign-in with the same password on another account, and look for a rule created after it.","Do not unlock or reset during a live spray. Reassign to Security Operations."],guide:"basics"},
10005:{about:"The carrier account is where the answer is: the number history, call forwarding and simultaneous ring.",hints:["Ask her to check the carrier account: current number, change date, forwarding and simultaneous ring.","Read the sign-in log from the date of the number change.","Do not change the recovery number. Reassign to Security Operations and the carrier fraud team."],guide:"basics"},
10006:{about:"The notice was right about the session and wrong about the password. Read what it actually says.",hints:["Look up what the notice says about patching and about existing sessions.","Read the gateway session log for the days before the patch.","Do not reset the password as the primary action. Reassign to Security Operations."],guide:"basics"},
10007:{about:"Microsoft says outright that a password reset does not work against consent phishing, because the app is external.",hints:["Read the tenant audit log for consent grants and the sign-in log for that time.","Check the application's publisher and whether IT recognises the tenant.","Do not reset the password and do not have the user revoke it herself. Reassign to Security Operations."],guide:"basics"},
10008:{about:"Filter the sign-in log on authentication protocol. A device code sign-in leaves nothing else behind.",hints:["Read the sign-in log and filter on authentication protocol for that day.","Check whether any conditional access policy still permits the device code flow.","Do not reset the password and do not alter the sign-in history. Reassign to Security Operations."],guide:"basics"},
10009:{about:"Two sign-ins, eleven minutes apart, and one of them has no second factor. That means a token was already held.",hints:["Read both sign-ins: device, address, second factor.","Check the session list and the application consents on the account.","Do not remove the consent yourself. Reassign to Security Operations."],guide:"basics"},
10010:{about:"Disabled is not clean. A leaver can still hold groups, tokens, sessions and consents.",hints:["Look up the account and check its groups as well as its enabled state.","Read the sign-in log for the last 30 days for that account.","Do not disable it during the intrusion. Reassign to Security Operations and to HR."],guide:"basics"},
10011:{about:"A server-side rule needs no sign-in and no alert. That is why it can run for months.",hints:["Read the rule: what it forwards, where to, and when it was created.","Check the other leaver mailboxes for rules to the same address, and the audit log for what was delivered.","Do not delete the rule. Reassign to Security Operations and the DPO."],guide:"basics"},
10012:{about:"Filter the sign-in log on authentication protocol, and read the mail-flow log for what actually left.",hints:["Read the sign-in log filtered on protocol, and the consent records for the mailbox.","Read the mail-flow log for outbound messages with attachments.","Do not send a retraction from the compromised mailbox and do not reset the password. Reassign to Security Operations."],guide:"basics"},
10013:{about:"Read the account's effective permissions, not the policy document. The gap is the incident.",hints:["Read the directory for the account's actual rights.","Read the authentication history for that account across the estate.","Do not rotate the credential before the history is captured. Reassign to Security Operations."],guide:"basics"},
10014:{about:"It is a carbon copy, so it did not come from our mail system. Find the add-in that sent it.",hints:["Ask the customer for the exact address and date, and ask what they were running on that date.","Look up the vendor's published guidance on which organisations were affected.","Do not wait for the vendor's list. Identify our own affected organisations and notify them. Reassign to Security Operations and the DPO."],guide:"basics"},
10015:{about:"A code is read out to nobody. Verify the caller's number in the directory before anything else.",hints:["Call the number back and ask whether they rang him.","Read the sign-in log and look for the rule that hides IT's warnings.","Do not reset the password or delete the rule before Security Operations has looked. Reassign to Security Operations."],guide:"basics"},
10016:{about:"The print queue points at a reserved address. The device moved; the reservation did not.",hints:["Check what address the host sees for the printer and compare it with the reservation.","Find our procedure for a device that changes network.","Reassign to the network team: this is a configuration record."],guide:"basics"},
10017:{about:"Read the badge with the photo covered. If it reads valid, the card is hers and the photo was replaced.",hints:["Look up the badge number and check its state and its last read.","Ask how the badge left her hands over the weekend, and read the door log.","Do not deactivate the badge. Reassign to Security Operations."],guide:"basics"},
10018:{about:"There is a documented exception for a scheduled exercise. Confirm the booking and the vendor first, then release.",hints:["Check the room booking, the vendor's authorisation and the session schedule.","Read the log and count how many accounts show the same failures in the same window.","Release the accounts via the vendor's coordinator. Do not ask them to stop using common passwords."],guide:"basics"}});
