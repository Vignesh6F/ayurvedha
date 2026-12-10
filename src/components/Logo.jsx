import { clinic } from '../content/site.js';

export default function Logo({
  tone = 'light',
  className = '',
  showTagline = true,
}) {
  return (
    <span className={`logo logo--${tone} ${className}`.trim()}>
      <svg
        className="logo__mark"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="24"
          cy="24"
          r="22.25"
          stroke="currentColor"
          strokeWidth="0.9"
          opacity="0.5"
        />
        <circle
          cx="24"
          cy="24"
          r="18.25"
          stroke="currentColor"
          strokeWidth="0.5"
          opacity="0.28"
        />
        <path
          d="M24 9.4c-3.35 4.2-5.02 7.95-5.02 11.2 0 3.55 2.1 6.4 5.02 7.94 2.92-1.54 5.02-4.39 5.02-7.94 0-3.25-1.67-7-5.02-11.2Z"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d="M24 28.54c-4.5-1.04-8.08-3.3-10.35-6.57 1.15 5.38 5.12 9.32 10.35 11.15 5.23-1.83 9.2-5.77 10.35-11.15-2.27 3.27-5.85 5.53-10.35 6.57Z"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="24" r="1.35" fill="currentColor" />
      </svg>
      <span className="logo__text">
        <span className="logo__name">{clinic.name}</span>
        {showTagline ? (
          <span className="logo__tagline">{clinic.tagline}</span>
        ) : null}
      </span>
    </span>
  );
}
