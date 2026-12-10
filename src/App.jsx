import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import PrivacyPage from './pages/PrivacyPage.jsx';
import TermsPage from './pages/TermsPage.jsx';
import CreditsPage from './pages/CreditsPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import WhatsAppFloat from './components/WhatsAppFloat.jsx';
import { BookingProvider } from './context/BookingContext.jsx';

function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const jumpToTop = () => {
      const html = document.documentElement;
      const previous = html.style.scrollBehavior;
      html.style.scrollBehavior = 'auto';
      window.scrollTo(0, 0);
      html.style.scrollBehavior = previous;
    };

    const scrollToId = (id) => {
      const element = document.getElementById(id);
      if (!element) return;
      element.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    };

    if (location.state?.scrollTo) {
      const id = location.state.scrollTo;
      const timer = window.setTimeout(() => scrollToId(id), 60);
      return () => window.clearTimeout(timer);
    }

    if (location.hash) {
      const id = location.hash.replace('#', '');
      const timer = window.setTimeout(() => scrollToId(id), 60);
      return () => window.clearTimeout(timer);
    }

    jumpToTop();
  }, [location.pathname, location.hash, location.key, location.state]);

  return null;
}

export default function App() {
  return (
    <BookingProvider>
      <ScrollManager />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/credits" element={<CreditsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloat />
    </BookingProvider>
  );
}
