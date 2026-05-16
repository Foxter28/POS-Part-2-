import React, { useState, useEffect } from 'react';
import {
    LayoutDashboard,
    Monitor,
    Users,
    Settings,
    LogOut,
    Bell,
    Search,
    User,
    Wifi,
    Plus,
    ShoppingCart,
    Trash2,
    Power,
    Play,
    Menu,
    X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { db, type PC, type Member } from '../db';

export interface BillingDashboardProps {
    onExit: () => void;
    onEnterFood: () => void;
}

export const BillingDashboard: React.FC<BillingDashboardProps> = ({ onExit, onEnterFood }) => {
    const [activeTab, setActiveTab] = useState<'overview' | 'pcs' | 'members'>('overview');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Data State
    const [pcs, setPcs] = useState<PC[]>([]);
    const [members, setMembers] = useState<Member[]>([]);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const allPcs = await db.pcs.toArray();
        const allMembers = await db.members.toArray();
        setPcs(allPcs);
        setMembers(allMembers);
    };

    const menuItems = [
        { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
        { id: 'pcs', icon: Monitor, label: 'Manajemen PC' },
        { id: 'members', icon: Users, label: 'Members VIP' },
        { id: 'food', icon: ShoppingCart, label: 'Pesan Makanan', action: onEnterFood },
    ];

    const activePcsCount = pcs.filter(pc => pc.status === 'in-use').length;

    return (
        <div className="flex h-screen bg-[#020617] text-slate-200 font-sans">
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
                            <Wifi className="text-slate-950 w-6 h-6" />
                        </div>
                        <span className="text-xl font-black tracking-tight text-white">NEON<span className="text-cyan-400">NET</span></span>
                    </div>
                    <button className="lg:hidden text-slate-400 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => {
                                if (item.action) {
                                    item.action();
                                } else {
                                    setActiveTab(item.id as any);
                                    setIsMobileMenuOpen(false);
                                }
                            }}
                            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 ${activeTab === item.id && !item.action
                                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-[inset_0_0_12px_rgba(6,182,212,0.1)]'
                                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                                }`}
                        >
                            <item.icon className="w-5 h-5" />
                            <span className="font-medium">{item.label}</span>
                            {activeTab === item.id && !item.action && (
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
                        <span className="font-medium">Kembali ke Utama</span>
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
                                placeholder="Cari user atau PC..."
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
                                <p className="text-sm font-bold text-white leading-none">Net Admin</p>
                                <p className="text-xs text-slate-500">System Operator</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
                                <User className="w-5 h-5 text-slate-400" />
                            </div>
                        </div>
                    </div>
                </header>

                {/* View Port */}
                <div className="flex-1 overflow-auto p-4 lg:p-8 relative">
                    {/* Background decoration */}
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="h-full relative z-10"
                        >
                            {activeTab === 'overview' && <Overview pcs={pcs} members={members} activePcsCount={activePcsCount} />}
                            {activeTab === 'pcs' && <PCView pcs={pcs} reload={loadData} />}
                            {activeTab === 'members' && <MembersView members={members} reload={loadData} />}
                        </motion.div>
                    </AnimatePresence>
                </div>
                {/* Chibi Character Button */}
                {onEnterFood && (
                    <button
                        onClick={onEnterFood}
                        className="fixed bottom-8 right-8 group z-50 flex flex-col items-center gap-2 animate-bounce hover:animate-none"
                    >
                        <div className="bg-slate-900 border border-slate-700 text-white text-xs font-bold px-3 py-1.5 rounded-2xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            Pesan Makanan!
                        </div>
                        <div className="w-24 h-24 lg:w-40 lg:h-40 flex items-center justify-center overflow-visible transform group-hover:scale-110 transition-transform">
                            <img src="https://files.catbox.moe/6826le.gif" alt="Food Chibi" className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]" />
                        </div>
                    </button>
                )}
            </main>
        </div>
    );
};

const Overview = ({ pcs, members, activePcsCount }: { pcs: PC[], members: Member[], activePcsCount: number }) => {
    const [ping, setPing] = useState<string>('Memeriksa...');
    const [pingStatus, setPingStatus] = useState<{ trend: string, danger: boolean }>({ trend: 'Mengukur', danger: false });

    useEffect(() => {
        let isMounted = true;
        const checkPing = async () => {
            try {
                const start = performance.now();
                // Melakukan request ringan ke server untuk mengukur latensi
                await fetch(window.location.origin + '/?ping=' + start, { method: 'HEAD', cache: 'no-store' });
                const end = performance.now();
                const latency = Math.round(end - start);

                if (!isMounted) return;

                setPing(`${latency}ms`);
                if (latency < 50) {
                    setPingStatus({ trend: 'Optimal', danger: false });
                } else if (latency < 150) {
                    setPingStatus({ trend: 'Stabil', danger: false });
                } else {
                    setPingStatus({ trend: 'Lambat', danger: true });
                }
            } catch (e) {
                if (!isMounted) return;
                setPing('Offline');
                setPingStatus({ trend: 'Terputus', danger: true });
            }
        };

        checkPing();
        const interval = setInterval(checkPing, 5000); // Perbarui setiap 5 detik

        return () => {
            isMounted = false;
            clearInterval(interval);
        };
    }, []);

    return (
        <div className="space-y-8">
            <div className="flex items-end justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-white mb-2">Billing Overview</h2>
                    <p className="text-slate-400">Peta Warnet interaktif. Pantau dan kelola ruangan secara visual.</p>
                </div>
                <div className="flex gap-2 bg-slate-900 p-1 rounded-lg border border-slate-800">
                    <button className="px-4 py-2 text-xs font-bold bg-slate-800 text-white rounded-md shadow-sm">Live Map</button>
                    <button className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-white">Stats</button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard label="PC Aktif" value={`${activePcsCount} / ${pcs.filter(p => p.status !== 'maintenance').length}`} trend="Sedang Digunakan" />
                <StatCard label="Member VIP" value={members.length.toString()} trend="Terdaftar" />
                <StatCard label="Total Billing Hari Ini" value="Rp 0" trend="Belum ada data" />
                <StatCard label="Network Ping" value={ping} trend={pingStatus.trend} danger={pingStatus.danger} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 p-6 bg-slate-900/40 border border-slate-800 rounded-3xl backdrop-blur-sm">
                    <PCMap pcs={pcs} />
                </div>
                <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-3xl backdrop-blur-sm">
                    <h3 className="text-lg font-bold mb-6">Aktivitas Terkini</h3>
                    <div className="space-y-4">
                        {pcs.filter(p => p.status === 'in-use').slice(0, 5).map((pc) => (
                            <div key={pc.id} className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                                    <Monitor className="w-5 h-5 text-cyan-400" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-bold">{pc.currentUser || 'Guest'}</p>
                                    <p className="text-xs text-slate-500">Sedang Bermain</p>
                                </div>
                                <p className="font-bold text-sm text-cyan-400">{pc.name}</p>
                            </div>
                        ))}
                        {pcs.filter(p => p.status === 'in-use').length === 0 && (
                            <div className="text-sm text-slate-500 text-center py-4">Belum ada PC yang digunakan saat ini.</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const PCMap = ({ pcs }: { pcs: PC[] }) => {
    const [mapView, setMapView] = useState<'General' | 'VIP'>('General');
    const displayPcs = pcs.filter(pc => pc.type === mapView);

    return (
        <div className="flex flex-col h-full">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold">Peta Ruangan</h3>
                <div className="flex gap-2 p-1 bg-slate-800/50 rounded-xl border border-slate-700/50">
                    <button
                        onClick={() => setMapView('General')}
                        className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${mapView === 'General' ? 'bg-cyan-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'}`}
                    >
                        PC Umum
                    </button>
                    <button
                        onClick={() => setMapView('VIP')}
                        className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${mapView === 'VIP' ? 'bg-yellow-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'}`}
                    >
                        Ruangan VIP
                    </button>
                </div>
            </div>

            <div className="flex-1 bg-slate-950/50 rounded-2xl border border-slate-800 p-8 flex items-center justify-center min-h-[400px] overflow-x-auto">
                <div className="min-w-[700px] lg:min-w-0 w-full flex justify-center">
                    <AnimatePresence mode="wait">
                        {mapView === 'General' ? (
                            <motion.div
                                key="general"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="grid grid-cols-5 gap-6 w-full max-w-4xl"
                            >
                                {displayPcs.map(pc => <PCNode key={pc.id} pc={pc} />)}
                                {displayPcs.length === 0 && <p className="col-span-5 text-center text-slate-500">Tidak ada data PC Umum.</p>}
                            </motion.div>
                        ) : (
                            <motion.div
                                key="vip"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="grid grid-cols-2 gap-12 w-full max-w-4xl"
                            >
                                {/* Grouping into tables (2 PCs per table) */}
                                {Array.from({ length: Math.ceil(displayPcs.length / 2) }).map((_, tableIndex) => {
                                    const tablePcs = displayPcs.slice(tableIndex * 2, tableIndex * 2 + 2);
                                    return (
                                        <div key={tableIndex} className="relative">
                                            {/* Meja */}
                                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[280px] h-24 bg-slate-800/40 border-2 border-slate-700/50 rounded-xl -z-10" />
                                            <div className="flex justify-center gap-8">
                                                {tablePcs.map(pc => <PCNode key={pc.id} pc={pc} isVip />)}
                                            </div>
                                            <div className="text-center mt-6 text-xs font-bold tracking-widest text-slate-500">MEJA {tableIndex + 1}</div>
                                        </div>
                                    );
                                })}
                                {displayPcs.length === 0 && <p className="col-span-2 text-center text-slate-500">Tidak ada data PC VIP.</p>}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            <div className="flex justify-center gap-8 mt-6">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]" />
                    <span className="text-xs text-slate-400 font-bold">Nonaktif / Rusak</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                    <span className="text-xs text-slate-400 font-bold">Siap Digunakan</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.5)]" />
                    <span className="text-xs text-slate-400 font-bold">Sedang Bermain</span>
                </div>
            </div>
        </div>
    );
}

const PCNode = ({ pc, isVip }: { pc: PC, isVip?: boolean }) => {
    let bgColor = '';
    let borderColor = '';
    let shadow = '';
    let iconColor = '';

    if (pc.status === 'maintenance') {
        bgColor = 'bg-rose-500/10';
        borderColor = 'border-rose-500/30';
        iconColor = 'text-rose-500';
    } else if (pc.status === 'in-use') {
        bgColor = isVip ? 'bg-yellow-500/20' : 'bg-cyan-500/20';
        borderColor = isVip ? 'border-yellow-500' : 'border-cyan-500';
        shadow = isVip ? 'shadow-[0_0_15px_rgba(234,179,8,0.3)]' : 'shadow-[0_0_15px_rgba(6,182,212,0.3)]';
        iconColor = isVip ? 'text-yellow-400' : 'text-cyan-400';
    } else {
        bgColor = 'bg-emerald-500/10';
        borderColor = 'border-emerald-500/50';
        iconColor = 'text-emerald-500';
    }

    return (
        <div className={`flex flex-col items-center group cursor-pointer`}>
            <div className={`relative w-16 h-16 rounded-xl border-2 flex items-center justify-center transition-all duration-300 ${bgColor} ${borderColor} ${shadow} group-hover:scale-105`}>
                <Monitor className={`w-8 h-8 ${iconColor}`} />
                {pc.status === 'in-use' && (
                    <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center">
                        <User className={`w-3 h-3 ${iconColor}`} />
                    </div>
                )}
            </div>
            <div className="mt-3 text-center">
                <p className="text-xs font-bold text-white">{pc.name}</p>
                <p className={`text-[10px] uppercase font-bold tracking-wider ${pc.status === 'maintenance' ? 'text-rose-500' :
                    pc.status === 'in-use' ? iconColor : 'text-emerald-500'
                    }`}>
                    {pc.status === 'in-use' ? pc.currentUser || 'GUEST' :
                        pc.status === 'maintenance' ? 'OFFLINE' : 'READY'}
                </p>
            </div>
        </div>
    )
}

const StatCard = ({ label, value, trend, danger }: any) => (
    <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-3xl hover:border-cyan-500/20 transition-colors group backdrop-blur-sm">
        <p className="text-sm text-slate-500 mb-2 uppercase tracking-widest font-bold">{label}</p>
        <div className="flex items-end justify-between">
            <h3 className="text-2xl font-black text-white">{value}</h3>
            <span className={`text-xs font-bold px-2 py-1 rounded-lg ${danger ? 'bg-rose-500/10 text-rose-500' : 'bg-cyan-500/10 text-cyan-400'}`}>
                {trend}
            </span>
        </div>
    </div>
);

const PCView = ({ pcs, reload }: { pcs: PC[], reload: () => void }) => {
    const [showAdd, setShowAdd] = useState(false);
    const [newPc, setNewPc] = useState<Partial<PC>>({ name: '', status: 'available', type: 'General' });
    const [filterType, setFilterType] = useState<'General' | 'VIP'>('General');

    const displayPcs = pcs.filter(pc => pc.type === filterType);

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newPc.name) return;
        await db.pcs.add(newPc as PC);
        setNewPc({ name: '', status: 'available', type: 'General' });
        setShowAdd(false);
        reload();
    };

    const handleDelete = async (id: number) => {
        if (confirm('Hapus PC ini?')) {
            await db.pcs.delete(id);
            reload();
        }
    };

    const handleToggleMaintenance = async (pc: PC) => {
        const nextStatus = pc.status === 'maintenance' ? 'available' : 'maintenance';
        await db.pcs.put({ ...pc, status: nextStatus, currentUser: '' });
        reload();
    };

    const handleToggleSession = async (pc: PC) => {
        if (pc.status === 'maintenance') return;
        const nextStatus = pc.status === 'available' ? 'in-use' : 'available';
        const currentUser = nextStatus === 'in-use' ? 'Guest' : '';
        await db.pcs.put({ ...pc, status: nextStatus, currentUser });
        reload();
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h2 className="text-3xl font-bold text-white">Manajemen PC</h2>

                <div className="flex items-center gap-4">
                    <div className="flex p-1 bg-slate-900 border border-slate-800 rounded-xl">
                        <button
                            onClick={() => setFilterType('General')}
                            className={`px-4 py-2 text-sm font-bold rounded-lg transition-all ${filterType === 'General' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400'}`}
                        >
                            Umum
                        </button>
                        <button
                            onClick={() => setFilterType('VIP')}
                            className={`px-4 py-2 text-sm font-bold rounded-lg transition-all ${filterType === 'VIP' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400'}`}
                        >
                            VIP
                        </button>
                    </div>
                    <button
                        onClick={() => setShowAdd(true)}
                        className="flex items-center gap-2 px-6 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl transition-all"
                    >
                        <Plus className="w-5 h-5" />
                        Tambah
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {displayPcs.map(pc => (
                    <div key={pc.id} className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 hover:border-cyan-500/30 transition-colors relative group backdrop-blur-sm flex items-center justify-between">

                        <div className="flex items-center gap-4">
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${pc.status === 'maintenance' ? 'bg-rose-500/10 text-rose-500' :
                                pc.status === 'in-use' ? 'bg-cyan-500/20 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.2)]' :
                                    'bg-emerald-500/10 text-emerald-500'
                                }`}>
                                <Monitor className="w-7 h-7" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-white flex items-center gap-2">
                                    {pc.name}
                                    {pc.type === 'VIP' && <span className="px-2 py-0.5 rounded text-[10px] bg-yellow-500/20 text-yellow-500">VIP</span>}
                                </h3>
                                <p className={`text-xs font-bold ${pc.status === 'maintenance' ? 'text-rose-500' :
                                    pc.status === 'in-use' ? 'text-cyan-400' : 'text-emerald-500'
                                    }`}>
                                    {pc.status === 'maintenance' ? 'Nonaktif' :
                                        pc.status === 'in-use' ? `User: ${pc.currentUser}` : 'Bisa digunakan'}
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <button
                                onClick={() => handleToggleMaintenance(pc)}
                                className={`flex items-center justify-center p-2 rounded-xl transition-colors ${pc.status === 'maintenance' ? 'bg-rose-500/20 text-rose-500 hover:bg-rose-500/30' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                                    }`}
                                title={pc.status === 'maintenance' ? "Setel menjadi Aktif" : "Setel menjadi Nonaktif"}
                            >
                                <Power className="w-5 h-5" />
                            </button>

                            <button
                                onClick={() => handleToggleSession(pc)}
                                disabled={pc.status === 'maintenance'}
                                className={`flex items-center justify-center p-2 rounded-xl transition-colors disabled:opacity-30 disabled:cursor-not-allowed ${pc.status === 'in-use' ? 'bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30' : 'bg-emerald-500/20 text-emerald-500 hover:bg-emerald-500/30'
                                    }`}
                                title={pc.status === 'in-use' ? "Akhiri Sesi" : "Mulai Sesi"}
                            >
                                {pc.status === 'in-use' ? <Monitor className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                            </button>

                            <button onClick={() => handleDelete(pc.id!)} className="absolute top-2 right-2 p-1.5 text-slate-500 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all bg-slate-900 rounded-lg">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))}
                {displayPcs.length === 0 && (
                    <div className="col-span-full py-12 text-center text-slate-500 border border-slate-800 border-dashed rounded-3xl">
                        Belum ada PC yang didaftarkan di kategori ini.
                    </div>
                )}
            </div>

            {showAdd && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 w-full max-w-md">
                        <h3 className="text-2xl font-bold mb-6">Tambah PC Baru</h3>
                        <form onSubmit={handleAdd} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Nama PC</label>
                                <input
                                    type="text"
                                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 focus:outline-none focus:border-cyan-500"
                                    value={newPc.name}
                                    onChange={e => setNewPc({ ...newPc, name: e.target.value })}
                                    required
                                    placeholder="Contoh: PC-01"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Tipe PC</label>
                                <select
                                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 focus:outline-none focus:border-cyan-500 text-white"
                                    value={newPc.type}
                                    onChange={e => setNewPc({ ...newPc, type: e.target.value as any })}
                                >
                                    <option value="General">PC Umum</option>
                                    <option value="VIP">PC VIP</option>
                                </select>
                            </div>
                            <div className="flex gap-4 pt-4">
                                <button type="button" onClick={() => setShowAdd(false)} className="flex-1 px-6 py-3 bg-slate-800 text-white font-bold rounded-xl">Batal</button>
                                <button type="submit" className="flex-1 px-6 py-3 bg-cyan-500 text-slate-950 font-bold rounded-xl">Tambah</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

const MembersView = ({ members, reload }: { members: Member[], reload: () => void }) => {
    const [showAdd, setShowAdd] = useState(false);
    const [newMember, setNewMember] = useState<Partial<Member>>({ name: '', tier: 'VIP', timeBalance: 0 });

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMember.name) return;
        await db.members.add(newMember as Member);
        setNewMember({ name: '', tier: 'VIP', timeBalance: 0 });
        setShowAdd(false);
        reload();
    };

    const handleDelete = async (id: number) => {
        if (confirm('Hapus member ini?')) {
            await db.members.delete(id);
            reload();
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold text-white">Members VIP</h2>
                <button
                    onClick={() => setShowAdd(true)}
                    className="flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl transition-all"
                >
                    <Plus className="w-5 h-5" />
                    Tambah Member
                </button>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 rounded-3xl overflow-x-auto backdrop-blur-sm">
                <table className="w-full text-left min-w-[600px]">
                    <thead className="bg-slate-800/50 text-slate-400 text-xs uppercase tracking-widest font-bold">
                        <tr>
                            <th className="px-6 py-4">Nama</th>
                            <th className="px-6 py-4">Tier</th>
                            <th className="px-6 py-4">Saldo Waktu</th>
                            <th className="px-6 py-4 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                        {members.map(member => (
                            <tr key={member.id} className="hover:bg-slate-800/30 transition-colors">
                                <td className="px-6 py-4 font-bold text-white flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center">
                                        <User className="w-4 h-4 text-cyan-400" />
                                    </div>
                                    {member.name}
                                </td>
                                <td className="px-6 py-4">
                                    <span className="px-2 py-1 rounded bg-yellow-500/10 text-yellow-500 text-xs font-bold">{member.tier}</span>
                                </td>
                                <td className="px-6 py-4 text-slate-400">{member.timeBalance} Jam</td>
                                <td className="px-6 py-4 text-right">
                                    <button onClick={() => handleDelete(member.id!)} className="p-2 text-slate-400 hover:text-rose-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                                </td>
                            </tr>
                        ))}
                        {members.length === 0 && (
                            <tr><td colSpan={4} className="px-6 py-12 text-center text-slate-500">Belum ada member VIP yang didaftarkan.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

            {showAdd && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 w-full max-w-md">
                        <h3 className="text-2xl font-bold mb-6">Tambah Member VIP</h3>
                        <form onSubmit={handleAdd} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Nama Member</label>
                                <input
                                    type="text"
                                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 focus:outline-none focus:border-cyan-500"
                                    value={newMember.name}
                                    onChange={e => setNewMember({ ...newMember, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Saldo Waktu Awal (Jam)</label>
                                <input
                                    type="number"
                                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 focus:outline-none focus:border-cyan-500"
                                    value={newMember.timeBalance}
                                    onChange={e => setNewMember({ ...newMember, timeBalance: Number(e.target.value) })}
                                />
                            </div>
                            <div className="flex gap-4 pt-4">
                                <button type="button" onClick={() => setShowAdd(false)} className="flex-1 px-6 py-3 bg-slate-800 text-white font-bold rounded-xl">Batal</button>
                                <button type="submit" className="flex-1 px-6 py-3 bg-cyan-500 text-slate-950 font-bold rounded-xl">Tambah</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};
