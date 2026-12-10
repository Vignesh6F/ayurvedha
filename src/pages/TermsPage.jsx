import { Link } from 'react-router-dom';
import LegalPage from './LegalPage.jsx';
import { clinic } from '../content/site.js';

const sections = [
  {
    heading: 'Using this website',
    paragraphs: [
      'This website provides general information about the clinic and its wellness services. By using it, you agree to use it lawfully and not to interfere with its operation or security.',
    ],
  },
  {
    heading: 'Appointments and availability',
    paragraphs: [
      'Submitting an appointment request does not create a confirmed booking. The clinic will contact you to confirm availability and any details required before your visit.',
      'If the online booking integration is not configured, the form will clearly indicate that no request has been sent and will offer a direct contact option.',
    ],
  },
  {
    heading: 'Wellness information, not medical advice',
    paragraphs: [
      'Content on this website is educational and wellness-oriented. It is not medical advice, diagnosis or emergency care, and it does not replace consultation with a qualified medical professional.',
      'Siddha therapies are complementary practices. Suitability is determined only through an appropriate consultation, and the clinic may decline a therapy where it is not appropriate.',
    ],
  },
  {
    heading: 'Intellectual property',
    paragraphs: [
      'The clinic name, logo, written content and design are the property of their respective owners unless otherwise stated. Photography and other assets are credited on the Image Credits page.',
    ],
  },
  {
    heading: 'Third-party links',
    paragraphs: [
      'This website may link to third-party services such as maps, social platforms or WhatsApp. Those services have their own terms and privacy practices. The clinic is not responsible for their content or availability.',
    ],
  },
  {
    heading: 'Changes to these terms',
    paragraphs: [
      'These terms may be updated as the website or services evolve. The current version should always be available on this page with a clear “last updated” date.',
    ],
  },
  {
    heading: 'Contact',
    paragraphs: [
      `Questions about these terms can be sent to ${clinic.email}. This email address is a placeholder and must be replaced with a verified clinic contact before launch.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Terms"
      title="Terms & Conditions"
      metaTitle="Terms & Conditions"
      intro="These template terms outline the intended use of the website and the limits of the information it provides. Adapt them with legal advice before publishing."
      sections={sections}
    >
      <p className="legal__updated">Last updated: [date to be confirmed]</p>
      <p className="legal__related">
        Read our <Link to="/privacy">Privacy Policy</Link>.
      </p>
    </LegalPage>
  );
}
