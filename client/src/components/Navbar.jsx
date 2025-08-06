import React from 'react'
import styles from '../styles/Navbar.module.css'
import logo from '../assets/react.svg'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.logo}>
        <img src={logo} alt="logo" />
      </div>
      <div className={styles.links}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </div>
    </div>
  )
}

export default Navbar
