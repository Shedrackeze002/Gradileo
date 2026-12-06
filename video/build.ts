/**
 * Builds explainer videos from their scripts (src/content/<course>/videos/<id>.ts):
 *
 *   npx tsx video/build.ts m10c-2-1 [more ids] [--voice af_heart] [--speed 1] [--fps 30]
 *                                   [--pace old] [--stills] [--quick] [--no-qa] [--thumbnail]
 *                                   [--parts 3]   (renders in 3 browsers at once, for slow 3D videos)
 *
 * For each video it voices every line (Kokoro, cached in video/.cache), lays out the timeline from
 * the narration, renders every frame of video/stage.html in Chromium, and writes to video/out/<id>/:
 * the MP4 (1920×1080, H.264, AAC), captions (VTT and SRT), a thumbnail, the YouTube title and
 * description with chapters, and a pronunciation report. It also records the video's length and
 * question cues in src/content/videos.json for the lesson player.
 *
 * --stills  saves a picture of the end of each scene instead of the MP4 (for checking the design).
 * --at 12,14.5  with --stills, saves a picture at each of these times in seconds as well (for
 *              checking a motion part way through, which the end of a scene does not show).
 * --quick   estimates the narration from the words instead of voicing it (with --stills).
 * --no-qa   skips the Whisper pronunciation check.
 * --thumbnail  makes only the thumbnail (after a change to the script's figures or the design).
 * --pace old   the faster pace of Math 10C, 10-3 and 10-4 (voice speed 1, shorter pauses), to make
 *              one of their videos again so it matches the rest of its course.
 */
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { existsSync, mkdirSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { chromium, type Browser, type Page } from '@playwright/test';
import { createServer } from 'vite';
import { captions, toSrt, toVtt } from '../src/video/captions.ts';
import { checkScript, type Explainer } from '../src/video/script.ts';
import { speechText } from '../src/video/words.ts';
import { clock, compile, OLD_PACE, TIMING, youtubeChapters, type Timeline } from '../src/video/timeline.ts';
import { youtubeText } from '../src/video/youtube-text.ts';
import { narrate, useCache, type Voice } from './lib/narrate.ts';
import { normalise, transcribe, wer } from './lib/qa.ts';
import { writeWav, type Pcm } from './lib/wav.ts';
import type { StageApi } from '../src/video/stage/main.tsx';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'video/out');
const CACHE = path.join(ROOT, 'video/.cache');
const MANIFEST = path.join(ROOT, 'src/content/videos.json');

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(`--${name}`);
const option = (name: string, fallback: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const ids = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && ['--voice', '--speed', '--fps', '--pace', '--at', '--parts'].includes(args[i - 1])));
// Speed 0.85 gives about 150 to 155 spoken words a minute on plain sentences, a calm teaching pace
// (Kokoro's speed is not proportional: 1 gave about 175, which felt rushed, and 0.9 only about 165).
const oldPace = option('pace', 'calm') === 'old';
if (oldPace) Object.assign(TIMING, OLD_PACE);
const voice: Voice = { name: option('voice', 'af_heart'), speed: Number(option('speed', oldPace ? '1' : '0.85')) };
const FPS = Number(option('fps', '30'));
/** Every video runs at least two minutes; a shorter one needs more in its script. */
const MIN_SECONDS = 120;
/**
 * There is no time limit: a video takes as long as the simplest explanation needs. Past fifteen
 * minutes the build only notes it, as a check that the length is intended.
 */
const LONG_SECONDS = 15 * 60;
/** The quick estimate runs about a tenth long (2:06 for a video voiced at 1:52), so it needs more. */
const QUICK_MARGIN = 1.12;

function findScript(id: string): string {
  for (const course of readdirSync(path.join(ROOT, 'src/content'))) {
    const file = path.join(ROOT, 'src/content', course, 'videos', `${id}.ts`);
    if (existsSync(file)) return file;
  }
  throw new Error(`No script for "${id}" in src/content/<course>/videos/.`);
}

const log = (msg: string) => console.log(`${new Date().toISOString().slice(11, 19)}  ${msg}`);

