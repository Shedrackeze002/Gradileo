// Fetches Supabase's edge-runtime program, the bundler that `supabase functions deploy` runs inside
// Docker, without Docker: it reads the official image from GitHub's container registry, checks
// every download against its sha256 digest, and unpacks only the program. deploy-backend.mjs uses
// it to bundle the Edge Functions on Cloudflare, which has no Docker, because Supabase's
// server-side bundler refuses functions over 5 MB and the engine functions are far larger.
//
//   node scripts/edge-runtime.mjs    # prints the program's path, downloading it the first time
//
// The image is pinned by digest to the edge-runtime version that Supabase CLI 2.121.0 bundles with
// (apps/cli/src/shared/services/Dockerfile there), for linux/amd64.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { chmodSync, existsSync, mkdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const EDGE_RUNTIME_VERSION = 'v1.77.4';
const IMAGE = 'supabase/edge-runtime';
const MANIFEST = 'sha256:fded42ff725708990b1a0803633c2659453259d075c4bec6b4d01dfb82dc055e';
const registry = 'https://ghcr.io/v2';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');

async function get(url, token, accept) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}`, ...(accept ? { Accept: accept } : {}) },
      });
      if (!res.ok) throw new Error(`${url} answered ${res.status}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (e) {
      if (attempt >= 4) throw e;
      await new Promise((r) => setTimeout(r, attempt * 2000));
    }
  }
}

function checked(buf, digest) {
  const sum = `sha256:${createHash('sha256').update(buf).digest('hex')}`;
  if (sum !== digest) throw new Error(`Download does not match ${digest} (got ${sum}).`);
  return buf;
}

/** The path of the edge-runtime program, downloaded into node_modules/.cache the first time. */
export async function edgeRuntime() {
  const dir = join(root, 'node_modules', '.cache', 'edge-runtime', EDGE_RUNTIME_VERSION);
  const bin = join(dir, 'edge-runtime');
  if (existsSync(bin)) return bin;
  if (process.platform !== 'linux' || process.arch !== 'x64') {
    throw new Error('The edge-runtime program is only fetched for linux/x64; elsewhere use `npm run functions:deploy` with Docker.');
  }
  const tokenRes = await fetch(`https://ghcr.io/token?scope=repository:${IMAGE}:pull`);
  const { token } = await tokenRes.json();
  const manifest = JSON.parse(
    checked(await get(`${registry}/${IMAGE}/manifests/${MANIFEST}`, token, 'application/vnd.oci.image.manifest.v1+json'), MANIFEST),
  );
  const config = JSON.parse(
    checked(await get(`${registry}/${IMAGE}/blobs/${manifest.config.digest}`, token), manifest.config.digest),
  );
  // The layer that copies the program in: history entries without a layer are skipped in step.
  const layered = config.history.filter((h) => !h.empty_layer);
  const at = layered.findIndex((h) => /COPY \S*edge-runtime \/usr\/local\/bin\/edge-runtime(\s|$)/.test(h.created_by ?? ''));
  if (at < 0) throw new Error(`No layer of ${IMAGE}@${MANIFEST} holds /usr/local/bin/edge-runtime.`);
  const layer = manifest.layers[at];
  const blob = checked(await get(`${registry}/${IMAGE}/blobs/${layer.digest}`, token), layer.digest);
  const tmp = `${dir}.tmp`;
  rmSync(tmp, { recursive: true, force: true });
  mkdirSync(tmp, { recursive: true });
  writeFileSync(join(tmp, 'layer.tar.gz'), blob);
  execFileSync('tar', ['-xzf', 'layer.tar.gz', 'usr/local/bin/edge-runtime'], { cwd: tmp });
  mkdirSync(dir, { recursive: true });
  renameSync(join(tmp, 'usr', 'local', 'bin', 'edge-runtime'), bin);
  chmodSync(bin, 0o755);
  rmSync(tmp, { recursive: true, force: true });
  return bin;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) console.log(await edgeRuntime());
