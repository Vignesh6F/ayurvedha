import { useEffect } from 'react';

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

/**
 * Restores focus on close and keeps keyboard focus inside the dialog.
 * Use together with role="dialog" and aria-modal="true".
 */
export function useFocusTrap(ref, active, onClose) {
  useEffect(() => {
    if (!active) return undefined;

    const node = ref.current;
    const previouslyFocused = document.activeElement;

    const focusFirst = () => {
      if (!node) return;
      const focusables = Array.from(node.querySelectorAll(FOCUSABLE)).filter(
        (element) =>
          element instanceof HTMLElement &&
          element.offsetParent !== null,
      );
      const target = focusables[0] ?? node;
      target.focus?.({ preventScroll: true });
    };

    const timer = window.setTimeout(focusFirst, 40);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose?.();
        return;
      }

      if (event.key !== 'Tab' || !node) return;

      const focusables = Array.from(node.querySelectorAll(FOCUSABLE)).filter(
        (element) =>
          element instanceof HTMLElement &&
          element.offsetParent !== null,
      );

      if (focusables.length === 0) {
        event.preventDefault();
        node.focus?.();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', onKeyDown);
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus?.({ preventScroll: true });
      }
    };
  }, [active, onClose, ref]);
}
