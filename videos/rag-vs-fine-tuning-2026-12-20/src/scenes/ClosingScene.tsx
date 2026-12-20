import type {FC} from 'react';
import {Check} from '@phosphor-icons/react';
import {interpolateColors, useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {IconBadge} from '../../../../src/shared/components/IconBadge';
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
import {OpenBookGlyph, WeightsGlyph} from '../illustrations';

/** CLOSING — "What do you think? Is the fix RAG, fine-tuning, or both?" */
export const ClosingScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cWhat = cue('closing', 0);
  const cIs = cue('closing', 4);
  const cRAG = cue('closing', 7);
  const cFine = cue('closing', 8);
  const cOr = cue('closing', 9);
  const cBoth = cue('closing', 10);

  const shellIn = enterAt(frame, cWhat, 14);

  const titleIn = enterAt(frame, cWhat, 12);
  const titlePop = springPop(frame, fps, cWhat, 12, 220, 0.6);
  const questionIn = enterAt(frame, cIs, 12);

  const ragTileIn = enterAt(frame, cRAG + 6, 12);
  const guardTileIn = enterAt(frame, cFine, 12);
  const guardTilePop = springPop(frame, fps, cFine, 12, 220, 0.6);

  const formulaIn = enterAt(frame, cOr, 12);

  const ragP = easeProgress(frame, cRAG, 12);
  const ragPop = hit(frame, cRAG, 6, 0.55);
  const fineP = easeProgress(frame, cFine, 12);
  const finePop = hit(frame, cFine, 6, 0.55);
  const bothP = easeProgress(frame, cBoth, 12);
  const bothPop = hit(frame, cBoth, 6, 0.55);
  const checkPop = springPop(frame, fps, cBoth, 10, 240, 0.6);

  const buddyHop =
    -5 * hit(frame, cFine + 2, 8, 0.55) -
    5 * hit(frame, cBoth + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cFine, 6, 8, 0.85);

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

  return (
    <Layout beatIndex={6}>
      <SceneCard
        title="what do you think?"
        reveal={[
          {at: cWhat, bottom: 100},
          {at: cIs, bottom: 280},
          {at: cRAG + 6, bottom: 480},
          {at: cOr, bottom: 578},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* Title line */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 28,
            width: 826,
            height: 72,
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
            transform: `translateY(${(1 - titleIn) * 16}px) scale(${
              0.94 + 0.06 * titlePop
            })`,
          }}
        >
          What do you think?
        </div>

        {/* Question line */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 126,
            width: 826,
            height: 150,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: headingFontFamily,
            fontSize: 58,
            fontWeight: 700,
            letterSpacing: '-0.02em',
            lineHeight: 1.18,
            color: COLORS.ink,
            ...riseStyle(questionIn, 16),
          }}
        >
          <div>
            Is the fix{' '}
            <span style={highlight(ragP, COLORS.accentSoft, COLORS.accent, ragPop)}>
              RAG,
            </span>
          </div>
          <div>
            <span style={highlight(fineP, COLORS.ink, '#FFFFFF', finePop)}>
              fine-tuning,
            </span>{' '}
            or{' '}
            <span style={highlight(bothP, COLORS.passSoft, '#0E8A54', bothPop)}>
              both?
            </span>
          </div>
        </div>

        {/* Tableau — mini open-book + mini weights */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 300,
            width: 826,
            height: 176,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 26,
          }}
        >
          <div
            style={{
              width: 226,
              height: 172,
              borderRadius: 24,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.24)',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              paddingTop: 6,
              ...riseStyle(ragTileIn, 18),
            }}
          >
            <OpenBookGlyph width={104} height={94} highlight={1} />
            <div
              style={{
                marginTop: 6,
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 2,
                color: COLORS.accent,
              }}
            >
              RAG
            </div>
          </div>

          <div
            style={{
              width: 226,
              height: 172,
              borderRadius: 24,
              backgroundColor: '#F8F6F0',
              border: `2px solid ${COLORS.cardBorder}`,
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              paddingTop: 6,
              opacity: guardTileIn,
              transform: `translateY(${(1 - guardTileIn) * 18}px) scale(${
                0.94 + 0.06 * guardTilePop
              })`,
            }}
          >
            <WeightsGlyph width={108} height={97} loop={1} />
            <div
              style={{
                marginTop: 6,
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 2,
                color: COLORS.ink,
              }}
            >
              FINE-TUNING
            </div>
          </div>
        </div>

        {/* Formula strip */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 496,
            width: 826,
            height: 78,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            fontFamily: headingFontFamily,
            fontSize: 32,
            fontWeight: 700,
            letterSpacing: '-0.01em',
            whiteSpace: 'nowrap',
            ...riseStyle(formulaIn, 12),
          }}
        >
          <span style={{color: COLORS.accent}}>RAG = FACTS</span>
          <span style={{color: COLORS.secondary, opacity: 0.6}}>·</span>
          <span style={{color: COLORS.ink}}>FINE-TUNING = FORM</span>
          <span
            style={{
              display: 'inline-flex',
              marginLeft: 6,
              opacity: frame >= cBoth ? Math.min(1, checkPop * 2.2) : 0,
              transform: `scale(${frame >= cBoth ? 0.7 + 0.3 * checkPop : 0.7})`,
            }}
          >
            <IconBadge icon={Check} tone="pass" size={42} radius={21} />
          </span>
        </div>
      </SceneCard>
    </Layout>
  );
};
