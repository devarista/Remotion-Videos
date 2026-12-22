import type {FC} from 'react';
import {Check} from '@phosphor-icons/react';
import {useCurrentFrame} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {enterAt, hit, riseStyle, wiggle} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {NewWingArt, OldRoomsArt} from '../illustrations';

/**
 * ANSWER — "The old rooms are Android's C and C++ code, kept and patched.
 * The new wing is new systems code in Rust."
 * Window `old rooms + new wing — mapped`: the exact Delay 1 tiles return.
 * Left old-rooms tile rises on "The", blue `kept + patched` chip on "kept";
 * right new-wing tile rises on the second "The", green `new systems code`
 * chip (with Ferris crab mark) on "systems"; crab wiggle + buddy hop on
 * "Rust". No red.
 */
export const AnswerScene: FC = () => {
  const frame = useCurrentFrame();

  const cThe = cue('answer', 0);
  const cKept = cue('answer', 9);
  const cPatched = cue('answer', 11);
  const cThe2 = cue('answer', 12);
  const cSystems = cue('answer', 17);
  const cPush = cue('answer', 16);
  const cRust = cue('answer', 20);

  const shellIn = enterAt(frame, cThe, 14);
  const oldIn = enterAt(frame, cThe, 13);
  const chip1In = enterAt(frame, cKept, 11);
  const chip1Pop = hit(frame, cPatched + 1, 8, 0.55);
  const newIn = enterAt(frame, cThe2, 13);
  const chip2In = enterAt(frame, cSystems, 11);
  const chip2Pop = hit(frame, cSystems + 1, 8, 0.55);
  const crabWiggle = wiggle(frame, cRust, 8, 7, 0.85);
  const crabIn = enterAt(frame, cPush, 10);

  const buddyHop =
    -6 * hit(frame, cKept + 1, 8, 0.55) - 6 * hit(frame, cRust + 1, 8, 0.55);

  return (
    <Layout beatIndex={4}>
      <SceneCard
        title="old rooms + new wing — mapped"
        reveal={[{at: cThe, bottom: 448}]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
      >
        {/* left tile — old rooms = existing code */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 383,
            height: 430,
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
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              ...riseStyle(chip1In, 10),
            }}
          >
            <DevIcon name="c" size={44} />
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '10px 17px',
                borderRadius: 999,
                backgroundColor: COLORS.accentSoft,
                border: '1.5px solid rgba(47,91,255,0.34)',
                fontFamily: headingFontFamily,
                fontSize: 29,
                fontWeight: 700,
                lineHeight: 1,
                color: COLORS.accent,
                whiteSpace: 'nowrap',
                transform: `scale(${1 + 0.04 * chip1Pop})`,
                transformOrigin: 'left center',
              }}
            >
              kept + patched
            </span>
          </div>
        </div>

        {/* right tile — new wing = new systems code */}
        <div
          style={{
            position: 'absolute',
            left: 421,
            top: 18,
            width: 383,
            height: 430,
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
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              ...riseStyle(chip2In, 10),
            }}
          >
            <div
              style={{
                opacity: crabIn,
                transform: `rotate(${crabWiggle}deg)`,
                transformOrigin: 'center center',
                display: 'flex',
              }}
            >
              <DevIcon name="rust" size={44} />
            </div>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                padding: '10px 16px',
                borderRadius: 999,
                backgroundColor: COLORS.passSoft,
                border: '1.5px solid rgba(24,180,107,0.40)',
                fontFamily: headingFontFamily,
                fontSize: 29,
                fontWeight: 700,
                lineHeight: 1,
                color: '#0E8A54',
                whiteSpace: 'nowrap',
                transform: `scale(${1 + 0.04 * chip2Pop})`,
                transformOrigin: 'left center',
              }}
            >
              <Check size={24} weight="bold" color="#0E8A54" />
              new systems code
            </span>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
