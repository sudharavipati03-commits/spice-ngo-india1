import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="top" aria-labelledby="hero-title">
      <div className={styles.copy}>
        <h1 id="hero-title">Stronger communities.<br className={styles.desktopBreak} /> Better tomorrows.</h1>
        <p>Join Spice NGO India in supporting learning, local wellbeing and community-led action.</p>
        <a className={styles.cta} href="#register">Register interest</a>
      </div>
      <img
        className={styles.illustration}
        src="/assets/community_hero.svg"
        alt="Illustration of two people participating in a community initiative"
        width="960"
        height="650"
      />
    </section>
  );
}
