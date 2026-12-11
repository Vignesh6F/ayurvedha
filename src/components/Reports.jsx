import { Info } from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { reports } from '../content/reports.js';

export default function Reports() {
  return (
    <section
      className="section reports"
      id="reports"
      aria-labelledby="reports-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Patient reports"
            title={
              <>
                Before &amp; <em>After</em>
              </>
            }
            description="Anonymized, consented patient reports shared for general information."
            id="reports-title"
          />
        </Reveal>

        {reports.length ? (
          <div className="reports__grid">
            {reports.map((report) => (
              <article className="reports__group" key={report.id}>
                <h3>{report.title}</h3>
                <div className="reports__cases">
                  {report.cases.map((caseReport, caseIndex) => (
                    <Reveal
                      className="reports__case-wrap"
                      key={caseReport.id}
                      delay={(caseIndex % 3) * 0.04}
                    >
                      <div className="reports__case">
                        {report.cases.length > 1 ? (
                          <h4>Case {String(caseIndex + 1).padStart(2, '0')}</h4>
                        ) : null}
                        <div className="reports__pair">
                          <figure className="reports__figure">
                            <img
                              src={caseReport.before}
                              alt={`${report.title} before`}
                              loading="lazy"
                              decoding="async"
                            />
                            <figcaption>Before</figcaption>
                          </figure>
                          <figure className="reports__figure">
                            {caseReport.after ? (
                              <img
                                src={caseReport.after}
                                alt={`${report.title} after`}
                                loading="lazy"
                                decoding="async"
                              />
                            ) : (
                              <div
                                className="reports__image-placeholder"
                                aria-label="After image not uploaded"
                              >
                                After image not uploaded
                              </div>
                            )}
                            <figcaption>After</figcaption>
                          </figure>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="reports__empty">Patient reports will appear here.</p>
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
