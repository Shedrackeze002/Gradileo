// Usage: npx tsx video/tools/youtube-shorts.ts [--dry-run] [--limit N]
//
// Builds the next Shorts in the queue (video/lib/shorts.ts) and uploads them to the channel, public,
// in Education, each into the "Can You Solve This?" playlist (made the first time). --limit N puts up
// at most N (1 by default); --dry-run lists the next ones without building or uploading. Every Short
// put up is recorded in youtube-shorts.json in Drive, so none goes up twice and any session carries
// on where the last stopped. A Short whose lesson is not on YouTube yet waits, since it names it, and
// one that fails three runs in a row is passed over. A Short that went up but missed the playlist is
// put in it on the next run.
//
// It signs in as the uploader (YOUTUBE_*, GDRIVE_*). An upload costs about 100 of the 10,000 units a
// day and a playlist place 50, and it counts against the channel's daily upload limit with the
// lesson videos, so the daily task runs it before the lesson uploads.
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { SITE, SUBSCRIBE } from '../../src/video/youtube-text.ts';
import { renderShort } from '../lib/short-render.ts';
import { queue, shortText, specFor } from '../lib/shorts.ts';
import { loadShorts, loadUploaded, saveShorts } from '../lib/unfinished.ts';
import { addToPlaylist, createPlaylist, insertVideo, type Playlist } from '../lib/youtube.ts';

const PLAYLIST = { title: 'Can You Solve This? (Gradileo Shorts)', description: 'One quick question from a Gradileo lesson in each Short, with the answer explained. New questions every day.' };

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const at = args.indexOf('--limit');
const limit = at >= 0 ? Number(args[at + 1]) : 1;
if (!(limit >= 0)) throw new Error('--limit takes a number');

const shorts = await loadShorts();
const lessons = await loadUploaded();
// A Short that failed this many runs in a row is passed over, so one bad lesson never holds up the queue.
const TRIES = 3;
const failures = (id: string) => Number(shorts.get(`_failed:${id}`) ?? 0);
const next = [];
for (const lesson of queue()) {
  if (next.length >= limit) break;
  const spec = await specFor(lesson);
  if (!spec || shorts.has(spec.id) || !lessons.has(lesson) || failures(spec.id) >= TRIES) continue;
  next.push(spec);
}
// Shorts already up but not yet in the playlist (a quota or playlist error on an earlier run).
const unlisted = [...shorts.keys()].filter((k) => !k.startsWith('_') && !shorts.has(`_listed:${k}`));
if (dryRun) {
  for (const s of next) console.log(`${s.id}: would go up as "${shortText(s, lessons.get(s.lesson), SUBSCRIBE, SITE).title}"`);
  for (const k of unlisted) console.log(`${k}: would be put in the playlist`);
  process.exit(0);
}

/** Puts a Short at the top of the playlist (made the first time), newest first; false when it could not. */
async function list(key: string, videoId: string): Promise<boolean> {
  try {
    let listId = shorts.get('_playlist');
    if (!listId) {
      listId = (await createPlaylist(PLAYLIST.title, PLAYLIST.description)).id;
      shorts.set('_playlist', listId);
      await saveShorts(shorts);
    }
    await addToPlaylist({ id: listId, ...PLAYLIST, videos: [] } satisfies Playlist, videoId, 0);
    shorts.set(`_listed:${key}`, '1');
    await saveShorts(shorts);
    return true;
  } catch (e) {
    console.error(`${key}: not put in the playlist yet (tried again next run): ${(e as Error).message}`);
    return false;
  }
}

let failed = 0;
for (const key of unlisted) if (!(await list(key, shorts.get(key)!))) break;

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
try {
  for (const spec of next) {
    try {
      const text = shortText(spec, lessons.get(spec.lesson), SUBSCRIBE, SITE);
      const mp4 = await renderShort(spec, browser);
      const { id, privacy } = await insertVideo(readFileSync(mp4), text, { privacy: 'public', madeForKids: false });
      shorts.set(spec.id, id);
      shorts.delete(`_failed:${spec.id}`);
      await saveShorts(shorts);
      console.log(`${spec.id}: -> https://youtube.com/shorts/${id} (${privacy})`);
      await list(spec.id, id);
    } catch (e) {
      const message = (e as Error).message;
      console.error(`${spec.id}: ${message}`);
      failed++;
      if (/quotaExceeded|uploadLimitExceeded/.test(message)) break;
      shorts.set(`_failed:${spec.id}`, String(failures(spec.id) + 1));
      await saveShorts(shorts).catch(() => undefined);
    }
  }
} finally {
  await browser.close();
}
if (failed) process.exit(1);
