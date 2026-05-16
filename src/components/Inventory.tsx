import React, { useState, useEffect } from 'react';
import { db, type Product } from '../db';
import { Plus, Edit2, Trash2, Package, Upload, Image as ImageIcon } from 'lucide-react';

export const Inventory: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [showAdd, setShowAdd] = useState(false);
    const [newProduct, setNewProduct] = useState<Partial<Product>>({
        name: '',
        price: 0,
        stock: 0,
        category: 'Beverage',
        sku: ''
    });

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        const all = await db.products.toArray();
        setProducts(all);
    };

    const handleSaveProduct = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newProduct.name || !newProduct.price) return;

        if (newProduct.id) {
            await db.products.put(newProduct as Product);
        } else {
            await db.products.add(newProduct as Product);
        }
        
        setNewProduct({ name: '', price: 0, stock: 0, category: 'Beverage', sku: '' });
        setShowAdd(false);
        loadProducts();
    };

    const deleteProduct = async (id: number) => {
        if (confirm('Are you sure?')) {
            await db.products.delete(id);
            loadProducts();
        }
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setNewProduct({ ...newProduct, image: reader.result as string });
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold text-white">Inventory Management</h2>
                <button
                    onClick={() => {
                        setNewProduct({ name: '', price: 0, stock: 0, category: 'Beverage', sku: '' });
                        setShowAdd(true);
                    }}
                    className="flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl transition-all"
                >
                    <Plus className="w-5 h-5" />
                    Add Product
                </button>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 rounded-3xl overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-800/50 text-slate-400 text-xs uppercase tracking-widest font-bold">
                        <tr>
                            <th className="px-6 py-4 font-bold">Product</th>
                            <th className="px-6 py-4 font-bold">Category</th>
                            <th className="px-6 py-4 font-bold">SKU</th>
                            <th className="px-6 py-4 font-bold">Stock</th>
                            <th className="px-6 py-4 font-bold">Price</th>
                            <th className="px-6 py-4 font-bold text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                        {products.map((product) => (
                            <tr key={product.id} className="hover:bg-slate-800/30 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center overflow-hidden">
                                            {product.image ? (
                                                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                                            ) : (
                                                <Package className="w-5 h-5 text-cyan-500" />
                                            )}
                                        </div>
                                        <span className="font-bold text-white">{product.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-400">{product.category}</td>
                                <td className="px-6 py-4 text-sm text-slate-500 font-mono">{product.sku}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${product.stock < 10 ? 'bg-rose-500/10 text-rose-500' : 'bg-green-500/10 text-green-500'}`}>
                                        {product.stock} in stock
                                    </span>
                                </td>
                                <td className="px-6 py-4 font-bold text-cyan-400">Rp {product.price.toLocaleString()}</td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        <button 
                                            onClick={() => {
                                                setNewProduct(product);
                                                setShowAdd(true);
                                            }}
                                            className="p-2 text-slate-400 hover:text-white transition-colors"
                                        >
                                            <Edit2 className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => deleteProduct(product.id!)}
                                            className="p-2 text-slate-400 hover:text-rose-500 transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showAdd && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 w-full max-w-md">
                        <h3 className="text-2xl font-bold mb-6">{newProduct.id ? 'Edit Product' : 'Add New Product'}</h3>
                        <form onSubmit={handleSaveProduct} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Name</label>
                                <input
                                    type="text"
                                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 focus:outline-none focus:border-cyan-500"
                                    value={newProduct.name}
                                    onChange={e => setNewProduct({ ...newProduct, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Price</label>
                                    <input
                                        type="text"
                                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 focus:outline-none focus:border-cyan-500"
                                        value={newProduct.price ? newProduct.price.toLocaleString('id-ID') : ''}
                                        onChange={e => {
                                            const val = e.target.value.replace(/\D/g, '');
                                            setNewProduct({ ...newProduct, price: val ? Number(val) : 0 });
                                        }}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Stock</label>
                                    <input
                                        type="number"
                                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 focus:outline-none focus:border-cyan-500"
                                        value={newProduct.stock}
                                        onChange={e => setNewProduct({ ...newProduct, stock: Number(e.target.value) })}
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Category</label>
                                    <select
                                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 focus:outline-none focus:border-cyan-500"
                                        value={newProduct.category}
                                        onChange={e => setNewProduct({ ...newProduct, category: e.target.value })}
                                    >
                                        <option>Beverage</option>
                                        <option>Food</option>
                                        <option>Merchandise</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">SKU</label>
                                    <input
                                        type="text"
                                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 focus:outline-none focus:border-cyan-500"
                                        value={newProduct.sku}
                                        onChange={e => setNewProduct({ ...newProduct, sku: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Product Image</label>
                                <div className="flex items-center gap-4">
                                    {newProduct.image ? (
                                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-800 border border-slate-700">
                                            <img src={newProduct.image} alt="Preview" className="w-full h-full object-cover" />
                                        </div>
                                    ) : (
                                        <div className="w-16 h-16 rounded-xl bg-slate-800 flex items-center justify-center border border-slate-700 border-dashed">
                                            <ImageIcon className="w-6 h-6 text-slate-500" />
                                        </div>
                                    )}
                                    <label className="cursor-pointer px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-sm font-bold transition-colors flex items-center gap-2">
                                        <Upload className="w-4 h-4" />
                                        Upload Photo
                                        <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                                    </label>
                                    {newProduct.image && (
                                        <button 
                                            type="button" 
                                            onClick={() => setNewProduct({ ...newProduct, image: undefined })} 
                                            className="text-rose-500 text-sm font-bold hover:text-rose-400"
                                        >
                                            Remove
                                        </button>
                                    )}
                                </div>
                            </div>
                            <div className="flex gap-4 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowAdd(false)}
                                    className="flex-1 px-6 py-3 bg-slate-800 text-white font-bold rounded-xl"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-6 py-3 bg-cyan-500 text-slate-950 font-bold rounded-xl"
                                >
                                    {newProduct.id ? 'Save Changes' : 'Create'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};
