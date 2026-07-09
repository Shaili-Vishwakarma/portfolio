import { useState } from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import {
  FaGithub, FaLinkedin, FaTwitter, FaInstagram,
  FaEnvelope, FaFileAlt, FaArrowRight,
  FaCode, FaTrophy, FaFlask,
} from 'react-icons/fa';
import PageWrapper from '../components/PageWrapper';
import { personal, skills, projects, hackathons, certifications } from '../data/data';
import { highlight } from '../utils/highlight';
import styles from '../styles/About.module.css';
import kwStyles from '../styles/Highlight.module.css';

const totalTech     = Object.values(skills).flat().length;
const researchCount = projects.filter(p => p.status.toLowerCase().includes('research')).length;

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

  return (
    <PageWrapper>
      <motion.div variants={stagger} initial="hidden" animate="show">

        {/* ── Hero: centred, with absolutely-placed annotations ── */}
        <div className={styles.heroOuter}>

          {/* ── Floating annotations — do NOT affect layout ── */}

          {/* TL: Research focus */}
          <motion.div
            className={`${styles.ann} ${styles.annTL}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.7 }}
          >
            <span className={styles.annDot} />
            <div>
              <p className={styles.annEye}>Research Focus</p>
              <p className={styles.annVal}>Data Infrastructure</p>
              <p className={styles.annSub}>Dataknot · Silent drift detection</p>
            </div>
          </motion.div>

          {/* BL: Current work */}
          <motion.div
            className={`${styles.ann} ${styles.annBL}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.7 }}
          >
            <FaFlask className={styles.annIcon} />
            <div>
              <p className={styles.annEye}>Currently Building</p>
              <p className={styles.annVal}>NeuroGuard AI</p>
              <p className={styles.annSub}>99.85% accuracy · EEG · 1D-CNN</p>
            </div>
          </motion.div>

          {/* TR: Projects stat */}
          <motion.div
            className={`${styles.ann} ${styles.annTR}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.7 }}
          >
            <FaCode className={styles.annIcon} />
            <div>
              <p className={styles.annNum}>{projects.length}</p>
              <p className={styles.annEye}>Projects shipped</p>
            </div>
          </motion.div>

          {/* BR: Hackathon + certs */}
          <motion.div
            className={`${styles.ann} ${styles.annBR}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.7 }}
          >
            <FaTrophy className={styles.annIcon} />
            <div>
              <p className={styles.annNum}>{hackathons.length} Finalist</p>
              <p className={styles.annEye}>Hackathons · {certifications.length} Certs</p>
            </div>
          </motion.div>

          {/* BC: Technologies */}
          <motion.div
            className={`${styles.ann} ${styles.annBC}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.7 }}
          >
            <p className={styles.annNum}>{totalTech}+</p>
            <p className={styles.annEye}>Technologies · CGPA 9.06</p>
          </motion.div>

          {/* ── Centred hero content ── */}
          <motion.div className={styles.heroBlock} variants={fadeUp}>
            <div className={styles.greetBadge}>Hello! 👋</div>

            <h1 className={styles.heroName}>
              I'm <span className={styles.accent}>{firstName}</span> {lastName},
            </h1>
            <p className={styles.heroRole}>Full Stack Developer · AI/ML · Freelancer</p>

            <div className={styles.photoWrap}>
              <div className={styles.photoCircleBg} />
              <div className={styles.photo}>
                {!imgErr
                  ? <img src={personal.photo} alt={personal.name} onError={() => setImgErr(true)} />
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
            </div>

            <div className={styles.heroCtas}>
              <NavLink to="/projects" className={styles.btnPrimary}>
                View My Work <FaArrowRight size={12} />
              </NavLink>
              <a href={personal.resume} className={styles.btnOutline} target="_blank" rel="noreferrer">
                Download Resume
              </a>
            </div>

            <div className={styles.socialRow}>
              <a href={personal.github}    target="_blank" rel="noreferrer" className={styles.socialLink} aria-label="GitHub"><FaGithub /></a>
              <a href={personal.linkedin}  target="_blank" rel="noreferrer" className={styles.socialLink} aria-label="LinkedIn"><FaLinkedin /></a>
              <a href={personal.twitter}   target="_blank" rel="noreferrer" className={styles.socialLink} aria-label="Twitter"><FaTwitter /></a>
              <a href={personal.instagram} target="_blank" rel="noreferrer" className={styles.socialLink} aria-label="Instagram"><FaInstagram /></a>
              <a href={`mailto:${personal.email}`} className={styles.socialLink} aria-label="Email"><FaEnvelope /></a>
              <a href={personal.resume} target="_blank" rel="noreferrer" className={styles.socialLink} aria-label="Resume"><FaFileAlt /></a>
            </div>
          </motion.div>

        </div>{/* end heroOuter */}

        {/* ── Dark section: Bio + Skills ── */}
        <motion.div className={styles.darkSection} variants={fadeUp}>
          <div className={styles.bioWrap}>
            <span className={styles.darkEyebrow}>About Me</span>
            <h2 className={styles.darkTitle}>Who I am</h2>
            <div className={styles.bioBlock}>
              {personal.bio.map((para, i) => (
                <p key={i} className={styles.bio}>{highlight(para, kwStyles.kw)}</p>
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
