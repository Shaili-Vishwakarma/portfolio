import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { BsSunFill, BsMoonFill } from 'react-icons/bs';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import { personal } from '../data/data';
import styles from '../styles/Navbar.module.css';

const NAV = [
  { label: 'About',        to: '/about' },
  { label: 'Projects',     to: '/projects' },
  { label: 'Achievements', to: '/achievements' },
];

const SOCIALS = [
  { icon: FaGithub,   href: personal.github,    label: 'GitHub'    },
  { icon: FaLinkedin, href: personal.linkedin,   label: 'LinkedIn'  },
  { icon: FaTwitter,  href: personal.twitter,    label: 'Twitter'   },
  { icon: FaInstagram,href: personal.instagram,  label: 'Instagram' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const { dark, toggle }        = useTheme();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const linkClass    = ({ isActive }) => `${styles.navLink}    ${isActive ? styles.active : ''}`;
  const mobLinkClass = ({ isActive }) => `${styles.mobileLink} ${isActive ? styles.active : ''}`;

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>

        {/* Brand */}
        <NavLink to="/about" className={styles.brand} onClick={() => setOpen(false)}>
          {personal.name}
        </NavLink>

        {/* Desktop nav */}
        <nav className={styles.navLinks} aria-label="Main navigation">
          {NAV.map(({ label, to }) => (
            <NavLink key={to} to={to} className={linkClass}>{label}</NavLink>
          ))}
        </nav>

        {/* Right: socials + theme toggle + hamburger */}
        <div className={styles.controls}>
          <div className={styles.socials}>
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className={styles.socialIcon}
                aria-label={label}
                title={label}
              >
                <Icon />
              </a>
            ))}
          </div>

          <button
            className={styles.themeBtn}
            onClick={toggle}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={dark ? 'Light mode' : 'Dark mode'}
          >
            <motion.span
              key={dark ? 'moon' : 'sun'}
              initial={{ opacity: 0, rotate: -30, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0,   scale: 1   }}
              exit={{    opacity: 0, rotate:  30, scale: 0.7 }}
              transition={{ duration: 0.2 }}
              style={{ display: 'flex', alignItems: 'center' }}
            >
              {dark ? <BsSunFill /> : <BsMoonFill />}
            </motion.span>
          </button>

          <button
            className={`${styles.hamburger} ${open ? styles.open : ''}`}
            onClick={() => setOpen(v => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span className={styles.bar} />
            <span className={styles.bar} />
            <span className={styles.bar} />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {open && (
          <motion.nav
            className={styles.mobileMenu}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            aria-label="Mobile navigation"
          >
            {NAV.map(({ label, to }, i) => (
              <motion.div
                key={to}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
              >
                <NavLink to={to} className={mobLinkClass} onClick={() => setOpen(false)}>
                  {label}
                </NavLink>
              </motion.div>
            ))}

            {/* Social icons row in mobile menu */}
            <motion.div
              className={styles.mobileSocials}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: NAV.length * 0.03 + 0.05 }}
            >
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.socialIcon}
                  aria-label={label}
                  title={label}
                  onClick={() => setOpen(false)}
                >
                  <Icon />
                </a>
              ))}
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
