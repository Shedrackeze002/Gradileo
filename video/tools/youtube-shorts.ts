// Usage: npx tsx video/tools/youtube-shorts.ts [--dry-run] [--limit N]
//
// Builds the next Shorts in the queue (video/lib/shorts.ts) and uploads them to the channel, public,
// in Education, each into the "Can You Solve This?" playlist (made the first time). --limit N puts up
// at most N (1 by default); --dry-run lists the next ones without building or uploading. Every Short
// put up is recorded in youtube-shorts.json in Drive, so none goes up twice and any session carries
// on where the last stopped. A Short whose lesson is not on YouTube yet waits, since it names it.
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
const next = [];
for (const lesson of queue()) {
  if (next.length >= limit) break;
  const spec = await specFor(lesson);
  if (!spec || shorts.has(spec.id) || !lessons.has(lesson)) continue;
  next.push(spec);
}
if (dryRun) {
  for (const s of next) console.log(`${s.id}: would go up as "${shortText(s, lessons.get(s.lesson), SUBSCRIBE, SITE).title}"`);
  process.exit(0);
}

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
let failed = 0;
try {
  for (const spec of next) {
    try {
      const text = shortText(spec, lessons.get(spec.lesson), SUBSCRIBE, SITE);
      const mp4 = await renderShort(spec, browser);
      const { id, privacy } = await insertVideo(readFileSync(mp4), text, { privacy: 'public', madeForKids: false });
      shorts.set(spec.id, id);
      await saveShorts(shorts);
      console.log(`${spec.id}: -> https://youtube.com/shorts/${id} (${privacy})`);
      let listId = shorts.get('_playlist');
      if (!listId) {
        listId = (await createPlaylist(PLAYLIST.title, PLAYLIST.description)).id;
        shorts.set('_playlist', listId);
        await saveShorts(shorts);
      }
      const playlist: Playlist = { id: listId, ...PLAYLIST, videos: [] };
      // Newest first, so the playlist opens on today's question.
      await addToPlaylist(playlist, id, 0).catch((e) => console.error(`${spec.id}: not put in the playlist: ${(e as Error).message}`));
    } catch (e) {
      console.error(`${spec.id}: ${(e as Error).message}`);
      failed++;
      if (/quotaExceeded|uploadLimitExceeded/.test((e as Error).message)) break;
    }
  }
} finally {
  await browser.close();
}
if (failed) process.exit(1);
