import { ArrowDownRight, ArrowRight, Leaf, MessagesSquare, Sprout } from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { LeafBranch } from './Decor.jsx';

const pillars = [
  {
    icon: MessagesSquare,
    title: 'Noi Naadi',
    text: 'Diagnose the exact nature of the illness through its clinical signs and symptoms.',
  },
  {
    icon: Sprout,
    title: 'Noi Mudhal Naadi',
    text: 'Trace the root cause, including diet, lifestyle, environment and underlying imbalances.',
  },
  {
    icon: Leaf,
    title: 'Adhu Thanikkum Vaai Naadi',
    text: 'Identify the appropriate line of treatment or remedy to pacify the condition.',
  },
  {
    icon: ArrowRight,
    title: 'Vaaippach Cheyal',
    text: 'Administer treatment accurately, according to the patient’s constitution and the season.',
  },
];

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container about__grid">
        <Reveal className="about__media">
          <div className="about__media-inner">
            <div className="about__image-main">
              <img
                src="/images/thiruvalluvar.jpeg"
                alt="thiruvalluvar, the Tamil poet and philosopher, author of the Thirukkural"
                width={1488}
                height={1057}
                loading="lazy"
                decoding="async"
              />
            </div>
            <span className="about__frame-line" aria-hidden="true" />
          </div>
          <LeafBranch className="about__branch" />
        </Reveal>

        <div className="about__content">
          <Reveal>
            <SectionHeading
              eyebrow="Thirukkural 948"
              title={
                <>
                  The Siddha Approach
                  <br />
                  <em>Diagnose the Root Cause.</em>
                </>
              }
              description="“Diagnose the disease, diagnose its cause, find the remedy, and administer it at the right time.”"
              align="left"
              id="about-title"
            />
          </Reveal>

          <Reveal delay={0.08}>
            <p className="about__intro">
              From the chapter Marundhu (Medicine), Thiruvalluvar outlines a
              four-step clinical approach that structures Siddha pathology as
              Noi Naadal and Noi Mudhal Naadal. Rather than merely suppressing
              symptoms, Siddha physicians consider the three humors — Vali,
              Azhal and Iyam — and the 96 basic principles of Thathuvam.
            </p>
          </Reveal>

          <div className="about__pillars">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal
                  key={pillar.title}
                  className="about__pillar"
                  delay={0.1 + index * 0.07}
                >
                  <span className="about__pillar-icon" aria-hidden="true">
                    <Icon size={19} strokeWidth={1.35} />
                  </span>
                  <div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.2}>
            <blockquote className="about__quote">
              <span className="about__quote-mark" aria-hidden="true">
                <ArrowDownRight size={18} strokeWidth={1.4} />
              </span>
              Envagai Thervu: Naadi, Sparisam, Naa, Niram, Mozhi, Vizhi,
              Malam and Moothiram guide the assessment of each individual.
              <cite>Traditional Siddha diagnostic examinations</cite>
            </blockquote>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
