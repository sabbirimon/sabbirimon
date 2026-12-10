# Ticket Rush — Port Verification & Game UI Polish

Date: 2026-12-11
Repo: `sabbirimon-profile` (imon.com.bd), branch `main` @ `cd0b979`

## 1. What was actually asked

Port the whole of `https://ticketrushgame.com/` into `imon.com.bd/ticket-rush/`,
then make the game and its UI attractive. Scope narrowed by the owner to:
**port / add the games only — do not pull in the other (marketing) machinery.**

## 2. Audit result — the port is already complete and faithful

Measured against the live source (single-file SPA: 1.43 MB inline JS + 167 KB inline CSS).

| Item | Source | Port | Result |
|---|---|---|---|
| `TICKETS1..6` | 6 arrays | 6 arrays | **byte-identical** |
| `WAVES1..2` | 2 arrays | 2 arrays | **byte-identical** |
| Ticket total | 132 | 132 | match |
| Mini games | 5 | 5 | Prompt Panic, Phish or Trust, Trust or Verify, Port Authority, Plug It In |
| Audio | 4 MP3 (`title` `intro` `office` `tense`) | 4 MP3 | **md5-identical** to source |
| Images | 8 JPG + 2 PNG | 10 | **md5-identical** to source |
| WebAudio SFX | `tone()` + `arcSfx()` + `sfx{}` | same | **identical** |
| Rendering | — | — | screenshot-compared: pixel-for-pixel match on home, game world, arcade |

The port correctly **removed** the parts the owner excluded:

- `fetch("/api/public"|"class"|"event"|"feedback"|"notify"|"contact"|"sponsor")` — all 10 calls
  replaced with local-storage equivalents (`ticketrush-local-events`, `ticketrush-local-feedback`).
- `SITE` nav reduced from 7 sections to 4: dropped `schools` (B2B pilot program),
  `updates` (changelog), `sponsor` (paid placement + Stripe). Kept `game`, `minigames`,
  `learn`, `about`.
- `history.pushState`/`replaceState` calls: 0 — the game cannot escape `/ticket-rush/`.
- "7 players online" badge (server-driven) removed.

So the remaining work is **not porting** — it is **fixing what the port broke and polishing the game UI**.

## 3. Defects found in the port

### D1 — IMON bar is overlapped by the sticky game header (real bug)

`docs/ticket-rush/index.html` puts `<div class="tr-imonbar">` inside `<div id="screen">`.
`#screen` is the scroll container (`position:fixed; overflow-y:auto`).

- `.tr-imonbar` is `position: static` → it scrolls away.
- `.w-top` is `position: sticky; top: 0; z-index: 30` → it sticks to the scrollport's
  top edge and slides **under** the IMON bar.

Measured on the port at 1440×900:

```
.tr-imonbar  rect: y=20    .. y=91.59   (height 71.59)
.w-top       rect: y=71.59 .. y=136.59  (height 65)
                 ^^^^^^^^ 20px of overlap
```

Result on screen: the IMON nav row (`Courses · Device Support Lab · Pixel Arcade · Play
Shift · 5 Mini Games · My Badge`) is sliced in half by the Ticket Rush header.

Fix: make `.tr-imonbar` its own sticky layer (`position:sticky; top:0; z-index:32`) and
push the game's `.w-top` sticky offset down by the bar's height using a CSS custom
property `--tr-bar-h`, so the two stack instead of fighting.

### D2 — On mobile the IMON bar eats ~250 px before any game content

At 390×844 the bar's six links wrap onto two rows. The hero headline is pushed
entirely below the fold and the consent panel covers the second CTA button.

Fix: below 700 px, collapse the bar to the wordmark + a single menu affordance.

### D3 — HUD does not match the game's own pixel art

`.stat` and `.hbtn` are flat grey `--panel2` rectangles. Everything else in the game
uses a 3 px near-black border plus a 2 px hard offset shadow. The HUD reads as an
unrelated web form dropped onto a pixel-art canvas.

Fix: restyle the HUD to the game's own panel/edge palette with the hard-shadow
treatment, add hover/active states, and animate the score when it changes.

### D4 — No IMON accent: the game does not read as part of imon.com.bd

Everything is Ridgeline brown/cream. The site around it is teal/gold.

Fix: an IMON accent frame (teal `#73f8ed` + gold `#ffd166`) around the play canvas and
the goal bar — the game's own art stays untouched.

## 4. Plan

| # | Task | File | Notes |
|---|---|---|---|
| 1 | Fix D1 — sticky layering of `.tr-imonbar` vs `.w-top` | `docs/ticket-rush/ticket-rush.css` | new `--tr-bar-h` var, `position:sticky`, z-index order |
| 2 | Fix D2 — compact bar under 700 px | `docs/ticket-rush/ticket-rush.css` + `index.html` | details button + sheet |
| 3 | Fix D3 — HUD restyle | `docs/ticket-rush/ticket-rush.css` | panel/edge palette, hard shadow, hover, score pop |
| 4 | Fix D4 — IMON accent frame | `docs/ticket-rush/ticket-rush.css` | teal/gold, scoped to the play surface only |
| 5 | Audio verification | — | 4 MP3 byte-verified; confirm they load/play on the IMON origin and that Music off mutes both MP3 and synth |
| 6 | Tests | `tests/ticket-rush.test.mjs` | assert no overlap in the CSS, mobile breakpoint, all 4 audio elements present |
| 7 | Full suite + `check-precache.mjs` | — | no regressions; precache still complete |
| 8 | Commit + push (private first, then public) | — | per the owner's standing rule |

## 5. Explicitly out of scope

- The source's sponsor/Schools/Updates marketing pages and its Stripe flow.
- Porting `/api/*` back in — the local-storage fallback is the right call for a
  static-plus-Worker deployment with no back end for those endpoints.
- Recolouring the game's own pixel art or ticket copy.

## 6. Verification

- `node --test tests/ticket-rush.test.mjs` → all green.
- `node --test tests/*.test.mjs` → full suite, no regressions.
- `node scripts/check-precache.mjs` → precache names every file on disk.
- Browser pass at 1440×900 and 390×844: bar stacks correctly, HUD matches the art,
  audio plays, all 5 mini games launch.
