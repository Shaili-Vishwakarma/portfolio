import { motion } from 'framer-motion';
import { freelancing } from '../data/data';
import styles from '../styles/Freelancing.module.css';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const stagger = {
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

export default function Freelancing() {
  return (
    <section id="freelancing" className={`${styles.freelancing} section`}>
      <div className="container">
        <motion.span
          className="section-label"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Freelancing
        </motion.span>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          Client <span>work</span>
        </motion.h2>

        <motion.div
          className={styles.list}
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          {freelancing.map((item) => (
            <motion.div key={item.role + item.domain} className={styles.card} variants={fadeUp}>
              <div className={styles.cardTop}>
                <div>
                  <h3 className={styles.role}>{item.role}</h3>
                  <p className={styles.domain}>{item.domain}</p>
                </div>
                <span className={styles.duration}>{item.duration}</span>
              </div>

              <ul className={styles.deliverables}>
                {item.deliverables.map((d, i) => (
                  <li key={i} className={styles.deliverable}>
                    <span className={styles.bullet} />
                    {d}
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
