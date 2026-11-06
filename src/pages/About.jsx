import { useState } from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import {
  FaGithub, FaLinkedin, FaTwitter, FaInstagram,
  FaEnvelope, FaFileAlt, FaArrowRight,
} from 'react-icons/fa';
import PageWrapper from '../components/PageWrapper';
import { personal, skills, projects, hackathons, certifications } from '../data/data';
import { highlight } from '../utils/highlight';
import styles from '../styles/About.module.css';

const totalTech     = Object.values(skills).flat().length;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

/* subtle float keyframe handled via CSS */

export default function About() {
  const [imgErr, setImgErr] = useState(false);
  const firstName = personal.name.split(' ')[0];
  const lastName  = personal.name.split(' ').slice(1).join(' ');
  const stats = [
    { k: String(projects.length).padStart(2, '0'), l: 'Projects' },
    { k: String(hackathons.length).padStart(2, '0'), l: 'Finalist' },
    { k: '9.06', l: 'CGPA' },
    { k: `${totalTech}+`, l: 'Stack' },
  ];

  return (
    <PageWrapper>
      <motion.div variants={stagger} initial="hidden" animate="show">

        <div className={styles.hero}>
          <motion.div className={styles.heroCopy} variants={fadeUp}>
            <p className={styles.kicker}>
              <span>03</span>
              Third year · IT Engineering
            </p>
            <h1 className={styles.heroName}>
              <span className={styles.first}>{firstName}</span>
              <span className={styles.last}>{lastName}</span>
            </h1>
            <p className={styles.heroRole}>
              Full-stack engineer working across AI systems, data infrastructure, and production software.
            </p>
            <p className={styles.heroMeta}>{personal.role} · {certifications.length} certifications</p>

            <div className={styles.heroCtas}>
              <NavLink to="/projects" className={styles.btnPrimary}>
                Selected work <FaArrowRight size={11} />
              </NavLink>
              <a href={personal.resume} className={styles.btnOutline} target="_blank" rel="noopener noreferrer">
                Resume
              </a>
            </div>

            <div className={styles.socialRow}>
              <a href={personal.github}    target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="GitHub"><FaGithub /></a>
              <a href={personal.linkedin}  target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn"><FaLinkedin /></a>
              <a href={personal.twitter}   target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Twitter"><FaTwitter /></a>
              <a href={personal.instagram} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Instagram"><FaInstagram /></a>
              <a href={`mailto:${personal.email}`} className={styles.socialLink} aria-label="Email"><FaEnvelope /></a>
              <a href={personal.resume} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Resume"><FaFileAlt /></a>
            </div>
          </motion.div>

          <motion.div className={styles.portraitCol} variants={fadeUp}>
            <div className={styles.frame}>
              <span className={styles.corner} data-c="tl" />
              <span className={styles.corner} data-c="tr" />
              <span className={styles.corner} data-c="bl" />
              <span className={styles.corner} data-c="br" />
              <div className={styles.photo}>
                {!imgErr
                  ? (
                    <img
                      src={personal.photo}
                      alt={personal.name}
                      onError={() => setImgErr(true)}
                      draggable="false"
                      onContextMenu={(e) => e.preventDefault()}
                      loading="eager"
                    />
                  )
                  : (
                    <div className={styles.photoFallback}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </div>
                  )
                }
              </div>
              <p className={styles.frameCaption}>TCET Mumbai · 2024–2028</p>
            </div>
            <dl className={styles.stats}>
              {stats.map(({ k, l }) => (
                <div key={l} className={styles.stat}>
                  <dt>{l}</dt>
                  <dd>{k}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>

        {/* ── Dark section: Bio + Skills ── */}
        <motion.div className={styles.darkSection} variants={fadeUp}>
          <div className={styles.bioWrap}>
            <span className={styles.darkEyebrow}>About Me</span>
            <h2 className={styles.darkTitle}>Who I am</h2>
            <div className={styles.bioBlock}>
              {personal.bio.map((para, i) => (
                <p key={i} className={styles.bio}>{highlight(para, styles.bioKw)}</p>
              ))}
            </div>
          </div>

          <div className={styles.skillsWrap}>
            <span className={styles.darkEyebrow}>Skills</span>
            <h2 className={styles.darkTitle}>What I work with</h2>
            <div className={styles.skillsGrid}>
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
            </div>
          </div>
        </motion.div>

      </motion.div>
    </PageWrapper>
  );
}
