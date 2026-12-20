import type {FC} from 'react';
import {useCurrentFrame} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {DoodleCircle} from '../../../../src/shared/components/Doodle';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {easeProgress, enterAt, hit, riseStyle, wiggle} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {RefereeGlyph, RulebookGlyph} from '../illustrations';

/**
 * CLOSING — "What do you think? Who checks the rulebook?"
 * Kicker row enters on "What do you think?"; the blue question tile enters on
 * "Who checks the rulebook?" with the referee + rulebook pair, and a blue
 * DoodleCircle draws around "the rulebook?" on "rulebook". No verdict pill.
 */
export const ClosingScene: FC = () => {
  const frame = useCurrentFrame();

  const cWhat = cue('closing', 0); // "What"
  const cWho = cue('closing', 4); // "Who"
  const cRulebook = cue('closing', 7); // "rulebook"

  const shellIn = enterAt(frame, cWhat, 14);
  const kickerIn = enterAt(frame, cWhat, 12);
  const tileIn = enterAt(frame, cWho, 12);
  const circleP = easeProgress(frame, cRulebook, 18);

  const buddyHop = -5 * hit(frame, cWho + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cRulebook, 6, 8, 0.85);

  return (
    <Layout beatIndex={6}>
      <SceneCard
        title="what do you think?"
        reveal={[
          {at: cWhat, bottom: 94},
          {at: cWho, bottom: 306},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* kicker */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 76,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            ...riseStyle(kickerIn, 12),
          }}
        >
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: 4,
              backgroundColor: COLORS.accent,
              display: 'inline-block',
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: 2.2,
              color: COLORS.accent,
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            WHAT DO YOU THINK?
          </span>
        </div>

        {/* blue question tile with referee + rulebook pair */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 110,
            width: 782,
            height: 196,
            boxSizing: 'border-box',
            borderRadius: 26,
            backgroundColor: '#F4F7FF',
            border: '2px solid rgba(47,91,255,0.32)',
            ...riseStyle(tileIn, 16),
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 24,
              top: 22,
              fontFamily: headingFontFamily,
              fontSize: 64,
              fontWeight: 700,
              letterSpacing: '-0.035em',
              lineHeight: 1.03,
              color: COLORS.ink,
              whiteSpace: 'nowrap',
            }}
          >
            <div>Who checks</div>
            <div>the rulebook?</div>
          </div>

          <DoodleCircle
            progress={circleP}
            width={468}
            height={100}
            strokeWidth={5}
            color={COLORS.accent}
            rotate={-2}
            style={{left: 10, top: 84}}
          />

          <div
            style={{
              position: 'absolute',
              right: 16,
              bottom: 14,
              display: 'flex',
              alignItems: 'flex-end',
              gap: 2,
            }}
          >
            <RefereeGlyph size={92} />
            <RulebookGlyph size={112} />
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
