import { useCallback, useState } from 'react';
import { ArrowRight, Expand, Info } from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import Lightbox from './Lightbox.jsx';
import { galleryItems } from '../content/gallery.js';

export default function Gallery() {
  const [index, setIndex] = useState(null);

  const navigate = useCallback(
    (direction) => {
      setIndex((current) => {
        if (current === null) return current;
        const next = (current + direction + galleryItems.length) % galleryItems.length;
        return next;
      });
    },
    [],
  );

  return (
    <section
      className="section gallery"
      id="gallery"
      aria-labelledby="gallery-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Health awareness"
            tone="light"
            title={
              <>
                General Health <em>Information</em>
              </>
            }
            description="Browse health infographics shared for general awareness; they do not replace professional medical advice."
            id="gallery-title"
          />
        </Reveal>

        <div className="gallery__grid">
          {galleryItems.map((item, itemIndex) => (
            <Reveal
              key={item.id}
              className="gallery-item-wrap"
              delay={(itemIndex % 3) * 0.05}
            >
              <button
                type="button"
                className="gallery-item"
                onClick={() => setIndex(itemIndex)}
                aria-label={`Open image: ${item.title}`}
                aria-haspopup="dialog"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                />
                <span className="gallery-item__veil" aria-hidden="true" />
                <span className="gallery-item__expand" aria-hidden="true">
                  <Expand size={16} strokeWidth={1.4} />
                </span>
                <span className="gallery-item__meta">
                  <span className="gallery-item__title">{item.title}</span>
                  <span className="gallery-item__caption">{item.caption}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal className="gallery__note" delay={0.1}>
          <p>
            <Info size={14} strokeWidth={1.5} aria-hidden="true" />
            These graphics are for general awareness and do not replace
            professional medical advice.
          </p>
          <a className="link-arrow link-arrow--light" href="#appointment">
            Visit us by appointment
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </Reveal>
      </div>

      <Lightbox
        items={galleryItems}
        index={index}
        onClose={() => setIndex(null)}
        onNavigate={navigate}
      />
    </section>
  );
}
