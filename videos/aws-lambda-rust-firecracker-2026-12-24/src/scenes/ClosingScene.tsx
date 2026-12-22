import type {FC} from 'react';
import {Lightning} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily} from '../../../../src/shared/fonts';
import {enterAt, hit, springPop} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {DeskRunnerArt, RoomBuilderArt} from '../illustrations';

/**
 * CLOSING — "What do you think? Would you trade a fake PC for boots this
 * fast?"
 * Window `your call`: question lands on "What" (0); shrunken fake-PC
 * tiles on "trade" (6); lightning boot tile pops on "for" (10). No
 * verdict pill (House Style) — the question itself is the ending.
 */
export const ClosingScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cWhat = cue('closing', 0);
  const cTrade = cue('closing', 6);
  const cFor = cue('closing', 10);

  const shellIn = enterAt(frame, cWhat, 14);
  const q1In = enterAt(frame, cWhat, 12);
  const q2In = enterAt(frame, cFor, 12);
  const tilesIn = enterAt(frame, cTrade, 12);
  const boltPop = springPop(frame, fps, cFor, 11, 235, 0.65);

  const buddyHop = -6 * hit(frame, cFor + 1, 8, 0.55);

  return (
    <Layout beatIndex={6}>
      <SceneCard
        title="your call"
        reveal={[
          {at: cWhat, bottom: 230},
          {at: cTrade, bottom: 470},
        ]}
        style={{
          opacity: shellIn,
          transform: `translateY(${(1 - shellIn) * 26}px) scale(${0.97 + 0.03 * shellIn})`,
        }}
        buddyHop={buddyHop}
      >
        <div style={{position: 'absolute', left: 22, top: 18, width: 782}}>
          <div
            style={{
              fontFamily: headingFontFamily,
              fontSize: 64,
              fontWeight: 700,
              letterSpacing: '-0.04em',
              lineHeight: 1,
              color: COLORS.ink,
              whiteSpace: 'nowrap',
              opacity: q1In,
              transform: `translateY(${(1 - q1In) * 16}px)`,
            }}
          >
            What do you think?
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: headingFontFamily,
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              lineHeight: 1.08,
              color: COLORS.rust,
              whiteSpace: 'nowrap',
              opacity: q2In,
              transform: `translateY(${(1 - q2In) * 12}px)`,
            }}
          >
            Would you trade a fake PC for boots this fast?
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 250,
            width: 782,
            height: 220,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '18px 22px',
            display: 'flex',
            alignItems: 'center',
            gap: 22,
            overflow: 'hidden',
            opacity: tilesIn,
            transform: `translateY(${(1 - tilesIn) * 16}px)`,
          }}
        >
          <div style={{width: 300, height: 170, flexShrink: 0, opacity: 0.92}}>
            <RoomBuilderArt />
          </div>
          <div style={{width: 300, height: 170, flexShrink: 0, opacity: 0.92}}>
            <DeskRunnerArt />
          </div>
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: 24,
              backgroundColor: COLORS.rust,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              transform: `scale(${0.6 + 0.4 * Math.min(1, boltPop)})`,
              boxShadow: '0 10px 22px rgba(232,69,28,0.28)',
            }}
          >
            <Lightning size={48} weight="fill" color="#FFFFFF" />
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
