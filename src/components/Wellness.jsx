import { useState } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Info } from 'lucide-react';
import Picture from './Picture.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import Modal from './Modal.jsx';
import { featureArticle, secondaryArticles } from '../content/wellness.js';

export default function Wellness() {
  const [active, setActive] = useState(null);

  return (
    <section
      className="section wellness"
      id="wellness"
      aria-labelledby="wellness-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="The Siddha journal"
            title={
              <>
                Understand the <em>Wisdom of Siddha</em>
              </>
            }
            description="Gentle introductions to Siddha thinking, daily rhythms and the small practices that support a balanced life."
            id="wellness-title"
          />
        </Reveal>

        <Reveal className="wellness__feature" delay={0.08}>
          <div className="wellness__feature-media">
            <Picture
              name={featureArticle.image}
              alt={featureArticle.imageAlt}
              width={1000}
              height={1250}
              variants={[700]}
              sizes="(max-width: 900px) 92vw, 45vw"
            />
            <span className="wellness__feature-badge">Featured</span>
          </div>
          <div className="wellness__feature-content">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow__line" aria-hidden="true" />
              {featureArticle.category}
            </p>
            <h3>{featureArticle.title}</h3>
            <p>{featureArticle.excerpt}</p>
            <div className="wellness__feature-actions">
              <button
                type="button"
                className="btn btn--gold"
                onClick={() => setActive(featureArticle)}
              >
                Read Article
                <ArrowRight size={15} aria-hidden="true" />
              </button>
              <span className="wellness__read-time">
                <BookOpen size={14} strokeWidth={1.5} aria-hidden="true" />
                {featureArticle.readTime}
              </span>
            </div>
          </div>
        </Reveal>

        <div className="wellness__grid">
          {secondaryArticles.map((article, index) => (
            <Reveal
              key={article.slug}
              className="article-card-wrap"
              delay={(index % 4) * 0.06}
            >
              <article className="article-card">
                <button
                  type="button"
                  className="article-card__image"
                  onClick={() => setActive(article)}
                  aria-label={`Read ${article.title}`}
                >
                  <Picture
                    name={article.image}
                    alt={article.imageAlt}
                    width={900}
                    height={675}
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 23vw"
                  />
                  <span className="article-card__veil" aria-hidden="true" />
                  <span className="article-card__read">
                    Read
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </span>
                </button>
                <div className="article-card__body">
                  <p className="article-card__meta">
                    {article.category}
                    <span aria-hidden="true">·</span>
                    {article.readTime}
                  </p>
                  <h3>{article.title}</h3>
                  <p>{article.excerpt}</p>
                  <button
                    type="button"
                    className="article-card__link"
                    onClick={() => setActive(article)}
                  >
                    Read More
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="wellness__note" delay={0.1}>
          <p>
            <Info size={14} strokeWidth={1.5} aria-hidden="true" />
            Editorial content is for general education and is not medical advice.
            This section is data-driven and ready for a CMS or blog integration.
          </p>
        </Reveal>
      </div>

      <Modal
        open={Boolean(active)}
        onClose={() => setActive(null)}
        title={active ? active.title : 'Article'}
        size="lg"
        className="article-modal"
      >
        {active ? (
          <article className="article-modal__content">
            <div className="article-modal__media">
              <Picture
                name={active.image}
                alt={active.imageAlt}
                width={1000}
                height={1250}
                sizes="(max-width: 760px) 92vw, 60vw"
                loading="eager"
              />
            </div>
            <div className="article-modal__body">
              <p className="article-modal__meta">
                {active.category}
                <span aria-hidden="true">·</span>
                {active.readTime}
              </p>
              <h3>{active.title}</h3>
              {active.body.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
              <p className="article-modal__note">
                <Info size={15} strokeWidth={1.5} aria-hidden="true" />
                This article is educational and does not replace personalised
                medical advice. Speak with a qualified practitioner about your
                individual needs.
              </p>
              <div className="article-modal__actions">
                <a
                  className="btn btn--gold"
                  href="#appointment"
                  onClick={() => setActive(null)}
                >
                  Book a Consultation
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="btn btn--outline-dark"
                  onClick={() => setActive(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </article>
        ) : null}
      </Modal>
    </section>
  );
}
