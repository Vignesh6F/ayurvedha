import { useEffect, useState } from 'react';
import { clinic } from '../content/site.js';
import SocialIcon from './SocialIcon.jsx';

export default function SocialFloat() {
  const [contactVisible, setContactVisible] = useState(false);

  useEffect(() => {
    const contact = document.getElementById('contact');
    if (!contact || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      setContactVisible(entry.isIntersecting);
    });
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className={`social-float ${contactVisible ? 'is-contact-visible' : ''}`.trim()}
      aria-label="Follow the clinic on social media"
    >
      {clinic.social
        .filter(({ icon }) => icon === 'instagram' || icon === 'youtube')
        .map((social) => (
          <a
            className={`social-float__link social-float__link--${social.icon}`}
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`Follow us on ${social.label}`}
          >
            <span className="social-float__icon">
              <SocialIcon name={social.icon} size={28} />
            </span>
            <span className="social-float__label">{social.label}</span>
          </a>
        ))}
    </nav>
  );
}
