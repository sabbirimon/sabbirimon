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
    flags:["letIn"]}
};

/* ---------- State ---------- */
let banner=null,        // the persistent threat banner element
    live=null,          // the transient warning stack
    st={threats:0,seen:{},warned:{},banner:null,lastLevel:null};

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
function showBanner(t){
  if(!banner)mount();
  if(!t){if(banner){banner.hidden=true;banner.textContent=""}st.banner=null;return}
  if(st.banner===t.id)return;
  st.banner=t.id;
  banner.hidden=false;
  banner.className="tr-alert-banner "+SEV[t.sev||"crit"].cls;
  banner.innerHTML=
    '<span class="tab" aria-hidden="true">&#9888;</span>'+
    '<span class="tb"><b class="ttl">'+esc(t.who)+'</b>'+
    '<span class="tsub">'+esc(t.tell||"")+'</span>'+
    (t.safe?'<span class="tsafe">'+esc(t.safe)+'</span>':'')+
    '</span>'+
    '<button class="tx" data-tr-x aria-label="Dismiss alert">&times;</button>';
  banner.dataset.trId=t.id;
  st.threats++;
  bumpLamp();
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
    showBanner(t);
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
    if(!tk._trSeen){
      tk._trSeen=1;
      if(tk.contacted||tk.status!=="open")window.TRAlert.threat(tk.id);
    }
    // Escalate if the player takes one of the dangerous options.
    for(const fl of th.flags||[]){
      if(tk.flags&&tk.flags[fl]&&!tk["_tr"+fl]){
        tk["_tr"+fl]=1;
        window.TRAlert.warn(th.who,"That option is the one the attacker wants. "+(th.safe||"Stop and think about who you are really talking to."),"crit");
      }
    }
  }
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
    let best=null;
    for(const t of th){const x=THREATS[t.id];if(!best||SEV[x.sev].rank>SEV[best.sev].rank)best=x}
    if(best)window.TRAlert.threat(Object.keys(THREATS).find(k=>THREATS[k]===best));
  }
}

/* ---------- The loop ---------- */
let lastSeen=0;
function loop(){
  const g=game();
  if(g){
    watchTickets();
    watchDom();
    watchWaves();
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
