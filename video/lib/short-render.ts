/**
 * Renders a Short (video/lib/shorts.ts) to a 1080×1920 MP4: the narration voiced with Kokoro, each
 * frame drawn from video/shorts/short.html in Chromium and piped to ffmpeg, and, for a Short with a
 * clip, a muted stretch of the lesson's video laid into the frame above the question.
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import type { Browser } from 'playwright';
import { download, find, place, videoFolder } from './google.ts';
import { narrate, useCache, type Voice } from './narrate.ts';
import { narration, type ShortSpec } from './shorts.ts';
import { writeWav } from './wav.ts';

const ROOT = path.resolve(import.meta.dirname, '../..');
export const SHORTS_OUT = path.join(ROOT, 'video/out/shorts');
const CACHE = path.join(ROOT, 'video/.cache');
const FPS = 30;
const VOICE: Voice = { name: 'af_heart', speed: 0.95 };
/** Between lines, and the silent countdown after "pick an answer". */
const GAP = 0.45;
const COUNT = 3;

/** The lesson's MP4: rendered in this session, or else fetched from its Drive folder. */
async function lessonMp4(id: string): Promise<string> {
  const local = path.join(ROOT, 'video/out', id, `${id}.mp4`);
  if (existsSync(local)) return local;
  const fetched = path.join(SHORTS_OUT, 'lessons', `${id}.mp4`);
  if (existsSync(fetched)) return fetched;
  const folder = await videoFolder(place(id));
  const file = folder && (await find(`${id}.mp4`, folder, false));
  if (!file) throw new Error(`${id}: no MP4 in this session or in Drive`);
  mkdirSync(path.dirname(fetched), { recursive: true });
  writeFileSync(fetched, await download(file.id));
  return fetched;
}

/** Builds the Short; with `stills`, writes a picture of each stage instead. Returns the MP4's path. */
export async function renderShort(spec: ShortSpec, browser: Browser, stills = false): Promise<string> {
  mkdirSync(SHORTS_OUT, { recursive: true });
  useCache(CACHE);
  const clips = [];
  for (const line of narration(spec)) clips.push(await narrate(CACHE, line, VOICE));
  const rate = clips[0].pcm.rate;
  const at: number[] = [];
  let t = 0.4;
  clips.forEach((c, i) => {
    at.push(t);
    t += c.seconds + GAP + (i === 1 ? COUNT : 0);
  });
  const total = t + 1.2;
  const reveal = at[2] - 0.2;
  const tl = { choices: 0.9, pause: at[1], count: reveal - COUNT, reveal, outro: at[3] - 0.2 };

  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  try {
    await page.goto(`file://${path.join(ROOT, 'video/shorts/short.html')}`);
    await page.evaluate(() => document.fonts.ready);
    const draw = (time: number) => page.evaluate(([s, l, x]) => (window as unknown as { draw: (...a: unknown[]) => void }).draw(s, l, x), [spec, tl, time] as const);

    if (stills) {
      for (const [name, time] of Object.entries({ question: tl.pause - 0.5, count: tl.count + 1.2, reveal: tl.outro - 0.5, outro: total - 0.3 })) {
        await draw(time);
        await page.screenshot({ path: path.join(SHORTS_OUT, `${spec.id}-${name}.png`) });
      }
      return SHORTS_OUT;
    }

    const samples = new Float32Array(Math.ceil(total * rate));
    clips.forEach((c, i) => samples.set(c.pcm.samples, Math.round(at[i] * rate)));
    const wav = path.join(SHORTS_OUT, `${spec.id}.wav`);
    writeWav(wav, { rate, samples });

    const out = path.join(SHORTS_OUT, `${spec.id}.mp4`);
    const input = ['-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-i', wav];
    // The frames arrive as full-range JPEGs and a lesson's video is TV range: both go to TV range first.
    let filter = '[0:v]scale=in_range=full:out_range=tv,format=yuv420p[v]';
    if (spec.clip) {
      input.push('-ss', String(spec.clip.from), '-t', tl.outro.toFixed(2), '-i', await lessonMp4(spec.lesson));
      filter =
        `[0:v]scale=in_range=full:out_range=tv,format=yuv420p[b];[2:v]scale=840:472,format=yuv420p,setpts=PTS-STARTPTS[c];` +
        `[b][c]overlay=60:440:enable='lt(t,${tl.outro.toFixed(2)})':eof_action=pass:format=yuv420,format=yuv420p[v]`;
    }
    const ff = spawn(
      'ffmpeg',
      ['-v', 'error', '-y', ...input, '-filter_complex', filter, '-map', '[v]', '-map', '1:a', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11',
        '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-r', String(FPS), '-c:a', 'aac', '-b:a', '160k', '-ar', '48000',
        '-movflags', '+faststart', '-shortest', out],
      { stdio: ['pipe', 'inherit', 'inherit'] },
    );
    const done = new Promise((resolve, reject) => ff.on('close', (code) => (code === 0 ? resolve(null) : reject(new Error(`ffmpeg exited with ${code}`)))));
    // If ffmpeg stops early, this Short fails with its error instead of the whole run crashing.
    let stopped: Error | undefined;
    done.catch((e: Error) => (stopped = e));
    ff.stdin.on('error', (e) => (stopped ??= e));
    let last: Buffer | undefined;
    let lastHtml = '';
    for (let f = 0; f < Math.ceil(total * FPS); f++) {
      if (stopped) break;
      await draw(f / FPS);
      // A frame where nothing moved is drawn once and reused.
      const html = await page.evaluate(() => document.getElementById('root')!.innerHTML);
      if (html !== lastHtml || !last) last = await page.screenshot({ type: 'jpeg', quality: 92 });
      lastHtml = html;
      if (!ff.stdin.write(last)) await Promise.race([new Promise((r) => ff.stdin.once('drain', r)), done.catch(() => null)]);
    }
    ff.stdin.end();
    await done;
    return out;
  } finally {
    await page.close();
  }
}
