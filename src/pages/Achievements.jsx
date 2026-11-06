import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaHammer, FaCertificate, FaBriefcase, FaGraduationCap, FaArrowRight,
  FaShieldAlt, FaAward, FaCodeBranch, FaBrain, FaCube, FaDatabase,
  FaTrophy, FaExternalLinkAlt, FaStream, FaLaptopCode, FaGithub,
  FaChevronDown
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

const TYPE_ACCENT = {
  project:    'teal',
  hackathon:  'brass',
  client:     'slate',
  opensource: 'green',
  education:  'muted',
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

const getYearFromItem = (item) => {
  const match = item.period.match(/(\d{4})/);
  return match ? match[1] : '';
};

const panelAnim = {
  initial:  { opacity: 0, y: 12 },
  animate:  { opacity: 1, y: 0,  transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit:     { opacity: 0, y: -8, transition: { duration: 0.18 } },
};

/* ── Expandable timeline card ── */
function TimelineCard({ item, index }) {
  const [expanded, setExpanded] = useState(false);
  const accentType = TYPE_ACCENT[item.type] || 'teal';

  return (
    <motion.div
      className={styles.timelineItem}
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0, transition: { duration: 0.45, delay: index * 0.06, ease: [0.25, 0.46, 0.45, 0.94] } }}
    >
      {/* Timeline dot */}
      <div className={styles.timelineDot} data-active={item.active || undefined}>
        <span className={styles.dotIcon}>{renderTimelineIcon(item.icon)}</span>
      </div>

      {/* Card */}
      <div
        className={`${styles.tlCard} ${expanded ? styles.tlCardOpen : ''}`}
        data-accent={accentType}
        onClick={() => setExpanded(!expanded)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setExpanded(!expanded)}
      >
        {/* Top line: period + badges */}
        <div className={styles.tlTop}>
          <div className={styles.tlBadges}>
            <span className={styles.tlPeriod}>{item.period}</span>
            <span className={styles.tlCategory} data-accent={accentType}>{item.category}</span>
            {item.active && (
              <span className={styles.tlActive}>
                <span className={styles.pulseDot} />
                Active
              </span>
            )}
          </div>
          <motion.span
            className={styles.tlChevron}
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <FaChevronDown size={10} />
          </motion.span>
        </div>

        {/* Title */}
        <h2 className={styles.tlTitle}>{item.title}</h2>

        {/* Role · Org */}
        <p className={styles.tlMeta}>
          <span className={styles.tlRole}>{item.role}</span>
          <span className={styles.tlSep}>·</span>
          <span>{item.organization}</span>
        </p>

        {/* Summary (clamped when collapsed) */}
        <p className={`${styles.tlSummary} ${!expanded ? styles.tlClamped : ''}`}>
          {highlight(item.summary, kwStyles.kw)}
        </p>

        {/* Expanded details */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              className={styles.tlExpand}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto', transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] } }}
              exit={{ opacity: 0, height: 0, transition: { duration: 0.2 } }}
            >
              {/* Tech stack */}
              <div className={styles.tlTags}>
                {item.stack.map(tag => (
                  <span key={tag} className={styles.tlTag}>{tag}</span>
                ))}
              </div>

              {/* Action links */}
              <div className={styles.tlActions}>
                {item.link && (
                  item.linkType === 'internal' ? (
                    <NavLink to={item.link} className={styles.tlLink} onClick={(e) => e.stopPropagation()}>
                      {item.linkText} <FaArrowRight size={9} />
                    </NavLink>
                  ) : (
                    <a href={item.link} target="_blank" rel="noopener noreferrer" className={styles.tlLink} onClick={(e) => e.stopPropagation()}>
                      {item.linkText} <FaExternalLinkAlt size={9} />
                    </a>
                  )
                )}
                {item.secondaryLink && (
                  <a href={item.secondaryLink} target="_blank" rel="noopener noreferrer" className={styles.tlLinkAlt} onClick={(e) => e.stopPropagation()}>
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
      timelineWithYears.push({ _type: 'year', year, key: `yr-${year}-${i}` });
      lastYear = year;
    }
    timelineWithYears.push({ _type: 'item', item, key: item.id });
  });

  const activeCount = timeline.filter(t => t.active).length;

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
            {/* ── Glance strip ── */}
            <div className={styles.glanceStrip}>
              <div className={styles.glanceItem}>
                <span className={styles.glanceNum}>{timeline.length}</span>
                <span className={styles.glanceLbl}>milestones</span>
              </div>
              <span className={styles.glanceDivider} />
              <div className={styles.glanceItem}>
                <span className={styles.glanceNum}>
                  <span className={styles.pulseDotSm} />
                  {String(activeCount).padStart(2, '0')}
                </span>
                <span className={styles.glanceLbl}>active now</span>
              </div>
              <span className={styles.glanceDivider} />
              <div className={styles.glanceItem}>
                <span className={styles.glanceNum}>5×</span>
                <span className={styles.glanceLbl}>finalist</span>
              </div>
              <span className={styles.glanceDivider} />
              <div className={styles.glanceItem}>
                <span className={styles.glanceNum}>9.06</span>
                <span className={styles.glanceLbl}>CGPA</span>
              </div>
            </div>

            {/* ── Filters ── */}
            <div className={styles.filterBar} role="group" aria-label="Filter milestones">
              {FILTERS.map(({ key, label }) => (
                <button
                  key={key}
                  type="button"
                  className={`${styles.filterBtn} ${filter === key ? styles.filterOn : ''}`}
                  onClick={() => setFilter(key)}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* ── Timeline ── */}
            <div className={styles.tlTrack}>
              {timelineWithYears.map((entry, i) =>
                entry._type === 'year' ? (
                  <div key={entry.key} className={styles.yearRow}>
                    <span className={styles.yearBadge}>{entry.year}</span>
                    <span className={styles.yearLine} />
                  </div>
                ) : (
                  <TimelineCard key={entry.key} item={entry.item} index={i} />
                )
              )}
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

        {/* ── Highlights Tab ── */}
        {active === 'highlights' && (
          <motion.div
            key="highlights"
            className={styles.panel}
            initial={panelAnim.initial}
            animate={panelAnim.animate}
            exit={panelAnim.exit}
          >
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
