import { useState } from 'react';
import styles from './Header.module.css';

const links = [
  { href: '#work', label: 'Our Work' },
  { href: '#impact', label: 'Impact' },
  { href: '#about', label: 'About' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a className={styles.brand} href="#top" aria-label="Spice NGO India home" onClick={closeMenu}>
          <span>SPICE NGO</span>
          <small>INDIA</small>
        </a>
        <button
          className={styles.menuButton}
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav id="primary-navigation" className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`} aria-label="Main navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>{link.label}</a>
          ))}
          <a className={styles.joinLink} href="#register" onClick={closeMenu}>Join Us</a>
        </nav>
      </div>
    </header>
  );
}
