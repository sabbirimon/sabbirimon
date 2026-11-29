#!/usr/bin/env bash
#
# Create the Cloudflare resources the edge Worker needs.
#
# Run this once, by hand, on a machine that has the account token:
#
#   CLOUDFLARE_ACCOUNT_ID=... CLOUDFLARE_API_TOKEN=... bash scripts/setup-edge.sh
#
# It creates the three stateful things the Worker binds to:
#
#   a KV namespace   the cached catalog and the rate limit counters
#   a D1 database    the learner's progress and the daily scores
#   an R2 bucket     the large files, sent out at no charge
#
# It also applies the migration, so the tables exist before the Worker
# is deployed.
#
# Everything it creates is free on the Free plan. Nothing it creates
# carries a charge, and nothing it creates can reach an account other
# than the one the token belongs to.

set -euo pipefail

KV_NAME="imon_world_cache"
DB_NAME="imon-world"
BUCKET_NAME="imon-world-media"

if ! command -v wrangler >/dev/null 2>&1; then
  echo "wrangler is not installed. Run: npm install --global wrangler@latest" >&2
  exit 1
fi

if [ -z "${CLOUDFLARE_API_TOKEN:-}" ]; then
  echo "CLOUDFLARE_API_TOKEN is not set." >&2
  echo "Create a token with Workers Scripts:Edit, Workers KV Storage:Edit, D1:Edit and R2 Storage:Edit, then:" >&2
  echo "  export CLOUDFLARE_API_TOKEN=..." >&2
  exit 1
fi

echo "== The KV namespace =="
if wrangler kv namespace list 2>/dev/null | grep -q "$KV_NAME"; then
  echo "  $KV_NAME is already there."
else
  wrangler kv namespace create "$KV_NAME"
fi

echo "== The D1 database =="
if wrangler d1 list 2>/dev/null | grep -q "$DB_NAME"; then
  echo "  $DB_NAME is already there."
else
  wrangler d1 create "$DB_NAME"
fi

echo "== The R2 bucket =="
if wrangler r2 bucket list 2>/dev/null | grep -q "$BUCKET_NAME"; then
  echo "  $BUCKET_NAME is already there."
else
  wrangler r2 bucket create "$BUCKET_NAME"
fi

echo "== The tables =="
# The local copy first, so the migration can be checked without
# touching the live database.
wrangler d1 migrations apply "$DB_NAME" --local
echo "== The live tables =="
wrangler d1 migrations apply "$DB_NAME" --remote

echo
echo "The resources are ready. The ids in wrangler.jsonc are placeholders."
echo "Put the real ids in the file, then publish with: wrangler deploy"
echo
echo "To watch the edge while you work: wrangler tail"
