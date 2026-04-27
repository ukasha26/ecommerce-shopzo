import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, Heart, Search, User, LogOut, Store, Package, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ onSearch }) {
  const { currentUser, logout, cartCount, wishlist } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');

  const handleLogout = () => { logout(); navigate('/'); setUserMenuOpen(false); };

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(searchVal);
    navigate(`/?search=${searchVal}`);
  };

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'rgba(10,10,15,0.95)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--border)',
      padding: '0 24px',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 16, height: 68 }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, fontWeight: 900, color: 'white', fontFamily: 'Playfair Display'
          }}>S</div>
          <span style={{ fontFamily: 'Playfair Display', fontSize: 22, fontWeight: 700, color: 'var(--text)' }}>
            Shop<span style={{ color: 'var(--accent)' }}>Zone</span>
          </span>
        </Link>

        {/* Search */}
        <form onSubmit={handleSearch} style={{ flex: 1, maxWidth: 500, position: 'relative' }}>
          <input
            value={searchVal}
            onChange={e => setSearchVal(e.target.value)}
            placeholder="Search for products, brands..."
            style={{ paddingLeft: 44, paddingRight: 16, height: 42, borderRadius: 22 }}
          />
          <Search size={16} color="var(--text2)" style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
        </form>

        {/* Nav Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginLeft: 'auto' }}>
          <Link to="/wishlist" style={{ position: 'relative', padding: 10, color: 'var(--text2)', display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
            <Heart size={22} />
            {wishlist.length > 0 && (
              <span style={{ position: 'absolute', top: 4, right: 4, background: 'var(--accent)', color: 'white', fontSize: 10, fontWeight: 700, borderRadius: '50%', width: 16, height: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{wishlist.length}</span>
            )}
          </Link>

          <Link to="/cart" style={{ position: 'relative', padding: 10, color: 'var(--text2)', display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
            <ShoppingCart size={22} />
            {cartCount > 0 && (
              <span style={{ position: 'absolute', top: 4, right: 4, background: 'var(--accent)', color: 'white', fontSize: 10, fontWeight: 700, borderRadius: '50%', width: 16, height: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{cartCount}</span>
            )}
          </Link>

          {currentUser ? (
            <div style={{ position: 'relative' }}>
              <button onClick={() => setUserMenuOpen(!userMenuOpen)} style={{
                display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px',
                background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 22, cursor: 'pointer', color: 'var(--text)'
              }}>
                <div style={{
                  width: 28, height: 28, borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, fontWeight: 700, color: 'white'
                }}>{currentUser.avatar}</div>
                <span style={{ fontSize: 13, fontWeight: 500 }}>{currentUser.name.split(' ')[0]}</span>
                <ChevronDown size={14} color="var(--text2)" />
              </button>

              {userMenuOpen && (
                <div className="card" style={{
                  position: 'absolute', right: 0, top: 'calc(100% + 8px)',
                  minWidth: 200, padding: 8, zIndex: 200
                }}>
                  <div style={{ padding: '8px 12px 12px', borderBottom: '1px solid var(--border)', marginBottom: 8 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{currentUser.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text2)' }}>{currentUser.email}</div>
                    <span className="badge badge-orange" style={{ marginTop: 6 }}>{currentUser.role}</span>
                  </div>
                  {currentUser.role === 'vendor' && (
                    <Link to="/vendor" onClick={() => setUserMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 8, color: 'var(--text)', textDecoration: 'none', fontSize: 14 }}
                      className="menu-item">
                      <Store size={15} /> Vendor Dashboard
                    </Link>
                  )}
                  {currentUser.role === 'admin' && (
                    <Link to="/admin" onClick={() => setUserMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 8, color: 'var(--text)', textDecoration: 'none', fontSize: 14 }}>
                      <Package size={15} /> Admin Panel
                    </Link>
                  )}
                  <Link to="/profile" onClick={() => setUserMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 8, color: 'var(--text)', textDecoration: 'none', fontSize: 14 }}>
                    <User size={15} /> My Profile
                  </Link>
                  <Link to="/orders" onClick={() => setUserMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 8, color: 'var(--text)', textDecoration: 'none', fontSize: 14 }}>
                    <Package size={15} /> My Orders
                  </Link>
                  <button onClick={handleLogout} style={{
                    display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 8,
                    color: 'var(--danger)', background: 'none', border: 'none', cursor: 'pointer', width: '100%', fontSize: 14
                  }}>
                    <LogOut size={15} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', gap: 8 }}>
              <Link to="/login" className="btn btn-ghost" style={{ padding: '9px 18px', fontSize: 13 }}>Login</Link>
              <Link to="/register" className="btn btn-primary" style={{ padding: '9px 18px', fontSize: 13 }}>Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
