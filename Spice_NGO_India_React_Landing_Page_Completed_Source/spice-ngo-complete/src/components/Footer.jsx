import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span>Spice NGO India</span>
        <span className={styles.dot} aria-hidden="true">•</span>
        <span>Community-first initiatives</span>
        <span className={styles.dot} aria-hidden="true">•</span>
        <span>hello@spicengo.example</span>
      </div>
    </footer>
  );
}
