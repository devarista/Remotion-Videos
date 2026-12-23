#!/usr/bin/env node
/**
 * Format history & upgrade ledger for the video pipeline (Pipeline v4).
 *
 * Usage (from the Remotion-Videos root):
 *   node scripts/video-log.mjs tail [n]       last n entries (default 3) before planning
 *   node scripts/video-log.mjs show           full ledger
 *   node scripts/video-log.mjs append --file <entry.json>
 *   node scripts/video-log.mjs validate
 *
 * Entry schema: the fields validated below (topic, date, fps, narrative_archetype,
 * visual_archetype, layout_structure, visual_theme, motion_signature,
 * transition_style, assets_used, what_to_beat). `id` is assigned on append.
 */
import {existsSync, readFileSync, writeFileSync} from 'node:fs';
import path from 'node:path';

const LOG_PATH = path.join(process.cwd(), 'history', 'video-log.json');
const REQUIRED_STRING = [
  'topic',
  'date',
  'narrative_archetype',
  'visual_archetype',
  'layout_structure',
  'motion_signature',
  'transition_style',
];
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function fail(message) {
  console.error(`[video-log] ${message}`);
  process.exit(1);
}

function load() {
  if (!existsSync(LOG_PATH)) fail(`missing ${LOG_PATH} (expected history/video-log.json at the workspace root)`);
  try {
    return JSON.parse(readFileSync(LOG_PATH, 'utf8'));
  } catch (error) {
    fail(`invalid JSON in ${LOG_PATH}: ${error.message}`);
  }
}

function save(log) {
  writeFileSync(LOG_PATH, `${JSON.stringify(log, null, 2)}\n`, 'utf8');
}

function validateEntry(entry, index) {
  const where = `entry #${index + 1}`;
  if (!entry || typeof entry !== 'object' || Array.isArray(entry)) fail(`${where} is not an object`);
  for (const field of REQUIRED_STRING) {
    if (typeof entry[field] !== 'string' || entry[field].trim() === '') {
      fail(`${where}: "${field}" must be a non-empty string`);
    }
  }
  if (!DATE_RE.test(entry.date)) fail(`${where}: "date" must be YYYY-MM-DD`);
  if (![30, 60].includes(Number(entry.fps))) fail(`${where}: "fps" must be 30 or 60`);
  if (entry.visual_theme === undefined || entry.visual_theme === null) fail(`${where}: "visual_theme" is required`);
  if (!Array.isArray(entry.assets_used) || entry.assets_used.length === 0) {
    fail(`${where}: "assets_used" must be a non-empty array`);
  }
  if (!Array.isArray(entry.what_to_beat) || entry.what_to_beat.length < 1 || entry.what_to_beat.length > 2) {
    fail(`${where}: "what_to_beat" must hold 1-2 notes`);
  }
  for (const note of entry.what_to_beat) {
    if (typeof note !== 'string' || note.trim() === '') fail(`${where}: "what_to_beat" notes must be non-empty strings`);
  }
}

function validateLog(log) {
  if (!log || !Array.isArray(log.entries)) fail('ledger must be {version, entries: [...]}');
  log.entries.forEach(validateEntry);
}

function cmdTail(count) {
  const log = load();
  validateLog(log);
  const n = Number.isFinite(count) ? Math.max(1, count) : 3;
  console.log(JSON.stringify(log.entries.slice(-n), null, 2));
}

function cmdShow() {
  const log = load();
  validateLog(log);
  console.log(JSON.stringify(log, null, 2));
}

function cmdValidate() {
  const log = load();
  validateLog(log);
  console.log(`[video-log] OK - ${log.entries.length} entries`);
}

function cmdAppend(file) {
  if (!file) fail('usage: node scripts/video-log.mjs append --file <entry.json>');
  if (!existsSync(file)) fail(`entry file not found: ${file}`);
  const log = load();
  validateLog(log);
  let entry;
  try {
    entry = JSON.parse(readFileSync(file, 'utf8'));
  } catch (error) {
    fail(`invalid JSON in ${file}: ${error.message}`);
  }
  validateEntry(entry, log.entries.length);
  entry.id = log.entries.length + 1;
  log.entries.push(entry);
  save(log);
  console.log(`[video-log] appended entry #${entry.id}: ${entry.topic}`);
}

const [command, ...args] = process.argv.slice(2);
switch (command) {
  case 'tail':
    cmdTail(Number.parseInt(args[0], 10));
    break;
  case 'show':
    cmdShow();
    break;
  case 'validate':
    cmdValidate();
    break;
  case 'append': {
    const fileIndex = args.indexOf('--file');
    cmdAppend(fileIndex >= 0 ? args[fileIndex + 1] : args[0]);
    break;
  }
  default:
    console.log('usage: node scripts/video-log.mjs tail [n] | show | append --file <entry.json> | validate');
    process.exit(command ? 1 : 0);
}
