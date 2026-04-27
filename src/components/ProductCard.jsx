import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist, currentUser } = useAuth();
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const isWished = wishlist.find(i => i.id === product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const badgeColors = {
    'Hot': '#ef4444', 'Sale': '#f59e0b', 'New': '#22c55e', 'Best Seller': '#8b5cf6',
    'Limited': '#ef4444', 'Trending': '#06b6d4', 'Classic': '#6366f1', 'Luxury': '#d4af37',
    'Top Rated': '#f59e0b', 'Popular': '#22c55e', 'Smart': '#06b6d4', 'Comfort': '#8b5cf6',
    'Viral': '#f43f5e', 'Gift Set': '#ec4899', 'Pro': '#3b82f6', 'Eco': '#22c55e',
    'Bestseller': '#f59e0b', 'Limited Stock': '#ef4444', 'Premium': '#d4af37', 'Collector': '#8b5cf6',
  };
  const badgeColor = badgeColors[product.badge] || 'var(--accent)';

  return (
    <Link to={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
      <div className="card" style={{
        overflow: 'hidden', cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s',
        position: 'relative', height: '100%', display: 'flex', flexDirection: 'column'
      }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.5)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'var(--shadow)'; }}
      >
        {/* Image */}
        <div style={{ position: 'relative', height: 220, overflow: 'hidden', background: '#1a1a2e' }}>
          <img
            src={imgError ? 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80' : product.image}
            alt={product.name}
            onError={() => setImgError(true)}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
            onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.target.style.transform = 'scale(1)'}
          />
          {/* Badges */}
          {product.badge && (
            <span style={{
              position: 'absolute', top: 12, left: 12,
              background: badgeColor, color: 'white',
              padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700
            }}>{product.badge}</span>
          )}
          {product.discount && (
            <span style={{
              position: 'absolute', top: 12, right: 12,
              background: 'rgba(0,0,0,0.7)', color: 'var(--accent2)',
              padding: '3px 8px', borderRadius: 8, fontSize: 11, fontWeight: 700
            }}>-{product.discount}%</span>
          )}
          {/* Wishlist */}
          <button onClick={handleWishlist} style={{
            position: 'absolute', bottom: 12, right: 12,
            width: 36, height: 36, borderRadius: '50%',
            background: isWished ? 'rgba(239,68,68,0.9)' : 'rgba(0,0,0,0.6)',
            border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s'
          }}>
            <Heart size={16} color="white" fill={isWished ? 'white' : 'none'} />
          </button>
        </div>

        {/* Info */}
        <div style={{ padding: 16, flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontSize: 11, color: 'var(--text2)', fontWeight: 500 }}>{product.category}</div>
          <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--text)', lineHeight: 1.4, flex: 1 }}
            title={product.name}>
            {product.name.length > 45 ? product.name.slice(0, 45) + '...' : product.name}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} fill={i < Math.floor(product.rating) ? 'var(--gold)' : 'none'} color={i < Math.floor(product.rating) ? 'var(--gold)' : 'var(--border)'} />
              ))}
            </div>
            <span style={{ fontSize: 12, color: 'var(--text2)' }}>{product.rating} ({product.reviews})</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontFamily: 'Playfair Display', fontSize: 18, fontWeight: 700, color: 'var(--accent)' }}>
              ₨{product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span style={{ fontSize: 13, color: 'var(--text2)', textDecoration: 'line-through' }}>
                ₨{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          <button onClick={handleAddToCart} className="btn btn-primary" style={{
            width: '100%', justifyContent: 'center', padding: '10px',
            background: added ? 'linear-gradient(135deg, #22c55e, #16a34a)' : undefined,
            boxShadow: added ? '0 4px 20px rgba(34,197,94,0.35)' : undefined
          }}>
            {added ? '✓ Added to Cart' : <><ShoppingCart size={15} /> Add to Cart</>}
          </button>
        </div>
      </div>
    </Link>
  );
}
