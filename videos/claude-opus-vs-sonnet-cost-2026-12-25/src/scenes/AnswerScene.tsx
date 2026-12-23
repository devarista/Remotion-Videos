import type {FC} from 'react';
import {Armchair, Check} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {IconBadge} from '../../../../src/shared/components/IconBadge';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  enterAt,
  hit,
  riseStyle,
  springPop,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

/**
 * ANSWER — "Six points of intelligence. Double the price. Like paying first
 * class for a seat that lands at the same time."
 * Formula chips (6 POINTS / 2× PRICE) then the first-class vs economy seat
 * analogy; both seats land on time on "same".
 */
export const AnswerScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cSix = cue('answer', 0);
  const cDouble = cue('answer', 4);
  const cLike = cue('answer', 7);
  const cFirst = cue('answer', 9);
  const cSeat = cue('answer', 13);
  const cSame = cue('answer', 18);
  const cTime = cue('answer', 19);

  const shellIn = enterAt(frame, cSix, 14);
  const sixPop = springPop(frame, fps, cSix, 12, 230, 0.6);
  const doublePop = springPop(frame, fps, cDouble, 12, 230, 0.6);
  const doubleGlow = hit(frame, cDouble, 7, 0.55);
  const tile1In = enterAt(frame, cLike, 12);
  const tile1Pop = springPop(frame, fps, cFirst, 12, 220, 0.6);
  const tile2In = enterAt(frame, cSeat, 12);
  const tile2Pop = springPop(frame, fps, cSeat, 12, 220, 0.6);
  const landPop = springPop(frame, fps, cSame, 12, 230, 0.6);
  const stripIn = enterAt(frame, cTime, 12);

  const buddyHop =
    -4 * hit(frame, cDouble + 2, 8, 0.55) - 6 * hit(frame, cSame + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cFirst, 5, 8, 0.85) + wiggle(frame, cSame, 6, 8, 0.85);

  const chipBase: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    height: 64,
    padding: '0 26px',
    borderRadius: 999,
    fontFamily: headingFontFamily,
    fontSize: 31,
    fontWeight: 700,
    lineHeight: 1,
    whiteSpace: 'nowrap',
  };

  const seatTile = (
    title: string,
    price: string,
    red: boolean,
    enter: number,
    pop: number,
  ): React.ReactNode => (
    <div
      style={{
        width: 384,
        height: 296,
        borderRadius: 26,
        backgroundColor: red ? '#FFF1EB' : COLORS.accentSoft,
        border: `2px solid ${red ? 'rgba(232,69,28,0.32)' : 'rgba(47,91,255,0.26)'}`,
        boxSizing: 'border-box',
        padding: '20px 22px',
        opacity: enter,
        transform: `translateY(${(1 - enter) * 20}px) scale(${0.94 + 0.06 * pop})`,
        overflow: 'hidden',
      }}
    >
      <Armchair
        size={118}
        weight="fill"
        color={red ? 'rgba(232,69,28,0.16)' : 'rgba(47,91,255,0.14)'}
        style={{position: 'absolute', right: 14, bottom: 10, transform: 'rotate(-4deg)'}}
      />
      <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
        <IconBadge icon={Armchair} tone={red ? 'error' : 'softAccent'} size={54} />
        <span
          style={{
            fontFamily: monoFontFamily,
            fontSize: 27,
            fontWeight: 700,
            letterSpacing: 1.4,
            color: COLORS.ink,
            whiteSpace: 'nowrap',
          }}
        >
          {title}
        </span>
      </div>
      <div
        style={{
          marginTop: 16,
          fontFamily: headingFontFamily,
          fontSize: 88,
          fontWeight: 700,
          letterSpacing: '-0.035em',
          lineHeight: 1,
          color: red ? COLORS.rust : COLORS.accent,
          whiteSpace: 'nowrap',
        }}
      >
        {price}
      </div>
      <div
        style={{
          marginTop: 8,
          fontFamily: monoFontFamily,
          fontSize: 23,
          fontWeight: 600,
          color: COLORS.secondary,
        }}
      >
        {red ? 'the premium seat' : 'the standard seat'}
      </div>
      {frame >= cSame ? (
        <span
          style={{
            marginTop: 16,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            height: 48,
            padding: '0 18px',
            borderRadius: 999,
            backgroundColor: COLORS.passSoft,
            border: '2px solid rgba(24,180,107,0.40)',
            color: '#0E8A54',
            fontFamily: headingFontFamily,
            fontSize: 26,
            fontWeight: 700,
            lineHeight: 1,
            opacity: Math.min(1, landPop * 2.4),
            transform: `scale(${0.8 + 0.2 * landPop})`,
          }}
        >
          <Check size={24} weight="bold" color={COLORS.pass} />
          lands on time
        </span>
      ) : null}
    </div>
  );

  return (
    <Layout beatIndex={4}>
      <SceneCard
        title="first class math"
        reveal={[
          {at: cSix, bottom: 96},
          {at: cLike, bottom: 430},
          {at: cSame, bottom: 540},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* Formula chips */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 20,
            width: 786,
            height: 68,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
          }}
        >
          <span
            style={{
              ...chipBase,
              backgroundColor: '#FFF1EB',
              border: '2px solid rgba(232,69,28,0.35)',
              color: COLORS.rust,
              opacity: frame >= cSix ? Math.min(1, sixPop * 2.4) : 0,
              transform: `scale(${0.8 + 0.2 * sixPop})`,
            }}
          >
            6 POINTS
          </span>
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 34,
              fontWeight: 700,
              color: COLORS.secondary,
              opacity: frame >= cDouble ? 1 : 0.35,
            }}
          >
            ·
          </span>
          <span
            style={{
              ...chipBase,
              backgroundColor: COLORS.errorSoft,
              border: '2px solid rgba(239,68,68,0.45)',
              color: '#D92D2D',
              opacity: frame >= cDouble ? Math.min(1, doublePop * 2.4) : 0,
              transform: `scale(${0.8 + 0.2 * doublePop})`,
              boxShadow: `0 0 ${14 * doubleGlow}px rgba(239,68,68,${0.35 * doubleGlow})`,
            }}
          >
            2× PRICE
          </span>
        </div>

        {/* Seat tiles */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 112,
            width: 786,
            height: 296,
            display: 'flex',
            gap: 18,
          }}
        >
          {seatTile('FIRST CLASS', '$4', true, tile1In, tile1Pop)}
          {frame >= cSeat ? seatTile('ECONOMY', '$2', false, tile2In, tile2Pop) : <div style={{width: 384, height: 296}} />}
        </div>

        {/* Bottom strip on "time" */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 432,
            width: 786,
            height: 64,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            ...riseStyle(stripIn, 14),
          }}
        >
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 36,
              fontWeight: 700,
              color: COLORS.ink,
              whiteSpace: 'nowrap',
            }}
          >
            Same arrival. <span style={{color: '#D92D2D'}}>Different price.</span>
          </span>
        </div>
      </SceneCard>
    </Layout>
  );
};
