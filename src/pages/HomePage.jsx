import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Flame, Sparkles, TrendingUp, ChevronRight, Truck, Shield, RotateCcw, Headphones, Zap, Tag } from 'lucide-react';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';

const HERO_SLIDES = [
  { title: 'Mega Electronics', titleAccent: 'Sale', sub: 'Up to 40% off on top brands', cta: 'Shop Electronics', cat: 'Electronics', accent: '#4f8ef7', image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&q=80' },
  { title: 'Fashion Week', titleAccent: 'Deals', sub: 'Trending styles, unbeatable prices', cta: 'Shop Fashion', cat: 'Fashion', accent: '#f43f5e', image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80' },
  { title: 'Home & Kitchen', titleAccent: 'Picks', sub: 'Transform your living space', cta: 'Shop Now', cat: 'Home & Kitchen', accent: '#22c55e', image: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=800&q=80' },
];

const CATEGORY_DATA = [
  { name: 'Electronics', image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829e1?w=300&q=80', color: '#4f8ef7', count: 8 },
  { name: 'Fashion', image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=300&q=80', color: '#f43f5e', count: 6 },
  { name: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&q=80', color: '#22c55e', count: 6 },
  { name: 'Sports', image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=300&q=80', color: '#f59e0b', count: 4 },
  { name: 'Beauty', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&q=80', color: '#ec4899', count: 3 },
  { name: 'Books', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&q=80', color: '#8b5cf6', count: 2 },
  { name: 'Toys', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=80', color: '#06b6d4', count: 1 },
];

function CountdownTimer() {
  const [time, setTime] = useState({ h: 5, m: 43, s: 22 });
  useEffect(() => {
    const t = setInterval(() => {
      setTime(prev => {
        let { h, m, s } = prev;
        s--; if (s < 0) { s = 59; m--; } if (m < 0) { m = 59; h--; } if (h < 0) { h = 23; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
      {[['H', time.h], ['M', time.m], ['S', time.s]].map(([label, val]) => (
        <div key={label} style={{ textAlign: 'center' }}>
          <div style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 8, padding: '5px 10px', fontFamily: 'Playfair Display', fontSize: 20, fontWeight: 700, color: 'var(--accent)', minWidth: 48 }}>{String(val).padStart(2, '0')}</div>
          <div style={{ fontSize: 9, color: 'var(--text2)', marginTop: 2 }}>{label}</div>
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  const [searchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [filtered, setFiltered] = useState(products);
  const [slide, setSlide] = useState(0);
  const searchQuery = searchParams.get('search') || '';

  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % HERO_SLIDES.length), 5000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    let result = [...products];
    if (searchQuery) result = result.filter(p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.vendor.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (activeCategory !== 'All') result = result.filter(p => p.category === activeCategory);
    if (sortBy === 'price-asc') result.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') result.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') result.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'discount') result.sort((a, b) => (b.discount || 0) - (a.discount || 0));
    setFiltered(result);
  }, [activeCategory, sortBy, searchQuery]);

  const flashDeals = products.filter(p => p.discount >= 25).slice(0, 5);
  const cur = HERO_SLIDES[slide];

  return (
    <div style={{ minHeight: '100vh' }}>

      {/* HERO */}
      {!searchQuery && (
        <section style={{ position: 'relative', overflow: 'hidden', height: 500, background: `linear-gradient(135deg, #0a0a0f 0%, #0d0d20 100%)` }}>
          <div style={{ position: 'absolute', top: -120, right: -60, width: 700, height: 700, borderRadius: '50%', background: `radial-gradient(circle, ${cur.accent}10 0%, transparent 65%)`, pointerEvents: 'none', transition: 'background 0.8s' }} />
          <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', height: '100%', display: 'flex', alignItems: 'center', gap: 60 }}>
            <div style={{ flex: 1 }} className="animate-in">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: `${cur.accent}18`, border: `1px solid ${cur.accent}30`, padding: '6px 14px', borderRadius: 20, marginBottom: 20 }}>
                <Flame size={13} color={cur.accent} />
                <span style={{ fontSize: 12, color: cur.accent, fontWeight: 600 }}>Limited Time Offer</span>
              </div>
              <h1 style={{ fontSize: 52, lineHeight: 1.1, fontWeight: 900, marginBottom: 16 }}>
                {cur.title} <span style={{ color: cur.accent }}>{cur.titleAccent}</span>
              </h1>
              <p style={{ color: 'var(--text2)', fontSize: 18, marginBottom: 32 }}>{cur.sub}</p>
              <div style={{ display: 'flex', gap: 12 }}>
                <button className="btn btn-primary" style={{ fontSize: 15, padding: '14px 28px', background: `linear-gradient(135deg, ${cur.accent}, var(--accent2))`, boxShadow: `0 4px 20px ${cur.accent}40` }}
                  onClick={() => setActiveCategory(cur.cat)}>
                  <Sparkles size={16} /> {cur.cta}
                </button>
                <Link to="/register" className="btn btn-ghost" style={{ fontSize: 15, padding: '14px 24px' }}>Become a Seller</Link>
              </div>
              <div style={{ display: 'flex', gap: 32, marginTop: 40 }}>
                {[['50K+', 'Products'], ['10K+', 'Vendors'], ['2M+', 'Customers']].map(([n, l]) => (
                  <div key={l}>
                    <div style={{ fontFamily: 'Playfair Display', fontSize: 26, fontWeight: 700, color: cur.accent }}>{n}</div>
                    <div style={{ fontSize: 12, color: 'var(--text2)' }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ width: 400, height: 360, borderRadius: 24, overflow: 'hidden', flexShrink: 0, boxShadow: `0 24px 60px ${cur.accent}25` }}>
              <img key={slide} src={cur.image} alt="hero" style={{ width: '100%', height: '100%', objectFit: 'cover', animation: 'fadeSlideIn 0.7s ease' }} />
            </div>
          </div>
          <div style={{ position: 'absolute', bottom: 18, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 8 }}>
            {HERO_SLIDES.map((_, i) => (
              <button key={i} onClick={() => setSlide(i)} style={{ width: i === slide ? 22 : 7, height: 7, borderRadius: 4, background: i === slide ? cur.accent : 'var(--border)', border: 'none', cursor: 'pointer', transition: 'all 0.3s', padding: 0 }} />
            ))}
          </div>
        </section>
      )}

      {/* TRUST BADGES */}
      <section style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '16px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', justifyContent: 'center', gap: 44, flexWrap: 'wrap' }}>
          {[[<Truck size={17} />, 'Free Delivery', 'Orders over ₨5,000'], [<Shield size={17} />, 'Secure Payment', '100% protected'], [<RotateCcw size={17} />, 'Easy Returns', '30-day policy'], [<Headphones size={17} />, '24/7 Support', 'Always here']].map(([icon, t, s]) => (
            <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ color: 'var(--accent)' }}>{icon}</div>
              <div><div style={{ fontWeight: 600, fontSize: 13 }}>{t}</div><div style={{ fontSize: 11, color: 'var(--text2)' }}>{s}</div></div>
            </div>
          ))}
        </div>
      </section>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>

        {/* FLASH DEALS */}
        {!searchQuery && (
          <section style={{ paddingTop: 48 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Zap size={22} color="var(--accent)" fill="var(--accent)" />
                  <h2 style={{ fontSize: 26 }}>Flash Deals</h2>
                </div>
                <CountdownTimer />
              </div>
              <button onClick={() => setSortBy('discount')} style={{ fontSize: 13, color: 'var(--accent)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>View All <ChevronRight size={14} /></button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 14 }}>
              {flashDeals.map(p => (
                <Link key={p.id} to={`/product/${p.id}`} style={{ textDecoration: 'none' }}>
                  <div className="card" style={{ overflow: 'hidden', transition: 'transform 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'none'}>
                    <div style={{ height: 150, overflow: 'hidden', position: 'relative' }}>
                      <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <div style={{ position: 'absolute', top: 8, right: 8, background: 'linear-gradient(135deg, var(--accent), var(--accent2))', color: 'white', padding: '3px 9px', borderRadius: 14, fontSize: 11, fontWeight: 800 }}>-{p.discount}%</div>
                    </div>
                    <div style={{ padding: '12px 14px' }}>
                      <div style={{ fontWeight: 600, fontSize: 12, marginBottom: 6, color: 'var(--text)' }}>{p.name.length > 30 ? p.name.slice(0, 30) + '…' : p.name}</div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                        <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: 15 }}>₨{p.price.toLocaleString()}</span>
                        <span style={{ fontSize: 11, color: 'var(--text2)', textDecoration: 'line-through' }}>₨{p.originalPrice?.toLocaleString()}</span>
                      </div>
                      <div style={{ height: 4, background: 'var(--bg3)', borderRadius: 2, overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${Math.max(20, (p.stock / 30) * 100)}%`, background: 'linear-gradient(90deg, var(--accent), var(--accent2))', borderRadius: 2 }} />
                      </div>
                      <div style={{ fontSize: 10, color: 'var(--text2)', marginTop: 3 }}>Only {p.stock} left</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* CATEGORIES */}
        {!searchQuery && (
          <section style={{ paddingTop: 48 }}>
            <h2 style={{ fontSize: 26, marginBottom: 20 }}>Shop by Category</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 12 }}>
              {CATEGORY_DATA.map(cat => (
                <button key={cat.name} onClick={() => setActiveCategory(cat.name)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                  <div style={{ borderRadius: 16, overflow: 'hidden', height: 110, position: 'relative', marginBottom: 8, border: `2px solid ${activeCategory === cat.name ? cat.color : 'var(--border)'}`, transition: 'all 0.2s', boxShadow: activeCategory === cat.name ? `0 4px 18px ${cat.color}40` : 'none' }}>
                    <img src={cat.image} alt={cat.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 55%)' }} />
                    <div style={{ position: 'absolute', bottom: 6, left: 0, right: 0, textAlign: 'center', fontSize: 10, fontWeight: 700, color: 'white' }}>{cat.count} items</div>
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: activeCategory === cat.name ? cat.color : 'var(--text)', textAlign: 'center' }}>{cat.name}</div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* PROMO BANNERS */}
        {!searchQuery && (
          <section style={{ paddingTop: 40, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {[
              { img: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=700&q=80', tag: 'GAMING WEEK', title: 'PS5 Now In Stock!', sub: 'Limited units', color: '#4f8ef7', link: '/product/29' },
              { img: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=700&q=80', tag: 'BEAUTY PICKS', title: 'Dyson Airwrap', sub: 'The viral styler', color: '#ec4899', link: '/product/23' },
            ].map(b => (
              <div key={b.title} style={{ borderRadius: 20, overflow: 'hidden', position: 'relative', height: 190 }}>
                <img src={b.img} alt={b.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.1) 70%)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 28 }}>
                  <span style={{ fontSize: 10, color: b.color, fontWeight: 700, letterSpacing: 1, marginBottom: 6 }}>{b.tag}</span>
                  <h3 style={{ fontSize: 22, fontWeight: 900, color: 'white', marginBottom: 6 }}>{b.title}</h3>
                  <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', marginBottom: 12 }}>{b.sub}</p>
                  <Link to={b.link} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 8, background: b.color, color: 'white', textDecoration: 'none', fontSize: 12, fontWeight: 700, width: 'fit-content' }}>
                    Shop Now <ChevronRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* ALL PRODUCTS */}
        <section style={{ paddingTop: 48, paddingBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
            <div>
              {searchQuery ? (
                <><h2 style={{ fontSize: 26 }}>Results for "<span style={{ color: 'var(--accent)' }}>{searchQuery}</span>"</h2><p style={{ color: 'var(--text2)', marginTop: 4 }}>{filtered.length} products</p></>
              ) : (
                <><div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><TrendingUp size={20} color="var(--accent)" /><h2 style={{ fontSize: 26 }}>{activeCategory === 'All' ? 'All Products' : activeCategory}</h2></div><p style={{ color: 'var(--text2)', marginTop: 4 }}>{filtered.length} products</p></>
              )}
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <Tag size={14} color="var(--text2)" />
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ width: 'auto', padding: '8px 14px', fontSize: 13 }}>
                <option value="default">Featured</option>
                <option value="price-asc">Price: Low → High</option>
                <option value="price-desc">Price: High → Low</option>
                <option value="rating">Top Rated</option>
                <option value="discount">Biggest Discount</option>
              </select>
            </div>
          </div>

          {!searchQuery && (
            <div style={{ display: 'flex', gap: 8, overflowX: 'auto', marginBottom: 24, paddingBottom: 4 }}>
              {categories.map(cat => (
                <button key={cat} onClick={() => setActiveCategory(cat)} style={{
                  padding: '7px 18px', borderRadius: 20, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 12, whiteSpace: 'nowrap', transition: 'all 0.2s',
                  background: activeCategory === cat ? 'linear-gradient(135deg, var(--accent), var(--accent2))' : 'var(--bg3)',
                  color: activeCategory === cat ? 'white' : 'var(--text2)',
                  boxShadow: activeCategory === cat ? '0 4px 14px rgba(255,107,53,0.3)' : 'none'
                }}>{cat}</button>
              ))}
            </div>
          )}

          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 20px', color: 'var(--text2)' }}>
              <div style={{ fontSize: 60, marginBottom: 16 }}>🔍</div>
              <h3 style={{ fontSize: 22, color: 'var(--text)', marginBottom: 8 }}>No products found</h3>
              <p style={{ marginBottom: 20 }}>Try a different search or category</p>
              <button onClick={() => setActiveCategory('All')} className="btn btn-outline">Clear Filter</button>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(228px, 1fr))', gap: 18 }}>
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </section>

        {/* SELLER CTA */}
        {!searchQuery && (
          <section style={{ marginBottom: 60, borderRadius: 24, background: 'linear-gradient(135deg, var(--bg3) 0%, #1a1a2e 100%)', border: '1px solid var(--border)', padding: '44px 48px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', right: -40, top: -40, width: 250, height: 250, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,107,53,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />
            <div style={{ maxWidth: 480 }}>
              <span className="badge badge-orange" style={{ marginBottom: 16 }}>For Sellers</span>
              <h2 style={{ fontSize: 34, marginBottom: 12 }}>Start Selling on ShopZone Today</h2>
              <p style={{ color: 'var(--text2)', fontSize: 15, lineHeight: 1.7, marginBottom: 28 }}>Reach millions of customers across Pakistan. Set up your store in minutes — no monthly fees.</p>
              <div style={{ display: 'flex', gap: 12 }}>
                <Link to="/register?role=vendor" className="btn btn-primary" style={{ fontSize: 14, padding: '13px 26px' }}><Sparkles size={15} /> Start Selling Free</Link>
                <Link to="/login" className="btn btn-ghost" style={{ fontSize: 14, padding: '13px 22px' }}>Vendor Login</Link>
              </div>
            </div>
          </section>
        )}
      </div>

      <Footer />
    </div>
  );
}
