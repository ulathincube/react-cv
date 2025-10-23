import styles from '../styles/Form.module.css';

function Form({ children }) {
  return <form className={styles.form}>{children}</form>;
}

export default Form;
