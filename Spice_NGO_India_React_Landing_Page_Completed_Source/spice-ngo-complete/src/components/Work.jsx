import styles from './Work.module.css';

const programmes = [
  { number: '01', title: 'Learning access', description: 'Support opportunities that help people learn, grow and build confidence.' },
  { number: '02', title: 'Community wellbeing', description: 'Encourage local wellbeing through practical, people-centred initiatives.' },
  { number: '03', title: 'Neighbourhood action', description: 'Bring neighbours together to respond to practical needs close to home.' },
];

export default function Work() {
  return (
    <section className={styles.section} id="work" aria-labelledby="work-title">
      <div className={styles.inner}>
        <p className="eyebrow">What we do</p>
        <h2 id="work-title">Good work starts together.</h2>
        <div className={styles.cards}>
          {programmes.map((item) => (
            <article className={styles.card} key={item.number}>
              <span className={styles.number}>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
