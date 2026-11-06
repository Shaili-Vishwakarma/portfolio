import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaHammer, FaCertificate, FaBriefcase, FaGraduationCap, FaArrowRight,
  FaShieldAlt, FaAward, FaCodeBranch, FaBrain, FaCube, FaDatabase,
  FaTrophy, FaExternalLinkAlt, FaStream, FaLaptopCode, FaGithub, FaBolt, FaGamepad
} from 'react-icons/fa';
import PageWrapper from '../components/PageWrapper';
import { hackathons, certifications, experience, education, timeline } from '../data/data';
import { highlight } from '../utils/highlight';
import styles from '../styles/Achievements.module.css';
import kwStyles from '../styles/Highlight.module.css';

const TABS = [
  { key: 'timeline',    label: 'Progress Timeline', icon: FaStream },
  { key: 'experience',  label: 'Experience',        icon: FaBriefcase },
  { key: 'education',   label: 'Education',         icon: FaGraduationCap },
  { key: 'highlights',  label: 'Highlights',        icon: FaHammer },
];

const FILTERS = [
  { key: 'all',        label: 'All Milestones' },
  { key: 'project',    label: 'Projects & Systems' },
  { key: 'hackathon',  label: 'Hackathons & Honors' },
  { key: 'opensource', label: 'Open Source' },
  { key: 'client',     label: 'Client Work' },
];

const renderTimelineIcon = (iconName) => {
  switch (iconName) {
    case 'shield':     return <FaShieldAlt />;
    case 'award':      return <FaAward />;
    case 'code':       return <FaCodeBranch />;
    case 'briefcase':  return <FaBriefcase />;
    case 'brain':      return <FaBrain />;
    case 'cube':       return <FaCube />;
    case 'database':   return <FaDatabase />;
    case 'trophy':     return <FaTrophy />;
    case 'graduation': return <FaGraduationCap />;
    default:           return <FaLaptopCode />;
  }
};

