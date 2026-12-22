import type {FC} from 'react';
import {ShieldCheck} from '@phosphor-icons/react';
import {useCurrentFrame} from 'remotion';
import {ManimClip} from '../../../../src/shared/components/ManimClip';
import {SceneCard, ToneBadge} from '../../../../src/shared/components/SceneKit';
import {Layout} from '../../../../src/shared/components/Layout';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {enterAt, hit, riseStyle} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {CaveatMark} from '../illustrations';

/**
 * PAYOFF — "Every tenant gets a VM barrier, so thousands of microVMs can
 * pack onto one host. The 5 MiB figure uses a 1 CPU, 128 MiB test VM."
 * Window `thousands per host`: Manim counter clip (`microvm-rate`, 150/s)
 * plays inside the card on "thousands" (7); host wall tiles fill; green
 * VM-barrier badge on "barrier" (5); caveat chip lands on "figure" (18)
 * with the test-VM conditions (protected key line stays clean).
 */
export const PayoffScene: FC = () => {
  const frame = useCurrentFrame();

  const cEvery = cue('payoff', 0);
  const cBarrier = cue('payoff', 5);
  const cThousands = cue('payoff', 7);
  const cHost = cue('payoff', 14);
  const cFigure = cue('payoff', 18);

  const shellIn = enterAt(frame, cEvery, 14);
  const barrierIn = enterAt(frame, cBarrier, 12);
  const clipIn = enterAt(frame, cThousands, 10);
  const caveatIn = enterAt(frame, cFigure, 12);

  const buddyHop = -6 * hit(frame, cHost + 1, 8, 0.55);

  // host wall: deterministic tile grid filling on "thousands"
  const tiles = Array.from({length: 24}, (_, i) => {
    const col = i % 6;
    const row = Math.floor(i / 6);
    return {i, left: 18 + col * 62, top: 14 + row * 44, delay: col * 4 + row * 9};
  });

  return (
    <Layout beatIndex={5}>
      <SceneCard
        title="thousands per host"
        reveal={[
          {at: cEvery, bottom: 150},
          {at: cThousands, bottom: 560},
          {at: cFigure, bottom: 680},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
      >
        {/* 1 — VM barrier row */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 132,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            overflow: 'hidden',
            ...riseStyle(barrierIn, 16),
          }}
        >
          <ToneBadge icon={ShieldCheck} tone="green" size={64} />
          <div style={{minWidth: 0, flex: 1}}>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 36,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1.05,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              a VM barrier per tenant
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 600,
                lineHeight: 1,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
              }}
            >
              thousands pack on one host
            </div>
          </div>
        </div>

        {/* 2 — Manim counter + host wall (spectacle) */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 164,
            width: 782,
            height: 396,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FFFFFF',
            border: `2px solid ${COLORS.cardBorder}`,
            overflow: 'hidden',
            ...riseStyle(clipIn, 16),
          }}
        >
          {/* host wall backdrop tiles */}
          <div style={{position: 'absolute', inset: 0}}>
            {tiles.map((t) => {
              const p = enterAt(frame, cThousands + t.delay, 8);
              return (
                <div
                  key={t.i}
                  style={{
                    position: 'absolute',
                    left: t.left,
                    top: t.top,
                    width: 52,
                    height: 34,
                    borderRadius: 8,
                    backgroundColor: COLORS.passSoft,
                    border: '1.5px solid rgba(24,180,107,0.35)',
                    opacity: p * 0.55,
                    transform: `scale(${0.8 + 0.2 * p})`,
                  }}
                />
              );
            })}
          </div>
          <div style={{position: 'absolute', inset: 0, opacity: clipIn}}>
            <div style={{width: '100%', height: '100%', overflow: 'hidden', position: 'relative'}}>
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: 782,
                  height: 396,
                  transform: 'translate(-50%, -50%) scale(2.6)',
                  transformOrigin: 'center center',
                }}
              >
                <ManimClip clipId="microvm-rate" beat="payoff" startFrame={cThousands} height={396} frameless />
              </div>
            </div>
          </div>
        </div>

        {/* 3 — caveat chip (protected line) */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 574,
            width: 782,
            height: 106,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FFFFFF',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            overflow: 'hidden',
            ...riseStyle(caveatIn, 14),
          }}
        >
          <CaveatMark size={56} />
          <div style={{minWidth: 0, flex: 1}}>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 32,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              5 MiB test conditions
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 600,
                lineHeight: 1,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
              }}
            >
              1 CPU · 128 MiB guest
            </div>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
