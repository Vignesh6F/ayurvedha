export function LeafBranch({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 140 240"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M70 232C70 165 70 96 70 14"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path
        d="M70 178c-23-3-37-15-43-37 22-1 38 11 43 37Z"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <path
        d="M70 139c22-3 36-15 42-37-22-1-37 11-42 37Z"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <path
        d="M70 101c-21-3-34-14-40-34 21-1 35 10 40 34Z"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <path
        d="M70 64c21-3 34-14 40-34-21-1-35 10-40 34Z"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <path
        d="M70 32c-12-3-19-9-22-20 12 0 20 6 22 20Z"
        stroke="currentColor"
        strokeWidth="0.9"
      />
    </svg>
  );
}

export function Mandala({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="200" cy="200" r="196" stroke="currentColor" strokeWidth="0.6" />
      <circle cx="200" cy="200" r="160" stroke="currentColor" strokeWidth="0.6" />
      <circle cx="200" cy="200" r="124" stroke="currentColor" strokeWidth="0.6" />
      <circle cx="200" cy="200" r="88" stroke="currentColor" strokeWidth="0.6" />
      {Array.from({ length: 24 }).map((_, index) => {
        const angle = (index * 15 * Math.PI) / 180;
        const inner = 88;
        const outer = 196;
        return (
          <line
            key={index}
            x1={200 + Math.cos(angle) * inner}
            y1={200 + Math.sin(angle) * inner}
            x2={200 + Math.cos(angle) * outer}
            y2={200 + Math.sin(angle) * outer}
            stroke="currentColor"
            strokeWidth="0.5"
          />
        );
      })}
      {Array.from({ length: 12 }).map((_, index) => {
        const angle = (index * 30 * Math.PI) / 180;
        const inner = 40;
        const outer = 86;
        return (
          <ellipse
            key={index}
            cx={200 + Math.cos(angle) * ((inner + outer) / 2)}
            cy={200 + Math.sin(angle) * ((inner + outer) / 2)}
            rx={(outer - inner) / 2}
            ry="14"
            transform={`rotate(${index * 30} ${200 + Math.cos(angle) * ((inner + outer) / 2)} ${200 + Math.sin(angle) * ((inner + outer) / 2)})`}
            stroke="currentColor"
            strokeWidth="0.5"
          />
        );
      })}
      <circle cx="200" cy="200" r="12" stroke="currentColor" strokeWidth="0.7" />
    </svg>
  );
}

export function SunRings({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 300 300"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {Array.from({ length: 9 }).map((_, index) => (
        <circle
          key={index}
          cx="150"
          cy="150"
          r={24 + index * 16}
          stroke="currentColor"
          strokeWidth="0.55"
          opacity={1 - index * 0.09}
        />
      ))}
    </svg>
  );
}
