import { ExternalLink } from 'lucide-react';
import LegalPage from './LegalPage.jsx';
import { commonsCredits, unsplashCredits } from '../content/credits.js';

export default function CreditsPage() {
  return (
    <LegalPage
      eyebrow="Credits"
      title="Image Credits"
      metaTitle="Image Credits"
      intro="The development version of this website uses licensed reference photography to illustrate the design. These images are not photographs of the clinic and must be replaced with verified clinic photography before publishing."
    >
      <div className="credits__section">
        <h2>Wikimedia Commons</h2>
        <p>
          The following images are used under their respective licences. Please
          retain attribution where required by the licence.
        </p>
        <ul className="credits__list">
          {commonsCredits.map((credit) => (
            <li key={credit.title}>
              <div>
                <strong>{credit.title}</strong>
                <span>
                  {credit.artist} · {credit.license} · {credit.usedFor}
                </span>
              </div>
              <a
                href={credit.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Source for ${credit.title} on Wikimedia Commons`}
              >
                Source
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="credits__section">
        <h2>Unsplash</h2>
        <p>
          Portraits, wellness scenes and botanical photography are sourced from
          Unsplash and used under the{' '}
          <a
            href="https://unsplash.com/license"
            target="_blank"
            rel="noreferrer"
          >
            Unsplash License
          </a>
          . Attribution is appreciated but not required by the licence.
        </p>
        <ul className="credits__list credits__list--plain">
          {unsplashCredits.map((credit) => (
            <li key={credit}>
              <span>{credit}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="credits__section">
        <h2>Before launch</h2>
        <ul className="credits__checklist">
          <li>Replace illustrative images with verified clinic photography.</li>
          <li>Update captions and alt text to describe the actual images.</li>
          <li>Retain licence attribution for any images that remain.</li>
          <li>Confirm written consent for identifiable practitioners and guests.</li>
        </ul>
      </div>
    </LegalPage>
  );
}
