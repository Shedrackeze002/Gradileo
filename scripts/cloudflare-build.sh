#!/usr/bin/env bash
# The build command of Cloudflare Workers Builds, which deploys gradileo.com from GitHub without
# GitHub Actions (docs/SETUP.md, "3.1 Hosting on Cloudflare"). Cloudflare clones the repository and
# installs the dependencies, runs this script, then runs the deploy command
# (`node scripts/deploy-backend.mjs && npx wrangler@4.142.0 deploy`, docs/SETUP.md 3.1).
#
# It does what the cloudflare job of .github/workflows/deploy.yml did: runs the unit tests, builds
# the app for the root of the domain, checks it is connected to its backend, and adds the AI
# tutor's recorded voice at /tutor/. It can also be run on any computer to try a production build.
set -euo pipefail
cd "$(dirname "$0")/.."

# The build needs more memory than Node's default allowance. Cloudflare's build image sets its own
# NODE_OPTIONS with a 2 GB heap, so the larger limit is appended (the last flag wins).
export NODE_OPTIONS="${NODE_OPTIONS:-} --max-old-space-size=6144"
echo "NODE_OPTIONS=$NODE_OPTIONS"

# The whole history, so each public lesson page can show when its lesson last changed. Cloudflare
# may clone only the latest commits; without the history the pages are written without dates.
if [ "$(git rev-parse --is-shallow-repository 2>/dev/null || echo false)" = true ]; then
  git fetch --unshallow --quiet || echo "Could not fetch the whole history; lesson pages will have no dates."
fi

[ -d node_modules ] || npm ci --no-audit --no-fund

npm test
BASE_PATH=/ npm run build
node scripts/check-backend.mjs

# The AI tutor's recorded voice at /tutor/ (scripts/tutor-voice-files.mjs).
node scripts/tutor-voice-files.mjs dist/tutor
