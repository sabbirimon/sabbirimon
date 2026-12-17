# Ticket Rush — Alerts, Real-Incident Days (7–12), Gameplay Gaps, Guide

Date: 2026-12-11
Repo: `sabbirimon-profile` (imon.com.bd), branch `main`

## Context

The Ticket Rush port from `ticketrushgame.com` is byte-faithful and complete: the original
six chapters, five mini games, four MP3s and WebAudio SFX were all verified by playing
the game. The four UI defects found earlier (sticky-bar overlap, mobile bar height, HUD
mismatch, missing IMON accent) are fixed and verified in the browser.

What followed was **new** work the owner asked for, in the order asked:

1. **Alerts and warnings when under attack** — the game had no feedback layer that says
   "this caller is an attacker" or "you just did the dangerous thing".
2. **Extra levels / tasks** — new content for the game.
3. **Find gaps in main gameplay and features.**
4. **Plan everything first, then build from the plan.**
5. **Update the `.md` files for this build.**
6. **"add many more days and scenarios … try to match real incidents first, then you can
   put hypothetical scenarios with new tasks or levels"** — with **AI / agent scenarios**,
   **what issue or scenario faces major AI labs or model providers**, and **some sci-fi
   ones too — but realistic**.

So the content scope grew from one new day to **six new days (Days 7–12)**, ordered
*real incidents first, then clearly-labelled hypotheticals*, plus a whole new AI/agent
chapter arc.

### The research that shapes the content design

Every researched scenario resolves to the **same three-step first response**, which maps
cleanly onto the existing Tier-1 game loop:

> **VERIFY** (identity via a channel *you* control, exact error string, exact artefact)
> → **PRESERVE** (never delete the payload; capture raw headers / transcripts / snapshots
> *before* remediation) → **ESCALATE** (to the right owner: Fraud, SecOps, AppSec, DPO)

And in almost every scenario the **tempting game action destroys evidence or causes
harm** — delete the malicious email, restart the box, click "Approve" on the OAuth
consent, patch the config yourself, wipe and reinstall, "just re-run the prompt". That
gives the new days a distinct scoring axis from Days 1–6:

| Existing axis (Days 1–6) | New axis (Days 7–12) |
|---|---|
| Fix40 / Security30 / Note15 / Speed15 | **Verify35 / Preserve30 / Escalate20 / Note15 / Speed15** |
| "Did you find the right cause?" | "Did you *not* destroy evidence and hand it to the right team?" |

**Scoring rule for the new days:** a player who correctly escalates without touching the
evidence scores *higher* than a player who finds a technical fix. A password reset
without checking inbox rules / OAuth grants / sessions is **partially correct**, not
correct. This is the escalation-boundary insight the research produced, and it is what
makes the new chapters teach something Days 1–6 do not.

### New day arc

| Day | Title | Anchor incidents | Real / Hypothetical |
|---|---|---|---|
| 7 | Incident Response | MGM/Scattered Spider (identity-led entry), Storm-0558 forged tokens, Arup deepfake CFO, Colonial Pipeline legacy VPN | Real |
| 8 | Ransomware & Recovery | WannaCry/NHS £92M, Change Healthcare $22M, Akira/Play "Ghost Ransomware" vs Veeam, MOVEit CVE-2023-34362 | Real |
| 9 | Business Email Compromise & Vendor Fraud | FBI IC3 2025: 24,768 BEC complaints / $3.05B, PowerSchool→Moveate vendor breach, vendor invoice / bank-detail change | Real |
| 10 | Identity & Access Attacks | Scattered Spider help-desk social engineering, MFA push bombing, SIM swap, Citrix Bleed CVE-2023-4966, OAuth consent phishing (UNC6395 Salesloft) | Real |
| 11 | Cloud, Third-Party & Supply Chain | tj-actions/changed-files CI secret leak, public S3 bucket bank-transfer leak, toolchain CDN / model artefact poisoning, MCP server supply chain | Real |
| 12 | AI & Agent Ops | OpenAI Atlas prompt-injection, postmark-mcp BCC exfil, MCP OAuth token leak, malicious HF pickle checkpoint, Replit agent deleted prod DB, shadow-AI / seat audit, CUDA OOM, post-quantum migration, agentic coworker | Real + **clearly-labelled Hypothetical** |