async function voiceLines(x: Explainer) {
  const durations: Record<string, number> = {};
  const clips: Record<string, Pcm> = {};
  for (const [si, s] of x.scenes.entries()) {
    for (const [li, l] of s.lines.entries()) {
      const key = `${si}.${li}`;
      if (flag('quick')) {
        durations[key] = Math.max(1.2, l.say.split(/\s+/).length / (2.7 * voice.speed));
        continue;
      }
      const clip = await narrate(CACHE, speechText(l.say), voice);
      durations[key] = clip.seconds;
      clips[key] = clip.pcm;
    }
  }
  return { durations, clips };
}

/** The narration track: every line's clip at its place in the timeline. */
function track(tl: Timeline, clips: Record<string, Pcm>): Pcm {
  const rate = Object.values(clips)[0].rate;
  const samples = new Float32Array(Math.ceil(tl.duration * rate) + rate);
  for (const l of tl.lines) samples.set(clips[l.key].samples, Math.round(l.start * rate));
  return { rate, samples };
}

async function stage(page: Page, id: string, tl: Timeline) {
  await page.evaluate(([i, t]) => (window as unknown as { __stage: StageApi }).__stage.load(i, t), [id, tl] as const);
}

/** The stage page; a paper-style video opens it with ?style=paper, which sets its colours (src/video/stage/tex.ts). */
const stageUrl = (base: string, x: Explainer) => `${base}video/stage.html${x.style === 'paper' ? '?style=paper' : ''}`;

const seek = (page: Page, t: number) => page.evaluate((s) => (window as unknown as { __stage: StageApi }).__stage.seek(s), t);

const SOUND = ['-af', 'loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest'];

/**
 * Renders frames [from, to) of the video into `file`, with the sound from `wav`; without `wav` the
 * file is one silent part of a video that `joinParts` puts together.
 */
async function renderVideo(page: Page, tl: Timeline, wav: string | null, file: string, from = 0, to = Math.ceil(tl.duration * FPS)) {
  const frames = to;
  const ff = spawn(
    'ffmpeg',
    ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', ...(wav ? ['-i', wav] : []),
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-tune', 'animation', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-g', String(FPS * 2),
      ...(wav ? SOUND : ['-an']), file],
    { stdio: ['pipe', 'inherit', 'inherit'] },
  );
  const done = once(ff, 'close');
  let last: Buffer | null = null;
  let lastKey = '';
  let shots = 0;
  const started = Date.now();
  try {
    for (let i = from; i < frames; i++) {
      const key = await seek(page, i / FPS);
      if (key !== lastKey || !last) {
        // JPEG at high quality: much faster than PNG to capture and decode, and the H.264 encode
        // that follows is lossy anyway.
        last = await page.screenshot({ type: 'jpeg', quality: 95 });
        lastKey = key;
        shots++;
      }
      if (!ff.stdin.write(last)) await once(ff.stdin, 'drain');
      if (i % (FPS * 20) === 0) log(`  frame ${i}/${frames} (${shots} drawn)${from ? ` [part from ${from}]` : ''}`);
    }
  } catch (e) {
    // Never leave a partial video behind.
    ff.kill('SIGKILL');
    await done;
    rmSync(file, { force: true });
    throw e;
  }
  ff.stdin.end();
  const [code] = await done;
  if (code !== 0) throw new Error(`ffmpeg failed with code ${code}.`);
  log(`  ${frames - from} frames, ${shots} drawn, in ${Math.round((Date.now() - started) / 1000)} s`);
}

/** Puts the silent parts together, end to end, and adds the sound. */
async function joinParts(parts: string[], wav: string, file: string) {
  const list = `${file}.parts.txt`;
  writeFileSync(list, parts.map((p) => `file '${p}'\n`).join(''));
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-i', wav, '-c:v', 'copy', ...SOUND, file], { stdio: 'inherit' });
  const [code] = await once(ff, 'close');
  rmSync(list, { force: true });
  for (const p of parts) rmSync(p, { force: true });
  if (code !== 0) throw new Error(`ffmpeg could not join the parts (code ${code}).`);
}

