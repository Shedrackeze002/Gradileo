// Deploys the Supabase backend without GitHub Actions: applies the database migrations that the
// project has not had yet, and redeploys each Edge Function whose code changed in git after it was
// last deployed, or within an hour before (see OVERLAP_MS). scripts/cloudflare-deploy.sh runs the migrations before each deploy of the site,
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
// Functions are bundled here the way `supabase functions deploy` bundles them in Docker, with
// Supabase's edge-runtime program (scripts/edge-runtime.mjs fetches it, as Cloudflare has no
// Docker), and uploaded as eszip files, because Supabase's server-side bundler (`--use-api`)
// refuses anything over 5 MB and the engine functions are about 60 MB before compression.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { brotliCompressSync, constants as zlib } from 'node:zlib';
import { edgeRuntime } from './edge-runtime.mjs';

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

// A build that is still running when the next change is merged deploys its functions after that
// change's commit time, so the next build would wrongly call them up to date. A function is also
// redeployed when its code changed within this long before its last deploy.
const OVERLAP_MS = 60 * 60 * 1000;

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
    return changed === 0 || changed * 1000 > deployed.get(fn) - OVERLAP_MS;
  });
  if (!stale.length) {
    console.log(`Functions: all ${functions.length} are up to date with git.`);
    return;
  }
  console.log(`Functions to deploy: ${stale.join(', ')}`);
  if (dryRun) return;
  execFileSync('node', ['scripts/sync-engine.mjs'], { cwd: root, stdio: 'inherit' });
  const bin = await edgeRuntime();
  // Every function is tried, so one failure does not hold back the others; the run still fails.
  const failed = [];
  for (const fn of stale) {
    try {
      await deployFunction(ref, fn, bin);
    } catch (e) {
      console.error(`Could not deploy ${fn}: ${e.message}`);
      failed.push(fn);
    }
  }
  if (failed.length) throw new Error(`These functions were not deployed: ${failed.join(', ')}`);
}

/** Whether config.toml turns the gateway's JWT check off for a function (all of them do). */
function verifyJwt(fn) {
  const toml = readFileSync(join(root, 'supabase', 'config.toml'), 'utf8');
  const section = toml.split(/^\[/m).find((s) => s.startsWith(`functions.${fn}]`));
  const m = section?.match(/^verify_jwt\s*=\s*(true|false)/m);
  return m ? m[1] === 'true' : true;
}

/** Bundles one function the way `supabase functions deploy` does with Docker (edge-runtime's
 * `bundle`, then "EZBR" and brotli), and uploads it through the Management API. */
async function deployFunction(ref, fn, bin) {
  const entrypoint = join(root, 'supabase', 'functions', fn, 'index.ts');
  const out = join(tmpdir(), `gradileo-${fn}.eszip`);
  execFileSync(bin, ['bundle', '--entrypoint', entrypoint, '--output', out], {
    cwd: root,
    stdio: 'inherit',
    env: { ...process.env, DENO_NO_PACKAGE_JSON: '1' },
  });
  const eszip = readFileSync(out);
  rmSync(out, { force: true });
  const body = Buffer.concat([
    Buffer.from('EZBR'),
    brotliCompressSync(eszip, { params: { [zlib.BROTLI_PARAM_QUALITY]: 6 } }),
  ]);
  const query = new URLSearchParams({
    verify_jwt: String(verifyJwt(fn)),
    entrypoint_path: pathToFileURL(entrypoint).href,
    ezbr_sha256: createHash('sha256').update(body).digest('hex'),
  });
  const upload = (method, path) =>
    fetch(`${api}${path}`, {
      method,
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/vnd.denoland.eszip' },
      body,
    });
  let res = await upload('PATCH', `/projects/${ref}/functions/${fn}?${query}`);
  if (res.status === 404) {
    query.set('slug', fn);
    query.set('name', fn);
    res = await upload('POST', `/projects/${ref}/functions?${query}`);
  }
  if (!res.ok) throw new Error(`Uploading ${fn} answered ${res.status}: ${(await res.text()).slice(0, 500)}`);
  const mb = (n) => (n / 1e6).toFixed(1);
  console.log(`Deployed ${fn} (bundle ${mb(eszip.length)} MB, uploaded ${mb(body.length)} MB).`);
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
