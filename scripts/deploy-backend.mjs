// Deploys the Supabase backend without GitHub Actions: applies the database migrations that the
// project has not had yet, and redeploys each Edge Function whose code changed in git after it was
// last deployed. scripts/cloudflare-deploy.sh runs the migrations before each deploy of the site,
// so a failed migration stops the site deploy too, and the functions after it (docs/SETUP.md,
// "2.7 Deploy the backend automatically"). It can be run by hand from any computer with the token:
//
//   SUPABASE_ACCESS_TOKEN=… node scripts/deploy-backend.mjs            # only what changed
//   SUPABASE_ACCESS_TOKEN=… node scripts/deploy-backend.mjs --all      # every function
//   SUPABASE_ACCESS_TOKEN=… node scripts/deploy-backend.mjs --dry-run  # say what would happen
//
// SUPABASE_ACCESS_TOKEN is a personal access token (supabase.com/dashboard/account/tokens). The
// project is SUPABASE_PROJECT_ID, or else the one in .env.production. Migrations go through the
// Management API, so no database password is needed; each runs in a transaction with its record in
// supabase_migrations.schema_migrations, as `supabase db push` would write it. A migration counts
// as applied when that table has its version or its name, so one applied by hand with the Supabase
// MCP (which records its own timestamp as the version) is not run again. Without a token the
// script says so and stops without failing, so a copy of the repository without it still deploys.
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = new Set(process.argv.slice(2));
const dryRun = args.has('--dry-run');
const all = args.has('--all');
const token = process.env.SUPABASE_ACCESS_TOKEN;
const api = 'https://api.supabase.com/v1';

function projectRef() {
  if (process.env.SUPABASE_PROJECT_ID) return process.env.SUPABASE_PROJECT_ID;
  const env = readFileSync(join(root, '.env.production'), 'utf8');
  const m = env.match(/^VITE_SUPABASE_URL=https:\/\/([a-z0-9]+)\.supabase\.co/m);
  if (!m) throw new Error('Set SUPABASE_PROJECT_ID; .env.production names no Supabase project.');
  return m[1];
}

async function call(method, path, body) {
  const res = await fetch(`${api}${path}`, {
    method,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method} ${path} answered ${res.status}: ${text.slice(0, 500)}`);
  return text ? JSON.parse(text) : null;
}

const sqlText = (s) => `'${String(s).replace(/'/g, "''")}'`;
const git = (...a) => execFileSync('git', a, { cwd: root, encoding: 'utf8' }).trim();

// The functions that `npm run functions:deploy` deploys, in the same order.
const functions = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
  .scripts['functions:deploy'].split('supabase functions deploy ')[1].trim().split(/\s+/);

/** When the code a function is built from last changed in git (seconds since 1970); 0 when the
 * history does not say (a shallow clone), which counts as changed. */
function lastChange(fn) {
  const dir = join(root, 'supabase', 'functions', fn);
  const usesEngine = readdirSync(dir).some(
    (f) => f.endsWith('.ts') && readFileSync(join(dir, f), 'utf8').includes('_shared/engine'),
  );
  const paths = [
    `supabase/functions/${fn}`,
    'supabase/functions/_shared',
    'supabase/functions/deno.json',
    'supabase/functions/deno.lock',
    'supabase/config.toml',
    ...(usesEngine ? ['engine'] : []),
  ];
  return Number(git('log', '-1', '--format=%ct', 'HEAD', '--', ...paths) || 0);
}

async function migrate(ref) {
  const files = readdirSync(join(root, 'supabase', 'migrations')).filter((f) => /^\d+_.+\.sql$/.test(f)).sort();
  const rows = await call('POST', `/projects/${ref}/database/query`, {
    query: 'select version, name from supabase_migrations.schema_migrations',
  });
  const applied = new Set(rows.flatMap((r) => [r.version, r.name]).filter(Boolean));
  const missing = files.filter((f) => {
    const [version, ...rest] = f.replace(/\.sql$/, '').split('_');
    return !applied.has(version) && !applied.has(rest.join('_'));
  });
  if (!missing.length) {
    console.log(`Database: all ${files.length} migrations are applied.`);
    return;
  }
  for (const file of missing) {
    const [version, ...rest] = file.replace(/\.sql$/, '').split('_');
    const name = rest.join('_');
    if (dryRun) {
      console.log(`Database: would apply ${file}`);
      continue;
    }
    const sql = readFileSync(join(root, 'supabase', 'migrations', file), 'utf8');
    await call('POST', `/projects/${ref}/database/query`, {
      query: `begin;\n${sql}\n;\ninsert into supabase_migrations.schema_migrations (version, name, statements) values (${sqlText(version)}, ${sqlText(name)}, array[${sqlText(sql)}]);\ncommit;`,
    });
    console.log(`Database: applied ${file}`);
  }
}

async function deployFunctions(ref) {
  const deployed = new Map((await call('GET', `/projects/${ref}/functions`)).map((f) => [f.slug, f.updated_at]));
  const stale = functions.filter((fn) => {
    if (all || !deployed.has(fn)) return true;
    const changed = lastChange(fn);
    return changed === 0 || changed * 1000 > deployed.get(fn);
  });
  if (!stale.length) {
    console.log(`Functions: all ${functions.length} are up to date with git.`);
    return;
  }
  console.log(`Functions to deploy: ${stale.join(', ')}`);
  if (dryRun) return;
  execFileSync('node', ['scripts/sync-engine.mjs'], { cwd: root, stdio: 'inherit' });
  execFileSync(
    'npx',
    ['-y', 'supabase@2.121.0', 'functions', 'deploy', ...stale, '--project-ref', ref, '--use-api'],
    { cwd: root, stdio: 'inherit', env: { ...process.env, SUPABASE_ACCESS_TOKEN: token } },
  );
}

if (!token) {
  console.log('SUPABASE_ACCESS_TOKEN is not set, so the backend was not deployed.');
  process.exit(0);
}
const ref = projectRef();
console.log(`Supabase project ${ref}${dryRun ? ' (dry run)' : ''}`);
// --migrations or --functions runs only that half (scripts/cloudflare-deploy.sh runs the migrations
// before the site goes out and the functions after it); with neither, both run.
const onlyMigrations = args.has('--migrations');
const onlyFunctions = args.has('--functions');
if (!onlyFunctions) await migrate(ref);
if (!onlyMigrations) await deployFunctions(ref);
