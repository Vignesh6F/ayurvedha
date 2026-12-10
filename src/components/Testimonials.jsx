import { Info, Quote, Star } from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { testimonials } from '../content/testimonials.js';

export default function Testimonials() {
  return (
    <section
      className="section testimonials"
      id="testimonials"
      aria-labelledby="testimonials-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Guest experiences"
            title={
              <>
                What Our <em>Visitors Say</em>
              </>
            }
            description="A sense of how a visit might feel — the calm, the attention and the care."
            id="testimonials-title"
          />
        </Reveal>

        <div className="testimonials__grid">
          {testimonials.map((testimonial, index) => (
            <Reveal
              key={testimonial.name}
              className="testimonial-card-wrap"
              delay={index * 0.08}
            >
              <figure className="testimonial-card">
                <span className="testimonial-card__quote-mark" aria-hidden="true">
                  <Quote size={30} strokeWidth={1} />
                </span>
                <div
                  className="stars"
                  role="img"
                  aria-label={`${testimonial.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      size={14}
                      strokeWidth={1.2}
                      fill={
                        starIndex < testimonial.rating
                          ? 'currentColor'
                          : 'none'
                      }
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote>
                  <p>{testimonial.quote}</p>
                </blockquote>
                <figcaption>
                  <span className="testimonial-card__avatar" aria-hidden="true">
                    {testimonial.initials}
                  </span>
                  <span>
                    <strong>{testimonial.name}</strong>
                    <small>{testimonial.location}</small>
                  </span>
                  <span className="sample-chip sample-chip--inline">
                    <Info size={10} strokeWidth={1.7} aria-hidden="true" />
                    Sample review
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal className="testimonials__note" delay={0.1}>
          <p>
            Reviews shown are sample content for design purposes and are not
            genuine patient testimonials. Publish only verified, consent-based
            reviews.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
