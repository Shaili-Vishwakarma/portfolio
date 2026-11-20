import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaTimes, FaCheckCircle } from 'react-icons/fa';
import PageWrapper from '../components/PageWrapper';
import { projects } from '../data/data';
import { highlight } from '../utils/highlight';
import styles from '../styles/Projects.module.css';
import kwStyles from '../styles/Highlight.module.css';

const card = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25,0.46,0.45,0.94] } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

function ProjectModal({ project, onClose }) {
  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        className={styles.backdrop}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        aria-modal="true"
        role="dialog"
        aria-label={project.name}
      >
        <motion.div
          className={styles.modal}
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0,  scale: 1    }}
          exit={{    opacity: 0, y: 20, scale: 0.97  }}
          transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className={styles.modalHeader}>
            <div>
              <span className={styles.modalType}>{project.type}</span>
              <h2 className={styles.modalName}>{project.name}</h2>
            </div>
            <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
              <FaTimes />
            </button>
          </div>

          {/* Subheadline */}
          <p className={styles.modalSubheadline}>{highlight(project.subheadline, kwStyles.kw)}</p>

          {/* Status + links */}
          <div className={styles.modalMeta}>
            <span className={styles.statusBadge}>{project.status}</span>
            <div className={styles.modalLinks}>
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className={styles.modalLinkBtn}>
                  <FaGithub /> GitHub
                </a>
              )}
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className={styles.modalLinkBtn}>
                  <FaExternalLinkAlt size={11} /> Live Demo
                </a>
              )}
            </div>
          </div>

          {/* Key Features */}
          <div className={styles.modalSection}>
            <p className={styles.modalSectionLabel}>Key Features</p>
            <ul className={styles.featureList}>
              {project.features.map((f, i) => (
                <li key={i} className={styles.featureItem}>
                  <FaCheckCircle className={styles.featureIcon} />
                  <span>{highlight(f, kwStyles.kw)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div className={styles.modalSection}>
            <p className={styles.modalSectionLabel}>Tech Stack</p>
            <div className={styles.modalStack}>
              {project.stack.map(t => (
                <span key={t} className={styles.modalTag}>{t}</span>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <PageWrapper>
      <motion.span className="eyebrow" initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }} transition={{ duration:0.4 }}>
        Projects
      </motion.span>
      <motion.h1 className="page-title" initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }} transition={{ duration:0.4,delay:0.06 }}>
        Things I&apos;ve <span>built</span>
      </motion.h1>

      <motion.div className={styles.grid} variants={stagger} initial="hidden" animate="show">
        {projects.map(project => (
          <motion.article
            key={project.name}
            className={styles.card}
            variants={card}
            onClick={() => setSelected(project)}
            role="button"
            tabIndex={0}
            aria-label={`View details for ${project.name}`}
            onKeyDown={(e) => e.key === 'Enter' && setSelected(project)}
          >
            <div className={styles.cardHead}>
              <h2 className={styles.cardName}>{project.name}</h2>
              <div className={styles.iconGroup}>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.iconBtn}
                    aria-label={`${project.name} GitHub`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <FaGithub />
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.iconBtn}
                    aria-label={`${project.name} live`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <FaExternalLinkAlt size={12} />
                  </a>
                )}
              </div>
            </div>
            <p className={styles.headline}>{project.headline}</p>
            <p className={styles.desc}>{highlight(project.sub, kwStyles.kw)}</p>
            <div className={styles.stack}>
              {project.stack.map(t => <span key={t} className={styles.tag}>{t}</span>)}
            </div>
            <span className={styles.viewDetail}>View details →</span>
          </motion.article>
        ))}
      </motion.div>

      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}
    </PageWrapper>
  );
}
