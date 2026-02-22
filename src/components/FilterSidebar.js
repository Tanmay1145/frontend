import React from 'react';

const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Books', 'Home', 'Sports'];

const categoryIcons = {
  All: '🛍️',
  Electronics: '💻',
  Fashion: '👗',
  Books: '📚',
  Home: '🏠',
  Sports: '⚽',
};

const FilterSidebar = ({ filters, onChange, onReset, totalCount }) => {
  const handleChange = (key, value) => onChange({ ...filters, [key]: value });

  return (
    <aside style={styles.sidebar}>
      <div style={styles.header}>
        <h2 style={styles.title}>🔍 Filters</h2>
        <button onClick={onReset} style={styles.resetBtn}>Reset</button>
      </div>
      <p style={styles.count}>{totalCount} products found</p>

      {/* Search */}
      <div style={styles.section}>
        <label style={styles.label}>Search</label>
        <div style={styles.searchWrapper}>
          <span style={styles.searchIcon}>🔎</span>
          <input
            type="text"
            placeholder="Search products..."
            value={filters.search}
            onChange={(e) => handleChange('search', e.target.value)}
            style={styles.searchInput}
          />
        </div>
      </div>

      {/* Category */}
      <div style={styles.section}>
        <label style={styles.label}>Category</label>
        <div style={styles.categoryList}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleChange('category', cat)}
              style={{
                ...styles.catBtn,
                ...(filters.category === cat ? styles.catBtnActive : {}),
              }}
            >
              <span>{categoryIcons[cat]}</span>
              <span>{cat}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div style={styles.section}>
        <label style={styles.label}>Price Range</label>
        <div style={styles.priceInputs}>
          <div style={styles.priceField}>
            <span style={styles.pricePre}>$</span>
            <input
              type="number"
              placeholder="Min"
              value={filters.minPrice}
              onChange={(e) => handleChange('minPrice', e.target.value)}
              style={styles.priceInput}
              min="0"
            />
          </div>
          <span style={styles.priceDash}>—</span>
          <div style={styles.priceField}>
            <span style={styles.pricePre}>$</span>
            <input
              type="number"
              placeholder="Max"
              value={filters.maxPrice}
              onChange={(e) => handleChange('maxPrice', e.target.value)}
              style={styles.priceInput}
              min="0"
            />
          </div>
        </div>
      </div>

      {/* Sort */}
      <div style={styles.section}>
        <label style={styles.label}>Sort By</label>
        <select
          value={filters.sort}
          onChange={(e) => handleChange('sort', e.target.value)}
          style={styles.select}
        >
          <option value="">Default</option>
          <option value="price_asc">Price: Low to High ↑</option>
          <option value="price_desc">Price: High to Low ↓</option>
        </select>
      </div>
    </aside>
  );
};

const styles = {
  sidebar: {
    background: '#fff',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 2px 16px rgba(0,0,0,0.08)',
    height: 'fit-content',
    position: 'sticky',
    top: '90px',
    minWidth: '260px',
  },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' },
  title: { margin: 0, fontSize: '18px', fontWeight: '700', color: '#1a202c' },
  resetBtn: {
    background: 'rgba(233,69,96,0.1)',
    color: '#e94560',
    border: 'none',
    padding: '6px 14px',
    borderRadius: '8px',
    fontWeight: '600',
    cursor: 'pointer',
    fontSize: '13px',
  },
  count: { color: '#718096', fontSize: '13px', marginBottom: '20px' },
  section: { marginBottom: '24px' },
  label: { display: 'block', fontWeight: '600', fontSize: '13px', color: '#4a5568', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.5px' },
  searchWrapper: { position: 'relative' },
  searchIcon: { position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', fontSize: '14px' },
  searchInput: {
    width: '100%',
    padding: '10px 10px 10px 34px',
    border: '2px solid #e2e8f0',
    borderRadius: '10px',
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s',
    color: '#2d3748',
  },
  categoryList: { display: 'flex', flexDirection: 'column', gap: '6px' },
  catBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '10px 14px',
    background: '#f7fafc',
    border: '2px solid transparent',
    borderRadius: '10px',
    cursor: 'pointer',
    fontWeight: '500',
    fontSize: '14px',
    color: '#4a5568',
    textAlign: 'left',
    transition: 'all 0.2s',
  },
  catBtnActive: {
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: '#fff',
    borderColor: 'transparent',
  },
  priceInputs: { display: 'flex', alignItems: 'center', gap: '8px' },
  priceField: { position: 'relative', flex: 1 },
  pricePre: { position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#718096', fontSize: '14px', fontWeight: '600' },
  priceInput: {
    width: '100%',
    padding: '10px 8px 10px 24px',
    border: '2px solid #e2e8f0',
    borderRadius: '10px',
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
    color: '#2d3748',
  },
  priceDash: { color: '#a0aec0', fontWeight: '600' },
  select: {
    width: '100%',
    padding: '10px 14px',
    border: '2px solid #e2e8f0',
    borderRadius: '10px',
    fontSize: '14px',
    outline: 'none',
    background: '#f7fafc',
    color: '#2d3748',
    cursor: 'pointer',
  },
};

export default FilterSidebar;
