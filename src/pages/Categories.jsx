import { useState, useEffect } from 'react';
import { ShoppingBag, Package } from 'lucide-react';
import api from '../api/axios';

const COLORS = ['#F59E0B', '#6366F1', '#FF6B6B', '#10B981', '#3B82F6', '#EC4899', '#8B5CF6', '#F97316'];

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/categories').then(res => setCategories(res.data.categories)).finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ minHeight: '100vh', maxWidth: 1280, margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ marginBottom: 36 }}>
        <h1 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: '2rem', color: '#E8EAF0', marginBottom: 8 }}>Categories</h1>
        <p style={{ color: '#8B8FA8' }}>Browse our {categories.length} product categories</p>
      </div>

      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
          {Array.from({length: 6}).map((_, i) => (
            <div key={i} style={{ background: '#1E2133', borderRadius: 16, height: 140, animation: 'pulse 1.5s infinite' }} />
          ))}
        </div>
      ) : categories.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '80px 24px' }}>
          <Package size={48} color="#2A2D3E" style={{ margin: '0 auto 16px' }} />
          <h3 style={{ color: '#8B8FA8', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>No categories yet</h3>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
          {categories.map((cat, i) => {
            const color = COLORS[i % COLORS.length];
            return (
              <div key={cat._id} className="card-hover" style={{ background: '#1E2133', border: `1px solid ${color}33`, borderRadius: 16, padding: '28px 24px', cursor: 'pointer' }}>
                <div style={{ width: 52, height: 52, background: `${color}22`, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                  <ShoppingBag size={24} color={color} />
                </div>
                <h3 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: '1rem', color: '#E8EAF0', marginBottom: 8 }}>{cat.name}</h3>
                {cat.description && (
                  <p style={{ fontSize: '0.83rem', color: '#8B8FA8', lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {cat.description}
                  </p>
                )}
                <div style={{ marginTop: 16, display: 'inline-flex', alignItems: 'center', gap: 4, padding: '4px 12px', background: `${color}15`, borderRadius: 20 }}>
                  <span style={{ fontSize: '0.75rem', color, fontWeight: 600 }}>Browse Products →</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
      <style>{`@keyframes pulse { 0%, 100% { opacity: 1 } 50% { opacity: 0.4 } }`}</style>
    </div>
  );
}