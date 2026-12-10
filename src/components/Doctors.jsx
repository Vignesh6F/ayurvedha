import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Info } from 'lucide-react';
import Picture from './Picture.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import Modal from './Modal.jsx';
import { doctors } from '../content/doctors.js';
import { useBooking } from '../context/BookingContext.jsx';

export default function Doctors() {
  const [active, setActive] = useState(null);
  const { requestBooking } = useBooking();

  const handleBook = () => {
    setActive(null);
    window.setTimeout(() => requestBooking(''), 280);
  };

  return (
    <section
      className="section doctors"
      id="doctors"
      aria-labelledby="doctors-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Our practitioners"
            title={
              <>
                Meet Our <em>Siddha Practitioners</em>
              </>
            }
            description="Formal Siddha training, a listening-led approach and a genuine commitment to considered care."
            id="doctors-title"
          />
        </Reveal>

        <div className="doctors__grid">
          {doctors.map((doctor, index) => (
            <Reveal
              key={doctor.slug}
              className="doctor-card-wrap"
              delay={index * 0.08}
            >
              <article className="doctor-card">
                <div className="doctor-card__media">
                  <Picture
                    name={doctor.image}
                    alt={doctor.imageAlt}
                    width={800}
                    height={1000}
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
                  />
                  <span className="doctor-card__veil" aria-hidden="true" />
                  <span className="sample-chip">
                    <Info size={11} strokeWidth={1.7} aria-hidden="true" />
                    Sample profile
                  </span>
                </div>
                <div className="doctor-card__body">
                  <h3>{doctor.name}</h3>
                  <p className="doctor-card__qualification">
                    {doctor.qualification}
                  </p>
                  <dl className="doctor-card__meta">
                    <div>
                      <dt>Specialisation</dt>
                      <dd>{doctor.specialisation}</dd>
                    </div>
                    <div>
                      <dt>Experience</dt>
                      <dd>{doctor.experience}</dd>
                    </div>
                  </dl>
                  <button
                    type="button"
                    className="doctor-card__link"
                    onClick={() => setActive(doctor)}
                    aria-label={`View profile for ${doctor.name}`}
                  >
                    View Profile
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="doctors__note" delay={0.1}>
          <p>
            <Info size={14} strokeWidth={1.5} aria-hidden="true" />
            Practitioner names, qualifications, experience and photographs are
            sample placeholders. Replace them with verified clinic profiles
            before publishing.
          </p>
        </Reveal>
      </div>

      <Modal
        open={Boolean(active)}
        onClose={() => setActive(null)}
        title={active ? `${active.name} — profile` : 'Practitioner profile'}
        size="lg"
        className="doctor-modal"
      >
        {active ? (
          <div className="doctor-modal__grid">
            <div className="doctor-modal__media">
              <Picture
                name={active.image}
                alt={active.imageAlt}
                width={800}
                height={1000}
                sizes="(max-width: 760px) 92vw, 36vw"
                loading="eager"
              />
              <span className="doctor-modal__chip">Sample profile</span>
            </div>
            <div className="doctor-modal__body">
              <p className="eyebrow">Practitioner profile</p>
              <h3 className="doctor-modal__name">{active.name}</h3>
              <p className="doctor-modal__qualification">
                {active.qualification}
              </p>
              <p className="doctor-modal__tagline">{active.tagline}</p>
              <p className="doctor-modal__bio">{active.bio}</p>

              <dl className="doctor-modal__details">
                <div>
                  <dt>Specialisation</dt>
                  <dd>{active.specialisation}</dd>
                </div>
                <div>
                  <dt>Experience</dt>
                  <dd>{active.experience}</dd>
                </div>
                <div>
                  <dt>Areas of interest</dt>
                  <dd>{active.focus.join(' · ')}</dd>
                </div>
                <div>
                  <dt>Languages</dt>
                  <dd>{active.languages.join(' · ')}</dd>
                </div>
              </dl>

              <p className="doctor-modal__note">
                <Info size={15} strokeWidth={1.5} aria-hidden="true" />
                This profile is illustrative sample content. Add only verified
                qualifications and experience in the final website.
              </p>

              <div className="doctor-modal__actions">
                <button
                  type="button"
                  className="btn btn--gold"
                  onClick={handleBook}
                >
                  Request a Consultation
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
