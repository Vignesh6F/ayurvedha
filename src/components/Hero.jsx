import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Leaf,
  MoveDown,
} from 'lucide-react';
import { trustPoints } from '../content/site.js';

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <video
          className="hero__bg-video"
          autoPlay={!reduce}
          muted
          playsInline
          preload="metadata"
          onLoadedMetadata={(event) => {
            event.currentTarget.playbackRate = 0.5;
          }}
        >
          <source
            src="/videos/Create_Ayurveda_clinic_video_2c007b0c_gwr_video_mvp.mp4"
            type="video/mp4"
          />
        </video>
      </div>
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__grain" aria-hidden="true" />

      <div className="container hero__inner">
        <motion.div
          className="hero__copy"
          variants={reduce ? undefined : container}
          initial={reduce ? false : 'hidden'}
          animate={reduce ? false : 'show'}
        >
          <motion.p className="hero__eyebrow" variants={reduce ? undefined : item}>
            <span className="hero__eyebrow-line" aria-hidden="true" />
            Traditional Siddha
            <Leaf size={14} strokeWidth={1.3} aria-hidden="true" />
          </motion.p>

          <motion.h1
            className="hero__title"
            id="hero-title"
            variants={reduce ? undefined : item}
          >
            <span className="hero__title-line">Rediscover Wellness</span>
            <span className="hero__title-line">Through the Wisdom</span>
            <span className="hero__title-line">
              of <em>Siddha</em>
            </span>
          </motion.h1>

          <motion.p
            className="hero__lead"
            variants={reduce ? undefined : item}
          >
            Experience traditional Siddha care through personalised
            consultations, natural wellness practices and a holistic approach to
            wellbeing.
          </motion.p>

          <motion.div
            className="hero__actions"
            variants={reduce ? undefined : item}
          >
            <a className="btn btn--gold btn--lg" href="#appointment">
              Book an Appointment
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a className="btn btn--outline-light btn--lg" href="#treatments">
              Explore Treatments
            </a>
          </motion.div>

          <motion.ul
            className="hero__trust"
            variants={reduce ? undefined : item}
            aria-label="Our approach"
          >
            {trustPoints.map((point) => (
              <li key={point}>
                <span className="hero__trust-icon" aria-hidden="true">
                  <Check size={12} strokeWidth={2} />
                </span>
                {point}
              </li>
            ))}
          </motion.ul>
        </motion.div>

      </div>

      <div className="container hero__foot">
        <span className="hero__foot-item">
          <BadgeCheck size={14} strokeWidth={1.4} aria-hidden="true" />
          Traditional wisdom, considered care
        </span>
        <span className="hero__foot-item hero__foot-item--center">
          Ahara · Vihara · Aushadha
        </span>
        <a className="hero__foot-item hero__scroll" href="#about">
          <MoveDown size={14} strokeWidth={1.4} aria-hidden="true" />
          Scroll to explore
        </a>
      </div>
    </section>
  );
}
