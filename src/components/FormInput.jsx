import styles from '../styles/FormInput.module.css';

function FormInput({ type = 'text', label, id, onFormEnter, formText }) {
  const onInputChange = event => onFormEnter(event.target.value);
  return (
    <div className={styles.group}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      <input
        onChange={onInputChange}
        value={formText}
        className={styles.input}
        type={type}
        id={id}
      />
    </div>
  );
}

export default FormInput;