Days 7–11 are **real incidents**. Day 12 is the AI/agent chapter: real AI-lab and
model-provider incidents plus **explicitly-labelled hypothetical near-future** scenarios
(post-quantum crypto migration storm, agentic coworker with production credentials,
deepfake voice verification defeat, OT/IoT service tickets) — all grounded in published,
dated research (NIST IR 8547, arXiv POLARIS, UK AISI incident report).

**Per-day ticket budget:** 8 playable tickets per day, drawn from a pool of 14–19
authored tickets (so no two shifts are identical), matching `POOLS[n]`'s existing
`{always, count, openers, req}` shape.

### The final chapter and ticket counts

| Day | Authored tickets | Played per shift |
|---|---|---|
| 1 | 26 | 10 (6 on Beginner) |
| 2 | 25 | 8 |
| 3 | 25 | 8 |
| 4 | 23 | 8 |
| 5 | 24 | 8 |
| 6 | 9 | 8 |
| 7 | 18 | 8 |
| 8 | 16 | 8 |
| 9 | 16 | 8 |
| 10 | 18 | 8 |
| 11 | 14 | 8 |
| 12 | 19 | 8 |
| **Total** | **233** | |

### Audit findings that shaped the plan

**Real bugs (P0):**

| # | Bug | Evidence |
|---|---|---|
| B1 | `CALLER[3012]` missing → FixFlow's Caller button renders `data-u="undefined"`, opening "No user record found for **undefined**" | `ticket-rush.js:1029` reads `CALLER[tk.id]`; `3012` absent from every `Object.assign(CALLER,…)`; Amara Diallo *is* a real AD user |
| B2 | The "notify me" email form fakes success — `const r={ok:true,status:200}` with no fetch. It always says "You're on the list. We'll email you." but nothing is ever sent | the port removed the `/api/notify` endpoint |
| B3 | `WAVE_NAMES`/`WAVE_STARTS` were keyed by **wave count**, not by day. Every shift of 8 tickets → 4 waves → Day-4 names; 10 tickets → Day-5 names. The hand-authored `WAVES1`/`WAVES2` were dead data | `DAYS[n].waves` was never read anywhere |
| B4 | Day 3 and Day 4 descriptions were wrong on screen: "drawn from 10" (actual 25) and "5 tickets" (actual 8 drawn from 23) | |

**Gameplay depth gaps (P1):**

- Expert had **no per-ticket variants** — only one expert rule existed (hint suppression).
- Two incompatible scoring models: normal = Fix40/Sec30/Note15/Spd15; Day 4 = Fix30/
  Proc25/Sec15/Note15/Spd15. `waveStats` handled the second correctly via `t.result.max`,
  but `reviewCalc.parts` hardcoded `/30` and `/40` and omitted `proc` entirely.
- `dayLocked()` returned `false` unconditionally, so `unlockNote()`/`unlockLine()` were dead
  and the "Close at least one ticket to unlock Day N" copy described a gate that did not
  exist.
- Beginner got a free 15/15 Speed.
- `POOLS[3].always` pinned 5 of the 8 slots, so Day 3 had only 3 slots of real variety.

**Mini-game gaps:**

- `ppUnlocked()` was `function ppUnlocked(){return true}` — the whole level-gating/star
  progression design was dead code.
- `ppAnswer` scored a **correct** answer as `pts=0` **and** counted it as a miss when the
  player held 3 hints.
- Plug It In had only **12 connectors** and a round deck of 12 — the thinnest content of
  the five; no difficulty ramp.
- No mini game kept a persistent wrong-answer list across runs.
- `qg-quit` did not `cancelAnimationFrame(paRaf)` — the Port Authority canvas loop leaked
  on exit.
- `ARC.pick` was set by deep links but never read, so `#play/arcade/phish` landed on the
  hub instead of launching the game.

### Decisions the owner made

- **Day 7+ gets its own review.** Day 6 keeps the certificate. New days are content not
  present upstream.
- **The notify form gets a real endpoint** — a Worker route backed by the existing D1
  database, not a localStorage fake.
- **Full freedom on content** — "you can do whatever you want, I gave you full freedom".

