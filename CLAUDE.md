# Working on Gradileo

## Pull requests
- GitHub Actions are off for good (the owner's account is locked over billing since 8 Dec 2026),
  so pull requests have no CI. Run every check below in the session before merging.
- Do not request or wait for GitHub Copilot reviews (the owner turned Copilot off). Review your own
  pull request with Claude (for example `/code-review`), fix the valid findings, then merge.
- The owner has authorized merging every PR without asking: once the checks pass in the session
  and the review findings are handled, merge (squash).
- Check `git status` before committing; never commit build output (`dist/`, `*.tsbuildinfo`).

## Backups
- Before a major redesign or rewrite, commit and push a checkpoint of the working version first
  (say in the message that it is a checkpoint), so the change can be undone if the owner does
  not like it. Tell the owner which commit holds the backup.

## Checks before pushing
- `npm run typecheck`, `npm test`, `npm run build && node scripts/check-backend.mjs`
- `npx playwright test` (in the cloud container set
  `CHROMIUM_PATH=$(ls /opt/pw-browsers/chromium-*/chrome-linux*/chrome | head -1)`)
- `npm run functions:check` when anything under `engine/` or `supabase/functions/` changes.
- `bash scripts/test-db.sh` when `supabase/migrations/` changes (start the container's PostgreSQL
  first: `pg_ctlcluster 16 main start`, then `PGHOST=localhost PGUSER=postgres PGPASSWORD=postgres`).

## Curriculum content
- Courses live in `engine/curriculum/<course>/` (outcomes, units, lessons, generators) and
  `src/content/<course>/lessons/*.md`; see `docs/ARCHITECTURE.md` ("Adding a course").
- After adding or renaming a skill, run `npm run catalog` (the app loads skill names from the
  generated catalogue and each course's generators on demand).
- Money: write `\$` in Markdown, keep money out of `$...$` maths, grade to the cent
  (`decimals: 2, tolerance: 0.011`).
- State every rate, tax or rule inside the question; never claim a current official figure.
- Lesson figures: `:::figure` on its own line, the JSON on the next line, then `:::`.

## After merging
Cloudflare Workers Builds deploys every merge into `main` to gradileo.com
(`scripts/cloudflare-build.sh`, then `scripts/cloudflare-deploy.sh`): new migrations go first,
then the site, then each Edge Function whose code changed is redeployed (the `grade-submission`, `ai-agent` and `ai-tutor` functions re-grade with the shared
engine). See docs/SETUP.md 2.7 and 3.1. Check that the build succeeded: the commit's status on
GitHub (`gh api repos/Shedrackeze002/gradileo/commits/<sha>/status` or `/check-runs`) links to
it, and gradileo.com should serve the change within about 15 minutes. If the backend step failed
or has no token, apply the migration with the Supabase MCP (`apply_migration`, named as the file
without its date, which deploy-backend.mjs recognises) and tell the owner.

After a merge that adds or changes lessons, record the AI tutor's voice for them:
`bash video/tools/tutor-voice-store.sh` (after `npm ci` in the root and in `video/`; `--check` only
lists lessons with no recording). It records only new or changed lessons, about two minutes each,
and pushes them to the `tutor-voice` branch, which the next Cloudflare build copies to `/tutor/`
(docs/SETUP.md 3.4). That branch holds only recordings and is never merged. The Tutor voice workflow
cannot run while Actions are locked, and a cloud session cannot upload release files.

## Working with the owner
- GitHub Actions stay off: never run, re-enable or wait for a workflow; everything they did runs
  through Cloudflare Workers Builds or in the session. A cloud session also cannot change repository
  settings (such as the website link) or upload release files; give the owner a direct link instead.
- Work through `docs/ROADMAP.md` in order, and update it as work progresses so nothing is dropped.
- After every merge, check that the Cloudflare build for it succeeded. Find and fix the cause of a
  failed build; do not just run it again.
- The repository is public. Never print, commit or log secret values (GitHub secrets such as
  `SUPABASE_*` and `EMAIL_FORWARD_TO`, or the `GDRIVE_*` environment variables); name them only.
  Keep the owner's personal details, such as their email address, out of the repository.
- Explainer videos: follow `video/README.md` ("Making a course's videos, step by step"); the tools
  are in `video/tools/`.
- Keep room on the disk: the owner wants finished videos moved to Google Drive and cleared from
  the session, so a render never runs out of space. When free space (`df -h /`) falls under about
  6 GB, run `video/tools/free-disk.sh <course id>…` on finished courses. It deletes a course only
  after Drive is checked to hold every file of every video, and never the course still rendering.
