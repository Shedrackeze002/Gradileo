// The AI tutor's recorded voice: one MP3 and one manifest per lesson (docs/SETUP.md 3.4). The site
// serves them at /tutor/. They are kept in two places:
//
// - the tutor-voice-<course> releases on GitHub, made by the Tutor voice workflow until GitHub
//   locked Actions on the owner's account in December 2026;
// - the tutor-voice branch, one folder per course, made since then by
//   video/tools/tutor-voice-store.sh. Its files are copied after the releases', so a lesson
//   recorded again there replaces its release recording.
//
//   node scripts/tutor-voice-files.mjs dist/tutor   put every file into the folder (the build)
//   node scripts/tutor-voice-files.mjs --list       rewrite scripts/tutor-voice-files.txt
//
// The release files are listed through the GitHub API, which allows 60 calls an hour without a token
// (GITHUB_TOKEN or GH_TOKEN raises that), one call per 100 files. When the API cannot be used, the
// download falls back to scripts/tutor-voice-files.txt, the list from the last --list run, so a
// build on a shared address that has used up its calls still gets the voice. Files download from
// their public links, which use no API calls. A file the list names but the release no longer has
// (a lesson recorded again since) is skipped with a warning; any other failure fails the build.
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const listFile = join(root, 'scripts', 'tutor-voice-files.txt');
const repo = process.env.GITHUB_REPOSITORY || 'Shedrackeze002/gradileo';
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function github(path) {
  const res = await fetch(`https://api.github.com/${path}`, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'gradileo-build',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  if (!res.ok) throw new Error(`GitHub API ${path} answered ${res.status}`);
  return res.json();
}

async function pages(path) {
  const out = [];
  for (let page = 1; ; page++) {
    const items = await github(`${path}${path.includes('?') ? '&' : '?'}per_page=100&page=${page}`);
    out.push(...items);
    if (items.length < 100) return out;
  }
}

/** The public links of every tutor voice file, from the API. */
async function listFromGitHub() {
  const releases = (await pages(`repos/${repo}/releases`)).filter((r) => r.tag_name.startsWith('tutor-voice-'));
  const urls = [];
  for (const r of releases) {
    for (const a of await pages(`repos/${repo}/releases/${r.id}/assets`)) urls.push(a.browser_download_url);
  }
  if (!urls.length) throw new Error('The API listed no tutor voice files.');
  return [...new Set(urls)].sort();
}

/** Downloads one file, retrying on network errors and server errors. Returns 'ok' or 'gone'. */
async function download(url, dir) {
  const out = join(dir, url.slice(url.lastIndexOf('/') + 1));
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'gradileo-build' } });
      if (res.status === 404) return 'gone';
      if (!res.ok) throw new Error(`answered ${res.status}`);
      const body = Buffer.from(await res.arrayBuffer());
      if (!body.length) throw new Error('was empty');
      writeFileSync(out, body);
      return 'ok';
    } catch (e) {
      if (attempt >= 6) throw new Error(`${url} ${e.message}`);
      await sleep(5000 * attempt);
    }
  }
}

async function downloadAll(dir) {
  let urls;
  try {
    urls = await listFromGitHub();
    console.log(`Tutor voice: the GitHub API lists ${urls.length} files.`);
  } catch (e) {
    urls = readFileSync(listFile, 'utf8').split('\n').filter(Boolean);
    console.log(`Tutor voice: ${e.message}; using the ${urls.length} files in scripts/tutor-voice-files.txt.`);
  }
  if (!urls.length) throw new Error('No tutor voice files to download.');
  mkdirSync(dir, { recursive: true });
  const gone = [];
  let next = 0;
  async function worker() {
    while (next < urls.length) {
      const url = urls[next++];
      if ((await download(url, dir)) === 'gone') gone.push(url);
    }
  }
  await Promise.all(Array.from({ length: 8 }, worker));
  for (const url of gone) console.warn(`Tutor voice: no longer in its release, skipped: ${url}`);
  if (gone.length) console.warn('Run `node scripts/tutor-voice-files.mjs --list` and commit the list.');
  const lessons = urls.filter((u) => u.endsWith('.json') && !gone.includes(u)).length;
  console.log(`Tutor voice: ${lessons} lessons have a recorded voice in the releases (${urls.length - gone.length} files).`);
}

/**
 * Copies the files of the tutor-voice branch (public, so no token is needed) into the folder. The
 * voice is not worth holding back a deploy for, so when GitHub cannot be reached the build warns
 * and carries on with the release files (those lessons show the tutor's words until the next build).
 */
function copyBranch(dir) {
  const url = `https://github.com/${repo}.git`;
  const git = (...args) => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] });
  try {
    git('ls-remote', '--exit-code', '--heads', url, 'tutor-voice');
  } catch (e) {
    // 2 means the branch does not exist (a copy of the repository that records with the workflow).
    if (e.status === 2) return console.log('Tutor voice: no tutor-voice branch.');
    return console.warn(`Tutor voice: WARNING, could not reach the tutor-voice branch (${e.message.split('\n')[0]}); its recordings are left out of this build.`);
  }
  const tmp = mkdtempSync(join(tmpdir(), 'tutor-voice-'));
  try {
    try {
      git('init', '--quiet', tmp);
      git('-C', tmp, 'fetch', '--quiet', '--depth', '1', url, 'tutor-voice');
      git('-C', tmp, 'checkout', '--quiet', 'FETCH_HEAD');
    } catch (e) {
      return console.warn(`Tutor voice: WARNING, could not fetch the tutor-voice branch (${e.message.split('\n')[0]}); its recordings are left out of this build.`);
    }
    mkdirSync(dir, { recursive: true });
    let lessons = 0;
    let files = 0;
    for (const course of readdirSync(tmp, { withFileTypes: true })) {
      if (!course.isDirectory() || course.name.startsWith('.')) continue;
      for (const f of readdirSync(join(tmp, course.name))) {
        if (!/\.(json|mp3)$/.test(f)) continue;
        copyFileSync(join(tmp, course.name, f), join(dir, f));
        files++;
        if (f.endsWith('.json')) lessons++;
      }
    }
    console.log(`Tutor voice: ${lessons} lessons have a recorded voice in the tutor-voice branch (${files} files).`);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}

const arg = process.argv[2];
if (arg === '--list') {
  const urls = await listFromGitHub();
  writeFileSync(listFile, urls.join('\n') + '\n');
  console.log(`Wrote ${urls.length} links to scripts/tutor-voice-files.txt`);
} else if (arg) {
  await downloadAll(arg);
  copyBranch(arg);
} else {
  console.error('Usage: node scripts/tutor-voice-files.mjs <folder> | --list');
  process.exit(1);
}
