import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Logo from '../components/Logo.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { clinic } from '../content/site.js';

export default function NotFoundPage() {
  useDocumentTitle(`Page not found | ${clinic.name}`);

  return (
    <section className="not-found">
      <div className="container not-found__inner">
        <Logo tone="dark" />
        <p className="eyebrow">404</p>
        <h1>This path is a little overgrown.</h1>
        <p>
          The page you are looking for does not exist. Return to the homepage to
          continue exploring.
        </p>
        <Link className="btn btn--gold" to="/">
          Return Home
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
