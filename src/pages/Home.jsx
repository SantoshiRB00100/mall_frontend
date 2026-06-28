import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Truck, Shield, Star, ArrowRight, Zap } from 'lucide-react';
import api from '../api/axios';
import ProductCard from '../components/ui/ProductCard';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get('/products'), api.get('/categories')])
      .then(([p, c]) => {
        setProducts(p.data.products.slice(0, 8));
        setCategories(c.data.categories.slice(0, 6));
      })
      .finally(() => setLoading(false));
  }, []);

  const categoryColors = ['#F59E0B', '#6366F1', '#FF6B6B', '#10B981', '#3B82F6', '#EC4899'];

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Hero */}
      <section style={{ position: 'relative', overflow: 'hidden', padding: '80px 24px 100px', textAlign: 'center' }}>
        <div style={{ position: 'absolute', top: -100, left: '50%', transform: 'translateX(-50%)', width: 600, height: 400, background: 'radial-gradient(ellipse, rgba(245,158,11,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: 50, left: '15%', width: 300, height: 300, background: 'radial-gradient(ellipse, rgba(99,102,241,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 720, margin: '0 auto', position: 'relative' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 20, padding: '6px 16px', marginBottom: 24 }}>
            <Zap size={13} color="#F59E0B" />
            <span style={{ fontSize: '0.8rem', color: '#F59E0B', fontWeight: 600 }}>India's Smartest Shopping Mall</span>
          </div>

          <h1 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', lineHeight: 1.15, color: '#E8EAF0', marginBottom: 20 }}>
            Everything You Need,{' '}
            <span style={{ background: 'linear-gradient(135deg, #F59E0B, #FF6B6B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              All in One Place
            </span>
          </h1>

          <p style={{ fontSize: '1.05rem', color: '#8B8FA8', lineHeight: 1.7, marginBottom: 36, maxWidth: 520, margin: '0 auto 36px' }}>
            Discover thousands of products across all categories. Quality guaranteed, fast delivery, unbeatable prices.
          </p>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/products" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '13px 28px', background: 'linear-gradient(135deg, #F59E0B, #D97706)', borderRadius: 12, color: '#0F1117', textDecoration: 'none', fontWeight: 700, fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.95rem' }}>
              <ShoppingBag size={16} /> Shop Now
            </Link>
            <Link to="/categories" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '13px 28px', background: '#1E2133', border: '1px solid #2A2D3E', borderRadius: 12, color: '#E8EAF0', textDecoration: 'none', fontWeight: 600, fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.95rem' }}>
              Browse Categories <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 48, marginTop: 64, flexWrap: 'wrap' }}>
          {[['10K+', 'Products'], ['50K+', 'Customers'], ['99%', 'Satisfaction'], ['24/7', 'Support']].map(([val, label]) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: '1.6rem', color: '#F59E0B' }}>{val}</div>
              <div style={{ fontSize: '0.8rem', color: '#8B8FA8', fontWeight: 500 }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section style={{ padding: '60px 24px', maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
            <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: '1.6rem', color: '#E8EAF0' }}>Shop by Category</h2>
            <Link to="/categories" style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#F59E0B', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 600 }}>
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 16 }}>
            {categories.map((cat, i) => (
              <Link key={cat._id} to="/categories" style={{ textDecoration: 'none' }}>
                <div className="card-hover" style={{ background: '#1E2133', border: `1px solid ${categoryColors[i % categoryColors.length]}33`, borderRadius: 14, padding: '24px 16px', textAlign: 'center' }}>
                  <div style={{ width: 48, height: 48, background: `${categoryColors[i % categoryColors.length]}22`, borderRadius: 12, margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <ShoppingBag size={22} color={categoryColors[i % categoryColors.length]} />
                  </div>
                  <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: '0.875rem', color: '#E8EAF0' }}>{cat.name}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured Products */}
      <section style={{ padding: '60px 24px', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
          <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: '1.6rem', color: '#E8EAF0' }}>Featured Products</h2>
          <Link to="/products" style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#F59E0B', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 600 }}>
            View all <ArrowRight size={14} />
          </Link>
        </div>
        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 20 }}>
            {Array.from({length: 8}).map((_, i) => (
              <div key={i} style={{ background: '#1E2133', borderRadius: 16, height: 300, animation: 'pulse 1.5s infinite' }} />
            ))}
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 20 }}>
            {products.map(p => <ProductCard key={p._id} product={p} />)}
          </div>
        )}
      </section>

      {/* Features */}
      <section style={{ padding: '60px 24px', background: '#1A1D27', borderTop: '1px solid #2A2D3E', borderBottom: '1px solid #2A2D3E' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 32 }}>
          {[
            { icon: Truck, color: '#6366F1', title: 'Fast Delivery', desc: 'Get your orders delivered at lightning speed, right to your door.' },
            { icon: Shield, color: '#10B981', title: 'Secure Payments', desc: 'Shop with confidence. All transactions are encrypted and safe.' },
            { icon: Star, color: '#F59E0B', title: 'Top Quality', desc: 'Every product is quality-checked before it reaches you.' },
            { icon: ShoppingBag, color: '#FF6B6B', title: 'Easy Returns', desc: '30-day hassle-free return policy on all products.' },
          ].map(({ icon: Icon, color, title, desc }) => (
            <div key={title} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <div style={{ width: 44, height: 44, background: `${color}22`, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon size={20} color={color} />
              </div>
              <div>
                <h3 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: '0.95rem', color: '#E8EAF0', marginBottom: 4 }}>{title}</h3>
                <p style={{ fontSize: '0.82rem', color: '#8B8FA8', lineHeight: 1.6 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <style>{`@keyframes pulse { 0%, 100% { opacity: 1 } 50% { opacity: 0.5 } }`}</style>
    </div>
  );
}