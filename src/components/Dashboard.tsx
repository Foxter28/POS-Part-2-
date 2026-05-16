import React, { useState } from 'react';
import {
    LayoutDashboard,
    ShoppingBag,
    Package,
    BarChart2,
    Settings,
    LogOut,
    Bell,
    Search,
    User,
    Menu,
    X,
    TrendingUp,
    AlertTriangle,
    Megaphone,
    ShoppingCart
} from 'lucide-react';
import { Products } from './Products';
import { Inventory } from './Inventory';
import { Reports } from './Reports';
import { motion, AnimatePresence } from 'framer-motion';

interface DashboardProps {
    onExit: () => void;
    onEnterBilling?: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onExit, onEnterBilling }) => {
    const [activeTab, setActiveTab] = useState<'products' | 'inventory' | 'reports' | 'dashboard'>('dashboard');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleTabChange = (id: any) => {
        setActiveTab(id);
        setIsMobileMenuOpen(false);
    };

    const menuItems = [
        { id: 'dashboard', icon: LayoutDashboard, label: 'Overview' },
        { id: 'products', icon: ShoppingBag, label: 'Product' },
        { id: 'inventory', icon: Package, label: 'Stock' },
        { id: 'reports', icon: BarChart2, label: 'Stats' },
    ];

    return (
        <div className="flex h-screen bg-[#020617] text-slate-200">
            {/* Mobile Overlay */}
            {isMobileMenuOpen && (
                <div 
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden" 
                    onClick={() => setIsMobileMenuOpen(false)} 
                />
            )}

            {/* Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-50 w-64 border-r border-slate-800/50 bg-[#020617]/95 backdrop-blur-xl flex flex-col transform transition-transform duration-300 lg:relative lg:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="p-6 lg:p-8 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-cyan-500 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                            <ShoppingBag className="text-slate-950 w-6 h-6" />
                        </div>
                        <span className="text-xl font-black tracking-tight text-white">NEON<span className="text-cyan-400">POS</span></span>
                    </div>
                    <button className="lg:hidden text-slate-400 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => handleTabChange(item.id)}
                            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 ${activeTab === item.id
                                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-[inset_0_0_12px_rgba(6,182,212,0.1)]'
                                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                                }`}
                        >
                            <item.icon className="w-5 h-5" />
                            <span className="font-medium">{item.label}</span>
                            {activeTab === item.id && (
                                <motion.div
                                    layoutId="active-pill"
                                    className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400"
                                />
                            )}
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-800/50 space-y-2">
                    <button className="w-full flex items-center gap-4 px-4 py-3 text-slate-400 hover:text-white rounded-xl transition-all">
                        <Settings className="w-5 h-5" />
                        <span className="font-medium">Settings</span>
                    </button>
                    <button
                        onClick={onExit}
                        className="w-full flex items-center gap-4 px-4 py-3 text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all"
                    >
                        <LogOut className="w-5 h-5" />
                        <span className="font-medium">Exit System</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
                {/* Header */}
                <header className="h-16 lg:h-20 border-b border-slate-800/50 flex items-center justify-between px-4 lg:px-8 bg-[#020617]/50 backdrop-blur-sm z-10">
                    <div className="flex items-center gap-4 flex-1">
                        <button className="lg:hidden p-2 -ml-2 text-slate-400 hover:text-white" onClick={() => setIsMobileMenuOpen(true)}>
                            <Menu className="w-6 h-6" />
                        </button>
                        <div className="relative w-full max-w-xs hidden sm:block lg:max-w-md">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                            <input
                                type="text"
                                placeholder="Search anything..."
                                className="w-full bg-slate-900/50 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-cyan-500/50 transition-colors"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-cyan-500 rounded-full border-2 border-slate-950" />
                        </button>
                        <div className="h-8 w-[1px] bg-slate-800" />
                        <div className="flex items-center gap-3">
                            <div className="text-right">
                                <p className="text-sm font-bold text-white leading-none">Admin User</p>
                                <p className="text-xs text-slate-500">System Operator</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
                                <User className="w-5 h-5 text-slate-400" />
                            </div>
                        </div>
                    </div>
                </header>

                {/* View Port */}
                <div className="flex-1 overflow-auto p-4 lg:p-8">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="h-full"
                        >
                            {activeTab === 'dashboard' && <Overview />}
                            {activeTab === 'products' && <Products />}
                            {activeTab === 'inventory' && <Inventory />}
                            {activeTab === 'reports' && <Reports />}
                        </motion.div>
                    </AnimatePresence>
                </div>
                {/* Chibi Character Button */}
                {onEnterBilling && (
                    <button
                        onClick={onEnterBilling}
                        className="fixed bottom-4 right-4 lg:bottom-8 lg:right-8 group z-40 flex flex-col items-center gap-2 animate-bounce hover:animate-none"
                    >
                        <div className="bg-slate-900 border border-slate-700 text-white text-xs font-bold px-3 py-1.5 rounded-2xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            Kembali ke Billing!
                        </div>
                        <div className="w-24 h-24 lg:w-40 lg:h-40 flex items-center justify-center overflow-visible transform group-hover:scale-110 transition-transform">
                            <img src="https://files.catbox.moe/05etsk.gif" alt="Billing Chibi" className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]" />
                        </div>
                    </button>
                )}
            </main>
        </div>
    );
};

