import {
  createContext,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react';

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [preferredTreatment, setPreferredTreatment] = useState('');
  const timeoutRef = useRef(null);

  const value = useMemo(() => {
    const requestBooking = (treatment = '') => {
      if (treatment) setPreferredTreatment(treatment);
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => {
        const section = document.getElementById('appointment');
        if (!section) return;
        const prefersReduced = window.matchMedia(
          '(prefers-reduced-motion: reduce)',
        ).matches;
        section.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'start',
        });
      }, 80);
    };

    return {
      preferredTreatment,
      setPreferredTreatment,
      requestBooking,
    };
  }, [preferredTreatment]);

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used inside BookingProvider');
  }
  return context;
}
