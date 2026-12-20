import type {FC} from 'react';
import {FileText, SlidersHorizontal, X} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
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

/** REHOOK — "Fine-tuning isn't useless. It changes how the model writes, not what it knows." */
export const RehookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cFine = cue('rehook', 0);
  const cChanges = cue('rehook', 4);
  const cWrites = cue('rehook', 8);
  const cNot = cue('rehook', 9);
  const cKnows = cue('rehook', 12);

  const shellIn = enterAt(frame, cFine, 14);
  const card1In = enterAt(frame, cFine, 12);
  const card2In = enterAt(frame, cNot, 12);
  const chipLabels = ['formats', 'tone', 'tool calls'];
  const chipPops = chipLabels.map((_, i) =>
    springPop(frame, fps, cWrites + i * 3, 12, 230, 0.6),
  );
  const redPop = springPop(frame, fps, cKnows, 11, 240, 0.6);
  const changesBar = easeProgress(frame, cChanges, 12);

  const buddyHop =
    -4 * hit(frame, cWrites + 2, 8, 0.55) -
    5 * hit(frame, cNot + 2, 8, 0.55) -
    5 * hit(frame, cKnows + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cNot, 5, 8, 0.85);

  return (
    <Layout beatIndex={3}>
      <SceneCard
        title="the other half"
        reveal={[
          {at: cFine, bottom: 196},
          {at: cNot, bottom: 334},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* Card 1 — HOW IT WRITES */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 20,
            width: 782,
            height: 164,
            borderRadius: 24,
            backgroundColor: COLORS.accentSoft,
            border: '2px solid rgba(47,91,255,0.26)',
            boxSizing: 'border-box',
            padding: '16px 22px',
            ...riseStyle(card1In, 20),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <IconBadge icon={SlidersHorizontal} tone="softAccent" size={50} />
            <div>
              <div
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  letterSpacing: 1.4,
                  color: COLORS.accent,
                  lineHeight: 1.1,
                }}
              >
                HOW IT WRITES
              </div>
              <div
                style={{
                  height: 4,
                  width: 100,
                  marginTop: 4,
                  borderRadius: 2,
                  backgroundColor: COLORS.accent,
                  transformOrigin: 'left center',
                  transform: `scaleX(${changesBar})`,
                  opacity: changesBar > 0 ? 0.85 : 0,
                }}
              />
              <div
                style={{
                  marginTop: 2,
                  fontFamily: headingFontFamily,
                  fontSize: 33,
                  fontWeight: 700,
                  color: COLORS.ink,
                  lineHeight: 1.06,
                }}
              >
                Fine-tuning
              </div>
            </div>
          </div>

          <div style={{marginTop: 16, display: 'flex', alignItems: 'center', gap: 10}}>
            {chipLabels.map((label, i) => (
              <span
                key={label}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  height: 50,
                  padding: '0 18px',
                  borderRadius: 14,
                  backgroundColor: '#FFFFFF',
                  border: '2px solid rgba(47,91,255,0.34)',
                  color: COLORS.accent,
                  fontFamily: headingFontFamily,
                  fontSize: 28,
                  fontWeight: 700,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                  opacity: frame >= cWrites + i * 3 ? Math.min(1, chipPops[i] * 2.4) : 0,
                  transform: `scale(${0.8 + 0.2 * chipPops[i]})`,
                }}
              >
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Card 2 — WHAT IT KNOWS */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 208,
            width: 782,
            height: 112,
            borderRadius: 24,
            backgroundColor: '#F8F6F0',
            border: `2px solid ${COLORS.cardBorder}`,
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '0 22px',
            ...riseStyle(card2In, 20),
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
              WHAT IT KNOWS
            </div>
            <div
              style={{
                marginTop: 2,
                fontFamily: headingFontFamily,
                fontSize: 31,
                fontWeight: 700,
                color: '#4B5563',
                lineHeight: 1.06,
              }}
            >
              facts stay as they were
            </div>
          </div>
          {frame >= cKnows ? (
            <span
              style={{
                marginLeft: 'auto',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                height: 52,
                padding: '0 18px',
                borderRadius: 999,
                backgroundColor: COLORS.errorSoft,
                border: '2px solid rgba(239,68,68,0.42)',
                color: '#D92D2D',
                fontFamily: headingFontFamily,
                fontSize: 28,
                fontWeight: 700,
                lineHeight: 1,
                whiteSpace: 'nowrap',
                opacity: Math.min(1, redPop * 2.4),
                transform: `scale(${0.8 + 0.2 * redPop})`,
                transformOrigin: 'right center',
              }}
            >
              <X size={26} weight="bold" color={COLORS.error} />
              no new facts
            </span>
          ) : null}
        </div>
      </SceneCard>
    </Layout>
  );
};
