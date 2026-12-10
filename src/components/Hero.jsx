import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Leaf,
  MoveDown,
} from 'lucide-react';
import Picture from './Picture.jsx';
import { LeafBranch, SunRings } from './Decor.jsx';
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

function HeroVisual({ reduce }) {
  const visualRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20, mass: 0.6 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20, mass: 0.6 });

  const frameX = useTransform(springX, [-0.5, 0.5], [-8, 8]);
  const frameY = useTransform(springY, [-0.5, 0.5], [-6, 6]);
  const brassX = useTransform(springX, [-0.5, 0.5], [16, -16]);
  const brassY = useTransform(springY, [-0.5, 0.5], [12, -12]);
  const herbsX = useTransform(springX, [-0.5, 0.5], [-20, 20]);
  const herbsY = useTransform(springY, [-0.5, 0.5], [-14, 14]);
  const lotusX = useTransform(springX, [-0.5, 0.5], [10, -10]);
  const mortarX = useTransform(springX, [-0.5, 0.5], [-12, 12]);

  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ['start start', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 54]);
  const parallaxRise = useTransform(scrollYProgress, [0, 1], [0, -34]);

  const handlePointerMove = (event) => {
    if (reduce) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = visualRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={visualRef}
      className="hero-visual"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <SunRings className="hero-visual__sun-rings" />
      <div className="hero-visual__halo" aria-hidden="true" />
      <div className="hero-visual__ring" aria-hidden="true" />

      <motion.div
        className="hero-frame"
        style={reduce ? undefined : { x: frameX, y: frameY }}
      >
        <motion.div
          className="hero-frame__image"
          style={reduce ? undefined : { y: parallaxY }}
        >
          <Picture
            name="hero-kerala"
            alt="Kerala backwaters and traditional wooden architecture in soft evening light (illustrative)"
            width={1200}
            height={1500}
            variants={[800]}
            sizes="(max-width: 1024px) 78vw, 430px"
            loading="eager"
            fetchPriority="high"
            fallback="jpg"
          />
        </motion.div>
        <div className="hero-frame__veil" aria-hidden="true" />
        <div className="hero-frame__caption">
          <div>
            <span className="hero-frame__place">Kerala, India</span>
            <span className="hero-frame__note">A tradition rooted in place</span>
          </div>
          <span className="hero-frame__seal" aria-hidden="true">
            <Leaf size={16} strokeWidth={1.3} />
          </span>
        </div>
      </motion.div>

      <motion.figure
        className="float-card float-card--brass"
        style={reduce ? undefined : { x: brassX, y: brassY }}
      >
        <div className="float-card__inner">
          <div className="float-card__img">
            <Picture
              name="hero-brass"
              alt="Traditional brass vessel used in herbal preparations (illustrative)"
              width={640}
              height={800}
              sizes="170px"
              loading="eager"
            />
          </div>
          <figcaption>
            Brass & botanicals
            <small>Traditional preparations</small>
          </figcaption>
        </div>
      </motion.figure>

      <motion.figure
        className="float-card float-card--herbs"
        style={reduce ? undefined : { x: herbsX, y: herbsY }}
      >
        <div className="float-card__inner">
          <div className="float-card__img">
            <Picture
              name="hero-herbs"
              alt="Medicinal herbs and botanicals (illustrative)"
              width={640}
              height={480}
              sizes="185px"
              loading="eager"
            />
          </div>
          <figcaption>
            Herbal wisdom
            <small>Selected with care</small>
          </figcaption>
        </div>
      </motion.figure>

      <motion.figure
        className="hero-lotus"
        style={reduce ? undefined : { x: lotusX, y: parallaxRise }}
      >
        <Picture
          name="hero-lotus"
          alt="Lotus flower in soft natural light (illustrative)"
          width={600}
          height={600}
          sizes="120px"
        />
        <figcaption className="sr-only">Lotus flower</figcaption>
      </motion.figure>

      <motion.figure
        className="hero-mortar"
        style={reduce ? undefined : { x: mortarX, y: parallaxRise }}
      >
        <Picture
          name="hero-mortar"
          alt="Traditional stone mortar and pestle (illustrative)"
          width={480}
          height={600}
          sizes="140px"
        />
        <figcaption>
          Stone-ground
          <small>Slow preparation</small>
        </figcaption>
      </motion.figure>

      <LeafBranch className="hero-branch hero-branch--top" />
      <LeafBranch className="hero-branch hero-branch--bottom" />
      <div className="hero-particles" aria-hidden="true">
        {Array.from({ length: 7 }).map((_, index) => (
          <span key={index} />
        ))}
      </div>
      <span className="hero-visual__vertical" aria-hidden="true">
        Siddha · Kerala
      </span>
    </div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true" />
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

        <motion.div
          className="hero__visual-wrap"
          initial={reduce ? false : { opacity: 0, scale: 0.97 }}
          animate={reduce ? false : { opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroVisual reduce={reduce} />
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
