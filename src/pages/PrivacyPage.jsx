import { Link } from 'react-router-dom';
import LegalPage from './LegalPage.jsx';
import { clinic } from '../content/site.js';

const sections = [
  {
    heading: 'Information we collect',
    paragraphs: [
      'When you request an appointment, we may collect your name, mobile number, email address, preferred treatment, preferred date and time, and any message you choose to share.',
      'Please do not send sensitive medical information through this website. A conversation with a qualified practitioner is the appropriate place to discuss health concerns.',
    ],
  },
  {
    heading: 'How we use your information',
    paragraphs: [
      'We use the information you provide only to respond to your appointment request, confirm availability and communicate with you about your visit.',
      'We do not sell your personal information. We do not use it for unrelated marketing without your permission.',
    ],
  },
  {
    heading: 'Cookies and analytics',
    paragraphs: [
      'This template does not set advertising cookies. If analytics or booking tools are added, this policy should be updated to describe them and any consent choices.',
    ],
  },
  {
    heading: 'How long we keep information',
    paragraphs: [
      'Appointment enquiries should be kept only as long as needed to respond and maintain appropriate records. Set a specific retention period with the clinic before publishing.',
    ],
  },
  {
    heading: 'Your choices',
    paragraphs: [
      'You may ask us to access, correct or delete the personal information you have shared with us, subject to any legal record-keeping requirements.',
    ],
  },
  {
    heading: 'Contact us',
    paragraphs: [
      `For privacy questions, contact the clinic at ${clinic.email} or ${clinic.phoneDisplay}. These contact details are placeholders and must be replaced before launch.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy"
      title="Privacy Policy"
      metaTitle="Privacy Policy"
      intro="This policy explains, in broad terms, how a clinic website of this kind may handle personal information. The final policy should reflect the clinic’s actual practices and applicable law."
      sections={sections}
    >
      <p className="legal__updated">Last updated: [date to be confirmed]</p>
      <p className="legal__related">
        Read our <Link to="/terms">Terms &amp; Conditions</Link>.
      </p>
    </LegalPage>
  );
}
