import { useState } from 'react';
import { motion } from 'framer-motion';
import { personal } from '../data/data';
import styles from '../styles/About.module.css';

const slideUp = {
  hidden: { opacity: 0, y: 36 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const stagger = {
  show: { transition: { staggerChildren: 0.14 } },
};

function PhotoFallback() {
  return (
    <div className={styles.photoFallback}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
      <span>Your Photo</span>
    </div>
  );
}

export default function About() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className={`${styles.about} section`}>
      <div className="container">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.span className="section-eyebrow" variants={slideUp}>About Me</motion.span>
          <motion.h2 className="section-title" variants={slideUp}>
            Who I <span>am</span>
          </motion.h2>

          <div className={styles.grid}>
            <motion.div className={styles.photoWrap} variants={slideUp}>
              <div className={styles.photo}>
                {!imgError ? (
                  <img
                    src={personal.photo}
                    alt={personal.name}
                    onError={() => setImgError(true)}
                    draggable="false"
                    onContextMenu={(e) => e.preventDefault()}
                    loading="eager"
                  />
                ) : (
                  <PhotoFallback />
                )}
              </div>
            </motion.div>

            <motion.div variants={slideUp}>
              <p className={styles.bio}>
                {Array.isArray(personal.bio) ? personal.bio.join(' ') : personal.bio}
              </p>
              <div className={styles.tags}>
                {personal.tags.map(tag => (
                  <span key={tag} className={styles.tag}>{tag}</span>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
