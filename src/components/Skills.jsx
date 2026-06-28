import { motion } from 'framer-motion';
import { skills } from '../data/data';
import styles from '../styles/Skills.module.css';

const fadeIn = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const stagger = {
  show: { transition: { staggerChildren: 0.1 } },
};

export default function Skills() {
  return (
    <section id="skills" className={`${styles.skills} section`}>
      <div className="container">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.span className="section-eyebrow" variants={fadeIn}>Skills</motion.span>
          <motion.h2 className="section-title" variants={fadeIn}>
            What I <span>work with</span>
          </motion.h2>

          <div className={styles.grid}>
            {Object.entries(skills).map(([category, items]) => (
              <motion.div key={category} className={styles.group} variants={fadeIn}>
                <p className={styles.groupLabel}>{category}</p>
                <div className={styles.pills}>
                  {items.map(item => (
                    <span key={item} className={styles.pill}>{item}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
