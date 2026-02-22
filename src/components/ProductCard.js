import React, { useState } from 'react';

const categoryColors = {
  Electronics: { bg: '#dbeafe', text: '#1d4ed8', dot: '#3b82f6' },
  Fashion: { bg: '#fce7f3', text: '#be185d', dot: '#ec4899' },
  Books: { bg: '#d1fae5', text: '#065f46', dot: '#10b981' },
  Home: { bg: '#fef3c7', text: '#92400e', dot: '#f59e0b' },
  Sports: { bg: '#ede9fe', text: '#5b21b6', dot: '#8b5cf6' },
};

const StarRating = ({ rating }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <span key={i} style={{ color: i <= Math.round(rating) ? '#f59e0b' : '#d1d5db', fontSize: '14px' }}>
        ★
      </span>
    );
  }
  return <span>{stars}</span>;
};

const ProductCard = ({ product }) => {
  const [imgError, setImgError] = useState(false);
  const colors = categoryColors[product.category] || categoryColors.Home;

  return (
    <div style={styles.card}>
      <div style={styles.imageWrapper}>
        <img
          src={imgError ? `https://picsum.photos/seed/${product._id}/400/300` : product.image}
          alt={product.name}
          style={styles.image}
          onError={() => setImgError(true)}
        />
        <div style={{ ...styles.badge, background: colors.bg, color: colors.text }}>
          <span style={{ ...styles.dot, background: colors.dot }} />
          {product.category}
        </div>
      </div>
      <div style={styles.body}>
        <h3 style={styles.name}>{product.name}</h3>
        <p style={styles.desc}>{product.description}</p>
        <div style={styles.footer}>
          <div style={styles.ratingRow}>
            <StarRating rating={product.rating} />
            <span style={styles.ratingNum}>{product.rating}</span>
          </div>
          <span style={styles.price}>${product.price.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

const styles = {
  card: {
    background: '#fff',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 2px 16px rgba(0,0,0,0.08)',
    transition: 'transform 0.25s ease, box-shadow 0.25s ease',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    ':hover': { transform: 'translateY(-4px)' },
  },
  imageWrapper: { position: 'relative', overflow: 'hidden', height: '220px' },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.3s ease',
  },
  badge: {
    position: 'absolute',
    top: '12px',
    left: '12px',
    padding: '4px 10px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
  },
  dot: { width: '6px', height: '6px', borderRadius: '50%', display: 'inline-block' },
  body: { padding: '18px', flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' },
  name: { margin: 0, fontSize: '16px', fontWeight: '700', color: '#1a202c', lineHeight: 1.3 },
  desc: {
    margin: 0,
    fontSize: '13px',
    color: '#718096',
    lineHeight: 1.5,
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    flex: 1,
  },
  footer: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' },
  ratingRow: { display: 'flex', alignItems: 'center', gap: '4px' },
  ratingNum: { fontSize: '13px', fontWeight: '600', color: '#4a5568' },
  price: { fontSize: '20px', fontWeight: '800', color: '#e94560' },
};

export default ProductCard;
