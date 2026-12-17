import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from 'lucide-react';
import Logo from './Logo.jsx';
import SocialIcon from './SocialIcon.jsx';
import { Mandala } from './Decor.jsx';
import { clinic, navLinks } from '../content/site.js';
import { treatments } from '../content/treatments.js';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <Mandala className="site-footer__mandala" />
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/" aria-label={`${clinic.name} — home`}>
              <Logo tone="light" />
            </Link>
            <p>{clinic.description}</p>
            <div className="footer__social">
              <h2 className="footer__social-heading">Follow Us On</h2>
              <div className="footer__socials" aria-label="Social media">
                {clinic.social.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Follow us on ${social.label}`}
                    title={social.label}
                  >
                    <SocialIcon name={social.icon} size={24} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <nav className="footer__col" aria-labelledby="footer-explore">
            <h2 className="footer__title" id="footer-explore">
              Explore
            </h2>
            <ul className="footer__links">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <Link to={link.id === 'home' ? '/' : `/#${link.id}`}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/#testimonials">Guest experiences</Link>
              </li>
            </ul>
          </nav>

          <nav className="footer__col" aria-labelledby="footer-treatments">
            <h2 className="footer__title" id="footer-treatments">
              Treatments
            </h2>
            <ul className="footer__links">
              {treatments.slice(0, 6).map((treatment) => (
                <li key={treatment.slug}>
                  <Link to="/#treatments">{treatment.name}</Link>
                </li>
              ))}
              <li>
                <Link to="/#treatments">View all treatments</Link>
              </li>
            </ul>
          </nav>

          <div className="footer__col footer__contact">
            <h2 className="footer__title">Visit &amp; Contact</h2>
            <p className="footer__contact-line">
              <MapPin size={15} strokeWidth={1.4} aria-hidden="true" />
              <span>
                {clinic.address.line1}
                <br />
                {clinic.address.line2}
                <br />
                {clinic.address.city}, {clinic.address.state}
                <br />
                {clinic.address.postalCode}, {clinic.address.country}
              </span>
            </p>
            <p className="footer__contact-line">
              <Phone size={15} strokeWidth={1.4} aria-hidden="true" />
              <a href={`tel:${clinic.phoneHref}`}>{clinic.phoneDisplay}</a>
            </p>
            <p className="footer__contact-line">
              <Mail size={15} strokeWidth={1.4} aria-hidden="true" />
              <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
            </p>
            <p className="footer__contact-line">
              <Clock3 size={15} strokeWidth={1.4} aria-hidden="true" />
              <span>Mon–Sat: 10 am–2 pm, 5 pm–9 pm</span>
            </p>
            <Link className="footer__cta" to="/#appointment">
              Book an appointment
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {year} {clinic.name}. All rights reserved.
          </p>
          <div className="footer__legal">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms &amp; Conditions</Link>
            {/* <Link to="/credits">Image Credits</Link> */}
          </div>
          <p className="footer__made">
            Traditional wisdom · Considered care
          </p>
        </div>
      </div>
    </footer>
  );
}
