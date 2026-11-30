# Where IMON World lives

The reasoning behind the hosting choice, and the way back if it turns
out wrong.

## The short answer

**The site runs on Cloudflare Workers with static assets, and GitHub
Pages is still published beside it as the way back.**

This was done on 2026-11-29. The site's own files stayed exactly where
they were: the same `docs/` folder is uploaded to the edge. Nothing
about the HTML changed, and nothing about the way the site is built
changed.

The reasoning below is kept because it is the answer to "why is it like
this", and because the reasoning still holds.

## What the site actually needs

Before comparing hosts, it is worth being clear about what this site
is, because the right host follows from that.

- **It is static.** Every course page, exercise file and piece of art
  is committed as it is. There is no build step for the HTML. The only
  generated things are the search index, the sitemap, `llms.txt` and
  `agents.json`.
- **It is large in files but small in traffic.** About 388 files and
  24 MB on disk. The interesting traffic number is the request count,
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

**Both paths stay live.** The GitHub Pages workflow keeps running and
keeps publishing to `sabbirimon.github.io`. The Cloudflare workflow
runs beside it and publishes to the edge.

**The switch was not a DNS change, and that turned out to be the
better way round.** The Worker claims the routes for `imon.com.bd` and
`www.imon.com.bd`, and Cloudflare matches a route before it consults
DNS. So the apex records still point at the GitHub Pages addresses and
the Worker serves the site anyway. Taking the routes away and deploying
puts the site back on GitHub Pages within a minute. No rebuild, no
redeploy, no rollback commit — and the DNS records never have to be
touched, which is one less thing that can go wrong.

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
| Worker requests | 100,000 a day | Far less; a visitor makes a handful of requests |
| Static asset requests | Free and unlimited | Every file under `docs/` |
| Worker CPU | 10 ms a request | Single-digit milliseconds for the API routes |
| Worker memory | 128 MB | A few MB |
| KV | 100,000 reads and 1,000 writes a day | The cached catalog and the rate limit counters |
| D1 | 5 GB, 10 databases | The progress and leaderboard tables |
| R2 | 10 GB a month, **no egress fees** | The generated audio and the large exercise archives |
| Durable Objects | Included, SQLite-backed | The multiplayer and the live labs |

The request count is the one that matters, and it is the one to watch.
`run_worker_first` is set to `true`, so the Worker runs before the
asset store is asked and **every** request counts against the hundred
thousand a day — including the ones for a file the asset store would
have served for free.

That is a deliberate trade. The Worker is where the security headers
and the per-path cache policy are decided, and it is the only way those
are applied to the static files rather than left to each file's own
headers. The site's traffic is far below the limit, so the headers are
worth more than the requests they cost.

If the traffic ever grew past the limit, the fix is one line in
`wrangler.jsonc`: set `run_worker_first` to a list of the paths that
need the Worker — `/api/*` and the redirects — and the rest is served
straight from the asset store for free. The trade is headers against
requests, and it can be changed if the balance changes.

Note that the free plan does not fall back to the asset store when the
limit is reached. It answers **429 Too Many Requests**, so a site that
outgrew the free tier would go dark rather than degrade. Watch the
request count in the dashboard.

## If it turns out to be wrong

The domain is served by the Worker, and GitHub Pages is still published
on every push. Three ways back, in order of how quick they are:

1. **Take the route away.** Remove the `routes` block from
   `wrangler.jsonc`, deploy, and the requests fall through to the DNS
   records — which still point at the GitHub Pages addresses — and the
   site is on the old host in about a minute. Nothing is rebuilt. This
   is the rollback to reach for first. **Do not delete the DNS
   records**: they are what makes this work.
2. **Turn off the Cloudflare workflow.** The edge stops being
   updated and the Pages path carries on alone.
3. **Remove the Worker.** The `worker/` folder and
   `wrangler.jsonc` are deleted, the workflow is deleted, and the
   site is exactly what it was before. The `docs/` folder never
   changed, so nothing has to be restored.

The tag `pre-cloudflare-2026-11-29` marks the published state of the
site at the moment before the edge work began, so that exact state can
be checked out and compared.

## What is settled now

These were open when this document was written. All three are done.

- **The API token.** It exists, as a repository secret, with write
  access to the Worker and its products for this account. It is not in
  the code.
- **The apex.** The Worker has the routes for `imon.com.bd` and
  `www.imon.com.bd`, so both are served from the edge. The DNS records
  still point at the GitHub Pages addresses on purpose — that is what
  makes the rollback above work.
- **The custom domain on the Worker.** Done, and `www` now moves to
  the apex inside the Worker, keeping the path and the query, so a
  link to a specific exercise still lands on that exercise.
