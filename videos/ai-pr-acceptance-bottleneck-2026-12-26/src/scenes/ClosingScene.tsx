import type {FC} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {BEATS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  easeProgress,
  enterAt,
  riseStyle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {GlassPrCard} from './GlassPrCard';

const AMBER = '#F5A524';
const CARD_W = 400;
const CARD_H = Math.round((252 * CARD_W) / 560);

/**
 * CLOSING — the merged glass card exits right in its own lane while the
 * amber queue keeps creeping underneath it; the debate question lands on
 * "bottleneck". Whole content resolves 1 -> 0.35 over the final 15 frames.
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
  const resolveFrames = 15;
  const resolveStart = Math.max(0, dur - resolveFrames);
  const resolveProgress = Math.min(
    1,
    Math.max(0, (frame - resolveStart) / resolveFrames),
  );
  const resolve = 1 - resolveProgress * 0.65;

  return (
    <AbsoluteFill style={{backgroundColor: 'transparent'}}>
      <div
        style={{
          position: 'absolute',
          left: 102,
          right: 102,
          top: 232,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div style={{opacity: resolve}}>
          <div style={riseStyle(promptIn, 18)}>
            <span
              style={{
                display: 'inline-block',
                fontFamily: monoFontFamily,
                fontWeight: 700,
                fontSize: 26,
                letterSpacing: 3,
                color: '#8FB0FF',
                backgroundColor: 'rgba(47,91,255,0.18)',
                border: '2px solid rgba(91,140,255,0.5)',
                borderRadius: 999,
                padding: '10px 24px',
                whiteSpace: 'nowrap',
              }}
            >
              WHAT DO YOU THINK?
            </span>
          </div>

          {/* merged glass card exits right; queue text creeps beneath it */}
          <div
            style={{
              marginTop: 24,
              position: 'relative',
              height: 196,
              overflow: 'hidden',
              width: '100%',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 8,
                width: CARD_W,
                height: CARD_H,
                transform: `translateX(${exitP * 250}px)`,
                opacity: 1 - exitP * 0.85,
              }}
            >
              <GlassPrCard diffProgress={1} owner="attached" state="merged" width={CARD_W} />
            </div>
            <div
              style={{
                position: 'absolute',
                left: 0,
                bottom: 12,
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
              QUEUE → PR #4822 WAITING · PR #4823 WAITING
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
              color: '#F4F7FF',
              maxWidth: 640,
            }}
          >
            Is the queue now the bottleneck,{' '}
            <span style={{color: AMBER}}>or is review?</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
