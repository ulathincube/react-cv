import styles from '../styles/Heading.module.css';

function Heading({ title }) {
  return <h2 className={styles.heading}>{title}</h2>;
}

export default Heading;
