# Where IMON World should live

A recommendation, with the reasoning behind it and the way back if it
turns out wrong.

## The short answer

**Move the site to Cloudflare Workers with static assets, and keep
GitHub Pages running beside it as the way back.**

The site's own files stay exactly where they are. The same `docs/`
folder is uploaded to the edge. Nothing about the HTML changes, and
nothing about the way the site is built changes.

## What the site actually needs

Before comparing hosts, it is worth being clear about what this site
is, because the right host follows from that.

- **It is static.** Every course page, exercise file and piece of art
  is committed as it is. There is no build step for the HTML. The only
  generated things are the search index, the sitemap, `llms.txt` and
  `agents.json`.
- **It is large in files but small in traffic.** About 345 files and
  19 MB on disk. The interesting traffic number is the request count,
  not the bandwidth: a visitor opens a page, pulls a handful of
  scripts, and that is it.
- **It is already partly on Cloudflare.** `imon.com.bd` resolves to
  Cloudflare's edge and the whole zone is proxied. The origin is
  GitHub Pages. So the zone, the certificate, the caching and the
  firewall rules are already in the Cloudflare dashboard, and the
  site already pays the Cloudflare bill whether it uses the edge or
  not.
- **It wants a server eventually.** The pieces that need one are
  small but real: a progress API so a learner's work survives a
  cleared cache, a leaderboard for the arcade, a place to put the
  generated audio, and a way to run the interesting parts of the
  course on real Cloudflare products rather than describing them.
- **It must not break.** The site has an audience that comes back to
  it. A hosting change is not worth it if it risks the site going
  down.

## The three candidates

### GitHub Pages, as it is now

The site is served from `docs/` by a workflow that tests, builds and
uploads on every push to `main`.

What is good about it:

- It has never failed in a way that mattered. The known outages in
  its history were GitHub's own incidents, and they were brief.
- It costs nothing and has no limits worth worrying about for a site
  this size. The soft limit is 100 GB of bandwidth a month; GitHub
  does not publish what a site like this actually costs, and the
  honest estimate is a small fraction of that.
- The deployment is already understood and already tested.

What is bad about it:

- **There is no server.** No Worker, no database, no bucket, no
  durable state. Every feature that needs one either does without it
  or calls a third party from the browser.
- **The origin is in the United States.** Visitors in Bangladesh are
  served from across the world, through a CDN that is already in
  front of it. The CDN solves most of this, but the first byte still
  crosses an ocean on a cache miss.
- **It cannot be told what to cache.** The cache headers come from
  GitHub's defaults and from each file's own headers. The site has to
  work around that rather than state a policy.
- **No preview deploys.** Every change goes to production.

### Cloudflare Pages

Cloudflare's static hosting with a build step.

What is good about it:

- The site is served from Cloudflare's edge, which is in Dhaka.
- It has an `assets` binding that is close to what this site needs.
- It has preview deploys for every branch.

What is bad about it:

- **Cloudflare says not to start here.** Their own guidance for new
  static sites is Workers with static assets, and Pages is in
  maintenance mode: new features go to Workers, and Pages gets the
  fixes it needs but not the new capabilities. Building on Pages today
  means building on the part of the platform that is being retired.
- It brings a build step to a site that deliberately has none.
- It does not solve the "wants a server" problem any better than
  Pages does, and it does it with an older model.

### Cloudflare Workers with static assets

The current recommendation from Cloudflare, and the newest of the
three. A Worker sits in front of an asset store. The assets are
uploaded once and served from the edge; the Worker runs only for the
paths that need it.

What is good about it:

- **It is where the platform is going.** New capabilities land on
  Workers first. This is the version of the product that will still
  be growing.
- **It solves the server problem in the same place as the hosting.**
  The site gets its Worker, its KV, its D1, its R2 and its Durable
  Objects from one account, one bill, one dashboard, one API token,
  and one set of secrets. No separate deployment target, no second
  place to look when something breaks.
- **The Worker does not run for most requests.** By default an asset
  match is served without the Worker waking up. The Worker is asked
  to do work only where the site actually needs a server. That is what
  keeps the request count inside the free tier.
- **The cache policy becomes ours.** One place decides how long each
  kind of file is kept, and the same decision can be applied to the
  HTML, the scripts, the images and the data.
- **The free tier is enough.** A hundred thousand requests a day and
  ten milliseconds of CPU per request, against a site whose traffic
  is a small fraction of that.
