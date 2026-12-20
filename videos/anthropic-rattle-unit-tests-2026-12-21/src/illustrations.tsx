import type {FC} from 'react';

/**
 * Rattle subject badge — local, video-specific mark (Rattle has no Devicon).
 * Blue contract braces around a green proof check, on the house soft-blue tint.
 */
export const RattleBadge: FC<{size?: number}> = ({size = 104}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 104 104"
    fill="none"
    style={{display: 'block', overflow: 'visible'}}
    aria-hidden="true"
  >
    <rect
      x="1.5"
      y="1.5"
      width="101"
      height="101"
      rx="22"
      fill="#EFF3FF"
      stroke="rgba(47,91,255,0.28)"
      strokeWidth="3"
    />
    {/* left / right contract braces */}
    <path
      d="M38 27c-7 0-10 4-10 10v7c0 4-2 6-6 8 4 2 6 4 6 8v7c0 6 3 10 10 10"
      stroke="#2F5BFF"
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M66 27c7 0 10 4 10 10v7c0 4 2 6 6 8-4 2-6 4-6 8v7c0 6-3 10-10 10"
      stroke="#2F5BFF"
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* green proof check */}
    <circle cx="52" cy="52" r="17" fill="#18B46B" />
    <path
      d="M43.5 52.5l6 6.2 11-12.4"
      stroke="#FFFFFF"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
