import type {FC} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {enterAt} from '../../../../src/shared/motion';
import {BEATS} from '../constants';
import {cue} from '../cues';
import {CAMERA_WRAP, CORAL, EMBER, MUTED, PAPER, STAGE_LEFT, STAGE_W, lin} from './anim';

const TRACK_X = 184;
const TRACK_W = 618;
const PKT_W = 86;
const PKT_H = 52;
const GATE = 64;
const TRACK_Y = 96; // vertical centre of the lane track
const LANE_H = 232;

/** Packet / gate centre x for progress p (0..1). SAME formula for packets and gates. */
const centerAt = (p: number): number => TRACK_X + PKT_W / 2 + p * (TRACK_W - PKT_W);

interface GateDef {
  offset: number; // frames after cRust at which the packet centre hits the gate centre
  idx: number;
}

interface LaneProps {
  frame: number;
  top: number;
  icon: 'c' | 'rust';
  label: string;
  color: string;
  p: number;
  pktIn: number;
  phrase: string;
  phraseAt: number;
  gates?: GateDef[];
  cRust?: number;
  gateIn?: number;
  travelDur?: number;
}

const Lane: FC<LaneProps> = ({
  frame,
  top,
  icon,
  label,
  color,
  p,
  pktIn,
  phrase,
  phraseAt,
  gates = [],
  cRust = 0,
  gateIn = 0,
  travelDur = 1,
}) => {
  const center = centerAt(p);
  const pktTop = TRACK_Y - PKT_H / 2;
  const crawl = -((frame * 2.8) % 32);
  const phraseIn = enterAt(frame, phraseAt, 12);
  return (
    <div style={{position: 'absolute', left: 0, top, width: STAGE_W, height: LANE_H}}>
      {/* lane head — 72px product mark + label */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: TRACK_Y - 40,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <DevIcon name={icon} size={72} />
        <span style={{fontFamily: monoFontFamily, fontWeight: 700, fontSize: 32, letterSpacing: 2, color}}>{label}</span>
      </div>

      {/* track — linear dashed crawl (idle life) */}
      <div
        style={{
          position: 'absolute',
          left: TRACK_X,
          top: TRACK_Y - 5,
          width: TRACK_W,
          height: 10,
          borderRadius: 5,
          background: `repeating-linear-gradient(90deg, #3A3A40 0 20px, #242428 20px 32px)`,
          backgroundPositionX: crawl,
        }}
      />
      {/* message trail — grows with the same linear p */}
      <div
        style={{
          position: 'absolute',
          left: TRACK_X,
          top: TRACK_Y - 3,
          width: Math.max(0, center - TRACK_X),
          height: 6,
          borderRadius: 3,
          backgroundColor: color,
          opacity: 0.42 * pktIn,
        }}
      />

      {/* check-gates — hidden until the Rust lane starts (frame < cRust -> not rendered) */}
      {gates.map((g) => {
        if (frame < cRust) {
          return null;
        }
        const gx = centerAt(g.offset / travelDur); // centre = centreAt at the exact travel frame
        const flipFrame = cRust + g.offset;
        // Flip strictly by the shared centre formula: packet centre reaches gate centre.
        const flipped = centerAt(p) >= gx - 1e-6;
        const pop = flipped ? 1 - lin(frame, flipFrame, 4) : 0;
        const lockPulse = flipped ? 1 : 0.55 + 0.45 * Math.sin(frame / 5 + g.idx);
        return (
          <div
            key={g.idx}
            style={{
              position: 'absolute',
              left: gx - GATE / 2,
              top: TRACK_Y - GATE / 2,
              width: GATE,
              height: GATE,
              zIndex: 3,
              borderRadius: 15,
              border: `3px solid ${flipped ? EMBER : '#4A4A52'}`,
              backgroundColor: flipped ? 'rgba(255,138,61,0.18)' : '#1E1E1E',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxSizing: 'border-box',
              opacity: gateIn,
              transform: `scale(${1 + 0.18 * pop})`,
              boxShadow: flipped ? `0 0 ${12 + 12 * pop}px rgba(255,138,61,0.45)` : 'none',
            }}
          >
            {flipped ? (
              <svg width={34} height={34} viewBox="0 0 20 20">
                <polyline
                  points="3.5,10.5 8,15 16.5,5.5"
                  fill="none"
                  stroke={EMBER}
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <span
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: 5,
                  backgroundColor: '#6A6A72',
                  opacity: lockPulse,
                }}
              />
            )}
          </div>
        );
      })}

      {/* packet — linear travel via p */}
      <div
        style={{
          position: 'absolute',
          left: center - PKT_W / 2,
          top: pktTop,
          width: PKT_W,
          height: PKT_H,
          zIndex: 2,
          borderRadius: 12,
          backgroundColor: color,
          border: '2.5px solid #121212',
          boxSizing: 'border-box',
          opacity: pktIn,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 6,
          padding: '0 14px',
          boxShadow: `0 0 20px ${color}55`,
        }}
      >
        <span style={{height: 6, borderRadius: 3, backgroundColor: '#121212', opacity: 0.72, width: '100%'}} />
        <span style={{height: 6, borderRadius: 3, backgroundColor: '#121212', opacity: 0.72, width: '64%'}} />
      </div>

      {/* lane phrase */}
      <div
        style={{
          position: 'absolute',
          left: TRACK_X,
          top: TRACK_Y + 50,
          fontFamily: monoFontFamily,
          fontWeight: 700,
          fontSize: 24,
          letterSpacing: 2.5,
          color,
          opacity: phraseIn,
          transform: `translateY(${(1 - phraseIn) * 8}px)`,
          whiteSpace: 'nowrap',
        }}
      >
        {phrase}
      </div>
    </div>
  );
};

