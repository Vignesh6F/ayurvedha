import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import Treatments from '../components/Treatments.jsx';
import WhyChooseUs from '../components/WhyChooseUs.jsx';
import Doctors from '../components/Doctors.jsx';
import Wellness from '../components/Wellness.jsx';
import Gallery from '../components/Gallery.jsx';
import Testimonials from '../components/Testimonials.jsx';
import Appointment from '../components/Appointment.jsx';
import Contact from '../components/Contact.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { clinicMeta } from '../content/site.js';

export default function Home() {
  useDocumentTitle(clinicMeta.title);

  return (
    <>
      <Hero />
      <About />
      <Treatments />
      <WhyChooseUs />
      <Doctors />
      <Wellness />
      <Gallery />
      <Testimonials />
      <Appointment />
      <Contact />
    </>
  );
}
