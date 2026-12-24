import type {FC} from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {BEATS, COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  easeProgress,
  enterAt,
  riseStyle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {HeroPrCard} from './HeroPrCard';

const AMBER = '#D97706';

/**
 * CLOSING — the merged hero card exits right in its own lane directly under
 * the prompt (its journey ends, fully inside the revealed card), the queue
 * lane keeps creeping, and the debate question lands on "bottleneck".
 * Panels resolve toward frame-0 chrome over the final 0.5 s (ramped).
 */
export const ClosingScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cWhat = cue('closing', 0);
  const cQueue = cue('closing', 6);
  const cBottleneck = cue('closing', 9);

  const promptIn = enterAt(frame, cWhat, 12);
  const questionIn = enterAt(frame, cBottleneck, 14);
  const creep = Math.min(18, Math.max(0, (frame - cQueue) * 0.16));
  const exitP = easeProgress(frame, cWhat + 6, Math.round(1.2 * fps));

  const dur = BEATS[6].durationInFrames;
  const resolveStart = Math.max(0, dur - Math.round(0.5 * fps));
  const resolveProgress = Math.min(
    1,
    Math.max(0, (frame - resolveStart) / Math.max(1, Math.round(0.5 * fps))),
  );
  const resolve = 1 - resolveProgress * 0.65;

  return (
    <Layout beatIndex={6}>
      <SceneCard
        title="YOUR MOVE"
        reveal={[
          {at: cWhat, bottom: 340},
          {at: cBottleneck, bottom: 600},
        ]}
      >
        <div style={{opacity: resolve}}>
          <div style={riseStyle(promptIn, 18)}>
            <span
              style={{
                fontFamily: monoFontFamily,
                fontWeight: 700,
                fontSize: 26,
                letterSpacing: 3,
                color: COLORS.accent,
                backgroundColor: COLORS.accentSoft,
                borderRadius: 999,
                padding: '10px 24px',
                whiteSpace: 'nowrap',
              }}
            >
              WHAT DO YOU THINK?
            </span>
          </div>

          {/* merged hero card exits right; queue text creeps beneath it */}
          <div style={{marginTop: 24, position: 'relative', height: 196, overflow: 'hidden'}}>
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: 400,
                height: 180,
                transform: `translateX(${exitP * 250}px)`,
                opacity: 1 - exitP * 0.85,
              }}
            >
              <HeroPrCard diffProgress={1} owner="attached" state="merged" width={400} />
            </div>
            <div
              style={{
                position: 'absolute',
                left: 0,
                bottom: 2,
                display: 'flex',
                gap: 12,
                transform: `translateX(${-creep}px)`,
                fontFamily: monoFontFamily,
                fontSize: 20,
                color: AMBER,
                fontWeight: 700,
                letterSpacing: 2,
                whiteSpace: 'nowrap',
              }}
            >
              <span>QUEUE →</span>
              <span>PR #4822 WAITING</span>
              <span>·</span>
              <span>PR #4823 WAITING</span>
            </div>
          </div>

          <div
            style={{
              ...riseStyle(questionIn, 22),
              marginTop: 20,
              fontFamily: headingFontFamily,
              fontWeight: 700,
              fontSize: 54,
              lineHeight: '64px',
              color: COLORS.ink,
              maxWidth: 640,
            }}
          >
            Is the queue now the bottleneck,{' '}
            <span style={{color: AMBER}}>or is review?</span>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
