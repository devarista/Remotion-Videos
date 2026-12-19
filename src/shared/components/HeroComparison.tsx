import type {FC, ReactNode} from 'react';
import {CARD_BORDER, CARD_SHADOW, COLORS} from '../theme';
import {headingFontFamily} from '../fonts';
import {ComparisonBars} from './ComparisonBars';
import {DevIcon} from './DevIcon';
import type {DevIconName} from './DevIcon';
import {DoodleCircle} from './Doodle';
import {PixelBuddy} from './PixelBuddy';
import {SparkleBurst} from './SparkleBurst';
import type {Spark} from './SparkleBurst';

interface HeroComparisonProps {
  /** Footer slot (fixed 190px height). */
  footer: ReactNode;
  /** Gentle idle float for the badges (px). */
  floatY?: number;
  /** Overall card scale. */
  emphasis?: number;
  /** Optional scale accents on each badge column (1 = neutral). */
  leftScale?: number;
  rightScale?: number;
  /** Fun wiggle (deg) for Ferris the crab on the Rust mark. */
  rightRotate?: number;
  /** Hand-drawn circle around the verdict pill (0 = none). */
  doodlePill?: number;
  /** Frames since the verdict cue for a one-shot sparkle burst (null = none). */
  sparklesT?: number | null;
  /** Pixel buddy hop (px) / tilt (deg). */
  buddyHop?: number;
  buddyTilt?: number;
  /** Sequential narration sync: 0..1 entrance progress per element group. */
  cardIn?: number;
  leftIn?: number;
  rustIn?: number;
  vsIn?: number;
  barsIn?: number;
  barsProgress?: number;
  statsCIn?: number;
  statsRIn?: number;
  footerIn?: number;
  /** Rolling counter outputs (already formatted by the scene). */
  cLines?: string;
  rustLines?: string;
  cShare?: string;
  rustShare?: string;
  /** Optional inner emphasis on share labels ("still" / "won"). */
  cShareScale?: number;
  rustShareScale?: number;
}

const Side: FC<{
  icon: DevIconName;
  name: string;
  lines: string;
  nameColor: string;
  floatY: number;
  scale: number;
  rotate?: number;
  inP: number;
}> = ({icon, name, lines, nameColor, floatY, scale, rotate = 0, inP}) => (
  <div
    style={{
      position: 'relative',
      width: '42%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 14,
      opacity: inP,
      transform: `translateY(${(1 - inP) * 24}px) scale(${scale})`,
    }}
  >
    <div
      style={{
        transform: `translateY(${floatY}px) rotate(${rotate}deg)`,
        transformOrigin: '50% 62%',
      }}
    >
      <DevIcon name={icon} size={146} />
    </div>
    <div style={{textAlign: 'center'}}>
      <div
        style={{
          fontFamily: headingFontFamily,
          fontSize: 58,
          fontWeight: 900,
          lineHeight: 1,
          letterSpacing: -1,
          color: nameColor,
        }}
      >
        {name}
      </div>
      <div
        style={{
          fontFamily: headingFontFamily,
          fontSize: 35,
          fontWeight: 600,
          color: COLORS.secondary,
          marginTop: 8,
          whiteSpace: 'nowrap',
        }}
      >
        {lines}
      </div>
    </div>
  </div>
);

/** Sparkle burst positions (relative to footer slot center, px). */
const SPARKS: Spark[] = [
  {x: -262, y: -56, dx: -26, dy: -18, s: 34, color: '#2F5BFF', d: 0, rot: -8},
  {x: 262, y: -48, dx: 28, dy: -16, s: 30, color: '#F0512A', d: 1, rot: 12},
  {x: -298, y: 40, dx: -22, dy: 14, s: 24, color: '#F0512A', d: 2, rot: 20},
  {x: 300, y: 34, dx: 22, dy: 16, s: 32, color: '#2F5BFF', d: 1, rot: -18},
  {x: 176, y: -88, dx: 14, dy: -18, s: 20, color: '#2F5BFF', d: 0, rot: 8},
  {x: -178, y: -86, dx: -12, dy: -18, s: 18, color: '#F0512A', d: 2, rot: -14},
];

/**
 * The recurring hero poster used by the Hook and the Closing scene.
 * Layout: badge columns → true-scale stacked bar (C ink, Rust orange) →
 * giant share numbers (C ink, Rust orange) → fixed 190px footer slot
 * (verdict pill / closing lines). Every group exposes a 0..1 entrance
 * progress so scenes can stagger each cue against the narration; defaults
 * are 1 (fully present) so a scene can also hold the final layout.
 */
