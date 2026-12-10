export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  tone = 'dark',
  id,
  className = '',
}) {
  return (
    <div
      className={`section-heading section-heading--${align} section-heading--${tone} ${className}`.trim()}
    >
      {eyebrow ? (
        <p className="eyebrow">
          <span className="eyebrow__line" aria-hidden="true" />
          {eyebrow}
        </p>
      ) : null}
      <h2 className="section-heading__title" id={id}>
        {title}
      </h2>
      {description ? (
        <p className="section-heading__description">{description}</p>
      ) : null}
    </div>
  );
}
