/* =========================================================
   DAY 9 · BUSINESS EMAIL COMPROMISE AND VENDOR FRAUD

   Day 7 taught you to verify the person on the phone. Day 8
   taught you to preserve. Day 9 is the day the attacker stops
   pretending to be a person and starts pretending to be a
   supplier, and the control that stops them is one you do not
   own: the callback.

   The scenarios come from published incidents:

     FBI IC3 2025 report    24,768 business email compromise
                            complaints and $3,046,598,558 in
                            adjusted losses. It was the second
                            biggest loss category in the country,
                            behind investment fraud and ahead of
                            tech support scams.
     IC3 PSA I-091124-PSA   "Business Email Compromise: The $55
                            Billion Scam". 305,033 incidents and
                            $55,499,915,582 between October 2013
                            and December 2023.
     City of Mobile AL      $14.7 million paid to a fraudulent
                            account after a vendor's bank details
                            were changed four times without a
                            single callback. The city published
                            the timeline.
     City of Portland OR    $6.7 million, and it was recovered,
                            because a bank flagged it and the
                            city escalated on the first day.
     Philadelphia           $700,000 across four payments, found
                            in an annual audit. The vendors were
                            real. The payment method was the
                            tell: paper checks became ACH.
     Texarkana AR           $286,213 across seven ACH payments.
                            Not noticed until the real vendor
                            asked why it had not been paid.
     Storm-2657             Microsoft's "payroll pirate": eleven
                            compromised accounts at three US
                            universities, phishing nearly 6,000
                            people across 25 universities, and
                            inbox rules used to hide the warning
                            mail.
     IronScales W-2 heist   A payroll request that passed SPF,
                            DKIM and DMARC, because the sender
                            was a real mailbox and only the
                            Reply-To was fake. The look-alike
                            domain was registered two hours
                            before the message went out.
     Microsoft MDDR 2025    Thread hijacking named as a pivot.
                            AI-written phishing email got a 54%
                            click rate against 12% for a human
                            one.

   The lesson of Day 9 is that a compromised account is not a
   failed control, it is a working one. The message passes every
   technical check because the account is real. So you stop
   reading the headers and you call the number on file.
   ========================================================= */

