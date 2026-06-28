import { useState, useEffect } from 'react';
import { Users, Package, Tag, ShoppingCart, TrendingUp, CheckCircle, Clock, Trash2, Plus, Edit2, X } from 'lucide-react';
import api from '../api/axios';
import toast from 'react-hot-toast';

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div style={{ background: '#1E2133', border: `1px solid ${color}22`, borderRadius: 16, padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 16 }}>
    <div style={{ width: 48, height: 48, background: `${color}22`, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <Icon size={22} color={color} />
    </div>
    <div>
      <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: '1.6rem', color: '#E8EAF0' }}>{value}</p>
      <p style={{ fontSize: '0.82rem', color: '#8B8FA8', fontWeight: 500 }}>{label}</p>
    </div>
  </div>
);

export default function AdminDashboard() {
  const [tab, setTab] = useState('overview');
  const [stats, setStats] = useState({});
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Product form
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({ name: '', description: '', price: '', stock: '', image: '', category: '' });

  // Category form
  const [showCatForm, setShowCatForm] = useState(false);
  const [catForm, setCatForm] = useState({ name: '', description: '' });

  useEffect(() => {
    Promise.all([
      api.get('/dashboard'),
      api.get('/orders'),
      api.get('/products'),
      api.get('/categories'),
    ]).then(([d, o, p, c]) => {
      setStats(d.data);
      setOrders(o.data.orders);
      setProducts(p.data.products);
      setCategories(c.data.categories);
    }).finally(() => setLoading(false));
  }, []);

  const refreshAll = async () => {
    const [d, o, p, c] = await Promise.all([
      api.get('/dashboard'), api.get('/orders'), api.get('/products'), api.get('/categories')
    ]);
    setStats(d.data); setOrders(o.data.orders); setProducts(p.data.products); setCategories(c.data.categories);
  };

  const updateOrderStatus = async (id, status) => {
    await api.put(`/orders/${id}`, { status });
    toast.success(`Order marked as ${status}`);
    refreshAll();
  };

  const deleteProduct = async (id) => {
    if (!confirm('Delete this product?')) return;
    await api.delete(`/products/${id}`);
    toast.success('Product deleted');
    refreshAll();
  };

  const saveProduct = async () => {
    try {
      if (editingProduct) {
        await api.put(`/products/${editingProduct._id}`, productForm);
        toast.success('Product updated');
      } else {
        await api.post('/products', productForm);
        toast.success('Product added');
      }
      setShowProductForm(false); setEditingProduct(null);
      setProductForm({ name: '', description: '', price: '', stock: '', image: '', category: '' });
      refreshAll();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error saving product');
    }
  };

  const deleteCategory = async (id) => {
    if (!confirm('Delete this category?')) return;
    await api.delete(`/categories/${id}`);
    toast.success('Category deleted');
    refreshAll();
  };

  const saveCategory = async () => {
    try {
      await api.post('/categories', catForm);
      toast.success('Category created');
      setShowCatForm(false); setCatForm({ name: '', description: '' });
      refreshAll();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error creating category');
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'orders', label: 'Orders' },
    { id: 'products', label: 'Products' },
    { id: 'categories', label: 'Categories' },
  ];

  const inputStyle = { width: '100%', padding: '10px 12px', background: '#2A2D3E', border: '1px solid #3A3D4E', borderRadius: 8, color: '#E8EAF0', fontSize: '0.875rem', outline: 'none', fontFamily: 'Inter, sans-serif' };
  const labelStyle = { display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#8B8FA8', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' };

  return (
    <div style={{ minHeight: '100vh', maxWidth: 1280, margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: '2rem', color: '#E8EAF0', marginBottom: 4 }}>Admin Dashboard</h1>
        <p style={{ color: '#8B8FA8', fontSize: '0.875rem' }}>Manage your SuperMall</p>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 32, background: '#1E2133', padding: 4, borderRadius: 12, width: 'fit-content', flexWrap: 'wrap' }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            padding: '8px 18px', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: '0.875rem', fontWeight: 600, fontFamily: 'Plus Jakarta Sans, sans-serif',
            background: tab === t.id ? 'linear-gradient(135deg, #F59E0B, #D97706)' : 'transparent',
            color: tab === t.id ? '#0F1117' : '#8B8FA8', transition: 'all 0.2s',
          }}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Overview */}
      {tab === 'overview' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 40 }}>
            <StatCard icon={Users} label="Total Users" value={stats.users ?? 0} color="#6366F1" />
            <StatCard icon={Package} label="Products" value={stats.products ?? 0} color="#F59E0B" />
            <StatCard icon={Tag} label="Categories" value={stats.categories ?? 0} color="#10B981" />
            <StatCard icon={ShoppingCart} label="Orders" value={stats.orders ?? 0} color="#FF6B6B" />
          </div>
          {/* Recent Orders */}
          <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: '#E8EAF0', marginBottom: 16 }}>Recent Orders</h2>
          <div style={{ background: '#1E2133', border: '1px solid #2A2D3E', borderRadius: 14, overflow: 'hidden' }}>
            {orders.slice(0, 5).map((order, i) => (
              <div key={order._id} style={{ padding: '14px 20px', borderBottom: i < Math.min(orders.length, 5) - 1 ? '1px solid #2A2D3E' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                <div>
                  <p style={{ fontWeight: 600, color: '#E8EAF0', fontSize: '0.875rem' }}>{order.user?.name || 'User'}</p>
                  <p style={{ fontSize: '0.75rem', color: '#8B8FA8' }}>{order.items.length} item(s)</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, color: '#F59E0B' }}>₹{order.totalAmount.toLocaleString()}</span>
                  <span style={{ padding: '3px 10px', borderRadius: 20, background: order.status === 'Delivered' ? 'rgba(16,185,129,0.15)' : 'rgba(245,158,11,0.15)', color: order.status === 'Delivered' ? '#10B981' : '#F59E0B', fontSize: '0.75rem', fontWeight: 600 }}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Orders */}
      {tab === 'orders' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {orders.map(order => (
            <div key={order._id} style={{ background: '#1E2133', border: '1px solid #2A2D3E', borderRadius: 14, padding: '16px 20px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 12 }}>
                <div>
                  <p style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, color: '#E8EAF0', marginBottom: 2 }}>{order.user?.name || 'User'}</p>
                  <p style={{ fontSize: '0.78rem', color: '#8B8FA8' }}>{order.user?.email}</p>
                  <p style={{ fontSize: '0.75rem', color: '#4B5563', marginTop: 2 }}>ID: {order._id.slice(-8).toUpperCase()}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, color: '#F59E0B' }}>₹{order.totalAmount.toLocaleString()}</span>
                  {order.status === 'Pending' ? (
                    <button onClick={() => updateOrderStatus(order._id, 'Delivered')} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '6px 12px', background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: 8, color: '#10B981', cursor: 'pointer', fontSize: '0.78rem', fontWeight: 600 }}>
                      <CheckCircle size={13} /> Mark Delivered
                    </button>
                  ) : (
                    <span style={{ padding: '6px 12px', background: 'rgba(16,185,129,0.15)', borderRadius: 8, color: '#10B981', fontSize: '0.78rem', fontWeight: 600 }}>✓ Delivered</span>
                  )}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {order.items.map(item => (
                  <div key={item._id} style={{ fontSize: '0.78rem', padding: '4px 10px', background: '#2A2D3E', borderRadius: 6, color: '#8B8FA8' }}>
                    {item.product?.name || 'Item'} ×{item.quantity}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Products */}
      {tab === 'products' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 20 }}>
            <button onClick={() => { setEditingProduct(null); setProductForm({ name: '', description: '', price: '', stock: '', image: '', category: '' }); setShowProductForm(true); }} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 18px', background: 'linear-gradient(135deg, #F59E0B, #D97706)', border: 'none', borderRadius: 10, color: '#0F1117', fontWeight: 700, cursor: 'pointer', fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.875rem' }}>
              <Plus size={15} /> Add Product
            </button>
          </div>

          {/* Product Form Modal */}
          {showProductForm && (
            <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: 24 }}>
              <div style={{ background: '#1A1D27', border: '1px solid #2A2D3E', borderRadius: 20, padding: 28, width: '100%', maxWidth: 480, maxHeight: '90vh', overflowY: 'auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                  <h3 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, color: '#E8EAF0' }}>{editingProduct ? 'Edit Product' : 'Add Product'}</h3>
                  <button onClick={() => setShowProductForm(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={18} color="#8B8FA8" /></button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {[['Name', 'name', 'text'], ['Price', 'price', 'number'], ['Stock', 'stock', 'number'], ['Image URL', 'image', 'text']].map(([label, key, type]) => (
                    <div key={key}>
                      <label style={labelStyle}>{label}</label>
                      <input type={type} style={inputStyle} value={productForm[key]} onChange={e => setProductForm({ ...productForm, [key]: e.target.value })} />
                    </div>
                  ))}
                  <div>
                    <label style={labelStyle}>Category</label>
                    <select style={inputStyle} value={productForm.category} onChange={e => setProductForm({ ...productForm, category: e.target.value })}>
                      <option value="">Select category</option>
                      {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={labelStyle}>Description</label>
                    <textarea rows={3} style={{ ...inputStyle, resize: 'vertical' }} value={productForm.description} onChange={e => setProductForm({ ...productForm, description: e.target.value })} />
                  </div>
                  <button onClick={saveProduct} style={{ padding: '11px', background: 'linear-gradient(135deg, #F59E0B, #D97706)', border: 'none', borderRadius: 10, color: '#0F1117', fontWeight: 700, cursor: 'pointer', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                    {editingProduct ? 'Update Product' : 'Add Product'}
                  </button>
                </div>
              </div>
            </div>
          )}

          <div style={{ background: '#1E2133', border: '1px solid #2A2D3E', borderRadius: 14, overflow: 'hidden' }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #2A2D3E' }}>
                    {['Product', 'Category', 'Price', 'Stock', 'Actions'].map(h => (
                      <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.78rem', fontWeight: 700, color: '#8B8FA8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {products.map((p, i) => (
                    <tr key={p._id} style={{ borderBottom: i < products.length - 1 ? '1px solid #2A2D3E' : 'none' }}>
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <img src={p.image || `https://picsum.photos/seed/${p._id}/40/40`} alt={p.name} onError={e => e.target.src='https://picsum.photos/seed/default/40/40'} style={{ width: 40, height: 40, objectFit: 'cover', borderRadius: 8, flexShrink: 0 }} />
                          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#E8EAF0' }}>{p.name}</span>
                        </div>
                      </td>
                      <td style={{ padding: '12px 16px', fontSize: '0.8rem', color: '#8B8FA8' }}>{p.category?.name || '—'}</td>
                      <td style={{ padding: '12px 16px', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, color: '#F59E0B' }}>₹{p.price?.toLocaleString()}</td>
                      <td style={{ padding: '12px 16px', fontSize: '0.8rem', color: p.stock === 0 ? '#FF6B6B' : '#10B981', fontWeight: 600 }}>{p.stock}</td>
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <button onClick={() => { setEditingProduct(p); setProductForm({ name: p.name, description: p.description, price: p.price, stock: p.stock, image: p.image, category: p.category?._id || '' }); setShowProductForm(true); }} style={{ padding: '6px 10px', background: 'rgba(99,102,241,0.15)', border: 'none', borderRadius: 7, cursor: 'pointer' }}>
                            <Edit2 size={13} color="#6366F1" />
                          </button>
                          <button onClick={() => deleteProduct(p._id)} style={{ padding: '6px 10px', background: 'rgba(255,107,107,0.15)', border: 'none', borderRadius: 7, cursor: 'pointer' }}>
                            <Trash2 size={13} color="#FF6B6B" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Categories */}
      {tab === 'categories' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 20 }}>
            <button onClick={() => setShowCatForm(true)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 18px', background: 'linear-gradient(135deg, #F59E0B, #D97706)', border: 'none', borderRadius: 10, color: '#0F1117', fontWeight: 700, cursor: 'pointer', fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.875rem' }}>
              <Plus size={15} /> Add Category
            </button>
          </div>

          {showCatForm && (
            <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: 24 }}>
              <div style={{ background: '#1A1D27', border: '1px solid #2A2D3E', borderRadius: 20, padding: 28, width: '100%', maxWidth: 420 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
                  <h3 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, color: '#E8EAF0' }}>Add Category</h3>
                  <button onClick={() => setShowCatForm(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={18} color="#8B8FA8" /></button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div><label style={labelStyle}>Name</label><input style={inputStyle} value={catForm.name} onChange={e => setCatForm({ ...catForm, name: e.target.value })} /></div>
                  <div><label style={labelStyle}>Description</label><textarea rows={3} style={{ ...inputStyle, resize: 'vertical' }} value={catForm.description} onChange={e => setCatForm({ ...catForm, description: e.target.value })} /></div>
                  <button onClick={saveCategory} style={{ padding: '11px', background: 'linear-gradient(135deg, #F59E0B, #D97706)', border: 'none', borderRadius: 10, color: '#0F1117', fontWeight: 700, cursor: 'pointer', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                    Create Category
                  </button>
                </div>
              </div>
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
            {categories.map((cat, i) => {
              const colors = ['#F59E0B', '#6366F1', '#FF6B6B', '#10B981', '#3B82F6', '#EC4899'];
              const color = colors[i % colors.length];
              return (
                <div key={cat._id} style={{ background: '#1E2133', border: `1px solid ${color}22`, borderRadius: 14, padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ width: 40, height: 40, background: `${color}22`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
                      <Tag size={18} color={color} />
                    </div>
                    <button onClick={() => deleteCategory(cat._id)} style={{ padding: '6px', background: 'rgba(255,107,107,0.15)', border: 'none', borderRadius: 7, cursor: 'pointer' }}>
                      <Trash2 size={13} color="#FF6B6B" />
                    </button>
                  </div>
                  <h3 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, color: '#E8EAF0', marginBottom: 4 }}>{cat.name}</h3>
                  {cat.description && <p style={{ fontSize: '0.8rem', color: '#8B8FA8', lineHeight: 1.5 }}>{cat.description}</p>}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
