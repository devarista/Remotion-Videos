import type {FC} from 'react';
import {Check, X} from '@phosphor-icons/react';
import {useCurrentFrame} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {countUp, easeProgress, enterAt, fmtInt, hit, riseStyle} from '../../../../src/shared/motion';
import {cue} from '../cues';

/**
 * DELAY 2 — "Firecracker skips BIOS boot, PCI, USB, graphics and sound
 * emulation, yet starts 150 microVMs per second per host."
 * Window `no fake pc hardware`: five device chips struck through one by
 * one on their word cues (BIOS 2, PCI 4, USB 5, graphics→GPU 6, sound→
 * SOUND 8); orange `150 / host` counter lands on "150" (12). Red strikes
 * = removed legacy (negative); rust = hero rate. No WrongStamp.
 */
const CHIPS = [
  {label: 'BIOS', word: 2},
  {label: 'PCI', word: 4},
  {label: 'USB', word: 5},
  {label: 'GPU', word: 6},
  {label: 'SOUND', word: 8},
] as const;

export const Delay2Scene: FC = () => {
  const frame = useCurrentFrame();

  const cFire = cue('delay2', 0);
  const cEmul = cue('delay2', 9);
  const cYet = cue('delay2', 10);
  const c150 = cue('delay2', 12);
  const cHost = cue('delay2', 17);

  const shellIn = enterAt(frame, cFire, 14);
  const headIn = enterAt(frame, cFire, 12);
  const rateIn = enterAt(frame, cYet, 12);
  const count150 = countUp(frame, c150, 20, 150);
  const footIn = enterAt(frame, cHost, 10);

  const buddyHop = -7 * hit(frame, c150 + 1, 8, 0.55);

  return (
    <Layout beatIndex={2}>
      <SceneCard
        title="no fake pc hardware"
        reveal={[
          {at: cFire, bottom: 100},
          {at: cFire, bottom: 330},
          {at: cEmul, bottom: 430},
          {at: cYet, bottom: 570},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
      >
        {/* 1 — header */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 82,
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            ...riseStyle(headIn, 14),
          }}
        >
          <div
            style={{
              fontFamily: headingFontFamily,
              fontSize: 42,
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1,
              color: COLORS.ink,
              whiteSpace: 'nowrap',
            }}
          >
            Firecracker skips the fake PC
          </div>
        </div>

        {/* 2 — struck device chips */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 114,
            width: 782,
            height: 216,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '20px 24px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              fontFamily: monoFontFamily,
              fontSize: 23,
              fontWeight: 700,
              letterSpacing: 1.2,
              color: COLORS.secondary,
              lineHeight: 1,
            }}
          >
            NOT EMULATED
          </div>
          <div style={{marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: 14}}>
            {CHIPS.map((chip) => {
              const at = cue('delay2', chip.word);
              const p = enterAt(frame, at, 10);
              const strike = easeProgress(frame, at + 3, 12);
              const pop = hit(frame, at + 1, 8, 0.55);
              return (
                <span
                  key={chip.label}
                  style={{
                    position: 'relative',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '12px 18px',
                    borderRadius: 999,
                    backgroundColor: COLORS.errorSoft,
                    border: '1.5px solid rgba(239,68,68,0.40)',
                    fontFamily: headingFontFamily,
                    fontSize: 29,
                    fontWeight: 700,
                    letterSpacing: '0.01em',
                    lineHeight: 1,
                    color: COLORS.error,
                    whiteSpace: 'nowrap',
                    opacity: p,
                    transform: `translateY(${(1 - p) * 10}px) scale(${1 + 0.03 * pop})`,
                    overflow: 'hidden',
                  }}
                >
                  <X size={24} weight="bold" color={COLORS.error} />
                  {chip.label}
                  <span
                    style={{
                      position: 'absolute',
                      left: 10,
                      right: 10,
                      top: '52%',
                      height: 4,
                      borderRadius: 2,
                      backgroundColor: COLORS.error,
                      transform: `scaleX(${strike})`,
                      transformOrigin: 'left center',
                    }}
                  />
                </span>
              );
            })}
          </div>
          <div
            style={{
              marginTop: 16,
              fontFamily: headingFontFamily,
              fontSize: 27,
              fontWeight: 600,
              lineHeight: 1.05,
              color: COLORS.secondary,
              whiteSpace: 'nowrap',
              ...riseStyle(enterAt(frame, cEmul, 11), 8),
            }}
          >
            boots Linux directly instead
          </div>
        </div>

        {/* 3 — orange rate stat */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 344,
            width: 782,
            height: 226,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FFF1EB',
            border: '2px solid rgba(232,69,28,0.30)',
            padding: '18px 24px',
            overflow: 'hidden',
            ...riseStyle(rateIn, 16),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 1.2,
                lineHeight: 1,
                color: COLORS.rust,
              }}
            >
              START RATE PER HOST
            </div>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '7px 14px',
                borderRadius: 999,
                backgroundColor: COLORS.passSoft,
                border: '1.5px solid rgba(24,180,107,0.40)',
                fontFamily: headingFontFamily,
                fontSize: 24,
                fontWeight: 700,
                lineHeight: 1,
                color: '#0E8A54',
                whiteSpace: 'nowrap',
              }}
            >
              <Check size={22} weight="bold" color="#0E8A54" />
              KVM speed
            </span>
          </div>
          <div
            style={{
              marginTop: 10,
              display: 'flex',
              alignItems: 'baseline',
              gap: 14,
            }}
          >
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 104,
                fontWeight: 700,
                letterSpacing: '-0.05em',
                lineHeight: 0.95,
                color: COLORS.rust,
                whiteSpace: 'nowrap',
              }}
            >
              {fmtInt(count150)}
            </span>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 34,
                fontWeight: 700,
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              microVMs / sec
            </span>
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: headingFontFamily,
              fontSize: 27,
              fontWeight: 600,
              lineHeight: 1.05,
              color: COLORS.secondary,
              whiteSpace: 'nowrap',
              ...riseStyle(footIn, 8),
            }}
          >
            per host, on KVM
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
