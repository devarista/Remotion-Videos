import type {FC} from 'react';
import {interpolateColors, useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  easeProgress,
  enterAt,
  hit,
  riseStyle,
  springPop,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

/**
 * CLOSING — "What do you think? Are you overpaying for Opus, or is that
 * six-point gap worth it to you?"
 * Title + two-line question with red/accent highlights, then the recap
 * price chips ($4 Opus / $2 Sonnet) and the score formula strip.
 */
export const ClosingScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cWhat = cue('closing', 0);
  const cAre = cue('closing', 4);
  const cOverpaying = cue('closing', 6);
  const cOpus = cue('closing', 8);
  const cSix = cue('closing', 12);
  const cWorth = cue('closing', 14);

  const shellIn = enterAt(frame, cWhat, 14);
  const titleIn = enterAt(frame, cWhat, 12);
  const titlePop = springPop(frame, fps, cWhat, 12, 220, 0.6);
  const questionIn = enterAt(frame, cAre, 12);
  const overP = easeProgress(frame, cOverpaying, 12);
  const overPop = hit(frame, cOverpaying, 6, 0.55);
  const sixP = easeProgress(frame, cSix, 12);
  const sixPop = hit(frame, cSix, 6, 0.55);

  const chip1In = enterAt(frame, cOpus, 12);
  const chip1Pop = springPop(frame, fps, cOpus, 12, 230, 0.6);
  const chip2In = enterAt(frame, cSix, 12);
  const chip2Pop = springPop(frame, fps, cSix, 12, 230, 0.6);
  const formulaIn = enterAt(frame, cWorth, 12);

  const buddyHop =
    -5 * hit(frame, cOverpaying + 2, 8, 0.55) - 5 * hit(frame, cSix + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cOverpaying, 6, 8, 0.85) + wiggle(frame, cSix, 6, 8, 0.85);

  const highlight = (
    p: number,
    soft: string,
    fg: string,
    pop: number,
  ): React.CSSProperties => ({
    position: 'relative',
    display: 'inline-block',
    padding: '0 12px',
    margin: '0 -2px',
    borderRadius: 14,
    backgroundColor: interpolateColors(p, [0, 1], ['rgba(255,255,255,0)', soft]),
    color: interpolateColors(p, [0, 1], [COLORS.ink, fg]),
    transform: `scale(${1 + 0.05 * pop})`,
    transformOrigin: 'center center',
    whiteSpace: 'nowrap',
  });

  const recapChip = (
    label: string,
    price: string,
    red: boolean,
    enter: number,
    pop: number,
  ): React.ReactNode => (
    <div
      style={{
        width: 384,
        height: 150,
        borderRadius: 24,
        backgroundColor: red ? COLORS.errorSoft : COLORS.passSoft,
        border: `2px solid ${red ? 'rgba(239,68,68,0.35)' : 'rgba(24,180,107,0.34)'}`,
        boxSizing: 'border-box',
        padding: '18px 22px',
        opacity: enter,
        transform: `translateY(${(1 - enter) * 18}px) scale(${0.9 + 0.1 * pop})`,
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
        <span
          style={{
            fontFamily: monoFontFamily,
            fontSize: 27,
            fontWeight: 700,
            letterSpacing: 1.4,
            color: COLORS.ink,
            whiteSpace: 'nowrap',
          }}
        >
          {label}
        </span>
        <span
          style={{
            marginLeft: 'auto',
            fontFamily: headingFontFamily,
            fontSize: 52,
            fontWeight: 700,
            letterSpacing: '-0.03em',
            lineHeight: 1,
            color: red ? '#D92D2D' : '#0E8A54',
            whiteSpace: 'nowrap',
          }}
        >
          {price}
        </span>
      </div>
      <div
        style={{
          marginTop: 12,
          fontFamily: monoFontFamily,
          fontSize: 23,
          fontWeight: 600,
          color: COLORS.secondary,
        }}
      >
        {red ? 'per 1M input tokens' : 'per 1M input tokens'}
      </div>
    </div>
  );

  return (
    <Layout beatIndex={6}>
      <SceneCard
        title="what do you think?"
        reveal={[
          {at: cWhat, bottom: 108},
          {at: cAre, bottom: 292},
          {at: cOpus, bottom: 472},
          {at: cWorth, bottom: 562},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* Title */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 24,
            width: 786,
            height: 78,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: headingFontFamily,
            fontSize: 62,
            fontWeight: 700,
            letterSpacing: '-0.025em',
            lineHeight: 1,
            color: COLORS.ink,
            opacity: titleIn,
            transform: `translateY(${(1 - titleIn) * 16}px) scale(${0.94 + 0.06 * titlePop})`,
          }}
        >
          What do you think?
        </div>

        {/* Question */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 122,
            width: 786,
            height: 152,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: headingFontFamily,
            fontSize: 44,
            fontWeight: 700,
            letterSpacing: '-0.02em',
            lineHeight: 1.3,
            color: COLORS.ink,
            ...riseStyle(questionIn, 16),
          }}
        >
          <div style={{whiteSpace: 'nowrap'}}>
            Are you{' '}
            <span style={highlight(overP, COLORS.errorSoft, '#D92D2D', overPop)}>
              overpaying
            </span>{' '}
            for Opus,
          </div>
          <div style={{whiteSpace: 'nowrap'}}>
            or is that{' '}
            <span style={highlight(sixP, COLORS.accentSoft, COLORS.accent, sixPop)}>
              six-point gap
            </span>{' '}
            worth it?
          </div>
        </div>

        {/* Recap chips */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 300,
            width: 786,
            height: 150,
            display: 'flex',
            gap: 18,
          }}
        >
          {recapChip('OPUS', '$4', true, chip1In, chip1Pop)}
          {frame >= cSix ? recapChip('SONNET', '$2', false, chip2In, chip2Pop) : <div style={{width: 384, height: 150}} />}
        </div>

        {/* Formula strip */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 472,
            width: 786,
            height: 70,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            fontFamily: headingFontFamily,
            fontSize: 34,
            fontWeight: 700,
            letterSpacing: '-0.01em',
            whiteSpace: 'nowrap',
            ...riseStyle(formulaIn, 12),
          }}
        >
          <span style={{color: COLORS.rust}}>65 vs 59</span>
          <span style={{color: COLORS.secondary, opacity: 0.6}}>·</span>
          <span style={{color: COLORS.accent}}>$4 vs $2</span>
        </div>
      </SceneCard>
    </Layout>
  );
};
