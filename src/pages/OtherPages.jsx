import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ProductCard from '../components/ProductCard';

export function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useAuth();

  if (wishlist.length === 0) return (
    <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
      <Heart size={80} color="var(--border)" />
      <h2 style={{ fontSize: 28 }}>Your wishlist is empty</h2>
      <Link to="/" className="btn btn-primary">Browse Products</Link>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', padding: '32px 24px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
          <Heart size={28} color="var(--danger)" fill="var(--danger)" />
          <h1 style={{ fontSize: 32 }}>My Wishlist</h1>
          <span className="badge badge-orange">{wishlist.length} items</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
          {wishlist.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </div>
  );
}

export function OrdersPage() {
  const { currentUser } = useAuth();

  if (!currentUser) return (
    <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
      <h2>Please login to view orders</h2>
      <Link to="/login" className="btn btn-primary">Login</Link>
    </div>
  );

  const demoOrders = [
    { id: 'ORD-001', date: '2025-04-15', status: 'Delivered', total: 59999, items: 2 },
    { id: 'ORD-002', date: '2025-04-18', status: 'Processing', total: 12999, items: 1 },
    { id: 'ORD-003', date: '2025-04-20', status: 'Shipped', total: 8499, items: 3 },
  ];

  const statusColors = { Delivered: 'var(--success)', Processing: 'var(--accent)', Shipped: '#3b82f6' };

  return (
    <div style={{ minHeight: '100vh', padding: '32px 24px' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <h1 style={{ fontSize: 32, marginBottom: 32 }}>My Orders</h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {demoOrders.map(order => (
            <div key={order.id} className="card" style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 20 }}>
              <div style={{ width: 50, height: 50, borderRadius: 12, background: 'var(--bg3)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ShoppingCart size={20} color="var(--text2)" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 16 }}>{order.id}</div>
                <div style={{ fontSize: 13, color: 'var(--text2)' }}>Placed on {order.date} · {order.items} items</div>
              </div>
              <div>
                <span style={{
                  padding: '6px 14px', borderRadius: 20, fontSize: 13, fontWeight: 700,
                  background: `${statusColors[order.status]}20`, color: statusColors[order.status], border: `1px solid ${statusColors[order.status]}40`
                }}>{order.status}</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: 'Playfair Display', fontSize: 20, fontWeight: 700, color: 'var(--accent)' }}>₨{order.total.toLocaleString()}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AdminPanel() {
  const { currentUser, users } = useAuth();
  if (!currentUser || currentUser.role !== 'admin') return <Link to="/login" />;

  const vendors = users.filter(u => u.role === 'vendor');
  const customers = users.filter(u => u.role === 'user');

  return (
    <div style={{ minHeight: '100vh', padding: '32px 24px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <h1 style={{ fontSize: 32, marginBottom: 8 }}>Admin Panel</h1>
        <p style={{ color: 'var(--text2)', marginBottom: 32 }}>Manage your ShopZone platform</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 32 }}>
          {[
            { label: 'Total Users', value: users.length, color: '#3b82f6' },
            { label: 'Vendors', value: vendors.length, color: 'var(--accent)' },
            { label: 'Customers', value: customers.length, color: 'var(--success)' },
          ].map(s => (
            <div key={s.label} className="card" style={{ padding: 24 }}>
              <div style={{ fontSize: 40, fontFamily: 'Playfair Display', fontWeight: 700, color: s.color }}>{s.value}</div>
              <div style={{ color: 'var(--text2)', marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div className="card" style={{ padding: 24 }}>
          <h2 style={{ fontSize: 22, marginBottom: 20 }}>All Users</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {users.map(u => (
              <div key={u.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px', background: 'var(--bg3)', borderRadius: 10, border: '1px solid var(--border)' }}>
                <div style={{
                  width: 40, height: 40, borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 700, color: 'white', fontSize: 14
                }}>{u.avatar}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600 }}>{u.name}</div>
                  <div style={{ fontSize: 13, color: 'var(--text2)' }}>{u.email}</div>
                </div>
                <span className={`badge badge-${u.role === 'vendor' ? 'orange' : u.role === 'admin' ? 'gold' : 'green'}`}>
                  {u.role}
                </span>
                <span style={{ fontSize: 12, color: 'var(--text2)' }}>Joined: {u.joined}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