### Build constraints (verified)

- `scripts/check-precache.mjs` only validates files **already listed** in `docs/sw.js`;
  it never scans the tree. New files must be hand-added to `docs/sw.js`.
- `scripts/version-assets.py` rewrites the `FILES` array in `sw.js` with the regex
  `[.\w/-]+\.(?:js|css|json)` — a new entry **must** be a plain relative path in the same
  string style, or the SW will fetch a stale un-versioned URL. It raises `SystemExit` if
  the FILES regex does not match exactly once.
- `scripts/check-site.py` resolves every local `href`/`src` to a file on disk and fails if
  missing. It also validates balanced tags and anchor fragments.
- `worker/index.js` needs **no** change for a new static file — the asset binding serves
  it and the generic `.js` cache rule applies.
- The Worker already has `env.COURSE_DB` (D1, "imon-world"), `env.COURSE_KV`, and
  `env.COURSE_BUCKET`, with `worker/migrations/0001_edge.sql` defining the tables.
- `docs/site-public.js` is about privacy/consent + metrics, **not** navigation. The
  ticket-rush nav is built in `ticket-rush.js` from the `SITE` array, `siteNav()`,
  `PAGE_PATHS`, and the hardcoded IMON bar.

### The re-sync rule

The ported `ticket-rush.js` is kept **re-syncable from upstream**: every IMON addition
lives either in `alert.js` (a separate file) or in clearly-marked `/* IMON addition */`
blocks, so a future upstream refresh does not produce a merge conflict. As of this build
the file carries **101** such markers.

---

## Plan

### Phase 1 — The alert layer

`docs/ticket-rush/alert.js` carries the alert layer and the `THREATS` table: 103 entries,
each naming a severity, a tell and a safe move. The CSS matches the game's own pixel
language (3px `--edge` border, 2px hard offset shadow, `Silkscreen` for labels), reuses
the IMON accent, and honours `prefers-reduced-motion` and `phonemode`.

The game side hooks in through the `window.TicketRush` bridge: a password reset, a
recovery key read, a recovery key sent to a third party, an account unlock, and the first
contact with a ticket (so the banner raises when an attack scenario opens).

### Phase 2 — The P0 bugs

- **B1** `CALLER[3012]` → `Object.assign(CALLER,{3012:"amara.diallo"})`.
- **B2** notify form → a real `POST /api/notify`, backed by a new migration
  `worker/migrations/0002_notify.sql` and a new `handleNotify(request, env)` in
  `worker/api.js`. If the fetch fails the form says so plainly rather than claiming
  success.
- **B3** wave names keyed **by day**, with the hand-authored `WAVES1`/`WAVES2` used again
  for Days 1 and 2.
- **B4** Day 3/4 descriptions corrected to the real pool counts.

### Phase 3 — The six new days (7–12), real incidents first

Each chapter is **its own file** — `days-incidents.js`, `days-ransom.js`, `days-bec.js`,
`days-identity.js`, `days-supply.js`, `days-ai.js` — so the ported game file stays
re-syncable and a chapter can be edited without a 1.4 MB merge.

- **Ticket schema** — same shape as Days 1–6, plus two optional fields used only by the
  incident days: `src` (a short source tag, e.g. `"CISA AA23-320A"`) and `hypo:true`
  (marks a ticket as a clearly-labelled hypothetical, shown as a chip in the panel).
- **New scoring axis** — `DAYS[n].model` picks `MODELS.ir` (Verify35 / Preserve30 /
  Escalate20 / Note15 / Speed15) instead of `MODELS.fix`.
- **Outcome variation** — "escalated to the right team" is a *winning* outcome, scored as
  a full Escalate point, not a half-result.
- Per day: the `TICKETS<n>` pool, a `KB`/`HINTS`/`CALLER` entry for **every** ticket, a
  `DAYS[n]` entry, a `POOLS[n]` entry, a `day<n>Setup()`, an `introScript<n>()` briefing
  and a shift review that scores the new axis and names the incident each scenario came
  from. **Day 6 keeps the certificate.**
- The wave-name table is extended per new day.

### Phase 4 — The gameplay gaps