async function qa(x: Explainer, tl: Timeline, clips: Record<string, Pcm>, file: string) {
  const rows: string[] = [];
  let flagged = 0;
  for (const l of tl.lines) {
    const heard = await transcribe(clips[l.key]);
    const rate = wer(normalise(l.say), normalise(heard));
    if (rate > 0.12) flagged++;
    rows.push(`${rate > 0.12 ? 'CHECK' : 'ok   '} ${(rate * 100).toFixed(0).padStart(3)}%  ${clock(l.start)}  ${l.say}${rate > 0 ? `\n                  heard: ${heard}` : ''}`);
  }
  writeFileSync(file, `Pronunciation check for ${x.id}: Whisper's transcript of each line compared with the script.\n${flagged} of ${tl.lines.length} lines to listen to (marked CHECK).\n\n${rows.join('\n')}\n`);
  log(`  pronunciation: ${flagged} of ${tl.lines.length} lines to listen to`);
}

function updateManifest(x: Explainer, tl: Timeline) {
  const all = existsSync(MANIFEST) ? (JSON.parse(readFileSync(MANIFEST, 'utf8')) as Record<string, unknown>) : {};
  all[x.id] = { lessonId: x.lessonId, title: x.title, duration: Math.round(tl.duration), voice: voice.name, chapters: youtubeChapters(tl) ?? tl.chapters, cues: tl.cues };
  const sorted = Object.fromEntries(Object.entries(all).sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true })));
  writeFileSync(MANIFEST, `${JSON.stringify(sorted, null, 2)}\n`);
}

/** The video's thumbnail, 1280×720, as thumbnail.png in its folder. */
async function thumbnail(browser: Browser, base: string, x: Explainer, dir: string) {
  const id = x.id;
  const thumb = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  // The thumbnail keeps the dark palette for now: its background is not drawn in the paper style yet.
  await thumb.goto(`${base}video/stage.html`);
  await thumb.evaluate((i) => (window as unknown as { __stage: StageApi }).__stage.thumbnail(i), id);
  await thumb.screenshot({ path: path.join(dir, 'thumbnail.png') });
  await thumb.close();
}

