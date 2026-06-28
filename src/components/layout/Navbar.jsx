import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, User, LogOut, ShoppingCart, Menu, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  const navLink = (to, label) => (
    <Link
      to={to}
      onClick={() => setMobileOpen(false)}
      style={{
        color: isActive(to) ? '#F59E0B' : '#8B8FA8',
        fontFamily: 'Plus Jakarta Sans, sans-serif',
        fontWeight: 500,
        textDecoration: 'none',
        fontSize: '0.9rem',
        transition: 'color 0.2s',
        padding: '4px 0',
        borderBottom: isActive(to) ? '2px solid #F59E0B' : '2px solid transparent',
      }}
    >
      {label}
    </Link>
  );

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: 'rgba(15,17,23,0.92)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid #2A2D3E',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg, #F59E0B, #FF6B6B)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ShoppingBag size={18} color="white" />
          </div>
          <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: '1.1rem', color: '#E8EAF0' }}>
            Super<span style={{ color: '#F59E0B' }}>Mall</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }} className="hidden-mobile">
          {navLink('/', 'Home')}
          {navLink('/products', 'Products')}
          {navLink('/categories', 'Categories')}
          {user && navLink('/orders', 'My Orders')}
          {user?.role === 'admin' && navLink('/admin', 'Dashboard')}
        </div>

        {/* Right Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }} className="hidden-mobile">
          {user ? (
            <>
              <Link to="/cart" style={{ position: 'relative', textDecoration: 'none' }}>
                <div style={{ padding: '8px', background: '#1E2133', borderRadius: 10, border: '1px solid #2A2D3E', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ShoppingCart size={18} color="#E8EAF0" />
                  {cartCount > 0 && (
                    <span style={{ position: 'absolute', top: -4, right: -4, background: '#F59E0B', color: '#0F1117', borderRadius: '50%', width: 18, height: 18, fontSize: '0.65rem', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {cartCount > 9 ? '9+' : cartCount}
                    </span>
                  )}
                </div>
              </Link>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px', background: '#1E2133', border: '1px solid #2A2D3E', borderRadius: 10 }}>
                <User size={16} color="#F59E0B" />
                <span style={{ fontSize: '0.85rem', color: '#E8EAF0', fontWeight: 500 }}>{user.name?.split(' ')[0]}</span>
              </div>
              <button onClick={handleLogout} style={{ padding: '8px', background: '#1E2133', border: '1px solid #2A2D3E', borderRadius: 10, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <LogOut size={16} color="#FF6B6B" />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={{ padding: '8px 18px', background: 'transparent', border: '1px solid #2A2D3E', borderRadius: 10, color: '#E8EAF0', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 500, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                Sign In
              </Link>
              <Link to="/register" style={{ padding: '8px 18px', background: 'linear-gradient(135deg, #F59E0B, #D97706)', border: 'none', borderRadius: 10, color: '#0F1117', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 700, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button onClick={() => setMobileOpen(!mobileOpen)} style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: 4 }} className="show-mobile">
          {mobileOpen ? <X size={24} color="#E8EAF0" /> : <Menu size={24} color="#E8EAF0" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div style={{ background: '#1A1D27', borderTop: '1px solid #2A2D3E', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {navLink('/', 'Home')}
          {navLink('/products', 'Products')}
          {navLink('/categories', 'Categories')}
          {user && navLink('/orders', 'My Orders')}
          {user?.role === 'admin' && navLink('/admin', 'Dashboard')}
          {user && navLink('/cart', `Cart (${cartCount})`)}
          {user ? (
            <button onClick={handleLogout} style={{ padding: '10px', background: '#2A2D3E', border: 'none', borderRadius: 8, color: '#FF6B6B', cursor: 'pointer', fontWeight: 600, textAlign: 'left' }}>
              Sign Out
            </button>
          ) : (
            <div style={{ display: 'flex', gap: 8 }}>
              <Link to="/login" onClick={() => setMobileOpen(false)} style={{ flex: 1, padding: '10px', background: '#2A2D3E', border: 'none', borderRadius: 8, color: '#E8EAF0', textDecoration: 'none', fontWeight: 600, textAlign: 'center' }}>Sign In</Link>
              <Link to="/register" onClick={() => setMobileOpen(false)} style={{ flex: 1, padding: '10px', background: 'linear-gradient(135deg, #F59E0B, #D97706)', border: 'none', borderRadius: 8, color: '#0F1117', textDecoration: 'none', fontWeight: 700, textAlign: 'center' }}>Sign Up</Link>
            </div>
          )}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}