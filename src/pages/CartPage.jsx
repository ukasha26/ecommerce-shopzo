import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, Tag } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function CartPage() {
  const { cart, removeFromCart, updateQty, cartTotal, currentUser } = useAuth();

  if (cart.length === 0) return (
    <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
      <ShoppingBag size={80} color="var(--border)" />
      <h2 style={{ fontSize: 28 }}>Your cart is empty</h2>
      <p style={{ color: 'var(--text2)' }}>Add some products to get started</p>
      <Link to="/" className="btn btn-primary">Continue Shopping</Link>
    </div>
  );

  const delivery = cartTotal > 5000 ? 0 : 299;
  const tax = Math.round(cartTotal * 0.1);
  const total = cartTotal + delivery + tax;

  return (
    <div style={{ minHeight: '100vh', padding: '32px 24px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
          <Link to="/" className="btn btn-ghost" style={{ padding: '8px 14px' }}><ArrowLeft size={16} /></Link>
          <h1 style={{ fontSize: 32 }}>Shopping Cart</h1>
          <span className="badge badge-orange">{cart.length} items</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 24, alignItems: 'start' }}>
          {/* Cart Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {cart.map(item => (
              <div key={item.id} className="card" style={{ padding: 20, display: 'flex', gap: 20, alignItems: 'center' }}>
                <Link to={`/product/${item.id}`}>
                  <img src={item.image} alt={item.name} style={{ width: 100, height: 100, objectFit: 'cover', borderRadius: 12 }} />
                </Link>
                <div style={{ flex: 1 }}>
                  <Link to={`/product/${item.id}`} style={{ textDecoration: 'none' }}>
                    <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--text)', marginBottom: 4 }}>{item.name}</div>
                  </Link>
                  <div style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 8 }}>{item.category} · {item.vendor}</div>
                  <span style={{ fontFamily: 'Playfair Display', fontSize: 20, fontWeight: 700, color: 'var(--accent)' }}>₨{item.price.toLocaleString()}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 8 }}>
                    <button onClick={() => updateQty(item.id, item.qty - 1)} style={{ padding: '6px 12px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text)' }}><Minus size={14} /></button>
                    <span style={{ padding: '6px 12px', fontWeight: 700 }}>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)} style={{ padding: '6px 12px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text)' }}><Plus size={14} /></button>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 16 }}>₨{(item.price * item.qty).toLocaleString()}</div>
                  <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger)', padding: 4 }}><Trash2 size={16} /></button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="card" style={{ padding: 24, position: 'sticky', top: 90 }}>
            <h3 style={{ fontSize: 20, marginBottom: 20 }}>Order Summary</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
              {[
                ['Subtotal', `₨${cartTotal.toLocaleString()}`],
                ['Delivery', delivery === 0 ? <span style={{ color: 'var(--success)' }}>FREE</span> : `₨${delivery}`],
                ['Tax (10%)', `₨${tax.toLocaleString()}`],
              ].map(([label, value]) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: 'var(--text2)' }}>
                  <span>{label}</span><span style={{ color: 'var(--text)', fontWeight: 500 }}>{value}</span>
                </div>
              ))}
              <div style={{ height: 1, background: 'var(--border)', margin: '4px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 18 }}>
                <span>Total</span>
                <span style={{ color: 'var(--accent)' }}>₨{total.toLocaleString()}</span>
              </div>
            </div>

            {delivery === 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: 8, marginBottom: 16 }}>
                <Tag size={14} color="var(--success)" />
                <span style={{ fontSize: 13, color: 'var(--success)' }}>You qualify for free delivery!</span>
              </div>
            )}

            {currentUser ? (
              <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: 15 }}
                onClick={() => alert('Order placed successfully! 🎉 (Demo mode)')}>
                Place Order
              </button>
            ) : (
              <Link to="/login" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: 15 }}>
                Login to Checkout
              </Link>
            )}
            <Link to="/" className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center', marginTop: 10 }}>Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
