'use client';
import { createContext, useContext, useState, ReactNode } from 'react';

interface Toast {
    id: number;
    message: string;
}

interface CartContextType {
    cartCount: number;
    toasts: Toast[];
    addToCart: (productName: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [cartCount, setCartCount] = useState(0);
    const [toasts, setToasts] = useState<Toast[]>([]);

    const addToCart = (productName: string) => {
        setCartCount((prev) => prev + 1);

        const id = Date.now();
        const newMessage = `${productName} added to cart!`;

        setToasts((prev) => [...prev, { id, message: newMessage }]);

        // ከ3 ሰከንድ በኋላ መልእክቱ እንዲጠፋ (Fade out) ያደርጋል
        setTimeout(() => {
            setToasts((prev) => prev.filter((toast) => toast.id !== id));
        }, 3000);
    };

    return (
        <CartContext.Provider value={{ cartCount, toasts, addToCart }}>
            {children}

            {/* 🔵 Navy Toast Notification Area (Bottom-Right) */}
            <div className="fixed bottom-5 right-5 z-50 space-y-2 pointer-events-none">
                {toasts.map((toast) => (
                    <div
                        key={toast.id}
                        className="bg-[#1F3864] text-white px-6 py-3 rounded-lg shadow-xl text-sm font-medium transition-all duration-500 ease-in-out transform translate-y-0 opacity-100 animate-bounce"
                        style={{ animationDuration: '0.5s' }}
                    >
                        {toast.message}
                    </div>
                ))}
            </div>
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) throw new Error('useCart must be used within a CartProvider');
    return context;
}