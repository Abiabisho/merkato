'use client';
import { useState } from 'react';
import { useCart } from '../../components/context/cartcontext';

const initialProducts = [
    { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: 45.00, desc: '20-hour battery, noise cancellation.', img: '🎧' },
    { id: 2, name: 'Cotton Summer Dress', category: 'Clothing', price: 28.00, desc: 'Lightweight, perfect for warm climates.', img: '👗' },
    { id: 3, name: 'Ethiopian Organic Coffee (Yirgacheffe)', category: 'Food & Beverage', price: 18.50, desc: 'Premium single-origin medium roast coffee.', img: '☕' },
    { id: 4, name: 'Handwoven Habesha Kemis', category: 'Clothing', price: 120.00, desc: 'Traditional Ethiopian dress made of pure cotton.', img: '💃' },
    { id: 5, name: 'Pure Ethiopian Berbere Spices', category: 'Food & Beverage', price: 12.00, desc: 'Authentic organic spice blend for Doro Wat.', img: '🌶️' },
    { id: 6, name: 'Traditional Jebena (Clay Coffee Pot)', category: 'Home & Living', price: 35.00, desc: 'Authentic handmade clay pot for coffee ceremony.', img: '🏺' },
];

export default function ProductsPage() {
    const { addToCart } = useCart();
    const [selectedCategory, setSelectedCategory] = useState('All Products');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredProducts = initialProducts.filter(product => {
        const matchesCategory = selectedCategory === 'All Products' || product.category === selectedCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row gap-6">
                {/* Sidebar Categories */}
                <aside className="w-full md:w-1/4 bg-white p-4 rounded-lg shadow-sm border h-fit">
                    <h3 className="font-bold text-lg text-[#1F3864] mb-4 border-b pb-2">Categories</h3>
                    <ul className="space-y-2">
                        {['All Products', 'Electronics', 'Clothing', 'Food & Beverage', 'Home & Living'].map((cat) => (
                            <li key={cat}>
                                <button
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`w-full text-left px-3 py-2 rounded transition text-sm ${selectedCategory === cat ? 'bg-blue-50 text-[#1F3864] font-bold' : 'text-gray-600 hover:bg-gray-50'}`}
                                >
                                    {cat}
                                </button>
                            </li>
                        ))}
                    </ul>
                </aside>

                {/* Main Product Area */}
                <main className="flex-1 space-y-6">
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full border p-3 rounded-full outline-none shadow-sm focus:ring-2 focus:ring-blue-400 text-sm"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredProducts.map((product) => (
                            <div key={product.id} className="bg-white rounded-xl shadow-sm border overflow-hidden flex flex-col justify-between p-4">
                                <div>
                                    <div className="w-full h-40 bg-gray-100 rounded-lg mb-4 flex items-center justify-center text-5xl">
                                        {product.img}
                                    </div>
                                    <h3 className="font-bold text-lg text-gray-800">{product.name}</h3>
                                    <p className="text-xs text-gray-400 mb-1">Category: <span className="font-semibold text-gray-600">{product.category}</span></p>
                                    <p className="text-gray-500 text-sm mb-4 line-clamp-2">{product.desc}</p>
                                </div>
                                <div>
                                    <p className="text-xl font-bold text-yellow-600 mb-3">${product.price.toFixed(2)}</p>
                                    <button
                                        onClick={() => addToCart(product.name)}
                                        className="w-full bg-[#1F3864] text-white py-2 rounded-lg font-medium hover:bg-blue-900 transition text-sm shadow-sm"
                                    >
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
}