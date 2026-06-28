import { ShoppingCart, Tag } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useState } from 'react';

export default function ProductCard({ product }) {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async () => {
    if (!user) { navigate('/login'); return; }
    setAdding(true);
    try {
      await addToCart(product._id);
      toast.success('Added to cart!');
    } catch {
      toast.error('Failed to add to cart');
    } finally {
      setAdding(false);
    }
  };

  const imgSrc = product.image || `https://picsum.photos/seed/${product._id}/400/300`;

  return (
    <div className="card-hover" style={{
      background: '#1E2133',
      border: '1px solid #2A2D3E',
      borderRadius: 16,
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
    }}>
      <div style={{ position: 'relative', paddingTop: '65%', overflow: 'hidden', background: '#1A1D27' }}>
        <img
          src={imgSrc}
          alt={product.name}
          onError={e => { e.target.src = `https://picsum.photos/seed/${product.name}/400/300`; }}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
          onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={e => e.target.style.transform = 'scale(1)'}
        />
        {product.stock === 0 && (
          <div style={{ position: 'absolute', top: 10, right: 10, background: '#FF6B6B', color: 'white', padding: '3px 10px', borderRadius: 20, fontSize: '0.7rem', fontWeight: 700 }}>
            Out of Stock
          </div>
        )}
        {product.category?.name && (
          <div style={{ position: 'absolute', top: 10, left: 10, background: 'rgba(15,17,23,0.8)', backdropFilter: 'blur(8px)', color: '#F59E0B', padding: '3px 10px', borderRadius: 20, fontSize: '0.7rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
            <Tag size={10} /> {product.category.name}
          </div>
        )}
      </div>

      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        <h3 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: '0.95rem', color: '#E8EAF0', lineHeight: 1.3 }}>
          {product.name}
        </h3>
        {product.description && (
          <p style={{ fontSize: '0.8rem', color: '#8B8FA8', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {product.description}
          </p>
        )}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', paddingTop: 8 }}>
          <div>
            <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: '1.15rem', color: '#F59E0B' }}>
              ₹{product.price?.toLocaleString()}
            </span>
            {product.stock > 0 && (
              <p style={{ fontSize: '0.7rem', color: '#6366F1', fontWeight: 500 }}>{product.stock} in stock</p>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0 || adding}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '8px 14px',
              background: product.stock === 0 ? '#2A2D3E' : 'linear-gradient(135deg, #F59E0B, #D97706)',
              color: product.stock === 0 ? '#8B8FA8' : '#0F1117',
              border: 'none', borderRadius: 10, cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
              fontSize: '0.8rem', fontWeight: 700, fontFamily: 'Plus Jakarta Sans, sans-serif',
              opacity: adding ? 0.7 : 1,
            }}
          >
            <ShoppingCart size={14} />
            {adding ? '...' : 'Add'}
          </button>
        </div>
      </div>
    </div>
  );
}