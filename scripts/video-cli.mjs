#!/usr/bin/env node
// Shared Studio / render / thumbnail runner for the Remotion-Videos workspace.
// Usage:
//   node scripts/video-cli.mjs studio
//   node scripts/video-cli.mjs render <slug>
//   node scripts/video-cli.mjs thumbnail <slug>
// Each build entry point enforces that video's approved Review Gate first.
import {spawnSync} from 'node:child_process';
import {existsSync, mkdirSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PYTHON = process.env.PYTHON || 'python';
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const [action, slug, ...extra] = process.argv.slice(2);

function runSync(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: root,
    stdio: 'inherit',
    ...options,
  });
  if (result.error) {
    console.error(result.error.message);
    return 1;
  }
  return result.status ?? 1;
}

function gate(args) {
  return runSync(PYTHON, ['scripts/gate.py', ...args]);
}

function remotion(args) {
  // npx is a .cmd shim on Windows, so let the shell resolve it there.
  const isWin = process.platform === 'win32';
  return runSync('npx', ['--no-install', 'remotion', ...args], {shell: isWin});
}

function requireSlug() {
  if (!slug || !SLUG_RE.test(slug)) {
    console.error('A valid video slug is required: lowercase letters, digits and single hyphens.');
    process.exit(1);
  }
  if (!existsSync(path.join(root, 'videos', slug, 'index.ts'))) {
    console.error(`Video not found: videos/${slug} (missing index.ts)`);
    process.exit(1);
  }
}

function main() {
  if (action === 'studio') {
    const gateStatus = gate(['require-workspace']);
    if (gateStatus !== 0) process.exit(gateStatus);
    process.exit(remotion(['studio', 'src/index.ts', ...extra]));
  }

  if (action === 'render') {
    requireSlug();
    const gateStatus = gate(['require', slug]);
    if (gateStatus !== 0) process.exit(gateStatus);
    mkdirSync(path.join(root, 'videos', slug, 'out'), {recursive: true});
    const out = `videos/${slug}/out/tech-short.mp4`;
    const code = remotion(['render', 'src/index.ts', slug, out, ...extra]);
    if (code === 0) console.log(`Rendered ${out}`);
    process.exit(code);
  }

  if (action === 'thumbnail') {
    requireSlug();
    const gateStatus = gate(['require', slug]);
    if (gateStatus !== 0) process.exit(gateStatus);
    mkdirSync(path.join(root, 'videos', slug, 'out'), {recursive: true});
    const out = `videos/${slug}/out/thumbnail_tiktok.png`;
    const code = remotion(['still', 'src/index.ts', `${slug}-thumbnail`, out, ...extra]);
    if (code === 0) console.log(`Rendered ${out}`);
    process.exit(code);
  }

  console.error('Usage: node scripts/video-cli.mjs <studio|render|thumbnail> [slug]');
  process.exit(1);
}

main();
