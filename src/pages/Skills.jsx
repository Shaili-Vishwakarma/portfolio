import { motion } from 'framer-motion';
import PageWrapper from '../components/PageWrapper';
import { skills } from '../data/data';
import styles from '../styles/Skills.module.css';

const fadeIn = {
  hidden: { opacity: 0, y: 22 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25,0.46,0.45,0.94] } },
};
const stagger = { show: { transition: { staggerChildren: 0.09 } } };

export default function Skills() {
  return (
    <PageWrapper>
      <motion.div variants={stagger} initial="hidden" animate="show">
        <motion.span className="eyebrow" variants={fadeIn}>Skills</motion.span>
        <motion.h1 className="page-title" variants={fadeIn}>
          What I <span>work with</span>
        </motion.h1>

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
    </PageWrapper>
  );
}
