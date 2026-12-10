#!/usr/bin/env bash
# The build command of Cloudflare Workers Builds, which deploys gradileo.com from GitHub without
# GitHub Actions (docs/SETUP.md, "3.1 Hosting on Cloudflare"). Cloudflare clones the repository and
# installs the dependencies, runs this script, then runs `npx wrangler deploy` (wrangler.jsonc).
#
# It does what the cloudflare job of .github/workflows/deploy.yml did: runs the unit tests, builds
# the app for the root of the domain, checks it is connected to its backend, and adds the AI
# tutor's recorded voice at /tutor/. It can also be run on any computer to try a production build.
set -euo pipefail
cd "$(dirname "$0")/.."

# The build needs more memory than Node's default allowance.
export NODE_OPTIONS="${NODE_OPTIONS:---max-old-space-size=6144}"

# The whole history, so each public lesson page can show when its lesson last changed. Cloudflare
# may clone only the latest commits; without the history the pages are written without dates.
if [ "$(git rev-parse --is-shallow-repository 2>/dev/null || echo false)" = true ]; then
  git fetch --unshallow --quiet || echo "Could not fetch the whole history; lesson pages will have no dates."
fi

[ -d node_modules ] || npm ci --no-audit --no-fund

npm test
BASE_PATH=/ npm run build
node scripts/check-backend.mjs

# The AI tutor's recorded voice: one MP3 and one manifest per lesson, kept as the files of the
# tutor-voice-<course> releases (docs/SETUP.md 3.4). scripts/tutor-voice-files.txt lists their
# public links, because a build without a GitHub token has only 60 API calls an hour.
# Files that fail are tried again after a pause; the build fails if one is still missing.
mkdir -p dist/tutor
list=scripts/tutor-voice-files.txt
xargs -r -P 8 -n 1 curl -fsSL --retry 5 --retry-delay 5 --retry-all-errors --remove-on-error -O --output-dir dist/tutor < "$list" || true
missing() { while read -r url; do [ -s "dist/tutor/${url##*/}" ] || echo "$url"; done < "$list"; }
for pass in 1 2 3; do
  missing > /tmp/tutor-missing.txt
  [ -s /tmp/tutor-missing.txt ] || break
  echo "Pass $pass: $(wc -l < /tmp/tutor-missing.txt) tutor files still to download; waiting before trying again"
  sleep 30
  while read -r url; do curl -fsSL --retry 5 --retry-delay 10 --retry-all-errors --remove-on-error -O --output-dir dist/tutor "$url" || true; done < /tmp/tutor-missing.txt
done
missing > /tmp/tutor-missing.txt
if [ -s /tmp/tutor-missing.txt ]; then
  echo "$(wc -l < /tmp/tutor-missing.txt) tutor files could not be downloaded:"; head /tmp/tutor-missing.txt; exit 1
fi
echo "$(ls dist/tutor | grep -c '\.json$' || true) lessons have a recorded voice ($(wc -l < "$list") files)"
