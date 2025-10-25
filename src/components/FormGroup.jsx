import styles from '../styles/FormGroup.module.css';

function FormGroup({ children }) {
  return <fieldset className={styles.fieldset}>{children}</fieldset>;
}

export default FormGroup;
