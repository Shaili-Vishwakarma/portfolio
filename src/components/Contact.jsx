import { motion } from 'framer-motion';
import { FaEnvelope, FaLinkedin, FaGithub, FaTwitter, FaInstagram, FaPaperPlane } from 'react-icons/fa';
import { personal } from '../data/data';
import styles from '../styles/Contact.module.css';

const fadeIn = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const stagger = {
  show: { transition: { staggerChildren: 0.1 } },
};

const SOCIALS = [
  { icon: FaEnvelope,  label: 'Email',     href: `mailto:${personal.email}` },
  { icon: FaLinkedin,  label: 'LinkedIn',  href: personal.linkedin },
  { icon: FaGithub,    label: 'GitHub',    href: personal.github },
  { icon: FaTwitter,   label: 'Twitter',   href: personal.twitter },
  { icon: FaInstagram, label: 'Instagram', href: personal.instagram },
];

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const name    = fd.get('name');
    const email   = fd.get('email');
    const message = fd.get('message');
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body    = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className={`${styles.contact} section`}>
      <div className="container">
        <motion.div
          className={styles.inner}
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          <motion.span className="section-eyebrow" variants={fadeIn}>Contact</motion.span>
          <motion.h2 className="section-title" variants={fadeIn} style={{ marginBottom: 16 }}>
            Let&apos;s Build Something That <span>Matters.</span>
          </motion.h2>

          <motion.p className={styles.subtext} variants={fadeIn}>
            I&apos;m actively looking for internships, collaborations, and opportunities.
            Reach out and let&apos;s talk.
          </motion.p>

          <motion.div className={styles.socials} variants={fadeIn}>
            {SOCIALS.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target={label !== 'Email' ? '_blank' : undefined}
                rel="noreferrer"
                className={styles.socialBtn}
                aria-label={label}
              >
                <Icon /> {label}
              </a>
            ))}
          </motion.div>

          <motion.div className={styles.divider} variants={fadeIn}>
            or send a message
          </motion.div>

          <motion.form
            className={styles.form}
            onSubmit={handleSubmit}
            variants={fadeIn}
          >
            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="c-name" className={styles.label}>Name</label>
                <input
                  id="c-name"
                  name="name"
                  type="text"
                  className={styles.input}
                  placeholder="Your name"
                  required
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="c-email" className={styles.label}>Email</label>
                <input
                  id="c-email"
                  name="email"
                  type="email"
                  className={styles.input}
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="c-message" className={styles.label}>Message</label>
              <textarea
                id="c-message"
                name="message"
                className={styles.textarea}
                placeholder="What's on your mind?"
                required
              />
            </div>

            <button type="submit" className={styles.submitBtn}>
              <FaPaperPlane size={13} /> Send Message
            </button>
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
}
