import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminDashboard.css';

function AdminDashboard({ user, onLogout }) {
  const [users, setUsers]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');
  const [search, setSearch]     = useState('');
  const [deleteMsg, setDeleteMsg] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:8000/api/accounts/users/', {
        params: { admin_username: user.username }
      });
      setUsers(res.data.users);
    } catch (err) {
      setError('Failed to load users.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (userId, username) => {
    if (!window.confirm(`Are you sure you want to delete user "${username}"?`)) return;
    try {
      await axios.delete(`http://localhost:8000/api/accounts/users/${userId}/delete/`, {
        params: { admin_username: user.username }
      });
      setDeleteMsg(`✅ User "${username}" deleted successfully.`);
      setTimeout(() => setDeleteMsg(''), 3000);
      fetchUsers();
    } catch (err) {
      setDeleteMsg(`❌ ${err.response?.data?.error || 'Failed to delete user.'}`);
      setTimeout(() => setDeleteMsg(''), 3000);
    }
  };

  const filtered = users.filter(u =>
    u.username.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.first_name.toLowerCase().includes(search.toLowerCase()) ||
    u.last_name.toLowerCase().includes(search.toLowerCase())
  );

  const totalUsers  = users.length;
  const adminCount  = users.filter(u => u.is_superuser).length;
  const activeCount = users.filter(u => u.is_active).length;

  return (
    <div className="admin-container">
      {/* Navbar */}
      <nav className="admin-nav">
        <div className="nav-brand">🛡️ Admin Panel</div>
        <div className="nav-user">
          <span>👤 {user.username}</span>
          <span className="admin-badge">ADMIN</span>
          <button className="btn-logout" onClick={onLogout}>Logout</button>
        </div>
      </nav>

      <main className="admin-main">
        {/* Header */}
        <div className="admin-header">
          <h1>👥 User Management</h1>
          <p>View and manage all registered users</p>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card blue">
            <div className="stat-icon">👥</div>
            <div className="stat-info">
              <h3>{totalUsers}</h3>
              <p>Total Users</p>
            </div>
          </div>
          <div className="stat-card green">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <h3>{activeCount}</h3>
              <p>Active Users</p>
            </div>
          </div>
          <div className="stat-card purple">
            <div className="stat-icon">🛡️</div>
            <div className="stat-info">
              <h3>{adminCount}</h3>
              <p>Admins</p>
            </div>
          </div>
          <div className="stat-card orange">
            <div className="stat-icon">👤</div>
            <div className="stat-info">
              <h3>{totalUsers - adminCount}</h3>
              <p>Regular Users</p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search by username, email or name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Delete message */}
        {deleteMsg && <div className={`alert-msg ${deleteMsg.startsWith('✅') ? 'success' : 'error'}`}>{deleteMsg}</div>}

        {/* Users Table */}
        <div className="table-card">
          {loading ? (
            <div className="loading">⏳ Loading users...</div>
          ) : error ? (
            <div className="error-msg">{error}</div>
          ) : (
            <table className="users-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Username</th>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Date Joined</th>
                  <th>Last Login</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan="9" className="no-data">No users found.</td></tr>
                ) : (
                  filtered.map((u, index) => (
                    <tr key={u.id} className={u.is_superuser ? 'admin-row' : ''}>
                      <td>{index + 1}</td>
                      <td><strong>{u.username}</strong></td>
                      <td>{u.first_name || u.last_name ? `${u.first_name} ${u.last_name}`.trim() : '—'}</td>
                      <td>{u.email || '—'}</td>
                      <td>
                        {u.is_superuser
                          ? <span className="badge admin">Admin</span>
                          : <span className="badge user">User</span>}
                      </td>
                      <td>
                        {u.is_active
                          ? <span className="badge active">Active</span>
                          : <span className="badge inactive">Inactive</span>}
                      </td>
                      <td>{u.date_joined}</td>
                      <td>{u.last_login}</td>
                      <td>
                        {!u.is_superuser && (
                          <button
                            className="btn-delete"
                            onClick={() => handleDelete(u.id, u.username)}
                          >
                            🗑️ Delete
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>

        <p className="footer-note">
          Showing {filtered.length} of {totalUsers} users •
          <button className="refresh-btn" onClick={fetchUsers}> 🔄 Refresh</button>
        </p>
      </main>
    </div>
  );
}

export default AdminDashboard;
