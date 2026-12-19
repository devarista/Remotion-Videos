import type {FC} from 'react';
import type {Icon} from '@phosphor-icons/react';

const TONES = {
  accent: {bg: '#2F5BFF', fg: '#FFFFFF'},
  pass: {bg: '#18B46B', fg: '#FFFFFF'},
  error: {bg: '#EF4444', fg: '#FFFFFF'},
  ink: {bg: '#0D0F14', fg: '#FFFFFF'},
  muted: {bg: '#EAE6DF', fg: '#4B5563'},
  softAccent: {bg: '#E6ECFF', fg: '#2F5BFF'},
  softPass: {bg: '#DDF5E9', fg: '#0E9A5B'},
} as const;

export type BadgeTone = keyof typeof TONES;

interface IconBadgeProps {
  icon: Icon;
  tone?: BadgeTone;
  size?: number;
  radius?: number;
  weight?: 'fill' | 'bold' | 'duotone' | 'regular' | 'light' | 'thin';
}

/**
 * Bold, optically centered icon inside a solid rounded square.
 * Solid high-contrast tones pair with brand logos; soft tones sit inside
 * tinted surfaces. Icons are always Phosphor (fill/duotone) so their
 * visual weight matches the filled brand marks.
 */
export const IconBadge: FC<IconBadgeProps> = ({
  icon: Glyph,
  tone = 'accent',
  size = 64,
  radius,
  weight = 'fill',
}) => {
  const t = TONES[tone];
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: radius ?? Math.round(size * 0.28),
        backgroundColor: t.bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <Glyph
        size={Math.round(size * 0.56)}
        weight={weight}
        color={t.fg}
        style={{display: 'block'}}
      />
    </div>
  );
};
