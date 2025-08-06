import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Signup from '../pages/Signup';
import Login from '../pages/Login';
import Dashboard from '../pages/Dashboard';
import Profile from '../pages/Profile'; // Example of another protected route
import backgroundImage from '../assets/cool-geometric-triangular-figure-neon-laser-light-great-backgrounds-wallpapers.jpg';
import PrivateRoute from '../api/privateroute';



const AuthLayout = ({ children }) => (
  <div style={{
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    minHeight: '100vh',
    width: '100%'
  }}>
    {children}
  </div>
);

const AuthRoutes = () => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/signup' || location.pathname === '/login';

  return (
    <Routes>
      {/* Auth Pages */}
      <Route path="/signup" element={
        <AuthLayout><Signup /></AuthLayout>
      } />
      <Route path="/login" element={
        <AuthLayout><Login /></AuthLayout>
      } />

      {/* Protected Routes */}
      <Route path="/dashboard" element={
        <PrivateRoute><Dashboard /></PrivateRoute>
      } />
      <Route path="/profile" element={
        <PrivateRoute><Profile /></PrivateRoute>
      } />

      {/* Catch-all Route */}
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
};

export default AuthRoutes;