const panelAnim = {
  initial:  { opacity: 0, y: 12 },
  animate:  { opacity: 1, y: 0,  transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit:     { opacity: 0, y: -8, transition: { duration: 0.18 } },
};

export default function Achievements() {
  const [active, setActive] = useState('timeline');
  const [filter, setFilter] = useState('all');

  const filteredTimeline = filter === 'all'
    ? timeline
    : timeline.filter(item => item.type === filter);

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

        {/* ── Progress Timeline Tab ── */}
        {active === 'timeline' && (
          <motion.div
            key="timeline"
            className={styles.panel}
            initial={panelAnim.initial}
            animate={panelAnim.animate}
            exit={panelAnim.exit}
          >
            <div className={styles.timelineContainer}>
              {/* Player Progression HUD */}
              <div className={styles.hudCard}>
                <div className={styles.hudHeader}>
                  <div className={styles.playerMeta}>
                    <span className={styles.levelBadge}>LVL 04</span>
                    <div>
                      <div className={styles.playerName}>SYSTEM ARCHITECT // SHAILI</div>
                      <div className={styles.playerRole}>Full-Stack &amp; Applied AI Engineer</div>
                    </div>
                  </div>
                  <div className={styles.xpStatus}>
                    <div className={styles.xpNumber}>
                      <FaBolt className={styles.xpHudIcon} /> 3,450 / 4,000 XP
                    </div>
                    <div className={styles.xpSub}>86% toward Level 05 (Lead Architect)</div>
                  </div>
                </div>

                <div className={styles.progressBarWrap} role="progressbar" aria-valuenow={86} aria-valuemin={0} aria-valuemax={100}>
                  <div className={styles.progressFill} style={{ width: '86%' }} />
                </div>

                <div className={styles.hudStatsGrid}>
                  <div className={styles.hudStat}>
                    <span className={styles.hudStatLabel}>ACTIVE QUESTS</span>
                    <span className={styles.hudStatValue}>3 In Progress</span>
                  </div>
                  <div className={styles.hudStat}>
                    <span className={styles.hudStatLabel}>BOSS BATTLES</span>
                    <span className={styles.hudStatValue}>Rank 11 / PixxelHack</span>
                  </div>
                  <div className={styles.hudStat}>
                    <span className={styles.hudStatLabel}>ARENA FINALIST</span>
                    <span className={styles.hudStatValue}>5x National Track</span>
                  </div>
                  <div className={styles.hudStat}>
                    <span className={styles.hudStatLabel}>ACADEMIC TIER</span>
                    <span className={styles.hudStatValue}>CGPA 9.06 (TCET)</span>
                  </div>
                </div>
              </div>

              {/* Filter bar */}
              <div className={styles.filterBar} role="group" aria-label="Filter milestones">
                {FILTERS.map(({ key, label }) => (
                  <button
                    key={key}
                    type="button"
                    className={`${styles.filterBtn} ${filter === key ? styles.filterActive : ''}`}
                    onClick={() => setFilter(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* Timeline track */}
              <div className={styles.timelineTrack}>
                {filteredTimeline.map((item, i) => (
                  <motion.div
                    key={item.id}
                    className={styles.timelineItem}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: 0.4, delay: i * 0.05 } }}
                  >
                    <div className={`${styles.timelineNode} ${item.active ? styles.activeNode : ''}`} aria-hidden="true">
                      {renderTimelineIcon(item.icon)}
                    </div>

                    <div className={styles.timelineCard}>
                      {/* Quest Meta Bar */}
                      <div className={styles.questHeaderBar}>
                        <div className={styles.questMetaLeft}>
                          {item.questNumber && (
                            <span className={styles.questId}>{item.questNumber}</span>
                          )}
                          {item.questType && (
                            <span className={`${styles.questTypeBadge} ${styles[`quest_${item.questType.toLowerCase().replace(/[^a-z0-9]/g, '_')}`] || ''}`}>
                              {item.questType}
                            </span>
                          )}
                        </div>
                        {item.xp && (
                          <span className={styles.xpBadge}>
                            <FaBolt className={styles.xpIcon} /> {item.xp}
                          </span>
                        )}
                      </div>

                      <div className={styles.timelineTop}>
                        <div className={styles.badgeRow}>
                          <span className={styles.periodBadge}>{item.period}</span>
                          <span className={styles.categoryPill}>{item.category}</span>
                          {item.active && (
                            <span className={styles.activePill}>
                              <span className={styles.pulseDot} /> Active
                            </span>
                          )}
                        </div>
                        {item.highlightMetric && (
                          <span className={styles.metricPill}>{item.highlightMetric}</span>
                        )}
                      </div>

                      <h2 className={styles.cardTitle}>{item.title}</h2>
                      <div className={styles.cardSubRow}>
                        <span className={styles.cardRole}>{item.role}</span>
                        <span>·</span>
                        <span className={styles.cardOrg}>{item.organization}</span>
                      </div>

                      <p className={styles.cardSummary}>{highlight(item.summary, kwStyles.kw)}</p>

                      <div className={styles.tagRow}>
                        {item.stack.map(tag => (
                          <span key={tag} className={styles.tagPill}>{tag}</span>
                        ))}
                      </div>

                      {item.loot && (
                        <div className={styles.lootRow}>
                          <span className={styles.lootIcon}>✦</span>
                          <span className={styles.lootLabel}>Loot Unlocked:</span>
                          <span className={styles.lootText}>{item.loot}</span>
                        </div>
                      )}

                      <div className={styles.actionRow}>
                        {item.link && (
                          item.linkType === 'internal' ? (
                            <NavLink to={item.link} className={styles.cardAction}>
                              {item.linkText} <FaArrowRight size={10} />
                            </NavLink>
                          ) : (
                            <a href={item.link} target="_blank" rel="noreferrer" className={styles.cardAction}>
                              {item.linkText} <FaExternalLinkAlt size={10} />
                            </a>
                          )
                        )}
                        {item.secondaryLink && (
                          <a href={item.secondaryLink} target="_blank" rel="noreferrer" className={styles.cardActionSecondary}>
                            <FaGithub size={12} /> {item.secondaryLinkText}
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ── Experience Tab ── */}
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
                key={exp.role + exp.client}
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

        {/* ── Education Tab ── */}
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

        {/* ── Highlights (Hackathons & Certifications) Tab ── */}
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
