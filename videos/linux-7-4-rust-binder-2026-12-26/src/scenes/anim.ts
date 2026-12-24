import type {CSSProperties} from 'react';
import {monoFontFamily} from '../../../../src/shared/fonts';

export const EMBER = '#FF8A3D';
export const CORAL = '#EA868E';
export const COPPER = '#C9855B';
export const PAPER = '#EDEDED';
export const MUTED = '#A3A3A3';

/** Linear 0..1 progress across [at, at + dur] (clamped). Use for ALL travel. */
export const lin = (frame: number, at: number, dur: number): number =>
  Math.min(1, Math.max(0, (frame - at) / Math.max(1, dur)));

/**
 * Stage geometry: 810px wide, centred (x135..945 on the 1080 canvas).
 * At the 1.07x camera push-in that maps to ~x107..973, inside x102..978.
 */
export const STAGE_W = 810;
export const STAGE_LEFT = 135;

export const CAMERA_WRAP: CSSProperties = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: 1080,
  height: 1450,
  transformOrigin: 'center 40%',
};

export const BAND: CSSProperties = {
  width: STAGE_W,
  border: '2px solid #3A3A40',
  borderRadius: 16,
  backgroundColor: '#1A1A1E',
  boxSizing: 'border-box',
};

export const BAND_LABEL: CSSProperties = {
  fontFamily: monoFontFamily,
  fontWeight: 700,
  fontSize: 16,
  letterSpacing: 3,
  color: MUTED,
};
