import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';

const LoginPage = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await authAPI.login(form);
      login(data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Left Panel */}
        <div style={styles.leftPanel}>
          <div style={styles.leftContent}>
            <div style={styles.bigIcon}>🛒</div>
            <h2 style={styles.leftTitle}>Welcome Back!</h2>
            <p style={styles.leftSub}>Sign in to explore 50+ amazing products across all categories.</p>
            <div style={styles.features}>
              {['💻 Electronics & Gadgets', '👗 Latest Fashion', '📚 Best-Selling Books', '🏠 Home Essentials', '⚽ Sports Gear'].map(f => (
                <div key={f} style={styles.feature}>{f}</div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div style={styles.rightPanel}>
          <h1 style={styles.title}>Sign In</h1>
          <p style={styles.subtitle}>Access your ShopNest account</p>

          {error && <div style={styles.error}><span>⚠️</span> {error}</div>}

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Email Address</label>
              <div style={styles.inputWrapper}>
                <span style={styles.inputIcon}>📧</span>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                  style={styles.input}
                />
              </div>
            </div>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Password</label>
              <div style={styles.inputWrapper}>
                <span style={styles.inputIcon}>🔒</span>
                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  style={styles.input}
                />
              </div>
            </div>

            <button type="submit" disabled={loading} style={styles.submitBtn}>
              {loading ? '⏳ Signing in...' : '🚀 Sign In'}
            </button>
          </form>

          <p style={styles.switchText}>
            Don't have an account?{' '}
            <Link to="/register" style={styles.link}>Create one free</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px',
  },
  card: {
    background: '#fff',
    borderRadius: '24px',
    overflow: 'hidden',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    maxWidth: '900px',
    width: '100%',
    boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
  },
  leftPanel: {
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
    padding: '48px 40px',
    display: 'flex',
    alignItems: 'center',
  },
  leftContent: { color: '#fff' },
  bigIcon: { fontSize: '56px', marginBottom: '20px' },
  leftTitle: { fontSize: '28px', fontWeight: '800', margin: '0 0 12px', color: '#fff' },
  leftSub: { color: '#a0aec0', lineHeight: 1.6, marginBottom: '28px' },
  features: { display: 'flex', flexDirection: 'column', gap: '10px' },
  feature: { color: '#e2e8f0', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' },
  rightPanel: { padding: '48px 40px' },
  title: { fontSize: '28px', fontWeight: '800', color: '#1a202c', margin: '0 0 6px' },
  subtitle: { color: '#718096', marginBottom: '28px', fontSize: '15px' },
  error: {
    background: '#fff5f5',
    border: '1px solid #fed7d7',
    color: '#c53030',
    padding: '12px 16px',
    borderRadius: '10px',
    marginBottom: '20px',
    fontSize: '14px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  form: { display: 'flex', flexDirection: 'column', gap: '18px' },
  fieldGroup: { display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { fontWeight: '600', fontSize: '13px', color: '#4a5568', textTransform: 'uppercase', letterSpacing: '0.5px' },
  inputWrapper: { position: 'relative' },
  inputIcon: { position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px' },
  input: {
    width: '100%',
    padding: '13px 14px 13px 40px',
    border: '2px solid #e2e8f0',
    borderRadius: '10px',
    fontSize: '15px',
    outline: 'none',
    boxSizing: 'border-box',
    color: '#2d3748',
    transition: 'border-color 0.2s',
  },
  submitBtn: {
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: '#fff',
    border: 'none',
    padding: '14px',
    borderRadius: '12px',
    fontWeight: '700',
    fontSize: '16px',
    cursor: 'pointer',
    marginTop: '8px',
    transition: 'opacity 0.2s',
  },
  switchText: { textAlign: 'center', marginTop: '24px', color: '#718096', fontSize: '14px' },
  link: { color: '#667eea', fontWeight: '600', textDecoration: 'none' },
};

export default LoginPage;