const Overview = () => (
    <div className="space-y-8">
        <div className="flex items-end justify-between">
            <div>
                <h2 className="text-3xl font-bold text-white mb-2">System Overview</h2>
                <p className="text-slate-400">Welcome back, Operator. Here's what's happening today.</p>
            </div>
            <div className="flex gap-2 bg-slate-900 p-1 rounded-lg border border-slate-800">
                <button className="px-4 py-2 text-xs font-bold bg-slate-800 text-white rounded-md shadow-sm">Daily</button>
                <button className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-white">Weekly</button>
                <button className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-white">Monthly</button>
            </div>
        </div>

        {/* Ads/Promo Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-rose-500/20 via-purple-500/20 to-cyan-500/20 border border-slate-800 p-8 flex items-center justify-between">
            <div className="relative z-10 max-w-xl">
                <span className="inline-block px-3 py-1 bg-rose-500 text-white text-xs font-black uppercase tracking-widest rounded-full mb-4">Hot Promo</span>
                <h3 className="text-3xl font-black text-white mb-2">Paket Begadang Mabar!</h3>
                <p className="text-slate-300 mb-6">Nasi Goreng Spesial + Es Teh Manis + Snack cuma Rp 25.000. Tingkatkan penjualan saat tengah malam!</p>
                <button className="px-6 py-3 bg-white text-slate-900 font-bold rounded-xl hover:bg-slate-200 transition-colors">
                    Buat Promo Baru
                </button>
            </div>
            <div className="absolute right-0 top-0 bottom-0 w-1/2 md:w-1/3 opacity-40 pointer-events-none bg-[url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center [mask-image:linear-gradient(to_left,black,transparent)]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-3xl bg-slate-900/50 border border-slate-800 hover:border-cyan-500/30 transition-colors">
                <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                        <TrendingUp className="w-6 h-6 text-cyan-500" />
                    </div>
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full">+12%</span>
                </div>
                <p className="text-sm text-slate-400 font-bold mb-1">Penjualan Hari Ini</p>
                <h3 className="text-2xl font-black text-white">Rp 1.250.000</h3>
            </div>

            <div className="p-6 rounded-3xl bg-slate-900/50 border border-slate-800 hover:border-yellow-500/30 transition-colors">
                <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center">
                        <ShoppingCart className="w-6 h-6 text-yellow-500" />
                    </div>
                    <span className="text-xs font-bold text-slate-500 bg-slate-800 px-2 py-1 rounded-full">Hari Ini</span>
                </div>
                <p className="text-sm text-slate-400 font-bold mb-1">Pesanan Makanan</p>
                <h3 className="text-2xl font-black text-white">48 Order</h3>
            </div>

            <div className="p-6 rounded-3xl bg-slate-900/50 border border-slate-800 hover:border-rose-500/30 transition-colors">
                <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center">
                        <AlertTriangle className="w-6 h-6 text-rose-500" />
                    </div>
                    <span className="text-xs font-bold text-rose-400 bg-rose-400/10 px-2 py-1 rounded-full">Perlu Restock</span>
                </div>
                <p className="text-sm text-slate-400 font-bold mb-1">Stok Menipis</p>
                <h3 className="text-2xl font-black text-white">12 Item</h3>
            </div>

            <div className="p-6 rounded-3xl bg-slate-900/50 border border-slate-800 hover:border-purple-500/30 transition-colors">
                <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center">
                        <Megaphone className="w-6 h-6 text-purple-500" />
                    </div>
                    <span className="text-xs font-bold text-purple-400 bg-purple-400/10 px-2 py-1 rounded-full">Aktif</span>
                </div>
                <p className="text-sm text-slate-400 font-bold mb-1">Promo Berjalan</p>
                <h3 className="text-2xl font-black text-white">3 Kampanye</h3>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 p-6 bg-slate-900/40 border border-slate-800 rounded-3xl">
                <h3 className="text-lg font-bold mb-6">Sales Performance</h3>
                <div className="h-[300px] w-full bg-slate-800/30 rounded-2xl flex items-center justify-center">
                    <p className="text-slate-500">Sales Chart Placeholder</p>
                </div>
            </div>
            <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-3xl">
                <h3 className="text-lg font-bold mb-6">Recent Activity</h3>
                <div className="space-y-4">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="flex items-center gap-4 hover:bg-slate-800/50 p-2 rounded-xl transition-colors">
                            <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center">
                                <ShoppingCart className="w-5 h-5 text-cyan-400" />
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-bold text-white">Pesanan Makanan #{i}42</p>
                                <p className="text-xs text-slate-500">2 mins ago</p>
                            </div>
                            <p className="font-bold text-sm text-emerald-400">+Rp 25.000</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
);
