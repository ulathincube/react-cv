import styles from '../styles/Button.module.css';

function Button({ type = 'submit', onButtonPress }) {
  const onButtonClick = event => {
    event.preventDefault();
    onButtonPress(true);
  };
  return (
    <button className={styles.button} onClick={onButtonClick} type={type}>
      {type === 'submit' ? 'Submit Details' : 'Edit'}
    </button>
  );
}

export default Button;
