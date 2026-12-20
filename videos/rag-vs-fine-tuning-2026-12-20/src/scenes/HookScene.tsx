import type {FC} from 'react';
import {Check, Quotes, X} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {enterAt, hit, riseStyle, springPop, wiggle} from '../../../../src/shared/motion';
import {cue} from '../cues';

/**
 * HOOK — "OpenAI's own cookbook says fine-tuning is the wrong way to teach
 * facts." (Hook verbatim; quote card carries the Cookbook's exact wording.)
 */
export const HookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cOpenAI = cue('hook', 0);
  const cFine = cue('hook', 4);
  const cWay = cue('hook', 8);

  const shellIn = enterAt(frame, cOpenAI, 14);
  const quoteIn = enterAt(frame, cOpenAI, 12);
  const finePop = springPop(frame, fps, cFine, 12, 230, 0.6);
  const waysPop = springPop(frame, fps, cWay, 12, 230, 0.6);

  const buddyHop = -5 * hit(frame, cFine + 2, 8, 0.55) - 5 * hit(frame, cWay + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cWay, 5, 8, 0.85);

  return (
    <Layout beatIndex={0}>
      <SceneCard
        title="openai cookbook"
        reveal={[
          {at: cOpenAI, bottom: 232},
          {at: cFine, bottom: 322},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* Quote card */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 204,
            borderRadius: 24,
            backgroundColor: COLORS.accentSoft,
            border: '2px solid rgba(47,91,255,0.26)',
            boxSizing: 'border-box',
            padding: '18px 24px',
            ...riseStyle(quoteIn, 20),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
            <Quotes size={32} weight="fill" color={COLORS.accent} />
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: 1.2,
                color: COLORS.accent,
                lineHeight: 1,
              }}
            >
              OPENAI COOKBOOK
            </span>
          </div>
          <div
            style={{
              marginTop: 10,
              fontFamily: headingFontFamily,
              fontSize: 39,
              fontWeight: 700,
              lineHeight: 1.16,
              letterSpacing: '-0.015em',
              color: COLORS.ink,
            }}
          >
            “we generally do not recommend it as a way to teach the model knowledge”
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: monoFontFamily,
              fontSize: 24,
              fontWeight: 600,
              color: COLORS.secondary,
              lineHeight: 1.1,
            }}
          >
            cookbook.openai.com
          </div>
        </div>

        {/* Chips row: what fine-tuning is suited for vs factual recall */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 246,
            width: 782,
            height: 66,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              height: 60,
              padding: '0 22px',
              borderRadius: 999,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.34)',
              color: COLORS.accent,
              fontFamily: headingFontFamily,
              fontSize: 28,
              fontWeight: 700,
              whiteSpace: 'nowrap',
              opacity: frame >= cFine ? Math.min(1, finePop * 2.4) : 0,
              transform: `scale(${0.8 + 0.2 * finePop})`,
            }}
          >
            <Check size={26} weight="bold" color={COLORS.accent} />
            tasks &amp; styles
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              height: 60,
              padding: '0 22px',
              borderRadius: 999,
              backgroundColor: COLORS.errorSoft,
              border: '2px solid rgba(239,68,68,0.42)',
              color: '#D92D2D',
              fontFamily: headingFontFamily,
              fontSize: 28,
              fontWeight: 700,
              whiteSpace: 'nowrap',
              opacity: frame >= cWay ? Math.min(1, waysPop * 2.4) : 0,
              transform: `scale(${0.8 + 0.2 * waysPop})`,
            }}
          >
            <X size={26} weight="bold" color={COLORS.error} />
            less reliable for facts
          </span>
        </div>
      </SceneCard>
    </Layout>
  );
};
