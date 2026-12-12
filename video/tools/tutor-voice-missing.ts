// Usage: npx tsx --tsconfig tsconfig.json video/tools/tutor-voice-missing.ts <store folder> [course folder]...
//
// Lists the lessons that have no recorded tutor voice: neither a manifest in the tutor-voice-<course>
// releases (scripts/tutor-voice-files.txt) nor one in the tutor-voice branch (the store folder that
// video/tools/tutor-voice-store.sh keeps). It does not notice a recording that is out of date; a run
// of tutor-voice-store.sh does, and records it again.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { COURSES } from '../../engine/curriculum/index.ts';

const root = path.resolve(import.meta.dirname, '../..');
const [store, ...folders] = process.argv.slice(2);
if (!store) throw new Error('usage: tutor-voice-missing.ts <store folder> [course folder]...');

const have = new Set<string>();
for (const url of readFileSync(path.join(root, 'scripts', 'tutor-voice-files.txt'), 'utf8').split('\n')) {
  if (url.endsWith('.json')) have.add(url.slice(url.lastIndexOf('/') + 1, -'.json'.length));
}
if (existsSync(store)) {
  for (const dir of readdirSync(store, { withFileTypes: true })) {
    if (!dir.isDirectory() || dir.name.startsWith('.')) continue;
    for (const f of readdirSync(path.join(store, dir.name))) if (f.endsWith('.json')) have.add(f.slice(0, -'.json'.length));
  }
}

const wanted = new Set(folders);
const missing = new Map<string, string[]>();
for (const c of COURSES) {
  const folder = c.id.replace('-', '');
  if (wanted.size && !wanted.has(folder)) continue;
  for (const l of c.lessons) {
    if (have.has(l.id)) continue;
    missing.set(l.id, [...(missing.get(l.id) ?? []), c.id]);
  }
}
for (const [lesson, courses] of missing) console.log(`${lesson} (${courses.join(', ')})`);
console.log(missing.size ? `${missing.size} ${missing.size === 1 ? 'lesson has' : 'lessons have'} no recorded voice.` : 'Every lesson has a recorded voice.');
