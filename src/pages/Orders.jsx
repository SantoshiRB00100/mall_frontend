import { useState, useEffect } from 'react';
import { Package, Clock, CheckCircle } from 'lucide-react';
import api from '../api/axios';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders/my').then(res => setOrders(res.data.orders)).finally(() => setLoading(false));
  }, []);

  const statusConfig = {
    Pending: { color: '#F59E0B', bg: 'rgba(245,158,11,0.1)', icon: Clock },
    Delivered: { color: '#10B981', bg: 'rgba(16,185,129,0.1)', icon: CheckCircle },
  };

  if (loading) return (
    <div style={{ minHeight: '100vh', maxWidth: 800, margin: '0 auto', padding: '40px 24px' }}>
      {Array.from({length: 3}).map((_, i) => (
        <div key={i} style={{ background: '#1E2133', borderRadius: 14, height: 100, marginBottom: 16, animation: 'pulse 1.5s infinite' }} />
      ))}
      <style>{`@keyframes pulse { 0%, 100% { opacity: 1 } 50% { opacity: 0.4 } }`}</style>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', maxWidth: 800, margin: '0 auto', padding: '40px 24px' }}>
      <h1 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: '2rem', color: '#E8EAF0', marginBottom: 36 }}>My Orders</h1>

      {orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '80px 24px' }}>
          <Package size={48} color="#2A2D3E" style={{ margin: '0 auto 16px' }} />
          <h3 style={{ color: '#8B8FA8', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>No orders yet</h3>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {orders.map(order => {
            const { color, bg, icon: Icon } = statusConfig[order.status] || statusConfig.Pending;
            return (
              <div key={order._id} style={{ background: '#1E2133', border: '1px solid #2A2D3E', borderRadius: 16, padding: '20px 24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
                  <div>
                    <p style={{ fontSize: '0.75rem', color: '#8B8FA8', marginBottom: 2 }}>Order ID</p>
                    <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: '0.85rem', color: '#E8EAF0' }}>{order._id.slice(-10).toUpperCase()}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', background: bg, borderRadius: 20 }}>
                    <Icon size={13} color={color} />
                    <span style={{ fontSize: '0.8rem', color, fontWeight: 600 }}>{order.status}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
                  {order.items.map(item => (
                    <div key={item._id} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <img
                        src={item.product?.image || `https://picsum.photos/seed/${item.product?._id}/50/50`}
                        alt={item.product?.name}
                        onError={e => e.target.src = 'https://picsum.photos/seed/default/50/50'}
                        style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 8, flexShrink: 0 }}
                      />
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#E8EAF0' }}>{item.product?.name || 'Product'}</p>
                        <p style={{ fontSize: '0.78rem', color: '#8B8FA8' }}>Qty: {item.quantity} × ₹{item.product?.price?.toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ borderTop: '1px solid #2A2D3E', paddingTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <p style={{ fontSize: '0.78rem', color: '#8B8FA8' }}>{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: '0.8rem', color: '#8B8FA8' }}>Total:</span>
                    <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, color: '#F59E0B', fontSize: '1rem' }}>₹{order.totalAmount.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}