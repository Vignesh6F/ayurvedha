import { clinic } from '../content/site.js';

export default function Logo({
  tone = 'light',
  className = '',
  showTagline = true,
}) {
  return (
    <span className={`logo logo--${tone} ${className}`.trim()}>
      <img
        className="logo__mark"
        src="/images/iswarya-symbol.png"
        alt=""
        aria-hidden="true"
      />
      <span className="logo__text">
        <span className="logo__name">{clinic.name}</span>
        {showTagline ? (
          <span className="logo__tagline">{clinic.tagline}</span>
        ) : null}
      </span>
    </span>
  );
}
