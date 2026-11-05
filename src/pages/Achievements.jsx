import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHammer, FaCertificate, FaBriefcase, FaGraduationCap, FaArrowRight } from 'react-icons/fa';
import PageWrapper from '../components/PageWrapper';
import { hackathons, certifications, experience, education } from '../data/data';
import { highlight } from '../utils/highlight';
import styles from '../styles/Achievements.module.css';
import kwStyles from '../styles/Highlight.module.css';

const TABS = [
  { key: 'experience',  label: 'Experience', icon: FaBriefcase },
  { key: 'education',   label: 'Education',  icon: FaGraduationCap },
  { key: 'highlights',  label: 'Highlights', icon: FaHammer },
];

const panelAnim = {
  initial:  { opacity: 0, y: 12 },
  animate:  { opacity: 1, y: 0,  transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit:     { opacity: 0, y: -8, transition: { duration: 0.18 } },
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

        {active === 'experience' && (
          <motion.div
            key="experience"
            className={styles.panel}
            initial={panelAnim.initial}
            animate={panelAnim.animate}
            exit={panelAnim.exit}
          >
            {experience.map((exp, i) => (
              <motion.div
                key={exp.role}
                className={styles.expCard}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.4, delay: i * 0.08 } }}
              >
                <div className={styles.expTop}>
                  <div>
                    <h2 className={styles.expRole}>{exp.role}</h2>
                    <p className={styles.expClient}>{exp.client}</p>
                    <p className={styles.expDomain}>{exp.domain}</p>
                  </div>
                  <span className={styles.expBadge}>{exp.duration}</span>
                </div>
                <ul className={styles.expPoints}>
                  {exp.points.map((point, j) => (
                    <li key={j} className={styles.expPoint}>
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
            initial={panelAnim.initial}
            animate={panelAnim.animate}
            exit={panelAnim.exit}
          >
            {education.map((edu, i) => (
              <motion.div
                key={edu.degree}
                className={styles.expCard}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.4, delay: i * 0.08 } }}
              >
                <div className={styles.expTop}>
                  <div>
                    <h2 className={styles.expRole}>{edu.degree}</h2>
                    <p className={styles.expClient}>{edu.institution}</p>
                    <p className={styles.expDomain}>{edu.standing} · {edu.grade}</p>
                  </div>
                  <span className={styles.expBadge}>{edu.duration}</span>
                </div>
                <ul className={styles.expPoints}>
                  {edu.highlights.map((point, j) => (
                    <li key={j} className={styles.expPoint}>
                      <span className={styles.bullet} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        )}

        {active === 'highlights' && (
          <motion.div
            key="highlights"
            className={styles.panel}
            initial={panelAnim.initial}
            animate={panelAnim.animate}
            exit={panelAnim.exit}
          >
            {/* Hackathons */}
            <p className={styles.subSectionLabel}><FaHammer style={{ marginRight: 7 }} />Hackathons</p>
            <div className={styles.hackList} style={{ marginBottom: 32 }}>
              {hackathons.map((h, i) => (
                <motion.div
                  key={h.name}
                  className={styles.hackCard}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.4, delay: i * 0.08 } }}
                >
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

            {/* Certifications */}
            <p className={styles.subSectionLabel}><FaCertificate style={{ marginRight: 7 }} />Certifications</p>
            <div className={styles.certGrid}>
              {certifications.map((cert, i) => (
                <motion.div
                  key={cert.name}
                  className={styles.certCard}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.4, delay: i * 0.08 } }}
                >
                  <div className={styles.certIcon}><FaCertificate /></div>
                  <div>
                    <p className={styles.certName}>{cert.name}</p>
                    <p className={styles.certMeta}>{cert.issuer} · {cert.year}</p>
                    {cert.link !== '#' && (
                        <a href={cert.link} target="_blank" rel="noreferrer" className={styles.certLink}>
                          View Certificate <FaArrowRight size={10} />
                        </a>
                      )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </PageWrapper>
  );
}
