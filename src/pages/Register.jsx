import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Phone, MapPin, ShoppingBag, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', address: '' });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(form);
      toast.success('Account created successfully!');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: '100%', padding: '12px 12px 12px 40px',
    background: '#1E2133', border: '1px solid #2A2D3E',
    borderRadius: 10, color: '#E8EAF0', fontSize: '0.9rem',
    outline: 'none', fontFamily: 'Inter, sans-serif',
  };

  const field = (label, key, icon, type = 'text', placeholder = '') => (
    <div key={key}>
      <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#8B8FA8', marginBottom: 7, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</label>
      <div style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)' }}>{icon}</div>
        <input type={key === 'password' ? (showPass ? 'text' : 'password') : type}
          placeholder={placeholder}
          style={{ ...inputStyle, paddingRight: key === 'password' ? 40 : 12 }}
          value={form[key]}
          onChange={e => setForm({ ...form, [key]: e.target.value })}
          onFocus={e => e.target.style.borderColor = '#F59E0B'}
          onBlur={e => e.target.style.borderColor = '#2A2D3E'}
          required={['name', 'email', 'password'].includes(key)}
        />
        {key === 'password' && (
          <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer' }}>
            {showPass ? <EyeOff size={16} color="#8B8FA8" /> : <Eye size={16} color="#8B8FA8" />}
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: -200, left: -200, width: 500, height: 500, background: 'radial-gradient(ellipse, rgba(99,102,241,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -200, right: -200, width: 500, height: 500, background: 'radial-gradient(ellipse, rgba(245,158,11,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: 440, position: 'relative' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ width: 52, height: 52, background: 'linear-gradient(135deg, #F59E0B, #FF6B6B)', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
            <ShoppingBag size={24} color="white" />
          </div>
          <h1 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: '1.6rem', color: '#E8EAF0' }}>Create account</h1>
          <p style={{ color: '#8B8FA8', fontSize: '0.875rem', marginTop: 6 }}>Join SuperMall and start shopping</p>
        </div>

        <div style={{ background: '#1A1D27', border: '1px solid #2A2D3E', borderRadius: 20, padding: '32px' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {field('Full Name', 'name', <User size={15} color="#8B8FA8" />, 'text', 'John Doe')}
            {field('Email', 'email', <Mail size={15} color="#8B8FA8" />, 'email', 'you@example.com')}
            {field('Password', 'password', <Lock size={15} color="#8B8FA8" />, 'password', 'Min 6 characters')}
            {field('Phone', 'phone', <Phone size={15} color="#8B8FA8" />, 'tel', '+91 98765 43210')}
            {field('Address', 'address', <MapPin size={15} color="#8B8FA8" />, 'text', 'Your city, state')}

            <button type="submit" disabled={loading} style={{
              width: '100%', padding: '13px', marginTop: 4,
              background: loading ? '#2A2D3E' : 'linear-gradient(135deg, #F59E0B, #D97706)',
              border: 'none', borderRadius: 12,
              color: loading ? '#8B8FA8' : '#0F1117',
              fontSize: '0.95rem', fontWeight: 700,
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              cursor: loading ? 'not-allowed' : 'pointer',
            }}>
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 20, fontSize: '0.875rem', color: '#8B8FA8' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#F59E0B', fontWeight: 600, textDecoration: 'none' }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}