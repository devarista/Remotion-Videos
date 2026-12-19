// Render diagnostic stills for one video.
// Usage (from the Remotion-Videos root):
//   node scripts/stills.mjs <slug> [frame ...] [--out-dir <dir>]
// With no frames, reads video.json `stills.frames`. Default output dir:
//   videos/<slug>/out/stills
// Bundles the workspace once and renders the <slug> composition (0.5 scale PNG).
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PYTHON = process.env.PYTHON || 'python';
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const rawArgs = process.argv.slice(2);
const slug = rawArgs[0];
if (!slug || !SLUG_RE.test(slug)) {
  console.error('Usage: node scripts/stills.mjs <slug> [frame ...] [--out-dir <dir>]');
  process.exit(1);
}
const videoDir = path.join(root, 'videos', slug);
if (!fs.existsSync(path.join(videoDir, 'index.ts'))) {
  console.error(`Video not found: videos/${slug} (missing index.ts)`);
  process.exit(1);
}

let outDir = path.join(videoDir, 'out', 'stills');
const frameArgs = [];
for (let i = 1; i < rawArgs.length; i += 1) {
  const arg = rawArgs[i];
  if (arg === '--out-dir') {
    const value = rawArgs[i + 1];
    if (!value) {
      console.error('--out-dir requires a path');
      process.exit(1);
    }
    outDir = path.resolve(root, value);
    i += 1;
  } else if (arg.startsWith('--out-dir=')) {
    outDir = path.resolve(root, arg.slice('--out-dir='.length));
  } else if (arg.startsWith('-')) {
    console.error(`Unknown option: ${arg}`);
    process.exit(1);
  } else {
    frameArgs.push(arg);
  }
}

if (frameArgs.length === 0) {
  const configPath = path.join(videoDir, 'video.json');
  if (fs.existsSync(configPath)) {
    const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    for (const frame of config.stills?.frames ?? []) frameArgs.push(String(frame));
  }
}
if (frameArgs.length === 0) {
  console.error(
    'No frames given. Pass frames (e.g. `npm run stills -- <slug> 0 300 600`) or set video.json stills.frames.',
  );
  process.exit(1);
}
const frames = frameArgs.map((value) => {
  const frame = Number(value);
  if (!Number.isInteger(frame) || frame < 0) {
    console.error(`Invalid frame: ${value}`);
    process.exit(1);
  }
  return frame;
});

// Hard Review Gate: stills never render for an unapproved/stale video.
const gateResult = spawnSync(PYTHON, ['scripts/gate.py', 'require', slug], {
  cwd: root,
  stdio: 'inherit',
});
if (gateResult.status !== 0) process.exit(gateResult.status ?? 2);

fs.mkdirSync(outDir, {recursive: true});
const serveUrl = await bundle({entryPoint: path.join(root, 'src', 'index.ts')});
const composition = await selectComposition({serveUrl, id: slug});
for (const frame of frames) {
  if (frame >= composition.durationInFrames) {
    console.error(
      `Frame ${frame} is outside ${slug} (duration ${composition.durationInFrames} frames)`,
    );
    process.exit(1);
  }
}

for (const frame of frames) {
  const output = path.join(outDir, `f${frame}.png`);
  await renderStill({
    composition,
    serveUrl,
    output,
    frame,
    imageFormat: 'png',
    scale: 0.5,
  });
  console.log(`rendered f${frame} -> ${path.relative(root, output)}`);
}
