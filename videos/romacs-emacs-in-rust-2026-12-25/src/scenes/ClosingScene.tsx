import type {FC} from 'react';
import {Keyboard} from '@phosphor-icons/react';
import {useCurrentFrame} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {PixelBuddy} from '../../../../src/shared/components/PixelBuddy';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {COLORS} from '../constants';
import {enterAt, hit, tween, EASE_IN_OUT} from '../../../../src/shared/motion';
import {BEATS} from '../constants';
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
 * CLOSING (re-loop) — typographic stage, no wrapper: emacs/rust badges
 * float at opposite corners, the question lands word-by-word with “froze”
 * circled by attention (red + pulse), the share pill rises, and everything
 * resolves back to the frame-0 chrome over the final 0.5 s.
 */
export const ClosingScene: FC = () => {
  const frame = useCurrentFrame();
  const beat = BEATS[6];
  const cWhat = cue('closing', 0);
  const cFaster = cue('closing', 4);
  const cFroze = cue('closing', 11);
  const cSend = cue('closing', 12);

  const easier = enterAt(frame, cWhat, 24);
  const fasterP = hit(frame, cFaster, 9, 0.6);
  const frozeHit = hit(frame, cFroze, 9, 0.65);
  const ghostP = tween(frame, cSend, 44, 0, 1, EASE_IN_OUT);
  const shareIn = enterAt(frame, cSend, 22);
  const loopOut = tween(frame, beat.durationInFrames - 30, 30, 0, 1, EASE_IN_OUT);
  const contentOpacity = easier * (1 - loopOut);
  const floatA = Math.sin(frame / 26) * 8;
  const floatB = Math.sin(frame / 26 + 1.8) * 8;
  const zoomQ = 1 + 0.013 * Math.sin(frame / 43 + 0.9);
  const buddyHop = -6 * hit(frame, cFroze + 3, 9, 0.55);

  return (
    <Layout beatIndex={6}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 826, height: 1087, opacity: contentOpacity}}>
        {/* ghost macro number behind the question */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 330,
            textAlign: 'center',
            fontFamily: headingFontFamily,
            fontSize: 340,
            fontWeight: 700,
            letterSpacing: '-0.05em',
            color: COLORS.rust,
            opacity: 0.09 * ghostP,
            lineHeight: 1,
          }}
        >
          181×
        </div>

        <div style={{position: 'absolute', left: 24, top: 222, transform: `translateY(${floatA}px) scale(${1 + 0.02 * Math.sin(frame / 37)})`}}>
          <DevIcon name="emacs" size={104} />
        </div>
        <div style={{position: 'absolute', right: 24, top: 222, transform: `translateY(${floatB}px) scale(${1 + 0.02 * Math.sin(frame / 37 + 2.2)})`}}>
          <DevIcon name="rust" size={104} />
        </div>
        <PixelBuddy
          size={92}
          hop={buddyHop}
          tilt={-4}
          style={{position: 'absolute', right: 140, top: 192}}
        />

        <div
          style={{
            position: 'absolute',
            left: 63,
            top: 300,
            width: 700,
            textAlign: 'center',
            backgroundColor: COLORS.card,
            border: `2px solid ${COLORS.cardBorder}`,
            borderRadius: 28,
            padding: '42px 36px',
            boxSizing: 'border-box',
            boxShadow: '0 16px 36px rgba(13,15,20,0.10)',
            transform: `scale(${zoomQ})`,
          }}
        >
          <div style={{...mono(COLORS.secondary, 25)}}>WHAT DO YOU THINK?</div>
          <div
            style={{
              marginTop: 26,
              fontFamily: headingFontFamily,
              fontSize: 88,
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1.08,
              color: COLORS.ink,
            }}
          >
            <span
              style={{
                display: 'inline-block',
                transform: `scale(${1 + 0.045 * fasterP})`,
              }}
            >
              Faster editor —
            </span>
            <br />
            or only where it{' '}
            <span
              style={{
                color: COLORS.error,
                display: 'inline-block',
                transform: `scale(${1 + 0.07 * frozeHit})`,
              }}
            >
              froze?
            </span>
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            left: 63,
            right: 63,
            bottom: 90,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            backgroundColor: COLORS.ink,
            color: COLORS.canvas,
            borderRadius: 999,
            padding: '26px 34px',
            boxShadow: '0 16px 36px rgba(13,15,20,0.25)',
            opacity: shareIn,
            transform: `translateY(${(1 - shareIn) * 26}px)`,
          }}
        >
          <Keyboard size={40} weight="bold" color="#2BD98A" />
          <span style={{...mono(COLORS.canvas, 27), letterSpacing: 1.2}}>
            SEND IT TO SOMEONE HITTING C-g AT 3 A.M.
          </span>
        </div>
      </div>
    </Layout>
  );
};