- **Unify the scoring model** — `reviewCalc.parts` now reads `t.result.max` the way
  `waveStats` already did, so Day 4's `proc` row and the incident days' rows all appear.
- **Make `dayLocked()` real** — a day unlocks the next when at least one ticket is
  closed, matching `endShift`'s actual behaviour.
- **Expert difficulty depth** — a second cause on the troubleshooting tickets. The
  `EXPERT2` table holds 8 entries (4001, 4006, 4007, 4009, 4013, 4017, 4022, 4023); a
  ticket is not "fixed" until the second problem is sorted too, the second problem
  survives a save and reload, and the close-out note asks about it.
- **Mini-game content** — `ppUnlocked(level)` gates levels so stars mean something;
  `ppAnswer` no longer scores a correct answer with three hints as zero points *and* as
  a miss; Plug It In grew from 12 connectors to 35 with a difficulty ramp; all five mini
  games keep a persistent wrong-answer list; `qg-quit` cancels the canvas loop; `ARC.pick`
  makes a deep link launch the game instead of landing on the hub.
- **Day 3 variety** — the pool no longer pins most of the shift's slots.

### Phase 5 — The gameplay guide

`docs/ticket-rush/guide.html` is a real page (not a hash route) documenting:

- the 5-step ticket loop and the orientation tour;
- **both** scoring models, side by side;
- the verified outcome-variation examples;
- the rules of all five mini games;
- the alert system (what it warns about and why);
- **"The twelve chapters and the real incidents behind them"** — a table of every chapter
  with its source incidents and their URLs, and a chip marking which tickets are
  hypothetical. This is the page that makes the "real incidents first, then hypotheticals"
  promise checkable by the reader.

Registered in `scripts/build-sitemap.mjs`, precached in `docs/sw.js`, and linked from the
IMON bar.

### Phase 6 — Tests and docs

`tests/ticket-rush.test.mjs` grew from 7 tests to **40**, covering:

- all 12 days and all 233 tickets, and **global ticket-id uniqueness**;
- the chapter files loading in the right order;
- every new chapter registering its day, pool, setup and intro script;
- the incident days using the incident model and Days 1–6 keeping the desk model;
- `dayLocked()` being real and the review breakdown reading `t.result.max`;
- every ticket of Days 7–12 having a KB entry, a hint and a caller;
- `CALLER[3012]` being present;
- every ticket of Days 7–12 being reachable from its pool;
- the alert layer being loaded, styled, precached and covering the new chapters;
- the mini-game fixes and the Day 3 variety;
- the Expert second-problem mechanic being wired end to end;
- the notify endpoint really being implemented on the Worker;
- the guide page being published and registered;
- the visual settings — font, text size, picture size and movement — being real CSS
  and not just data attributes, and the keyboard zoom and the picture-size setting
  being the same control;
- every mini-game question carrying its own id, so a miss marks only that question;
- every chapter naming and timing its own waves.

### Phase 7 — Ship

Commit in logical chunks, then push **private-source first, then origin** (the owner's
standing rule). Deploy the Worker with the new migration applied:
`wrangler d1 migrations apply imon-world --remote` before the Worker deploy, so
`/api/notify` has its table.

### Phase 8 — Visual customisation

The owner asked for "settings for fonts, size and other visual customization settings".
The Settings sheet now carries a **How it looks** panel with four controls:

| Control | Options | What it changes |
|---|---|---|
| Reading font | Pixel (the original) / Readable (a plain sans) / System mono | `--tr-body-font` and `--tr-ui-font`. The readable face swaps the body copy to Mulish but keeps the labels in the pixel face, so the game keeps its character. |
| Text size | Small / Normal / Large / Largest | `--tr-body-size`, and the derived sizes that follow from it. |
| Picture size | Tiny / Small / Normal / Large / Huge / Giant | `window.ZOOM`, the integer step `resize()` reads to scale the office canvas. The six options map exactly onto the keyboard's five steps plus the default, so the two controls agree. |
| Movement | On / Off | `--tr-motion`, and `prefers-reduced-motion` sets it to off by itself. |

Settings are stored in `localStorage` under `ticketrush-visual` and applied **before the
first frame**, so a saved choice does not flash the old look on reload. "Put the look back
to normal" restores every control at once.

