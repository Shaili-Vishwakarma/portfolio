import { motion } from 'framer-motion';
import PageWrapper from '../components/PageWrapper';
import { hackathons } from '../data/data';
import styles from '../styles/Hackathons.module.css';

const slideUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25,0.46,0.45,0.94] } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

export default function Hackathons() {
  return (
    <PageWrapper>
      <motion.span className="eyebrow" initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }} transition={{ duration:0.4 }}>
        Hackathons
      </motion.span>
      <motion.h1 className="page-title" initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }} transition={{ duration:0.4,delay:0.06 }}>
        Competing &amp; <span>building</span>
      </motion.h1>

      <motion.div className={styles.list} variants={stagger} initial="hidden" animate="show">
        {hackathons.map(h => (
          <motion.div key={h.name} className={styles.card} variants={slideUp}>
            <h2 className={styles.name}>{h.name}</h2>
            <div className={styles.meta}>
              <span>{h.organizer}</span>
              <span className={styles.sep} />
              <span>{h.year}</span>
            </div>
            <p className={styles.description}>{h.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </PageWrapper>
  );
}
