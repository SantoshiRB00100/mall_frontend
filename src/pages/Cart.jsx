import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useState } from 'react';

export default function Cart() {
  const { cart, removeFromCart, placeOrder } = useCart();
  const navigate = useNavigate();
  const [ordering, setOrdering] = useState(false);

  const total = cart.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0);

  const handleOrder = async () => {
    setOrdering(true);
    try {
      await placeOrder();
      toast.success('Order placed successfully! 🎉');
      navigate('/orders');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setOrdering(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 80, height: 80, background: '#1E2133', borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
            <ShoppingBag size={36} color="#2A2D3E" />
          </div>
          <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: '1.4rem', color: '#E8EAF0', marginBottom: 8 }}>Your cart is empty</h2>
          <p style={{ color: '#8B8FA8', marginBottom: 24 }}>Add some products to get started!</p>
          <Link to="/products" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '12px 24px', background: 'linear-gradient(135deg, #F59E0B, #D97706)', borderRadius: 12, color: '#0F1117', textDecoration: 'none', fontWeight: 700, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            Shop Now <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', maxWidth: 1280, margin: '0 auto', padding: '40px 24px' }}>
      <h1 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: '2rem', color: '#E8EAF0', marginBottom: 36 }}>
        Your Cart <span style={{ color: '#F59E0B', fontSize: '1.2rem' }}>({cart.length})</span>
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,340px)', gap: 24, alignItems: 'start' }} className="cart-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {cart.map(item => (
            <div key={item._id} style={{ background: '#1E2133', border: '1px solid #2A2D3E', borderRadius: 14, padding: '16px', display: 'flex', gap: 16, alignItems: 'center' }}>
              <img
                src={item.product?.image || `https://picsum.photos/seed/${item.product?._id}/80/80`}
                alt={item.product?.name}
                onError={e => e.target.src = 'https://picsum.photos/seed/default/80/80'}
                style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 10, flexShrink: 0 }}
              />
              <div style={{ flex: 1 }}>
                <h3 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: '0.95rem', color: '#E8EAF0', marginBottom: 4 }}>
                  {item.product?.name || 'Product'}
                </h3>
                <p style={{ fontSize: '0.8rem', color: '#8B8FA8', marginBottom: 8 }}>Qty: {item.quantity}</p>
                <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, color: '#F59E0B', fontSize: '1rem' }}>
                  ₹{((item.product?.price || 0) * item.quantity).toLocaleString()}
                </span>
              </div>
              <button onClick={async () => { await removeFromCart(item._id); toast.success('Item removed'); }}
                style={{ padding: 10, background: '#2A2D3E', border: 'none', borderRadius: 10, cursor: 'pointer', flexShrink: 0 }}>
                <Trash2 size={16} color="#FF6B6B" />
              </button>
            </div>
          ))}
        </div>

        <div style={{ background: '#1A1D27', border: '1px solid #2A2D3E', borderRadius: 16, padding: '24px', position: 'sticky', top: 80 }}>
          <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: '1.1rem', color: '#E8EAF0', marginBottom: 20 }}>Order Summary</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
              <span style={{ color: '#8B8FA8' }}>Subtotal ({cart.length} items)</span>
              <span style={{ color: '#E8EAF0', fontWeight: 600 }}>₹{total.toLocaleString()}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
              <span style={{ color: '#8B8FA8' }}>Delivery</span>
              <span style={{ color: '#10B981', fontWeight: 600 }}>FREE</span>
            </div>
            <div style={{ borderTop: '1px solid #2A2D3E', paddingTop: 12, display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, color: '#E8EAF0' }}>Total</span>
              <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: '1.2rem', color: '#F59E0B' }}>₹{total.toLocaleString()}</span>
            </div>
          </div>
          <button onClick={handleOrder} disabled={ordering} style={{
            width: '100%', padding: '13px',
            background: ordering ? '#2A2D3E' : 'linear-gradient(135deg, #F59E0B, #D97706)',
            border: 'none', borderRadius: 12,
            color: ordering ? '#8B8FA8' : '#0F1117',
            fontSize: '0.95rem', fontWeight: 700,
            fontFamily: 'Plus Jakarta Sans, sans-serif',
            cursor: ordering ? 'not-allowed' : 'pointer',
          }}>
            {ordering ? 'Placing Order...' : 'Place Order'}
          </button>
          <Link to="/products" style={{ display: 'block', textAlign: 'center', marginTop: 12, color: '#8B8FA8', fontSize: '0.875rem', textDecoration: 'none' }}>
            ← Continue Shopping
          </Link>
        </div>
      </div>

      <style>{`@media (max-width: 768px) { .cart-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}