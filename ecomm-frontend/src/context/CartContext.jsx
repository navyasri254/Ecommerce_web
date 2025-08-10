import { createContext, useContext, useState } from 'react';
const CartContext = createContext();
export const useCart = () => useContext(CartContext);
export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const addToCart = (product, quantity) => {
        const existing = cart.find(item => item.pid === product.pid);
        if (existing) {
            setCart(cart.map(item =>
                item.pid === product.pid
                    ? { ...item, quantity: item.quantity + quantity }
                    : item
            ));
        } else {
            setCart([...cart, { ...product, quantity }]);
        }
    };
    const clearCart = () => {
        setCart([]); 
    };
    return (
        <CartContext.Provider value={{ cart, addToCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};
