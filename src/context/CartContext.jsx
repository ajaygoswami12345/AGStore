import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

const getInitialCart = () => {
    if (typeof window === "undefined") return [];

    try {
        const savedCart = window.localStorage.getItem("cart");
        return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
        console.error("Failed to load cart", error);
        return [];
    }
};

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(getInitialCart);

    useEffect(() => {
        window.localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    const addToCart = (item) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find(
                (cartItem) => cartItem.id === item.id
            );

            if (existingItem) {
                return prevCart.map((cartItem) => {
                    if (cartItem.id === item.id) {
                        return {
                            ...cartItem,
                            quantity: cartItem.quantity + item.quantity,
                        };
                    }

                    return cartItem;
                });
            }

            return [...prevCart, item];
        });
    };

    const removeFromCart = (id) => {
        setCart((prevCart) => prevCart.filter((item) => item.id !== id));
    };

    const increaseQuantity = (id) => {
        setCart((prevCart) =>
            prevCart.map((item) => {
                if (item.id === id) {
                    return {
                        ...item,
                        quantity: item.quantity + 1,
                    };
                }

                return item;
            })
        );
    };
    const decreaseQuantity = (id) => {
        setCart((prevCart) =>
            prevCart.map((item) => {
                if (item.id === id) {
                    return {
                        ...item,
                        quantity: Math.max(
                            1,
                            Number(item.quantity || 1) - 1
                        ),
                    };
                }

                return item;
            })
        );
    };


    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, increaseQuantity,decreaseQuantity }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);