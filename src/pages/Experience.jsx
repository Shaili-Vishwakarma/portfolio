import { motion } from 'framer-motion';
import PageWrapper from '../components/PageWrapper';
import { experience } from '../data/data';
import { highlight } from '../utils/highlight';
import styles from '../styles/Experience.module.css';
import kwStyles from '../styles/Highlight.module.css';

const slideUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25,0.46,0.45,0.94] } },
};
const stagger = { show: { transition: { staggerChildren: 0.12 } } };

export default function Experience() {
  return (
    <PageWrapper>
      <motion.div variants={stagger} initial="hidden" animate="show">
        <motion.span className="eyebrow" variants={slideUp}>Experience</motion.span>
        <motion.h1 className="page-title" variants={slideUp}>
          Where I&apos;ve <span>contributed</span>
        </motion.h1>

        {experience.map(exp => (
          <motion.div key={exp.role} className={styles.card} variants={slideUp}>
            <div className={styles.cardTop}>
              <div>
                <h2 className={styles.role}>{exp.role}</h2>
                <p className={styles.client}>{exp.client}</p>
                <p className={styles.domain}>{exp.domain}</p>
              </div>
              <span className={styles.badge}>{exp.duration}</span>
            </div>
            <ul className={styles.points}>
              {exp.points.map((point, i) => (
                <li key={i} className={styles.point}>
                  <span className={styles.bullet} aria-hidden="true" />
                  <span>{highlight(point, kwStyles.kw)}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </PageWrapper>
  );
}
