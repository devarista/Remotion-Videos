// Fetch the CC0 transition WAVs from @remotion/sfx into a local folder so the
// offline stem mixer is reproducible without network access at mix time.
// Usage: node scripts/fetch_remotion_sfx.mjs
import {createHash} from 'node:crypto';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {whoosh, whip} from '@remotion/sfx';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'audio', 'sfx', 'remotion');
const wanted = {whoosh, whip};

await mkdir(outDir, {recursive: true});
const lines = [
  '# @remotion/sfx transition WAVs (cached locally)',
  '',
  'Source package: `@remotion/sfx` pinned to the same version as Remotion.',
  'License: CC0 / royalty-free without attribution (https://www.remotion.dev/docs/sfx/).',
  'Normalization: peak-normalized by Remotion at -3 dBFS.',
  '',
  '| Local file | Export | URL | SHA-256 | Bytes |',
  '| --- | --- | --- | --- | --- |',
];

for (const [name, url] of Object.entries(wanted)) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to download ${name}: ${res.status} ${res.statusText}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  const file = path.join(outDir, `${name}.wav`);
  await writeFile(file, buf);
  const sha = createHash('sha256').update(buf).digest('hex');
  lines.push(`| \`${name}.wav\` | \`${name}\` | ${url} | \`${sha}\` | ${buf.length} |`);
  console.log(`wrote ${path.relative(root, file)} (${buf.length} bytes)`);
}

await writeFile(path.join(outDir, 'SOURCES.md'), lines.join('\n') + '\n');
