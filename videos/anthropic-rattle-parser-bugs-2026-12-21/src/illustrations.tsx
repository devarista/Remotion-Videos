import type {FC} from 'react';
import {COLORS} from './constants';

/**
 * Rattle subject badge — local, video-specific mark (Rattle has no Devicon).
 * Blue code braces around a proof check on the house soft-blue tint; shared
 * identity with the previous Rattle Short.
 */
export const RattleBadge: FC<{size?: number}> = ({size = 104}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 104 104"
    fill="none"
    style={{display: 'block', overflow: 'visible'}}
    aria-hidden="true"
  >
    <rect
      x="1.5"
      y="1.5"
      width="101"
      height="101"
      rx="22"
      fill="#EFF3FF"
      stroke="rgba(47,91,255,0.28)"
      strokeWidth="3"
    />
    <path
      d="M38 27c-7 0-10 4-10 10v7c0 4-2 6-6 8 4 2 6 4 6 8v7c0 6 3 10 10 10"
      stroke={COLORS.accent}
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M66 27c7 0 10 4 10 10v7c0 4 2 6 6 8-4 2-6 4-6 8v7c0 6-3 10-10 10"
      stroke={COLORS.accent}
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="52" cy="52" r="17" fill={COLORS.pass} />
    <path
      d="M43.5 52.5l6 6.2 11-12.4"
      stroke="#FFFFFF"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Referee glyph — crisp geometric striped shirt + whistle, used wherever the
 * code-reader-as-referee analogy is mapped. No faces or skin tones.
 */
export const RefereeGlyph: FC<{size?: number}> = ({size = 110}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    style={{display: 'block', overflow: 'visible'}}
    aria-hidden="true"
  >
    <defs>
      <clipPath id="referee-torso-clip">
        <path d="M20 118c0-25 10-45 40-45s40 20 40 45H20z" />
      </clipPath>
    </defs>
    <circle cx="60" cy="38" r="19" fill="#F6F3EC" stroke={COLORS.ink} strokeWidth="5" />
    <path
      d="M43 24c4-9 13-13 24-10 7 2 10 6 11 12-10-4-22-4-35-2z"
      fill={COLORS.ink}
    />
    <path
      d="M20 118c0-25 10-45 40-45s40 20 40 45H20z"
      fill="#FFFFFF"
      stroke={COLORS.ink}
      strokeWidth="5"
      strokeLinejoin="round"
    />
    <g clipPath="url(#referee-torso-clip)">
      <rect x="31" y="68" width="10" height="52" fill={COLORS.ink} />
      <rect x="51" y="68" width="10" height="52" fill={COLORS.ink} />
      <rect x="71" y="68" width="10" height="52" fill={COLORS.ink} />
      <rect x="91" y="68" width="10" height="52" fill={COLORS.ink} />
    </g>
    <path d="M60 73l7 12h-14l7-12z" fill="#F6F3EC" stroke={COLORS.ink} strokeWidth="4" />
    <rect
      x="72"
      y="44"
      width="24"
      height="13"
      rx="6.5"
      fill={COLORS.accent}
      stroke={COLORS.ink}
      strokeWidth="4"
    />
    <circle cx="92" cy="47" r="4.5" fill="#FFFFFF" />
    <path
      d="M74 57c3 8 1 14-4 18"
      stroke={COLORS.ink}
      strokeWidth="4"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Rulebook glyph — blue book of rules with one line marked red (the wrong or
 * missing rule) and a blue ribbon. Crisp vector geometry, no sketch strokes.
 */
export const RulebookGlyph: FC<{size?: number; wrongRule?: boolean}> = ({
  size = 110,
  wrongRule = true,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    style={{display: 'block', overflow: 'visible'}}
    aria-hidden="true"
  >
    <rect x="18" y="12" width="88" height="96" rx="12" fill="#EFF3FF" stroke={COLORS.ink} strokeWidth="5" />
    <rect x="30" y="20" width="66" height="80" rx="8" fill="#FFFFFF" stroke={COLORS.ink} strokeWidth="4" />
    <rect x="18" y="12" width="16" height="96" rx="8" fill={COLORS.accent} stroke={COLORS.ink} strokeWidth="4" />
    <path d="M34 20v80" stroke={COLORS.ink} strokeWidth="4" />
    <line x1="42" y1="36" x2="84" y2="36" stroke={COLORS.secondary} strokeWidth="5" strokeLinecap="round" />
    <line x1="42" y1="52" x2="84" y2="52" stroke={COLORS.secondary} strokeWidth="5" strokeLinecap="round" />
    {wrongRule ? (
      <>
        <rect x="40" y="62" width="48" height="14" rx="5" fill={COLORS.errorSoft} />
        <line x1="42" y1="69" x2="82" y2="69" stroke={COLORS.error} strokeWidth="5" strokeLinecap="round" />
      </>
    ) : (
      <line x1="42" y1="69" x2="84" y2="69" stroke={COLORS.accent} strokeWidth="5" strokeLinecap="round" />
    )}
    <line x1="42" y1="86" x2="72" y2="86" stroke={COLORS.secondary} strokeWidth="5" strokeLinecap="round" />
    <path d="M86 20v24l-6-5-6 5V20" fill={COLORS.accent} stroke={COLORS.ink} strokeWidth="3.5" strokeLinejoin="round" />
  </svg>
);
