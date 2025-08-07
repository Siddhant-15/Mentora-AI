import React, {useState, useEffect} from 'react'
import Navbar from '../components/Navbar'
import styles from '../styles/Home.module.css'
import TypewriterEffect from '../components/Typewriter'
import Login from './Login'
import { useAuth } from '../context/AuthContext'

const Home = () => {
  const [showLogin, setShowLogin] = useState(false);

  const {login} = useAuth();
  

  const handleLoginClick=()=>{
    setShowLogin(true);
  }

  const handleLoginSuccess = () => {
    login();
    setShowLogin(false); // Hide modal after successful login
  };

  const handelonClose=()=>{
    setShowLogin(false);
  }

  return (
    <div className={styles.home}>
        <Navbar onLoginClick={handleLoginClick}/>
        <TypewriterEffect/>
        {showLogin && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <button className={styles.closeButton} onClick={() => setShowLogin(false)}>X</button>
            <Login isModal={true} onClose={handelonClose} onLoginSuccess={handleLoginSuccess} />
          </div>
        </div>
      )}
    </div>
  )
}

export default Home
