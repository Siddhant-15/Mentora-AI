// src/pages/Login.jsx
import { useState } from 'react';
import { loginUser } from '../api/auth';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { useNavigate, Link } from 'react-router-dom'; // <-- Link added
import styles from '../styles/Login.module.css';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser(form);
      if(res.status === 200){     
        const data = res.data; // axios response data is already parsed
        alert('Login successful');
        localStorage.setItem('token', data.access_token);
        navigate('/dashboard');
      }
      else{
        alert(res.data.message);
      }
    } catch (err) {
      alert(err.response?.data?.detail || err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className={styles.wrapper}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <h2 className={styles.title}>Login</h2>
        <InputField
          label="Email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />
        <InputField
          label="Password"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
        />
        <Button text="Login" />
        <p className={styles.signupText}>
          Don't have an account?{' '}
          <Link to="/signup" className={styles.signupLink}>Sign up</Link>
        </p>
      </form>
    </div>
  );  
};

export default Login;
