import type {ManimClipsManifest} from '../../../src/shared/video';

/**
 * Manim chart-clip manifest for this video (public/videos/aws-lambda-rust-firecracker-2026-12-24/manim/clips.json),
 * written by scripts/manim_render.py — do not edit by hand. Drop it into the
 * VideoSpec as `manimClips` and embed clips in scenes with <ManimClip>.
 * Importing this file before any manim render has run fails at build time
 * (by design — run the renderer first, then wire the spec).
 */
import manifest from '../../../public/videos/aws-lambda-rust-firecracker-2026-12-24/manim/clips.json';

export const MANIM_CLIPS = manifest as unknown as ManimClipsManifest;
