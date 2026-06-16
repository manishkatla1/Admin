import React, { useState } from 'react';
import axios from 'axios';
import './Auth.css';

function Register({ onRegisterSuccess, onGoLogin }) {
  const [form, setForm]       = useState({ username: '', email: '', first_name: '', last_name: '', password: '', confirm: '' });
  const [error, setError]     = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');

    if (!form.username.trim() || !form.password) {
      setError('Username and password are required.');
      return;
    }
    if (form.password !== form.confirm) {
      setError('Passwords do not match.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post('http://localhost:8000/api/accounts/register/', {
        username:   form.username.trim(),
        password:   form.password,
        email:      form.email.trim(),
        first_name: form.first_name.trim(),
        last_name:  form.last_name.trim(),
      });
      setSuccess(`✅ ${res.data.message}! Redirecting to login...`);
      setTimeout(() => onRegisterSuccess(), 2000);
    } catch (err) {
      const msg = err.response?.data?.error || 'Registration failed. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card wide">
        <div className="auth-header">
          <div className="auth-icon">📝</div>
          <h2>Create Account</h2>
          <p>Register to get started</p>
        </div>

        <form onSubmit={handleRegister} className="auth-form">
          <div className="form-row">
            <div className="form-group">
              <label>First Name</label>
              <input type="text" name="first_name" placeholder="First name" value={form.first_name} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Last Name</label>
              <input type="text" name="last_name" placeholder="Last name" value={form.last_name} onChange={handleChange} />
            </div>
          </div>

          <div className="form-group">
            <label>Username <span className="required">*</span></label>
            <input type="text" name="username" placeholder="Choose a username" value={form.username} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" placeholder="Your email address" value={form.email} onChange={handleChange} />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Password <span className="required">*</span></label>
              <input type="password" name="password" placeholder="Min 6 characters" value={form.password} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Confirm Password <span className="required">*</span></label>
              <input type="password" name="confirm" placeholder="Repeat password" value={form.confirm} onChange={handleChange} />
            </div>
          </div>

          {error   && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <div className="auth-footer">
          <p>Already have an account?{' '}
            <button className="link-btn" onClick={onGoLogin}>Sign in here</button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
