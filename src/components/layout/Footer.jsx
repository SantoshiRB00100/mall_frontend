import { ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: '#1A1D27', borderTop: '1px solid #2A2D3E', padding: '40px 24px 24px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 32, marginBottom: 32 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <div style={{ width: 28, height: 28, background: 'linear-gradient(135deg, #F59E0B, #FF6B6B)', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ShoppingBag size={14} color="white" />
              </div>
              <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: '1rem', color: '#E8EAF0' }}>Super<span style={{ color: '#F59E0B' }}>Mall</span></span>
            </div>
            <p style={{ fontSize: '0.82rem', color: '#8B8FA8', lineHeight: 1.6 }}>India's one-stop destination for all your shopping needs.</p>
          </div>
          <div>
            <h4 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: '0.875rem', color: '#E8EAF0', marginBottom: 12 }}>Shop</h4>
            {['Products', 'Categories', 'New Arrivals'].map(l => (
              <Link key={l} to="/products" style={{ display: 'block', fontSize: '0.82rem', color: '#8B8FA8', textDecoration: 'none', marginBottom: 8 }}>{l}</Link>
            ))}
          </div>
          <div>
            <h4 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: '0.875rem', color: '#E8EAF0', marginBottom: 12 }}>Account</h4>
            {['Sign In', 'Register', 'My Orders'].map((l, i) => (
              <Link key={l} to={['/login', '/register', '/orders'][i]} style={{ display: 'block', fontSize: '0.82rem', color: '#8B8FA8', textDecoration: 'none', marginBottom: 8 }}>{l}</Link>
            ))}
          </div>
        </div>
        <div style={{ borderTop: '1px solid #2A2D3E', paddingTop: 20, textAlign: 'center' }}>
          <p style={{ fontSize: '0.78rem', color: '#4B5563' }}>© 2025 SuperMall. Built with MERN Stack.</p>
        </div>
      </div>
    </footer>
  );
}