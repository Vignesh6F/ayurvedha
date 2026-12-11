import { ArrowDownRight, ArrowRight, Leaf, MessagesSquare, Sprout } from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { LeafBranch } from './Decor.jsx';

const pillars = [
  {
    icon: MessagesSquare,
    title: 'Begin with listening',
    text: 'A considered conversation about your routines, concerns and goals — without rushing to a conclusion.',
  },
  {
    icon: Sprout,
    title: 'See the whole person',
    text: 'Traditional Siddha assessment looks at the relationship between body, mind, season and daily life.',
  },
  {
    icon: Leaf,
    title: 'Offer practical guidance',
    text: 'A few realistic steps that fit your life are more useful than an elaborate plan you cannot sustain.',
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
                src="/images/about-siddha-treatment.jpg"
                alt="A patient receiving a traditional oil therapy in a Siddha clinic"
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
              eyebrow="Our philosophy"
              title={
                <>
                  Ancient Wisdom.
                  <br />
                  <em>Natural Wellness.</em>
                </>
              }
              description="Discover a holistic approach to wellbeing inspired by the traditional principles of Siddha. Our approach focuses on understanding individual needs and providing personalised care."
              align="left"
              id="about-title"
            />
          </Reveal>

          <Reveal delay={0.08}>
            <p className="about__intro">
              Siddha invites us to look at wellbeing as a whole: how we rest,
              what we eat, how we move and how we meet the demands of daily
              life. Our role is to listen carefully, explain the tradition
              clearly and help you find a rhythm that feels sustainable.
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
              Wellbeing begins with balance — in rest, nourishment, movement and
              attention.
              <cite>Our approach to care</cite>
            </blockquote>
          </Reveal>

          <Reveal delay={0.26}>
            <a className="link-arrow" href="#treatments">
              Learn more about the wisdom of Siddha
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
