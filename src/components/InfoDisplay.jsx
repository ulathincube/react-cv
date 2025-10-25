import styles from '../styles/InfoDisplay.module.css';

function InfoDisplay({ user }) {
  return (
    <section className={styles.display}>
      <article className={styles.article}>
        <h3 className={styles.name}>{user.name}</h3>
        <p>{user.email}</p>
        <p>{user.contact}</p>
      </article>
      <article className={styles.article}>
        <p>School</p>
        <p>Study</p>
        <p>Date</p>
      </article>
      <article className={styles.article}>
        <p>Company</p>
        <p>Position</p>
        <p>Date</p>
      </article>
    </section>
  );
}

export default InfoDisplay;
