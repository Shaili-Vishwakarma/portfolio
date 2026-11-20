import {
  FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaFileAlt,
} from 'react-icons/fa';
import { personal } from '../data/data';
import styles from '../styles/Footer.module.css';

const ICONS = [
  { icon: FaGithub,    label: 'GitHub',    href: personal.github,    },
  { icon: FaLinkedin,  label: 'LinkedIn',  href: personal.linkedin,  },
  { icon: FaTwitter,   label: 'Twitter',   href: personal.twitter,   },
  { icon: FaInstagram, label: 'Instagram', href: personal.instagram, },
  { icon: FaFileAlt,   label: 'Resume',    href: personal.resume,    },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.name}>{personal.name}</span>

        <div className={styles.icons}>
          {ICONS.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.iconBtn}
              aria-label={label}
              title={label}
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
