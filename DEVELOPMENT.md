# IMON World

A buildless GitHub Pages site in `docs/`, with original pixel scenery, browser games, visitor-local weather, and daily public content. The profile README and its animated artwork live at the repository root and in `assets/`.

The canonical production address is [imon.com.bd](https://imon.com.bd/), with [Gridworks](https://imon.com.bd/gridworks/) at `/gridworks/`. The custom domain has a valid TLS certificate, HTTPS enforcement is enabled, and `www.imon.com.bd` redirects to the canonical apex domain. Repository and source-code links continue to point to GitHub.

## Where the site is hosted

The site is published twice, on purpose.

**GitHub Pages** serves it today. `.github/workflows/pages.yml` tests and deploys `docs/` on pushes to `main`, manual runs, and daily at **06:15 Asia/Dhaka** (`00:15 UTC`). This is the known-good path and it stays in place.

**Cloudflare Workers** with static assets is the path the site is moving to. `.github/workflows/cloudflare.yml` publishes the same `docs/` folder to the edge, with the Worker in `worker/index.js` and the configuration in `wrangler.jsonc`. The files are the same files; the hosting is a copy.

The apex still points at GitHub Pages. Switching it to the Worker is a DNS change, and moving it back is a DNS change in the other direction — nothing is rebuilt either way. The reasoning, the free-tier arithmetic and the three ways back are in [`docs/HOSTING.md`](docs/HOSTING.md).

The edge Worker does the things a static host cannot:

- **The cache policy.** One place decides how long each kind of file is kept: pages ten minutes at the edge, scripts an hour at the edge and a day in the browser, images a day at the edge and a week in the browser, and `sw.js` never at all. The `s-maxage` is the edge TTL and `max-age` is the browser TTL; they are different on purpose.
- **The security headers**, applied to every response including the ones the asset store serves.
- **The old addresses of the site**, which move with a `301`.
- **A small API under `/api/`**, which is the only path that wakes the Worker for every request. Everything else is served from the asset store without the Worker running.

The Worker needs no shared state between requests, so anything that has to remember something belongs in KV, D1, R2 or a Durable Object.

The deployment needs two repository secrets, `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`. The token can write to the Worker, so it is a secret and never appears in the code. Until it exists, the edge workflow cannot publish and the site stays on GitHub Pages, which is a perfectly good place for it to be.

### The two addresses of a page

A page on this site is addressed two ways, and which one is which matters before changing a
link, a canonical tag or the sitemap.

**The address of a page is the name of the file on disk.** `/courses.html`,
`/ticket-rush/guide.html`, `/lab.html`. That is what goes in the sitemap, in the
`<link rel="canonical">` of the page, and in `docs/llms.txt`.

**The asset store prefers the address without the extension.** A request for
`/ticket-rush/guide.html` comes back as a **`307`** to `/ticket-rush/guide`, and
`/ticket-rush/guide` is then served with a `200`. This is Cloudflare's rule, not the
Worker's, and it applies to every page on the site: 40 of the 52 sitemap entries take
this hop.

The hop is deliberate. Commit `3bb4fe0` fixed a redirect loop that used to make the
course catalog unreachable: the asset store moved `/courses.html` to `/courses`, and a
Worker rule of its own moved `/courses` back to `/courses.html`, and a reader went round
and round until the browser gave up. The rule now is that **the Worker only redirects
addresses that have no file of their own** (`REDIRECTS` in `worker/index.js`), and an
address that does have one is served. So `/catalog` is moved to `/courses.html`, the
asset store moves that to `/courses`, and the reader has the catalog in two hops. The
`tests/edge-worker.test.mjs` test walks every address the site answers and fails if one
comes back to where it started, so the loop cannot come back unnoticed.

Two things follow:

- A `307` on a `.html` address is **not a broken link**. Check the chain, not the first
  hop. `curl -sL -o /dev/null -w "%{url_effective} %{http_code}\n" <url>` follows the
  chain and shows where the reader actually lands.
- Do not add a Worker's own `301` for an address that has a file. That is what makes the
  loop. `REDIRECTS` and `DIRECTORY_PAGES` are the only two places a Worker redirect
  belongs, and neither may name an address that exists in `docs/`.

The sitemap lists each page once, by its file name. `scripts/check-site.py` fails if two
entries name the same page, so the short address and the file name can never both appear
in the sitemap.

## Run and check

Use Node.js 22+ and Python 3.10+. The site has no npm runtime dependencies.

```sh
python3 scripts/serve.py
```

Open `http://127.0.0.1:4173/docs/`. Assets, module imports, the manifest, and the service worker use relative URLs so the site works at both the custom-domain root and the local preview path. Test keyboard and touch controls, narrow screens, reduced motion, dialog focus restoration, and offline reload after a successful first visit.

```sh
node --test tests/*.test.mjs
python3 scripts/check-site.py
```

The static checker validates local references, imports, offline assets, source HTML IDs, daily data, and the `docs/CNAME` custom-domain declaration. Browser QA remains necessary for layout and interaction. During local service-worker development, close other local preview tabs and unregister this site's worker if a previous cache obscures changes.

## The curriculum in Supabase

The lessons the learners take are written on disk, in `docs/data/lab-track-<id>.json` and the chapter, quiz and exam modules. The admin panel edits the same material through the `manage_course` function, so the disk content is copied into the `course_*` tables.

```sh
node scripts/sync-courses.mjs        # push the disk content into the tables
node scripts/audit-sync-drift.mjs    # report rows the database still holds
node scripts/audit-sync-drift.mjs --delete
node scripts/check-editor-access.mjs # show the allowlist and who has signed in
```

The scripts need the project's secret key, which can write to every curriculum table. It is kept in a local `.env` file that git ignores, and the scripts read it from there:

```sh
cp .env.example .env
```

The file holds `SUPABASE_URL` and `SUPABASE_SERVICE_KEY`. The key comes from the project settings, under API Keys. It must never be committed, and `.env` is listed in `.gitignore` for that reason.

The audit compares the database against the disk. The sync is an upsert, so a row that used to be on disk and has since been renamed stays in the database and shows up as a leftover; the audit finds those and the `--delete` run removes them.

Editor access is an allowlist of two addresses, `sabbirimon@gmail.com` and `codeinc.bd@gmail.com`. `claim_editor_access()` puts an allowlisted address into the editor table the first time it signs in, and `can_edit_site()` refuses every other address. Any account can still use the site as a learner.

## The AI lab

`docs/ai-lab.html` teaches Python, machine learning and system design through 54 exercises in five chapters: Python for models, AI safety, System design, Working with APIs and Working with data. The course lives in `docs/data/ai-course.json` and is loaded at runtime, so a new exercise is a JSON entry and a reference answer, with no build step.

The Python runs in the browser. `docs/ai-lab.js` is a teaching interpreter — a tokenizer, a statement parser, an expression parser and a statement executor — not a Python runtime. It covers `def`/`return`, `if`/`elif`/`else`, `for`, `while`, lists, dictionaries, tuples, strings, the common builtins and `import math`. It is deliberately small: an exercise that needs a feature the subset does not have will teach the wrong lesson.

Two learning modules extend it, and both are pure browser-side code:

- `docs/ai-api.js` is a fake HTTP client for `api.example.com` with users, documents, search, health and a predict route. `import requests` and `import http` both reach it. It returns a status code and a body, retries on a 5xx or a 429, never retries on a 404, and supports a timeout and headers. It never touches the network.
- `docs/ai-sql.js` is an in-memory SQL engine. `import sqlite3` gives a connection with `execute`, `query`, `tables` and `close`, plus `CREATE`, `INSERT`, `SELECT`, `UPDATE`, `DELETE` and `DROP TABLE`, `WHERE` with `AND`/`OR`/`NOT`/`LIKE`/`IN`/`IS NULL`, `ORDER BY`, `LIMIT`, and the `SUM`/`COUNT`/`AVG`/`MIN`/`MAX` aggregates. Each run starts with a fresh database.

Neither module needs a server. This is deliberate: GitHub Pages serves static files only, so a lab that required a backend would not work on the published site.

The interpreter stops a runaway loop with two guards, because a phone is much slower than a laptop: a step count, which catches a runaway loop quickly on a fast machine, and a wall-clock budget, which is the real limit. A legitimate program is never stopped on a slow device by the step count alone.

`docs/ai-lab.webmanifest` gives the lab its own installable identity on a phone, separate from the main site manifest. Below 900px the course rail becomes a drawer and the brief comes first, so a learner lands on the current exercise instead of a list of fifty-four. Safe-area insets keep the page clear of a notch and the home indicator.

## The Code Lab

`docs/lab.html` is the browser practice lab for HTML, CSS and JavaScript. The page is split in two: the lesson on the left, the workbench on the right. The workbench holds a file rail, a tab bar, an editor, a live preview and a terminal, so a learner can write code and see it run without leaving the page.

The lab is a set of small modules, each with pure exported helpers and all DOM access inside its `init` body:

- `docs/lab-notes.js` holds the note library. Each note explains one tag, property or API. An exercise names what it is about in its `requirements`, and the matching notes are shown; an exercise that names nothing falls back to the general notes for its language.
- `docs/lab-chapters.js` holds the chapter banks. Each carries a goal, study material with worked examples, the exam instructions and the outcome, so the panel above the rail teaches before the task is attempted. `docs/lab-chapters-js.js` holds the JavaScript course card and the added topic chapters; `courseFor()` in `docs/lab-chapters.js` picks the card, so a chapter name alone must not decide the course.
- `docs/lab-feedback.js` turns a wrong answer into "what is wrong, where it is, and how to fix it". It finds the first line that breaks the rule the checker was looking for and names the file it is in.
- `docs/lab-reward.js` pays out the coins on a correct answer. The coins fly once per exercise, so the same exercise cannot be farmed for points.
- `docs/lab-progress.js` draws the track under the course bar — every chapter and how far through it the learner is.
- `docs/lab-lookup.js` searches a free public service for what other people have written about the tag or property the learner just met. See the third-party services list below.

`docs/lab-curriculum.js` imports the Codédex `html-101` and `css-101` courses from `docs/data/lab-curriculum.json` and turns each entry into a runnable exercise with a real checker. The importer must carry the entry's `requirements` through, because the notes panel and the lookup both read them.

A second file, `docs/data/lab-course-w3.json`, carries the topic lessons that follow the w3schools JavaScript, HTML and CSS reference lists, drawn from the w3schools `module` lessons and the Codédex course repositories. `loadCurriculum()` reads both files through `CURRICULUM_URLS`, so one unreadable file cannot take the other down with it. An entry may carry three extra kinds of rule beyond `requirements`:

- `values` — a declaration and the value it must hold, such as `display: grid`. A property alone is not enough: `grid` is a value of `display`, not a property of its own.
- `calls` — a function and the exact arguments it must be called with, such as `add('2','3')`.
- `jsIncludes` — a snippet that must appear verbatim in the JavaScript.

`hasProperty()` matches at-rules, functions and pseudo-classes as plain text, and treats a unit as a property only when it is used as a declaration value, so `rem` matches `font-size: 1rem` but not the bare word.

## The exam and quiz feedback

Both quiz systems show the right answer next to the learner's answer, and both explain why.

`docs/exams/cases.js` grades each task with `grade()` and reports it with `review()`. `review()` returns the expected answer, the answer that was given, the options that were missed and the options that were wrongly picked, so a wrong answer can always be shown beside the real one. A numeric task has no options, so its `missingOptions` and `wrongOptions` are empty lists — never a read of a list that is not there.

`docs/exams/exam.js` writes that review under the question that was asked, in `.task-feedback`, and marks the option labels in place with `data-result="correct"`, `"incorrect"` or `"expected"`. `docs/exams/exam.css` styles those marks and adds a word to each one — "Your answer", "Correct answer" — so colour is never the only signal.

`docs/course-quiz.js` holds one question bank per course, as tuples of question, choices, the right choice and the reason. A wrong answer is never shown alone: the feedback names the right choice, names the choice that was picked and gives the reason, and the options are marked in place. The pass mark is three quarters of the questions, so it stays honest as a bank grows.

`docs/lab.html` pins the brief to the top of the lesson column and gives the workbench the viewport height, so the editor never scrolls away and the space under the code carries the notes rather than emptiness. `docs/lab-layout.css` overrides `docs/lab.css` and must load after it — `tests/css.test.mjs` checks that order, because a stylesheet that loads in the wrong order silently loses every rule it sets.

## Publishing and daily content

Select **GitHub Actions** as the repository's Pages source. `.github/workflows/pages.yml` tests and deploys `docs/` on pushes to `main`, manual runs, and daily at **06:15 Asia/Dhaka** (`00:15 UTC`). GitHub may delay scheduled runs.

The custom domain is declared twice on purpose: in the repository's Pages settings and in `docs/CNAME`. The file keeps the published artifact self-describing, so a settings reset cannot silently drop the domain. DNS for the apex must stay **DNS only** (grey cloud): GitHub Pages already serves a valid certificate for `imon.com.bd`, and a proxied record can serve a stale cached `301` that redirects the apex to itself.

Every run refreshes the public JSON, stamps the service-worker cache version with the Dhaka date and run ID, checks the site, and uploads the deployment artifact. Generated daily changes are included in that artifact; the workflow does **not** commit them back to the repository.

```sh
python3 scripts/refresh-daily.py
```

- **News:** [Hacker News's official API](https://github.com/HackerNews/API) supplies community-ranked titles and source links. Titles are not editorially verified claims. The browser can refresh visible news from the same API; failed requests retain a clearly labeled cached snapshot.
- **Science & space:** [The Space Devs / Spaceflight News API](https://github.com/TheSpaceDevs/spaceflightnewsapi) supplies publisher headlines and original story links, without reproducing article bodies. Both news feeds refresh every 30 minutes while visible and have independent daily/offline snapshots.
- **Quiz:** [Open Trivia DB](https://opentdb.com/) supplies 30 daily computer questions under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Its attribution and license link travel with each pack. Question order and answer choices are shuffled, and entities are decoded. If the API is unavailable, the dated pack uses the original local question bank instead. Visitors can choose 5, 20, or 30 questions.
- **Weather:** [ipapi](https://ipapi.co/api/) estimates a city from the visitor's public IP; VPNs, networks, and provider limits can make it inaccurate or unavailable. Rounded coordinates are sent to [Open-Meteo](https://open-meteo.com/) for weather, with its [attribution/license](https://open-meteo.com/en/licence). The live clock and day/night phase always use the browser's local time zone. Precise device location is requested only through an explicit location control. City/weather cache data stays in the browser; IP addresses and coordinates are not persisted by the site.
- **Code Lab lookup:** [The Stack Exchange API](https://api.stackexchange.com/docs) answers the Code Lab's "Search for it" button with real questions from Stack Overflow, so a learner can read how other people use a tag or property without leaving the page. It is free, needs no key, and sends `Access-Control-Allow-Origin: *`, so the browser calls it directly from the static site. Only the search words are sent — never the learner's code. The service reports its own daily request allowance; when it is spent the panel says so and the built-in notes stay on screen. MDN's search API was the first choice, but it sends no CORS header, so a static host cannot call it at all.

API outages do not justify invented headlines or a live label on stale data. Keep the existing unavailable/cached states and source attributions when changing these modules.

## Audio and game behavior

Music, ambience, and game sound effects all start **off**. The sound mixer lets visitors combine rain, wind, water, birds, crickets, and music, generated with the browser’s Web Audio API. Crickets are preselected for a first visit, but the master playback control stays off until the visitor plays audio. The mixer remembers selected layers and volume locally when browser storage is available. Weather can also generate optional thunder ambience. These sounds are synthesized, not recordings. Browser audio starts only after a user gesture. A separate game-effects switch uses `audio.js`. Hidden tabs suspend ambience. No audio library or new runtime dependency is required.

Ludo uses an explicit local variant: roll six to release a token, exact roll to finish, and four tokens home to win. Starting/starred squares are safe; captures on other squares return all rival tokens there to their yards. A six, capture, or finishing token grants one bonus roll. Three consecutive sixes forfeit the third roll without undoing prior moves. Stacks do not block, and a capture is not required before entering the home lane. Human players share one device; computer seats act locally.

Dev Slots is a free collectible toy. Spins have no payment or wager, and XP/cards have no cash value. Keep those boundaries intact. Game best scores, collections, preferences, and the 2048 board use optional browser storage; storage failures must not prevent play.

## Ticket Rush

`docs/ticket-rush/` is a help desk simulator: twelve chapters, 233 tickets, five mini
games. It was ported from `ticketrushgame.com` and then extended with six new chapters
built from published incidents.

**The files and what they hold.**

| File | What it is |
|---|---|
| `docs/ticket-rush/ticket-rush.js` | the ported game. Everything upstream lives here. |
| `docs/ticket-rush/alert.js` | the alert layer and the `THREATS` table. |
| `docs/ticket-rush/days-incidents.js` | Day 7 — incident response. |
| `docs/ticket-rush/days-ransom.js` | Day 8 — ransomware and recovery. |
| `docs/ticket-rush/days-bec.js` | Day 9 — business email compromise and vendor fraud. |
| `docs/ticket-rush/days-identity.js` | Day 10 — identity and access attacks. |
| `docs/ticket-rush/days-supply.js` | Day 11 — cloud, third-party and supply chain. |
| `docs/ticket-rush/days-ai.js` | Day 12 — AI and agent operations. |
| `docs/ticket-rush/guide.html` | the gameplay guide and the table of source incidents. |
| `docs/ticket-rush/ticket-rush.css` | the game's own stylesheet. |

**The re-sync rule — this is the important one.** The ported `ticket-rush.js` is kept
re-syncable from upstream. Every IMON addition lives either in `alert.js` (a separate
file, so it never conflicts) or inside a clearly-marked `/* IMON addition */` block in
`ticket-rush.js`. The file currently carries **102** such markers. A new IMON change to
the game file goes in a marked block; a new feature that can live on its own goes in
`alert.js` or in a new `days-*.js` chapter file. Do not edit an upstream block without
marking it.

**The layout rules — the four ways a window resize hid part of the page.** Each of
these was a real bug, found in the browser, and each has a rule that keeps it fixed.

- *A grid track of `1fr` will not shrink below its content.* The new-hire form's
  right-hand track was `1fr`; the colour swatches set a floor on its width, so the
  window grew wider than the screen and the right-hand side was cut off. A track that
  has to shrink is `minmax(0,1fr)`, and the item inside it gets `min-width:0`.
- *A grid column of `auto` resolves to the item's own width.* The title screen's
  picture sits in an `auto` column and the canvas says `max-width:100%`, but 100% of
  what is circular — the column is sized by the canvas and the canvas by the column —
  so the browser settles it by using the intrinsic width and the picture never scales
  down. A column that has to shrink is `minmax(0,auto)`.
- *A `100%` flex basis only makes a new row if the container wraps.* The IMON bar's
  nav asks for a row of its own with `flex:1 0 100%`; without `flex-wrap:wrap` on the
  bar, the nav is squeezed onto the brand's line and the first tab runs off the edge.
- *The site's nav rules reach the game's nav.* The IMON bar's nav carries the site's
  `w-nav` class and sits inside the site's header, so the site's `@media` rules hide
  it — at 1180px, without the Menu button that holds those links appearing in the
  IMON bar at the same time. A rule that has to outrank the site's needs the same
  specificity and a later place in the file, which is why the IMON bar's rules use
  `.w-top .tr-gamenav`.

The nav text also has to share the brand's centre line. The brand is centred by
flexbox, but a link that is a `display:block` with a fixed top padding puts its text
wherever that padding lands it — and a pixel font's box is not centred inside a
larger one, so the two rows end up a couple of pixels apart. The links fill the bar's
height and centre their own text.

`tdSceneSize()` in `ticket-rush.js` measures the menu panel before it sizes the
office picture, so the scene takes the room the panel leaves. Without that the
picture is sized against the whole window and pushes the panel off the side of the
screen.

**The branding split.** The site pages around the game are IMON's; the in-game screens
stay Ticket Rush, because they are the simulation rather than the site's chrome. The
facts of the port are stated once, in constants at the top of `ticket-rush.js`:
`UPSTREAM_URL` (the original game, for the credit), `IMON_HOME`, `IMON_GITHUB`,
`IMON_ISSUES`, `IMON_WHATSAPP` and `IMON_SECTIONS` (the site's own sections, for the nav
and the footer's fifth column). There is no public email address for IMON, so the
contact route is a GitHub issue on the source repo — sending a reader to the upstream
author's inbox about pages he does not maintain would be wrong. The upstream author is
credited as the original creator in the footer's credit line and on the About page.

**The contact endpoint.** The "Work with us" form on the About page posts to
`/api/contact`, which is a Worker route in `worker/index.js` handled by
`handleContact` in `worker/api.js` and backed by the D1 table in
`worker/migrations/0003_contact.sql`. The handler drops a filled honeypot field
without storing it, caps every field's length before it is written, and its GET returns
a count only — a message and an address are personal data. The form used to resolve a
made-up `{ok:true}` without sending anything; the test suite now fails if that pattern
reappears.

**The two scoring models.** Days 1–6 use `MODELS.fix` — Fix 40 / Security 30 / Notes 15 /
Speed 15. Days 7–12 use `MODELS.ir` — Verify 35 / Preserve 30 / Escalate 20 / Notes 15 /
Speed 15. `modelFor(day)` picks the model from `DAYS[n].model`. The shift review reads the
maximum the ticket itself wrote (`t.result.max`) rather than numbers typed into the
review function, so a ticket that carries its own envelope — Day 4's Process row, the
incident days' Verify / Preserve / Escalate rows — is scored on the right scale and a
day that does not use a category simply has no row for it.

**Authoring a chapter.** A chapter file registers itself against the shared tables:

```js
const TICKETS12 = [ /* {id, title, npc, from, dept, desk, priority, via, arrive, ...} */ ];
Object.assign(CALLER, { 12001: "priya.raghunathan", /* ... */ });
Object.assign(KB, { 12001: { /* ... */ } });
Object.assign(HINTS, { 12001: { /* ... */ } });
DAYS[12] = { tickets: TICKETS12, waves: [], setup: day12Setup, model: "ir", name: "Day 12: ...", desc: "..." };
POOLS[12] = { always: [12001, 12002, 12008], count: 8, openers: [12001, 12002, 12008], req: {} };
```

**Every ticket needs three things**: a `CALLER` entry (the person who called), a `KB`
entry (the article a Tier-1 tech would read) and a `HINTS` entry. `tests/ticket-rush.test.mjs`
checks all three for every ticket of Days 7–12, checks that ticket ids are globally
unique, and checks that no ticket is unreachable from its pool.

Two optional fields are used only by the incident days: `src` is a short source tag
(e.g. `"CISA AA23-320A"`) rendered as a "based on a real incident" line, and `hypo:true`
marks a ticket as a clearly-labelled hypothetical, shown as a chip so a player is never
misled into thinking a fictional ticket is a real incident. The URLs behind every source
live on the guide page, not in the game.

**The alert layer.** `alert.js` holds a `THREATS` table — 103 entries, each naming a
severity, a tell and a safe move — and raises a banner when a ticket is opened or a
dangerous action is taken. The game talks to it through the `window.TicketRush` bridge
at the end of `ticket-rush.js`, which exposes `state`, `tickets`, `active`, `ad`,
`contacted()`, `onReset()`, `onRecovery()`, `onUnlock()`, `threat()` and `warn()`. The
game file must load **before** `alert.js`; `index.html` orders the scripts and the test
checks the order.

**The Expert second-problem mechanic.** On the Expert shift, eight of the Day-4
troubleshooting tickets carry a second problem (`EXPERT2`). The ticket is not "fixed"
until the second problem is sorted too, the second problem survives a save and reload
(`stage2Key` / `stage2Done` / `stage2Revealed` are persisted), and the close-out note
asks about it, so a note that names only the first cause is marked incomplete. The
wrapper that enforces this has to run **after** every `TICKETS4.push`, because the
tickets are added to the array in three pieces.

**The notify endpoint.** The "notify me" form posts to `/api/notify`, which the Worker
really serves. `handleNotify` in `worker/api.js` validates the address and upserts into
`notify_signups` in D1; `GET` returns a count only and never an address. The table comes
from `worker/migrations/0002_notify.sql`, so apply the migration before deploying the
Worker:

```sh
wrangler d1 migrations apply imon-world --remote
```

The form must not fake success. If the fetch fails it says so plainly; the localStorage
flag is only set on a real success.

**The contact endpoint** needs the same treatment and its own migration,
`worker/migrations/0003_contact.sql`, so the same one command applies both tables:
`wrangler d1 migrations apply imon-world --remote`.

**The email channel.** A ticket can arrive as `via:"email"`. It has nobody to phone and
nobody at the desk, so it arrives as a real message in the Ridgeline Mail inbox and is
worked from FixFlow, the same way a self-service ticket is. Such a ticket carries a
`mail:{name,addr,replyTo,headers,subj,body}` block; the mail pane shows the raw headers
in a `<details>` block, because on these scenarios the message itself is the evidence —
the look-alike domain and the mismatched reply address are the clues.

Quick actions are offered on `via:"email"` tickets as well as `via:"ticket"` ones. This
matters: when the actions were reserved for `via:"ticket"`, every email ticket had no way
to be asked anything, so every flag its `check()` reads could never be set.

**A ticket cannot close before it is asked.** `askedSomething(tk)` in `ticket-rush.js`
guards both the FixFlow submit handler and `grade()`. Without it, the CFO impersonation
call could be closed for 100/100 by opening FixFlow and picking "Reassign to Security
Operations" — the scenario is about what you find out, so finding nothing out cannot be
a full score. Day-4 troubleshooting tickets (`tk.d4`) and equipment jobs (`tk.setup` /
`tk.bench`) are exempt: there the screen is the question.

**The day path is a gate.** `dayUnlocked(n)` decides whether a chapter can be started:
a chapter is playable if the player has already finished it, or if it is the next one
due. A class's teacher list overrides this — they decide which days are open. The gate
has to hold in three places, and all three are checked by the test:

- `renderDayPick()` draws a locked chapter as a `disabled` tile;
- the `pickday` click handler refuses a locked chapter even if the click gets through;
- `startDayNum()` will not open a locked chapter even if `pickDay` says so.

The title-screen path (`titlePath()`) shows the same gate as padlock nodes, and the
**chapters** sheet (`C` on the title screen, or the *The chapters* row) lists all twelve
with their ticket counts and what is still locked. `renderDayPick()` was written for a
screen that was never built and sat as dead code until the sheet was wired to it.

**Adding a file.** `scripts/check-precache.mjs` only validates files **already listed** in
`docs/sw.js` — it never scans the tree. A new file must be hand-added to the `FILES`
array in `docs/sw.js`, as a plain relative path in the same string style, because
`scripts/version-assets.py` rewrites that array with a fixed regex and the service
worker would otherwise fetch a stale un-versioned URL.

**The visual settings.** The Settings sheet carries a "How it looks" panel with four
controls: reading font, text size, picture size and movement. It is written to
`localStorage` under `ticketrush-visual` and applied **before the first frame** — the
boot sequence calls `visApply()` ahead of `applyPhoneMode()` — so a saved choice does
not flash the old look on reload.

| Control | CSS / JS | Notes |
|---|---|---|
| Reading font | `--tr-body-font`, `--tr-ui-font` | The readable face swaps the body copy to Mulish but keeps the labels in the pixel face, so the game keeps its character. |
| Text size | `--tr-body-size` | Derived sizes follow from it with `calc()`. |
| Picture size | `window.ZOOM` | This is the integer step `resize()` reads to scale the office canvas — **not** a CSS variable. `VIS_ZOOM` maps the six options onto the keyboard's five steps plus the default, so the two controls agree. |
| Movement | `--tr-motion` | `prefers-reduced-motion:reduce` sets it to off by itself. |

Two rules hold this together. First, the picture-size setting and the `-`/`+` keyboard
zoom are the same control: the zoom handler calls `visSyncZoom()`, which updates the
setting, and `visSet()` writes back to `window.ZOOM`. The panel can never disagree with
the screen. Second, the zoom handler must sit **above** the `if(S.dlg){…return}` block
in the keydown handler — it used to sit below it, so the zoom keys did nothing during
any dialogue, which is most of the game, even though the HUD advertised them all shift.

The settings classes need real CSS. `.visbox`, `.visrow`, `.vislabel`, `.visopts`,
`.visnote` and `.vish` were all emitted by the code with no rule to match them, and the
controls rendered as unstyled text.

**Naming the waves.** A chapter names its own waves, next to the tickets they describe:

```js
WAVE_NAMES[12] = ["The assistant does something", "Something it read", "..."];
WAVE_STARTS[12] = [0, 90, 180, 270];
```

Days 1–6 keep the single `WAVE_NAMES` object literal in `ticket-rush.js`. A chapter that
forgets its names falls back to "Wave 1", "Wave 2" and so on on screen, so the test
asserts that every one of the twelve chapters has names that do not repeat, times that
rise, and times that fall inside the shift.

**A mini-game question needs its own id.** `qgQid(g, q)` builds the id that decides
which question a miss marks. It must read fields the question actually has — the
Trust or Verify deck has no `ask` field, so building the id from `q.ask` made every id
read `undefined` and two questions collided. Use `q.id` (the "how they proved
themselves" line). All 24 Trust or Verify and all 24 Phish or Trust questions are
distinct, and the test evaluates the real arrays to prove it.

**A section link has to jump on the right element.** Three separate things go wrong if
it does not, and each one cost a debugging pass:

1. **`#screen` is the scroll container, not `window`.** A site page lives inside
   `position:fixed; overflow:auto` on `#screen`, so `window.scrollY` is always `0`.
   `scrollIntoView` walks up to the nearest scrollable ancestor, which on the first
   load is not the one that scrolls — so the jump did nothing at all. Set
   `box.scrollTop` on `#screen` instead.
2. **Look the target up again at the moment of the jump.** `renderUI()` does
   `scr.innerHTML = renderSite()`, so the page is rendered *after* the route is set. A
   reference captured before that points at a detached element, and a detached element
   reports `offsetTop: 0` and a zero rect forever. The symptom is a jump that measures
   zero and scrolls nowhere. `findTarget()` re-resolves by id inside the jump.
3. **Measure the offset, do not guess it.** The IMON bar and the sub-navigation are
   both sticky and the section carries its own top padding, so the three together
   decide how far down a jumped-to heading has to sit. `syncImonBar()` measures the two
   bars and the padding and publishes the total as `--tr-anchor-gap` on
   `document.documentElement`; the CSS uses it as `scroll-margin-top`. A hard-coded
   number cannot be right for every page.

On the first load of a page the jump also has to wait for the layout to settle — the
sections are still stacked at the top of an unmeasured container for a moment, so a jump
made then reads a position of zero. The settle loop re-measures until the section has
found its real place and its heading clears the bars.

**A comment inside a template literal is text, not a comment.** The Story page carried
its port marker as `/* IMON addition: … */` inside an HTML template, and the reader saw
it printed in the middle of the page. Inside a template it has to be an HTML comment,
`<!-- … -->`. A test walks `ticket-rush.js` tracking backticks and comment state and
fails on any `/* IMON addition` that sits inside a template.

## Artwork

Interactive pixel scenes, the globe, and game graphics use original code/vector artwork. The three illustrated landscape backgrounds use original AI-generated artwork; generation prompts and provenance are in `docs/art/PROMPTS.md`. Font license files are in `docs/fonts/`. Regenerate the profile GIF with `python3 scripts/generate-profile-gif.py` after installing Pillow and `rsvg-convert` (librsvg); its SVG remains the editable source and reduced-motion alternative.

## Gridworks campaign

`docs/gridworks/` is a standalone 18-city management game with a pure simulation engine and a responsive canvas UI. Cities, campaign progress, and preferences save locally in the visitor's browser. Power and data travel through separate layers; Cat6 reach, fiber capacity, generation, hardware, coverage, maintenance, prices, and customer satisfaction affect service revenue. Later chapters unlock regional links, LEO ground stations, and paid automation with budget reserves. All game currency is fictional.

The original storyline follows an engineer and NOVA reconnecting a fragmented world. Milestone chapters use rainbow badges. The game supports keyboard construction, touch pan/zoom, map overlays, fullscreen, pause/speed controls, and sound off by default.

The world atlas shows 18 cities across four fictional continents and five countries. Top-down and angled cameras, vivid terrain and Cyber palettes, and Auto/Low/High quality controls are available. FPS is measured from animation frames; the site does not claim to read GPU utilization. Automatic quality lowers render resolution on sustained slow frames. Simulation network analysis runs on simulation steps, not every fractional animation frame.

Regenerate the large README entrance button with `uv run --python 3.13 --with pillow python scripts/generate-entry-button.py`. Its static PNG is the reduced-motion alternative.

World Studio has 41 presets, including Neon Coast, Energy Ridge and Riverbend Mills. `?scene=waterfall-valley`, `?scene=twilight-lake`, and `?scene=neon-forest` link into individual worlds. The illustrated assets total about 1.61 MB and are cached for offline use. The globe renders an Earth-inspired sphere using an original hand-drawn texture; campaign countries and city positions remain fictional.

The profile now includes an animated entry button and a controller-themed arcade link. The About card has wave, code, and play poses with manual controls and reduced-motion support. Gridworks opens its quick-start guide after the first story briefing; GUIDE reopens the button reference, first connections, ISP pricing, and save instructions.

## World controls and weather

The weather deck offers three rain and three snow levels, rain or condensation on glass, earthquake, thunderstorm, lightning, wind, clouds, fog, fireflies and clear skies. Each button pairs a pixel sprite with a text label. Visitors can pause/play animation, select Gentle/Normal/Vivid intensity, and independently adjust Density and Strength from 25% to 200%. World Studio includes a live animation preview and the same controls, plus scenery, time, colors, and optional sound volume. Custom effects are decorative artwork, not weather alerts.

Live mode follows the visitor’s browser time and automatically rotates phase-appropriate illustrated scenes at 1, 5, 15 or 60-minute intervals. Manual scenery selection disables rotation. Rotation pauses in hidden tabs and with Motion Off or the operating system’s reduced-motion preference; the site respects that preference. Unavailable real weather uses a clearly labeled decorative firefly/wind fallback. Scenery, colors, motion, weather intensity, density, strength, and sound-volume preferences are stored locally when browser storage is available.

Weather uses Canvas 2D and audio uses Web Audio, with no new dependencies. For browser QA, check each main-deck effect and its Studio preview, pause/play, all intensity settings, the independent sliders, sound off on entry, mixer layer combinations and saved selections, user-enabled audio, and reduced motion. Keep the run/check and publishing commands above as the release workflow.

## Search and sharing

The homepage has a descriptive title and summary, an HTTPS canonical URL, Open Graph and Twitter sharing metadata, and JSON-LD for the public Person and WebSite identities. Names and topics match visible content: Sabbir Hassan Imon, IMON, open-source projects, local-first AI, Android, and pixel browser games. There is no hidden keyword text or invented credential.

`docs/robots.txt` allows crawling and points to `https://imon.com.bd/sitemap.xml`. The sitemap lists the canonical homepage and the real sub-pages; scene query strings and section fragments are not separate pages. Keep metadata and the sitemap aligned when adding real routes. The existing social preview is `docs/social-card.png`.

Every page in the sitemap declares its own `<link rel="canonical">` pointing at the exact sitemap entry, and carries a description. `scripts/check-site.py` fails the build when a listed page has no canonical tag, when that tag disagrees with the sitemap, when a page has no description, or when any JSON-LD block on any page is malformed. Those four rules exist because each one fails silently in production: a missing canonical splits one page across two addresses, and a broken JSON-LD block is ignored by every crawler without an error anywhere.

Each sub-page carries its own structured data type: `LearningResource` for the two labs, `VideoGame` for Gridworks, `WebApplication` for the toolbox, and the `Person`/`WebSite` graph on the homepage.

These files help crawlers understand the site; indexing and ranking are not guaranteed. After publishing, the owner can submit the sitemap and inspect both URLs in Google Search Console. Maintenance references: [Google’s SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [site-name structured data](https://developers.google.com/search/docs/appearance/site-names), and [sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap). No SEO package or tracking script is required.

### Describing the site to AI agents

Two static files let a language model or a crawler understand the site without guessing at it:

- `docs/llms.txt` is a hand-written plain-text map: what the site is, what each page does, which public APIs it contacts, and the conventions an automated reader should follow (use the canonical URLs, read the HTML directly, no page-content API exists).
- `docs/.well-known/agents.json` is the same information as structured JSON — entry points, machine-readable data files, third-party hosts and the reason each is contacted, the content and licensing posture, and the privacy summary.

Both are linked from every page with `<link rel="alternate">`, and both are listed in `robots.txt` alongside the crawler-specific rules. `scripts/check-site.py` parses both and fails the build when an entry point or machine-readable path does not exist on disk, so the map cannot drift away from the real site.

Both files are static and carry nothing about a visitor. Asking for one is an ordinary web request, so the host that serves it sees an IP address — the same as any other request to the site. `docs/privacy.html` explains this in its own section.

The course list inside both files is generated, so a new track cannot fall out of them:

```sh
node scripts/build-sitemap.mjs     # docs/sitemap.xml and docs/sitemap.html
node scripts/build-llms-txt.mjs    # the course section of docs/llms.txt
node scripts/build-agents-json.mjs # the course entries of docs/.well-known/agents.json
```

Each script reads `docs/data/course-index.json` and `docs/lab-tracks.js`, so a track added to the registry appears in the sitemaps, the agent guide and the agent description on the next run. `docs/llms.txt` keeps its prose about the site, the privacy notice and the contact details between two marker comments; the generator replaces only what is between them.

The XML sitemap lists only the pages that ask to be indexed. A page whose robots tag says `noindex` — the sign-in page, the private progress page and the admin panel — is left out of it, because a sitemap that lists a page the page itself asks to be ignored contradicts itself. Those pages stay on the human site map, where a reader can still reach them. `docs/llms.txt` is a plain-text file with no canonical URL, so it is linked from the human map and named in `agents.json` rather than listed as a page.

### Final weather polish

Rain uses layered smooth strokes with weather-dependent drop sizes, flow and gust angles; wind, fog, clouds and lightning use soft drawing with subtle reflection ripples. Snow uses feathered layers and melting flakes at the glass. Hailstones approach at different depths, scatter into ice fragments and occasionally leave a fading hairline fracture. Starlight and meteors use round lights and soft trails. Foreground trees sway, and wind turbines rotate faster as wind strength increases. World Studio’s Rotor speed control adjusts turbine blades and windmill sails from stopped to triple speed. The Riverbend waterwheel turns with the current. Cyberpunk uses gentle, sparse drizzle and retains the sound preference. The main weather deck and World Studio share density, strength and intensity settings.

Rain on glass and fogged glass are decorative window effects with the same intensity, density and strength controls. Lightning uses strength-controlled glows/reflections with deliberately spaced flashes. The Earthquake control opens a pixel city with a repeating building-collapse/rebuild vignette; it is visual decoration and never modifies Gridworks saves.

## Mystery quest plan

The journal at `/quests.html` offers six independent trails. Players can complete steps in any order. The next clue points to the first unfinished step. Each trail combines four finds or actions and awards its own badge.

| Trail | Where to explore | Reward |
| --- | --- | --- |
| Valley cartographer | Atlas caption, Riverbend Mills, rotor controls, landscape coins | Compass badge |
| Workbench wanderer | Course catalog, Code Lab example, AI notes, circuits example | Notebook badge |
| Exam keeper | Electronics catalog and all three course quizzes | Scholar badge |
| Circuit courier | Meshlit, HyperL, Gridworks guide and power overlay | Relay badge |
| Wave detective | Sound library, URL inspector, Unicode counter and color bench | Wave badge |
| Cartridge collector | Arcade cabinet and all three game cartridges | Arcade badge |

The journal uses one local storage key per find. A repeat visit or a second tab can add a new find without replacing an earlier one. Quizzes award their coin at three correct answers out of five. Site metrics count completed badges only when a visitor opts in.

## Learning catalog and data

Run `node scripts/course-catalog.mjs` after changing an exercise or simulator. This updates the linked catalog, the public JSON index and the lesson registry in `scripts/learning-board.sql`. Apply that transaction to the configured Supabase project whenever exercise IDs change. The board ranks only recognized local completions and best quiz scores for enrolled players. Generated aliases keep public rankings separate from account identity.

The Python practice studio uses selected MIT-licensed canonical cases from Exercism. Each imported case retains its UUID and each lesson records the pinned source URL. The HTML table workshop adapts MDN Learning Area CC0 examples. Both license notices ship under `docs/data/`. Systems Lab scenarios are original local numerical and visual models. They use no cloud accounts or paid resources.

Apply `scripts/site-management.sql` after the administration and learning-board migrations to enable the member directory, course authoring, storage reports, audit log and editorial backups. The editor can stage a member by email. Authentication is established by the matching provider sign-in. Snapshots restore the authored library, notices and public site settings in one transaction after validating the previous site version. A reset pauses metrics. Logs, identities, player saves and version-controlled assets have separate lifecycles.

Apply `scripts/course-content.sql` after `scripts/site-management.sql` to add the curriculum to the admin panel. It creates the `course_tracks`, `course_chapters`, `course_exercises`, `course_questions` and `course_cases` tables, plus the `manage_course` function that the Curriculum studio calls. Every table carries a revision number and a published flag, and every change goes through the `course_content_log`. The studio edits the same shapes the course modules and exam papers use on disk, so a track file can be imported and exported without conversion.

## Language interview practice

Edit the language mappings, core-learning notes and provider problem lists in `scripts/build-interview-practice.mjs`. Run `node scripts/build-interview-practice.mjs` to regenerate the static pages under `docs/practice/`. Run the same command with `--check` to detect stale generated pages, then run `node scripts/course-catalog.mjs --check` and `python3 scripts/check-site.py`. The problem lists are learning resources. Completion checkboxes are local self-assessments and never award exam credit.

See [learning requirements](REQUIREMENTS.md) for acceptance criteria and [build progress](BUILD-PROGRESS.md) for the last verified status.

## Learning and community updates · December 2026

- Run `node scripts/course-catalog.mjs` and `node scripts/build-study-pages.mjs` after curriculum edits. The coding paths in `scripts/learning-paths.mjs` select existing chapters. Every course has a project and an independent check in `scripts/course-projects.mjs`. Run `node --test tests/learning-journeys.test.mjs` to verify exercise links.
- Run `python3 scripts/profile-motion.py` with librsvg installed to regenerate the profile animations and still frames. Both SVGs run without JavaScript.
- The community blog needs the Cloudflare Worker and its COURSE_DB D1 binding. Static preview serves the editorial note only. The first authenticated submission creates the table and indexes. The Worker verifies Supabase sessions and calls can_edit_site for reviews. The dashboard includes pending and published articles. A withdrawal clears the text and leaves a record for rate limiting.
- Verify with a test user and a separate editor on a staging deployment before promoting submissions. Test submit, review, publish, withdraw and a rejected non-editor request. The automated SQLite test substitutes auth responses and does not exercise live credentials.
