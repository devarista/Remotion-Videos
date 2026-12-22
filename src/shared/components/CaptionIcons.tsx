import type {FC} from 'react';
import {DevIcon} from './DevIcon';
import type {DevIconName} from './DevIcon';

/**
 * Illustration-only mark slots for named things in the narration
 * (House Style v3.13): brands, programming languages, frameworks, databases,
 * cloud/OS, GPUs/vendors, and tools are shown as their logo/badge in the
 * main-stage ILLUSTRATION on the exact narration word cue. Captions
 * (Green Box, `CaptionTrack`) never render icons — they keep the spoken
 * words verbatim. Never place these inside the caption track.
 */

/** Inline mark for headings / formula strips / bar labels (no badge chrome). */
export const InlineIcon: FC<{
  name: DevIconName;
  size?: number;
  opacity?: number;
}> = ({name, size = 34, opacity = 1}) => (
  <DevIcon name={name} size={size} opacity={opacity} />
);

/** Language mark in a badge (superset of InlineIcon; kept for scene API compat). */
export const LangIcon: FC<{
  name: DevIconName;
  size?: number;
  opacity?: number;
}> = ({name, size = 64, opacity = 1}) => (
  <DevIcon name={name} size={size} opacity={opacity} />
);
