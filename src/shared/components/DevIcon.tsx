import type {FC} from 'react';
import {Img} from 'remotion';
import {RustCrab} from './RustCrab';

export type DevIconName = 'c' | 'rust' | 'linux';

const URLS: Record<Exclude<DevIconName, 'rust'>, string> = {
  c: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg',
  linux:
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg',
};

const TINTS: Record<DevIconName, string> = {
  c: '#E7F0FB',
  rust: '#FFE8DC', // warm peach behind Ferris the crab
  linux: '#FFF3D6',
};

// The C logo's pale blue washes out on a light tint; deepen it so it
// reads at thumbnail size next to the high-contrast marks.
const FILTERS: Record<Exclude<DevIconName, 'rust'>, string | undefined> = {
  c: 'brightness(0.8) contrast(1.6) saturate(1.9)',
  linux: undefined,
};

interface DevIconProps {
  name: DevIconName;
  /** Badge box size in px. Spec default: 64x64, borderRadius 12, padding 10. */
  size?: number;
  opacity?: number;
}

/**
 * Brand/language mark inside a normalized rounded tinted square badge.
 * Rust uses our hand-built Ferris crab vector; C and Linux use Devicons.
 */
export const DevIcon: FC<DevIconProps> = ({name, size = 64, opacity = 1}) => {
  const padding = (size * 10) / 64;
  const inner = size - padding * 2;
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: (size * 12) / 64,
        backgroundColor: TINTS[name],
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding,
        boxSizing: 'border-box',
        opacity,
        flexShrink: 0,
      }}
    >
      {name === 'rust' ? (
        <RustCrab size={inner} />
      ) : (
        <Img
          src={URLS[name]}
          style={{
            width: inner,
            height: inner,
            objectFit: 'contain',
            filter: FILTERS[name],
          }}
        />
      )}
    </div>
  );
};
