import { Info } from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { successStories } from '../content/reports.js';

export default function Reports() {
  return (
    <section
      className="section reports"
      id="success-stories"
      aria-labelledby="success-stories-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Patient success stories"
            title={
              <>
                Before &amp; <em>After</em>
              </>
            }
            description="Anonymized, consented patient success stories shared for general information."
            id="success-stories-title"
          />
        </Reveal>

        {successStories.length ? (
          <div className="reports__grid">
            {successStories.map((story) => (
              <article
                className={`reports__group ${story.id === 'male-infertility' ? 'reports__group--male-infertility' : ''}`.trim()}
                key={story.id}
              >
                <h3>{story.title}</h3>
                <div className="reports__cases">
                  {story.cases.map((caseStory, caseIndex) => (
                    <Reveal
                      className="reports__case-wrap"
                      key={caseStory.id}
                      delay={(caseIndex % 3) * 0.04}
                    >
                      <div className="reports__case">
                        {story.cases.length > 1 ? (
                          <h4>Case {String(caseIndex + 1).padStart(2, '0')}</h4>
                        ) : null}
                        {caseStory.after ? (
                          <div className="reports__pair">
                            <figure className="reports__figure">
                              <img
                                src={caseStory.before}
                                alt={`${story.title} before`}
                                loading="lazy"
                                decoding="async"
                              />
                              <figcaption>Before</figcaption>
                            </figure>
                            <figure className="reports__figure">
                              <img
                                src={caseStory.after}
                                alt={`${story.title} after`}
                                loading="lazy"
                                decoding="async"
                              />
                              <figcaption>After</figcaption>
                            </figure>
                          </div>
                        ) : (
                          <figure className="reports__figure reports__figure--single">
                            <img
                              src={caseStory.before}
                              alt={story.title}
                              loading="lazy"
                              decoding="async"
                            />
                          </figure>
                        )}
                      </div>
                    </Reveal>
                  ))}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="reports__empty">Patient success stories will appear here.</p>
        )}

        <Reveal className="reports__note">
          <p>
            <Info size={15} strokeWidth={1.5} aria-hidden="true" />
            Shared with patient consent for information only. Individual
            experiences vary; these images do not guarantee results or replace
            professional medical advice.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
