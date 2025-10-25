import Button from './Button';
import styles from '../styles/ButtonControls.module.css';

function ButtonControls({ onButtonPress }) {
  return (
    <div className={styles.buttons}>
      <Button type='button' />
      <Button onUserEnter={onButtonPress} />
    </div>
  );
}

export default ButtonControls;
