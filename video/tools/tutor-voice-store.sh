#!/usr/bin/env bash
# Records the AI tutor's voice for new and changed lessons on this computer (or in a Claude session)
# and pushes the recordings to the `tutor-voice` branch, which the Cloudflare build copies into the
# site at /tutor/ (scripts/tutor-voice-files.mjs; docs/SETUP.md 3.4). It replaces the Tutor voice
# workflow on Gradileo's own repository, where GitHub Actions are locked (December 2026).
#
#   bash video/tools/tutor-voice-store.sh                  every course
#   bash video/tools/tutor-voice-store.sh phys10 eng-more  some courses (folder or course id)
#   bash video/tools/tutor-voice-store.sh --check          list lessons with no recording, record nothing
#
# Run it after a merge that adds or changes lessons. A lesson whose recording would not change is
# skipped (video/tools/tutor-voice.ts --previous), so running it for every course costs only the
# lessons that changed; a new lesson takes about two minutes. Set MINIMAX_API_KEY to have MiniMax
# write the tutor's lines; without it the tutor reads each step from the slide, and a later run with
# the key rewrites those slides and records them again.
#
# The recordings made before December 2026 stay in the tutor-voice-<course> releases (listed in
# scripts/tutor-voice-files.txt). This script reads their manifests so it records only what changed,
# and keeps each course's newer recordings in the branch folder of the same name; the build copies
# the branch after the releases, so a lesson recorded again here replaces its release recording.
# Needs `npm ci` in the root and in video/, FFmpeg, and permission to push the branch.
set -euo pipefail
root="$(cd "$(dirname "$0")/../.." && pwd)"
cd "$root"
work="${TUTOR_VOICE_WORK:-${TMPDIR:-/tmp}/gradileo-tutor-voice}"
branch=tutor-voice
remote="$(git remote get-url origin)"

check=false
args=()
for a in "$@"; do
  if [ "$a" = --check ]; then check=true; else args+=("$a"); fi
done

# Course folders: those with a course.ts (chemjr holds shared question helpers, maps hold the
# curriculum maps, which reuse other courses' lessons).
if [ ${#args[@]} -eq 0 ]; then
  mapfile -t courses < <(ls engine/curriculum/*/course.ts | xargs -n1 dirname | xargs -n1 basename)
else
  courses=()
  for a in "${args[@]}"; do
    c="${a/-/}"
    [ -f "engine/curriculum/$c/course.ts" ] || { echo "Unknown course: $a" >&2; exit 1; }
    courses+=("$c")
  done
fi

# The branch, in its own folder: an existing copy is brought up to date, a missing branch is started
# empty (it shares no history with main).
store="$work/store"
if git ls-remote --exit-code --heads "$remote" "$branch" > /dev/null; then
  if [ -d "$store/.git" ] && git -C "$store" fetch --quiet --depth 1 origin "$branch"; then
    git -C "$store" reset --quiet --hard FETCH_HEAD
  else
    rm -rf "$store"
    git clone --quiet --depth 1 --branch "$branch" --single-branch "$remote" "$store"
  fi
elif [ ! -d "$store/.git" ]; then
  rm -rf "$store"
  git init --quiet "$store"
  git -C "$store" checkout --quiet --orphan "$branch"
  git -C "$store" remote add origin "$remote"
  cat > "$store/README.md" << 'EOF'
# Tutor voice recordings

The AI tutor's recorded voice for lessons recorded since December 2026, one folder per course:
`<lessonId>.json` (the manifest) and `<lessonId>.<hash>.mp3`. The Cloudflare build copies every
file into the site at /tutor/ after the older recordings in the tutor-voice-<course> releases.
Made by video/tools/tutor-voice-store.sh on the main branch; see docs/SETUP.md 3.4 there.
This branch shares no history with main and is never merged.
EOF
fi

if $check; then
  npx tsx --tsconfig tsconfig.json video/tools/tutor-voice-missing.ts "$store" "${courses[@]}"
  exit 0
fi

changed=()
for c in "${courses[@]}"; do
  prev="$work/previous/$c"
  out="$work/out/$c"
  rm -rf "$prev" "$out"
  mkdir -p "$prev" "$out" "$store/$c"
  # The release manifests first, then the branch's, which are newer.
  grep "/releases/download/tutor-voice-$c/.*\.json$" scripts/tutor-voice-files.txt \
    | xargs -r -P 8 -n 1 curl -fsSL --retry 4 --retry-all-errors -O --output-dir "$prev" || true
  cp "$store/$c"/*.json "$prev"/ 2> /dev/null || true
  echo "== $c"
  npx tsx --tsconfig tsconfig.json video/tools/tutor-voice.ts "$c" --out "$out" --previous "$prev"
  shopt -s nullglob
  files=("$out"/*)
  shopt -u nullglob
  [ ${#files[@]} -eq 0 ] && continue
  cp "${files[@]}" "$store/$c"/
  # Remove this course's branch recordings that no manifest uses any more.
  node -e '
    const fs = require("fs"), dir = process.argv[1];
    const keep = new Set(fs.readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(fs.readFileSync(`${dir}/${f}`, "utf8")).audio));
    for (const f of fs.readdirSync(dir)) if (f.endsWith(".mp3") && !keep.has(f)) fs.rmSync(`${dir}/${f}`);' "$store/$c"
  changed+=("$c")
done

if [ ${#changed[@]} -eq 0 ]; then echo "No new recordings."; exit 0; fi
git -C "$store" add -A
if git -C "$store" diff --cached --quiet; then echo "No new recordings."; exit 0; fi
git -C "$store" -c user.name="${GIT_AUTHOR_NAME:-Gradileo tutor voice}" -c user.email="${GIT_AUTHOR_EMAIL:-tutor-voice@gradileo.com}" \
  commit --quiet -m "Tutor voice: ${changed[*]}"
for attempt in 1 2 3 4; do
  git -C "$store" push --quiet origin "$branch" && break
  [ "$attempt" = 4 ] && { echo "Could not push the $branch branch." >&2; exit 1; }
  sleep $(( attempt * 5 ))
done
echo "Pushed new recordings for: ${changed[*]}. The next Cloudflare build (a merge, or the daily rebuild at 05:23 UTC) puts them on the site."
