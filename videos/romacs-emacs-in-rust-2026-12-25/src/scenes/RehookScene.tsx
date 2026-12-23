import type {FC} from 'react';
import {ArrowRight, Keyboard} from '@phosphor-icons/react';
import {useCurrentFrame} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {IconBadge} from '../../../../src/shared/components/IconBadge';
import {MeterBar} from '../../../../src/shared/components/SceneKit';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {COLORS} from '../constants';
import {countUp, easeProgress, enterAt, hit, tween, EASE_IN_OUT} from '../../../../src/shared/motion';
import {cue} from '../cues';

const mono = (color: string, size = 26): React.CSSProperties => ({
  fontFamily: monoFontFamily,
  fontSize: size,
  fontWeight: 700,
  letterSpacing: 2,
  color,
  lineHeight: 1.15,
});

/**
 * REHOOK (escalating reveal) — the freeze duel: two oversized stat blocks
 * with true-scale native bars racing on their cues (1.84 s vs 12.8 ms);
 * the keyboard chip pulses alive while the GNU side is still counting.
 */
export const RehookScene: FC = () => {
  const frame = useCurrentFrame();
  const cNow = cue('rehook', 0);
  const cHeader = cue('rehook', 5);
  const c184 = cue('rehook', 6);
  const c128 = cue('rehook', 12);

  const shellIn = enterAt(frame, cNow, 24);
  const titleP = easeProgress(frame, cNow, 30);
  const headerIn = enterAt(frame, cHeader, 20);
  const gnuSecs = countUp(frame, c184, 44, 1.84);
  const gnuBar = tween(frame, c184, 54, 0, 1, EASE_IN_OUT);
  const gnuHit = hit(frame, c184, 9, 0.6);
  const romMs = countUp(frame, c128, 34, 12.8);
  const romBar = tween(frame, c128, 34, 0, 1, EASE_IN_OUT);
  const romHit = hit(frame, c128, 9, 0.6);
  const aliveIn = enterAt(frame, c128, 20);
  const aliveFloat = Math.sin(frame / 24) * 5;
  const arrowPulse = hit(frame, c128, 10, 0.6);
  const zoomLeft = 1 + 0.013 * Math.sin(frame / 43 + 0.4);
  const zoomRight = 1 + 0.015 * Math.sin(frame / 39 + 2.6);

  return (
    <Layout beatIndex={3}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 826, height: 1087, opacity: shellIn}}>
        <div
          style={{
            ...mono(COLORS.error, 34),
            opacity: titleP,
            clipPath: `inset(0 ${(1 - titleP) * 100}% 0 0)`,
          }}
        >
          NOW THE FREEZE
        </div>

        <div style={{marginTop: 24, display: 'flex', alignItems: 'center', gap: 18, opacity: headerIn}}>
          <DevIcon name="emacs" size={76} />
          <div>
            <div style={{fontFamily: headingFontFamily, fontSize: 52, fontWeight: 700, color: COLORS.ink, lineHeight: 1}}>
              One 15&nbsp;MB header
            </div>
            <div style={{...mono(COLORS.secondary, 24), marginTop: 6}}>OPEN IT · WATCH THE FREEZE</div>
          </div>
        </div>

        <div style={{marginTop: 56, display: 'flex', alignItems: 'stretch', gap: 28}}>
          <div
            style={{
              width: 380,
              backgroundColor: COLORS.card,
              border: `2px solid ${COLORS.cardBorder}`,
              borderRadius: 28,
              padding: '28px 30px',
              boxShadow: '0 14px 32px rgba(13,15,20,0.10)',
              transform: `scale(${zoomLeft})`,
            }}
          >
            <div style={mono(COLORS.error, 25)}>GNU FREEZE</div>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 112,
                fontWeight: 700,
                letterSpacing: '-0.04em',
                lineHeight: 1,
                color: COLORS.error,
                transform: `scale(${1 + 0.05 * gnuHit})`,
                transformOrigin: 'left center',
                marginTop: 8,
              }}
            >
              {gnuSecs.toFixed(2)}s
            </div>
            <div style={{marginTop: 16}}>
              <MeterBar value={gnuBar} color={COLORS.error} height={28} track="#DDD5C0" />
            </div>
            <div style={{...mono(COLORS.secondary, 22), marginTop: 10}}>1,840 ms · KEYBOARD WAITS</div>
          </div>

          <ArrowRight
            size={54}
            weight="bold"
            color={COLORS.ink}
            style={{
              marginTop: 54,
              opacity: Math.max(headerIn, romBar),
              transform: `scale(${1 + 0.25 * arrowPulse})`,
            }}
          />

          <div
            style={{
              width: 330,
              backgroundColor: COLORS.card,
              border: `2px solid ${COLORS.cardBorder}`,
              borderRadius: 28,
              padding: '28px 30px',
              boxShadow: '0 14px 32px rgba(13,15,20,0.10)',
              transform: `scale(${zoomRight})`,
            }}
          >
            <div style={mono(COLORS.pass, 25)}>ROMACS</div>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 112,
                fontWeight: 700,
                letterSpacing: '-0.04em',
                lineHeight: 1,
                color: COLORS.pass,
                transform: `scale(${1 + 0.06 * romHit})`,
                transformOrigin: 'left center',
                marginTop: 8,
              }}
            >
              {romMs.toFixed(1)}<span style={{fontSize: 52}}>ms</span>
            </div>
            <div style={{marginTop: 16}}>
              <MeterBar value={Math.max(0.04, romBar * 0.04)} color={COLORS.pass} height={28} track="#DDD5C0" />
            </div>
            <div style={{...mono(COLORS.secondary, 22), marginTop: 10}}>12.8 ms · SAME FILE</div>
          </div>
        </div>

        <div
          style={{
            marginTop: 44,
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            backgroundColor: COLORS.card,
            border: `2px solid ${COLORS.cardBorder}`,
            borderRadius: 999,
            padding: '18px 28px',
            boxShadow: '0 10px 24px rgba(13,15,20,0.08)',
            opacity: aliveIn,
            transform: `translateY(${(1 - aliveIn) * 22 + aliveFloat}px) scale(${1 + 0.012 * Math.sin(frame / 35 + 5)})`,
          }}
        >
          <IconBadge icon={Keyboard} tone="pass" size={76} radius={20} />
          <div>
            <div style={{fontFamily: headingFontFamily, fontSize: 40, fontWeight: 700, color: COLORS.ink, lineHeight: 1.1}}>
              Keyboard keeps answering
            </div>
            <div style={{...mono(COLORS.secondary, 23), marginTop: 4}}>TYPING NEVER BLOCKS</div>
          </div>
        </div>
      </div>
    </Layout>
  );
};
