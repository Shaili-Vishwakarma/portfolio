import { useState } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import PageWrapper from '../components/PageWrapper';
import { personal, skills } from '../data/data';
import { highlight } from '../utils/highlight';
import styles from '../styles/About.module.css';
import kwStyles from '../styles/Highlight.module.css';

const ROLES = [
  'IT Engineering Student',  2000,
  'Full Stack Developer',    2000,
  'AI/ML Enthusiast',        2000,
  'Freelance Developer',     2000,
  'Impact-Driven Builder',   2000,
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.48, ease: [0.25, 0.46, 0.45, 0.94] } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

export default function About() {
  const [imgErr, setImgErr] = useState(false);

  return (
    <PageWrapper>
      <motion.div variants={stagger} initial="hidden" animate="show">

        {/* ── Hero: photo circle + intro ── */}
        <motion.div className={styles.heroBlock} variants={fadeUp}>
          {/* Face circle */}
          <div className={styles.photoWrap}>
            <div className={styles.photo}>
              {!imgErr
                ? <img
                    src={personal.photo}
                    alt={personal.name}
                    onError={() => setImgErr(true)}
                  />
                : (
                  <div className={styles.photoFallback}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    <span>Photo</span>
                  </div>
                )
              }
            </div>
          </div>

          {/* Text */}
          <div className={styles.heroText}>
            <span className={styles.statusBadge}>
              <span className={styles.dot} /> Open to opportunities
            </span>
            <h1 className={styles.heroName}>{personal.name}</h1>
            <div className={styles.typingRow}>
              <TypeAnimation
                sequence={ROLES}
                wrapper="span"
                speed={52}
                repeat={Infinity}
                className={styles.typingAccent}
              />
            </div>
            <div className={styles.heroCtas}>
              <a
                href={personal.resume}
                target="_blank"
                rel="noreferrer"
                className={styles.btnPrimary}
              >
                Download Resume
              </a>
            </div>
          </div>
        </motion.div>

        {/* ── Divider ── */}
        <motion.hr className={styles.divider} variants={fadeUp} />

        {/* ── Bio & tags ── */}
        <motion.span className="eyebrow" variants={fadeUp}>About Me</motion.span>
        <motion.h2 className="page-title" variants={fadeUp}>Who I am</motion.h2>

        <motion.p className={styles.bio} variants={fadeUp}>
          {highlight(personal.bio, kwStyles.kw)}
        </motion.p>

        <motion.div className={styles.tags} variants={fadeUp}>
          {personal.tags.map(tag => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </motion.div>

        {/* ── Divider ── */}
        <motion.hr className={styles.divider} variants={fadeUp} />

        {/* ── Skills ── */}
        <motion.span className="eyebrow" variants={fadeUp}>Skills</motion.span>
        <motion.h2 className="page-title" variants={fadeUp}>What I <span>work with</span></motion.h2>

        <motion.div className={styles.skillsGrid} variants={fadeUp}>
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className={styles.skillGroup}>
              <p className={styles.skillGroupLabel}>{category}</p>
              <div className={styles.skillPills}>
                {items.map(item => (
                  <span key={item} className={styles.skillPill}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

      </motion.div>
    </PageWrapper>
  );
}
