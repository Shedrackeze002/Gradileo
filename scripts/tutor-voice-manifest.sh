#!/usr/bin/env bash
# Rewrites scripts/tutor-voice-files.txt, the public links of every file of the tutor-voice-<course>
# releases, which scripts/cloudflare-build.sh downloads into the site at /tutor/. Run it (with a
# signed-in `gh`) after the Tutor voice recordings change, and commit the list.
set -euo pipefail
cd "$(dirname "$0")/.."
repo="${GITHUB_REPOSITORY:-Shedrackeze002/gradileo}"
out=scripts/tutor-voice-files.txt
tmp=$(mktemp)
for id in $(gh api "repos/$repo/releases?per_page=100" -q '.[] | select(.tag_name | startswith("tutor-voice-")) | .id'); do
  page=1
  while :; do
    urls=$(gh api "repos/$repo/releases/$id/assets?per_page=100&page=$page" -q '.[].browser_download_url')
    [ -n "$urls" ] || break
    echo "$urls" >> "$tmp"
    page=$((page + 1))
  done
done
sort -u "$tmp" > "$out"
rm -f "$tmp"
echo "Wrote $(wc -l < "$out") links to $out"
