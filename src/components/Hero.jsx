import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { personal } from '../data/data';
import styles from '../styles/Hero.module.css';

const ROLES = [
  'IT Engineering Student',    2000,
  'Full Stack Developer',      2000,
  'AI/ML Enthusiast',          2000,
  'Freelance Developer',       2000,
  'Impact-Driven Builder',     2000,
];

/* staggered children */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function Hero() {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className={styles.hero}>
      <div className="container">
        <motion.div
          className={styles.inner}
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.div className={styles.greeting} variants={item}>
            <span className={styles.dot} />
            Available for opportunities
          </motion.div>

          <motion.h1 className={styles.heading} variants={item}>
            Hi, I&apos;m Shaili Vishwakarma.
          </motion.h1>

          <motion.div className={styles.typingRow} variants={item}>
            <TypeAnimation
              sequence={ROLES}
              wrapper="span"
              speed={52}
              repeat={Infinity}
              className={styles.typingAccent}
            />
          </motion.div>

          <motion.p className={styles.tagline} variants={item}>
            I build things that matter — from clinical AI systems to real-world web products.
          </motion.p>

          <motion.div className={styles.ctas} variants={item}>
            <button
              className={styles.btnPrimary}
              onClick={() => scrollTo('#projects')}
            >
              View My Work
            </button>
            <a
              href={personal.resume}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnSecondary}
            >
              Download Resume
            </a>
          </motion.div>

          <motion.div
            className={styles.scrollNudge}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.7 }}
          >
            <span className={styles.scrollLine} />
            Scroll to explore
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
