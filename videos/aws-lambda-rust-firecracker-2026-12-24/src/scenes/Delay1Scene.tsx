import type {FC} from 'react';
import {Check} from '@phosphor-icons/react';
import {useCurrentFrame} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {enterAt, hit, riseStyle} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {DeskRunnerArt, RoomBuilderArt} from '../illustrations';

/**
 * DELAY 1 — metaphor-seed (The Analogy Seed), user-directed override of the
 * rolled hidden-price-tag (same slug, roll on record).
 * "Every cloud computer starts as a full fake office PC. One builds the
 * room, one runs the desk."
 * Window `fake office pc`: two tiled bespoke illustrations side by side.
 * Left = blue room-builder (enters on "Every" 0); right = green
 * desk-runner (enters on "starts" 3); blue chip `builds the room` on
 * "builds" (11), green chip `runs the desk` on "runs" (15). No stamps, no
 * red. Both tiles are reused by AnswerScene.
 */
export const Delay1Scene: FC = () => {
  const frame = useCurrentFrame();

  const cEvery = cue('delay1', 0);
  const cStarts = cue('delay1', 3);
  const cBuilds = cue('delay1', 11);
  const cRuns = cue('delay1', 15);

  const shellIn = enterAt(frame, cEvery, 14);
  const buildIn = enterAt(frame, cEvery, 13);
  const deskIn = enterAt(frame, cStarts, 13);
  const buildChipIn = enterAt(frame, cBuilds, 11);
  const deskChipIn = enterAt(frame, cRuns, 11);
  const buildPop = hit(frame, cBuilds + 1, 8, 0.55);
  const deskPop = hit(frame, cRuns + 1, 8, 0.55);

  const buddyHop = -6 * hit(frame, cBuilds + 1, 8, 0.55) - 6 * hit(frame, cRuns + 1, 8, 0.55);

  return (
    <Layout beatIndex={1}>
      <SceneCard
        title="fake office pc"
        reveal={[{at: cEvery, bottom: 418}]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
      >
        {/* left tile — room-builder (blue, first role) */}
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
            ...riseStyle(buildIn, 18),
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
            BUILDER
          </div>
          <div style={{flex: 1, marginTop: 8, minHeight: 0}}>
            <RoomBuilderArt />
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, ...riseStyle(buildChipIn, 10)}}>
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
                transform: `scale(${1 + 0.04 * buildPop})`,
                transformOrigin: 'left center',
              }}
            >
              builds the room
            </span>
          </div>
        </div>

        {/* right tile — desk-runner (green, second role) */}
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
            ...riseStyle(deskIn, 18),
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
            RUNNER
          </div>
          <div style={{flex: 1, marginTop: 8, minHeight: 0}}>
            <DeskRunnerArt />
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, ...riseStyle(deskChipIn, 10)}}>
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
                transform: `scale(${1 + 0.04 * deskPop})`,
                transformOrigin: 'left center',
              }}
            >
              <Check size={26} weight="bold" color="#0E8A54" />
              runs the desk
            </span>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
