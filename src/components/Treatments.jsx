import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Clock3, Info, Leaf } from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import Modal from './Modal.jsx';
import { treatments } from '../content/treatments.js';
import { useBooking } from '../context/BookingContext.jsx';

export default function Treatments() {
  const [active, setActive] = useState(null);
  const { requestBooking } = useBooking();

  const handleBook = () => {
    if (!active) return;
    const treatmentName = active.name;
    setActive(null);
    window.setTimeout(() => requestBooking(treatmentName), 280);
  };

  return (
    <section
      className="section treatments"
      id="treatments"
      aria-labelledby="treatments-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Siddha care"
            title={
              <>
                Conditions We <em>Support</em>
              </>
            }
            description="Traditional Siddha consultations for a wide range of everyday and long-term health concerns. Every plan begins with a proper assessment and works alongside your medical care."
            id="treatments-title"
          />
        </Reveal>

        <div className="treatments__grid treatments__grid--conditions">
          {treatments.map((treatment, index) => (
            <Reveal
              key={treatment.slug}
              className="condition-card-wrap"
              delay={(index % 4) * 0.04}
            >
              <article className="condition-card">
                <div className="condition-card__content">
                  <div className="condition-card__top">
                    <span className="condition-card__index" aria-hidden="true">
                      {treatment.number}
                    </span>
                    <span className="condition-card__category">
                      {treatment.category}
                    </span>
                  </div>
                  <h3>{treatment.name}</h3>
                  <p>{treatment.summary}</p>
                  <button
                    type="button"
                    className="condition-card__link"
                    onClick={() => setActive(treatment)}
                    aria-label={`View details for ${treatment.name}`}
                  >
                    Read More
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                </div>
                <div className="condition-card__image">
                  {treatment.image ? (
                    <img
                      src={treatment.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="treatments__note" delay={0.1}>
          <span className="treatments__note-icon" aria-hidden="true">
            <Leaf size={16} strokeWidth={1.4} />
          </span>
          <p>
            Siddha care is complementary to — not a replacement for — medical
            diagnosis and treatment. We do not claim to cure any condition.
            Availability, duration and suitability are confirmed by the clinic
            during consultation.
          </p>
        </Reveal>
      </div>

      <Modal
        open={Boolean(active)}
        onClose={() => setActive(null)}
        title={active ? `${active.name} — treatment details` : 'Treatment details'}
        size="md"
        className="treatment-modal"
      >
        {active ? (
          <div className="treatment-modal__grid treatment-modal__grid--text">
            <div className="treatment-modal__body">
              <p className="eyebrow">{active.category}</p>
              <h3 className="treatment-modal__title">{active.name}</h3>
              <p className="treatment-modal__description">{active.description}</p>

              <dl className="treatment-modal__meta">
                <div>
                  <dt>Focus</dt>
                  <dd>{active.focus}</dd>
                </div>
                <div>
                  <dt>
                    <Clock3 size={13} strokeWidth={1.5} aria-hidden="true" />
                    Duration
                  </dt>
                  <dd>{active.duration}</dd>
                </div>
              </dl>

              <h4 className="treatment-modal__subtitle">What to expect</h4>
              <ul className="treatment-modal__list">
                {active.expect.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>

              <p className="treatment-modal__note">
                <Info size={15} strokeWidth={1.5} aria-hidden="true" />
                {active.note}
              </p>

              <div className="treatment-modal__actions">
                <button
                  type="button"
                  className="btn btn--gold"
                  onClick={handleBook}
                >
                  Request Appointment
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="btn btn--outline-dark"
                  onClick={() => setActive(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}