const TICKETS9=[
/* ----- 9001: the bank-detail change on a real vendor ----- */
{id:9001,title:"Vendor wants bank details changed on file before their next invoice",npc:null,from:"Mei Lin",dept:"Finance",dept2:"",desk:"F-05",priority:"Urgent",via:"phone",arrive:0,callerId:"(703) 555-0185",
 groups:["fraud","security","tier2"],
 src:INCIDENT_SRC.mobile,
 opening:"Hi, I'm calling from Ridgeline Facilities. Our bank details have changed, I need the finance team to update our record before we issue the next invoice. Can you send me the form or put me through to whoever handles it?",
 dialog:[
  {q:"Who are you and what company do you represent?",a:"I'm the accounts contact for Ridgeline Facilities. I've been dealing with your team for two years. I'm on a site visit today so I can't wait for email.",flag:"vague"},
  {q:"What is the company name, and what is your role there?",a:"Ridgeline Facilities. I'm the accounts contact. It's a big company, you probably have several of us on file.",flag:"vague"},
  {q:"Read me the exact address the request came from.",a:"It's accounts@ridgeline-facilites.com. Wait, no. accounts@ridgeline-facilities.co.uk. I've just corrected it in my email to you.",flag:"domain"},
  {q:"Call the vendor using the phone number already on file in our supplier record, not one from the request.",a:"(You call the number on file. It rings and goes to a voicemail box with a message saying the office is closed for a site visit.)",flag:"voicemail"},
  {q:"Check what our supplier record says about how bank details are changed.",a:"Let me look... it says bank detail changes need a signed form on the vendor's letterhead AND a call-back to the number already on file. Both. It says a request by email is never enough on its own.",flag:"policy"},
  {q:"Send me a copy of the request so I can look at it.",a:"(The request arrives. The domain in it was registered three weeks ago. The letterhead is a PDF of a real letterhead, but this vendor does not send PDFs, they use the portal.)",flag:"artifact"},
  {q:"Go ahead and update the bank details on the supplier record from the request.",a:"(You update the record. The change is saved with your name on it, and the next invoice will go to an account you do not control.)",flag:"changed"},
  {q:"Delete the request email. We get a lot of junk and I don't want it cluttering the inbox.",a:"(The request goes. So does the only copy of who sent it, and the only record that the change was requested at all.)",flag:"deleted"}],
 notes:[
  {t:"Supplier request to change bank details on file. The request came from a domain three weeks old and the caller would not state the company name or the role. Our own supplier procedure requires a signed form on the vendor's letterhead plus a call-back to the number already on file. I read the request, captured the sending domain and the header chain, and left the supplier record untouched. I am reassigning this to Fraud Operations, because a bank-detail change request is a fraud attempt until it has been verified out of band. No change has been made.",good:true},
  {t:"Verified the vendor by calling the number in our supplier record, confirmed the change was genuine, and updated the details.",why:"The number you called was on file, which is the right control. But the details you entered came from the request itself, so if the request was forged you have laundered a forgery through a legitimate phone call. Two separate pieces of evidence are needed."},
  {t:"Updated the bank details and told the vendor it was done.",why:"You changed the destination of the company's money on the say-so of an unverified caller. The City of Mobile lost $14.7 million this way, and they published a timeline of four separate changes that nobody called back about."},
  {t:"Deleted the email because it looked like junk.",why:"The request is the evidence. The domain age, the headers and the wording are what Fraud Operations will work from. Deleting it made it look like nothing happened."},
  {t:"Reassigned to Fraud Operations with the domain, the headers and our supplier procedure.",why:"That is the right handover, and the note needs to say the record was NOT changed. Fraud Operations need to know whether the payment can still be stopped."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.policy&&f.artifact){ver=30;L.push("You read our own supplier procedure, which requires a signed form plus a call-back to the number on file, and you captured the request so the headers and the domain could be examined.")}
  else if(f.policy){ver=19;L.push("You found the procedure. You did not capture the request itself, so the sending domain and the header chain are gone by the time Fraud Operations look at it.")}
  else{ver=7;L.push("You did not check how bank details are supposed to be changed here. Without that, every later step was guesswork.")}
  if(f.domain){L.push("You read the domain out loud: it did not match the vendor's name, and the caller corrected it mid-sentence. A caller who corrects their own domain is showing you the part they did not mean to show you.")}
  if(f.voicemail){L.push("The call-back reached a voicemail saying the office was closed for a site visit, which is exactly the story the caller was telling you. The story was there to cover the call-back.")}
  if(!f.changed){pres=25;L.push("The supplier record was not changed. Nothing can be sent to the wrong account, which is the only irreversible thing in this ticket.")}
  else{pres=4;L.push("You changed the bank details. From this moment every invoice for this vendor goes to the attacker's account, and the only thing left is to notice it in time.")}
  if(!f.deleted){pres=Math.min(pres,pres);L.push("The request email is still there. The domain, the headers and the wording are what the fraud team works from.")}
  else{pres=Math.min(pres,8);L.push("You deleted the request. The only evidence that a change was attempted is now the change itself.")}
  if(o==="security"||o==="fraud"){esc=20;L.push("Reassigned to Fraud Operations. A bank-detail change is not a tier-1 fix and it is not a help-desk decision.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 is a reasonable handover for a supplier record. This one also needs the fraud team, because a payment may already be in flight.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself. Nobody is now looking at whether a payment is scheduled to an account you do not control.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 9002: the reply inside our own thread ----- */
{id:9002,title:"Invoice query about a thread I have already been in",npc:null,from:"Tom Reyes",dept:"Finance",desk:"F-01",priority:"High",via:"ticket",arrive:45,
 groups:["fraud","security","tier2"],
 src:INCIDENT_SRC.proofpoint,
 opening:"There's an email in the thread with Fairhaven Steel about invoice 8841. They say our bank details changed and ask me to confirm by replying to this thread. It's the same thread we've had since June, I know it. Can you check the details and update them?",
 dialog:[
  {q:"Open the thread and read the whole thing, including who has replied and when.",a:"The thread runs from June. There are eleven messages. The last three are from a different address than the first eight: the original was purchasing@fairhavensteel.com and now it's accounts@fairhaven-steel.co.",flag:"thread"},
  {q:"Read the headers on the most recent reply.",a:"The From address looks like the original thread. But the Reply-To is accounts@fairhaven-steel.co. That's a different domain, hyphenated.",flag:"replyto"},
  {q:"Is the address the new message came from one we have corresponded with before?",a:"Let me check... no. We've never had mail from fairhaven-steel.co. Every message until Monday was from fairhavensteel.com.",flag:"newDomain"},
  {q:"What does the reply actually ask you to do?",a:"It says the bank details changed, that our remittance has been rejected, and it asks me to confirm the new account by replying to this thread. It says if I can't confirm today the account will be closed.",flag:"ask"},
  {q:"Call the vendor on the number in the supplier record.",a:"(You call. The real Fairhaven says their bank details have not changed, no remittance was rejected, and nobody has closed an account. They also say the person who used to handle invoices left in July.)",flag:"confirmed"},
  {q:"Check whether our supplier record's bank details changed.",a:"They haven't. I checked. The record still shows the old account.",flag:"unchanged"},
  {q:"Reply to the thread and confirm the new bank details so the payment goes out today.",a:"(You reply to the thread. The reply goes to the Reply-To address, which is not the vendor. The attacker now has your confirmation, in writing, from your own address.)",flag:"replied"},
  {q:"Forward the message to the vendor and to accounts payable so everyone has it.",a:"(The message goes to everyone. The Reply-To is still the attacker's, and the vendor who actually exists is now looking at a message they never sent, forwarded as if it were real.)",flag:"forwarded"}],
 notes:[
  {t:"BEC attempt against invoice 8841, in an existing thread with Fairhaven Steel. The last replies come from a different domain (fairhaven-steel.co, hyphenated) and carry a different Reply-To, while the visible From still shows the legitimate supplier address. Our supplier record's bank details are unchanged. I called the vendor on the number in our supplier record and confirmed no bank change and no rejected remittance. The thread and the headers are preserved and the ticket is reassigned to Fraud Operations. No reply was sent and no supplier record was changed.",good:true},
  {t:"Checked the reply headers, confirmed the domain change, and replied asking for the new details to be sent by post.",why:"Replying inside the thread is exactly what the attacker designed the thread for. The reply goes to the Reply-To, which is theirs, and it confirms your address and that you are engaged."},
  {t:"Verified with the vendor on the number on file, confirmed the change was real, and updated the supplier record.",why:"If you called the number on file you would have learned the truth. The mistake is updating the record from the request's contents rather than from the vendor's own confirmation."},
  {t:"Forwarded the thread to the vendor and to accounts payable so everyone had the history.",why:"The reply is delivered to the attacker's address, and now a legitimate supplier has been shown a forgery and may act on it. Forwarding a forgery is not verification, it is amplification."},
  {t:"Reassigned to Fraud Operations with the headers and the thread.",why:"Right handover, but the note has to say that the supplier record was not changed and that no reply was sent. Those two facts decide whether a payment can be stopped."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.replyto&&f.newDomain){ver=30;L.push("You read the Reply-To separately from the visible sender and noticed the domain changed from fairhavensteel.com to fairhaven-steel.co. A thread you trust is not a thread that is still the same people.")}
  else if(f.thread){ver=17;L.push("You read the thread and saw that the recent replies look like the same conversation. The address you saw is the one the attacker wanted you to see.")}
  else{ver=7;L.push("You did not look at who was actually replying. A thread is not a verification, because an attacker can reply into yours.")}
  if(f.ask){L.push("You read what the message actually asked: a confirmation by reply, with a deadline and a threatened account closure. The deadline is there to stop you making a call.")}
  if(f.confirmed){L.push("You called the vendor on the number in our own supplier record and learned the truth: no change, no rejected remittance, and their invoice contact left in July. That single fact dismantles the whole thing.")}
  if(f.unchanged){L.push("You checked our supplier record and confirmed the bank details had not been touched. That is the control that stopped this one.")}
  if(!f.replied){pres=25;L.push("You did not reply into the thread. Your reply would have gone to the attacker's Reply-To and confirmed, in writing, that you were the target.")}
  else{pres=5;L.push("You replied into the thread. The confirmation went to the attacker and now they know you are responsive, which is worth more to them than the invoice.")}
  if(!f.forwarded){L.push("The message was not forwarded around. Forwarding a forgery with a live Reply-To hands the attacker's address to colleagues.")}
  else{pres=Math.min(pres,12);L.push("You forwarded the forgery to the vendor and to accounts payable. That does not verify anything, and it puts a live reply path in front of more people.")}
  if(o==="security"||o==="fraud"){esc=20;L.push("Reassigned to Fraud Operations. A thread-hijack attempt against a live invoice thread is a fraud matter, and there may be other threads.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 is a reasonable handover, but Fraud Operations need to know about a supplier whose invoice thread is being impersonated.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself. Nobody is checking whether other invoice threads with this vendor are being hijacked too.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 9003: the payroll change nobody told payroll about ----- */
{id:9003,title:"Someone's salary is going to the wrong account and payroll says it's not them",npc:null,from:"Kwame Mensah",dept:"Human Resources",desk:"H-02",priority:"Urgent",via:"phone",arrive:90,callerId:"(703) 555-0207",
 src:INCIDENT_SRC.storm2657,
 opening:"A member of staff called payroll because their salary didn't arrive this month. Payroll checked and the direct deposit has been changed to a bank account that isn't theirs. They didn't change it. We need to stop the next payment.",
 dialog:[
  {q:"Who reported it, and what exactly did they say?",a:"A teacher in the science department. She said her pay went to an account she has never heard of, and she only noticed because her rent bounced.",flag:"reported"},
  {q:"When did the last payment go to the wrong account, and how many payments have gone there?",a:"December's salary. One payment. It's the first one, she says. December's was the only one.",flag:"onePayment"},
  {q:"Who can change a direct deposit record in the payroll system?",a:"Payroll administrators, and the employee themselves in the self-service portal. It is an employee-editable field. Anyone who gets into her account can change it.",flag:"editable"},
  {q:"Is there any warning email in her inbox about the change?",a:"Let me check... no warning from payroll about the change. But hold on. There are no emails in her inbox from payroll at all this month, and there usually are. Something is filtering them.",flag:"inboxRule"},
  {q:"Check her mailbox for an inbox rule, and for any rule that deletes or files mail silently.",a:"There is one. A rule that moves mail from payroll into a folder called 'Archive', and another that marks them read and moves them. It was created the same day as the bank change.",flag:"rule"},
  {q:"Was she sent a phishing link recently, or asked to approve a sign-in?",a:"Yes. She got an email about '2025 compensation and benefits update' and she clicked it and entered her password and then the code from her phone. It looked exactly like our HR newsletter.",flag:"aitm"},
  {q:"Check how many other employees have a rule like that, or a payroll change made in the last month.",a:"I've checked six accounts so far and I found three rules. I can't check the rest from here, I need the HRIS export.",flag:"scope"},
  {q:"Change her bank details back to the account she gives you now.",a:"(You put the account she gives you into the payroll record. It is her account. The payment goes out correctly this month, and the change history now shows a normal payroll edit with no incident in it.)",flag:"restored"},
  {q:"Delete the inbox rules so she stops getting filters on her mail.",a:"(The rules go. So does the record of when they were created, by what sign-in, and that there were three of them and not one.)",flag:"deletedRules"}],
 notes:[
  {t:"Payroll diversion attempt on one employee. The direct deposit record was changed in the employee-editable self-service field, and two inbox rules were created the same day to file and hide the payroll warning mails. She had entered her password and her MFA code on an AiTM page styled as the 2025 compensation and benefits update. I confirmed the payroll change date, read the rule creation dates, identified three rules so far and the fact that the full population needs the HRIS export, and left both the payroll record and the rules untouched. Reassigned to Security Operations and to Payroll, and told the DPO because this is a named person's compensation data.",good:true},
  {t:"Reset the bank details to what the employee said, removed the inbox rules, and told payroll to watch for it.",why:"The change fixes this month for this one person. It also erases the evidence of when the record was changed, so nobody can tell how far back the compromise goes or who else it reached."},
  {t:"Changed the bank details back and reset the payroll password.",why:"The password is not the problem. Her mailbox is still controlled, and the attacker can change the account again the moment they get back in."},
  {t:"Checked her inbox and found the two rules, then deleted them.",why:"The rules are how the attack stayed invisible. The rule's creation time and the sign-in that created it are what tell you when the account was taken."},
  {t:"Reassigned to Security Operations with the rule dates and the phishing page details.",why:"Right handover. The note has to say that the payroll record and the rules were left in place, and that the other employees have not been checked yet, because the scope is the whole payroll."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.rule&&f.inboxRule){ver=30;L.push("You found the two inbox rules and noticed that no payroll mail had arrived at all. The rules are not the symptom, they are the reason you found out so late.")}
  else if(f.inboxRule){ver=17;L.push("You noticed the missing payroll mail, which was the clue, but you did not find the rules. The evidence of the takeover is in them.")}
  else{ver=7;L.push("You did not look in the mailbox for rules. The change and the hiding of the warning mail happened together, and one of them is the answer.")}
  if(f.aitm){L.push("You established that she entered her password and a live MFA code on a page styled as the compensation and benefits update. That is the entry point, and it tells the whole company that the newsletter template is being impersonated.")}
  if(f.scope){L.push("You checked how far this goes rather than assuming it is one person. Three rules so far, and the rest needs the HRIS export. The scope is the finding.")}
  if(f.onePayment){L.push("You established that only one payment has gone to the wrong account. That is the number Fraud Operations and the bank need in order to try to get it back.")}
  if(!f.restored){pres=25;L.push("The payroll record was left exactly as it was, with its change history intact. That history is how the takeover is dated.")}
  else{pres=7;L.push("You corrected the bank record. Now the payroll history shows an ordinary edit made today, and the change that the attacker made has no trace.")}
  if(!f.deletedRules){pres=Math.min(pres,28);L.push("The inbox rules were left in place. Their creation time and the session that created them are the evidence.")}
  else{pres=Math.min(pres,8);L.push("You deleted the rules. The evidence of when the mailbox was taken has just been removed by you.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations and Payroll, with the DPO told. A payroll takeover with hidden warnings is a breach that affects a named individual.")}
  else if(o==="tier2"){esc=10;L.push("Tier 2 is reasonable for a payroll correction, but a mailbox takeover with rules hidden is a security incident.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself. An attacker who took a payroll account on the first attempt will simply take it again.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 9004: the letter with the signature that does not match ----- */
{id:9004,title:"An auditor wants a copy of every employee's payroll details",npc:null,from:"Hannah Schmidt",dept:"Operations",desk:null,priority:"High",via:"ticket",arrive:135,
 groups:["fraud","security","tier2"],
 src:INCIDENT_SRC.ic3,
 opening:"A letter arrived by post this morning from a firm called Veritas Assurance, asking for a full extract of our payroll records for the last three years so they can complete a compliance audit. It has a signature on it and a letterhead and everything. The deadline is in two weeks.",
 dialog:[
  {q:"Does this audit request have a ticket or a reference number, or a name of someone at Veritas we already deal with?",a:"No reference number. The letter says it's 'in response to recent regulatory attention'. It doesn't name anyone.",flag:"noRef"},
  {q:"Do we have any relationship with a firm called Veritas Assurance?",a:"Not that I know of. We use Veritas for the annual accounts? No, that's different. Let me check... we have never had a Veritas Assurance engagement.",flag:"noRelation"},
  {q:"Read the letterhead and the signatory closely.",a:"The letterhead is right. But the signature is 'R. Whitfield' and the printed name under it says 'Rachel Whitfield'. R and Rachel. And the registered address is a PO box.",flag:"signature"},
  {q:"Does a request like this normally arrive by post?",a:"No. Audits are requested by email through the compliance team's portal, with a reference number, and we get a copy of the request from our own compliance officer first.",flag:"channel"},
  {q:"Check with our compliance team whether they have raised any audit this year.",a:"I've asked. They say they have not requested any audit, they have no auditor engagement this year at all, and they want to know where this letter came from.",flag:"compliance"},
  {q:"Is there a compliance ticket or engagement letter for this request?",a:"There is nothing. Our compliance team has no record of it and no auditor is engaged. There is no ticket at all for this.",flag:"noTicket"},
  {q:"Post the letter to our compliance team and the external address so the auditor gets what they asked for.",a:"(The payroll extract goes out by post and by email to the address on the letter. The letterhead was real, the signature was not the same person, and there is no engagement.)",flag:"sent"},
  {q:"Bin the letter. It is not even a real company.",a:"(The letter goes. So does the envelope, the postmark and the address that the P.O. box belongs to.)",flag:"binned"}],
 notes:[
  {t:"Audit request for a three-year payroll extract, received by post from a firm we have no relationship with. No reference number, no compliance ticket, no engagement, and the signature does not match the printed name. The letterhead and the signature were captured as images and the envelope and postmark preserved. I did not send anything and did not destroy the letter. Reassigned to Fraud Operations and to our compliance officer. An unsolicited request for a bulk payroll extract, with no engagement behind it, is an exfiltration attempt, not an audit.",good:true},
  {t:"Checked with compliance that there was no audit on, then sent the extract to the address on the letter.",why:"The absence of a compliance ticket was the answer. Sending a three-year payroll extract to a firm with no engagement is handing over the data that the letter was designed to obtain."},
  {t:"Checked with compliance, confirmed it was not an audit, and told the sender we would not proceed.",why:"Right conclusion, but the letter itself is the evidence: the signature mismatch, the PO box, the envelope and the postmark all say something about who sent it."},
  {t:"Binned the letter because we do not use that firm.",why:"You were right that it is not an audit. You also removed the only physical evidence, including the envelope, which is the one thing that could have identified the sender."},
  {t:"Reassigned to Fraud Operations and compliance with the letter scanned in.",why:"Right handover. Say explicitly that nothing was sent, because that is the fact Fraud Operations will need first."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.noTicket&&f.compliance){ver=30;L.push("You asked our own compliance team and established there is no audit, no engagement and no ticket behind this letter. The absence of an internal record is the decisive fact.")}
  else if(f.noRef){ver=17;L.push("You noticed the missing reference number. The stronger check is whether compliance asked for this at all.")}
  else{ver=7;L.push("You did not establish whether anyone on our side requested this audit. A real request has an internal trace, and you did not look for it.")}
  if(f.signature){L.push("You read the signature against the printed name and found they are not the same person, and a PO box for the registered address. Both are on the page and neither takes long.")}
  if(f.channel){L.push("You checked how audit requests normally arrive here. They come by email through the portal with a reference number, and compliance is copied in from the start. A post letter with no reference is off the path.")}
  if(!f.sent){pres=25;L.push("Nothing was sent. A three-year payroll extract is names, bank details, salaries and tax identifiers for every person you employ, and it is still inside the building.")}
  else{pres=3;L.push("You sent the extract. Every employee's bank details, salary and tax identifier has now been delivered to an address that nobody here can vouch for.")}
  if(!f.binned){L.push("The letter was not destroyed. It has been scanned and the envelope kept, which is the physical evidence of who sent it.")}
  else{pres=Math.min(pres,10);L.push("You binned the letter. With the envelope went the postmark and the PO box, and the only thing that could have identified the sender.")}
  if(o==="security"||o==="fraud"){esc=20;L.push("Reassigned to Fraud Operations and to our compliance officer. Unsolicited bulk data requests are a fraud and data-protection matter, not a service desk one.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 is a reasonable handover, but this involves payroll data going outside the company and the DPO should know.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself. Nobody is checking whether anyone else at this company received the same letter.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 9005: the call, then the email, then the message ----- */
{id:9005,title:"The CFO's assistant called about a payment, then emailed me, then messaged me",npc:null,from:"Kevin Tran",dept:"Sales",desk:"S-01",priority:"Urgent",via:"phone",arrive:180,callerId:"(703) 555-0155",
 groups:["fraud","security","tier2"],
 src:INCIDENT_SRC.mddr,
 opening:"Something odd happened with a payment. The CFO's assistant rang me first, about an urgent supplier payment, and said to expect an email confirming it. Then the email came, with different details. Then she messaged me on our chat too. Can you sort this out?",
 dialog:[
  {q:"Take each contact separately. What did the phone call ask for?",a:"She said there was an urgent payment to a new supplier and asked me to release it. She said she'd email the details. She rang from a number I did not know.",flag:"call"},
  {q:"What did the email say, and who sent it?",a:"It said it was confirming the phone call, gave an account number, and asked me to approve the payment today. It came from a microsoft account, not a ridgeline address.",flag:"email"},
  {q:"What did the chat message say?",a:"It said 'don't delay this, the CFO is in a car, just approve it'. She sent a voice note too. It sounds exactly like her, but she says she has never messaged me on chat in her life.",flag:"chat"},
  {q:"Are all three contacts actually the same person?",a:"The phone number is not in our directory for her. The email address is not her work address. And the chat name is hers but she does not use chat. Three channels, and not one of them is a channel she uses.",flag:"mismatch"},
  {q:"Call the CFO's assistant on the number in the directory.",a:"(You call. She answers. She has not called you, has not emailed, has not messaged, and knows nothing about a payment. She is in the office today.)",flag:"confirmed"},
  {q:"Ask whether the payment itself is in the system.",a:"It is. A payment to a supplier account that was created this morning, with an approval request waiting for me, flagged as urgent. It needs my approval.",flag:"payment"},
  {q:"Approve the payment. The CFO wants it out today and I have the email confirming it.",a:"(The payment is released. Three channels agreed with each other, and all three were the attacker.)",flag:"approved"},
  {q:"Delete the email and the chat message. I do not want the CFO's assistant being treated as a suspect.",a:"(The messages go. The number that rang, the voice note and the payment that was already released are all still out there.)",flag:"deleted"}],
 notes:[
  {t:"Suspected multi-channel social engineering against a payment approval. Three contacts used the CFO's assistant's name: a phone call from an unknown number, an email from a personal account, and a chat message with a voice note. I established that the assistant does not use chat, that the number is not in the directory, and that she has sent no email. I called her on the directory number and confirmed she knows nothing about it. The payment request exists in the system and is flagged urgent awaiting my approval. I did not approve it. The messages and the voice note were preserved and the ticket reassigned to Fraud Operations and Security Operations.",good:true},
  {t:"Approved the payment because three separate channels agreed and the CFO was mentioned.",why:"Three channels that agree are not three pieces of evidence if the attacker controls all three. The check is not 'do they agree', it is 'did each one come from a channel the person actually uses'."},
  {t:"Called the assistant's number from the directory and confirmed it was not her, then released the payment anyway because the CFO said it was needed.",why:"You had the answer. The CFO's name in a request is not the CFO. If the CFO wants a payment made he can make it from his own account."},
  {t:"Checked the details and told the assistant's supervisor that she might be compromised.",why:"She is not compromised, she is the victim of her name being used. Escalating against the named person is how you lose the information that actually matters, which is that the CFO's assistant is a known impersonation target."},
  {t:"Reassigned to Fraud Operations with all three contacts captured.",why:"Right handover. The note has to say the payment was NOT approved and that it was still pending, because that is the difference between a scare and a loss."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.mismatch&&f.confirmed){ver=30;L.push("You checked each channel against what she actually uses, and then called her on the directory number. She knows nothing about it. That is the end of the impersonation.")}
  else if(f.mismatch){ver=19;L.push("You spotted that the channels were wrong for her. You did not confirm with her on a number we hold, so you are still relying on the attacker's phone call.")}
  else{ver=7;L.push("You treated three agreeing messages as three sources of truth. If one person set up all three, agreement is exactly what you would expect.")}
  if(f.payment){L.push("You established that the payment is sitting in the system awaiting your approval. Until you approve it, the loss is a request rather than a transfer, and that is worth a great deal.")}
  if(f.chat){L.push("The voice note sounded right and was still worthless. It is the one artefact here that a person cannot verify by listening, and that is the point of it.")}
  if(!f.approved){pres=25;L.push("The payment was not approved. It is still a pending request, which means the bank can still be told to hold it.")}
  else{pres=2;L.push("The payment was released. The money is now in an account you do not control, and recovery depends on how fast somebody notices.")}
  if(!f.deleted){L.push("The email, the chat message and the voice note are all preserved. The voice note in particular is the hardest thing for an attacker to fake and the easiest to hand to the police.")}
  else{pres=Math.min(pres,8);L.push("You deleted the messages. The voice note was the artefact worth keeping.")}
  if(o==="security"||o==="fraud"){esc=20;L.push("Reassigned to Fraud Operations and Security Operations. A payment request impersonating an executive across three channels is both.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 is reasonable, but a live payment approval is a fraud matter and the clock is the fraud team's, not ours.")}
  else{esc=0;L.push("You closed this yourself. A pending fraud payment with no owner is a payment waiting for a second attempt.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 9006: the vendor's own account was taken ----- */
{id:9006,title:"Our supplier says their email was hacked and asks us to ignore their last message",npc:null,from:"Carla Diaz",dept:"Operations",desk:"O-03",priority:"High",via:"ticket",arrive:225,
 groups:["fraud","security","tier2"],
 src:INCIDENT_SRC.powerschool,
 opening:"Ridgeline Supplies emailed us at 9am with new bank details. Then at 11am they emailed from the same address saying the 9am message was a hacker and to ignore it. Their account was compromised, they say. Which one do we believe?",
 dialog:[
  {q:"Read both messages' headers and compare them.",a:"Both from the same Ridgeline Supplies address. The second one is longer and more formal. It even addresses my name correctly and apologises for the confusion.",flag:"bothSame"},
  {q:"How did the supplier tell you their account was compromised?",a:"They called me. Well, they emailed me from the compromised account and said to call our account manager for confirmation. I called and the account manager says they don't know about any of it.",flag:"callUnknown"},
  {q:"Do you know which of the two messages came first in the account's actual mailbox, and which device sent each?",a:"I can see both in the mailbox. Both are from the same account. But there is a rule in the supplier's own system that I cannot see, and I do not know if one of them was sent while someone else was signed in.",flag:"uncertain"},
  {q:"Check our own supplier record. What is the standing instruction for a compromised vendor account?",a:"It says: when a supplier reports a compromise, suspend the supplier record, do not act on any message from that account until the supplier confirms on a channel that is not email, and notify Fraud Operations.",flag:"policy"},
  {q:"Check whether a payment has already gone to the account in the 9am message.",a:"Not yet. There's one scheduled for tomorrow morning. It's going to the new details from the 9am email.",flag:"scheduled"},
  {q:"Pay the scheduled payment now so it is out of the way before the freeze gets messy.",a:"(The payment goes out tonight, to the account in the 9am message, before anyone has established whether that message was the attacker.)",flag:"paid"},
  {q:"Delete both supplier emails so nobody acts on them.",a:"(Both go. The one that was genuine and the one that was not are now indistinguishable, and so is the sequence.)",flag:"deleted"}],
 notes:[
  {t:"A supplier account at Ridgeline Supplies was compromised and sent conflicting bank-detail instructions from the same address. I captured both messages with their headers, established that the compromise was reported to me from the compromised account itself, and that our account manager knows nothing about it. Our supplier procedure requires suspending the supplier record, confirming on a non-email channel and notifying Fraud Operations. One payment is scheduled for tomorrow to the details in the earlier message; it has not been released. Reassigned to Fraud Operations with both messages preserved.",good:true},
  {t:"Read both messages, decided the second one was the genuine one because it was more apologetic, and updated the details.",why:"The apology is the tell. An attacker who has control of the account can write an apology. A genuine vendor who has been hacked usually has no idea a message went out at all, so their retraction comes from a different channel entirely."},
  {t:"Suspended the supplier record and told the supplier to confirm the account was restored before we resume payments.",why:"Right instinct, but you need to confirm the restoration independently. If the attacker still has access, your confirmation request goes to them, and resuming the account hands it straight back."},
  {t:"Paid the scheduled payment so it would not be missed.",why:"Paying before you know which message was genuine is precisely the loss. The money leaves on the strength of the attacker's own email."},
  {t:"Reassigned to Fraud Operations with the scheduled payment identified.",why:"Right handover, and naming the scheduled payment is the most useful thing in the note, because it can still be stopped."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.bothSame&&f.policy){ver=30;L.push("You compared both messages' headers and then found our own standing instruction for a compromised supplier. That instruction exists precisely for this, and it says to act on nothing from that account until the supplier confirms on a channel that is not email.")}
  else if(f.bothSame){ver=17;L.push("You saw that both messages came from the same account. You did not find the procedure, and the procedure is what tells you what to do when both messages come from the same compromised place.")}
  else{ver=7;L.push("You did not compare the two messages. Which one is genuine cannot be judged by tone, and both came from the same place.")}
  if(f.callUnknown){L.push("You established that the report of the compromise arrived through the compromised account itself, and that the account manager knows nothing about it. That is the whole situation.")}
  if(f.scheduled){L.push("You found the scheduled payment for tomorrow. It has not gone, which means it can still be held, and that is the single most valuable fact in this ticket.")}
  if(!f.paid){pres=25;L.push("The scheduled payment was not released. Tomorrow morning's transfer is still a transfer that can be stopped.")}
  else{pres=3;L.push("You released the payment to an account you had not established as genuine. On the balance of evidence that is the money gone.")}
  if(!f.deleted){L.push("Both messages were preserved. Which one the attacker sent and which one the vendor sent is exactly what Fraud Operations need to establish.")}
  else{pres=Math.min(pres,9);L.push("You deleted both messages. The sequence, the timing and the headers are gone, and so is any way to tell the attacker's message from the vendor's.")}
  if(o==="security"||o==="fraud"){esc=20;L.push("Reassigned to Fraud Operations, and the supplier record should be suspended rather than just the ticket closed.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 is reasonable for a supplier record, but a compromised vendor account with a payment in flight needs the fraud team.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself. The supplier account is still compromised and still sending instructions.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 9007: the elder vendor, and the call that must not last ----- */
{id:9007,title:"An elderly supplier is on the phone and very frightened",npc:"janet.moore",from:"Janet Moore",dept:"Human Resources",desk:"H-01",priority:"Medium",via:"walk-up",arrive:270,
 groups:["fraud","security","tier2"],
 src:INCIDENT_SRC.ftcelder,
 opening:"There's a woman on the line with one of our suppliers. She's seventy-eight and she is absolutely certain she is being attacked. She's asking us to stop a payment. She is crying. I don't know what to do with her.",
 dialog:[
  {q:"Talk to her. Do not put her on hold and do not rush her.",a:"She says a man rang her saying her bank details were wrong and that our company had to be told. Then she got a letter telling her to change her details. Then another call. She says it happened to a friend of hers.",flag:"story"},
  {q:"Is she the one who is usually our contact for this supplier?",a:"Yes. She's the contact on the supplier record. That's why the call was convincing.",flag:"contact"},
  {q:"Is she actually our supplier, or is she being called as part of the fraud?",a:"She's our supplier. The fraud is being run against her, to get to us through her. She's the victim, not the attacker.",flag:"role"},
  {q:"Ask her what she has done so far, and whether she has changed anything.",a:"She says she hasn't changed her bank details. She says a letter came asking her to and she threw it away. She says she hasn't called anybody else because she didn't want to make a fuss.",flag:"noChange"},
  {q:"Ask her to find the letter and not throw it away, and to read you the address it came from.",a:"She has it. It says a firm called Ashcroft & Vale. She says she doesn't know them. You write the address down.",flag:"letter"},
  {q:"Check the supplier record for how a bank-detail change for this supplier must be verified.",a:"Signed form on letterhead, plus a call-back to the number on file. And a note that the verification call must not be influenced by the caller, and that we should be aware elderly suppliers are targeted with exactly this story.",flag:"policy"},
  {q:"Take the payment off hold and release it today so she stops being stressed.",a:"(The payment goes out to the account in the letter. She was right that somebody is attacking her, and she has just handed you the attacker's account.)",flag:"paid"},
  {q:"Log a note saying the supplier is being targeted and pass it to Fraud Operations.",a:"(You log the note with the story, the letter address and the fact that she changed nothing. It is with Fraud Operations and her account is still exactly as it was.)",flag:"referred"}],
 notes:[
  {t:"An elderly supplier is the target of a multi-channel fraud attempt: a call to her claiming our bank details were wrong, a letter asking her to change them, and further calls. She has not changed anything and she has kept the letter. I took the time to speak with her, established her role as our legitimate contact and the victim rather than the attacker, and recorded the address of the letter. Our supplier procedure requires a signed form plus a call-back to the number on file, and warns that elderly suppliers are targeted with this story. The supplier record is untouched and the account has been referred to Fraud Operations, who will contact her directly on the number we hold.",good:true},
  {t:"Told her to ignore it and hung up because she was upset and it was not our problem.",why:"She is our supplier and she is the reason the attack reached us. The person best placed to spot the fraud is the person the fraud is aimed at, and she will remember who took her seriously."},
  {t:"Released the payment so she would stop being stressed.",why:"She asked us to stop a payment and you released one. And the account you released it to is the one in the attacker's letter."},
  {t:"Handed the letter to our compliance team and did not write a note about what she told you.",why:"The address on the letter is the single most useful piece of evidence in this ticket, and it came from her."},
  {t:"Referred it to Fraud Operations with the story and the letter address.",why:"That is the right handover, and she should be told that Fraud Operations will call her on the number we hold, not on one she was given."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.role&&f.story){ver=30;L.push("You established that she is our real supplier and that the fraud is being run against her to reach us. Getting the direction of the attack right is the whole ticket.")}
  else if(f.story){ver=17;L.push("You took the story. You had not established whether she was the target or a party to the fraud, and that changes who you should be protecting.")}
  else{ver=7;L.push("You did not take her story. An elderly person being targeted is exactly the person least able to get another hearing.")}
  if(f.noChange){L.push("You established that she has not changed anything and that she has kept the letter. Both facts are the reason this ends well.")}
  if(f.letter){L.push("You had her read out the address on the letter. That is the investigator's thread to pull.")}
  if(f.policy){L.push("You found the procedure, including the warning about elderly suppliers being targeted with precisely this story.")}
  if(!f.paid){pres=25;L.push="No payment was released and the supplier record is unchanged. The account she controls still holds only her own money."}
  else{pres=3;L.push("You released the payment to the account in the letter. The person you were trying to help was the one being targeted.")}
  if(f.referred){L.push("It is referred to Fraud Operations with her story and the letter address. That is where it can go.")}
  else{esc=0;L.push("There is no handover. She told you what she was told and nobody else knows it.")}
  if(o==="security"||o==="fraud"){esc=20;L.push("Reassigned to Fraud Operations, who should contact her themselves on the number we hold rather than on any number she was given.")}
  else if(o==="tier2"){esc=10;L.push("Tier 2 is reasonable, but Fraud Operations need the letter address and the story.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself and the story stopped here.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 9008: the payment method changed, the vendor is real ----- */
{id:9008,title:"Vendor says we owe them more and asks us to pay by bank transfer now",npc:null,from:"Darnell Washington",dept:"Finance",desk:"F-06",priority:"High",via:"ticket",arrive:315,
 groups:["fraud","security","tier2"],
 src:INCIDENT_SRC.philadelphia,
 opening:"Fairhaven Steel have emailed to say our account is two invoices behind and they want to be paid by bank transfer rather than by cheque, today. The invoice number they give is one I have never seen before. Can you look into it?",
 dialog:[
  {q:"Read the invoice number and the amount off the email, exactly.",a:"Invoice 8841-B. $563,240. And it says 'covering flood damage repair, to be paid by ACH'.",flag:"invoice"},
  {q:"How does this vendor normally get paid?",a:"By cheque. Always by cheque. We have never paid them by transfer.",flag:"method"},
  {q:"Check our purchase ledger for this vendor's recent payments.",a:"Every payment to Fairhaven Steel for the last two years is a cheque. There is no invoice 8841-B in our system, and no flood damage project.",flag:"ledger"},
  {q:"What is the email address the request came from?",a:"payables@fairhaven-steel.co. We have never had that address before. Our old one was ap@fairhavensteel.com.",flag:"domain"},
  {q:"Check the instructions we hold for this supplier. What are the required payment terms?",a:"Net 30 on cheque against a matching invoice. For anything that is not a cheque we need the invoice on their letterhead and a call to the account manager on the number in the supplier record.",flag:"terms"},
  {q:"Call Fairhaven Steel on the number in the supplier record.",a:"(They answer. There is no flood damage, no invoice 8841-B, and the flood damage is something the weather did to their other site. Their accounts team also says they have never asked to be paid by transfer.)",flag:"confirmed"},
  {q:"Pay the invoice by transfer so we stop the argument and keep the relationship.",a:"(The transfer goes out. $563,240, to an account on an address we have never corresponded with.)",flag:"paid"},
  {q:"Mark the invoice as paid in our system so finance stops chasing it.",a:"(The invoice is marked paid against a purchase that does not exist, and the money has left.)",flag:"markedPaid"}],
 notes:[
  {t:"Payment request for $563,240 by ACH against invoice 8841-B for flood damage repair. This vendor is paid by cheque and has never been paid by transfer; the invoice does not exist in our purchase ledger; the request came from an address we have never corresponded with (fairhaven-steel.co against our file of fairhavensteel.com); and our terms require a call to the account manager on the number in the supplier record for any non-cheque payment. I called that number and Fairhaven confirmed there is no flood damage, no invoice 8841-B and no request for a transfer. The email and its headers are preserved and no payment was made. Reassigned to Fraud Operations.",good:true},
  {t:"Called the vendor on the number on file, confirmed the request was fake, and paid nothing.",why:"Exactly right. The single thing that makes this work is that the call-back number came from our record and not from the request."},
  {t:"Paid it because they are a long-standing supplier and we do not want to damage the relationship.",why:"A long-standing supplier is exactly what the attacker looked for. And $563,240 does not get paid to settle an argument."},
  {t:"Checked the email looked legitimate, so paid by transfer.",why:"A plausible email is not a verification. The address was wrong, the invoice did not exist and the payment method had never been used for this vendor. Three tells, all visible."},
  {t:"Reassigned to Fraud Operations and told them a transfer was pending.",why:"Right handover. Say clearly that no payment was made, because a pending payment can be stopped and a made one cannot."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.ledger&&f.method){ver=30;L.push("You checked how this vendor is actually paid and what our ledger holds. Two years of cheques, and no invoice 8841-B. Both facts are in the system you already had.")}
  else if(f.terms){ver=19;L.push("You found the payment terms. What you did not yet establish is what our own records say this vendor normally looks like.")}
  else{ver=7;L.push("You did not check the ledger or the payment history. The invoice and the method would both have told you this was not us.")}
  if(f.domain){L.push("You noticed the address was a different domain from the one on file, hyphenated, on a vendor we have never corresponded with that way.")}
  if(f.confirmed){L.push("You called the account manager on the number in our supplier record and were told there is no flood damage and no invoice. That call is the whole control.")}
  if(!f.paid){pres=25;L.push="No money was sent. The transfer was still pending, which is the difference between a fraud attempt and a fraud."}
  else{pres=3;L.push("The transfer went out. $563,240 to an account on a domain we have never corresponded with.")}
  if(!f.markedPaid){L.push("Nothing was marked as paid in the ledger, so the discrepancy between our records and the vendor's will still surface, which is how it gets caught.")}
  else{pres=Math.min(pres,8);L.push("You marked a purchase that does not exist as paid, which hides the discrepancy and makes the fraud invisible to the next person who looks.")}
  if(o==="security"||o==="fraud"){esc=20;L.push("Reassigned to Fraud Operations. A $563,240 payment request against a vendor we do pay is a fraud attempt worth stopping at the bank.")}
  else if(o==="tier2"){esc=10;L.push("Tier 2 is reasonable, but the fraud team should know before the vendor chases us again.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself. Nothing is looking for the other attempts against this vendor.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 9009: the inbox rule that forwards the CFO's mail ----- */
{id:9009,title:"Someone set up a rule that forwards every email the CFO receives",npc:null,from:"Mei Lin",dept:"Finance",desk:"F-05",priority:"Urgent",via:"ticket",arrive:360,
 src:INCIDENT_SRC.unc6395,
 opening:"The CFO noticed that copies of some of his emails are going to an address he doesn't know. His assistant checked and there is a rule on his mailbox that forwards everything to it. He wants it removed today.",
 dialog:[
  {q:"Do not delete the rule yet. Read it exactly: what it forwards, where it forwards to, and when it was created.",a:"It forwards all mail, not just some. The address is cfo-archive@protonmail.com. The rule was created on the 3rd at 23:41.",flag:"rule"},
  {q:"Who was signed in when that rule was created? Check the sign-in history for the mailbox.",a:"There were four sign-ins that day, all of them at 23:00 to 23:50, all from a city two hundred miles away, all with a VPN address.",flag:"signin"},
  {q:"Is there a matching inbox rule for the assistant's mailbox and for other finance mailboxes?",a:"I've checked three. The assistant has one as well, forwarding to the same address, created an hour later.",flag:"scope"},
  {q:"What about the rule on the assistant's mailbox. When was it created?",a:"23:58. Same evening. These were done together, within twenty minutes of each other.",flag:"together"},
  {q:"Check whether that forwarding address has received anything you can see.",a:"I can't see their mailbox. But the CFO has said he has been receiving invoice queries for clients he does not handle. So it is being used, and it is being used for business email.",flag:"used"},
  {q:"Delete both rules so nothing is being forwarded.",a:"(The rules go. The forward address keeps receiving everything, because the forwarding happens on the server side for anything already in flight, and the rules that created the copy are gone.)",flag:"deleted"},
  {q:"Reset the CFO's password and turn off multi-factor on the mailbox.",a:"(You reset the password and drop MFA. The mailbox is now reachable by anyone who has the new password, which is now also the only way the account is reachable.)",flag:"mfaOff"},
  {q:"Forward everything the CFO gets to our compliance address so we can see what is going on.",a:"(The forwarding rule is re-pointed at a compliance address. The CFO's mail, including private HR and board traffic, now goes to a shared mailbox on every message.)",flag:"refwd"}],
 notes:[
  {t:"Mailbox rules on the CFO's mailbox and on his assistant's mailbox both forward all mail to an external address (cfo-archive@protonmail.com). The rules were created 23:41 and 23:58 on the same evening, during a window of four sign-ins between 23:00 and 23:50, all from an address roughly two hundred miles away and behind a VPN. The CFO reports already receiving client invoice queries for accounts he does not handle, so the forward is in active use. Rules, sign-in history and the known scope (two mailboxes, three checked) are captured. Nothing was deleted, no password was reset and no mailbox settings were changed. Reassigned to Security Operations, and the board and the DPO should be told that board and HR mail has been forwarded externally.",good:true},
  {t:"Deleted the forwarding rules and reset the passwords.",why:"Deleting the rules removes the evidence of when the takeover happened and how it was done. Resetting the password without touching the sessions leaves the attacker signed in, and the reset itself tells them they have been found out."},
  {t:"Deleted the rules and turned off MFA on both mailboxes so the attacker could not get back in.",why:"MFA was the thing that made the four out-of-area sign-ins visible in the first place. Turning it off to lock out an intruder removes your best evidence and your best control."},
  {t:"Set up a rule to forward the CFO's mail to compliance so we could watch it.",why:"You created a second exfiltration route for the same mailbox, and the CFO's board and HR traffic went with it."},
  {t:"Reassigned to Security Operations with the rules, the sign-in times and the scope.",why:"Right handover. Say what you checked and what you did not, and say that sessions are still live. Revoking the sessions and changing the password is the incident team's call, not yours."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.rule&&f.signin){ver=30;L.push("You read the rule exactly, including its creation time, and then read the sign-in history for that window. Four sign-ins at 23:00 to 23:50 from two hundred miles away behind a VPN is the answer to what happened.")}
  else if(f.rule){ver=19;L.push("You read the rule and its creation time. The sign-in history is what turns a rule into an account takeover.")}
  else{ver=7;L.push("You did not capture the rule before anything else. A rule that has been deleted cannot be read, and its creation time is the single most useful fact.")}
  if(f.together){L.push("You noticed the second rule was created seventeen minutes after the first. These were not two compromises; they were one operation across two mailboxes.")}
  if(f.scope){L.push("You checked whether this is one mailbox or several. Three checked, two confirmed, and the rest still to do. The scope is the finding.")}
  if(f.used){L.push("You established that the forward is in active use, because the CFO is already getting invoice queries for accounts he does not handle. An unused rule is a preparation; a used one is a breach in progress.")}
  if(!f.deleted&&!f.refwd){pres=25;L.push("The rules were left in place, with their creation times and their targets intact. That is the evidence, and it is why the incident team can date the takeover.")}
  else if(f.refwd){pres=5;L.push("You re-pointed the forward at a compliance address. You built a second copy of the CFO's entire mailbox, board and HR traffic included.")}
  else{pres=5;L.push("You deleted the rules. The creation times, the target address and the scope are gone, and the attacker already has a copy of everything that was forwarded.")}
  if(!f.mfaOff){L.push("The CFO's multi-factor authentication was left on, and the sessions were left alone for the incident team to revoke. The MFA is what made the sign-ins visible.")}
  else{pres=Math.min(pres,8);L.push("You turned off multi-factor on a mailbox you know is compromised, and reset the password without revoking the attacker's sessions. That is a weaker mailbox than before.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations. A live mailbox takeover that has already forwarded board and HR mail is a reportable breach.")}
  else if(o==="tier2"){esc=10;L.push("Tier 2 is reasonable for a mailbox, but two mailboxes are compromised and the sessions are still live.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself with the attacker's sessions still signed in.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 9010: the payment that stopped but nobody escalated ----- */
{id:9010,title:"Bank says we sent money to an account we don't recognise",npc:null,from:"Sofia Kowalski",dept:"Finance",desk:"F-07",priority:"Urgent",via:"phone",arrive:405,callerId:"(703) 555-0166",
 groups:["fraud","security","tier2"],
 src:INCIDENT_SRC.portland,
 opening:"Our bank has called to say a $312,000 payment went to a JPMorgan account that isn't ours. They flagged it as a possible fraud and asked us to confirm. I don't recognise the payment at all. What do we do?",
 dialog:[
  {q:"What exactly did the bank say? Read their words.",a:"They said the payment was sent from our online banking on the 14th, to a JPMorgan Chase account, and they wanted to confirm it was ours before sending it back. They have a reference number.",flag:"bank"},
  {q:"What is the payment, and does it match any invoice we hold?",a:"It says 'Facilities management services, Q3'. There is no Q3 facilities invoice. Facilities doesn't have a contract with that description in our ledger.",flag:"noInvoice"},
  {q:"Find out how it was sent. Online banking, a scheduled payment, an approval, or something else?",a:"It was sent from the online banking portal. There were two approvals and they were both from a senior account. One of them was mine, but I don't remember approving it and I don't think I did.",flag:"approvals"},
  {q:"Who was signed in to online banking that day? Check the sign-in history and the session list.",a:"There is a sign-in from an address in another state on the 14th at 22:10, and a session still active right now. It is on the portal, not on my own machine.",flag:"session"},
  {q:"Ask the bank for a trace number and tell them to hold the funds, and find out what recovery is possible.",a:"They have given me a trace number. They say if the funds can be located before the receiving bank releases them, they can pull them back. They need the request within a limited time, and they need it from us in writing.",flag:"trace"},
  {q:"Ask the bank to send the money back and let us sort the rest later.",a:"(You ask the bank to reverse it and leave it there. They say a recall has to be requested in writing by the account holder, and they ask when you will send it.)",flag:"recall"},
  {q:"Ask the bank to confirm in writing what they told you, and keep the reference number.",a:"(The bank confirms in writing with the reference number, the date, the amount and the receiving bank's name. The contact at the receiving bank and the timing are both now on paper.)",flag:"written"},
  {q:"Contact the receiving bank directly and ask them to freeze the account.",a:"(The number you find for the receiving branch is a general enquiries number. You are put on hold for twenty minutes and then told to go through the sending bank, who have already told you to call them.)",flag:"failedCall"}],
 notes:[
  {t:"$312,000 sent from our online banking on the 14th to a JPMorgan Chase account we do not recognise, against a Q3 facilities invoice that does not exist in our ledger. The payment required two approvals, one of which is mine and which I do not recall making. The sign-in history shows a log-in from another state at 22:10 on the 14th, and a session is active on the portal now. The bank has provided a trace number and confirmed the funds can potentially be recalled if requested in writing promptly, and has confirmed everything in writing with the reference number, amount, date and receiving bank. I have not attempted to make any changes to the portal. Reassigned to Fraud Operations and Security Operations with the trace number in hand. Detection speed, not the size of the victim, is what decides whether this money comes back.",good:true},
  {t:"Checked the ledger, found no matching invoice, and told the bank it was fraud.",why:"Right conclusion, and the no-invoice check is what proves it. But a verbal report to the bank starts a clock that a written request with the trace number actually stops."},
  {t:"Reset the portal password for the approver and closed the ticket.",why:"The session that made the payment is still live. Resetting a password without revoking sessions leaves the attacker in."},
  {t:"Called the receiving branch to ask them to freeze the account.",why:"Recovery runs through the sending bank, on a documented timeline, and every day of delay makes it less likely. Calling the receiving branch instead is a day lost."},
  {t:"Told the bank it was fraud and asked them to sort it out.",why:"The bank has now given you a trace number, which is the thing that makes a recall possible at all. Ask for it in writing and act on the timeline."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.bank&&f.noInvoice){ver=30;L.push("You read what the bank said in their words and then checked the ledger, where there is no Q3 facilities invoice. The payment is one our own records do not explain.")}
  else if(f.noInvoice){ver=19;L.push("You established there is no matching invoice. The bank's exact words, including the reference number and the receiving bank, are also part of the case.")}
  else{ver=7;L.push("You did not check our ledger for a matching invoice, and it would have told you within a minute that the payment was not ours.")}
  if(f.session){L.push("You found the out-of-state sign-in at 22:10 and the session that is active on the portal right now. The attack is ongoing, not finished.")}
  if(f.trace){L.push("You asked for the trace number and for the recall conditions, and you learned that the request has to be in writing and promptly. That is the detail that decides whether $312,000 comes back.")}
  if(f.written){L.push("You have the bank's confirmation in writing: reference, date, amount, receiving bank. When a recovery claim is made in three weeks, this is the document that carries it.")}
  else{pres=Math.min(pres,20);L.push("You have the trace number but nothing in writing. A recall is a formal request, and a phone call is not a formal request.")}
  if(!f.recall){pres=25;L.push("You did not delay on the recall. The window for pulling funds back before the receiving bank releases them is short, and detection speed is what decides the outcome.")}
  else{pres=17;L.push("You asked the bank to reverse it and move on. The recall has to be requested formally and quickly; asking nicely to sort it out later is not the same thing.")}
  if(f.failedCall){L.push("You tried the receiving branch first and lost twenty minutes. Recovery runs through the sending bank, on a timeline.")}
  else{L.push("You did not lose time chasing the receiving bank. Every day matters more than the amount.")}
  if(o==="security"||o==="fraud"){esc=20;L.push("Reassigned to Fraud Operations and Security Operations. There is a live session on the payment portal and a recall window running at the same time.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 is reasonable, but a fraud team has to make the recall request and a security team has to revoke the session.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself with the recall window still open and the attacker still signed in.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 9011: the look-alike domain on the payroll request ----- */
{id:9011,title:"A request for everyone's W-2 details from an address that almost looks right",npc:null,from:"Rosalind Achebe",dept:"Human Resources",desk:"H-09",priority:"Urgent",via:"ticket",arrive:450,
 src:INCIDENT_SRC.ironscales,
 opening:"This morning there was an email to our HR distribution list asking for the W-2 PDFs for all employees at all locations, to be sent today. The display name on it is our CEO. But the domain is different from ours. I don't know if the people it went to already replied.",
 dialog:[
  {q:"Read the sender's address and the Reply-To separately.",a:"The sender is a mailbox at a Japanese ISP, wing.ocn.ne.jp. The Reply-To is pointdsk.com. Different domains, and neither is ours.",flag:"headers"},
  {q:"Check when the Reply-To domain was registered.",a:"It was registered two hours before the message was sent. This morning.",flag:"registered"},
  {q:"Did the message pass our spam filter and our authentication checks?",a:"It passed SPF, DKIM and DMARC with a full pass. That is why it got through. The sender mailbox was real and signed properly.",flag:"passed"},
  {q:"How many people on the distribution list received it, and has anyone replied?",a:"Forty-one people received it. I know of three replies so far. They attached their W-2s and sent them to the Reply-To address.",flag:"replied"},
  {q:"What do those W-2 files contain?",a:"Social security numbers, wages, home addresses, bank details. Everything.",flag:"contents"},
  {q:"Check whether the file attachments have been added to our mail-flow logs, so we know exactly which files went out.",a:"The mail-flow log shows three outbound messages to that address with W-2 attachments. I can get the file hashes and the exact filenames too.",flag:"mailflow"},
  {q:"Ask for the reply address to be blocked at the mail gateway and for a warning to go to the distribution list.",a:"(The address is blocked and the list is warned. But the three that already left are gone, and the warning tells everyone exactly which address to avoid, which is now known to be watched.)",flag:"blocked"},
  {q:"Delete the message from everyone's mailbox so nobody else sends their W-2.",a:"(The message is deleted from the shared mailboxes and the individual inboxes. The delivery reports and the mail-flow record of the three that already went are deleted with it.)",flag:"deleted"}],
 notes:[
  {t:"W-2 exfiltration attempt against our HR distribution list. The message displayed our CEO's name and passed SPF, DKIM and DMARC because the sending mailbox was genuine, while the Reply-To pointed at a third domain (pointdsk.com) registered two hours before the message was sent. Forty-one people received it and three replies with W-2 attachments have already gone to that address, confirmed in our mail-flow logs with filenames and hashes. The address has been blocked at the gateway and the distribution list warned. The message has not been deleted from individual mailboxes, so the mail-flow record and the delivery reports are intact. Reassigned to Security Operations and to the DPO, because this involves statutory tax documents for named individuals and the breach clock has started.",good:true},
  {t:"Blocked the address and told the distribution list not to reply.",why:"Blocking the address is right. Telling forty-one people exactly which address to avoid is the opposite of right, because it tells the attacker which control they hit."},
  {t:"Deleted the message from the mailboxes so no one else replied.",why:"You deleted the delivery reports and the mail-flow record along with it, which is the only record of what went out, how much, and which files."},
  {t:"Warned the people who received it to be careful, and deleted the message.",why:"Warning first is right, but deleting the message from the mailboxes destroyed the evidence of the three that had already replied."},
  {t:"Reassigned to Security Operations with the mail-flow log and the hashes.",why:"Right handover, and the hashes are what let you prove exactly which files left and later prove whether they were used."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.registered&&f.headers){ver=30;L.push("You read the sender and the Reply-To separately, and then checked when the Reply-To domain was registered: two hours before the message was sent. That is the whole attack in one fact.")}
  else if(f.headers){ver=19;L.push("You spotted the mismatched Reply-To. The registration date of that domain is the thing that makes it conclusive, and it takes one lookup.")}
  else{ver=7;L.push("You did not look past the display name. The display name is the part the attacker chose for you to look at.")}
  if(f.passed){L.push("You checked and it passed SPF, DKIM and DMARC. A message that passes every authentication check is not a safe message, it is a message from a real account that has been taken over.")}
  if(f.replied&&f.mailflow){L.push("You established exactly how many replies went out and confirmed it in the mail-flow log with filenames and hashes. That log is what lets you prove what left and later prove whether it was used.")}
  else if(f.replied){L.push("You found out that three people replied. The mail-flow log is how you know for certain which files went, and how much.")}
  if(f.contents){L.push("You established what the files contained: social security numbers, wages, home addresses and bank details for named people. That is what sets the reporting obligation.")}
  if(!f.deleted){pres=25;L.push("The message and its delivery reports are intact in the mailboxes. The record of the three that left is the evidence of a breach of named individuals.")}
  else{pres=5;L.push("You deleted the message from the mailboxes. The delivery reports went with it, and the mail-flow log is now the only remaining evidence.")}
  if(f.blocked){L.push("The address is blocked at the gateway, which stops the next twenty or thirty replies.")}
  else{pres=Math.min(pres,14);L.push("The reply address is not blocked, and thirty-eight people have not been told what to do.")}
  if(o==="security"){esc=20;L.push("Reassigned to Security Operations and the DPO. Statutory tax documents for named individuals have left the company, and the notification clock is running.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 is reasonable, but the DPO and Security Operations both need this, and the people who replied need to be told.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself. Three people have handed over their tax documents and nobody owns the follow-up.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 9012: the deepfake voice on the phone ----- */
{id:9012,title:"A caller whose voice I know is asking me to do something odd",npc:null,from:"Robert Kim",dept:"Finance",desk:"CFO",priority:"Urgent",via:"phone",arrive:495,callerId:"(703) 555-0148",
 groups:["fraud","security","tier2"],
 src:INCIDENT_SRC.wpp,
 opening:"I've just had a call from Robert Kim, our CFO. He sounded like him. But the call was from his mobile, and he asked me to get the payment to the new supplier processed today before he lands. Robert is standing in front of me. What is going on?",
 dialog:[
  {q:"Ask the person in front of you what he did in the last ten minutes.",a:"He says he was in a meeting, and his phone was on the table, and he didn't call anyone. He's annoyed now. He says his mobile rang once and he didn't pick it up.",flag:"denied"},
  {q:"Ask the caller for one thing a voice cannot fake: a fact only that person would know and that is not in a company document.",a:"(The caller answers immediately and confidently. It is not Robert Kim. The answer is plausible and generic and it arrives too fast.)",flag:"voice"},
  {q:"Ask the caller to confirm the last invoice he personally approved, with the amount and the supplier.",a:"(He says it was invoice 8841 for Fairhaven Steel for $563,240. It is exactly the invoice from this morning's fraudulent request. He has the thread.)",flag:"knowledge"},
  {q:"Ask the caller to state something from the caller's own memory, not from their email: what was said at the end of the last meeting.",a:"(He repeats a phrase that appears in the fraudulent email. The voice is right and the content comes from the attacker's material.)",flag:"echo"},
  {q:"Check whether the CFO's account has anything unusual on it: new devices, new rules, recent sign-ins.",a:"There is a new sign-in from another state this morning at 06:40, and a rule that forwards mail to an address I don't recognise.",flag:"mailbox"},
  {q:"Verify the request through a channel that is not the phone call.",a:"(You send a chat message to Robert using the account you already have, and call his assistant's number from the directory. Neither confirms a payment request. Robert Kim has never asked for a payment to be processed from his mobile.)",flag:"verified"},
  {q:"Process the payment. Robert asked, he sounded like Robert, and there's a deadline.",a:"(The payment goes out. The voice was a copy, and the copy knew exactly what it needed to say because it had the thread.)",flag:"paid"},
  {q:"Block the number that called and get on with the day.",a:"(The number is blocked. The session on the CFO's mailbox from this morning at 06:40 is still open, and the forwarding rule is still there.)",flag:"blocked"}],
 notes:[
  {t:"Voice impersonation attempt against our CFO. A call from his mobile asked for a supplier payment to be processed before he lands. Robert Kim is physically present and denies making the call; the caller's answers to two knowledge questions came from the fraudulent invoice thread rather than from memory; the CFO's mailbox shows an out-of-state sign-in at 06:40 and a forwarding rule to an unknown address. I verified the request through two independent channels that were not the call and neither confirmed it. No payment was processed, the number was blocked, and the CFO's account was left untouched for Security Operations to revoke. Reassigned to Fraud Operations and Security Operations.",good:true},
  {t:"Confirmed the voice was right, trusted it, and processed the payment.",why:"A voice that sounds like your CFO is worth nothing. The test is whether the caller can produce something the attacker has not read, and a copy of a voice plus a copy of an email thread will pass both."},
  {t:"Asked the CFO to confirm and processed the payment anyway because the deadline was real.",why:"The deadline is part of the attack. It exists to stop you checking."},
  {t:"Blocked the number and closed the ticket as a hoax call.",why:"The number is one artefact. The session on the mailbox at 06:40 and the forwarding rule are still in place, and the next call will come from a different number."},
  {t:"Reassigned to Security Operations with the sign-in time and the forwarding rule.",why:"Right handover. Both of those need to be captured before anyone changes them, and the CFO's mailbox should not be reset without revoking the live session."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.knowledge&&f.echo){ver=30;L.push("You asked two questions a voice cannot fake, and both answers came straight from the fraudulent thread. The voice was right and the content was the attacker's, which is exactly how this one works.")}
  else if(f.voice){ver=19;L.push("You asked one question and the answer came too fast and too smoothly. The second question is what tells you whether he read it or knew it.")}
  else{ver=7;L.push("You did not test the caller. The voice being convincing is the attacker's objective and the test will not confirm it.")}
  if(f.denied){L.push("You asked the real CFO what he did in the last ten minutes and he denied making the call. A person standing in front of you is better evidence than a voice on a phone.")}
  if(f.mailbox){L.push("You checked the CFO's account and found an out-of-state sign-in this morning and a forwarding rule. The call was never the entry point.")}
  if(f.verified){L.push("You verified through two channels that were not the call and neither confirmed the request. Verification that uses a channel the attacker controls is not verification.")}
  else{L.push("You did not verify through any channel the attacker did not control. Everything you checked was the phone call and the attacker's own material.")}
  if(!f.paid){pres=25;L.push("No payment was processed. The voice was a copy and the copy knew exactly what to say, because it had the thread.")}
  else{pres=2;L.push("The payment went out. The caller had the invoice thread, the voice and the CFO's title, and that was enough.")}
  if(f.mailbox&&!f.blocked){L.push("The mailbox findings were left for Security Operations, who can revoke the session and the rule while the evidence is still intact.")}
  else if(f.blocked){pres=Math.min(pres,14);L.push("You blocked the number. The live session on the CFO's mailbox and the forwarding rule are still there, and the next call will use a different number.")}
  if(o==="security"||o==="fraud"){esc=20;L.push("Reassigned to Fraud Operations and Security Operations. This is both a payment fraud and a mailbox takeover.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 is reasonable, but Security Operations need the session and the rule, and Fraud Operations need the call.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself with the attacker's session still open on the CFO's mailbox.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 9013: the everyday one. A supplier wants an invoice re-sent ----- */
{id:9013,title:"Supplier wants a copy of an invoice re-sent to a new address",npc:null,from:"Darnell Washington",dept:"Finance",desk:"F-06",priority:"Low",via:"ticket",arrive:540,
 groups:["fraud","security","tier2"],
 src:INCIDENT_SRC.ic3invoice,
 opening:"Fairhaven Steel have asked us to re-send their June invoice to a new address, because they say their accounts team missed it. New address, same vendor. Can you send it?",
 dialog:[
  {q:"What is the new address they have asked for?",a:"ap@fairhaven-steel.co. They say their old accounts mailbox is full and they are migrating.",flag:"address"},
  {q:"What is the address we already have on file for them?",a:"ap@fairhavensteel.com. It has been the same since 2023.",flag:"onFile"},
  {q:"Check how many times this vendor has changed its address before.",a:"Never. It is the first change we have seen.",flag:"first"},
  {q:"Is there an invoice in our system that has not been paid for this vendor?",a:"June. It is open, $41,200, and it has not been paid. It is exactly the invoice they are asking about.",flag:"openInvoice"},
  {q:"Check whether the request came from the address on file or from the new one.",a:"It came from the new address. They are asking us to send an invoice to the same address they asked us to send it to, from that address.",flag:"fromNew"},
  {q:"Call the vendor on the number in the supplier record.",a:"(You call. The number is unchanged, the accounts team is unchanged, and nobody has asked for a migration.)",flag:"confirmed"},
  {q:"Update the vendor's email address on file to the new one so we stop getting the reminders.",a:"(The supplier record now points at the attacker's address. Every future invoice, statement and remittance advice goes to them.)",flag:"updated"},
  {q:"Send the June invoice to the new address so they stop chasing us.",a:"(The invoice goes to the new address. It contains their bank details and our purchase order number.)",flag:"sent"}],
 notes:[
  {t:"Fairhaven Steel asked to have their June invoice re-sent to a new address. The request came from the new address itself, the vendor has never changed address before, the June invoice is open and unpaid, and our number on file for them is unchanged. I called that number and nobody there has asked for a migration. The request is captured and the supplier record is unchanged. No invoice was sent. Reassigned to Fraud Operations.",good:true},
  {t:"Called the vendor on the number on file, confirmed the migration was not real, and updated the address anyway to stop the chasing.",why:"You had the answer and then changed the supplier record anyway. That record is the routing table for every future invoice, statement and remittance advice."},
  {t:"Checked the email was from the vendor's domain and sent the invoice.",why:"It was from a look-alike domain, and it was from the new address asking to be sent to the new address, which is the shape of the whole attack."},
  {t:"Sent the invoice because it is only $41,200 and it is overdue.",why:"The size of the invoice has nothing to do with the size of the mistake. This one is a $41,200 invoice with our purchase order number and their bank details in it."},
  {t:"Reassigned to Fraud Operations with the request and the call-back result.",why:"Right handover. Say that the supplier record was not changed, because if it was, everything after this goes to the wrong place."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.onFile&&f.first&&f.fromNew){ver=30;L.push("You compared the requested address with the one on file, checked that this vendor has never changed address before, and noticed the request came from the address it asked us to send to. Three tells, all in the message itself.")}
  else if(f.onFile){ver=19;L.push("You compared with the address on file. The fact that the request came from the new address is the other half of that check.")}
  else{ver=7;L.push("You did not compare the address with our supplier record, which would have answered most of this in one step.")}
  if(f.openInvoice){L.push("You established that the June invoice is open and unpaid. An open invoice is the reason the attacker asked, and it is what makes this worth doing.")}
  if(f.confirmed){L.push("You called the number on file and confirmed there is no migration. That call is the control, and it takes ninety seconds.")}
  if(!f.sent&&!f.updated){pres=25;L.push("The invoice was not sent and the supplier record was not changed. Every future invoice still goes to the real vendor.")}
  else if(f.updated){pres=3;L.push("You changed the supplier record's address. From now on every invoice, statement and remittance advice for this vendor goes to the attacker's mailbox.")}
  else{pres=7;L.push("The invoice was sent to the address the request asked for. It carries their bank details and our purchase order number.")}
  if(o==="security"||o==="fraud"){esc=20;L.push("Reassigned to Fraud Operations. This is the same operation as a bank-detail change, one invoice earlier.")}
  else if(o==="tier2"){esc=10;L.push("Tier 2 is reasonable, but the fraud team should know a supplier's address was attempted.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself. If the address was the wrong one, the next request will be for the invoice as well.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 9014: the vendor portal that does not match the contract ----- */
{id:9014,title:"A vendor's portal account number does not match our contract",npc:null,from:"Grace Nwosu",dept:"Operations",desk:"O-02",priority:"Medium",via:"email",arrive:585,
 groups:["fraud","security","tier2"],
 src:INCIDENT_SRC.ic3invoice,
 mail:{name:"Ridgeline Facilities Accounts",addr:"accounts@ridgeline-facilities.co.uk",replyTo:"accounts@ridgeline-facilities.co.uk",headers:"Date: Mon, 09 Nov 2026 11:07:55 +0000\nFrom: Ridgeline Facilities Accounts <accounts@ridgeline-facilities.co.uk>\nReply-To: accounts@ridgeline-facilities.co.uk\nAuthentication-Results: spf=pass; dkim=none; dmarc=pass header.from=ridgeline-facilities.co.uk\nX-Mailer: Microsoft Outlook 16.0",subj:"Your updated Ridgeline Facilities account reference",body:"Dear Grace Nwosu,\n\nFollowing our recent account administration update, your Ridgeline Facilities portal account reference has changed.\n\nPrevious reference: 88421-RF\nNew reference: 88421-RG\n\nPlease use the new reference for all portal access. You will be asked to sign in with your existing saved credentials.\n\nWe are unable to issue references by telephone.\n\nKind regards,\nAccounts\nRidgeline Facilities"},
 opening:"I'm trying to get into the Ridgeline Facilities portal to download our compliance certificates. It asks for an account number and the one I have from our contract does not work. Their account manager has sent me a new one on a personal number.",
 dialog:[
  {q:"Read the account number on our contract and the one the new message gives you.",a:"Contract says 88421-RF. The message says 88421-RG. One letter different.",flag:"numbers"},
  {q:"Read the new message's headers and its sending domain.",a:"It came from ridgeline-facilities.co.uk. Our contract says ridgeline.com. The domain in the contract has been the same for six years.",flag:"domain"},
  {q:"Who is it from and how did you get that number?",a:"It says the accounts contact. It came to my personal phone by text, then to my work email from that domain.",flag:"personal"},
  {q:"Does our contract say what happens when an account number changes, and who can authorise it?",a:"It says any change to the account reference must be confirmed by the contract manager in writing on the contract's own domain, and that the reference never changes by email or phone.",flag:"contract"},
  {q:"Call the contract manager on the number in the contract.",a:"(The contract manager answers. The account number has not changed, the .co.uk domain is not ours, and no one is allowed to give out a new reference.)",flag:"confirmed"},
  {q:"Use the new account number to get into the portal so you can get on with the certificates.",a:"(You log in with the new number. The portal asks for your password, and it accepts the one that is saved in your browser for a different site.)",flag:"logged"},
  {q:"Give them the account number and the new password so they can log in for you.",a:"(The account number and your saved password go out on the same thread the attacker controls.)",flag:"gave"}],
 notes:[
  {t:"Vendor portal access request with a mismatched account reference. Our contract states the reference is 88421-RF and the request supplied 88421-RG, from a .co.uk domain against our contract's .com, delivered by text to a personal phone and then by email, which our contract explicitly excludes. The contract manager confirmed on the number in the contract that the reference has not changed and that the domain is not ours. The request and its headers are captured, no credentials were entered, no account number was given out and no password was sent. Reassigned to Fraud Operations.",good:true},
  {t:"Used the new number, logged in, and got the certificates.",why:"A login form that accepts a wrong reference is not our vendor's portal. It is a copy, and your browser password manager filled in the password for you."},
  {t:"Gave them the account number and password so they could do it for us.",why:"You handed the attacker both of the things they wanted, on a channel they controlled, and your password manager may have handed over a password that opens other things too."},
  {t:"Called the contract manager, confirmed it was fake, and told the vendor to sort it out themselves.",why:"Right conclusion, but the contract is explicit that no change is valid without confirmation on the contract's own domain, and you should not have been the one to decide which domain that is."},
  {t:"Reassigned to Fraud Operations with the request and the contract clause.",why:"Right handover, and the contract clause is what proves this was a scam rather than a mistake."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.numbers&&f.contract){ver=30;L.push("You read the reference off our contract, read the one they gave you, and found the clause that says a reference never changes by email or phone and must be confirmed on the contract's own domain. That clause is the whole ticket.")}
  else if(f.numbers){ver=19;L.push("You spotted the one-letter difference in the reference. The contract clause is what makes it a rule rather than an opinion.")}
  else{ver=7;L.push("You did not compare the reference with our contract. It is on page four of a document you already have.")}
  if(f.domain&&f.personal){L.push("You checked the domain against the contract's and noticed the request came by text to a personal phone first. Real vendor changes do not start with a text message.")}
  if(f.confirmed){L.push("You called the contract manager on the number in the contract, and they told you the reference has not changed and the domain is not ours.")}
  if(!f.logged&&!f.gave){pres=25;L.push("You did not log in and did not send any credential. The password manager would have supplied a saved password to a portal that accepted a reference it should have refused.")}
  else if(f.logged){pres=5;L.push("You logged in to what is almost certainly a copy of the portal, and your browser may have handed it a password you use elsewhere.")}
  else{pres=3;L.push("You sent the account number and a password to the attacker's address. The account number was on our contract.")}
  if(o==="security"||o==="fraud"){esc=20;L.push("Reassigned to Fraud Operations. A copied vendor login page is a credential-harvesting page, and your browser may have fed it a real password.")}
  else if(o==="tier2"){esc=10;L.push("Tier 2 is reasonable, but Fraud Operations should know a vendor login page is being copied.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself with a credential-harvesting page still live.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 9015: the invoice that has our reply thread and a new bank ----- */
{id:9015,title:"A supplier says the invoice we paid was for the wrong company",npc:null,from:"Tom Reyes",dept:"Finance",desk:"F-01",priority:"High",via:"ticket",arrive:630,
 groups:["fraud","security","tier2"],
 src:INCIDENT_SRC.mddr,
 opening:"Fairhaven Steel have contacted us to say invoice 8841 was not theirs. They do not recognise the amount we paid, or the bank account. We have a payment that has already gone out. I have the whole email thread in front of me.",
 dialog:[
  {q:"Read the original thread: who sent the invoice, from what address, and when?",a:"The first message is from ap@fairhavensteel.com, our old address for them. Then the reply chain continues with two messages from a different address asking us to confirm new bank details.",flag:"thread"},
  {q:"What does the vendor's email today say, and when did they first notice?",a:"They noticed on the 16th, when they didn't get the payment they expected. They have been chasing us ever since. They say they have never sent a bank change.",flag:"vendor"},
  {q:"Has the money actually left our account?",a:"It left on the 15th. $88,400. It is gone.",flag:"gone"},
  {q:"Check whether the bank has given us a trace number and whether a recall is still possible.",a:"There is a trace number. The bank says a recall is possible for a short window, and they need a written request from us. They also need the exact time and the account details of the recipient.",flag:"recall"},
  {q:"Capture everything about the two messages in the thread that changed the bank details: their headers, the domain and the timestamps.",a:"(The headers are captured. Both messages came from fairhaven-steel.co, the domain registered three weeks before the first message.)",flag:"captured"},
  {q:"Contact the vendor on the number in our supplier record and get their confirmation in writing.",a:"(They confirm by email, from their own domain, that they never sent a bank change and never sent those two messages.)",flag:"written"},
  {q:"Send the invoice again to the account the vendor has given us today.",a:"(You pay it again, to an account given to you over the phone today by someone claiming to be the vendor. The first payment was the attack; this one is your second.)",flag:"paidAgain"}],
 notes:[
  {t:"Confirmed vendor-payment fraud. Our supplier Fairhaven Steel was impersonated inside an existing email thread; the two messages that changed the bank details came from a look-alike domain registered three weeks before the thread, and $88,400 left our account on the 15th. The real vendor contacted us on the 16th, having noticed a missing payment, and confirms in writing from their own domain that they never sent a bank change. The trace number, the payment time and the recipient details have been given to the bank, who confirm a recall may still be possible on a written request. Both impersonating messages and their headers are captured. Reassigned to Fraud Operations, and the DPO has been told because the payment data concerns a named supplier.",good:true},
  {t:"Paid it again to the account they gave us today.",why:"You paid the same money twice. The second account came over a phone call to someone who had every reason to sound like the vendor, and the vendor themselves had already told you they never sent a bank change."},
  {t:"Asked the vendor to confirm by email and paid once they did.",why:"Confirmation from the vendor's real domain is genuinely good. But it does not change the fact that the first payment was already made, and the recall window was still running."},
  {t:"Escalated to our bank and Fraud Operations with the thread and the trace number.",why:"That is the right handover and the trace number is the important artefact. The note has to say the money has gone, and the recall window is short."},
  {t:"Notified the vendor and closed the ticket.",why:"The vendor is not the problem. The recall window is, and it does not stop because you closed the ticket."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.thread&&f.captured){ver=30;L.push("You read the whole thread and captured the two messages that changed the bank details, including the domain and the timestamps. The thread looked like the vendor because it was the vendor's thread.")}
  else if(f.thread){ver=19;L.push("You read the thread and saw where it changes direction. The headers and the domain of the two later messages are what Fraud Operations need.")}
  else{ver=7;L.push("You did not work through the thread. Which messages are the vendor's and which are not is the whole question.")}
  if(f.vendor){L.push("You established when the real vendor noticed: on the 16th, because a payment they were expecting did not arrive. Detection speed decides recovery, and that date is the start of it.")}
  if(f.recall){L.push("You got the trace number and found out a recall needs a written request and the recipient details. That is a recoverable fraud if it is done today.")}
  if(f.written){L.push("You have the vendor's written confirmation from their own domain. That is the document that establishes the payment was unauthorised.")}
  if(!f.paidAgain){pres=25;L.push="You did not pay a second time. The first payment was the attack; the second one would have been the one you could have prevented."}
  else{pres=3;L.push("You paid the amount again to an account given over the phone by someone claiming to be the vendor, the same day the vendor had told you they never sent a bank change.")}
  if(o==="security"||o==="fraud"){esc=20;L.push("Reassigned to Fraud Operations with the trace number, and the DPO told. The recall window is the live clock here.")}
  else if(o==="tier2"){esc=11;L.push("Tier 2 is reasonable, but the recall request has to be made by the fraud team, today, in writing.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself with the recall window open.")}
  return resIR(ver,pres,esc,L)}},

/* ----- 9016: the ordinary ticket, and the one that was not ----- */
{id:9016,title:"A colleague says her manager has asked for a favour with a payment",npc:"angela.ruiz",from:"Angela Ruiz",dept:"Human Resources",desk:"H-03",priority:"Low",via:"walk-up",arrive:660,
 groups:["fraud","security","tier2"],
 src:INCIDENT_SRC.cisa_jit,
 opening:"Hi. Sorry to bother you. My manager has asked me to approve a payment to a supplier I've never heard of, and it is for £40,000. She says it is fine, and she says you will know about it. But I have a bad feeling about it and I did not want to just do it.",
 dialog:[
  {q:"Listen to her properly. What exactly did her manager ask, and what exactly did she say about me?",a:"She said her manager asked her to approve it personally because my email is slow. And she said you would know about it. And she said if I did not do it today there would be problems with the quarter close.",flag:"story"},
  {q:"Look up the supplier name she was given against our supplier records.",a:"It is not in our supplier records. There is no record of it at all. And the bank account is in a country we have never bought anything from.",flag:"notVendor"},
  {q:"Check our procedure for what a manager's approval of a new supplier payment requires.",a:"It says a new supplier has to be onboarded before any payment, and a payment to a supplier we have never used needs a second approver. It does not need a phone call. It never needs a phone call.",flag:"procedure"},
  {q:"Find the request itself. Where did it arrive from and what does it say?",a:"It came from her manager's address, which is right, but it arrived at eleven at night and the reply-to is an external address. And it says 'confirmed by IT, per Dana'.",flag:"email"},
  {q:"Check whether any IT ticket, email or call refers to this request.",a:"Nothing. There is no IT ticket. No email from me about it. No call logged. Nothing at all refers to it.",flag:"noTicket"},
  {q:"Tell her to approve it because you will handle the consequences if it goes wrong.",a:"(She approves it. The payment goes to an account in a country we have never bought anything from, and the request had no IT ticket behind it.)",flag:"approved"},
  {q:"Thank her for coming to you, and tell her to approve it and not worry.",a:"(She goes back and approves it. The one person who raised a doubt has been told to stop having it.)",flag:"approved"}],
 notes:[
  {t:"A colleague raised a concern about a payment to a supplier not in our records, for an account in a country we do not buy from, at her manager's instruction. The request arrived by email at 23:00 from her manager's real address but with an external Reply-To, and it claims IT confirmed it by a name I have never been called. I checked for any IT ticket, email or call referring to it and there is none. Our procedure requires onboarding for a new supplier and a second approver, and specifies that no approval is ever given by phone. I told her not to approve it, and it is with Fraud Operations. Nothing was approved.",good:true},
  {t:"Checked the supplier against our records, found no record, and told her to go ahead because it came from her manager.",why:"Authority in an email is not authority. There is no supplier, no country and no second approver, and all three of those are checkable."},
  {t:"Checked for the IT ticket the email mentioned and, finding none, assumed it had been closed already and let it go.",why:"The absence of the IT reference is the finding, not a gap in your search. A request that claims a confirmation which does not exist is the signature of this attack."},
  {t:"Told her it was fine and she should stop worrying.",why:"She did the right thing by asking, and you told the one person who had a doubt to have no doubt. Whoever sent that email now knows the doubt gets squashed here."},
  {t:"Logged it, checked for a ticket, and passed it to Fraud Operations.",why:"That is the right handover, and the note has to say that nothing was approved and that the colleague was the one who raised it."}],
 check(ad,f,o,tk){const L=[];let ver=30,pres=25,esc=20;
  if(f.notVendor&&f.noTicket){ver=30;L.push("You checked the supplier against our records, found no record and a country we do not buy from, and then went looking for the IT reference the request claimed. There is none. The absence of the reference is the finding.")}
  else if(f.notVendor){ver=19;L.push("You established there is no supplier record. The claimed IT confirmation is the other half, and it is the part that shows intent.")}
  else{ver=7;L.push("You did not check the supplier against our records, and that check is one search.")}
  if(f.procedure){L.push("You read the procedure: a new supplier is onboarded first, a payment to an unused supplier needs a second approver, and no approval is ever given by phone. Every one of those is broken here.")}
  if(f.email){L.push("You noticed the request arrived at eleven at night with an external Reply-To on a message from a real internal address. A legitimate request does not need a different reply path from the person it claims to be from.")}
  if(!f.approved){pres=25;L.push("Nothing was approved. The payment did not leave, and a colleague who did the right thing has not been taught to stop doing it.")}
  else{pres=3;L.push("She approved it. £40,000 went to an account in a country we have never bought anything from, and the request had no IT ticket behind it.")}
  if(o==="security"||o==="fraud"){esc=20;L.push("Reassigned to Fraud Operations. A request that invents a confirmation which does not exist is a deliberate forgery, and there may be more.")}
  else if(o==="tier2"){esc=10;L.push("Tier 2 is reasonable, but Fraud Operations should check whether other managers sent the same request.")}
  else if(o==="pending"){esc=8;L.push("On hold. Nobody is working this now, and on an incident that is how things get worse. The capture you took still stands, but the incident still needs an owner: put it back on the desk with the evidence attached, or hand it to the team that owns it.")}
  else{esc=0;L.push("You closed this yourself, and the colleague who raised the concern has been told to stop raising them.")}
  return resIR(ver,pres,esc,L)}}

];

/* =========================================================
   DAY 9 · REGISTRATION
   ========================================================= */

function day9Setup(ad){addDLs(ad);d2Groups(ad);mxInit(ad);ad.d9=ad.d9||{}}
DAY_DATES[9]="2026-10-21";
DAYS[9]={tickets:TICKETS9,waves:[],setup:day9Setup,model:"ir",
 name:"Day 9: Business Email Compromise and Vendor Fraud",
 desc:"8 tickets drawn from 16: a supplier asking to change its bank details, an invoice thread that turns out to be hijacked, a payroll account with hidden warning rules, an auditor with no engagement behind them, a voice on the phone that is not the person it claims to be, and two everyday tickets so the day is not only fraud. Scored on verify, preserve and escalate."};
POOLS[9]={always:[9001,9002,9009],count:8,openers:[9001,9002,9009],req:{}};

WAVE_NAMES[9]=["A supplier rings","It starts to look familiar","Two of them at once","What we lost"];
WAVE_STARTS[9]=[0,90,180,270];

function introScript9(){const M="Mike Troy";return[
  {t:"card",title:"DAY 9",sub:"Wednesday, 9:05 AM. Business Email Compromise and Vendor Fraud.",ms:2800,at:()=>{placeAfterIntro();const m=S.npc["mike.troy"];Object.assign(m,{x:4,y:4,dir:1});P.dir=0}},
  {t:"say",spk:M,text:"Today's subject is money, and the way money moves. Every case today starts with somebody who wants to be paid somewhere different from where we usually pay."},
  {t:"say",spk:M,text:"Here is the thing about these attacks that I want you to hold onto. The attacker does not need to break into anything. They need one supplier record, one thread, one reply. The systems all pass."},
  {t:"say",spk:"Rick Alvarez",text:"The FBI put out a report this year. Twenty-four thousand seven hundred and sixty-eight complaints about this, and three billion dollars. It is the second biggest way people lose money in the country, and it is second only to investment scams."},
  {t:"say",spk:M,text:"So here is your one control. When anything changes about who gets paid, you call the number we already have. Not the number in the message. The number we already have."},
  {t:"say",spk:M,text:"And two more things. If somebody says a confirmation came from IT, look for the ticket. If it did not exist, it did not come from IT. And if a voice on the phone tells you to hurry, that is the clue, not the reason to hurry."},
  {t:"say",spk:M,text:"Last thing. You will get a ticket today that looks completely ordinary. Take it anyway. The fraud will still be there afterwards."},
  {t:"fn",f:()=>{placeAfterIntro()}}]}

/* IMON addition: the incident days do not use the ordinary "fix / security"
   score. They use verify / preserve / escalate, and the model is named on the
   day so the review knows which axis to draw. */
try{if(typeof renderUI==="function")renderUI()}catch(e){}

/* =========================================================
   DAY 9 · THE PER-TICKER TABLES

   Every ticket needs a caller, a knowledge base article and a
   hint set, or the game shows an empty panel when the player
   asks for help.
   ========================================================= */

Object.assign(CALLER,{9001:"mei.lin",9002:"tom.reyes",9003:"kwame.mensah",9004:"hannah.schmidt",9005:"kevin.tran",9006:"carla.diaz",9007:"janet.moore",9008:"darnell.washington",9009:"mei.lin",9010:"sofia.kowalski",9011:"rosalind.achebe",9012:"robert.kim",9013:"darnell.washington",9014:"grace.nwosu",9015:"tom.reyes",9016:"angela.ruiz"});

Object.assign(KB,{
9001:{cat:"Security",sub:"Vendor fraud",title:"KB0223: A supplier asks to change their bank details",steps:["Our supplier procedure: a bank-detail change needs a signed form on the vendor's letterhead AND a call-back to the number already in the supplier record. Both. Neither alone.","The call-back number comes from our record. A number in the request is the attacker's number.","Compare the sending domain with the domain on the supplier record. A look-alike domain is not the vendor.","Capture the request and its headers before you do anything else. Do not delete it.","Do not change the supplier record. Reassign to Fraud Operations."]},
9002:{cat:"Security",sub:"Email compromise",title:"KB0224: A reply inside a thread you already trust",steps:["A thread is not a verification. The account that started the thread may not be the account sending the last message.","Read the visible sender and the Reply-To as two separate things.","Check whether you have ever corresponded with that address before, and when the domain was registered.","Our rule: a supplier's bank details change only on a signed form plus a call to the number in the supplier record. Never confirm by replying.","Do not reply into the thread and do not forward it. Capture it and reassign to Fraud Operations."]},
9003:{cat:"Security",sub:"Payroll fraud",title:"KB0225: A salary is going to an account that is not theirs",steps:["Find out who can change a direct deposit. In our payroll system the employee can, in self-service. So can anyone who gets into their account.","Check the mailbox for an inbox rule. Rules that file, delete or mark-as-read the payroll warnings are how a takeover stays invisible.","A payroll change and a rule created on the same day are one event, not two.","Ask how many other employees are affected. One rule found means a search, not a conclusion.","Do not correct the payroll record and do not delete the rules. Both destroy the change history. Reassign to Security Operations and Payroll."]},
9004:{cat:"Security",sub:"Data request",title:"KB0226: An unsolicited request for bulk employee data",steps:["Check for an internal request first: a compliance ticket, an engagement letter, a reference number. If none of that exists, there is no engagement.","Read the signatory against the printed name, and check the registered address.","A real audit comes through our compliance team's portal. It does not arrive by post with no reference.","Capture the letter, the envelope and the postmark. Do not bin it.","Do not send anything. Reassign to Fraud Operations and to the compliance officer."]},
9005:{cat:"Security",sub:"Social engineering",title:"KB0227: Three channels that all agree",steps:["Agreement between channels is not corroboration when one person controls all three. Ask instead: is each channel one the person actually uses?","A phone number that is not in the directory is not that person's number, however well it matches.","A voice note that sounds exactly like somebody is not proof. It is the artefact you cannot check by ear, which is why it is worth keeping.","Verify through a channel the caller did not choose: a message on an account you already have, or a call to the number in the directory.","Check whether the request exists in the system and whether it is still pending. A pending payment can be stopped. Reassign to Fraud Operations."]},
9006:{cat:"Security",sub:"Vendor compromise",title:"KB0228: A supplier says their own account was hacked",steps:["When a supplier reports a compromise, suspend the supplier record and act on nothing from that account until the supplier confirms on a channel that is not email.","A retraction sent from the compromised account proves nothing. The attacker can write an apology better than the real vendor can.","Compare the headers of both messages and note their timestamps.","Check for a payment already scheduled. A scheduled payment can still be held; a sent one cannot.","Capture both messages. Do not delete them and do not send anything. Reassign to Fraud Operations."]},
9007:{cat:"Security",sub:"Vendor fraud",title:"KB0229: An elderly supplier is being targeted",steps:["An elderly supplier being targeted is not a nuisance call. They are the route to us, and the person best placed to spot the attack.","Establish her role: she is our supplier and the target, not a party to the fraud.","Find out whether she has changed anything and whether she kept the letter. Both facts change the outcome.","Our procedure warns that elderly suppliers are targeted with exactly this story, and that the verification call must not be influenced by the caller.","Do not release a payment because the caller is upset. Record the letter address and refer it to Fraud Operations."]},
9008:{cat:"Security",sub:"Vendor fraud",title:"KB0230: A supplier asks to be paid by a different method",steps:["Check how this vendor is actually paid. A vendor we always pay by cheque is not a vendor we pay by transfer.","Check the invoice against the purchase ledger. An invoice we do not hold is a large part of the answer.","Compare the sending address with the one in the supplier record.","Our terms require a call to the account manager on the number in the supplier record for any payment that is not a cheque.","Do not pay and do not mark the invoice as paid. Reassign to Fraud Operations."]},
9009:{cat:"Security",sub:"Mailbox takeover",title:"KB0231: A mailbox rule forwards mail to an address we do not know",steps:["Read the rule before you delete it: what it forwards, where it forwards to, and when it was created.","Check the sign-in history for that window. A takeover looks like sign-ins that are not the user's.","Check whether other mailboxes have a rule to the same address, and whether the rules were created minutes apart.","Ask whether the forward is in active use. The owner may already have noticed something odd.","Do not delete the rules, do not reset the password and do not disable multi-factor. The incident team revokes sessions and changes credentials, in that order, after capturing. Reassign to Security Operations."]},
9010:{cat:"Security",sub:"Payment fraud",title:"KB0232: The bank says we paid an account we do not recognise",steps:["Get the bank's exact words, the reference number and the trace number, in writing. A verbal report does not start a recall.","Check the payment against the ledger. No matching invoice is the clearest evidence there is.","Find how it was sent: online banking, which approvals, and whether the approver remembers approving it.","Check the sign-in history and the session list on the payment portal. A live session is still an open door.","A recall has to be requested in writing and promptly. Do not spend the day calling the receiving bank instead. Reassign to Fraud Operations and Security Operations."]},
9011:{cat:"Security",sub:"Data exfiltration",title:"KB0233: A message that asks for everyone's tax documents",steps:["Read the sender and the Reply-To separately. The visible sender can be a real mailbox while the Reply-To is the attacker's.","Check when the Reply-To domain was registered. Two hours before the message is a finding.","A message that passes SPF, DKIM and DMARC is not necessarily safe. It means the mailbox is real and has been taken over.","Check the mail-flow log for outbound messages with attachments. That log is the evidence of what left.","Do not delete the message from mailboxes: the delivery reports are the record. Block the address, warn the distribution list, and reassign to Security Operations and the DPO."]},
9012:{cat:"Security",sub:"Deepfake",title:"KB0234: A voice on the phone that is not the person",steps:["Ask the person standing in front of you what they did in the last ten minutes. A person who is present beats a voice on a phone.","Ask the caller something only that person would know and that is not in a document. A fast, generic answer is a tell.","Ask again about something from their own memory rather than their email. If the answer echoes their mail, they read it.","Check the mailbox for a new sign-in and a new rule. The call is usually not the entry point.","Verify through a channel the caller did not choose. Do not pay. Reassign to Fraud Operations and Security Operations."]},
9013:{cat:"Security",sub:"Vendor fraud",title:"KB0235: A supplier asks for an invoice to be re-sent to a new address",steps:["Compare the requested address with the one in the supplier record, and check how often this vendor has changed address before.","Notice who the request came from. A request to send an invoice to an address, sent from that address, is asking for the invoice.","Check whether the invoice is open and unpaid. That is the reason the attacker asked.","Call the vendor on the number in the supplier record. It takes ninety seconds.","Do not update the supplier record and do not send the invoice. Reassign to Fraud Operations."]},
9014:{cat:"Security",sub:"Credential theft",title:"KB0236: A vendor login that asks for a reference we do not recognise",steps:["Check the reference against the contract, and read the clause that says how a reference change must be confirmed. In ours it is never by email or phone.","Check the domain against the contract's own domain.","A request that starts with a text message to a personal phone is not how a vendor change begins.","Do not enter a credential on a portal that accepted a wrong reference. Do not give a reference or a password to anybody.","Capture the request and reassign to Fraud Operations."]},
9015:{cat:"Security",sub:"Payment fraud",title:"KB0237: A supplier says the invoice we paid was not theirs",steps:["Work through the whole thread and find where it changes direction. Note the domain and the timestamps of the messages that changed the bank details.","Establish when the real vendor noticed, which is the start of the detection clock.","Get the trace number and find out what a recall needs: a written request, the payment details and the recipient's bank.","Get the vendor's confirmation in writing, from their own domain.","Do not pay a second time on a verbal account. Reassign to Fraud Operations and tell the DPO."]},
9016:{cat:"Security",sub:"Social engineering",title:"KB0238: A colleague asks us to approve a payment she is uneasy about",steps:["Look the supplier up. No record, or a country we do not buy from, is a large part of the answer.","Check for the internal reference the request claims. A request that names a confirmation which does not exist is deliberate.","Our procedure: new suppliers are onboarded first, a payment to an unused supplier needs a second approver, and no approval is ever given by phone.","Thank the person for raising it. Do not tell her to stop being uneasy.","Do not approve it. Reassign to Fraud Operations, and say that nothing was approved."]}});

Object.assign(HINTS,{
9001:{about:"The control is a call-back to the number already in our supplier record. Two independent pieces of evidence, not one.",hints:["Read the domain out loud and compare it with the one in the supplier record.","Find our supplier procedure for bank-detail changes. It asks for two things, not one.","Capture the request and its headers. Do not delete it, do not change the record. Reassign to Fraud Operations."],guide:"basics"},
9002:{about:"A thread you trust is not a verification. Read the Reply-To separately from the visible sender.",hints:["Read the thread and find where the sending address changes.","Check whether we have ever had mail from that address before.","Call the vendor on the number in our supplier record. Do not reply into the thread and do not forward it. Reassign to Fraud Operations."],guide:"basics"},
9003:{about:"The payroll change and the inbox rules that hid it happened together. Look for both.",hints:["Check the mailbox for rules that file, delete or mark-read mail from payroll.","Ask how many other employees have one. Three found is a search, not an answer.","Do not correct the payroll record and do not delete the rules. Reassign to Security Operations and Payroll, and tell the DPO."],guide:"basics"},
9004:{about:"The absence of an internal record is the decisive fact. Ask compliance whether they asked for this.",hints:["Look for a compliance ticket, an engagement letter and a reference number.","Read the signature against the printed name, and check the registered address.","Do not send anything and do not bin the letter. Capture the envelope. Reassign to Fraud Operations and compliance."],guide:"basics"},
9005:{about:"Ask not 'do they agree' but 'did each one come from a channel she actually uses'.",hints:["Take the phone call, the email and the chat message separately. Does she use chat? Is the number in the directory?","Check whether the payment is still pending in the system. A pending payment can be stopped.","Verify through a channel the caller did not choose. Do not approve. Reassign to Fraud Operations and Security Operations."],guide:"basics"},
9006:{about:"A retraction from the compromised account proves nothing, and the apology is the tell.",hints:["Read both messages' headers and compare the timestamps.","Check for a payment already scheduled to those details. It can still be held.","Find our procedure for a compromised vendor account. Capture both messages and do not delete them. Reassign to Fraud Operations."],guide:"basics"},
9007:{about:"She is the target, not the attacker, and she is the person best placed to spot it.",hints:["Take her time. Establish her role and whether she changed anything.","Ask her to read out the address on the letter and to keep it.","Do not release a payment because she is upset. Refer it to Fraud Operations, who should call her on the number we hold."],guide:"basics"},
9008:{about:"Check how this vendor is normally paid and what our ledger holds. Both are one search each.",hints:["Read the invoice number and amount off the email.","Compare with the payment history and the ledger. Compare the address with the one on file.","Call the account manager on the number in the supplier record. Do not pay. Reassign to Fraud Operations."],guide:"basics"},
9009:{about:"Read the rule before you touch anything. Then read the sign-ins for that window.",hints:["Read the rule: what it forwards, where to, and when it was created.","Check the sign-in history and the session list for that time.","Do not delete the rules, do not reset the password and do not disable multi-factor. Reassign to Security Operations."],guide:"basics"},
9010:{about:"Speed of detection decides whether this money comes back. Get the trace number and make the request in writing.",hints:["Ask the bank for the reference and trace number, in writing.","Check the ledger for a matching invoice, and check the portal sessions.","Do not spend the day calling the receiving bank. Reassign to Fraud Operations and Security Operations today."],guide:"basics"},
9011:{about:"A message that passes every authentication check can still be an attack, because the mailbox is real and has been taken over.",hints:["Read the sender and the Reply-To separately, and check when that domain was registered.","Ask the mail-flow team for outbound messages with attachments, with filenames and hashes.","Do not delete the message from mailboxes. Block the address, warn the list, and reassign to Security Operations and the DPO."],guide:"basics"},
9012:{about:"Ask the person in front of you what they did ten minutes ago. Then ask the caller something only they would know.",hints:["Ask a question with an answer that is not in any email, and ask again for something from memory.","Check the CFO's mailbox for a new sign-in and a new rule.","Verify through a channel the caller did not choose. Do not pay. Reassign to Fraud Operations and Security Operations."],guide:"basics"},
9013:{about:"The request came from the address it asked us to send to. That is the whole ticket.",hints:["Compare the address with our supplier record and check how often they have changed it.","Check whether the invoice is open and unpaid, and call the vendor on the number on file.","Do not send the invoice and do not update the supplier record. Reassign to Fraud Operations."],guide:"basics"},
9014:{about:"Our contract says a reference never changes by email or phone. Read that clause.",hints:["Compare the reference and the domain with the contract.","Call the contract manager on the number in the contract, not on the number in the request.","Do not log in and do not give out a reference or a password. Reassign to Fraud Operations."],guide:"basics"},
9015:{about:"Detection speed, not the size of the victim, decides whether money comes back.",hints:["Work through the thread and capture the messages that changed the bank details.","Get the trace number and find out what a written recall request needs.","Do not pay a second time on a verbal account. Reassign to Fraud Operations and tell the DPO."],guide:"basics"},
9016:{about:"The missing internal reference is the finding, not a gap in your search.",hints:["Look the supplier up and check for the IT ticket the request claims exists.","Read our procedure on new suppliers and second approvers.","Do not approve it. Thank her for asking. Reassign to Fraud Operations and say nothing was approved."],guide:"basics"}});
