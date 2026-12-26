import { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart] = useState([]);

  useEffect(() => {
    if (user) {
      const savedCart = localStorage.getItem(`cart_${user.id}`);
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      } else {
        setCart([]);
      }
    } else {
      setCart([]);
    }
  }, [user]);

  useEffect(() => {
    if (user && cart.length > 0) {
      localStorage.setItem(`cart_${user.id}`, JSON.stringify(cart));
    } else if (user && cart.length === 0) {
      localStorage.removeItem(`cart_${user.id}`);
    }
  }, [cart, user]);

  const addToCart = (device) => {
    if (!user) {
      alert('Please login to add items to cart');
      return false;
    }
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === device.id);
      let newCart;
      if (existingItem) {
        newCart = prevCart.map((item) =>
          item.id === device.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        newCart = [...prevCart, { ...device, quantity: 1 }];
      }
      localStorage.setItem(`cart_${user.id}`, JSON.stringify(newCart));
      return newCart;
    });
    return true;
  };

  const removeFromCart = (deviceId) => {
    if (!user) return;
    
    setCart((prevCart) => {
      const newCart = prevCart.filter((item) => item.id !== deviceId);
      if (newCart.length === 0) {
        localStorage.removeItem(`cart_${user.id}`);
      } else {
        localStorage.setItem(`cart_${user.id}`, JSON.stringify(newCart));
      }
      return newCart;
    });
  };

  const updateQuantity = (deviceId, newQuantity) => {
    if (!user) return;
    
    if (newQuantity <= 0) {
      removeFromCart(deviceId);
      return;
    }
    
    setCart((prevCart) => {
      const newCart = prevCart.map((item) =>
        item.id === deviceId ? { ...item, quantity: newQuantity } : item
      );
      localStorage.setItem(`cart_${user.id}`, JSON.stringify(newCart));
      return newCart;
    });
  };

  const clearCart = () => {
    if (!user) return;
    
    setCart([]);
    localStorage.removeItem(`cart_${user.id}`);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
