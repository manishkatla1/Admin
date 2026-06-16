import React from 'react';
import './Dashboard.css';

function Dashboard({ user, onLogout }) {
  return (
    <div className="dashboard-container">
      <nav className="dashboard-nav">
        <div className="nav-brand">🔐 MyApp</div>
        <div className="nav-user">
          <span>👤 {user.username}</span>
          <button className="btn-logout" onClick={onLogout}>Logout</button>
        </div>
      </nav>

      <main className="dashboard-main">
        <div className="welcome-card">
          <h1>🎉 Welcome, {user.first_name || user.username}!</h1>
          <p>You have successfully logged in.</p>
        </div>

        <div className="info-grid">
          <div className="info-card">
            <div className="info-icon">👤</div>
            <h3>Username</h3>
            <p>{user.username}</p>
          </div>
          <div className="info-card">
            <div className="info-icon">📧</div>
            <h3>Email</h3>
            <p>{user.email || 'Not provided'}</p>
          </div>
          <div className="info-card">
            <div className="info-icon">🏷️</div>
            <h3>Full Name</h3>
            <p>
              {user.first_name || user.last_name
                ? `${user.first_name} ${user.last_name}`.trim()
                : 'Not provided'}
            </p>
          </div>
          <div className="info-card">
            <div className="info-icon">✅</div>
            <h3>Status</h3>
            <p style={{ color: '#16a34a', fontWeight: 600 }}>Active</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
