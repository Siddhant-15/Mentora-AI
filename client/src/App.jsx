// src/App.jsx
import { BrowserRouter } from 'react-router-dom';
import AuthRoutes from './routes/AuthRoutes';

const App = () => {
  return (
    <BrowserRouter>
      <AuthRoutes />
    </BrowserRouter>
  );
};

export default App;
