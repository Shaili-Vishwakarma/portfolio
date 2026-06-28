import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { projects } from '../data/data';
import styles from '../styles/Projects.module.css';

const card = {
  hidden: { opacity: 0, y: 36 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const stagger = {
  show: { transition: { staggerChildren: 0.11 } },
};

export default function Projects() {
  return (
    <section id="projects" className={`${styles.projects} section`}>
      <div className="container">
        <motion.span
          className="section-eyebrow"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Projects
        </motion.span>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.07 }}
        >
          Things I&apos;ve <span>built</span>
        </motion.h2>

        <motion.div
          className={styles.grid}
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          {projects.map(project => (
            <motion.article key={project.name} className={styles.card} variants={card}>
              <div className={styles.cardHead}>
                <h3 className={styles.cardName}>{project.name}</h3>
                <div className={styles.iconGroup}>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.iconBtn}
                    aria-label={`${project.name} GitHub`}
                  >
                    <FaGithub />
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.iconBtn}
                      aria-label={`${project.name} Live Demo`}
                    >
                      <FaExternalLinkAlt size={13} />
                    </a>
                  )}
                </div>
              </div>

              <p className={styles.headline}>{project.headline}</p>
              <p className={styles.desc}>{project.sub}</p>

              <div className={styles.stack}>
                {project.stack.map(t => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
