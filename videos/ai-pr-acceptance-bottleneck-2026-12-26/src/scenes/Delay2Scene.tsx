import type {FC} from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  countUp,
  easeProgress,
  enterAt,
  fmtNum,
  riseStyle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {HeroPrCard} from './HeroPrCard';

const BAR_W = 640;

/**
 * DELAY 2 — quantity / bar-race spectacle. The hero card from Delay 1 shrinks
 * into the bottom corner as the bars race: manual green 84.4% first, AI red
 * 32.7% second, and the card visibly grows wider on "larger" (2.6x) — size
 * contrast is drawn, not just labelled. Cue indices use timeline tokens:
 * 84.4%=5, manual=7, AI=12, 32.7%=15, 2.6=20, larger=22.
 */
export const Delay2Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const c844 = cue('delay2', 5);
  const cManual = cue('delay2', 7);
  const cAi = cue('delay2', 12);
  const c327 = cue('delay2', 15);
  const c26 = cue('delay2', 20);
  const cLarger = cue('delay2', 22);

  const manualHeadIn = enterAt(frame, cManual, 12);
  const aiHeadIn = enterAt(frame, cAi, 12);
  const cardIn = enterAt(frame, c26, 14);

  const manualBar = easeProgress(frame, cManual, Math.round(0.9 * fps));
  const aiBar = easeProgress(frame, cAi, Math.round(0.9 * fps));
  const manualVal = countUp(frame, c844, Math.round(0.7 * fps), 84.4);
  const aiVal = countUp(frame, c327, Math.round(0.7 * fps), 32.7);
  // Hero card grows on "larger": 340px -> 470px wide.
  const growP = easeProgress(frame, cLarger, Math.round(0.5 * fps));
  const cardW = Math.round(340 + growP * 130);

  const barRow = (
    label: string,
    sub: string,
    color: string,
    progress: number,
    value: string,
    headIn: number,
  ) => (
    <div style={riseStyle(headIn, 18)}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 16}}>
        <span
          style={{
            fontFamily: headingFontFamily,
            fontWeight: 700,
            fontSize: 36,
            color: COLORS.ink,
            whiteSpace: 'nowrap',
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontFamily: monoFontFamily,
            fontSize: 21,
            color: COLORS.secondary,
            letterSpacing: 1,
            whiteSpace: 'nowrap',
          }}
        >
          {sub}
        </span>
        <span
          style={{
            marginLeft: 'auto',
            fontFamily: headingFontFamily,
            fontWeight: 700,
            fontSize: 52,
            lineHeight: '52px',
            color,
            fontVariantNumeric: 'tabular-nums',
            whiteSpace: 'nowrap',
          }}
        >
          {value}
        </span>
      </div>
      <div
        style={{
          marginTop: 12,
          width: BAR_W,
          maxWidth: '100%',
          height: 44,
          borderRadius: 12,
          backgroundColor: 'rgba(13,15,20,0.08)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progress * 100}%`,
            backgroundColor: color,
            borderRadius: 12,
          }}
        />
      </div>
    </div>
  );

  return (
    <Layout beatIndex={2}>
      <SceneCard
        title="MERGED WITHIN 30 DAYS"
        reveal={[
          {at: c844, bottom: 205},
          {at: cAi, bottom: 405},
          {at: c26, bottom: 620},
        ]}
      >
        <div style={{paddingTop: 6}}>
          {barRow(
            'Manual PRs',
            'human-written',
            COLORS.pass,
            manualBar * 0.844,
            `${fmtNum(manualVal, 1)}%`,
            manualHeadIn,
          )}
          <div style={{height: 40}} />
          {barRow(
            'AI PRs',
            'AI-generated',
            COLORS.error,
            aiBar * 0.327,
            `${fmtNum(aiVal, 1)}%`,
            aiHeadIn,
          )}

          {/* hero card grows on "larger" */}
          <div
            style={{
              marginTop: 30,
              display: 'flex',
              alignItems: 'flex-end',
              gap: 24,
            }}
          >
            <div
              style={{
                ...riseStyle(cardIn, 18),
                width: cardW,
                height: Math.round(252 * (cardW / 560)),
                flexShrink: 0,
              }}
            >
              <HeroPrCard diffProgress={1} owner="none" state="open" width={cardW} />
            </div>
            <span
              style={{
                ...riseStyle(cardIn, 18),
                fontFamily: monoFontFamily,
                fontWeight: 700,
                fontSize: 26,
                letterSpacing: 1,
                color: COLORS.error,
                backgroundColor: COLORS.errorSoft,
                borderRadius: 999,
                padding: '10px 22px',
                whiteSpace: 'nowrap',
                marginBottom: 18,
              }}
            >
              ~2.6× LARGER
            </span>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
