import styles from '../styles/InfoDisplay.module.css';

function InfoDisplay({ user, study, experience }) {
  return (
    <section className={styles.display}>
      <article className={styles.article}>
        <h3 className={styles.name}>{user.name}</h3>
        <p>{user.email}</p>
        <p>{user.contact}</p>
      </article>
      <article className={styles.article}>
        <p>{study.school}</p>
        <p>{study.study}</p>
        <p>{study.graduation}</p>
      </article>
      <article className={styles.article}>
        <p>{experience.company}</p>
        <p>{experience.position}</p>
        <p>{experience.responsibilities}</p>
        <p>{experience.startDate}</p>
      </article>
    </section>
  );
}

export default InfoDisplay;
