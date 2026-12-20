interface WaxSealProps {
  size?: number;
  className?: string;
}

export function WaxSeal({ size = 84, className = '' }: WaxSealProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="waxBody" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#f3a6c2" />
          <stop offset="32%" stopColor="#b94879" />
          <stop offset="72%" stopColor="#6f2249" />
          <stop offset="100%" stopColor="#3e112b" />
        </radialGradient>
        <radialGradient id="waxInner" cx="40%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#d96c9a" />
          <stop offset="65%" stopColor="#7a244f" />
          <stop offset="100%" stopColor="#46132f" />
        </radialGradient>
        <linearGradient id="goldRim" x1="18" y1="12" x2="104" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fff3cf" />
          <stop offset="45%" stopColor="#f6d08a" />
          <stop offset="100%" stopColor="#b77b34" />
        </linearGradient>
      </defs>

      {/* Organic scalloped wax edge */}
      <path
        d="M60 6C69 5 76 11 85 15C94 19 103 24 107 34C111 43 115 51 114 61C113 71 108 80 103 89C98 97 90 104 80 108C70 112 60 115 49 112C39 109 30 103 22 96C15 88 10 79 8 69C6 59 7 48 11 38C15 29 22 21 31 16C40 11 51 7 60 6Z"
        fill="url(#waxBody)"
        stroke="url(#goldRim)"
        strokeWidth="1.6"
        strokeOpacity="0.55"
      />

      {/* Pressed inner stamp rim */}
      <circle cx="60" cy="60" r="39" fill="url(#waxInner)" stroke="url(#goldRim)" strokeWidth="1.8" strokeOpacity="0.7" />
      <circle cx="60" cy="60" r="33" fill="none" stroke="url(#goldRim)" strokeWidth="0.9" strokeDasharray="2 3" strokeOpacity="0.65" />

      {/* Tiny botanical accents */}
      <circle cx="60" cy="24" r="1.7" fill="#fff0c8" fillOpacity="0.85" />
      <circle cx="60" cy="96" r="1.7" fill="#fff0c8" fillOpacity="0.85" />

      {/* Monogram J */}
      <text
        x="60"
        y="74"
        textAnchor="middle"
        fill="url(#goldRim)"
        style={{
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontStyle: 'italic',
          fontSize: '46px',
          fontWeight: 600,
        }}
      >
        J
      </text>
    </svg>
  );
}
