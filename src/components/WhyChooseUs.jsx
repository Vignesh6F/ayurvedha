import { useRef } from 'react';
import {
  ArrowRight,
  HeartHandshake,
  Leaf,
  MessagesSquare,
  Sprout,
  Trees,
  UserRoundCheck,
} from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { Mandala } from './Decor.jsx';

const features = [
  {
    icon: Leaf,
    title: 'Traditional Siddha Principles',
    text: 'Care shaped by classical Siddha thinking, with each practice explained simply and in context.',
  },
  {
    icon: HeartHandshake,
    title: 'Personalised Wellness Approach',
    text: 'No one-size-fits-all packages. Guidance is adapted to your needs, comfort and everyday realities.',
  },
  {
    icon: UserRoundCheck,
    title: 'Experienced Practitioners',
    text: 'A professional, listening-led approach — with practitioner qualifications and profiles clearly presented.',
  },
  {
    icon: Sprout,
    title: 'Natural Wellness Practices',
    text: 'Traditional oils, herbs and simple daily routines, selected and explained with care.',
  },
  {
    icon: MessagesSquare,
    title: 'Patient-Centred Consultations',
    text: 'Time to ask questions, share concerns and understand your options before any therapy begins.',
  },
  {
    icon: Trees,
    title: 'Peaceful Healing Environment',
    text: 'A calm, private setting designed to help you slow down — from arrival to aftercare.',
  },
];

function FeatureCard({ feature, index }) {
  const ref = useRef(null);
  const Icon = feature.icon;

  const handlePointerMove = (event) => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    node.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <Reveal delay={(index % 3) * 0.06} className="feature-card-wrap">
      <article
        ref={ref}
        className="feature-card"
        onPointerMove={handlePointerMove}
      >
        <span className="feature-card__number" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="feature-card__icon" aria-hidden="true">
          <Icon size={22} strokeWidth={1.25} />
        </span>
        <h3>{feature.title}</h3>
        <p>{feature.text}</p>
        <span className="feature-card__spotlight" aria-hidden="true" />
      </article>
    </Reveal>
  );
}

export default function WhyChooseUs() {
  return (
    <section className="section why" id="why" aria-labelledby="why-title">
      <Mandala className="why__mandala" />
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="The difference"
            tone="light"
            title={
              <>
                Why Choose Our <em>Siddha Care?</em>
              </>
            }
            description="A considered balance of traditional knowledge, modern professionalism and genuine human attention."
            id="why-title"
          />
        </Reveal>

        <div className="why__grid">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>

        <Reveal className="why__cta" delay={0.1}>
          <p>
            Not sure where to begin? A wellness consultation is a gentle first
            step.
          </p>
          <a className="btn btn--outline-light" href="#appointment">
            Book a Consultation
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
