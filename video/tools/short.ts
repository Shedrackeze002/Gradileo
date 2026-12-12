// Usage: npx tsx video/tools/short.ts [--still] [--list N] [lesson video id ...]
//
// Builds YouTube Shorts (1080×1920, 30 to 45 seconds) from lesson questions, into video/out/shorts/
// (see video/lib/shorts.ts): with no ids, the five approved samples. --still writes a picture of each
// stage (question, countdown, answer, closing card) instead of the MP4, to check the layout.
// --list N prints the next N lessons in the order the Shorts go up, and whether each can make one.
// A Short with a clip needs its lesson's MP4: from video/out/<id>/, or fetched from Drive (GDRIVE_*).
// Uploading is youtube-shorts.ts.
import { chromium } from 'playwright';
import { renderShort } from '../lib/short-render.ts';
import { queue, samples, specFor } from '../lib/shorts.ts';

const args = process.argv.slice(2);
const still = args.includes('--still');
const at = args.indexOf('--list');
if (at >= 0) {
  for (const id of queue().slice(0, Number(args[at + 1]) || 20)) {
    const spec = await specFor(id);
    console.log(spec ? `${id}\t${spec.label}${spec.clip ? '\t(clip)' : ''}` : `${id}\t(no question to use)`);
  }
  process.exit(0);
}
const ids = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--list');
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
try {
  for (const id of ids.length ? ids : samples().map((s) => s.lesson)) {
    const spec = await specFor(id.replace(/^short-/, ''));
    if (!spec) {
      console.log(`${id}: no multiple-choice "Your turn" question to make a Short from`);
      continue;
    }
    console.log(`${spec.id}: ${await renderShort(spec, browser, still)}`);
  }
} finally {
  await browser.close();
}
