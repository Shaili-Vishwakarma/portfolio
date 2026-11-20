import { motion } from 'framer-motion';
import { FaCertificate, FaArrowRight } from 'react-icons/fa';
import PageWrapper from '../components/PageWrapper';
import { certifications } from '../data/data';
import styles from '../styles/Certifications.module.css';

const fadeIn = {
  hidden: { opacity: 0, y: 22 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25,0.46,0.45,0.94] } },
};
const stagger = { show: { transition: { staggerChildren: 0.08 } } };

export default function Certifications() {
  return (
    <PageWrapper>
      <motion.span className="eyebrow" initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }} transition={{ duration:0.4 }}>
        Certifications
      </motion.span>
      <motion.h1 className="page-title" initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }} transition={{ duration:0.4,delay:0.06 }}>
        Credentials &amp; <span>learning</span>
      </motion.h1>

      <motion.div className={styles.grid} variants={stagger} initial="hidden" animate="show">
        {certifications.map(cert => (
          <motion.div key={cert.name} className={styles.card} variants={fadeIn}>
            <div className={styles.iconBox}><FaCertificate /></div>
            <div className={styles.info}>
              <h2 className={styles.certName}>{cert.name}</h2>
              <p className={styles.certMeta}>{cert.issuer} · {cert.year}</p>
              {cert.link === '#'
                ? <span className={styles.certLinkDisabled}>Certificate unavailable</span>
                : (
                  <a href={cert.link} target="_blank" rel="noopener noreferrer" className={styles.certLink}>
                    View Certificate <FaArrowRight size={10} />
                  </a>
                )
              }
            </div>
          </motion.div>
        ))}
      </motion.div>
    </PageWrapper>
  );
}
