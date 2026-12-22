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
 * Window `old rooms + new wing — mapped`: stacked rows so the card grows on
 * each sentence with no reserved empty space. Row 1 (old rooms, blue art from
 * Delay 1) enters on "The" with the blue `kept + patched` chip on "kept";
 * Row 2 (new wing, green art from Delay 1) enters on the second "The" with
 * the green `built to code` chip on "systems" and crab wiggle on "Rust".
 * Language marks are DevIcon C and Ferris, no plain-text language names.
 */
export const AnswerScene: FC = () => {
  const frame = useCurrentFrame();

  const cThe = cue('answer', 0);
  const cKept = cue('answer', 9);
  const cPatched = cue('answer', 11);
  const cThe2 = cue('answer', 12);
  const cSystems = cue('answer', 17);
  const cCode = cue('answer', 18);
  const cRust = cue('answer', 20);

  const shellIn = enterAt(frame, cThe, 14);
  const row1In = enterAt(frame, cThe, 13);
  const chip1In = enterAt(frame, cKept, 11);
  const chip1Pop = hit(frame, cPatched + 1, 8, 0.55);
  const row2In = enterAt(frame, cThe2, 13);
  const chip2In = enterAt(frame, cSystems, 11);
  const chip2Pop = hit(frame, cCode + 1, 8, 0.55);
  const crabWiggle = wiggle(frame, cRust, 9, 7, 0.85);

  const buddyHop =
    -6 * hit(frame, cKept + 1, 8, 0.55) - 6 * hit(frame, cRust + 1, 8, 0.55);

  return (
    <Layout beatIndex={4}>
      <SceneCard
        title="old rooms + new wing — mapped"
        reveal={[
          {at: cThe, bottom: 232},
          {at: cThe2, bottom: 446},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
      >
        {/* 1 — old rooms row */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 214,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#F4F7FF',
            border: '2px solid rgba(47,91,255,0.30)',
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            overflow: 'hidden',
            ...riseStyle(row1In, 16),
          }}
        >
          <div style={{width: 240, height: 178, flexShrink: 0, overflow: 'hidden'}}>
            <OldRoomsArt />
          </div>
          <div style={{minWidth: 0, flex: 1}}>
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 23,
                fontWeight: 700,
                letterSpacing: 1.2,
                lineHeight: 1,
                color: COLORS.accent,
                whiteSpace: 'nowrap',
              }}
            >
              OLD ROOMS
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: headingFontFamily,
                fontSize: 40,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1.05,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              existing code
            </div>
            <div
              style={{
                marginTop: 14,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                ...riseStyle(chip1In, 10),
              }}
            >
              <DevIcon name="c" size={46} />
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
        </div>

        {/* 2 — new wing row */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 232,
            width: 782,
            height: 214,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#F0FBF5',
            border: '2px solid rgba(24,180,107,0.34)',
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            overflow: 'hidden',
            ...riseStyle(row2In, 16),
          }}
        >
          <div style={{width: 240, height: 178, flexShrink: 0, overflow: 'hidden'}}>
            <NewWingArt />
          </div>
          <div style={{minWidth: 0, flex: 1}}>
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 23,
                fontWeight: 700,
                letterSpacing: 1.2,
                lineHeight: 1,
                color: '#0E8A54',
                whiteSpace: 'nowrap',
              }}
            >
              NEW WING
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: headingFontFamily,
                fontSize: 40,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1.05,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              new systems code
            </div>
            <div
              style={{
                marginTop: 14,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                ...riseStyle(chip2In, 10),
              }}
            >
              <div
                style={{
                  display: 'flex',
                  transform: `rotate(${crabWiggle}deg)`,
                  transformOrigin: 'center center',
                }}
              >
                <DevIcon name="rust" size={46} />
              </div>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  padding: '10px 17px',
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
                built to code
              </span>
            </div>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
