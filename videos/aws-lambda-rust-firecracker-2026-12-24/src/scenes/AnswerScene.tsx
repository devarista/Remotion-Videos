import type {FC} from 'react';
import {Check, Lightning} from '@phosphor-icons/react';
import {useCurrentFrame} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {enterAt, hit, riseStyle} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {DeskRunnerArt, RoomBuilderArt} from '../illustrations';

/**
 * ANSWER — "That fake office PC is the old QEMU way. Firecracker keeps KVM
 * speed, boots Linux directly, and emulates only network, disk, and simple
 * sockets."
 * Window `fake office pc — mapped`: the exact Delay 1 tiles return and
 * get named — blue builder → `QEMU-style fake PC` on "old" (6), green
 * runner → `KVM guest` on "Firecracker" (9); formula strip
 * `KVM + VIRTIO ONLY = MICROVM` draws on "directly" (15) with a green
 * direct-boot check. Virtio names stay as small mono labels only.
 */
export const AnswerScene: FC = () => {
  const frame = useCurrentFrame();

  const cThat = cue('answer', 0);
  const cOld = cue('answer', 6);
  const cFire = cue('answer', 9);
  const cKvm = cue('answer', 11);
  const cDirect = cue('answer', 15);
  const cNetwork = cue('answer', 19);

  const shellIn = enterAt(frame, cThat, 14);
  const buildIn = enterAt(frame, cThat, 13);
  const deskIn = enterAt(frame, cThat + 8, 13);
  const nameBuildIn = enterAt(frame, cOld, 11);
  const nameDeskIn = enterAt(frame, cFire, 11);
  const formulaIn = enterAt(frame, cDirect, 12);
  const devIn = enterAt(frame, cNetwork, 11);
  const kvmIn = enterAt(frame, cKvm, 10);
  const buildPop = hit(frame, cOld + 1, 8, 0.55);
  const deskPop = hit(frame, cFire + 1, 8, 0.55);

  const buddyHop = -6 * hit(frame, cDirect + 1, 8, 0.55);

  return (
    <Layout beatIndex={4}>
      <SceneCard
        title="fake office pc — mapped"
        reveal={[
          {at: cThat, bottom: 330},
          {at: cDirect, bottom: 560},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
      >
        {/* left tile — named builder (blue) */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 383,
            height: 312,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#F4F7FF',
            border: '2px solid rgba(47,91,255,0.30)',
            padding: '16px 18px',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            ...riseStyle(buildIn, 18),
          }}
        >
          <div style={{flex: 1, minHeight: 0}}>
            <RoomBuilderArt />
          </div>
          <div style={{display: 'flex', ...riseStyle(nameBuildIn, 10)}}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 16px',
                borderRadius: 999,
                backgroundColor: COLORS.accentSoft,
                border: '1.5px solid rgba(47,91,255,0.34)',
                fontFamily: headingFontFamily,
                fontSize: 28,
                fontWeight: 700,
                lineHeight: 1,
                color: COLORS.accent,
                whiteSpace: 'nowrap',
                transform: `scale(${1 + 0.04 * buildPop})`,
                transformOrigin: 'left center',
              }}
            >
              QEMU-style fake PC
            </span>
          </div>
        </div>

        {/* right tile — named runner (green) */}
        <div
          style={{
            position: 'absolute',
            left: 421,
            top: 18,
            width: 383,
            height: 312,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#F0FBF5',
            border: '2px solid rgba(24,180,107,0.34)',
            padding: '16px 18px',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            ...riseStyle(deskIn, 18),
          }}
        >
          <div style={{flex: 1, minHeight: 0}}>
            <DeskRunnerArt />
          </div>
          <div style={{display: 'flex', ...riseStyle(nameDeskIn, 10)}}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 16px',
                borderRadius: 999,
                backgroundColor: COLORS.passSoft,
                border: '1.5px solid rgba(24,180,107,0.40)',
                fontFamily: headingFontFamily,
                fontSize: 28,
                fontWeight: 700,
                lineHeight: 1,
                color: '#0E8A54',
                whiteSpace: 'nowrap',
                transform: `scale(${1 + 0.04 * deskPop})`,
                transformOrigin: 'left center',
              }}
            >
              <Check size={24} weight="bold" color="#0E8A54" />
              KVM guest
            </span>
          </div>
        </div>

        {/* formula strip */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 344,
            width: 782,
            height: 216,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '20px 24px',
            overflow: 'hidden',
            ...riseStyle(formulaIn, 16),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: 16,
                backgroundColor: COLORS.pass,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                boxShadow: '0 6px 14px rgba(24,180,107,0.25)',
              }}
            >
              <Lightning size={32} weight="fill" color="#FFFFFF" />
            </div>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 40,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
                ...riseStyle(kvmIn, 10),
              }}
            >
              KVM + virtio only = microVM
            </div>
          </div>
          <div
            style={{
              marginTop: 18,
              display: 'flex',
              flexWrap: 'wrap',
              gap: 12,
              ...riseStyle(devIn, 10),
            }}
          >
            {['virtio-net', 'virtio-block', 'virtio-vsock'].map((d) => (
              <span
                key={d}
                style={{
                  padding: '9px 16px',
                  borderRadius: 999,
                  backgroundColor: '#FFFFFF',
                  border: `1.5px solid ${COLORS.cardBorder}`,
                  fontFamily: monoFontFamily,
                  fontSize: 25,
                  fontWeight: 600,
                  lineHeight: 1,
                  color: COLORS.secondary,
                  whiteSpace: 'nowrap',
                }}
              >
                {d}
              </span>
            ))}
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: headingFontFamily,
              fontSize: 27,
              fontWeight: 600,
              lineHeight: 1.05,
              color: COLORS.secondary,
              whiteSpace: 'nowrap',
            }}
          >
            network · disk · simple sockets
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
