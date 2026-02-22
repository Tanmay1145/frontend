import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';

const RegisterPage = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) return setError('Passwords do not match');
    if (form.password.length < 6) return setError('Password must be at least 6 characters');
    setLoading(true);
    try {
      const { data } = await authAPI.register({ name: form.name, email: form.email, password: form.password });
      login(data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: 'name', label: 'Full Name', type: 'text', placeholder: 'John Doe', icon: '👤' },
    { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com', icon: '📧' },
    { name: 'password', label: 'Password', type: 'password', placeholder: 'Min 6 characters', icon: '🔒' },
    { name: 'confirm', label: 'Confirm Password', type: 'password', placeholder: 'Repeat your password', icon: '✅' },
  ];

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Left Panel */}
        <div style={styles.leftPanel}>
          <div>
            <div style={{ fontSize: '56px', marginBottom: '20px' }}>✨</div>
            <h2 style={styles.leftTitle}>Join ShopNest</h2>
            <p style={styles.leftSub}>Create a free account and unlock access to thousands of products.</p>
            <div style={styles.perks}>
              {[
                { icon: '🎁', text: 'Access 50+ curated products' },
                { icon: '🔍', text: 'Advanced search & filters' },
                { icon: '⭐', text: 'Personalized recommendations' },
                { icon: '🔐', text: 'Secure JWT authentication' },
              ].map((p) => (
                <div key={p.text} style={styles.perk}>
                  <span style={styles.perkIcon}>{p.icon}</span>
                  <span style={styles.perkText}>{p.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div style={styles.rightPanel}>
          <h1 style={styles.title}>Create Account</h1>
          <p style={styles.subtitle}>Start your shopping journey today</p>

          {error && <div style={styles.error}><span>⚠️</span> {error}</div>}

          <form onSubmit={handleSubmit} style={styles.form}>
            {fields.map((f) => (
              <div key={f.name} style={styles.fieldGroup}>
                <label style={styles.label}>{f.label}</label>
                <div style={styles.inputWrapper}>
                  <span style={styles.inputIcon}>{f.icon}</span>
                  <input
                    type={f.type}
                    name={f.name}
                    placeholder={f.placeholder}
                    value={form[f.name]}
                    onChange={handleChange}
                    required
                    style={styles.input}
                  />
                </div>
              </div>
            ))}

            <button type="submit" disabled={loading} style={styles.submitBtn}>
              {loading ? '⏳ Creating account...' : '🎉 Create Account'}
            </button>
          </form>

          <p style={styles.switchText}>
            Already have an account?{' '}
            <Link to="/login" style={styles.link}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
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
    color: '#fff',
  },
  leftTitle: { fontSize: '26px', fontWeight: '800', margin: '0 0 12px' },
  leftSub: { color: '#a0aec0', lineHeight: 1.6, marginBottom: '32px' },
  perks: { display: 'flex', flexDirection: 'column', gap: '14px' },
  perk: { display: 'flex', alignItems: 'center', gap: '12px' },
  perkIcon: { fontSize: '20px', minWidth: '28px' },
  perkText: { color: '#e2e8f0', fontSize: '14px' },
  rightPanel: { padding: '40px 40px' },
  title: { fontSize: '26px', fontWeight: '800', color: '#1a202c', margin: '0 0 6px' },
  subtitle: { color: '#718096', marginBottom: '24px', fontSize: '14px' },
  error: {
    background: '#fff5f5',
    border: '1px solid #fed7d7',
    color: '#c53030',
    padding: '12px 16px',
    borderRadius: '10px',
    marginBottom: '16px',
    fontSize: '14px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  form: { display: 'flex', flexDirection: 'column', gap: '14px' },
  fieldGroup: { display: 'flex', flexDirection: 'column', gap: '5px' },
  label: { fontWeight: '600', fontSize: '12px', color: '#4a5568', textTransform: 'uppercase', letterSpacing: '0.5px' },
  inputWrapper: { position: 'relative' },
  inputIcon: { position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', fontSize: '15px' },
  input: {
    width: '100%',
    padding: '12px 14px 12px 38px',
    border: '2px solid #e2e8f0',
    borderRadius: '10px',
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
    color: '#2d3748',
    transition: 'border-color 0.2s',
  },
  submitBtn: {
    background: 'linear-gradient(135deg, #f093fb, #f5576c)',
    color: '#fff',
    border: 'none',
    padding: '14px',
    borderRadius: '12px',
    fontWeight: '700',
    fontSize: '15px',
    cursor: 'pointer',
    marginTop: '4px',
  },
  switchText: { textAlign: 'center', marginTop: '20px', color: '#718096', fontSize: '14px' },
  link: { color: '#f5576c', fontWeight: '600', textDecoration: 'none' },
};

export default RegisterPage;
