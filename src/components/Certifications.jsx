import { motion } from 'framer-motion';
import { FaCertificate, FaArrowRight } from 'react-icons/fa';
import { certifications } from '../data/data';
import styles from '../styles/Certifications.module.css';

const fadeIn = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.52, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const stagger = {
  show: { transition: { staggerChildren: 0.09 } },
};

export default function Certifications() {
  return (
    <section id="certifications" className={`${styles.certifications} section`}>
      <div className="container">
        <motion.span
          className="section-eyebrow"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Certifications
        </motion.span>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.07 }}
        >
          Credentials &amp; <span>learning</span>
        </motion.h2>

        <motion.div
          className={styles.grid}
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          {certifications.map(cert => (
            <motion.div key={cert.name} className={styles.card} variants={fadeIn}>
              <div className={styles.iconBox}>
                <FaCertificate />
              </div>
              <div className={styles.info}>
                <h3 className={styles.certName}>{cert.name}</h3>
                <p className={styles.certMeta}>{cert.issuer} · {cert.year}</p>
                {cert.link === '#' ? (
                  <span className={styles.certLinkDisabled}>Certificate unavailable</span>
                ) : (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.certLink}
                  >
                    View Certificate <FaArrowRight size={10} />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
