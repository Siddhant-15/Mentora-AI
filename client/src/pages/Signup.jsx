// src/pages/Signup.jsx
import { useState } from 'react';
import { signupUser } from '../api/auth';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { useNavigate, Link } from 'react-router-dom';
import styles from '../styles/Signup.module.css';

const Signup = () => {
  const [form, setForm] = useState({ full_name: '', email: '', password: '', role: 'jobseeker' });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signupUser(form);
      alert('Signup successful');
      navigate('/login');
    } catch (err) {
      alert(err.response?.data?.detail || err.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <div className={styles.wrapper}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <h2 className={styles.title}>Signup</h2>
        <InputField label="Full Name" name="full_name" value={form.full_name} onChange={handleChange} />
        <InputField label="Email" name="email" value={form.email} onChange={handleChange} />
        <InputField label="Password" type="password" name="password" value={form.password} onChange={handleChange} />
        <div className={styles.formGroup}>
          <label className={styles.label}>Role:</label>
          <select 
            name="role" 
            value={form.role} 
            onChange={handleChange}
            className={styles.select}
          >
            <option value="jobseeker">Job Seeker</option>
            <option value="recruiter">Recruiter</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <Button text="Signup" />
        <p className={styles.loginText}>
          Already have an account?{' '}
          <Link to="/login" className={styles.loginLink}>Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;
