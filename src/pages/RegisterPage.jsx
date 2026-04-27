import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { UserPlus, Eye, EyeOff, Store, User, AlertCircle, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({
    name: '', email: '', password: '', confirmPassword: '',
    role: searchParams.get('role') === 'vendor' ? 'vendor' : 'user',
    shopName: ''
  });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) return setError('Passwords do not match');
    if (form.password.length < 4) return setError('Password must be at least 4 characters');
    if (form.role === 'vendor' && !form.shopName) return setError('Please enter your shop name');

    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    const result = register({ name: form.name, email: form.email, password: form.password, role: form.role, shopName: form.shopName });
    setLoading(false);

    if (result.success) {
      if (result.user.role === 'vendor') navigate('/vendor');
      else navigate('/');
    } else {
      setError(result.error);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, background: 'radial-gradient(ellipse at center, rgba(255,107,53,0.05) 0%, transparent 70%)' }}>
      <div style={{ width: '100%', maxWidth: 480 }} className="animate-in">
        <div className="card" style={{ padding: '40px 36px' }}>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div style={{
              width: 56, height: 56, borderRadius: 16,
              background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 16px', fontSize: 24
            }}>✨</div>
            <h1 style={{ fontSize: 28, fontWeight: 700 }}>Create Account</h1>
            <p style={{ color: 'var(--text2)', marginTop: 8 }}>Join thousands of shoppers & vendors</p>
          </div>

          {/* Role Selector */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 24 }}>
            {[
              { value: 'user', icon: <User size={20} />, label: 'Customer', sub: 'Browse & buy products' },
              { value: 'vendor', icon: <Store size={20} />, label: 'Vendor/Seller', sub: 'Sell your products' },
            ].map(r => (
              <button key={r.value} type="button" onClick={() => setForm({...form, role: r.value})} style={{
                padding: '14px 12px', borderRadius: 12, cursor: 'pointer', textAlign: 'center',
                border: `2px solid ${form.role === r.value ? 'var(--accent)' : 'var(--border)'}`,
                background: form.role === r.value ? 'rgba(255,107,53,0.1)' : 'var(--bg3)',
                transition: 'all 0.2s'
              }}>
                <div style={{ color: form.role === r.value ? 'var(--accent)' : 'var(--text2)', marginBottom: 6 }}>{r.icon}</div>
                <div style={{ fontWeight: 700, fontSize: 14, color: form.role === r.value ? 'var(--accent)' : 'var(--text)' }}>{r.label}</div>
                <div style={{ fontSize: 11, color: 'var(--text2)', marginTop: 2 }}>{r.sub}</div>
              </button>
            ))}
          </div>

          {error && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 16px', borderRadius: 10, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', marginBottom: 20 }}>
              <AlertCircle size={16} color="var(--danger)" />
              <span style={{ fontSize: 14, color: 'var(--danger)' }}>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label>Full Name</label>
              <input placeholder="Your full name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
            </div>

            {form.role === 'vendor' && (
              <div>
                <label>Shop Name</label>
                <input placeholder="Your business / shop name" value={form.shopName} onChange={e => setForm({...form, shopName: e.target.value})} />
              </div>
            )}

            <div>
              <label>Email Address</label>
              <input type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
            </div>

            <div>
              <label>Password</label>
              <div style={{ position: 'relative' }}>
                <input type={showPass ? 'text' : 'password'} placeholder="Min. 4 characters" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required style={{ paddingRight: 46 }} />
                <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text2)' }}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label>Confirm Password</label>
              <input type="password" placeholder="Repeat password" value={form.confirmPassword} onChange={e => setForm({...form, confirmPassword: e.target.value})} required />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: 15, marginTop: 8 }} disabled={loading}>
              {loading ? 'Creating account...' : <><UserPlus size={16} /> Create Account</>}
            </button>
          </form>

          <div style={{ marginTop: 20, padding: 14, borderRadius: 10, background: 'rgba(255,107,53,0.06)', border: '1px solid rgba(255,107,53,0.15)' }}>
            <div style={{ fontSize: 12, color: 'var(--text2)', display: 'flex', alignItems: 'flex-start', gap: 8 }}>
              <CheckCircle size={14} color="var(--accent)" style={{ flexShrink: 0, marginTop: 1 }} />
              Once registered, you can login anytime using your email and password.
            </div>
          </div>

          <p style={{ textAlign: 'center', marginTop: 20, fontSize: 14, color: 'var(--text2)' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 600, textDecoration: 'none' }}>Login here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