- **It is a static site still.** The `assets` binding uploads the
  committed files. There is no build step for the HTML, and the
  workflow still runs the same tests before it publishes.

What is bad about it:

- It is the newest of the three, so it has the least history.
- The Worker has no shared state between requests. Anything that
  needs to remember something has to put it in KV, D1, R2 or a Durable
  Object. This is a real constraint, and it is the one that decides
  where each feature lives.
- It needs an API token to deploy. GitHub Pages needs nothing.

## The recommendation

Move to **Workers with static assets**, and do it in a way that cannot
break the site.

**Both paths stay live during the move.** The GitHub Pages workflow
keeps running and keeps publishing to `sabbirimon.github.io`. The
Cloudflare workflow runs beside it and publishes to the edge. The
apex still points at GitHub Pages until the edge has proven itself.

**The switch is a DNS change, not a deployment.** When the edge is
ready, the apex record is pointed at the Worker instead of at the
GitHub Pages addresses. If it goes wrong, the record is pointed back
and the site is on GitHub Pages within a minute. No rebuild, no
redeploy, no rollback commit.

**The old files never move.** The `docs/` folder is the same folder
in both places. This is what makes the switch safe: there is one
source of truth, and the hosting is a copy of it.

**Nothing about the site has to change for the reader.** The
addresses stay the same, the pages are the same pages, and the
service worker keeps working because it is the same file.

## What the edge buys, in the order it is worth doing

1. **The cache policy.** Today the site relies on GitHub's default
   headers and on the `version-assets.py` script to write versioned
   file names. On the edge, the Worker decides: pages for ten
   minutes, scripts for an hour at the edge and a day in the browser,
   images for a day at the edge and a week in the browser, the
   service worker never at all. This is the single clearest win and
   it costs nothing.
2. **A server for the features that need one.** The progress API, the
   leaderboard, the audio generation, the labs that run on real
   Durable Objects.
3. **Preview deployments.** Every branch gets its own address, so a
   change can be checked before it goes out. This is what makes the
   other changes safe to make quickly.
4. **The security headers in one place.** Today they are written
   into the HTML by a script. On the edge they are set by the Worker
   on every response, including the ones the asset store serves, and
   they cannot be forgotten on a new page.

## The free tier, honestly

The whole thing fits on the free tier, with room to spare. The
numbers below are the published limits.

| What | The free tier gives | What this site uses |
| --- | --- | --- |
| Worker requests | 100,000 a day | Far less; most requests are asset hits that never reach the Worker |
| Worker CPU | 10 ms a request | Single-digit milliseconds for the API routes |
| Worker memory | 128 MB | A few MB |
| KV | 100,000 reads and 1,000 writes a day | The cached catalog and the rate limit counters |
| D1 | 5 GB, 10 databases | The progress and leaderboard tables |
| R2 | 10 GB a month, **no egress fees** | The generated audio and the large exercise archives |
| Durable Objects | Included, SQLite-backed | The multiplayer and the live labs |

The one that matters most is the request count, and the reason it is
safe is that the Worker is not in the path of every asset. A visitor
loading a course page makes a few asset requests and one API request.
The API is where the stateful work happens.

## If it turns out to be wrong

The site is on GitHub Pages and the files are committed. Three ways
back, in order of how quick they are:

1. **Point the DNS back.** The apex records go back to the GitHub
   Pages addresses and the site is on the old host in about a minute.
   Nothing is rebuilt. This is the rollback to reach for first.
2. **Turn off the Cloudflare workflow.** The edge stops being
   updated and the Pages path carries on alone.
3. **Remove the Worker.** The `worker/` folder and
   `wrangler.jsonc` are deleted, the workflow is deleted, and the
   site is exactly what it was before. The `docs/` folder never
   changed, so nothing has to be restored.

The tag `pre-cloudflare-2026-11-29` marks the published state of the
site at the moment before the edge work began, so that exact state can
be checked out and compared.

## The parts that are not decided yet

- **The API token.** The deployment needs one, with write access to
  the Worker and its products for this account. It is a repository
  secret and it is not in the code. Until it exists the Cloudflare
  workflow cannot publish, and the site stays on GitHub Pages, which
  is a perfectly good place for it to be.
- **The apex.** It currently points at GitHub Pages. Moving it is the
  last step, and it is the only step that is visible to visitors.
- **The custom domain on the Worker.** The Worker needs its own route
  for `imon.com.bd` and `www.imon.com.bd`. The `www` record
  currently redirects to the apex at GitHub Pages, and that behaviour
  has to be reproduced on the edge.
