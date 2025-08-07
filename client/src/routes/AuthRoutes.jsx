import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Signup from '../pages/Signup';
import Login from '../pages/Login';
import Dashboard from '../pages/Dashboard';
import Home from '../pages/Home';
import Profile from '../pages/Profile'; // Example of another protected route
import backgroundImage from '../assets/cool-geometric-triangular-figure-neon-laser-light-great-backgrounds-wallpapers.jpg';
import PrivateRoute from '../api/privateroute';


const AuthRoutes = () => {
  const location = useLocation();
  // const isAuthPage = location.pathname === '/signup' || location.pathname === '/login';

  return (
    <Routes>
      {/* Auth Pages */}
      <Route path="/" element={
        <Home />
      } />

      {/* Protected Routes */}
      <Route path="/dashboard" element={
        <PrivateRoute><Dashboard /></PrivateRoute>
      } />
      <Route path="/profile" element={
        <PrivateRoute><Profile /></PrivateRoute>
      } />
    </Routes>
  );
};

export default AuthRoutes;
