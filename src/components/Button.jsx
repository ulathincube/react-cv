import styles from '../styles/Button.module.css';

function Button({ handleClick }) {
  return (
    <button className={styles.button} onClick={handleClick} type='submit'>
      Submit Details
    </button>
  );
}

export default Button;
