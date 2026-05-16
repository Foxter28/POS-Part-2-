import React, { useState, useEffect } from 'react';
import { db, type Product } from '../db';
import { Search, ShoppingCart, Trash2, Plus, Minus, CreditCard, Banknote, QrCode } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Products: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([]);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        const allProducts = await db.products.toArray();
        setProducts(allProducts);
    };

    const addToCart = (product: Product) => {
        setCart((prev) => {
            const existing = prev.find((item) => item.product.id === product.id);
            if (existing) {
                return prev.map((item) =>
                    item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId: number) => {
        setCart((prev) => prev.filter((item) => item.product.id !== productId));
    };

    const updateQuantity = (productId: number, delta: number) => {
        setCart((prev) =>
            prev.map((item) => {
                if (item.product.id === productId) {
                    const newQty = Math.max(1, item.quantity + delta);
                    return { ...item, quantity: newQty };
                }
                return item;
            })
        );
    };

    const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) &&
        (category === 'All' || p.category === category)
    );

    const handleCheckout = async (method: 'cash' | 'card' | 'qris') => {
        if (cart.length === 0) return;

        await db.transactions.add({
            timestamp: Date.now(),
            items: cart.map(item => ({
                productId: item.product.id!,
                quantity: item.quantity,
                priceAtTime: item.product.price,
                name: item.product.name
            })),
            total,
            paymentMethod: method
        });

        setCart([]);
        alert('Transaction Successful!');
    };

    return (
        <div className="flex flex-col lg:flex-row h-full gap-6">
            {/* Products Grid */}
            <div className="flex-1 flex flex-col gap-6">
                <div className="flex gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full bg-slate-900/50 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-cyan-500/50 transition-colors"
                        />
                    </div>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-2 text-sm focus:outline-none"
                    >
                        <option>All</option>
                        <option>Beverage</option>
                        <option>Food</option>
                    </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 overflow-y-auto pr-2">
                    {filteredProducts.map((product) => (
                        <motion.button
                            layout
                            key={product.id}
                            onClick={() => addToCart(product)}
                            className="p-4 bg-slate-900/40 border border-slate-800 rounded-2xl hover:border-cyan-500/50 transition-all text-left group active:scale-95"
                        >
                            <div className="w-full aspect-square bg-slate-800 rounded-xl mb-3 flex items-center justify-center text-slate-600 group-hover:text-cyan-400 transition-colors overflow-hidden">
                                {product.image ? (
                                    <img src={product.image} className="w-full h-full object-cover" />
                                ) : (
                                    <ShoppingCart className="w-8 h-8" />
                                )}
                            </div>
                            <p className="text-xs text-slate-500 uppercase font-bold tracking-tighter mb-1">{product.category}</p>
                            <h4 className="font-bold text-white mb-2 line-clamp-1">{product.name}</h4>
                            <p className="text-cyan-400 font-black">Rp {product.price.toLocaleString()}</p>
                        </motion.button>
                    ))}
                </div>
            </div>

            {/* Cart Sidebar */}
            <div className="w-full lg:w-96 flex flex-col bg-slate-900/40 border border-slate-800 rounded-3xl overflow-hidden">
                <div className="p-6 border-b border-slate-800 flex items-center justify-between">
                    <h3 className="font-bold text-xl flex items-center gap-2">
                        <ShoppingCart className="w-5 h-5 text-cyan-400" />
                        Current Order
                    </h3>
                    <span className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-400 uppercase font-bold">Table 01</span>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    <AnimatePresence initial={false}>
                        {cart.map((item) => (
                            <motion.div
                                key={item.product.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="flex items-center gap-4 group"
                            >
                                <div className="flex-1">
                                    <h4 className="font-bold text-sm">{item.product.name}</h4>
                                    <p className="text-xs text-slate-500">Rp {item.product.price.toLocaleString()}</p>
                                </div>
                                <div className="flex items-center gap-2 bg-slate-800/50 rounded-lg p-1">
                                    <button onClick={() => updateQuantity(item.product.id!, -1)} className="p-1 hover:text-cyan-400 transition-colors"><Minus className="w-3 h-3" /></button>
                                    <span className="w-6 text-center text-sm font-bold">{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item.product.id!, 1)} className="p-1 hover:text-cyan-400 transition-colors"><Plus className="w-3 h-3" /></button>
                                </div>
                                <button onClick={() => removeFromCart(item.product.id!)} className="p-2 text-slate-600 hover:text-rose-500 transition-colors opacity-0 group-hover:opacity-100"><Trash2 className="w-4 h-4" /></button>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    {cart.length === 0 && (
                        <div className="h-full flex flex-col items-center justify-center text-slate-600 space-y-4 pt-12">
                            <ShoppingCart className="w-12 h-12 opacity-20" />
                            <p className="text-sm">No items in cart</p>
                        </div>
                    )}
                </div>

                <div className="p-6 bg-slate-900 border-t border-slate-800 space-y-4">
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-slate-500">Subtotal</span>
                            <span>Rp {total.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-slate-500">Tax (10%)</span>
                            <span>Rp {(total * 0.1).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-xl font-black text-white pt-2 border-t border-slate-800">
                            <span>Total</span>
                            <span className="text-cyan-400">Rp {(total * 1.1).toLocaleString()}</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                        <PaymentBtn icon={<Banknote className="w-4 h-4" />} label="Cash" onClick={() => handleCheckout('cash')} />
                        <PaymentBtn icon={<CreditCard className="w-4 h-4" />} label="Card" onClick={() => handleCheckout('card')} />
                        <PaymentBtn icon={<QrCode className="w-4 h-4" />} label="QRIS" onClick={() => handleCheckout('qris')} />
                    </div>
                </div>
            </div>
        </div>
    );
};

const PaymentBtn = ({ icon, label, onClick }: any) => (
    <button
        onClick={onClick}
        className="flex flex-col items-center gap-2 p-3 bg-slate-800 hover:bg-cyan-500/20 hover:text-cyan-400 border border-transparent hover:border-cyan-500/30 rounded-xl transition-all"
    >
        {icon}
        <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
    </button>
);
