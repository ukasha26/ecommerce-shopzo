import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(''); }
  };

  return (
    <footer style={{
      background: 'var(--bg2)',
      borderTop: '1px solid var(--border)',
      marginTop: 60,
      padding: '60px 24px 0'
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 48 }}>

          {/* Brand */}
          <div>
            <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <div style={{
                width: 40, height: 40, borderRadius: 12,
                background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 20, fontWeight: 900, color: 'white', fontFamily: 'Playfair Display'
              }}>S</div>
              <span style={{ fontFamily: 'Playfair Display', fontSize: 24, fontWeight: 700, color: 'var(--text)' }}>
                Shop<span style={{ color: 'var(--accent)' }}>Zone</span>
              </span>
            </Link>
            <p style={{ color: 'var(--text2)', fontSize: 14, lineHeight: 1.8, marginBottom: 24, maxWidth: 280 }}>
              Pakistan's most trusted online marketplace. Shop from thousands of products with secure payments and fast delivery.
            </p>

            {/* Newsletter */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 10 }}>Subscribe for deals & offers</div>
              {subscribed ? (
                <div style={{ padding: '10px 16px', background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: 10, color: 'var(--success)', fontSize: 14 }}>
                  ✓ Thanks for subscribing!
                </div>
              ) : (
                <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: 8 }}>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    style={{ flex: 1, fontSize: 13, padding: '10px 14px' }}
                    required
                  />
                  <button type="submit" className="btn btn-primary" style={{ padding: '10px 16px', flexShrink: 0 }}>
                    <Send size={15} />
                  </button>
                </form>
              )}
            </div>

            {/* Socials */}
            <div style={{ display: 'flex', gap: 10 }}>
              {[['📸', '#'], ['📘', '#'], ['🐦', '#'], ['▶️', '#']].map(([icon, href], i) => (
                <a key={i} href={href} style={{
                  width: 38, height: 38, borderRadius: 10,
                  background: 'var(--bg3)', border: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  textDecoration: 'none', fontSize: 16,
                  transition: 'all 0.2s'
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; }}
                >{icon}</a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 20 }}>Quick Links</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                ['Home', '/'],
                ['All Products', '/'],
                ['Electronics', '/?cat=Electronics'],
                ['Fashion', '/?cat=Fashion'],
                ['Home & Kitchen', '/?cat=Home'],
                ['Sports', '/?cat=Sports'],
              ].map(([label, path]) => (
                <Link key={label} to={path} style={{
                  color: 'var(--text2)', textDecoration: 'none', fontSize: 14, transition: 'color 0.2s'
                }}
                  onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text2)'}
                >{label}</Link>
              ))}
            </div>
          </div>

          {/* Account */}
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 20 }}>My Account</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                ['Login', '/login'],
                ['Register', '/register'],
                ['My Orders', '/orders'],
                ['Wishlist', '/wishlist'],
                ['Cart', '/cart'],
                ['Sell on ShopZone', '/register?role=vendor'],
              ].map(([label, path]) => (
                <Link key={label} to={path} style={{
                  color: 'var(--text2)', textDecoration: 'none', fontSize: 14, transition: 'color 0.2s'
                }}
                  onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text2)'}
                >{label}</Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 20 }}>Contact Us</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                [<Mail size={15} />, 'support@shopzone.pk'],
                [<Phone size={15} />, '+92 300 1234567'],
                [<MapPin size={15} />, 'Karachi, Pakistan'],
              ].map(([icon, text]) => (
                <div key={text} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                  <span style={{ color: 'var(--accent)', marginTop: 1, flexShrink: 0 }}>{icon}</span>
                  <span style={{ color: 'var(--text2)', fontSize: 14, lineHeight: 1.5 }}>{text}</span>
                </div>
              ))}
            </div>

            {/* Payment methods */}
            <div style={{ marginTop: 24 }}>
              <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 10, color: 'var(--text2)' }}>We Accept</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['💳 Visa', '🏦 JazzCash', '📱 EasyPaisa', '💵 COD'].map(m => (
                  <span key={m} style={{
                    padding: '4px 10px', background: 'var(--bg3)', border: '1px solid var(--border)',
                    borderRadius: 6, fontSize: 11, color: 'var(--text2)'
                  }}>{m}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid var(--border)',
          padding: '20px 0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12
        }}>
          <p style={{ color: 'var(--text2)', fontSize: 13 }}>
            © 2025 ShopZone. All rights reserved. Made with ❤️ in Pakistan
          </p>
          <div style={{ display: 'flex', gap: 20 }}>
            {['Privacy Policy', 'Terms of Service', 'Return Policy'].map(link => (
              <a key={link} href="#" style={{ color: 'var(--text2)', fontSize: 13, textDecoration: 'none' }}
                onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                onMouseLeave={e => e.target.style.color = 'var(--text2)'}
              >{link}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