async function main() {
  if (!ids.length) throw new Error('Name at least one video, for example: npx tsx video/build.ts m10c-2-1');
  useCache(CACHE);
  // No file watching or hot reload: editing a script while a video renders must not reload the stage.
  // Vite serves a file by its real path and refuses one outside the root. In a second working copy
  // whose node_modules is a link to the first one's, that refused the fonts, and the videos were
  // drawn in the browser's own fonts; so the real folder is allowed as well.
  const allow = [ROOT, realpathSync(path.join(ROOT, 'node_modules'))];
  const server = await createServer({ root: ROOT, configFile: path.join(ROOT, 'vite.config.ts'), logLevel: 'error', server: { port: 5199, strictPort: false, hmr: false, watch: null, fs: { allow } } });
  await server.listen();
  const base = server.resolvedUrls?.local[0] ?? 'http://localhost:5199/';
  // WebGL for 3D worlds (src/video/world/) runs on the CPU in a headless browser without a GPU.
  const gl = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
  const launch = () => chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH, args: gl } : { args: gl });
  const browser = await launch();
  try {
    for (const id of ids) {
      const x = ((await import(findScript(id))) as { default: Explainer }).default;
      const problems = checkScript(x);
      if (problems.length) throw new Error(`${id}:\n${problems.join('\n')}`);
      const dir = path.join(OUT, id);
      mkdirSync(dir, { recursive: true });
      if (flag('thumbnail')) {
        await thumbnail(browser, base, x, dir);
        log(`${id}: thumbnail in ${path.relative(ROOT, dir)}`);
        continue;
      }
      log(`${id}: voicing ${x.scenes.reduce((n, s) => n + s.lines.length, 0)} lines with ${voice.name}`);
      const { durations, clips } = await voiceLines(x);
      const tl = compile(x, durations);
      log(`${id}: ${clock(tl.duration)} long${flag('quick') ? ' (estimated)' : ''}, ${tl.chapters.length} chapters, ${tl.cues.length} questions`);
      if (tl.duration < MIN_SECONDS * (flag('quick') ? QUICK_MARGIN : 1)) log(`${id}: WARNING: likely shorter than ${clock(MIN_SECONDS)}; add to the script.`);
      if (tl.duration > LONG_SECONDS) log(`${id}: note: longer than ${clock(LONG_SECONDS)}; fine if the explanation needs it.`);

      const errors: string[] = [];
      const open = async (b: Browser) => {
        const pg = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 });
        pg.on('pageerror', (e) => errors.push(e.message));
        // A file the stage asked for and did not get (a font, say) changes how every frame looks.
        pg.on('response', (r) => void (r.status() >= 400 && errors.push(`${r.status()} for ${new URL(r.url()).pathname}`)));
        pg.on('requestfailed', (r) => errors.push(`could not load ${new URL(r.url()).pathname}`));
        await pg.goto(stageUrl(base, x));
        await stage(pg, id, tl);
        await pg.evaluate(() => document.fonts.ready);
        return pg;
      };
      // A frame that failed to draw (a TeX mistake, say) must not end up in a video.
      const sound = () => {
        if (errors.length) throw new Error(`${id}: the stage reported errors:\n${[...new Set(errors)].join('\n')}`);
      };
      const page = await open(browser);
      sound();
      if (flag('stills')) {
        rmSync(path.join(dir, 'stills'), { recursive: true, force: true });
        mkdirSync(path.join(dir, 'stills'), { recursive: true });
        for (const [si, s] of tl.scenes.entries()) {
          await seek(page, s.end - 0.4);
          await page.screenshot({ path: path.join(dir, 'stills', `scene-${String(si + 1).padStart(2, '0')}.png`) });
        }
        for (const at of option('at', '').split(',').filter(Boolean).map(Number)) {
          await seek(page, at);
          await page.screenshot({ path: path.join(dir, 'stills', `at-${at.toFixed(1).padStart(6, '0')}.png`) });
        }
        sound();
        log(`${id}: stills in ${path.relative(ROOT, path.join(dir, 'stills'))}`);
      } else {
        const wav = path.join(CACHE, `${id}.wav`);
        writeWav(wav, track(tl, clips));
        log(`${id}: rendering at ${FPS} fps`);
        const parts = Math.max(1, Math.floor(Number(option('parts', '1'))));
        if (parts === 1) await renderVideo(page, tl, wav, path.join(dir, `${id}.mp4`));
        else {
          // Slow 3D videos: each part renders in a browser of its own (one CPU core each) at the
          // same time, then the parts are joined.
          const frames = Math.ceil(tl.duration * FPS);
          const cuts = Array.from({ length: parts + 1 }, (_, k) => Math.round((frames * k) / parts));
          const extra = await Promise.all(Array.from({ length: parts - 1 }, () => launch()));
          try {
            const pages = [page, ...(await Promise.all(extra.map(open)))];
            const files = pages.map((_, k) => path.join(dir, `${id}.part${k}.mp4`));
            await Promise.all(pages.map((pg, k) => renderVideo(pg, tl, null, files[k], cuts[k], cuts[k + 1])));
            sound();
            await joinParts(files, wav, path.join(dir, `${id}.mp4`));
          } finally {
            await Promise.all(extra.map((b) => b.close()));
          }
        }
        sound();
        const cs = captions(tl.lines);
        writeFileSync(path.join(dir, 'captions.vtt'), toVtt(cs));
        writeFileSync(path.join(dir, 'captions.srt'), toSrt(cs));
        writeFileSync(path.join(dir, 'youtube.txt'), `${youtubeText(x, youtubeChapters(tl))}\n`);
        // The lesson player lists lessons' videos; a video about Gradileo itself is not one.
        if (x.lessonId) updateManifest(x, tl);
        if (!flag('no-qa')) await qa(x, tl, clips, path.join(dir, 'pronunciation.txt'));
      }
      await page.close();
      await thumbnail(browser, base, x, dir);
      log(`${id}: done, in ${path.relative(ROOT, dir)}`);
    }
  } finally {
    await browser.close();
    await server.close();
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
