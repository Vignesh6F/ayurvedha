import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import Logo from './Logo.jsx';
import SocialIcon from './SocialIcon.jsx';
import { clinic, navLinks, sectionIds } from '../content/site.js';
import { treatments } from '../content/treatments.js';
import { useScrollSpy } from '../hooks/useScrollSpy.js';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll.js';
import { useFocusTrap } from '../hooks/useFocusTrap.js';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const menuRef = useRef(null);
  const activeId = useScrollSpy(sectionIds, 140);
  const isHome = location.pathname === '/';
  const solid = scrolled || !isHome;

  useLockBodyScroll(menuOpen);
  useFocusTrap(menuRef, menuOpen, () => setMenuOpen(false));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const scrollBehavior = reduce ? 'auto' : 'smooth';

  const goToSection = (event, id) => {
    event.preventDefault();
    setMenuOpen(false);

    if (!isHome) {
      navigate('/', { state: { scrollTo: id } });
      return;
    }

    const element = document.getElementById(id);
    if (!element) return;
    element.scrollIntoView({ behavior: scrollBehavior, block: 'start' });
    window.history.replaceState(null, '', id === 'home' ? '/' : `#${id}`);
  };

  const goHome = (event) => {
    event.preventDefault();
    setMenuOpen(false);
    if (isHome) {
      window.scrollTo({ top: 0, behavior: scrollBehavior });
      window.history.replaceState(null, '', '/');
    } else {
      navigate('/');
    }
  };

  return (
    <>
      <header
        className={`site-header ${solid ? 'is-solid' : ''} ${menuOpen ? 'is-menu-open' : ''}`.trim()}
      >
        <div className="container site-header__inner">
          <Link
            to="/"
            className="site-header__brand"
            aria-label={`${clinic.name} — home`}
            onClick={goHome}
          >
            <Logo tone="light" />
          </Link>

          <nav className="site-nav" aria-label="Primary navigation">
            <ul className="site-nav__list">
              {navLinks.map((link) => {
                const isActive = isHome && activeId === link.id;
                return (
                  <li
                    key={link.id}
                    className={link.id === 'treatments' ? 'site-nav__item site-nav__item--dropdown' : 'site-nav__item'}
                  >
                    <a
                      className={`site-nav__link ${isActive ? 'is-active' : ''}`.trim()}
                      href={link.id === 'home' ? '/' : `#${link.id}`}
                      aria-current={isActive ? 'location' : undefined}
                      aria-haspopup={link.id === 'treatments' ? 'true' : undefined}
                      onClick={(event) => goToSection(event, link.id)}
                    >
                      {link.label}
                      {link.id === 'treatments' ? (
                        <ChevronDown className="site-nav__chevron" size={12} aria-hidden="true" />
                      ) : null}
                    </a>
                    {link.id === 'treatments' ? (
                      <div className="site-nav__dropdown">
                        <div className="site-nav__dropdown-grid">
                          {treatments.map((treatment) => (
                            <a
                              key={treatment.slug}
                              href={`#${link.id}`}
                              onClick={(event) => goToSection(event, link.id)}
                            >
                              {treatment.name}
                            </a>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="site-header__actions">
            <a
              className="btn btn--gold site-header__cta"
              href="#appointment"
              onClick={(event) => goToSection(event, 'appointment')}
            >
              Book Appointment
              <ArrowRight size={15} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={24} strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            className="mobile-menu"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div ref={menuRef} className="mobile-menu__inner">
              <div className="mobile-menu__top">
                <Logo tone="light" />
                <button
                  type="button"
                  className="mobile-menu__close"
                  aria-label="Close navigation menu"
                  onClick={() => setMenuOpen(false)}
                >
                  <X size={26} strokeWidth={1.3} />
                </button>
              </div>

              <nav className="mobile-menu__nav" aria-label="Mobile navigation">
                <ul>
                  {navLinks.map((link, index) => (
                    <li
                      key={link.id}
                      className={link.id === 'treatments' ? 'mobile-menu__item mobile-menu__item--dropdown' : 'mobile-menu__item'}
                    >
                      <a
                        href={link.id === 'home' ? '/' : `#${link.id}`}
                        onClick={(event) => goToSection(event, link.id)}
                      >
                        <span className="mobile-menu__index">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>{link.label}</span>
                        <ArrowRight size={18} aria-hidden="true" />
                      </a>
                      {link.id === 'treatments' ? (
                        <ul className="mobile-menu__submenu" aria-label="Treatment menu">
                          {treatments.map((treatment) => (
                            <li key={treatment.slug}>
                              <a
                                href="#treatments"
                                onClick={(event) => goToSection(event, 'treatments')}
                              >
                                {treatment.name}
                              </a>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mobile-menu__footer">
                <a
                  className="btn btn--gold"
                  href="#appointment"
                  onClick={(event) => goToSection(event, 'appointment')}
                >
                  Book Appointment
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <div className="mobile-menu__contact">
                  <p>{clinic.phoneDisplay}</p>
                  <p>{clinic.email}</p>
                  <p>
                    {clinic.address.line1}, {clinic.address.line2}
                    <br />
                    {clinic.address.city} - {clinic.address.postalCode}
                  </p>
                </div>
                <div className="mobile-menu__socials">
                  {clinic.social.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${social.label} (placeholder link)`}
                    >
                      <SocialIcon name={social.icon} size={17} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
