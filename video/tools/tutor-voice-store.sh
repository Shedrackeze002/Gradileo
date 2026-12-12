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
    # A folder name as given (math20-1), else a course id without its first hyphen (math-20-1).
    c="$a"
    [ -f "engine/curriculum/$c/course.ts" ] || c="${a/-/}"
    [ -f "engine/curriculum/$c/course.ts" ] || { echo "Unknown course: $a" >&2; exit 1; }
    courses+=("$c")
  done
fi

# The branch, in its own folder: an existing copy is brought up to date, a missing branch is started
# empty (it shares no history with main).
store="$work/store"
# ls-remote answers 2 when the branch does not exist; any other failure stops the run.
found=0
git ls-remote --exit-code --heads "$remote" "$branch" > /dev/null || found=$?
[ "$found" = 0 ] || [ "$found" = 2 ] || { echo "Could not reach $remote." >&2; exit 1; }
if [ "$found" = 0 ]; then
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
failed=()
for c in "${courses[@]}"; do
  prev="$work/previous/$c"
  out="$work/out/$c"
  rm -rf "$prev" "$out"
  mkdir -p "$prev" "$out" "$store/$c"
  # The release manifests first, then the branch's, which are newer. Without them every lesson
  # would be recorded again (and MiniMax's lines lost without a key), so a failed download skips
  # the course.
  if ! { grep "/releases/download/tutor-voice-$c/.*\.json$" scripts/tutor-voice-files.txt || true; } \
    | xargs -r -P 8 -n 1 curl -fsSL --retry 4 --retry-all-errors -O --output-dir "$prev"; then
    echo "Could not download the release manifests of $c; skipped." >&2
    failed+=("$c")
    continue
  fi
  cp "$store/$c"/*.json "$prev"/ 2> /dev/null || true
  echo "== $c"
  # A lesson that fails does not stop the others; what was recorded is still kept.
  npx tsx --tsconfig tsconfig.json video/tools/tutor-voice.ts "$c" --out "$out" --previous "$prev" || failed+=("$c")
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

report_failed() {
  [ ${#failed[@]} -eq 0 ] && return 0
  echo "Some lessons were not recorded in: ${failed[*]} (see the log above); run the script again for them." >&2
  return 1
}
if [ ${#changed[@]} -eq 0 ]; then echo "No new recordings."; report_failed; exit; fi
git -C "$store" add -A
if git -C "$store" diff --cached --quiet; then echo "No new recordings."; report_failed; exit; fi
g() { git -C "$store" -c user.name="${GIT_AUTHOR_NAME:-Gradileo tutor voice}" -c user.email="${GIT_AUTHOR_EMAIL:-tutor-voice@gradileo.com}" "$@"; }
g commit --quiet -m "Tutor voice: ${changed[*]}"
for attempt in 1 2 3 4; do
  git -C "$store" push --quiet origin "$branch" && break
  [ "$attempt" = 4 ] && { echo "Could not push the $branch branch; the recordings are in $store." >&2; exit 1; }
  sleep $(( attempt * 5 ))
  # Another run may have pushed meanwhile: put this commit on top of the branch as it is now.
  if git -C "$store" fetch --quiet --depth 1 origin "$branch"; then
    mine=$(git -C "$store" rev-parse HEAD)
    git -C "$store" reset --quiet --hard FETCH_HEAD
    g cherry-pick --allow-empty "$mine" > /dev/null || { echo "Could not combine with the branch; the recordings are in commit $mine of $store." >&2; exit 1; }
  fi
done
echo "Pushed new recordings for: ${changed[*]}. The next Cloudflare build (a merge, or the daily rebuild at 05:23 UTC) puts them on the site."
report_failed