The picture-size setting and the `-`/`+` keyboard zoom are the same control: pressing a
zoom key updates the setting, and changing the setting updates the screen, so the panel
can never disagree with what is on it.

---

## Verification

- `node --test tests/*.test.mjs` → **1200 tests, 1200 pass, 0 fail**.
- `node scripts/check-precache.mjs` → every one of the 392 precached files is on disk.
- `python3 scripts/check-site.py` → 427 HTML pages, 779 local asset/anchor targets.
- Browser (Chrome DevTools MCP) at 1440×900 and 390×844:
  - the alert banner raises on an attack scenario; the threat lamp increments;
  - **each** of Days 7–12 runs end to end: intro plays, tickets draw, the review panel
    appears and scores the right axis, and the wave names match the day;
  - a Day 12 hypothetical ticket visibly shows its chip;
  - the guide page renders and lists all twelve chapters with their source incidents;
  - all five mini games still launch and play.
- The Expert second-problem mechanic was verified end to end on ticket 4022 (cause
  `port`, second problem `mic`): the ticket refuses to be "fixed" after the first cause,
  the reveal line appears in the transcript, turning the microphone on in Settings →
  Privacy clears it, the note form asks about the second problem, and the grade shows
  `note` raised to 25. Both restore cases were checked: a solved stage stays solved and
  an open stage stays broken.

## Critical files

| File | What it holds |
|---|---|
| `docs/ticket-rush/ticket-rush.js` | the ported game, plus 98 marked IMON additions |
| `docs/ticket-rush/alert.js` | the alert layer and the 103-entry `THREATS` table |
| `docs/ticket-rush/days-incidents.js` … `days-ai.js` | the six new chapters, one file each |
| `docs/ticket-rush/guide.html` | the gameplay guide and the incident table |
| `docs/ticket-rush/ticket-rush.css` | the alert styles and the arcade missed-list panel |
| `worker/api.js` | `handleNotify` |
| `worker/index.js` | routes `/api/notify` |
| `worker/migrations/0002_notify.sql` | the `notify_signups` table |
| `docs/sw.js` | precaches the new files |
| `scripts/build-sitemap.mjs` | registers the guide page |
| `tests/ticket-rush.test.mjs` | the 40 tests |
| `plan.md`, `BUILD-PROGRESS.md`, `DEVELOPMENT.md` | these docs |

## Research source index

The full list of published sources behind every scenario is in the guide page itself, at
`/ticket-rush/guide.html`, under "The chapters". The short index:

- **Help-desk social engineering** — CISA AA23-320A Scattered Spider.
- **BEC** — FBI IC3 2025 report (24,768 complaints / $3.05B adjusted losses); Nacha
  three-year total; FBI IC3 PSA 2023-232.
- **Ransomware** — WannaCry/NHS (CREST, ~£92M / 80,000 devices); Change Healthcare /
  UnitedHealth ($22M, ~6 TB); MGM/Scattered Spider; Akira & Play "Ghost Ransomware";
  Veeam backup-targeting research (89%); CISA/FBI 3-2-1-1-0 guidance.
- **Data exfiltration / extortion** — MOVEit CVE-2023-34362 (CISA AA23-158A, Google
  GTIG); Cl0p; Netskope insider-sync case.
- **Third-party / supply chain** — SolarWinds/SUNBURST; Capital One; tj-actions
  changed-files (23,000+ repos); CISA contractor `Private-CISA` AWS GovCloud key leak;
  PowerSchool/Moveate.
- **Cloud misconfiguration** — UpGuard India bank-transfer PDFs in a public S3 bucket
  (~273,000 PDFs, 38 lenders); EmeraldWhale open-bucket credentials (15,000).
- **Identity** — Storm-0558 (Microsoft MSRC + CSRB); Citrix Bleed CVE-2023-4966; OAuth
  consent / device-code phishing (Microsoft Entra, ProofPoint); UNC6395 Salesloft Drift
  OAuth theft; SIM swap (FBI / T-Mobile $33M settlement); MFA push bombing.
