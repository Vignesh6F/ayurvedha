import { useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll.js';
import { useFocusTrap } from '../hooks/useFocusTrap.js';

export default function Modal({
  open,
  onClose,
  children,
  title,
  eyebrow,
  size = 'md',
  className = '',
}) {
  const panelRef = useRef(null);
  const generatedId = useId();
  const titleId = `modal-title-${generatedId}`;
  const reduce = useReducedMotion();

  useLockBodyScroll(open);
  useFocusTrap(panelRef, open, onClose);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          className="modal"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.25 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose?.();
          }}
        >
          <motion.div
            ref={panelRef}
            className={`modal__panel modal__panel--${size} ${className}`.trim()}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            initial={reduce ? false : { opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              className="modal__close"
              onClick={onClose}
              aria-label="Close dialog"
            >
              <X size={20} strokeWidth={1.5} />
            </button>
            <div className="sr-only">
              <h2 id={titleId}>{title ?? 'Dialog'}</h2>
            </div>
            {eyebrow ? <p className="eyebrow modal__eyebrow">{eyebrow}</p> : null}
            {children}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
