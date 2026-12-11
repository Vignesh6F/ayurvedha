import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll.js';
import { useFocusTrap } from '../hooks/useFocusTrap.js';

export default function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const open = index !== null && index >= 0;
  const item = open ? items[index] : null;

  useLockBodyScroll(open);
  useFocusTrap(ref, open, onClose);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNavigate(1);
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onNavigate(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onNavigate]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && item ? (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Image gallery: ${item.title}`}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.25 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <div ref={ref} className="lightbox__inner">
            <div className="lightbox__top">
              <span className="lightbox__counter">
                {String(index + 1).padStart(2, '0')}
                <span aria-hidden="true"> / </span>
                {String(items.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                className="lightbox__close"
                onClick={onClose}
                aria-label="Close image viewer"
              >
                <X size={22} strokeWidth={1.4} />
              </button>
            </div>

            <div className="lightbox__stage" onMouseDown={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="lightbox__nav lightbox__nav--prev"
                onClick={() => onNavigate(-1)}
                aria-label="Previous image"
              >
                <ChevronLeft size={24} strokeWidth={1.4} />
              </button>

              <AnimatePresence mode="wait">
                <motion.figure
                  key={item.id}
                  className="lightbox__figure"
                  initial={reduce ? false : { opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  {item.type === 'video' ? (
                    <video
                      src={item.src}
                      aria-label={item.alt}
                      controls
                      playsInline
                      preload="metadata"
                    />
                  ) : (
                    <img
                      src={item.src || `/images/${item.image}.webp`}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      decoding="async"
                    />
                  )}
                  <figcaption>
                    <span className="lightbox__title">{item.title}</span>
                    <span className="lightbox__caption">{item.caption}</span>
                    <span className="lightbox__disclaimer">
                      {item.disclaimer}
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>

              <button
                type="button"
                className="lightbox__nav lightbox__nav--next"
                onClick={() => onNavigate(1)}
                aria-label="Next image"
              >
                <ChevronRight size={24} strokeWidth={1.4} />
              </button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