export const HeroComparison: FC<HeroComparisonProps> = ({
  footer,
  floatY = 0,
  emphasis = 1,
  leftScale = 1,
  rightScale = 1,
  rightRotate = 0,
  doodlePill = 0,
  sparklesT = null,
  buddyHop = 0,
  buddyTilt = 0,
  cardIn = 1,
  leftIn = 1,
  rustIn = 1,
  vsIn = 1,
  barsIn = 1,
  barsProgress = 1,
  statsCIn = 1,
  statsRIn = 1,
  footerIn = 1,
  cLines = '35,000,000 lines',
  rustLines = '~65,000 lines',
  cShare = '99.8%',
  rustShare = '0.2%',
  cShareScale = 1,
  rustShareScale = 1,
}) => {
  return (
    <div
      style={{
        position: 'relative',
        height: '100%',
        backgroundColor: COLORS.card,
        border: CARD_BORDER,
        borderRadius: 28,
        boxShadow: CARD_SHADOW,
        padding: 40,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 24,
        opacity: cardIn,
        transform: `translateY(${(1 - cardIn) * 24}px) scale(${emphasis})`,
      }}
    >
      <PixelBuddy
        hop={buddyHop}
        tilt={buddyTilt}
        size={96}
        style={{top: -34, right: 28, zIndex: 3}}
      />

      {/* Badge columns + vs */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Side
          icon="c"
          name="C"
          lines={cLines}
          nameColor={COLORS.ink}
          floatY={floatY}
          scale={leftScale}
          inP={leftIn}
        />
        <div
          style={{
            fontFamily: headingFontFamily,
            fontSize: 42,
            fontWeight: 900,
            color: COLORS.secondary,
            opacity: vsIn,
            transform: `translateY(${(1 - vsIn) * 24}px)`,
          }}
        >
          vs
        </div>
        <Side
          icon="rust"
          name="Rust"
          lines={rustLines}
          nameColor={COLORS.rust}
          floatY={-floatY}
          scale={rightScale}
          rotate={rightRotate}
          inP={rustIn}
        />
      </div>

      {/* True-scale stacked bar */}
      <div
        style={{
          borderTop: `2px solid ${COLORS.grid}`,
          paddingTop: 28,
          opacity: barsIn,
          transform: `translateY(${(1 - barsIn) * 24}px)`,
        }}
      >
        <ComparisonBars progress={barsProgress} height={72} />
        <div
          style={{
            marginTop: 14,
            fontFamily: headingFontFamily,
            fontSize: 31,
            fontWeight: 600,
            color: COLORS.secondary,
          }}
        >
          Linux kernel · true scale
        </div>
      </div>

      {/* Giant share numbers */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          borderTop: `2px solid ${COLORS.grid}`,
          paddingTop: 28,
        }}
      >
        <div
          style={{
            opacity: statsCIn,
            transform: `translateY(${(1 - statsCIn) * 24}px)`,
          }}
        >
          <div
            style={{
              fontFamily: headingFontFamily,
              fontSize: 122,
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: -3,
              color: COLORS.ink,
            }}
          >
            {cShare}
          </div>
          <div
            style={{
              fontFamily: headingFontFamily,
              fontSize: 40,
              fontWeight: 700,
              color: COLORS.secondary,
              marginTop: 8,
              transform: `scale(${cShareScale})`,
              transformOrigin: 'left center',
            }}
          >
            still C
          </div>
        </div>
        <div
          style={{
            textAlign: 'right',
            opacity: statsRIn,
            transform: `translateY(${(1 - statsRIn) * 24}px)`,
          }}
        >
          <div
            style={{
              fontFamily: headingFontFamily,
              fontSize: 122,
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: -3,
              color: COLORS.rust,
            }}
          >
            {rustShare}
          </div>
          <div
            style={{
              fontFamily: headingFontFamily,
              fontSize: 40,
              fontWeight: 700,
              color: COLORS.rust,
              marginTop: 8,
              transform: `scale(${rustShareScale})`,
              transformOrigin: 'right center',
            }}
          >
            is Rust
          </div>
        </div>
      </div>

      {/* Fixed-height footer slot */}
      <div
        style={{
          position: 'relative',
          height: 190,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: footerIn,
            transform: `translateY(${(1 - footerIn) * 24}px)`,
          }}
        >
          {footer}
        </div>
        <DoodleCircle
          progress={doodlePill}
          width={680}
          height={264}
          strokeWidth={5}
          rotate={-2}
          style={{left: '50%', top: '50%', marginLeft: -340, marginTop: -132}}
        />
        {/* One-shot sparkle burst synced to the verdict impact */}
        <SparkleBurst t={sparklesT} items={SPARKS} dur={16} />
      </div>
    </div>
  );
};
