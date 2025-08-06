import styles from '../styles/Button.module.css'
const Button = ({ text, onClick, type = 'submit' }) => (
  <button className={styles['btn-17']} type={type} onClick={onClick}>
    <span className={styles['text-container']}>
      <span className={styles['text']}>{text}</span>
    </span>
  </button>
);

export default Button;