import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const result = login(form.email, form.password);
    setLoading(false);
    if (result.success) {
      if (result.user.role === 'vendor') navigate('/vendor');
      else if (result.user.role === 'admin') navigate('/admin');
      else navigate('/');
    } else {
      setError(result.error);
    }
  };

  const quickLogin = (email, password) => {
    setForm({ email, password });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, background: 'radial-gradient(ellipse at center, rgba(255,107,53,0.05) 0%, transparent 70%)' }}>
      <div style={{ width: '100%', maxWidth: 440 }} className="animate-in">
        <div className="card" style={{ padding: '40px 36px' }}>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div style={{
              width: 56, height: 56, borderRadius: 16,
              background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 16px', fontSize: 24
            }}>🛍️</div>
            <h1 style={{ fontSize: 28, fontWeight: 700 }}>Welcome Back</h1>
            <p style={{ color: 'var(--text2)', marginTop: 8 }}>Login to your ShopZone account</p>
          </div>

          {/* Quick Login Buttons */}
          <div style={{ marginBottom: 24 }}>
            <p style={{ fontSize: 12, color: 'var(--text2)', textAlign: 'center', marginBottom: 10 }}>Quick login as:</p>
            <div style={{ display: 'flex', gap: 8 }}>
              {[
                { label: '👤 User', email: 'ali@example.com', pass: '1234' },
                { label: '🏪 Vendor', email: 'sara@vendor.com', pass: '1234' },
                { label: '⚙️ Admin', email: 'admin@shopzone.com', pass: 'admin123' },
              ].map(q => (
                <button key={q.label} onClick={() => quickLogin(q.email, q.pass)} style={{
                  flex: 1, padding: '8px 4px', borderRadius: 8, border: '1px solid var(--border)',
                  background: 'var(--bg3)', color: 'var(--text2)', cursor: 'pointer', fontSize: 12, fontWeight: 500
                }}>{q.label}</button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
            <span style={{ fontSize: 12, color: 'var(--text2)' }}>or enter manually</span>
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
          </div>

          {error && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 16px', borderRadius: 10, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', marginBottom: 20 }}>
              <AlertCircle size={16} color="var(--danger)" />
              <span style={{ fontSize: 14, color: 'var(--danger)' }}>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <label>Email Address</label>
              <input type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
            </div>
            <div>
              <label>Password</label>
              <div style={{ position: 'relative' }}>
                <input type={showPass ? 'text' : 'password'} placeholder="Enter password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required style={{ paddingRight: 46 }} />
                <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text2)' }}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: 15, marginTop: 8 }} disabled={loading}>
              {loading ? 'Logging in...' : <><LogIn size={16} /> Login</>}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 20, fontSize: 14, color: 'var(--text2)' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: 'var(--accent)', fontWeight: 600, textDecoration: 'none' }}>Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
