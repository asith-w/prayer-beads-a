import React from 'react';

export function MalaSVG({
  beadPrimary,
  beadHighlight,
  beadDark,
  tasselColor,
  width = 100,
  height = 175,
  uid = 'm1',
}) {
  const totalBeads = 34;
  const cx = 50;
  const cy = 58;
  const rx = 25;
  const ry = 46;

  const beads = [];
  for (let i = 1; i < totalBeads; i += 1) {
    const angle = (Math.PI * 2 * i) / totalBeads + Math.PI / 2;
    const bx = cx + rx * Math.cos(angle);
    const by = cy + ry * Math.sin(angle);
    beads.push(
      <circle
        key={i}
        cx={bx.toFixed(1)}
        cy={by.toFixed(1)}
        r="4.1"
        fill={`url(#grad-${uid})`}
        stroke={beadDark}
        strokeWidth="0.35"
      />
    );
  }

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 100 175"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-sm"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`grad-${uid}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor={beadHighlight} />
          <stop offset="55%" stopColor={beadPrimary} />
          <stop offset="100%" stopColor={beadDark} />
        </radialGradient>
        <linearGradient id={`tassel-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={beadDark} stopOpacity="0.85" />
          <stop offset="45%" stopColor={tasselColor} />
          <stop offset="100%" stopColor={beadDark} stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* Soft silk inner cord */}
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx}
        ry={ry}
        stroke={tasselColor}
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />

      {/* Beads loop */}
      {beads}

      {/* Guru Bead & Knot */}
      <circle
        cx={cx}
        cy="109"
        r="5.5"
        fill={`url(#grad-${uid})`}
        stroke={beadDark}
        strokeWidth="0.45"
      />
      <rect x="46.5" y="114.5" width="7" height="4" rx="2" fill="#B89655" />

      {/* Flowing Silk Tassel */}
      <path
        d="M47 118 L53 118 L61 158 C54 161 46 161 39 158 L47 118 Z"
        fill={`url(#tassel-${uid})`}
      />
      <line
        x1="48"
        y1="122"
        x2="43"
        y2="157"
        stroke={beadHighlight}
        strokeOpacity="0.35"
        strokeWidth="0.8"
      />
      <line
        x1="50"
        y1="122"
        x2="50"
        y2="159"
        stroke={beadHighlight}
        strokeOpacity="0.35"
        strokeWidth="0.8"
      />
      <line
        x1="52"
        y1="122"
        x2="57"
        y2="157"
        stroke={beadHighlight}
        strokeOpacity="0.35"
        strokeWidth="0.8"
      />
    </svg>
  );
}
