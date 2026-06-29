import { useState } from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaEnvelope, FaFileAlt, FaArrowRight, FaTrophy } from 'react-icons/fa';
import PageWrapper from '../components/PageWrapper';
import { personal, skills } from '../data/data';
import { highlight } from '../utils/highlight';
import styles from '../styles/About.module.css';
import kwStyles from '../styles/Highlight.module.css';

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
                      <circle cx="12" cy="7" r="8" />
                    </svg>
                    <span>Photo</span>
                  </div>
                )
              }
            </div>
          </div>

          {/* Text */}
          <div className={styles.heroText}>
            <h1 className={styles.heroName}>{personal.name}</h1>
            <div className={styles.typingRow}>
              <span className={styles.typingAccent}>Full Stack Developer · AI/ML · Freelancer</span>
            </div>
            <div className={styles.heroCtas}>
              <a href={personal.github}    target="_blank" rel="noreferrer" className={styles.socialLink} aria-label="GitHub"><FaGithub /></a>
              <a href={personal.linkedin}  target="_blank" rel="noreferrer" className={styles.socialLink} aria-label="LinkedIn"><FaLinkedin /></a>
              <a href={personal.twitter}   target="_blank" rel="noreferrer" className={styles.socialLink} aria-label="Twitter"><FaTwitter /></a>
              <a href={personal.instagram} target="_blank" rel="noreferrer" className={styles.socialLink} aria-label="Instagram"><FaInstagram /></a>
              <a href={`mailto:${personal.email}`} className={styles.socialLink} aria-label="Email"><FaEnvelope /></a>
              <a href={personal.resume} target="_blank" rel="noreferrer" className={styles.socialLink} aria-label="Resume"><FaFileAlt /></a>
            </div>
          </div>
        </motion.div>

        {/* ── Bio & tags ── */}
        <br />
        <br />
        <motion.span className="eyebrow" variants={fadeUp}>About Me</motion.span>
        <motion.h2 className="page-title" variants={fadeUp}>Who I am</motion.h2>

        <motion.div className={styles.bioBlock} variants={fadeUp}>
          {personal.bio.map((para, i) => (
            <p key={i} className={styles.bio}>{highlight(para, kwStyles.kw)}</p>
          ))}
        </motion.div>

        {/* ── CTA Buttons ── */}
        <motion.div className={styles.ctaRow} variants={fadeUp}>
          <NavLink to="/projects" className={styles.btnPrimary}>
            View My Projects <FaArrowRight size={12} />
          </NavLink>
          <NavLink to="/achievements" className={styles.btnSecondary}>
            <FaTrophy size={12} /> Experience &amp; Achievements
          </NavLink>
        </motion.div>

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
