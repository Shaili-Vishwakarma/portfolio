import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHammer, FaCertificate, FaBriefcase, FaGraduationCap, FaArrowRight } from 'react-icons/fa';
import PageWrapper from '../components/PageWrapper';
import { hackathons, certifications, experience, education } from '../data/data';
import { highlight } from '../utils/highlight';
import styles from '../styles/Achievements.module.css';
import kwStyles from '../styles/Highlight.module.css';

const TABS = [
  { key: 'experience',     label: 'Experience',     icon: FaBriefcase },
  { key: 'education',      label: 'Education',      icon: FaGraduationCap },
  { key: 'hackathons',     label: 'Hackathons',     icon: FaHammer },
  { key: 'certifications', label: 'Certifications', icon: FaCertificate },
];

const panelVariants = {
  hidden: { opacity: 0, y: 12 },
  show:   { opacity: 1, y: 0,  transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit:   { opacity: 0, y: -8, transition: { duration: 0.18 } },
};

const stagger = { show: { transition: { staggerChildren: 0.08 } } };
const item = {
  hidden: { opacity: 0, y: 18 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function Achievements() {
  const [active, setActive] = useState('experience');

  return (
    <PageWrapper>
      <span className="eyebrow">Achievements</span>
      <h1 className="page-title" style={{ marginBottom: 28 }}>
        Experience &amp; <span>milestones</span>
      </h1>

      {/* ── Tab bar ── */}
      <div className={styles.tabs} role="tablist">
        {TABS.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            role="tab"
            aria-selected={active === key}
            className={`${styles.tab} ${active === key ? styles.active : ''}`}
            onClick={() => setActive(key)}
          >
            <Icon className={styles.tabIcon} />
            {label}
          </button>
        ))}
      </div>

      {/* ── Panels ── */}
      <AnimatePresence mode="wait">

        {active === 'hackathons' && (
          <motion.div
            key="hackathons"
            className={styles.panel}
            variants={stagger}
            initial="hidden"
            animate="show"
            exit="exit"
            {...panelVariants}
          >
            <div className={styles.hackList}>
              {hackathons.map(h => (
                <motion.div key={h.name} className={styles.hackCard} variants={item}>
                  <h2 className={styles.hackName}>{h.name}</h2>
                  <div className={styles.hackMeta}>
                    <span>{h.organizer}</span>
                    <span className={styles.sep} />
                    <span>{h.year}</span>
                  </div>
                  <p className={styles.hackDesc}>{h.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {active === 'certifications' && (
          <motion.div
            key="certifications"
            className={styles.panel}
            variants={stagger}
            initial="hidden"
            animate="show"
            exit="exit"
            {...panelVariants}
          >
            <div className={styles.certGrid}>
              {certifications.map(cert => (
                <motion.div key={cert.name} className={styles.certCard} variants={item}>
                  <div className={styles.certIcon}><FaCertificate /></div>
                  <div>
                    <p className={styles.certName}>{cert.name}</p>
                    <p className={styles.certMeta}>{cert.issuer} · {cert.year}</p>
                    {cert.link === '#'
                      ? <span className={styles.certLinkDisabled}>Certificate unavailable</span>
                      : (
                        <a href={cert.link} target="_blank" rel="noreferrer" className={styles.certLink}>
                          View Certificate <FaArrowRight size={10} />
                        </a>
                      )
                    }
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {active === 'experience' && (
          <motion.div
            key="experience"
            className={styles.panel}
            variants={stagger}
            initial="hidden"
            animate="show"
            exit="exit"
            {...panelVariants}
          >
            {experience.map(exp => (
              <motion.div key={exp.role} className={styles.expCard} variants={item}>
                <div className={styles.expTop}>
                  <div>
                    <h2 className={styles.expRole}>{exp.role}</h2>
                    <p className={styles.expClient}>{exp.client}</p>
                    <p className={styles.expDomain}>{exp.domain}</p>
                  </div>
                  <span className={styles.expBadge}>{exp.duration}</span>
                </div>
                <ul className={styles.expPoints}>
                  {exp.points.map((point, i) => (
                    <li key={i} className={styles.expPoint}>
                      <span className={styles.bullet} aria-hidden="true" />
                      <span>{highlight(point, kwStyles.kw)}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        )}

        {active === 'education' && (
          <motion.div
            key="education"
            className={styles.panel}
            variants={stagger}
            initial="hidden"
            animate="show"
            exit="exit"
            {...panelVariants}
          >
            {education.map(edu => (
              <motion.div key={edu.degree} className={styles.expCard} variants={item}>
                <div className={styles.expTop}>
                  <div>
                    <h2 className={styles.expRole}>{edu.degree}</h2>
                    <p className={styles.expClient}>{edu.institution}</p>
                    <p className={styles.expDomain}>{edu.grade}</p>
                  </div>
                  <span className={styles.expBadge}>{edu.duration}</span>
                </div>
                <ul className={styles.expPoints}>
                  {edu.highlights.map((point, i) => (
                    <li key={i} className={styles.expPoint}>
                      <span className={styles.bullet} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        )}

      </AnimatePresence>
    </PageWrapper>
  );
}
