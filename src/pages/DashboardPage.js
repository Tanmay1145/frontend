import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { productAPI } from '../services/api';

const StatCard = ({ icon, label, value, color }) => (
  <div style={{ ...styles.statCard, borderTop: `4px solid ${color}` }}>
    <div style={{ ...styles.statIcon, background: `${color}20`, color }}>{icon}</div>
    <div style={styles.statValue}>{value}</div>
    <div style={styles.statLabel}>{label}</div>
  </div>
);

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({ total: 0, byCategory: {} });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await productAPI.getProducts({});
        const byCategory = {};
        data.products.forEach((p) => {
          byCategory[p.category] = (byCategory[p.category] || 0) + 1;
        });
        setStats({ total: data.count, byCategory });
      } catch {}
    };
    fetchStats();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const categoryColors = {
    Electronics: '#3b82f6',
    Fashion: '#ec4899',
    Books: '#10b981',
    Home: '#f59e0b',
    Sports: '#8b5cf6',
  };

  const categoryIcons = {
    Electronics: '💻',
    Fashion: '👗',
    Books: '📚',
    Home: '🏠',
    Sports: '⚽',
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Welcome back, {user?.name}! 👋</h1>
            <p style={styles.subtitle}>{user?.email} · Member since {new Date().getFullYear()}</p>
          </div>
          <div style={styles.headerActions}>
            <button onClick={() => navigate('/')} style={styles.shopBtn}>🛍️ Browse Products</button>
            <button onClick={handleLogout} style={styles.logoutBtn}>🚪 Logout</button>
          </div>
        </div>

        {/* Profile Card */}
        <div style={styles.profileCard}>
          <div style={styles.avatar}>
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div style={styles.profileInfo}>
            <h2 style={styles.profileName}>{user?.name}</h2>
            <p style={styles.profileEmail}>📧 {user?.email}</p>
            <div style={styles.profileBadge}>✅ Verified Member</div>
          </div>
          <div style={styles.profileRight}>
            <div style={styles.tokenInfo}>
              <span style={styles.tokenLabel}>🔑 JWT Active Session</span>
              <span style={styles.tokenStatus}>Authenticated</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <h2 style={styles.sectionTitle}>📊 Store Statistics</h2>
        <div style={styles.statsGrid}>
          <StatCard icon="📦" label="Total Products" value={stats.total} color="#667eea" />
          {Object.entries(stats.byCategory).map(([cat, count]) => (
            <StatCard
              key={cat}
              icon={categoryIcons[cat]}
              label={cat}
              value={count + ' items'}
              color={categoryColors[cat]}
            />
          ))}
        </div>

        {/* Category Breakdown */}
        <h2 style={styles.sectionTitle}>🗂️ Category Breakdown</h2>
        <div style={styles.categoryGrid}>
          {Object.entries(stats.byCategory).map(([cat, count]) => (
            <div key={cat} style={styles.categoryCard}>
              <div style={{ ...styles.catIcon, background: `${categoryColors[cat]}20` }}>
                {categoryIcons[cat]}
              </div>
              <div style={styles.catInfo}>
                <div style={styles.catName}>{cat}</div>
                <div style={styles.catCount}>{count} products</div>
              </div>
              <div style={styles.catBar}>
                <div
                  style={{
                    ...styles.catBarFill,
                    width: `${(count / stats.total) * 100}%`,
                    background: categoryColors[cat],
                  }}
                />
              </div>
              <div style={{ ...styles.catPercent, color: categoryColors[cat] }}>
                {stats.total ? Math.round((count / stats.total) * 100) : 0}%
              </div>
            </div>
          ))}
        </div>

        {/* Account Info */}
        <h2 style={styles.sectionTitle}>🔐 Account Information</h2>
        <div style={styles.infoCard}>
          {[
            { label: 'Full Name', value: user?.name, icon: '👤' },
            { label: 'Email', value: user?.email, icon: '📧' },
            { label: 'Account ID', value: user?._id, icon: '🆔' },
            { label: 'Auth Method', value: 'JWT (JSON Web Token)', icon: '🔑' },
            { label: 'Status', value: 'Active', icon: '✅' },
          ].map((row) => (
            <div key={row.label} style={styles.infoRow}>
              <span style={styles.infoIcon}>{row.icon}</span>
              <span style={styles.infoLabel}>{row.label}</span>
              <span style={styles.infoValue}>{row.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { background: '#f0f4f8', minHeight: '100vh', padding: '32px 24px' },
  container: { maxWidth: '1100px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '28px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' },
  title: { fontSize: '28px', fontWeight: '800', color: '#1a202c', margin: '0 0 4px' },
  subtitle: { color: '#718096', margin: 0 },
  headerActions: { display: 'flex', gap: '12px' },
  shopBtn: {
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: '#fff',
    border: 'none',
    padding: '10px 22px',
    borderRadius: '10px',
    fontWeight: '600',
    cursor: 'pointer',
    fontSize: '14px',
  },
  logoutBtn: {
    background: 'rgba(233,69,96,0.1)',
    color: '#e94560',
    border: '1px solid rgba(233,69,96,0.3)',
    padding: '10px 22px',
    borderRadius: '10px',
    fontWeight: '600',
    cursor: 'pointer',
    fontSize: '14px',
  },
  profileCard: {
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
    borderRadius: '20px',
    padding: '32px',
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
    flexWrap: 'wrap',
  },
  avatar: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '36px',
    fontWeight: '800',
    color: '#fff',
    minWidth: '80px',
  },
  profileInfo: { flex: 1 },
  profileName: { fontSize: '22px', fontWeight: '800', color: '#fff', margin: '0 0 6px' },
  profileEmail: { color: '#a0aec0', margin: '0 0 12px', fontSize: '14px' },
  profileBadge: {
    background: 'rgba(16,185,129,0.2)',
    color: '#10b981',
    border: '1px solid rgba(16,185,129,0.3)',
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: '600',
    display: 'inline-block',
  },
  profileRight: { marginLeft: 'auto' },
  tokenInfo: { background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '16px 20px', textAlign: 'right' },
  tokenLabel: { display: 'block', color: '#a0aec0', fontSize: '13px', marginBottom: '6px' },
  tokenStatus: { color: '#10b981', fontWeight: '700', fontSize: '16px' },
  sectionTitle: { fontSize: '18px', fontWeight: '700', color: '#2d3748', margin: 0 },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '16px' },
  statCard: {
    background: '#fff',
    borderRadius: '16px',
    padding: '20px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
    textAlign: 'center',
  },
  statIcon: { width: '44px', height: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', margin: '0 auto 12px' },
  statValue: { fontSize: '22px', fontWeight: '800', color: '#1a202c', marginBottom: '4px' },
  statLabel: { fontSize: '13px', color: '#718096', fontWeight: '500' },
  categoryGrid: { display: 'flex', flexDirection: 'column', gap: '12px' },
  categoryCard: {
    background: '#fff',
    borderRadius: '14px',
    padding: '16px 20px',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
  },
  catIcon: { width: '44px', height: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', minWidth: '44px' },
  catInfo: { minWidth: '120px' },
  catName: { fontWeight: '700', color: '#2d3748', fontSize: '15px' },
  catCount: { color: '#718096', fontSize: '13px' },
  catBar: { flex: 1, height: '8px', background: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' },
  catBarFill: { height: '100%', borderRadius: '4px', transition: 'width 0.5s ease' },
  catPercent: { fontWeight: '700', fontSize: '15px', minWidth: '44px', textAlign: 'right' },
  infoCard: {
    background: '#fff',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
  },
  infoRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '16px 24px',
    borderBottom: '1px solid #f0f4f8',
  },
  infoIcon: { fontSize: '20px', minWidth: '28px' },
  infoLabel: { color: '#718096', fontSize: '14px', fontWeight: '500', minWidth: '120px' },
  infoValue: { color: '#2d3748', fontWeight: '600', fontSize: '14px', wordBreak: 'break-all' },
};

export default DashboardPage;
