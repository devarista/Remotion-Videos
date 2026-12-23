/**
 * Global House Style theme and layout tokens shared by every video in
 * Remotion-Videos. Nothing in this file may import per-video data.
 */

export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
/** Fallback only: per-video fps (30 or 60) comes from timeline.fps via VideoDefinition.fps. */
export const FPS = 30;

/** Exact calculated layout zones (1080 × 1920) — never draw debug borders. */
export const CANVAS = {width: 1080, height: 1920, fps: 30} as const;

/** Horizontal safe bounds: symmetric 102px gutters on both sides → content width 876 (centerX 540). */
export const SAFE_X = {
  left: 102,
  right: 102,
  width: 876, // 1080 - 102 - 102
  centerX: 540, // 102 + 876 / 2
} as const;

/** Red Zone (top margin): y 0..220, empty except the 6px progress bar at y 0. */
export const RED_TOP = {
  top: 0,
  height: 220, // y: 0..220
  progressBarHeight: 6,
} as const;

/** Green Box (header / secondary zone): y 264..448 — 2-line caption block. */
export const GREEN_BOX = {
  top: 264,
  height: 184, // y: 264..448
  left: SAFE_X.left,
  width: SAFE_X.width,
} as const;

/**
 * Purple Zone (expanded main stage): y 468..1620. Laid out at 876/1.06 ×
 * 1152/1.06 then scaled 1.06 so every card + label fills the 9:16 canvas
 * without crossing the horizontal safe bounds.
 */
export const MAIN_STAGE = {
  top: 468, // 448 + 20 gap
  height: 1152, // y: 468..1620
  left: SAFE_X.left,
  width: SAFE_X.width,
  scale: 1.06,
  padding: 32,
} as const;

/** Brand masthead: top of the safe content area (below the y 0..220 top UI strip). */
export const BRAND = {
  top: 224,
  left: SAFE_X.left,
} as const;

/** Bottom Safe Margin: y 1620..1920 — kept empty for platform UI (channel/caption/audio bar). */
export const BOTTOM_SAFE = {
  top: 1620, // y: 1620..1920
  height: 300,
} as const;

export const COLORS = {
  canvas: '#F6F3EC', // warm cream graph-paper base
  grid: '#EBE7DD',
  ink: '#0D0F14',
  secondary: '#6B7280',
  card: '#FFFFFF',
  cardBorder: '#E6E2D8',
  accent: '#2F5BFF',
  accentSoft: '#EFF3FF',
  accentBright: '#7C97FF',
  highlight: '#DCE4FF', // pale-blue active-word highlight
  rust: '#E8451C', // Rust hero stats / chips / MILLIONS card (orange identity)
  rustBright: '#FF6A3D', // Rust accent on dark ink cards
  mascot: '#C9654A', // terracotta pixel buddy only
  pass: '#18B46B', // strictly pass/safe
  passSoft: '#E4F7EE',
  error: '#EF4444', // strictly error/crash
  errorSoft: '#FDECEC',
} as const;

export const CARD_SHADOW = '0 12px 30px rgba(13,15,20,0.07)';
export const CARD_BORDER = `2px solid ${COLORS.cardBorder}`;

/** Voice: en-US-AndrewNeural at +15% (edge-tts rate="+15%"). */
export const TTS_SPEED_HINT = 'en-US-AndrewNeural · rate="+15%" (edge-tts)';

export type BeatId =
  | 'hook'
  | 'delay1'
  | 'delay2'
  | 'rehook'
  | 'answer'
  | 'payoff'
  | 'closing';

export interface Beat {
  id: BeatId;
  startFrame: number;
  durationInFrames: number;
  startSec: number;
  narrationSec: number;
  narration: string;
  greenText: string;
}
