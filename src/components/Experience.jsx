import { motion } from 'framer-motion';
import { experience } from '../data/data';
import styles from '../styles/Experience.module.css';

const slideUp = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const stagger = {
  show: { transition: { staggerChildren: 0.13 } },
};

export default function Experience() {
  return (
    <section id="experience" className={`${styles.experience} section`}>
      <div className="container">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.span className="section-eyebrow" variants={slideUp}>Experience</motion.span>
          <motion.h2 className="section-title" variants={slideUp}>
            Where I&apos;ve <span>contributed</span>
          </motion.h2>

          {experience.map(exp => (
            <motion.div key={exp.role} className={styles.card} variants={slideUp}>
              <div className={styles.cardTop}>
                <div>
                  <h3 className={styles.role}>{exp.role}</h3>
                  <p className={styles.client}>{exp.client}</p>
                  <p className={styles.domain}>{exp.domain}</p>
                </div>
                <span className={styles.badge}>{exp.duration}</span>
              </div>

              <ul className={styles.points}>
                {exp.points.map((point, i) => (
                  <li key={i} className={styles.point}>
                    <span className={styles.bullet} aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
