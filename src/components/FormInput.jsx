import { useState } from 'react';
import styles from '../styles/FormInput.module.css';

function FormInput({ type = 'text', label, id }) {
  const [inputValue, setInputValue] = useState('');

  return (
    <div className={styles.group}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      <input
        className={styles.input}
        value={inputValue}
        onChange={event => setInputValue(event.target.value)}
        type={type}
        id={id}
      />
    </div>
  );
}

export default FormInput;