- **AI / agents** — OpenAI "Hardening Atlas against prompt injection"; Simon Willison
  "the lethal trifecta"; Unit 42 "Web-Based IPI Observed in the Wild"; Google Security
  Blog prompt injections on the web; UK AISI unsanctioned agent behaviour; Snyk
  postmark-mcp; GHSA-6qxp-vccf-f47h (MCP OAuth); GHSA-2r68-g678-7qr3 (MCP scope bypass);
  malicious HF pickle checkpoints; CISA Shai-Hulud npm alert; Samsung generative-AI ban;
  KPMG/UniMelb shadow-AI study; Veracode 2025 GenAI Code Security Report (45%); Replit
  production deletion; NVIDIA unified-memory OOM.
- **Grounded hypotheticals** — NIST IR 8547 (PQC transition, 2030/2035); arXiv POLARIS;
  arXiv "Securing the Agent"; UK AISI containment failure.

---

## Build status

Everything in Phases 1–6 is built and verified. What was actually done, and what it
changed, is recorded here so the plan above stays a design document and this section
stays the truth.

### What shipped

| Phase | State | Notes |
| --- | --- | --- |
| 1 — Alert layer | Done | `alert.js` with 103 `THREATS` entries, CSS in the game's own pixel language, wired through the `window.TicketRush` bridge. |
| 2 — P0 bugs | Done | `CALLER[3012]`, the real `/api/notify` endpoint with its migration, per-day wave names, and the Day 3/4 descriptions. |
| 3 — Days 7–12 | Done | Six chapters, 101 new tickets, each with a KB entry, a hint, a caller, a source tag and — where the scenario is invented — a `hypo:true` chip. |
| 4 — Gameplay gaps | Done | One scoring model driven by each ticket's own `max`; `dayLocked()` made real; Expert variants; the mini-game fixes. |
| 5 — Guide | Done | `/ticket-rush/guide.html`, registered in the sitemap and the service worker, linked from the nav. |
| 6 — Tests and docs | Done | 42 Ticket Rush tests, 1,202 across the repository, all green. |
| 7 — Ship | Done | Commits pushed to `private-source` then `origin`; the edge deploy ran green and the health check answered. Both D1 migrations are applied, so `/api/notify` and `/api/contact` are live. |
| 8 — Visual customisation | Done | The Settings sheet carries a "How it looks" panel: reading font, text size, picture size and movement. Saved, applied before the first frame, and reset in one click. |
| 9 — IMON branding of the site pages | Done | The site pages read as IMON's own product and credit the upstream author as the original creator. The footer carries the IMON mark with the game's name behind it, the nav has an IMON.world entry, a fifth footer column carries the site's own sections, and the social row points at IMON's GitHub, YouTube and Facebook. IMON has no public email, so "get in touch" is a GitHub issue on the source repo and the contact form posts to a real endpoint. |

### The branding split, and why

The owner asked for the game to become IMON's own with the site's sections in it. Two
questions came out of that: whether the wordmark should be IMON-first or keep "Ticket
Rush" first, and whether the in-game screens should be rethemed too. Neither was
answered, so the split the code already implied was taken:

- **The in-game screens stay Ticket Rush.** They are the simulation — Ridgeline
  Logistics, its own help desk, its own employees. Re-theming them would rename the
  fiction rather than the product, and the fiction is what makes the game teach
  something.
- **The site pages around the game become IMON's.** The header, the nav, the footer,
  the About page and the contact routes are the site's chrome, and those now read as
  IMON.world with the game as one of its sections.

The wordmark keeps "Ticket Rush" as the product name because that is what people call
it, but it sits behind the IMON mark and points home. The credit to the upstream author
was never removed — it moved from the footer's "made by" to the About page's contact
section and the footer credit line, where it says plainly that he made the original and
IMON ported, extended and hosts it.

### What the build turned up that the plan did not

Five things changed while building. Each was a real defect, found by playing the game
rather than by reading the code.

**The alert banner warned about attacks that had not started.** The check that decides
to raise the banner looked at `status !== "open"`, but every ticket starts as
`"waiting"`, so the whole 103-entry threat table fired on the first frame of the shift
and the last ticket in the pool won. The banner also lost track of which ticket it was
about — `THREATS` carries no id, the id is the key it is stored under — so it stamped
`"undefined"` onto the element and the close-the-ticket check could never match it.
The banner now names only a ticket that has arrived, and the id is threaded through to
it. Starting a second shift in the same tab also kept the previous shift's banner on
screen; the banner, the threat count and the "already warned" list all belong to one
shift, so they are cleared when the ticket set changes.

