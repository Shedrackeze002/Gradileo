// Usage: npx tsx video/tools/youtube-subscribe-line.ts [--dry-run] [--limit N]
//
// Puts the subscribe line (SUBSCRIBE in src/video/youtube-text.ts) into the description of every
// public lesson and exam question video already on the channel, just after its summary, where
// youtubeFields puts it for new uploads; nothing else in the description changes. A description
// that has the line already, one with no "Level:" line (the channel's tour), old copies retired by a
// remake and videos that are not public are left alone, so the tool can run every day until every
// video has it.
//
// It signs in with the comment watcher's YOUTUBE_COMMENTS_* client, which manages the channel and has
// a quota of its own, so the uploads keep theirs. An update costs 50 of its 10,000 units a day:
// --limit N stops after N (190 leaves room for the watcher). --dry-run lists what would change.
import { withSubscribeLine } from '../../src/video/youtube-text.ts';
import { loadReplace, loadRetired } from '../lib/unfinished.ts';
import { API, uploads, youtube } from '../lib/youtube.ts';

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const at = args.indexOf('--limit');
const limit = at >= 0 ? Number(args[at + 1]) : Infinity;
if (at >= 0 && !(limit >= 0)) throw new Error('--limit takes a number');

const retired = await loadRetired();
for (const old of (await loadReplace()).values()) retired.set(old, '');
let changed = 0;
let waiting = 0;
let failed = 0;
for (const { id, snippet, status } of await uploads('YOUTUBE_COMMENTS')) {
  if (retired.has(id) || status.privacyStatus !== 'public') continue;
  const description = withSubscribeLine(snippet.description);
  if (!description) continue;
  if (changed >= limit) {
    waiting++;
    continue;
  }
  if (dryRun) {
    changed++;
    continue;
  }
  try {
    const { title, tags, categoryId, defaultLanguage, defaultAudioLanguage } = snippet;
    await youtube(
      `${API}/videos?part=snippet`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, snippet: { title, description, tags, categoryId, defaultLanguage, defaultAudioLanguage } }),
      },
      'YOUTUBE_COMMENTS',
    );
    changed++;
  } catch (e) {
    console.error(`${id}: ${(e as Error).message}`);
    failed++;
    if (/quotaExceeded/.test((e as Error).message)) break;
  }
}
console.log(`${changed} ${dryRun ? 'would get' : 'got'} the subscribe line, ${waiting} left for later runs${failed ? `, ${failed} failed` : ''}`);
if (failed) process.exit(1);
