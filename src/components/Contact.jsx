import {
  ArrowRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { clinic, whatsappUrl } from '../content/site.js';

export default function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Visit the clinic"
            title={
              <>
                A Quiet Place to <em>Begin Again</em>
              </>
            }
            description="Find us in Madurai, Tamil Nadu, or reach out from wherever you are. We are happy to answer questions before you book."
            id="contact-title"
          />
        </Reveal>

        <div className="contact__grid">
          <Reveal className="contact__card">
            <div className="contact__item">
              <span className="contact__icon" aria-hidden="true">
                <MapPin size={20} strokeWidth={1.35} />
              </span>
              <div>
                <h3>Clinic address</h3>
                <address>
                  {clinic.address.line1 ? (
                    <>
                      {clinic.address.line1}
                      <br />
                    </>
                  ) : null}
                  {clinic.address.line2 ? (
                    <>
                      {clinic.address.line2}
                      <br />
                    </>
                  ) : null}
                  {clinic.address.city}, {clinic.address.state}
                  {clinic.address.postalCode
                    ? ` ${clinic.address.postalCode}`
                    : ''}
                  <br />
                  {clinic.address.country}
                </address>
              </div>
            </div>

            <div className="contact__item">
              <span className="contact__icon" aria-hidden="true">
                <Phone size={20} strokeWidth={1.35} />
              </span>
              <div>
                <h3>Call us</h3>
                <a href={`tel:${clinic.phoneHref}`}>{clinic.phoneDisplay}</a>
                <p className="contact__hint">Phone number is a placeholder.</p>
              </div>
            </div>

            <div className="contact__item">
              <span className="contact__icon" aria-hidden="true">
                <Mail size={20} strokeWidth={1.35} />
              </span>
              <div>
                <h3>Email</h3>
                <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
                <p className="contact__hint">Email address is a placeholder.</p>
              </div>
            </div>

            <div className="contact__item">
              <span className="contact__icon" aria-hidden="true">
                <Clock3 size={20} strokeWidth={1.35} />
              </span>
              <div>
                <h3>Opening hours</h3>
                <dl className="contact__hours">
                  {clinic.hours.map((entry) => (
                    <div key={entry.days}>
                      <dt>{entry.days}</dt>
                      <dd>{entry.time}</dd>
                    </div>
                  ))}
                </dl>
                <p className="contact__hint">Hours are placeholders — confirm before publishing.</p>
              </div>
            </div>

            <div className="contact__actions">
              <a className="btn btn--gold" href="#appointment">
                Book Appointment
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a
                className="btn btn--outline-dark"
                href={whatsappUrl()}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={15} aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal className="contact__map" delay={0.08}>
            <iframe
              src={clinic.map.embedUrl}
              title="Map showing Iswarya Siddha Clinic in Madurai, Tamil Nadu"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="contact__map-bar">
              <div>
                <span>Iswarya Siddha Clinic</span>
                <small>{clinic.map.label}</small>
              </div>
              <a href={clinic.map.link} target="_blank" rel="noreferrer">
                Open in Maps
                <ArrowRight size={13} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
