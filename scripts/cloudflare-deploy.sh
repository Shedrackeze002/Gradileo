#!/usr/bin/env bash
# The deploy command of Cloudflare Workers Builds (docs/SETUP.md, "3.1 Hosting on Cloudflare"),
# run after scripts/cloudflare-build.sh has built the site into dist/.
#
# 1. New database migrations go first, so the site never goes out ahead of the tables it needs;
#    a migration that fails stops the deploy here.
# 2. The site goes out (wrangler.jsonc).
# 3. The Edge Functions whose code changed are redeployed. If that fails the build is marked as
#    failed, but the site is already live.
set -euo pipefail
cd "$(dirname "$0")/.."
node scripts/deploy-backend.mjs --migrations
npx wrangler@4.142.0 deploy
node scripts/deploy-backend.mjs --functions
