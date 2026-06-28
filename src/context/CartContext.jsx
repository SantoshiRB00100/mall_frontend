import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState([]);
  const [cartCount, setCartCount] = useState(0);

  const fetchCart = async () => {
    if (!user) { setCart([]); setCartCount(0); return; }
    try {
      const res = await api.get('/cart');
      setCart(res.data.cart);
      setCartCount(res.data.cart.length);
    } catch {}
  };

  useEffect(() => { fetchCart(); }, [user]);

  const addToCart = async (productId, quantity = 1) => {
    await api.post('/cart/add', { product: productId, quantity });
    fetchCart();
  };

  const removeFromCart = async (itemId) => {
    await api.delete(`/cart/${itemId}`);
    fetchCart();
  };

  const placeOrder = async () => {
    const res = await api.post('/orders');
    fetchCart();
    return res.data;
  };

  return (
    <CartContext.Provider value={{ cart, cartCount, addToCart, removeFromCart, placeOrder, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);