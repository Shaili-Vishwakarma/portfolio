import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaEnvelope, FaFileAlt } from 'react-icons/fa';
import PageWrapper from '../components/PageWrapper';
import { personal } from '../data/data';
import styles from '../styles/Connect.module.css';

const LINKS = [
  {
    icon: FaLinkedin,
    label: 'LinkedIn',
    handle: 'shaili-vishwakarma',
    href: personal.linkedin,
    desc: 'Best place to connect professionally',
  },
  {
    icon: FaGithub,
    label: 'GitHub',
    handle: 'Shaili-Vishwakarma',
    href: personal.github,
    desc: 'See what I\'m building',
  },
  {
    icon: FaEnvelope,
    label: 'Email',
    handle: personal.email,
    href: `mailto:${personal.email}`,
    desc: 'For collaborations, internships, or anything worth talking about',
  },
  {
    icon: FaTwitter,
    label: 'Twitter / X',
    handle: '@shailivish7071',
    href: personal.twitter,
    desc: 'Thoughts, threads, and random builds',
  },
  {
    icon: FaInstagram,
    label: 'Instagram',
    handle: '@shaili1203',
    href: personal.instagram,
    desc: 'Life beyond the code',
  },
  {
    icon: FaFileAlt,
    label: 'Resume',
    handle: 'View / Download',
    href: personal.resume,
    desc: 'Full details of my experience and projects',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] } },
};
const stagger = { show: { transition: { staggerChildren: 0.08 } } };

export default function Connect() {
  return (
    <PageWrapper>
      <motion.div variants={stagger} initial="hidden" animate="show">

        <motion.span className="eyebrow" variants={fadeUp}>Connect</motion.span>
        <motion.h1 className="page-title" variants={fadeUp}>Let's connect</motion.h1>

        <motion.p className={styles.intro} variants={fadeUp}>
          Whether it's a collaboration, an internship, or just a good conversation about a hard problem — I'd love to hear from you.
        </motion.p>

        <motion.div className={styles.grid} variants={fadeUp}>
          {LINKS.map(({ icon: Icon, label, handle, href, desc }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
              className={styles.card}
            >
              <div className={styles.iconWrap}>
                <Icon />
              </div>
              <div className={styles.info}>
                <p className={styles.label}>{label}</p>
                <p className={styles.handle}>{handle}</p>
                <p className={styles.desc}>{desc}</p>
              </div>
              <svg className={styles.arrow} viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          ))}
        </motion.div>

      </motion.div>
    </PageWrapper>
  );
}
