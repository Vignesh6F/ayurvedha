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
import SocialFloat from './components/SocialFloat.jsx';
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

    const handleSectionLink = (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const id = link.getAttribute('href')?.slice(1);
      const element = id ? document.getElementById(id) : null;
      if (!element) return;

      event.preventDefault();
      element.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}`,
      );
    };

    document.addEventListener('click', handleSectionLink);

    if (location.state?.scrollTo) {
      const id = location.state.scrollTo;
      const timer = window.setTimeout(() => scrollToId(id), 60);
      return () => {
        window.clearTimeout(timer);
        document.removeEventListener('click', handleSectionLink);
      };
    }

    if (location.hash) {
      const id = location.hash.replace('#', '');
      const timer = window.setTimeout(() => scrollToId(id), 60);
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}`,
      );
      return () => {
        window.clearTimeout(timer);
        document.removeEventListener('click', handleSectionLink);
      };
    }

    jumpToTop();
    return () => document.removeEventListener('click', handleSectionLink);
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
      <SocialFloat />
      <WhatsAppFloat />
    </BookingProvider>
  );
}
