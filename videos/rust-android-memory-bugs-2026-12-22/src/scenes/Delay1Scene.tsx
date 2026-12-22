import type {FC} from 'react';
import {Check} from '@phosphor-icons/react';
import {useCurrentFrame} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {enterAt, hit, riseStyle} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {NewWingArt, OldRoomsArt} from '../illustrations';

/**
 * DELAY 1 — metaphor-seed (The Analogy Seed).
 * "Every old house keeps its old rooms and adds a new wing. One stays. One
 * is built to code."
 * Window `old rooms + new wing`: two tiled bespoke illustrations side by side.
 * Left = blue old rooms (enters on "Every"); right = green new wing (enters on
 * "adds"); blue chip `stays as is` on "stays", green chip `built to code` on
 * "built". No stamps, no red. Both tiles are reused by AnswerScene.
 */
export const Delay1Scene: FC = () => {
  const frame = useCurrentFrame();

  const cEvery = cue('delay1', 0);
  const cAdds = cue('delay1', 8);
  const cStays = cue('delay1', 13);
  const cBuilt = cue('delay1', 16);
  const cCode = cue('delay1', 18);

  const shellIn = enterAt(frame, cEvery, 14);
  const oldIn = enterAt(frame, cEvery, 13);
  const newIn = enterAt(frame, cAdds, 13);
  const staysIn = enterAt(frame, cStays, 11);
  const builtIn = enterAt(frame, cBuilt, 11);
  const staysPop = hit(frame, cStays + 1, 8, 0.55);
  const builtPop = hit(frame, cCode + 1, 8, 0.55);

  const buddyHop = -6 * hit(frame, cAdds + 1, 8, 0.55) - 6 * hit(frame, cBuilt + 1, 8, 0.55);

  return (
    <Layout beatIndex={1}>
      <SceneCard
        title="old rooms + new wing"
        reveal={[{at: cEvery, bottom: 418}]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
      >
        {/* left tile — old rooms (blue, first role) */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 383,
            height: 400,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#F4F7FF',
            border: '2px solid rgba(47,91,255,0.30)',
            padding: '18px 18px 18px',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            ...riseStyle(oldIn, 18),
          }}
        >
          <div
            style={{
              fontFamily: monoFontFamily,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 1.2,
              lineHeight: 1,
              color: COLORS.accent,
              whiteSpace: 'nowrap',
            }}
          >
            OLD ROOMS
          </div>
          <div style={{flex: 1, marginTop: 8, minHeight: 0}}>
            <OldRoomsArt />
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, ...riseStyle(staysIn, 10)}}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '10px 18px',
                borderRadius: 999,
                backgroundColor: COLORS.accentSoft,
                border: '1.5px solid rgba(47,91,255,0.34)',
                fontFamily: headingFontFamily,
                fontSize: 30,
                fontWeight: 700,
                lineHeight: 1,
                color: COLORS.accent,
                whiteSpace: 'nowrap',
                transform: `scale(${1 + 0.04 * staysPop})`,
                transformOrigin: 'left center',
              }}
            >
              stays as is
            </span>
          </div>
        </div>

        {/* right tile — new wing (green, protector role) */}
        <div
          style={{
            position: 'absolute',
            left: 421,
            top: 18,
            width: 383,
            height: 400,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#F0FBF5',
            border: '2px solid rgba(24,180,107,0.34)',
            padding: '18px 18px 18px',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            ...riseStyle(newIn, 18),
          }}
        >
          <div
            style={{
              fontFamily: monoFontFamily,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 1.2,
              lineHeight: 1,
              color: '#0E8A54',
              whiteSpace: 'nowrap',
            }}
          >
            NEW WING
          </div>
          <div style={{flex: 1, marginTop: 8, minHeight: 0}}>
            <NewWingArt />
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, ...riseStyle(builtIn, 10)}}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 18px',
                borderRadius: 999,
                backgroundColor: COLORS.passSoft,
                border: '1.5px solid rgba(24,180,107,0.40)',
                fontFamily: headingFontFamily,
                fontSize: 30,
                fontWeight: 700,
                lineHeight: 1,
                color: '#0E8A54',
                whiteSpace: 'nowrap',
                transform: `scale(${1 + 0.04 * builtPop})`,
                transformOrigin: 'left center',
              }}
            >
              <Check size={26} weight="bold" color="#0E8A54" />
              built to code
            </span>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
