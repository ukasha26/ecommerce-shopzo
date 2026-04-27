import { useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { User, Mail, Calendar, Edit2, Save, ShoppingBag, Heart, Star, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function ProfilePage() {
  const { currentUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(currentUser?.name || '');

  if (!currentUser) return <Navigate to="/login" />;

  const stats = [
    { icon: <ShoppingBag size={20} />, label: 'Orders', value: 3, color: 'var(--accent)' },
    { icon: <Heart size={20} />, label: 'Wishlist', value: 5, color: '#ef4444' },
    { icon: <Star size={20} />, label: 'Reviews', value: 2, color: 'var(--gold)' },
    { icon: <Shield size={20} />, label: 'Points', value: 840, color: '#22c55e' },
  ];

  return (
    <div style={{ minHeight: '100vh', padding: '32px 24px' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <h1 style={{ fontSize: 32, marginBottom: 32 }}>My Profile</h1>

        <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 24 }}>
          {/* Profile Card */}
          <div>
            <div className="card" style={{ padding: 32, textAlign: 'center', marginBottom: 16 }}>
              <div style={{
                width: 90, height: 90, borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 32, fontWeight: 700, color: 'white',
                margin: '0 auto 16px',
                boxShadow: '0 8px 24px rgba(255,107,53,0.3)'
              }}>{currentUser.avatar}</div>

              {editing ? (
                <div style={{ marginBottom: 12 }}>
                  <input value={name} onChange={e => setName(e.target.value)} style={{ textAlign: 'center', fontWeight: 700, fontSize: 18 }} />
                </div>
              ) : (
                <h2 style={{ fontSize: 22, marginBottom: 6 }}>{currentUser.name}</h2>
              )}

              <span className={`badge ${currentUser.role === 'vendor' ? 'badge-orange' : currentUser.role === 'admin' ? 'badge-gold' : 'badge-green'}`} style={{ marginBottom: 16 }}>
                {currentUser.role === 'vendor' ? '🏪 Vendor' : currentUser.role === 'admin' ? '⚙️ Admin' : '👤 Customer'}
              </span>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, color: 'var(--text2)' }}>
                  <Mail size={15} /> {currentUser.email}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, color: 'var(--text2)' }}>
                  <Calendar size={15} /> Joined: {currentUser.joined || '2025'}
                </div>
              </div>

              <button
                onClick={() => setEditing(!editing)}
                className={editing ? 'btn btn-primary' : 'btn btn-outline'}
                style={{ width: '100%', justifyContent: 'center' }}
              >
                {editing ? <><Save size={15} /> Save Changes</> : <><Edit2 size={15} /> Edit Profile</>}
              </button>
            </div>

            {currentUser.role === 'vendor' && (
              <Link to="/vendor" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                🏪 Go to Vendor Dashboard
              </Link>
            )}
            {currentUser.role === 'admin' && (
              <Link to="/admin" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                ⚙️ Go to Admin Panel
              </Link>
            )}
          </div>

          {/* Right Side */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 12 }}>
              {stats.map(s => (
                <div key={s.label} className="card" style={{ padding: 20, display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: `${s.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color }}>
                    {s.icon}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'Playfair Display', fontSize: 26, fontWeight: 700 }}>{s.value}</div>
                    <div style={{ fontSize: 13, color: 'var(--text2)' }}>{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Orders */}
            <div className="card" style={{ padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <h3 style={{ fontSize: 18 }}>Recent Orders</h3>
                <Link to="/orders" style={{ fontSize: 13, color: 'var(--accent)', textDecoration: 'none', fontWeight: 600 }}>View All →</Link>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  { id: 'ORD-001', name: 'iPhone 15 Pro Max', status: 'Delivered', price: 299999, color: '#22c55e' },
                  { id: 'ORD-002', name: 'Sony Headphones', status: 'Processing', price: 59999, color: 'var(--accent)' },
                  { id: 'ORD-003', name: 'Silk Dress', status: 'Shipped', price: 8499, color: '#3b82f6' },
                ].map(o => (
                  <div key={o.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px', background: 'var(--bg3)', borderRadius: 10, border: '1px solid var(--border)' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{o.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text2)' }}>{o.id}</div>
                    </div>
                    <span style={{ padding: '4px 12px', borderRadius: 16, fontSize: 12, fontWeight: 700, background: `${o.color}20`, color: o.color }}>{o.status}</span>
                    <span style={{ fontWeight: 700, color: 'var(--accent)', fontSize: 14 }}>₨{o.price.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card" style={{ padding: 24 }}>
              <h3 style={{ fontSize: 18, marginBottom: 16 }}>Quick Actions</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
                {[
                  { label: '🛒 My Cart', to: '/cart' },
                  { label: '❤️ Wishlist', to: '/wishlist' },
                  { label: '📦 Orders', to: '/orders' },
                ].map(a => (
                  <Link key={a.label} to={a.to} style={{
                    padding: '14px', borderRadius: 12, background: 'var(--bg3)', border: '1px solid var(--border)',
                    textAlign: 'center', textDecoration: 'none', color: 'var(--text)', fontSize: 13, fontWeight: 600,
                    transition: 'all 0.2s'
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text)'; }}
                  >{a.label}</Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
