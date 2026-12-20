import type {FC} from 'react';
import {Brain, FileText} from '@phosphor-icons/react';
import {interpolateColors, useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {IconBadge} from '../../../../src/shared/components/IconBadge';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  EASE_IN_OUT,
  easeProgress,
  enterAt,
  hit,
  riseStyle,
  springPop,
  tween,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

/**
 * DELAY 1 — archetype: flip-the-risk (House Style v3.8, roll 10/11).
 * "What happens when the facts you trained into the model change next week?"
 * Two-layer stack: blue WEIGHTS slab (your trained facts) over a LIVE DOCS
 * slab. On "change" the weights slab flips and cracks red, a red arrow points
 * from the updated docs to the crack, and a red "?" / "stale?" tag pops on
 * "week?" — the question is left unanswered.
 */
export const Delay1Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cWhat = cue('delay1', 0);
  const cChange = cue('delay1', 10);
  const cWeek = cue('delay1', 12);

  const shellIn = enterAt(frame, cWhat, 14);
  const stackIn = enterAt(frame, cWhat, 12);

  const flipP = tween(frame, cChange, 14, 0, 1, EASE_IN_OUT);
  const flipScale = frame >= cChange ? Math.max(0.14, Math.abs(Math.cos(Math.PI * flipP))) : 1;
  const crackP = easeProgress(frame, cChange + 4, 14);
  const arrowP = easeProgress(frame, cChange + 4, 12);
  const tagPop = springPop(frame, fps, cWeek, 10, 240, 0.6);
  const newPagesPop = springPop(frame, fps, cChange, 12, 230, 0.6);

  const slabBg = interpolateColors(flipP, [0, 1], [COLORS.accentSoft, COLORS.errorSoft]);
  const slabBorder = interpolateColors(flipP, [0, 1], [
    'rgba(47,91,255,0.24)',
    'rgba(239,68,68,0.5)',
  ]);

  const buddyHop = -5 * hit(frame, cChange + 2, 8, 0.55) - 5 * hit(frame, cWeek + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cChange, 6, 8, 0.85);

  return (
    <Layout beatIndex={1}>
      <SceneCard
        title="what if"
        reveal={[
          {at: cWhat, bottom: 274},
          {at: cChange, bottom: 364},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* Two-layer stack */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 20,
            width: 782,
            height: 242,
            ...riseStyle(stackIn, 20),
          }}
        >
          {/* top slab: WEIGHTS (your trained facts) */}
          <div
            style={{
              position: 'absolute',
              left: 131,
              top: 0,
              width: 520,
              height: 112,
              borderRadius: 24,
              backgroundColor: slabBg,
              border: `2px solid ${slabBorder}`,
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '0 22px',
              transform: `scaleY(${flipScale})`,
              transformOrigin: 'center center',
              zIndex: 2,
            }}
          >
            <IconBadge icon={Brain} tone="softAccent" size={50} />
            <div>
              <div
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  letterSpacing: 1.4,
                  color: interpolateColors(flipP, [0, 1], [COLORS.accent, '#D92D2D']),
                  lineHeight: 1.1,
                }}
              >
                WEIGHTS
              </div>
              <div
                style={{
                  marginTop: 2,
                  fontFamily: headingFontFamily,
                  fontSize: 33,
                  fontWeight: 700,
                  color: COLORS.ink,
                  lineHeight: 1.08,
                }}
              >
                your trained facts
              </div>
            </div>
            {/* red crack overlay */}
            {frame >= cChange ? (
              <svg
                width={516}
                height={108}
                viewBox="0 0 520 112"
                style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}
              >
                <defs>
                  <clipPath id="d1-crack-clip">
                    <rect x="0" y="0" width={crackP * 520} height="112" />
                  </clipPath>
                </defs>
                <polyline
                  points="404,3 380,30 408,52 380,76 404,98 390,112"
                  fill="none"
                  stroke={COLORS.error}
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  clipPath="url(#d1-crack-clip)"
                />
              </svg>
            ) : null}
          </div>

          {/* bottom slab: LIVE DOCS */}
          <div
            style={{
              position: 'absolute',
              left: 131,
              top: 130,
              width: 520,
              height: 112,
              borderRadius: 24,
              backgroundColor: '#F8F6F0',
              border: `2px solid ${COLORS.cardBorder}`,
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '0 22px',
            }}
          >
            <IconBadge icon={FileText} tone="muted" size={50} />
            <div>
              <div
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  letterSpacing: 1.4,
                  color: COLORS.secondary,
                  lineHeight: 1.1,
                }}
              >
                LIVE DOCS
              </div>
              <div
                style={{
                  marginTop: 2,
                  fontFamily: headingFontFamily,
                  fontSize: 33,
                  fontWeight: 700,
                  color: COLORS.ink,
                  lineHeight: 1.08,
                }}
              >
                your docs
              </div>
            </div>
            {frame >= cChange ? (
              <span
                style={{
                  marginLeft: 'auto',
                  display: 'inline-flex',
                  alignItems: 'center',
                  height: 46,
                  padding: '0 16px',
                  borderRadius: 999,
                  backgroundColor: COLORS.accentSoft,
                  border: '2px solid rgba(47,91,255,0.3)',
                  color: COLORS.accent,
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                  opacity: Math.min(1, newPagesPop * 2.4),
                  transform: `scale(${0.8 + 0.2 * newPagesPop})`,
                }}
              >
                next week
              </span>
            ) : null}
          </div>

          {/* red arrow from the updated docs to the crack */}
          {frame >= cChange + 4 ? (
            <svg
              width={520}
              height={242}
              viewBox="0 0 520 242"
              style={{
                position: 'absolute',
                left: 131,
                top: 0,
                pointerEvents: 'none',
                overflow: 'visible',
                zIndex: 3,
              }}
            >
              <path
                d="M 500 128 Q 462 128 424 116"
                fill="none"
                stroke={COLORS.error}
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray="90"
                strokeDashoffset={90 * (1 - arrowP)}
              />
              <path
                d="M 424 104 L 424 124 L 398 114 Z"
                fill={COLORS.error}
                opacity={arrowP > 0.72 ? 1 : 0}
              />
            </svg>
          ) : null}
        </div>

        {/* Red ? / stale? tag */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 282,
            width: 826,
            height: 70,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {frame >= cWeek ? (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                height: 64,
                padding: '0 26px',
                borderRadius: 999,
                backgroundColor: COLORS.errorSoft,
                border: '2px solid rgba(239,68,68,0.45)',
                boxShadow: '0 10px 26px rgba(239,68,68,0.14)',
                opacity: Math.min(1, tagPop * 2.2),
                transform: `scale(${0.78 + 0.22 * tagPop})`,
                transformOrigin: 'center center',
              }}
            >
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 40,
                  fontWeight: 700,
                  color: '#D92D2D',
                  lineHeight: 1,
                }}
              >
                ?
              </span>
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 34,
                  fontWeight: 700,
                  color: '#D92D2D',
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                stale?
              </span>
            </span>
          ) : null}
        </div>
      </SceneCard>
    </Layout>
  );
};
