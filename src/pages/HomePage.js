import React, { useState, useEffect, useCallback, useRef } from 'react';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import { productAPI } from '../services/api';

const DEFAULT_FILTERS = {
  category: 'All',
  minPrice: '',
  maxPrice: '',
  search: '',
  sort: '',
};

const Spinner = () => (
  <div style={styles.spinnerWrap}>
    <div style={styles.spinner} />
    <p style={styles.spinnerText}>Loading products...</p>
  </div>
);

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const debounceRef = useRef(null);

  const fetchProducts = useCallback(async (f) => {
    setLoading(true);
    setError('');
    try {
      const { data } = await productAPI.getProducts(f);
      setProducts(data.products || []);
    } catch (err) {
      setError('Failed to load products. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Debounce filter changes
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      fetchProducts(filters);
    }, 350);
    return () => clearTimeout(debounceRef.current);
  }, [filters, fetchProducts]);

  const handleFilterChange = (newFilters) => setFilters(newFilters);
  const handleReset = () => setFilters(DEFAULT_FILTERS);

  return (
    <div style={styles.page}>
      {/* Hero */}
      <div style={styles.hero}>
        <div style={styles.heroInner}>
          <h1 style={styles.heroTitle}>Discover Amazing Products</h1>
          <p style={styles.heroSub}>Explore 50+ curated products across 5 categories</p>
          <div style={styles.heroBadges}>
            {['💻 Electronics', '👗 Fashion', '📚 Books', '🏠 Home', '⚽ Sports'].map((b) => (
              <span key={b} style={styles.heroBadge}>{b}</span>
            ))}
          </div>
        </div>
      </div>

      <div style={styles.layout}>
        {/* Sidebar */}
        <FilterSidebar
          filters={filters}
          onChange={handleFilterChange}
          onReset={handleReset}
          totalCount={products.length}
        />

        {/* Products */}
        <main style={styles.main}>
          {error && (
            <div style={styles.error}>
              <span style={{ fontSize: '24px' }}>⚠️</span>
              <p>{error}</p>
            </div>
          )}

          {loading ? (
            <Spinner />
          ) : products.length === 0 ? (
            <div style={styles.empty}>
              <span style={{ fontSize: '64px' }}>🔍</span>
              <h3 style={styles.emptyTitle}>No products found</h3>
              <p style={styles.emptySub}>Try adjusting your filters</p>
              <button onClick={handleReset} style={styles.emptyBtn}>Clear Filters</button>
            </div>
          ) : (
            <div style={styles.grid}>
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

const styles = {
  page: { background: '#f0f4f8', minHeight: '100vh' },
  hero: {
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    padding: '60px 24px',
    textAlign: 'center',
  },
  heroInner: { maxWidth: '700px', margin: '0 auto' },
  heroTitle: {
    color: '#fff',
    fontSize: '42px',
    fontWeight: '800',
    margin: '0 0 12px',
    letterSpacing: '-1px',
  },
  heroSub: { color: '#a0aec0', fontSize: '18px', margin: '0 0 24px' },
  heroBadges: { display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px' },
  heroBadge: {
    background: 'rgba(255,255,255,0.1)',
    color: '#e2e8f0',
    padding: '6px 16px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: '500',
    border: '1px solid rgba(255,255,255,0.15)',
  },
  layout: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '32px 24px',
    display: 'grid',
    gridTemplateColumns: '280px 1fr',
    gap: '28px',
    alignItems: 'start',
  },
  main: { minHeight: '400px' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: '24px',
  },
  spinnerWrap: { display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '80px 0' },
  spinner: {
    width: '48px',
    height: '48px',
    border: '4px solid #e2e8f0',
    borderTop: '4px solid #667eea',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  },
  spinnerText: { color: '#718096', marginTop: '16px' },
  error: {
    background: '#fff5f5',
    border: '1px solid #fed7d7',
    color: '#c53030',
    padding: '24px',
    borderRadius: '12px',
    textAlign: 'center',
    marginBottom: '24px',
  },
  empty: {
    textAlign: 'center',
    padding: '80px 0',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
  },
  emptyTitle: { fontSize: '22px', fontWeight: '700', color: '#2d3748', margin: 0 },
  emptySub: { color: '#718096', margin: 0 },
  emptyBtn: {
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: '#fff',
    border: 'none',
    padding: '10px 24px',
    borderRadius: '10px',
    fontWeight: '600',
    cursor: 'pointer',
    fontSize: '14px',
    marginTop: '8px',
  },
};

export default HomePage;