**The incident days needed a fourth channel.** A ticket that arrives by email has
nobody to phone and nobody at the desk. It arrives as a real message in the Ridgeline
Mail inbox and is worked from FixFlow. Quick actions used to be reserved for
`via:"ticket"`, which left the email tickets with no way to be asked anything at all,
so every flag their `check()` reads could never be set. On these tickets the message
*is* the evidence — the look-alike domain and the mismatched reply address — so the
mail pane shows the raw headers.

**A ticket could be closed for full marks without being asked a single question.**
Open FixFlow, pick "Reassign to Security Operations", done — 100/100 on the CFO
impersonation call. The scenario is about what you find out, so finding nothing out
cannot be a full score. A ticket now cannot close until something has been asked.
Day 4 troubleshooting and equipment jobs are exempt: there the screen is the question.

**A walk-up ticket with nobody to walk up threw on arrival.** Five of the incident days
are people who are not in the cast — a caller who rang in, a note found on a share.
They still talk at the desk; they just have no avatar.

**The day path was a promise with nothing behind it.** The title screen said "Finish
Day 1 to unlock the next one" while all twelve chapters were live buttons, so a new
player could click straight into Day 12. The gate now holds in three places — the
picker, the click handler and the launcher — and the path shows padlocks on the
chapters you have not reached. The function that draws the chapter grid had been
written for a screen that was never built and sat as dead code; it is now the
**chapters** sheet, on `C` from the title screen.

**The zoom keys the HUD advertised were dead for most of the game.** The `-` and `+`
handlers sat at the bottom of the keydown handler, *below* the `if(S.dlg){…return}`
block — so they did nothing during any dialogue, which is most of the game. The block
now sits above the dialogue handler. The same fix revealed that the keyboard zoom and
the picture-size setting were two controls for one thing, so they now stay in step.

**Two Trust or Verify questions shared an id.** `qgQid` built the id from `q.ask`,
a field no `TV_CALLS` entry has, so the third segment of every id read `undefined` and
two questions that shared a caller and a channel collided. The id is now built from
`q.id` — the "how they proved themselves" line — and all 24 questions are distinct.
Before the fix, a miss on one question marked the other one wrong as well.

**The mini games promised more than they held.** The labels said "10 emails" and
"Twelve connectors" when the decks held 14 and 35, and Plug It In was the thinnest of
the five mini games with no difficulty ramp. The copy now matches the content, and
Plug It In grew from 12 connectors to 35.

**The Settings panel was invisible.** The visual-settings code emitted a whole set of
classes — `.visbox`, `.visrow`, `.vislabel`, `.visopts`, `.visnote`, `.vish` — and not
one of them had a CSS rule, so the controls rendered as unstyled text. They now wear
the game's own pixel language.

**One thing that looked like a bug was not.** The "On" button in the settings panel
renders red, which reads as a warning. It is the game's own seasonal palette:
`html.winter{--bar:#9e2b25}` in December, and the selected state uses `--bar`. The
computed style was checked before touching it, and nothing was changed.

### The scoring rule, restated

The new chapters do not score "did you find the right cause". They score:

| Category | Points | What earns it |
| --- | --- | --- |
| Verify | 35 | Identity confirmed through a channel you control, against an exact error string or an exact artefact. |
| Preserve | 30 | The payload is intact — raw headers, transcripts and snapshots captured *before* remediation. |
| Escalate | 20 | Handed to the right team. Handing an incident off cleanly is a winning outcome, not a half-result. |
| Note | 15 | A resolution note that names what you did. |
| Speed | 15 | Time on the clock. Deliberately the smallest part of the score. |

A password reset without checking inbox rules, OAuth grants and live sessions is
**partially correct**, not correct. That distinction — what you verified versus what
you assumed — is what the incident chapters teach, and what the desk chapters do not.

## Project guides refresh
Refresh the four public project guides from published releases. Include setup, common troubleshooting and update verification. Check downloads and production copies.