/**
 * DELAY 1 — two full-width lanes, unfair-fight reframe (full-frame, no card),
 * fills pre-zoom y488..~1264: two tall 232px lanes (488..968) then the narrow
 * verdict stack (tag 543w, footer, 2-line recap <=570 wide) below y1000.
 * TTS cues (words_raw, beat-local): Because 2 · same 37 · C 72 · fast 123 ·
 * Rust 150 · safely 181.
 * - C packet travels LINEARLY 72 -> fast+12 = 135 (still moving during "fast" 123-136).
 * - Rust packet travels LINEARLY 150 -> safely+10 = 191 (still moving during "safely" 181-194).
 * - Check-gates are hidden until the Rust lane starts (not rendered before f150);
 *   each gate sits at centerAt(offset / travelDur) so it flips on the exact frame
 *   the packet centre (same centre formula) reaches it: f157, f166, f175, f183.
 * - Product marks at lane heads are 72px. The reframe tag keys on TTS token 7
 *   ("same", f37 — the revised narration replaced the old "job" word).
 */
export const Delay1Scene: FC = () => {
  const frame = useCurrentFrame();
  const beatDuration = BEATS[1].durationInFrames;
  const cStart = cue('delay1', 0); // 2
  const cSame = cue('delay1', 7); // 37 ("same"; old "job" slot)
  const cC = cue('delay1', 10); // 72
  const cFast = cue('delay1', 17); // 123
  const cRust = cue('delay1', 18); // 150
  const cSafely = cue('delay1', 24); // 181

  const cameraScale = 1.02 + 0.05 * lin(frame, 0, beatDuration);
  const cameraBlur = 10 * (1 - enterAt(frame, 0, 10));

  const lanesIn = enterAt(frame, cStart, 14);
  const tagIn = enterAt(frame, cSame, 10);
  const tagPulse = 0.8 + 0.2 * Math.sin(frame / 7);

  const cEnd = cFast + 12; // 135 — still moving through "fast"
  const rEnd = cSafely + 10; // 191 — still moving through "safely"
  const pC = lin(frame, cC, cEnd - cC);
  const pR = lin(frame, cRust, rEnd - cRust);
  const travelDur = rEnd - cRust; // 41
  const pktCIn = enterAt(frame, cC - 2, 6);
  const pktRIn = enterAt(frame, cRust - 2, 6);
  const gateIn = enterAt(frame, cRust, 8); // gates appear only once Rust lane starts

  const gates: GateDef[] = [7, 16, 25, 33].map((offset, idx) => ({offset, idx}));

  return (
    <AbsoluteFill style={{backgroundColor: 'transparent'}}>
      <div
        style={{
          ...CAMERA_WRAP,
          transform: `scale(${cameraScale})`,
          filter: `blur(${cameraBlur}px)`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: STAGE_LEFT,
            top: 488,
            width: STAGE_W,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* two full-width lanes — 488..968 (full-width strata end <= y980) */}
          <div style={{position: 'relative', width: STAGE_W, height: 480, opacity: lanesIn, flexShrink: 0}}>
            <Lane
              frame={frame}
              top={0}
              icon="c"
              label="C"
              color={CORAL}
              p={pC}
              pktIn={pktCIn}
              phrase="FAST · NO CHECKS"
              phraseAt={cFast}
            />
            <Lane
              frame={frame}
              top={248}
              icon="rust"
              label="RUST"
              color={EMBER}
              p={pR}
              pktIn={pktRIn}
              phrase="SAFE · EVERY MESSAGE CHECKED"
              phraseAt={cSafely}
              gates={gates}
              cRust={cRust}
              gateIn={gateIn}
              travelDur={travelDur}
            />
          </div>

          {/* narrow verdict stack below y1000 (all <=570 wide, centred in stage) */}
          <div
            style={{
              marginTop: 44,
              height: 92,
              padding: '0 30px',
              display: 'flex',
              alignItems: 'center',
              borderRadius: 14,
              border: `3px solid ${EMBER}`,
              backgroundColor: 'rgba(255,138,61,0.08)',
              fontFamily: headingFontFamily,
              fontWeight: 800,
              fontSize: 44,
              letterSpacing: 3,
              color: EMBER,
              opacity: tagIn,
              transform: `translateY(${(1 - tagIn) * 10}px)`,
              boxShadow: `0 0 ${14 + 12 * tagPulse}px rgba(255,138,61,0.18)`,
              boxSizing: 'border-box',
              whiteSpace: 'nowrap',
            }}
          >
            NOT A FAIR FIGHT
          </div>

          <div
            style={{
              marginTop: 34,
              fontFamily: monoFontFamily,
              fontWeight: 600,
              fontSize: 22,
              letterSpacing: 2.5,
              color: MUTED,
              opacity: enterAt(frame, cSafely, 12),
              whiteSpace: 'nowrap',
            }}
          >
            SAME KERNEL · DIFFERENT THINGS
          </div>

          <div
            style={{
              marginTop: 34,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 10,
              fontFamily: monoFontFamily,
              fontWeight: 700,
              fontSize: 21,
              letterSpacing: 1.5,
            }}
          >
            <span style={{color: CORAL, opacity: enterAt(frame, cFast, 12), lineHeight: '30px'}}>
              C: BUILT TO MOVE MESSAGES FAST
            </span>
            <span style={{color: EMBER, opacity: enterAt(frame, cSafely, 12), lineHeight: '30px'}}>
              RUST: WRITTEN TO MOVE THEM SAFELY
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
