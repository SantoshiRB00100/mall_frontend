import { useState, useEffect } from 'react';
import { Search, Package } from 'lucide-react';
import api from '../api/axios';
import ProductCard from '../components/ui/ProductCard';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('');
  const [sortBy, setSortBy] = useState('');

  useEffect(() => {
    Promise.all([api.get('/products'), api.get('/categories')])
      .then(([p, c]) => {
        setProducts(p.data.products);
        setCategories(c.data.categories);
      })
      .finally(() => setLoading(false));
  }, []);

  let filtered = products.filter(p => {
    const q = search.toLowerCase();
    const matchSearch = p.name.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q);
    const matchCat = !selectedCat || p.category?._id === selectedCat;
    return matchSearch && matchCat;
  });

  if (sortBy === 'price-asc') filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sortBy === 'name') filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div style={{ minHeight: '100vh', maxWidth: 1280, margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ marginBottom: 36 }}>
        <h1 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: '2rem', color: '#E8EAF0', marginBottom: 8 }}>All Products</h1>
        <p style={{ color: '#8B8FA8' }}>{filtered.length} products found</p>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 32, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 200, position: 'relative' }}>
          <Search size={16} color="#8B8FA8" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
          <input type="text" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)}
            style={{ width: '100%', padding: '11px 12px 11px 38px', background: '#1E2133', border: '1px solid #2A2D3E', borderRadius: 10, color: '#E8EAF0', fontSize: '0.875rem', outline: 'none', fontFamily: 'Inter, sans-serif' }} />
        </div>

        <select value={selectedCat} onChange={e => setSelectedCat(e.target.value)}
          style={{ padding: '11px 14px', background: '#1E2133', border: '1px solid #2A2D3E', borderRadius: 10, color: selectedCat ? '#E8EAF0' : '#8B8FA8', fontSize: '0.875rem', outline: 'none', cursor: 'pointer', minWidth: 150 }}>
          <option value="">All Categories</option>
          {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>

        <select value={sortBy} onChange={e => setSortBy(e.target.value)}
          style={{ padding: '11px 14px', background: '#1E2133', border: '1px solid #2A2D3E', borderRadius: 10, color: '#E8EAF0', fontSize: '0.875rem', outline: 'none', cursor: 'pointer', minWidth: 150 }}>
          <option value="">Sort by</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="name">Name A-Z</option>
        </select>
      </div>

      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 20 }}>
          {Array.from({length: 12}).map((_, i) => (
            <div key={i} style={{ background: '#1E2133', borderRadius: 16, height: 320, animation: 'pulse 1.5s infinite' }} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '80px 24px' }}>
          <Package size={48} color="#2A2D3E" style={{ margin: '0 auto 16px' }} />
          <h3 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, color: '#8B8FA8', marginBottom: 8 }}>No products found</h3>
          <p style={{ color: '#4B5563', fontSize: '0.875rem' }}>Try adjusting your filters or search terms</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 20 }}>
          {filtered.map(p => <ProductCard key={p._id} product={p} />)}
        </div>
      )}

      <style>{`@keyframes pulse { 0%, 100% { opacity: 1 } 50% { opacity: 0.4 } }`}</style>
    </div>
  );
}