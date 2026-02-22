import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        {/* Logo */}
        <Link to="/" style={styles.logo}>
          <span style={styles.logoIcon}>🛒</span>
          <span style={styles.logoText}>ShopNest</span>
        </Link>

        {/* Desktop Nav */}
        <div style={styles.navLinks}>
          <Link
            to="/"
            style={{ ...styles.navLink, ...(isActive('/') ? styles.activeLink : {}) }}
          >
            Home
          </Link>
          {user && (
            <Link
              to="/dashboard"
              style={{ ...styles.navLink, ...(isActive('/dashboard') ? styles.activeLink : {}) }}
            >
              Dashboard
            </Link>
          )}
        </div>

        {/* Auth Buttons */}
        <div style={styles.authButtons}>
          {user ? (
            <>
              <span style={styles.welcomeText}>👋 {user.name}</span>
              <button onClick={handleLogout} style={styles.logoutBtn}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.loginBtn}>Login</Link>
              <Link to="/register" style={styles.registerBtn}>Register</Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button style={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={styles.mobileMenu}>
          <Link to="/" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Home</Link>
          {user && (
            <Link to="/dashboard" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>
              Dashboard
            </Link>
          )}
          {user ? (
            <>
              <span style={styles.mobileName}>👋 {user.name}</span>
              <button onClick={handleLogout} style={styles.mobileLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Login</Link>
              <Link to="/register" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

const styles = {
  nav: {
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
  },
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '0 24px',
    height: '70px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    textDecoration: 'none',
  },
  logoIcon: { fontSize: '28px' },
  logoText: {
    fontSize: '24px',
    fontWeight: '800',
    background: 'linear-gradient(135deg, #e94560, #f5a623)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    letterSpacing: '-0.5px',
  },
  navLinks: {
    display: 'flex',
    gap: '8px',
    '@media (max-width: 768px)': { display: 'none' },
  },
  navLink: {
    color: '#a0aec0',
    textDecoration: 'none',
    padding: '8px 16px',
    borderRadius: '8px',
    fontWeight: '500',
    transition: 'all 0.2s',
    fontSize: '15px',
  },
  activeLink: {
    color: '#fff',
    background: 'rgba(255,255,255,0.1)',
  },
  authButtons: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  welcomeText: {
    color: '#e2e8f0',
    fontSize: '14px',
    fontWeight: '500',
  },
  loginBtn: {
    color: '#e2e8f0',
    textDecoration: 'none',
    padding: '8px 20px',
    borderRadius: '8px',
    fontWeight: '600',
    border: '1px solid rgba(255,255,255,0.2)',
    transition: 'all 0.2s',
    fontSize: '14px',
  },
  registerBtn: {
    background: 'linear-gradient(135deg, #e94560, #c0392b)',
    color: '#fff',
    textDecoration: 'none',
    padding: '8px 20px',
    borderRadius: '8px',
    fontWeight: '600',
    transition: 'all 0.2s',
    fontSize: '14px',
  },
  logoutBtn: {
    background: 'rgba(233,69,96,0.15)',
    color: '#e94560',
    border: '1px solid rgba(233,69,96,0.4)',
    padding: '8px 20px',
    borderRadius: '8px',
    fontWeight: '600',
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'all 0.2s',
  },
  hamburger: {
    display: 'none',
    background: 'none',
    border: 'none',
    color: '#fff',
    fontSize: '24px',
    cursor: 'pointer',
    '@media (max-width: 768px)': { display: 'block' },
  },
  mobileMenu: {
    display: 'flex',
    flexDirection: 'column',
    padding: '16px 24px',
    borderTop: '1px solid rgba(255,255,255,0.1)',
    gap: '12px',
  },
  mobileLink: {
    color: '#e2e8f0',
    textDecoration: 'none',
    padding: '10px 0',
    fontWeight: '500',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
  },
  mobileName: {
    color: '#a0aec0',
    fontSize: '14px',
    padding: '4px 0',
  },
  mobileLogout: {
    background: 'rgba(233,69,96,0.15)',
    color: '#e94560',
    border: '1px solid rgba(233,69,96,0.4)',
    padding: '10px',
    borderRadius: '8px',
    fontWeight: '600',
    cursor: 'pointer',
    fontSize: '14px',
  },
};

export default Navbar;
