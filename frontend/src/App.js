import React, { useState } from 'react';
import Login from './Login';
import Register from './Register';
import Dashboard from './Dashboard';
import AdminDashboard from './AdminDashboard';

function App() {
  const [page, setPage] = useState('login');
  const [user, setUser] = useState(null);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    if (userData.is_admin) {
      setPage('admin');
    } else {
      setPage('dashboard');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setPage('login');
  };

  if (page === 'admin') {
    return <AdminDashboard user={user} onLogout={handleLogout} />;
  }

  if (page === 'dashboard') {
    return <Dashboard user={user} onLogout={handleLogout} />;
  }

  if (page === 'register') {
    return (
      <Register
        onRegisterSuccess={() => setPage('login')}
        onGoLogin={() => setPage('login')}
      />
    );
  }

  return (
    <Login
      onLoginSuccess={handleLoginSuccess}
      onGoRegister={() => setPage('register')}
    />
  );
}

export default App;
