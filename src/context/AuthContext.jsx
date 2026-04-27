import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const INITIAL_USERS = [
  { id: 1, name: 'Ali Khan', email: 'ali@example.com', password: '1234', role: 'user', avatar: 'AK', joined: '2024-01-15' },
  { id: 2, name: 'Sara Mart', email: 'sara@vendor.com', password: '1234', role: 'vendor', shopName: 'Sara Fashion Store', avatar: 'SM', joined: '2024-02-10' },
  { id: 3, name: 'Admin', email: 'admin@shopzone.com', password: 'admin123', role: 'admin', avatar: 'AD', joined: '2023-12-01' },
];

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('sz_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('sz_current');
    return saved ? JSON.parse(saved) : null;
  });
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('sz_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('sz_wish');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => { localStorage.setItem('sz_users', JSON.stringify(users)); }, [users]);
  useEffect(() => { localStorage.setItem('sz_current', JSON.stringify(currentUser)); }, [currentUser]);
  useEffect(() => { localStorage.setItem('sz_cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('sz_wish', JSON.stringify(wishlist)); }, [wishlist]);

  const login = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) { setCurrentUser(user); return { success: true, user }; }
    return { success: false, error: 'Invalid email or password' };
  };

  const register = (data) => {
    if (users.find(u => u.email === data.email)) return { success: false, error: 'Email already registered' };
    const newUser = { ...data, id: Date.now(), avatar: data.name.split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2), joined: new Date().toISOString().split('T')[0] };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    return { success: true, user: newUser };
  };

  const logout = () => { setCurrentUser(null); setCart([]); };

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) return prev.map(i => i.id === product.id ? {...i, qty: i.qty+1} : i);
      return [...prev, {...product, qty: 1}];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const updateQty = (id, qty) => {
    if (qty < 1) return removeFromCart(id);
    setCart(prev => prev.map(i => i.id === id ? {...i, qty} : i));
  };

  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.find(i => i.id === product.id);
      return exists ? prev.filter(i => i.id !== product.id) : [...prev, product];
    });
  };

  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <AuthContext.Provider value={{ currentUser, users, login, register, logout, cart, addToCart, removeFromCart, updateQty, cartTotal, cartCount, wishlist, toggleWishlist }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
