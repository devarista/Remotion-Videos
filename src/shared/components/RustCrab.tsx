import type {CSSProperties, FC} from 'react';

interface RustCrabProps {
  size?: number;
  style?: CSSProperties;
}

const CRAB = '#F0512A';
const CRAB_SHADE = '#D63F1C';
const INK = '#1B1310';
const EYE = '#FFFFFF';

/** One half of the crab (legs + raised pincer claw); mirrored for the right side. */
const Half: FC<{legs?: boolean}> = ({legs = false}) => (
  <>
    {legs ? (
      <>
        <rect
          x="24"
          y="69"
          width="10"
          height="20"
          rx="5"
          transform="rotate(16 29 79)"
        />
        <rect
          x="38"
          y="74"
          width="10"
          height="16"
          rx="5"
          transform="rotate(4 43 82)"
        />
      </>
    ) : (
      <>
        {/* arm from body to claw */}
        <rect
          x="28"
          y="47"
          width="23"
          height="11.5"
          rx="5.75"
          transform="rotate(-42 39.5 52.75)"
        />
        {/* palm */}
        <circle cx="18" cy="35" r="12.5" />
        {/* pincers (gap between them reads as the claw opening) */}
        <ellipse cx="14" cy="19.5" rx="10.5" ry="5.8" transform="rotate(-30 14 19.5)" />
        <ellipse cx="29" cy="24" rx="9.5" ry="5.2" transform="rotate(18 29 24)" />
      </>
    )}
  </>
);

/**
 * Ferris the Rust crab — hand-built vector mark used everywhere the Rust
 * logo appears (badges, phone screen, diagrams). Warm crab orange reads
 * clearly at 28px, with white eyes and a tiny smile for personality.
 */
export const RustCrab: FC<RustCrabProps> = ({size = 64, style}) => {
  const height = (size * 100) / 120;
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 120 100"
      fill="none"
      style={{display: 'block', overflow: 'visible', ...style}}
    >
      {/* legs — both sides */}
      <g fill={CRAB}>
        <Half legs />
        <g transform="translate(120 0) scale(-1 1)">
          <Half legs />
        </g>
      </g>

      {/* claws — raised on both sides */}
      <g fill={CRAB}>
        <Half />
        <g transform="translate(120 0) scale(-1 1)">
          <Half />
        </g>
      </g>

      {/* body */}
      <ellipse cx="60" cy="57" rx="30" ry="23" fill={CRAB} />
      <ellipse cx="60" cy="67" rx="22" ry="10" fill={CRAB_SHADE} opacity="0.3" />

      {/* eyes */}
      <circle cx="47" cy="39" r="8.4" fill={EYE} />
      <circle cx="73" cy="39" r="8.4" fill={EYE} />
      <circle cx="49" cy="40.2" r="3.6" fill={INK} />
      <circle cx="71" cy="40.2" r="3.6" fill={INK} />
      <circle cx="50.2" cy="38.8" r="1.15" fill={EYE} />
      <circle cx="72.2" cy="38.8" r="1.15" fill={EYE} />

      {/* smile + blush */}
      <path
        d="M52.5 58.5 Q60 65.5 67.5 58.5"
        stroke="#7A2410"
        strokeWidth="2.8"
        strokeLinecap="round"
        opacity="0.9"
      />
      <circle cx="35" cy="55" r="4.2" fill="#FF9478" opacity="0.55" />
      <circle cx="85" cy="55" r="4.2" fill="#FF9478" opacity="0.55" />
    </svg>
  );
};
