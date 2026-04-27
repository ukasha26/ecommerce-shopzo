import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Package, TrendingUp, DollarSign, Star, Plus, Eye, Edit, Trash2, BarChart2, ShoppingBag } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { products } from '../data/products';

export default function VendorDashboard() {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', price: '', category: 'Electronics', description: '', image: '' });

  if (!currentUser || currentUser.role !== 'vendor') return <Navigate to="/login" />;

  const vendorProducts = products.filter(p => p.vendorId === 2).slice(0, 8);
  const totalRevenue = vendorProducts.reduce((s, p) => s + p.price * Math.floor(Math.random() * 50 + 10), 0);
  const totalOrders = vendorProducts.reduce((s, _) => s + Math.floor(Math.random() * 100 + 20), 0);
  const avgRating = (vendorProducts.reduce((s, p) => s + p.rating, 0) / vendorProducts.length).toFixed(1);

  const stats = [
    { icon: <DollarSign size={22} />, label: 'Total Revenue', value: `₨${(1240000).toLocaleString()}`, change: '+12.5%', color: '#22c55e' },
    { icon: <ShoppingBag size={22} />, label: 'Total Orders', value: '842', change: '+8.3%', color: '#3b82f6' },
    { icon: <Package size={22} />, label: 'Products Listed', value: vendorProducts.length, change: '+2 this week', color: 'var(--accent)' },
    { icon: <Star size={22} />, label: 'Avg Rating', value: avgRating, change: '★ Excellent', color: 'var(--gold)' },
  ];

  return (
    <div style={{ minHeight: '100vh', padding: '32px 24px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <div>
            <h1 style={{ fontSize: 32 }}>Vendor Dashboard</h1>
            <p style={{ color: 'var(--text2)', marginTop: 4 }}>
              Welcome back, <span style={{ color: 'var(--accent)' }}>{currentUser.shopName || currentUser.name}</span>
            </p>
          </div>
          <button onClick={() => setShowAddModal(true)} className="btn btn-primary">
            <Plus size={16} /> Add Product
          </button>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
          {stats.map(s => (
            <div key={s.label} className="card" style={{ padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: `${s.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color }}>{s.icon}</div>
                <span style={{ fontSize: 12, color: 'var(--success)', fontWeight: 600 }}>{s.change}</span>
              </div>
              <div style={{ fontFamily: 'Playfair Display', fontSize: 28, fontWeight: 700 }}>{s.value}</div>
              <div style={{ fontSize: 13, color: 'var(--text2)', marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, borderBottom: '1px solid var(--border)', marginBottom: 24 }}>
          {['overview', 'products', 'orders', 'analytics'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              padding: '12px 20px', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14,
              color: activeTab === tab ? 'var(--accent)' : 'var(--text2)',
              borderBottom: `2px solid ${activeTab === tab ? 'var(--accent)' : 'transparent'}`,
              textTransform: 'capitalize'
            }}>{tab}</button>
          ))}
        </div>

        {/* Products Tab */}
        {(activeTab === 'products' || activeTab === 'overview') && (
          <div>
            {activeTab === 'overview' && <h2 style={{ fontSize: 22, marginBottom: 16 }}>Your Products</h2>}
            <div style={{ display: 'grid', gap: 12 }}>
              {vendorProducts.map(p => (
                <div key={p.id} className="card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16 }}>
                  <img src={p.image} alt={p.name} style={{ width: 72, height: 72, objectFit: 'cover', borderRadius: 10 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 15 }}>{p.name}</div>
                    <div style={{ fontSize: 13, color: 'var(--text2)' }}>{p.category} · Stock: {p.stock}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                      <Star size={12} fill="var(--gold)" color="var(--gold)" />
                      <span style={{ fontSize: 12, color: 'var(--text2)' }}>{p.rating} ({p.reviews} reviews)</span>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: 'Playfair Display', fontSize: 20, fontWeight: 700, color: 'var(--accent)' }}>₨{p.price.toLocaleString()}</div>
                    <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 4 }}>{Math.floor(Math.random()*100+20)} orders</div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <Link to={`/product/${p.id}`} style={{ padding: 8, borderRadius: 8, background: 'var(--bg3)', border: '1px solid var(--border)', color: 'var(--text2)', display: 'flex' }}>
                      <Eye size={15} />
                    </Link>
                    <button style={{ padding: 8, borderRadius: 8, background: 'rgba(255,107,53,0.1)', border: '1px solid rgba(255,107,53,0.2)', color: 'var(--accent)', cursor: 'pointer' }}>
                      <Edit size={15} />
                    </button>
                    <button style={{ padding: 8, borderRadius: 8, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: 'var(--danger)', cursor: 'pointer' }}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="card" style={{ padding: 24, textAlign: 'center', color: 'var(--text2)' }}>
            <ShoppingBag size={48} color="var(--border)" style={{ margin: '0 auto 16px' }} />
            <h3 style={{ color: 'var(--text)', marginBottom: 8 }}>Order Management</h3>
            <p>Your orders will appear here once customers start purchasing.</p>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="card" style={{ padding: 40, textAlign: 'center', color: 'var(--text2)' }}>
            <BarChart2 size={48} color="var(--border)" style={{ margin: '0 auto 16px' }} />
            <h3 style={{ color: 'var(--text)', marginBottom: 8 }}>Analytics Coming Soon</h3>
            <p>Detailed analytics and insights will be available here.</p>
          </div>
        )}

        {/* Add Product Modal */}
        {showAddModal && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 500, padding: 24 }}>
            <div className="card" style={{ width: '100%', maxWidth: 520, padding: 32 }}>
              <h2 style={{ fontSize: 22, marginBottom: 24 }}>Add New Product</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div><label>Product Name</label><input placeholder="Enter product name" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} /></div>
                <div><label>Price (₨)</label><input type="number" placeholder="0" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} /></div>
                <div><label>Category</label>
                  <select value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})}>
                    {['Electronics','Fashion','Home & Kitchen','Sports','Beauty','Books','Toys'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div><label>Image URL</label><input placeholder="https://..." value={newProduct.image} onChange={e => setNewProduct({...newProduct, image: e.target.value})} /></div>
                <div><label>Description</label><textarea rows={3} placeholder="Product description..." value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} style={{ resize: 'vertical' }} /></div>
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
                <button onClick={() => { alert('Product added! (Demo mode)'); setShowAddModal(false); }} className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>Add Product</button>
                <button onClick={() => setShowAddModal(false)} className="btn btn-ghost" style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
