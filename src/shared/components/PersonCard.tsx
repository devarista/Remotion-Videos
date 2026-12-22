import type {CSSProperties, FC} from 'react';
import {Img} from 'remotion';
import {COLORS} from '../theme';
import {headingFontFamily} from '../fonts';

/**
 * Portrait pop for a named person (House Style v3.13): household-name figures
 * (Linus Torvalds, Steve Jobs, …) named in the narration get a licensed
 * portrait card on that exact word cue, in the illustration only — captions
 * keep the spoken name. Niche/uncertain names are skipped, never forced.
 * Pass a self-hosted `src` (public/ or imported asset) — never a remote URL
 * fetched at render time. `grounding` names the person's role when the
 * narration implies it (e.g. "Linux creator"), shown as a small sub-line.
 */
export interface PersonCardProps {
  name: string;
  src: string;
  size?: number;
  grounding?: string;
  style?: CSSProperties;
}

export const PersonCard: FC<PersonCardProps> = ({
  name,
  src,
  size = 168,
  grounding,
  style,
}) => (
  <div
    style={{
      width: size,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 10,
      flexShrink: 0,
      ...style,
    }}
  >
    <div
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.22),
        overflow: 'hidden',
        border: `2px solid ${COLORS.cardBorder}`,
        boxShadow: '0 10px 22px rgba(13,15,20,0.12)',
        backgroundColor: COLORS.accentSoft,
      }}
    >
      <Img
        src={src}
        style={{width: '100%', height: '100%', objectFit: 'cover'}}
      />
    </div>
    <div
      style={{
        fontFamily: headingFontFamily,
        fontSize: Math.max(22, Math.round(size * 0.14)),
        fontWeight: 700,
        letterSpacing: '-0.02em',
        lineHeight: 1.05,
        color: COLORS.ink,
        textAlign: 'center',
        whiteSpace: 'nowrap',
      }}
    >
      {name}
    </div>
    {grounding ? (
      <div
        style={{
          fontFamily: headingFontFamily,
          fontSize: Math.max(20, Math.round(size * 0.115)),
          fontWeight: 600,
          lineHeight: 1.1,
          color: COLORS.secondary,
          textAlign: 'center',
        }}
      >
        {grounding}
      </div>
    ) : null}
  </div>
);
