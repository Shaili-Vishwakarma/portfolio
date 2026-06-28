import { motion } from 'framer-motion';
import { hackathons } from '../data/data';
import styles from '../styles/Hackathons.module.css';

const slideUp = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const stagger = {
  show: { transition: { staggerChildren: 0.11 } },
};

export default function Hackathons() {
  return (
    <section id="hackathons" className={`${styles.hackathons} section`}>
      <div className="container">
        <motion.span
          className="section-eyebrow"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Hackathons
        </motion.span>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.07 }}
        >
          Competing &amp; <span>building</span>
        </motion.h2>

        <motion.div
          className={styles.list}
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          {hackathons.map(h => (
            <motion.div key={h.name} className={styles.card} variants={slideUp}>
              <h3 className={styles.name}>{h.name}</h3>
              <div className={styles.meta}>
                <span>{h.organizer}</span>
                <span className={styles.sep} />
                <span>{h.year}</span>
              </div>
              <p className={styles.description}>{h.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
