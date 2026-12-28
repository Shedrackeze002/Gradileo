# Setting up Gradileo

Gradileo runs in three stages. You can stop at any stage and come back later.

1. **Demo on GitHub Pages**: free, no accounts, everything runs in the visitor's browser.
2. **Real classes with Supabase**: teacher and student accounts, shared data, reminders, AI.
3. **Your own domain**: the professional finish.

---

## 1. Demo on GitHub Pages

1. Push this repository to GitHub and merge into `main`.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. In `.github/workflows/deploy.yml`, delete the `MOVED_TO` line. Gradileo's own repository uses it
   to redirect its old github.io address to gradileo.com; without it, the workflow publishes the
   app to GitHub Pages instead.
4. The **Deploy to GitHub Pages and Cloudflare** workflow builds and publishes the site to
   `https://<your-username>.github.io/<repository>/`.

The demo shows a sample Math 10C class with 16 students. Changes are stored only in that browser,
and visitors can reset them from the account menu.

---

## 2. Real classes with Supabase

Supabase provides the database, sign-in, scheduled jobs and the server functions that grade work
and run the AI assistant. The free plan is enough to start.

### 2.1 Create the project

1. Sign up at [supabase.com](https://supabase.com) and create a project. For an Alberta school,
   choose the **Canada (Central)** region so student data stays in Canada. Save the database
   password.
2. In **Project Settings → API**, note the **Project URL** and the **anon / publishable key**.
   The anon key is designed to be public; the database's row-level security protects the data.

### 2.2 Push the database and functions

Install the [Supabase CLI](https://supabase.com/docs/guides/local-development/cli/getting-started), then from the repository:

```bash
supabase login
supabase link --project-ref <project-ref>      # the "abcd…" in https://abcd….supabase.co
npm run db:push                                 # tables, security policies, reminder schedule
npm run functions:deploy                        # grade-submission, ai-agent, ai-tutor, create-students, send-emails, admin-users, join-class
```

The migration turns on `pg_cron` and schedules `send_due_reminders()` every 5 minutes.
You can confirm it under **Integrations → Cron** in the dashboard.

### 2.3 Configure sign-in

In **Authentication → URL Configuration**:

- **Site URL**: `https://<your-username>.github.io/Gradileo/`
- **Redirect URLs**: add the same URL followed by `**`

Email confirmation is on by default, which is a good choice for teachers. Students that you
create from the Students page do not need an email address: they sign in with a username and a
temporary password that you print for them.

### 2.4 Connect the website

Give the build these two values:

| Variable | Value |
|---|---|
| `VITE_SUPABASE_URL` | the Project URL |
| `VITE_SUPABASE_ANON_KEY` | the anon / publishable key |

On Cloudflare (3.1), add them as build variables of the Worker (**Workers & Pages → gradileo →
Settings → Build → Variables and secrets**), then retry the latest build or merge any change. On
GitHub Pages, add them under **Settings → Secrets and variables → Actions → Variables** and re-run
**Deploy to GitHub Pages and Cloudflare** (Actions tab → Run workflow). The site now uses real
accounts. Visitors can still open the demo from the sign-in page.

This repository already contains `.env.production` with the values for its own Supabase
project, so it needs no variables. Build or repository variables with the same names take
precedence when they are set (an unset variable is ignored), so a fork can point at its own
project without editing files. The deploy stops with an error if the built site would not reach its backend,
rather than quietly publishing a demo-only site.

### 2.5 Turn on the AI assistant and AI tutor (MiniMax)

The teaching assistant and the students' AI tutor work without a key, using Gradileo's offline
analyst and narration. For live AI with MiniMax, set the key as a server secret (it is never sent
to browsers):

```bash
supabase secrets set MINIMAX_API_KEY=<your key>
# Optional:
supabase secrets set MINIMAX_MODEL=MiniMax-M3.1-Flash         # the default; leave it unset
supabase secrets set MINIMAX_BASE_URL=https://api.minimax.io     # mainland China: https://api.minimax.cn
supabase secrets set ALLOWED_ORIGINS=https://<your-username>.github.io
```

Notes:

- Gradileo uses `MiniMax-M3.1-Flash` (generally available since 19 October 2026; it replaced
  `MiniMax-M3.1-Flash-Preview`). If `MINIMAX_MODEL` is set to the preview, update it or remove it.
  If your key cannot use the model, set `MINIMAX_MODEL` to one it can. If MiniMax is unreachable,
  Gradileo falls back to the offline analyst and narration and says so, so teachers always get a
  report and students always have their tutor.
- The AI tutor (`ai-tutor`) writes the narration of any slide that has no recording once and saves
  it, so later students get it at once; a student may ask it 40 questions an hour
  (`AI_TUTOR_QUESTIONS_PER_HOUR`).
- The tutor's recorded voice (section 3.4) is written by MiniMax too: give the recording tool the
  same key as `MINIMAX_API_KEY` (an environment variable on the computer that records, or the
  repository secret where the Tutor voice workflow can run).
- Analyses are limited to 60 per class per hour (`AI_INSIGHTS_PER_HOUR` changes this), and "Draft with
  AI" in the assignment builder to 30 drafts per teacher per hour (`AI_DRAFTS_PER_HOUR`).
- A teacher can add their own AI key in *Settings → Your own AI key* (OpenAI, Anthropic, Google
  Gemini, MiniMax, Z.ai, Kimi, DeepSeek, OpenRouter, OpenCode Zen, Groq, Mistral, Ollama or any
  OpenAI-compatible address). Their AI work then goes to that service, billed to them, without the
  hourly limits or the 40-question cap on a draft. The `ai-agent` function tests the key with one
  request, then stores it encrypted (AES-GCM) in `teacher_ai_keys`, a table only the service role
  can reach. The encryption key is derived from the optional `AI_KEY_SECRET` secret, or from the
  service role key when that is unset; changing either makes saved keys unreadable, and teachers are
  then asked to add theirs again.
- To try MiniMax in the **demo**, a teacher can paste a key in *Class settings → AI teaching
  assistant*. That key is stored only in their browser.

### 2.6 Email reminders (optional)

In-app and browser notifications work without any setup. To also email reminders to students
and parents who signed up with an email address:

1. Set the function secret `APP_URL` (for example `https://gradileo.com`), so each email links back
   to the app.
2. Let the app send email from your domain with the *Set up sending email* workflow (3.3, "Sending
   email from your domain"). It stores the Resend key, the sender and the reply-to address in
   Vault, where the `send-emails` function reads them, together with the project URL the scheduler
   needs. The scheduler's shared secret (`educore_cron_secret`) is made by a migration, inside the
   database, so there is nothing to copy by hand. (The function secrets `RESEND_API_KEY`,
   `EMAIL_FROM` and `EMAIL_REPLY_TO` still work for a copy without that workflow; Vault wins when
   both are set.)
3. Turn on **Also send reminders by email** in each class's settings.

Students whose account has no email address (a username from the teacher, or a class link) can add
a parent's or guardian's email under **Settings → Email reminders**. The `notify-email` function
emails the parent a six-digit code and what it is for; the parent agrees by giving the student the
code, and reminders go there once it is typed back.

### 2.7 Deploy the backend automatically (optional)

`scripts/deploy-backend.mjs` applies the migrations the project has not had yet and redeploys each
Edge Function whose code changed in git after it was last deployed, or within the hour before that
(a build still running during the next merge deploys after that merge's commit). Cloudflare's deploy command
(`scripts/cloudflare-deploy.sh`, section 3.1) applies the migrations before the site goes out, so a
failed migration stops the deploy, and redeploys the functions after it. It needs the build secret
`SUPABASE_ACCESS_TOKEN`, a personal access token from [supabase.com/dashboard/account/tokens](https://supabase.com/dashboard/account/tokens)
(scoped to the project with the **Full access** preset: new tokens start with no permissions).
Migrations go through Supabase's Management API, so no database password is needed, and each is
recorded in `supabase_migrations.schema_migrations` as `supabase db push` would record it. The
project is the one in `.env.production` unless `SUPABASE_PROJECT_ID` is set. Each function is
bundled in the build with Supabase's own `edge-runtime` program (the bundler the Supabase CLI runs
in Docker), which `scripts/edge-runtime.mjs` downloads from GitHub's container registry and checks
against a pinned digest, and is uploaded as an eszip file. Supabase's server-side bundler cannot be
used instead because it refuses functions over 5 MB, and the engine functions are far larger.

The same script runs from any Linux x64 computer with the token:

```bash
SUPABASE_ACCESS_TOKEN=… node scripts/deploy-backend.mjs            # only what changed
SUPABASE_ACCESS_TOKEN=… node scripts/deploy-backend.mjs --all      # every function
SUPABASE_ACCESS_TOKEN=… node scripts/deploy-backend.mjs --dry-run  # say what would happen
```

The **Deploy Supabase backend** GitHub workflow (`.github/workflows/supabase.yml`) does the same
job with the repository secrets `SUPABASE_ACCESS_TOKEN`, `SUPABASE_PROJECT_ID` and
`SUPABASE_DB_PASSWORD`; Gradileo's own repository cannot use it since GitHub locked Actions on the
account in December 2026.

### 2.8 Become the platform administrator

Platform administrators see every teacher, student and class, approve new teachers, reset
passwords, disable accounts and change platform settings. Every change they make is written to an
audit log. New teacher sign-ups wait for an administrator's approval by default, so make yourself
the first administrator straight after connecting the site:

1. Sign up on the live site as a **teacher**. You will see "waiting for approval" for now.
2. In Supabase, open **SQL Editor** and run, with your own email:

   ```sql
   update public.profiles set platform_admin = true, teacher_status = 'approved'
   where id = (select id from auth.users where email = 'you@yourschool.ca');
   ```

3. Reload the site. **Admin console** now appears in the sidebar and the account menu.

From then on, use the console to approve teachers (you are notified of each request) and to make
other teachers administrators. Gradileo always keeps at least one active administrator.

| Page | What it does |
|---|---|
| **Overview** | Teachers, students, classes, submissions and AI use, new accounts per week, pending approvals. |
| **Users** | Search and filter every account; approve or decline teachers, grant or remove admin access, reset a password (shown once), disable or re-enable an account. |
| **Classes** | Every class with its teacher, students, assignments and last activity. |
| **Settings** | Teacher sign-up: **Approve new teachers** (recommended) or **Open sign-up**. |
| **Audit log** | Who changed what, and when. |

Disabling an account bans it in Supabase Auth and marks the profile disabled: the person cannot
sign in or call the Edge Functions, but their classes, work and grades are kept. To erase someone's
data entirely, delete the user in **Authentication → Users**.

---

## 3. Your own domain

Gradileo itself runs on Cloudflare at gradileo.com (3.1). A school hosting its own copy can do the
same with its domain, or keep GitHub Pages with a custom domain (3.2). Either way, Cloudflare can
also forward email sent to the domain (3.3).

### 3.1 Hosting on Cloudflare

Gradileo is a Cloudflare Worker that serves the built app (`wrangler.jsonc`) at gradileo.com.
Cloudflare serves static sites free without a bandwidth limit and creates the domain's DNS records
and certificates itself. **Workers Builds**, Cloudflare's own connection to GitHub, builds and
deploys it after every merge into `main`, free for up to 3,000 build minutes a month, so no
GitHub Actions minutes are used. The build command is `scripts/cloudflare-build.sh`: it runs the
unit tests, builds the app for the root of the domain, checks that it is connected to its backend
and adds the AI tutor's recorded voice. A full build takes about 7 to 12 minutes.

1. Add the domain to Cloudflare (or buy it through Cloudflare Registrar), and change the domain
   names in `wrangler.jsonc` if it is not gradileo.com.
2. Deploy once (the GitHub deploy workflow, or `npx wrangler deploy` after
   `bash scripts/cloudflare-build.sh`) so the Worker exists, or create it from the repository in
   the next step.
3. In the Cloudflare dashboard open **Workers & Pages → gradileo → Settings → Build** and choose
   **Connect** next to *Git repository*. Allow the Cloudflare GitHub app to see the repository,
   then set:
   - **Branch**: `main`
   - **Build command**: `bash scripts/cloudflare-build.sh`
   - **Deploy command**: `bash scripts/cloudflare-deploy.sh` (migrations, then the site, then the
     Edge Functions)
   - **Builds for non-production branches**: off (the checks run before a merge instead, and
     this keeps well inside the free minutes)
   - **Build variables and secrets**: the secret `SUPABASE_ACCESS_TOKEN` (section 2.7), so the
     deploy also updates the backend. (`.node-version` picks Node 22, as the checks use.)
4. Under **Deploy Hooks** on the same page, create a hook for the branch `main` and store its
   address in Supabase Vault as `gradileo_site_deploy_hook` (SQL editor:
   `select vault.create_secret('<hook address>', 'gradileo_site_deploy_hook');`). The job
   `gradileo-rebuild-site` calls it at 05:23 UTC every day, so the public lesson pages show the
   videos uploaded to YouTube since the last merge.
5. In Supabase, add the domain to **Authentication → URL Configuration → Redirect URLs**
   (`https://<domain>/**`), and once the site works there, make it the **Site URL**. Set `APP_URL`
   (and `ALLOWED_ORIGINS`, if you restrict it) to the new address.

The GitHub deploy workflow (`.github/workflows/deploy.yml`) can still deploy the same build with
the repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`, for a copy of the
repository whose account can run Actions.

#### Visitor counts (Cloudflare Web Analytics, free)

The zone's own analytics count every request, bots included. Web Analytics counts real visitors
in their browsers, without cookies, and shows where they came from, the pages they opened and how
fast pages loaded. Sign-ups are on the admin **Overview** page, so the two together show how many
visitors become students.

1. In Cloudflare, open **Analytics & Logs → Web Analytics → Add a site**, enter `gradileo.com`
   and choose the manual (JavaScript snippet) setup rather than automatic setup.
2. Copy the `token` value from the snippet it shows (the text between the quotes after
   `"token":`). The token is public by design: every visitor's browser sees it.
3. Add it as the build variable (not secret) `VITE_CF_BEACON_TOKEN` of the Worker's build
   (**Workers & Pages → gradileo → Settings → Build → Variables and secrets**).
4. Retry the latest build, or merge any change. `src/analytics.ts` adds the beacon only on
   gradileo.com, so the demo, local development and the tests are never counted.

### 3.2 GitHub Pages with a custom domain

1. Buy a domain, or use a subdomain of your school's site such as
   `math.yourschool.ca`.
2. Add a DNS record at your domain provider:
   - Subdomain: a **CNAME** record pointing to `<your-username>.github.io`.
   - Apex domain: **A** records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and
     `185.199.111.153`.
3. In GitHub, add the repository variable `CUSTOM_DOMAIN` (for example `math.yourschool.ca`) and
   re-run the deploy. The build serves from `/` and writes the `CNAME` file for you.
4. In **Settings → Pages**, enter the domain and tick **Enforce HTTPS** once the certificate is ready.
5. Update the Supabase **Site URL**, `ALLOWED_ORIGINS` and `APP_URL` to the new address.

See GitHub's guide to [managing a custom domain for GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

### 3.3 Email at your domain

Cloudflare Email Routing forwards mail sent to an address at the domain (admin@gradileo.com) to
an inbox you already have, free. It only receives mail; sending from the address needs an email
service such as Resend (below). The *Set up email* workflow (`scripts/cloudflare-email.mjs`) turns
it on through Cloudflare's API. It runs only by hand, from the Actions tab. Gradileo's own
repository cannot run it while GitHub Actions are locked on the account (December 2026), so there
the script is run by hand on a computer with the same tokens; a copy whose account can run Actions
follows the steps below as written.

1. Create a second Cloudflare API token (custom token) with these permissions, limited to your
   account and the domain's zone. The workflow is run again whenever addresses are added, so give
   it an expiry only if you will renew it before adding addresses later:
   - Account: **Email Routing Addresses: Edit**
   - Zone: **Email Routing Rules: Edit** and **Zone Settings: Edit** (this turns on Email Routing
     and adds its MX and SPF records)
2. In GitHub, add the repository secrets `CLOUDFLARE_EMAIL_TOKEN` (the token) and
   `EMAIL_FORWARD_TO` (the inbox). The workflow never prints the inbox, so it stays private in a
   public repository. The workflow also uses the deploy secrets (3.1) to find the domain.
3. Run **Actions → Set up email → Run workflow**. It turns on Email Routing, adds the inbox and
   forwards each address in the script's `ADDRESSES` list to it.
4. Forwarding needs a verified inbox. A new inbox gets a verification link from Cloudflare; the
   run waits up to 15 minutes for the click, then creates the addresses and says **Done** (if it
   times out, click the link and run the workflow again). An inbox already verified on the
   Cloudflare account needs no click. Send a test message to the address.

To add another address such as hello@, add it to `ADDRESSES`, merge the change and run the
workflow again.

#### Sending email from your domain

Forwarding only receives mail. To send reminders and sign-in emails from an address at the
domain (Gradileo <no-reply@gradileo.com>, with replies going to admin@gradileo.com), Gradileo uses
[Resend](https://resend.com). Mail from your own domain, signed with its DKIM key and covered by
SPF and DMARC records, is far less likely to land in spam than mail from a shared address. Do these
steps in this order; each is done once.

1. **Resend.** Create a free account at [resend.com](https://resend.com) (do not add the domain;
   the workflow does that). Under **API Keys**, create two keys and keep each one until it is
   pasted below, because Resend shows a key only once:
   - "GitHub setup", permission **Full access**;
   - "Supabase sign-in emails", permission **Sending access**, domain **All domains**.
2. **GitHub.** Add the repository secret `RESEND_API_KEY` with the *GitHub setup* key.
3. **Supabase sign-in emails.** In the dashboard, open **Authentication → Emails → SMTP Settings**,
   turn on **Enable custom SMTP** and enter: sender email `no-reply@gradileo.com`, sender name
   `Gradileo`, host `smtp.resend.com`, port `465`, username `resend`, password the *Supabase
   sign-in emails* key. Save. (Supabase's own mail server sends only a few messages an hour and
   only to the project's team, so this also lets every new teacher get their confirmation email.)
4. **Cloudflare.** Under **My Profile → API Tokens**, edit the email token (3.3) and add the
   permission **Zone → DNS → Edit** for the domain. Editing keeps the token's value, so the GitHub
   secret stays as it is.
5. **Run it.** Run **Actions → Set up sending email → Run workflow**. It adds the domain to Resend
   (sending only), adds Resend's DNS records (`resend._domainkey`, and an MX and SPF record on
   `send.`) and a DMARC record if the domain has none, waits for Resend to verify the domain
   (usually a few minutes), sends a test message to admin@gradileo.com, then stores a key that can
   only send from the domain in Supabase Vault for the reminders. It never touches the domain's
   own MX and SPF records, which Email Routing owns. It ends with **Done**; the test message
   arrives in the inbox that admin@ forwards to.

Running the workflow again only adds what is missing and gives the reminders a fresh key (the old
one is deleted). To reply as admin@gradileo.com from Gmail, add it under Gmail's **Settings →
Accounts → Send mail as** with the same SMTP details as step 3 and a Resend key with Sending
access.

---

### 3.4 The AI tutor's voice

The AI tutor speaks with the explainer videos' voice, recorded ahead of time for every lesson. The
recording tool (`video/tools/tutor-voice.ts`) builds each lesson's slides as a self-paced student
sees them, gets what the tutor says at each step, voices it with Kokoro (the videos' voice and calm
pace) and writes one MP3 and one manifest per lesson. The Cloudflare build copies every recording
into the site at `/tutor/` (`scripts/tutor-voice-files.mjs`), and the tutor plays them. A lesson
without a recording still works: the tutor shows its words on screen.

The recordings are kept in two places, and the build copies both:

- **The `tutor-voice` branch** holds every recording made since December 2026, one folder per
  course. It shares no history with `main` and is never merged; the build fetches only its latest
  commit. `video/tools/tutor-voice-store.sh` fills it.
- **The `tutor-voice-<course>` releases** (`tutor-voice-math10c`, …) hold the recordings the
  **Tutor voice** workflow (`.github/workflows/tutor-voice.yml`) made until GitHub locked Actions on
  Gradileo's own account in December 2026. The build lists their files through the GitHub API and
  downloads them from their public links, which use no API calls; when the build's address has used
  up the API's 60 calls an hour, it uses `scripts/tutor-voice-files.txt` instead. The branch's files
  are copied after them, so a lesson recorded again in the branch replaces its release recording.

**Recording new and changed lessons (Gradileo's own repository).** After a merge that adds or
changes lessons, run, on a computer or in a Claude session with permission to push the branch:

```
npm ci && (cd video && npm ci)
bash video/tools/tutor-voice-store.sh             # every course; or name courses: phys10 eng-more
bash video/tools/tutor-voice-store.sh --check     # only list lessons with no recording
```

It reads the existing manifests, so a lesson whose recording would not change is skipped and only
new or changed lessons are recorded (about two minutes each), then commits them to the branch and
pushes it. The next Cloudflare build (any merge, or the daily rebuild at 05:23 UTC) puts them on the
site. Set `MINIMAX_API_KEY` (in a cloud session, in the environment's settings, never in the
repository) so MiniMax writes the tutor's lines; without it the tutor reads each step from the slide,
and a later run with the key rewrites those slides and records them again.

**A copy whose account can run Actions** can keep using the workflow, which records into releases:

1. Add the repository secret `MINIMAX_API_KEY` (Settings → Secrets and variables → Actions) so
   MiniMax writes the tutor's lines; optionally set the repository variables `MINIMAX_MODEL` and
   `MINIMAX_BASE_URL`.
2. Run it from **Actions → Tutor voice → Run workflow** (leave the course box empty for every
   course). Each course records in its own job; a course too long for one run stops cleanly and
   the next run carries on. A lesson whose recording would not change is skipped. The next build
   puts the new files on the site. A run that records every course again can use up GitHub's
   hourly allowance of API calls; a course then waits for it to reset before publishing, so
   nothing it recorded is lost. After new recordings, run `node scripts/tutor-voice-files.mjs
   --list` and commit that list.

To try one lesson on your own computer: `npx tsx --tsconfig tsconfig.json
video/tools/tutor-voice.ts m10c-1-1 --out video/out/tutor` (after `npm ci` in `video/`).

### 3.5 Search Console report

The **Search Console report** workflow (`.github/workflows/search-console.yml`,
`scripts/search-console-report.mjs`), run by hand from the Actions tab (it ran once a month until
GitHub locked Actions on Gradileo's own account in December 2026; there the script is now run by
hand on a computer with the same key), reads how gradileo.com did in Google search over the last 28
days and opens an issue labelled `search-console`. It lists the queries where a page sits on page 2
(average position 8 to 20), the queries that are seen often on page 1 but rarely clicked, and the
pages that bring the most visitors. A page's search title and description can then be changed in
`src/seo/overrides.json` (keyed by lesson id), or the lesson improved so it answers the query sooner.

The site has to be a Search Console property first. In
[Search Console](https://search.google.com/search-console/welcome) choose **Domain**, enter
`gradileo.com`, and add the TXT record it shows in Cloudflare's DNS settings. Then, under
**Sitemaps**, submit the full address `https://gradileo.com/sitemap.xml` (a Domain property rejects
a bare `sitemap.xml` as an invalid address). This was done on 22 November 2026.

It signs in as a Google Cloud service account, so it needs no password and can only read. Do these
in order, once:

1. In the [Google Cloud console](https://console.cloud.google.com/), choose a project (the one used
   for YouTube is fine), open **APIs & Services → Library**, search for **Google Search Console
   API** and press **Enable**.
2. Open **IAM & Admin → Service accounts → Create service account**, name it
   `gradileo-search-console`, and press **Done** without giving it any roles. Open it, go to
   **Keys → Add key → Create new key → JSON**, and keep the file that downloads. Copy the
   account's email address (it ends in `iam.gserviceaccount.com`).
3. In [Search Console](https://search.google.com/search-console), open the gradileo.com property,
   then **Settings → Users and permissions → Add user**. Paste the service account's email and
   choose **Restricted** permission.
4. In the GitHub repository, open **Settings → Secrets and variables → Actions → New repository
   secret**, name it `GSC_SERVICE_ACCOUNT_KEY`, paste the whole JSON file as its value, and save.
   Then delete the downloaded file.
5. Run it once from **Actions → Search Console report → Run workflow**. Google needs a few weeks of
   data on the new lesson pages before the report has much in it.

Also add the site to [Bing Webmaster Tools](https://www.bing.com/webmasters) with **Import from
Google Search Console**. Bing's index also feeds ChatGPT search and Copilot, and the import brings
the sitemap with it.

## Privacy checklist

- Generated student accounts use usernames, so students do not need to share an email address.
- Choose a Canadian Supabase region and review your district's privacy requirements (in Alberta,
  the FOIP Act) before entering real student names.
- For analysis, MiniMax receives skill names, scores, sample wrong answers and each student's
  first name with a last initial (for example "Amara O."); surnames and emails are never sent.
  If your district requires it, use only the offline analyst by not setting `MINIMAX_API_KEY`.
- Teachers can remove a student from a class at any time. Deleting the user in
  **Authentication → Users** removes all of their data.

## Running the checks locally

```bash
npm test                         # unit and content tests
npx playwright test              # browser tests (demo mode)
PGHOST=localhost PGUSER=postgres PGPASSWORD=postgres npm run test:db   # database policies
npm run functions:check          # Edge Function type-check (downloads Deno through npx)
```
