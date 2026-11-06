import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaHammer, FaCertificate, FaBriefcase, FaGraduationCap, FaArrowRight,
  FaShieldAlt, FaAward, FaCodeBranch, FaBrain, FaCube, FaDatabase,
  FaTrophy, FaExternalLinkAlt, FaStream, FaLaptopCode, FaGithub,
  FaChevronDown, FaRocket, FaMedal, FaBook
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
  { key: 'all',        label: 'All' },
  { key: 'project',    label: 'Projects' },
  { key: 'hackathon',  label: 'Hackathons' },
  { key: 'opensource', label: 'Open Source' },
  { key: 'client',     label: 'Client' },
];

const TYPE_COLORS = {
  project:    'var(--accent)',
  hackathon:  'var(--brass)',
  client:     'var(--blue-grey)',
  opensource: '#22c55e',
  education:  'var(--muted)',
};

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

/* Group timeline items by year for year markers */
const getYearFromItem = (item) => {
  const match = item.period.match(/(\d{4})/);
  return match ? match[1] : '';
};

const panelAnim = {
  initial:  { opacity: 0, y: 12 },
  animate:  { opacity: 1, y: 0,  transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit:     { opacity: 0, y: -8, transition: { duration: 0.18 } },
};

/* Expandable timeline card */
function TimelineCard({ item, index }) {
  const [expanded, setExpanded] = useState(false);
  const borderColor = TYPE_COLORS[item.type] || 'var(--accent)';

  return (
    <motion.div
      className={styles.timelineItem}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.4, delay: index * 0.05 } }}
    >
      <div className={`${styles.timelineNode} ${item.active ? styles.activeNode : ''}`} aria-hidden="true">
        {renderTimelineIcon(item.icon)}
      </div>

      <div
        className={`${styles.timelineCard} ${expanded ? styles.cardExpanded : ''}`}
        style={{ '--card-accent': borderColor }}
        onClick={() => setExpanded(!expanded)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setExpanded(!expanded)}
      >
        {/* Header row */}
        <div className={styles.cardHeader}>
          <div className={styles.badgeRow}>
            <span className={styles.periodBadge}>{item.period}</span>
            <span className={styles.categoryPill} style={{ '--pill-color': borderColor }}>
              {item.category}
            </span>
            {item.active && (
              <span className={styles.activePill}>
                <span className={styles.pulseDot} /> Active
              </span>
            )}
          </div>
          <motion.span
            className={styles.expandIcon}
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.25 }}
          >
            <FaChevronDown size={10} />
          </motion.span>
        </div>

        {/* Title */}
        <h2 className={styles.cardTitle}>{item.title}</h2>

        {/* Role + Org */}
        <div className={styles.cardSubRow}>
          <span className={styles.cardRole}>{item.role}</span>
          <span className={styles.cardSep}>·</span>
          <span className={styles.cardOrg}>{item.organization}</span>
        </div>

        {/* Summary — collapsed = 2 lines, expanded = full */}
        <p className={`${styles.cardSummary} ${!expanded ? styles.summaryClamped : ''}`}>
          {highlight(item.summary, kwStyles.kw)}
        </p>

        {/* Expandable details */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              className={styles.cardDetails}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto', transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] } }}
              exit={{ opacity: 0, height: 0, transition: { duration: 0.2 } }}
            >
              <div className={styles.tagRow}>
                {item.stack.map(tag => (
                  <span key={tag} className={styles.tagPill}>{tag}</span>
                ))}
              </div>

              <div className={styles.actionRow}>
                {item.link && (
                  item.linkType === 'internal' ? (
                    <NavLink
                      to={item.link}
                      className={styles.cardAction}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {item.linkText} <FaArrowRight size={10} />
                    </NavLink>
                  ) : (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.cardAction}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {item.linkText} <FaExternalLinkAlt size={10} />
                    </a>
                  )
                )}
                {item.secondaryLink && (
                  <a
                    href={item.secondaryLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.cardActionSecondary}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <FaGithub size={12} /> {item.secondaryLinkText}
                  </a>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function Achievements() {
  const [active, setActive] = useState('timeline');
  const [filter, setFilter] = useState('all');

  const filteredTimeline = filter === 'all'
    ? timeline
    : timeline.filter(item => item.type === filter);

  /* Build timeline with year separators */
  const timelineWithYears = [];
  let lastYear = '';
  filteredTimeline.forEach((item, i) => {
    const year = getYearFromItem(item);
    if (year !== lastYear) {
      timelineWithYears.push({ _type: 'year-marker', year, key: `year-${year}-${i}` });
      lastYear = year;
    }
    timelineWithYears.push({ _type: 'item', item, key: item.id });
  });

  const activeCount = timeline.filter(t => t.active).length;
  const hackathonCount = timeline.filter(t => t.type === 'hackathon').length;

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
              {/* Stats Banner */}
              <div className={styles.statsBanner}>
                <div className={styles.statCard}>
                  <div className={styles.statIcon}><FaRocket /></div>
                  <div className={styles.statInfo}>
                    <span className={styles.statValue}>{timeline.length}</span>
                    <span className={styles.statLabel}>Milestones</span>
                  </div>
                </div>
                <div className={styles.statCard}>
                  <div className={`${styles.statIcon} ${styles.statIconActive}`}>
                    <span className={styles.pulseDot} />
                  </div>
                  <div className={styles.statInfo}>
                    <span className={styles.statValue}>{String(activeCount).padStart(2, '0')}</span>
                    <span className={styles.statLabel}>Active</span>
                  </div>
                </div>
                <div className={styles.statCard}>
                  <div className={styles.statIcon}><FaMedal /></div>
                  <div className={styles.statInfo}>
                    <span className={styles.statValue}>5x</span>
                    <span className={styles.statLabel}>Finalist</span>
                  </div>
                </div>
                <div className={styles.statCard}>
                  <div className={styles.statIcon}><FaBook /></div>
                  <div className={styles.statInfo}>
                    <span className={styles.statValue}>9.06</span>
                    <span className={styles.statLabel}>CGPA</span>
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

              {/* Timeline track with year markers */}
              <div className={styles.timelineTrack}>
                {timelineWithYears.map((entry, i) =>
                  entry._type === 'year-marker' ? (
                    <div key={entry.key} className={styles.yearMarker}>
                      <span className={styles.yearPill}>{entry.year}</span>
                    </div>
                  ) : (
                    <TimelineCard key={entry.key} item={entry.item} index={i} />
                  )
                )}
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
                      <a href={cert.link} target="_blank" rel="noopener noreferrer" className={styles.certLink}>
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
