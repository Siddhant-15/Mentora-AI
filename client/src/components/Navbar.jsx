import React from 'react'
import styles from '../styles/Navbar.module.css'
import logo from '../assets/react.svg'
import { useNavigate, Link } from 'react-router-dom'
import {useAuth} from "../context/AuthContext"

const Navbar = ({ onLoginClick }) => {
  const {loggedIn} = useAuth();
  const navigate = useNavigate();
  const handleDashboardClick = () => {
    navigate('/dashboard');
  };
  return (
    <div className={styles.wrapper}>
      <div className={styles.logo}>
        <img src={logo} alt="logo" />
        <div className={styles.logoText}>Mentora AI</div>
      </div>
      <div className={styles.links}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </div>
      {loggedIn ? (
        <div onClick={handleDashboardClick} className={styles.login}>Dashboard</div>
      ) :
        (
          <div onClick={onLoginClick} className={styles.login}>Login</div>
          )
      }

    </div>
  )
}

export default Navbar
