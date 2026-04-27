import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, Star, ArrowLeft, Truck, Shield, RotateCcw, Store, Plus, Minus, Zap } from 'lucide-react';
import { products } from '../data/products';
import { useAuth } from '../context/AuthContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));
  const { addToCart, toggleWishlist, wishlist } = useAuth();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState('desc');
  const [added, setAdded] = useState(false);

  if (!product) return (
    <div style={{ textAlign: 'center', padding: '100px 24px' }}>
      <h2>Product not found</h2>
      <Link to="/" className="btn btn-primary" style={{ marginTop: 16, display: 'inline-flex' }}>Back to Home</Link>
    </div>
  );

  const isWished = wishlist.find(i => i.id === product.id);
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div style={{ minHeight: '100vh', padding: '32px 24px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <button onClick={() => navigate(-1)} className="btn btn-ghost" style={{ marginBottom: 24, padding: '8px 16px' }}>
          <ArrowLeft size={16} /> Back
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'start' }}>
          {/* Image */}
          <div>
            <div style={{ borderRadius: 20, overflow: 'hidden', background: 'var(--bg3)', height: 480 }}>
              <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>

          {/* Details */}
          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
              <span className="badge badge-orange">{product.category}</span>
              {product.badge && <span className="badge badge-gold">{product.badge}</span>}
              {product.stock <= 5 && <span className="badge" style={{ background: 'rgba(239,68,68,0.15)', color: 'var(--danger)', border: '1px solid rgba(239,68,68,0.3)' }}>Only {product.stock} left!</span>}
            </div>

            <h1 style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.3, marginBottom: 16 }}>{product.name}</h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < Math.floor(product.rating) ? 'var(--gold)' : 'none'} color={i < Math.floor(product.rating) ? 'var(--gold)' : 'var(--border)'} />
                ))}
              </div>
              <span style={{ fontWeight: 700, color: 'var(--gold)' }}>{product.rating}</span>
              <span style={{ color: 'var(--text2)', fontSize: 14 }}>{product.reviews} reviews</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 24 }}>
              <span style={{ fontFamily: 'Playfair Display', fontSize: 40, fontWeight: 700, color: 'var(--accent)' }}>
                ₨{product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <>
                  <span style={{ fontSize: 20, color: 'var(--text2)', textDecoration: 'line-through' }}>₨{product.originalPrice.toLocaleString()}</span>
                  <span style={{ background: 'rgba(34,197,94,0.15)', color: 'var(--success)', padding: '4px 10px', borderRadius: 8, fontSize: 14, fontWeight: 700 }}>Save {product.discount}%</span>
                </>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', background: 'var(--bg3)', borderRadius: 12, border: '1px solid var(--border)', marginBottom: 24 }}>
              <Store size={18} color="var(--accent)" />
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{product.vendor}</div>
                <div style={{ fontSize: 12, color: 'var(--text2)' }}>Verified Vendor</div>
              </div>
              <span className="badge badge-green" style={{ marginLeft: 'auto' }}>✓ Trusted</span>
            </div>

            {/* Qty + Add to Cart */}
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 10 }}>
                <button onClick={() => setQty(Math.max(1, qty-1))} style={{ padding: '10px 16px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text)', fontSize: 18 }}>−</button>
                <span style={{ padding: '10px 16px', fontWeight: 700, fontSize: 16, minWidth: 50, textAlign: 'center' }}>{qty}</span>
                <button onClick={() => setQty(Math.min(product.stock, qty+1))} style={{ padding: '10px 16px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text)', fontSize: 18 }}>+</button>
              </div>
              <button onClick={handleAddToCart} className="btn btn-primary" style={{ flex: 1, justifyContent: 'center', padding: '12px',
                background: added ? 'linear-gradient(135deg, #22c55e, #16a34a)' : undefined }}>
                {added ? '✓ Added to Cart!' : <><ShoppingCart size={16} /> Add to Cart</>}
              </button>
              <button onClick={() => toggleWishlist(product)} style={{
                padding: '12px', borderRadius: 10, border: '1.5px solid var(--border)',
                background: isWished ? 'rgba(239,68,68,0.1)' : 'var(--bg3)', cursor: 'pointer',
                color: isWished ? 'var(--danger)' : 'var(--text2)'
              }}>
                <Heart size={20} fill={isWished ? 'currentColor' : 'none'} />
              </button>
            </div>

            <Link to="/cart" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', marginBottom: 24 }}>
              <Zap size={16} /> Buy Now
            </Link>

            {/* Info Badges */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
              {[
                [<Truck size={16} />, 'Free Delivery', 'On orders >₨5000'],
                [<Shield size={16} />, 'Authentic', '100% genuine'],
                [<RotateCcw size={16} />, 'Easy Return', '30 days'],
              ].map(([icon, title, sub]) => (
                <div key={title} style={{ padding: '12px', background: 'var(--bg3)', borderRadius: 10, border: '1px solid var(--border)', textAlign: 'center' }}>
                  <div style={{ color: 'var(--accent)', marginBottom: 4 }}>{icon}</div>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>{title}</div>
                  <div style={{ fontSize: 11, color: 'var(--text2)' }}>{sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ marginTop: 60 }}>
          <div style={{ display: 'flex', gap: 4, borderBottom: '1px solid var(--border)', marginBottom: 24 }}>
            {['desc', 'specs', 'reviews'].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{
                padding: '12px 24px', background: 'none', border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 600,
                color: tab === t ? 'var(--accent)' : 'var(--text2)',
                borderBottom: `2px solid ${tab === t ? 'var(--accent)' : 'transparent'}`,
                textTransform: 'capitalize'
              }}>{t === 'desc' ? 'Description' : t === 'specs' ? 'Specifications' : 'Reviews'}</button>
            ))}
          </div>
          <div className="card" style={{ padding: 24 }}>
            {tab === 'desc' && <p style={{ color: 'var(--text2)', lineHeight: 1.8, fontSize: 15 }}>{product.description}<br/><br/>This product is sourced from verified vendors and comes with full warranty support. Shop with confidence on ShopZone — Pakistan's most trusted marketplace.</p>}
            {tab === 'specs' && (
              <div style={{ display: 'grid', gap: 12 }}>
                {[['Brand', product.vendor], ['Category', product.category], ['Stock', `${product.stock} units`], ['Rating', `${product.rating}/5 (${product.reviews} reviews)`], ['Condition', 'Brand New'], ['Warranty', '1 Year Manufacturer']].map(([k,v]) => (
                  <div key={k} style={{ display: 'flex', gap: 16, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                    <span style={{ color: 'var(--text2)', minWidth: 140, fontSize: 14 }}>{k}</span>
                    <span style={{ fontWeight: 600, fontSize: 14 }}>{v}</span>
                  </div>
                ))}
              </div>
            )}
            {tab === 'reviews' && (
              <div style={{ display: 'flex', gap: 16, flexDirection: 'column' }}>
                {[
                  { user: 'Ahmad K.', rating: 5, comment: 'Excellent product! Exactly as described. Fast delivery.', date: '3 days ago' },
                  { user: 'Sana M.', rating: 4, comment: 'Great quality, worth the price. Highly recommended!', date: '1 week ago' },
                  { user: 'Bilal R.', rating: 5, comment: 'Amazing! Better than expected. Will buy again.', date: '2 weeks ago' },
                ].map(r => (
                  <div key={r.user} style={{ padding: '16px', background: 'var(--bg3)', borderRadius: 12, border: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                      <div style={{ fontWeight: 600 }}>{r.user}</div>
                      <span style={{ fontSize: 12, color: 'var(--text2)' }}>{r.date}</span>
                    </div>
                    <div style={{ display: 'flex', gap: 2, marginBottom: 8 }}>
                      {[...Array(5)].map((_,i) => <Star key={i} size={13} fill={i<r.rating?'var(--gold)':'none'} color={i<r.rating?'var(--gold)':'var(--border)'} />)}
                    </div>
                    <p style={{ color: 'var(--text2)', fontSize: 14 }}>{r.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div style={{ marginTop: 60 }}>
            <h2 style={{ fontSize: 28, marginBottom: 24 }}>Related Products</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
