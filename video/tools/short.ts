// Usage: npx tsx video/tools/short.ts [--still] [short id ...]
//
// Builds vertical YouTube Shorts (1080×1920) from lessons that already have a video: a "Can you solve
// this?" question from the lesson, a countdown, the answer with its working, and a closing card that
// points to the full lesson. A Short with a `clip` shows a stretch of the lesson's own animation above
// the question (muted). The specs live in video/shorts/samples.json; the lesson MP4s are read from
// video/out/<lesson>/<lesson>.mp4 or /tmp/shorts/src/<lesson>.mp4. Output: video/out/shorts/<id>.mp4.
// --still writes one picture per stage instead, for checking the layout.
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import { narrate, useCache, type Voice } from '../lib/narrate.ts';
import { writeWav } from '../lib/wav.ts';

interface Spec {
  id: string;
  lesson: string;
  label: string;
  lessonTitle: string;
  clip: { from: number } | null;
  clock?: { start: number; hours: number };
  question: string;
  choices: string[];
  answer: number;
  working: string;
  say: { question: string; answer: string };
}

const ROOT = path.resolve(import.meta.dirname, '../..');
const OUT = path.join(ROOT, 'video/out/shorts');
const CACHE = path.join(ROOT, 'video/.cache');
const FPS = 30;
const VOICE: Voice = { name: 'af_heart', speed: 0.95 };
const GAP = 0.45;
const COUNT = 3;

const args = process.argv.slice(2);
const still = args.includes('--still');
const only = new Set(args.filter((a) => !a.startsWith('--')));
const specs = (JSON.parse(readFileSync(path.join(ROOT, 'video/shorts/samples.json'), 'utf8')) as Spec[]).filter((s) => !only.size || only.has(s.id));
mkdirSync(OUT, { recursive: true });
useCache(CACHE);

function lessonMp4(id: string): string {
  for (const f of [path.join(ROOT, 'video/out', id, `${id}.mp4`), `/tmp/shorts/src/${id}.mp4`]) if (existsSync(f)) return f;
  throw new Error(`${id}: no MP4 in video/out or /tmp/shorts/src`);
}

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
for (const spec of specs) {
  // Narration: the hook and question, "pause", a silent countdown, the answer, the closing line.
  const lines = [
    `Can you solve this? ${spec.say.question}`,
    'Pause the video, and pick an answer.',
    spec.say.answer,
    `Learn the whole topic in the full lesson on the Gradileo channel, and subscribe for a new question every day.`,
  ];
  const clips = [];
  for (const l of lines) clips.push(await narrate(CACHE, l, VOICE));
  const rate = clips[0].pcm.rate;
  const at: number[] = [];
  let t = 0.4;
  for (let i = 0; i < clips.length; i++) {
    at.push(t);
    t += clips[i].seconds + GAP;
    if (i === 1) t += COUNT;
  }
  const total = t + 1.2;
  const tl = { choices: 0.9, pause: at[1], count: at[1] + clips[1].seconds + 0.2, reveal: at[2] - 0.2, outro: at[3] - 0.2 };
  tl.count = Math.min(tl.count, tl.reveal - COUNT);

  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto(`file://${path.join(ROOT, 'video/shorts/short.html')}`);
  await page.evaluate(() => document.fonts.ready);
  const draw = (time: number) => page.evaluate(([s, l, x]) => (window as unknown as { draw: Function }).draw(s, l, x), [spec, tl, time] as const);

  if (still) {
    for (const [name, time] of Object.entries({ question: tl.pause - 0.5, count: tl.count + 1.2, reveal: tl.outro - 0.5, outro: total - 0.3 })) {
      await draw(time);
      await page.screenshot({ path: path.join(OUT, `${spec.id}-${name}.png`) });
    }
    console.log(`${spec.id}: stills in ${OUT}`);
    await page.close();
    continue;
  }

  // Audio: every line at its time, in one track.
  const samples = new Float32Array(Math.ceil(total * rate));
  clips.forEach((c, i) => samples.set(c.pcm.samples, Math.round(at[i] * rate)));
  const wav = path.join(OUT, `${spec.id}.wav`);
  writeWav(wav, { rate, samples });

  // Frames, piped to ffmpeg with the lesson clip laid into the frame while the question is up.
  const out = path.join(OUT, `${spec.id}.mp4`);
  const input = ['-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-i', wav];
  // The frames arrive as full-range JPEGs and the lesson clip is TV range: bring both to TV range first.
  let filter = '[0:v]scale=in_range=full:out_range=tv,format=yuv420p[v]';
  if (spec.clip) {
    input.push('-ss', String(spec.clip.from), '-t', String(tl.outro), '-i', lessonMp4(spec.lesson));
    filter = `[0:v]scale=in_range=full:out_range=tv,format=yuv420p[b];[2:v]scale=960:540,format=yuv420p,setpts=PTS-STARTPTS[c];[b][c]overlay=60:440:enable='lt(t,${tl.outro.toFixed(2)})':eof_action=pass:format=yuv420,format=yuv420p[v]`;
  }
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', ...input, '-filter_complex', filter, '-map', '[v]', '-map', '1:a',
    '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-r', String(FPS),
    '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-movflags', '+faststart', '-shortest', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const frames = Math.ceil(total * FPS);
  let last: Buffer | undefined;
  let lastKey = '';
  for (let f = 0; f < frames; f++) {
    const time = f / FPS;
    await draw(time);
    // Frames where nothing moves are drawn once and reused.
    const key = await page.evaluate(() => document.getElementById('root')!.innerHTML);
    if (key !== lastKey || !last) last = await page.screenshot({ type: 'jpeg', quality: 92 });
    lastKey = key;
    if (!ff.stdin.write(last)) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise((r, j) => ff.on('close', (c) => (c === 0 ? r(null) : j(new Error(`ffmpeg exited ${c}`)))));
  const len = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out]).toString().trim();
  writeFileSync(path.join(OUT, `${spec.id}.txt`), `${spec.id}\t${len}s\n`);
  console.log(`${spec.id}: ${out} (${Number(len).toFixed(1)} s)`);
  await page.close();
}
await browser.close();
