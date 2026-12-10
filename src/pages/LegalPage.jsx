import { Link } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { clinic } from '../content/site.js';

export default function LegalPage({
  title,
  eyebrow = 'Clinic information',
  intro,
  sections,
  children,
  metaTitle,
}) {
  useDocumentTitle(`${metaTitle ?? title} | ${clinic.name}`);

  return (
    <section className="legal">
      <div className="container legal__container">
        <Link className="legal__back" to="/">
          <ArrowLeft size={15} aria-hidden="true" />
          Back to home
        </Link>
        <p className="eyebrow">
          <span className="eyebrow__line" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1>{title}</h1>
        <div className="legal__note">
          <Info size={16} strokeWidth={1.5} aria-hidden="true" />
          <p>
            This page is template content for development. Have the final wording
            reviewed by a qualified legal professional and update all placeholder
            clinic details before publishing.
          </p>
        </div>
        {intro ? <p className="legal__intro">{intro}</p> : null}

        {sections?.map((section) => (
          <div className="legal__section" key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
            {section.bullets ? (
              <ul>
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}

        {children}
      </div>
    </section>
  );
}
