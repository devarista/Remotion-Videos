import type {FC} from 'react';
import {ShieldCheck, Skull, ChatCircle} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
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
 * CLOSING — "What do you think? Who should get the powerful AI first?"
 * Heading pops on "think?", then two open debate doors: ATTACKERS FIRST? (red,
 * skull) on "Who should get", DEFENDERS FIRST? (green, shield) on "powerful AI
 * first". No verdict pill; both doors stay open.
 */
export const ClosingScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cWhat = cue('closing', 0); // "What"
  const cDo = cue('closing', 1); // "do"
  const cYou = cue('closing', 2); // "you"
  const cThink = cue('closing', 3); // "think?"
  const cWho = cue('closing', 4); // "Who"
  const cShould = cue('closing', 5); // "should"
  const cGet = cue('closing', 6); // "get"
  const cPowerful = cue('closing', 8); // "powerful"
  const cAi = cue('closing', 9); // "AI"
  const cFirst = cue('closing', 10); // "first?"

  const shellIn = enterAt(frame, cWhat, 14);
  const headIn = enterAt(frame, cWhat, 12);
  const headPop = springPop(frame, fps, cThink, 11, 235, 0.65);
  const headPulse = hit(frame, cThink, 8, 0.55);
  const doorsIn = enterAt(frame, cThink, 12);
  const attackIn = enterAt(frame, cWho, 11);
  const attackPop = springPop(frame, fps, cShould, 11, 235, 0.65);
  const attackPulse = hit(frame, cGet, 7, 0.55);
  const defendIn = enterAt(frame, cGet, 11);
  const defendPop = springPop(frame, fps, cFirst, 11, 235, 0.65);
  const defendPulse = hit(frame, cFirst, 8, 0.55);

  const buddyHop =
    -5 * hit(frame, cThink + 1, 8, 0.55) -
    5 * hit(frame, cGet + 1, 8, 0.55) -
    5 * hit(frame, cFirst + 1, 8, 0.55);
  const buddyTilt = wiggle(frame, cFirst, 6, 8, 0.85);

  return (
    <Layout beatIndex={6}>
      <SceneCard
        title="your call"
        reveal={[
          {at: cWhat, bottom: 130},
          {at: cThink, bottom: 500},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* heading */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            opacity: headIn,
            transform: `translateY(${(1 - headIn) * 12}px)`,
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <ChatCircle size={30} weight="fill" color={COLORS.accent} />
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 56,
                fontWeight: 700,
                letterSpacing: '-0.035em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
                transform: `scale(${(0.95 + 0.05 * headPop) * (1 + 0.02 * headPulse)})`,
                transformOrigin: 'center center',
              }}
            >
              What do you think?
            </span>
          </span>
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 1.4,
              color: COLORS.accent,
              lineHeight: 1,
              whiteSpace: 'nowrap',
              opacity: enterAt(frame, cWho, 8),
            }}
          >
            WHO GETS POWERFUL AI FIRST?
          </span>
        </div>

        {/* two doors */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 150,
            width: 782,
            height: 330,
            display: 'flex',
            gap: 16,
            opacity: doorsIn,
            transform: `translateY(${(1 - doorsIn) * 12}px)`,
          }}
        >
          {/* attackers door */}
          <div
            style={{
              flex: 1,
              height: 330,
              boxSizing: 'border-box',
              borderRadius: 26,
              backgroundColor: COLORS.errorSoft,
              border: '2px solid rgba(239,68,68,0.40)',
              padding: '18px 16px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              opacity: attackIn,
              transform: `translateY(${(1 - attackIn) * 12}px) scale(${
                (0.95 + 0.05 * attackPop) * (1 + 0.02 * attackPulse)
              })`,
              transformOrigin: 'center center',
            }}
          >
            <span
              style={{
                width: 96,
                height: 96,
                borderRadius: 26,
                backgroundColor: COLORS.error,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${0.88 + 0.12 * attackPop})`,
                transformOrigin: 'center center',
              }}
            >
              <Skull size={54} weight="fill" color="#FFFFFF" />
            </span>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 40,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1,
                color: '#D92D2D',
                whiteSpace: 'nowrap',
              }}
            >
              ATTACKERS
            </span>
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                color: '#D92D2D',
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              first?
            </span>
          </div>

          {/* defenders door */}
          <div
            style={{
              flex: 1,
              height: 330,
              boxSizing: 'border-box',
              borderRadius: 26,
              backgroundColor: COLORS.passSoft,
              border: '2px solid rgba(24,180,107,0.40)',
              padding: '18px 16px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              opacity: defendIn,
              transform: `translateY(${(1 - defendIn) * 12}px) scale(${
                (0.95 + 0.05 * defendPop) * (1 + 0.02 * defendPulse)
              })`,
              transformOrigin: 'center center',
            }}
          >
            <span
              style={{
                width: 96,
                height: 96,
                borderRadius: 26,
                backgroundColor: COLORS.pass,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${0.88 + 0.12 * defendPop})`,
                transformOrigin: 'center center',
              }}
            >
              <ShieldCheck size={54} weight="fill" color="#FFFFFF" />
            </span>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 40,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1,
                color: '#0E8A54',
                whiteSpace: 'nowrap',
              }}
            >
              DEFENDERS
            </span>
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                color: '#0E8A54',
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              first?
            </span>
          </div>
        </div>

        {/* centered VS pill bridging the two doors */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 150 + 165 - 30,
            transform: `translate(-50%, 0) scale(${0.9 + 0.1 * enterAt(frame, cThink, 12)})`,
            width: 76,
            height: 60,
            borderRadius: 999,
            backgroundColor: '#1e293b',
            border: '2px solid #3b82f6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: enterAt(frame, cThink, 12),
            zIndex: 5,
          }}
        >
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            VS
          </span>
        </div>
      </SceneCard>
    </Layout>
  );
};
