import {Easing, interpolate, spring} from 'remotion';

/** Strong custom curves (Emil Kowalski / Apple-style): built-in easings are too weak. */
export const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1); // entering / exiting
export const EASE_IN_OUT = Easing.bezier(0.77, 0, 0.175, 1); // on-screen movement
export const EASE_DRAWER = Easing.bezier(0.32, 0.72, 0, 1); // iOS-like sheet settle
export const EASE_BACK = Easing.bezier(0.34, 1.45, 0.64, 1); // playful overshoot

const CLAMP = {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
} as const;

/**
 * Clamped tween with a custom easing curve. Use `enterAt` + `riseStyle` for
 * cue-synced entrances (the old "never fade from 0" poster rule was retired
 * so every element can wait for the word that mentions it).
 */
export const tween = (
  frame: number,
  start: number,
  duration: number,
  from = 0,
  to = 1,
  easing: (t: number) => number = EASE_OUT,
): number =>
  interpolate(frame, [start, start + duration], [from, to], {
    ...CLAMP,
    easing,
  });

/**
 * Spring helper — reserved for physical/playful moments only (stamp slam,
 * crab wiggles, pill pops, sticker badges). Returns 0 before `delay`.
 */
export const springPop = (
  frame: number,
  fps: number,
  delay = 0,
  damping = 12,
  stiffness = 230,
  mass = 0.6,
): number =>
  spring({
    frame,
    fps,
    delay,
    config: {damping, stiffness, mass},
  });

/** Damped rotational wiggle starting at `at` (degrees, 0 before the cue). */
export const wiggle = (
  frame: number,
  at: number,
  amp = 8,
  decay = 6,
  freq = 0.85,
): number => {
  if (frame < at) {
    return 0;
  }
  const t = frame - at;
  return amp * Math.sin(t * freq) * Math.exp(-t / decay);
};

/**
 * Cue accent pulse: 0 before `at`, then 1 → decayed oscillation → 0.
 * Use with Math.max(0, ping(...)) for scale hits: scale = 1 + amp * hit.
 */
export const ping = (
  frame: number,
  at: number,
  decay = 6,
  freq = 0.6,
): number => {
  if (frame < at) {
    return 0;
  }
  const t = frame - at;
  return Math.exp(-t / decay) * Math.cos(t * freq);
};

/** Positive-only pulse helper (0 before cue, decays back to 0). */
export const hit = (
  frame: number,
  at: number,
  decay = 6,
  freq = 0.55,
): number => Math.max(0, ping(frame, at, decay, freq));

/** Smooth spotlight ramp used for persistent active state (chrome-only). */
export const spot = (
  frame: number,
  a: number,
  b: number,
  ramp = 6,
): number =>
  interpolate(frame, [a - ramp, a, b, b + ramp], [0, 1, 1, 0], CLAMP);

/** Clamped linear map helper. */
export const range = (
  frame: number,
  inMin: number,
  inMax: number,
  outMin = 0,
  outMax = 1,
): number => interpolate(frame, [inMin, inMax], [outMin, outMax], CLAMP);

/** Fast visual crossfade window with inclusive start / exclusive end. */
export const fadeWindow = (
  frame: number,
  start: number,
  end: number,
  fadeIn = 5,
  fadeOut = 6,
): number => {
  const fin =
    start <= 0
      ? 1
      : interpolate(frame, [start, start + fadeIn], [0, 1], CLAMP);
  const fout = interpolate(frame, [end - fadeOut, end], [1, 0], CLAMP);
  return Math.min(fin, fout);
};

/**
 * Sequential narration sync helpers.
 * `enterAt` is a monotonic 0→1 ease-out that starts exactly on a spoken cue;
 * `riseStyle` turns it into the standard card/row entrance (opacity 0→1,
 * translateY 24px→0). `easeProgress` gives bars/draw-ons a monotonic target
 * over 0.6–0.9 s; `countUp` rolls numbers 0→target on the same curve.
 */
export const enterAt = (frame: number, at: number, duration = 12): number =>
  tween(frame, at, duration, 0, 1, EASE_OUT);

export const riseStyle = (
  p: number,
  distance = 24,
): {opacity: number; transform: string} => ({
  opacity: p,
  transform: `translateY(${(1 - p) * distance}px)`,
});

export const easeProgress = (
  frame: number,
  at: number,
  duration = 22,
): number => tween(frame, at, duration, 0, 1, EASE_OUT);

export const countUp = (
  frame: number,
  at: number,
  duration: number,
  target: number,
): number => target * tween(frame, at, duration, 0, 1, EASE_OUT);

export const fmtInt = (n: number): string =>
  Math.round(n).toLocaleString('en-US');

export const fmtNum = (n: number, decimals = 1): string =>
  n.toFixed(decimals);
