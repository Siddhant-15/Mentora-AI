import styles from '../styles/InputField.module.css'; // or wherever your label styles are

const InputField = ({ label, ...props }) => (
  <div>
    <label className={styles.label}>{label}</label>
    <input {...props} />
  </div>
);

export default InputField;