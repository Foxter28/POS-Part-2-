import React, { useState, useEffect } from 'react';
import { db, type Transaction } from '../db';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';
import { Download, Calendar, Filter, ArrowUpRight } from 'lucide-react';
import { format } from 'date-fns';

export const Reports: React.FC = () => {
    const [transactions, setTransactions] = useState<Transaction[]>([]);

    useEffect(() => {
        loadTransactions();
    }, []);

    const loadTransactions = async () => {
        const all = await db.transactions.reverse().toArray();
        setTransactions(all);
    };

    // Mock chart data based on transactions
    const chartData = transactions.slice(0, 7).map(t => ({
        name: format(t.timestamp, 'HH:mm'),
        amount: t.total
    })).reverse();

    const totalRevenue = transactions.reduce((sum, t) => sum + t.total, 0);

    return (
        <div className="space-y-8 pb-12">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-white">Financial Reports</h2>
                    <p className="text-slate-400">Detailed overview of your business performance.</p>
                </div>
                <div className="flex gap-4">
                    <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-xl border border-slate-700 hover:bg-slate-700 transition-colors text-sm font-bold">
                        <Calendar className="w-4 h-4" />
                        Last 7 Days
                    </button>
                    <button className="flex items-center gap-2 px-6 py-2 bg-cyan-500 text-slate-950 rounded-xl font-bold hover:bg-cyan-400 transition-all text-sm">
                        <Download className="w-4 h-4" />
                        Export CSV
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <div className="p-8 bg-slate-900/40 border border-slate-800 rounded-3xl">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-lg font-bold">Sales Velocity</h3>
                            <div className="flex items-center gap-2 text-cyan-400 text-sm font-bold">
                                <ArrowUpRight className="w-4 h-4" />
                                <span>+24.5% vs last week</span>
                            </div>
                        </div>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                    <XAxis
                                        dataKey="name"
                                        stroke="#64748b"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                    />
                                    <YAxis
                                        stroke="#64748b"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                        tickFormatter={(value) => `Rp ${value / 1000}k`}
                                    />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                                        itemStyle={{ color: '#06b6d4' }}
                                    />
                                    <Bar dataKey="amount" fill="#06b6d4" radius={[6, 6, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="bg-slate-900/40 border border-slate-800 rounded-3xl overflow-hidden">
                        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
                            <h3 className="font-bold">Transaction History</h3>
                            <button className="text-sm text-cyan-400 hover:text-cyan-300 flex items-center gap-1">
                                <Filter className="w-4 h-4" />
                                Filter
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-slate-800/50 text-slate-400 text-xs uppercase tracking-widest font-bold">
                                    <tr>
                                        <th className="px-6 py-4">Transaction ID</th>
                                        <th className="px-6 py-4">Date & Time</th>
                                        <th className="px-6 py-4">Items</th>
                                        <th className="px-6 py-4">Method</th>
                                        <th className="px-6 py-4 text-right">Total</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800">
                                    {transactions.map((t) => (
                                        <tr key={t.id} className="hover:bg-slate-800/30 transition-colors">
                                            <td className="px-6 py-4 font-mono text-sm text-slate-400">#TX-{t.id?.toString().padStart(5, '0')}</td>
                                            <td className="px-6 py-4 text-sm">{format(t.timestamp, 'MMM dd, HH:mm')}</td>
                                            <td className="px-6 py-4 text-sm text-slate-400">{t.items.length} items</td>
                                            <td className="px-6 py-4">
                                                <span className="px-2 py-1 rounded-lg bg-slate-800 text-[10px] font-black uppercase tracking-widest">
                                                    {t.paymentMethod}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right font-bold text-white">Rp {t.total.toLocaleString()}</td>
                                        </tr>
                                    ))}
                                    {transactions.length === 0 && (
                                        <tr>
                                            <td colSpan={5} className="px-6 py-12 text-center text-slate-600">No transactions recorded yet.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="p-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-3xl text-slate-950">
                        <p className="text-sm font-bold uppercase tracking-widest opacity-70 mb-1">Total Revenue</p>
                        <h3 className="text-4xl font-black mb-6">Rp {totalRevenue.toLocaleString()}</h3>
                        <div className="flex items-center gap-2 text-sm font-bold bg-white/20 w-fit px-3 py-1 rounded-full">
                            <ArrowUpRight className="w-4 h-4" />
                            <span>12% growth</span>
                        </div>
                    </div>

                    <div className="p-8 bg-slate-900/40 border border-slate-800 rounded-3xl">
                        <h3 className="text-lg font-bold mb-6">Payment Methods</h3>
                        <div className="space-y-4">
                            <PaymentStat label="Cash" value="45%" color="bg-cyan-400" />
                            <PaymentStat label="Credit Card" value="30%" color="bg-blue-400" />
                            <PaymentStat label="QRIS" value="25%" color="bg-purple-400" />
                        </div>
                    </div>

                    <div className="p-8 bg-slate-900/40 border border-slate-800 rounded-3xl">
                        <h3 className="text-lg font-bold mb-4">Quick Insights</h3>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            Your busiest time today was <span className="text-white font-bold">14:20</span> with 12 transactions in 30 minutes.
                            <span className="text-cyan-400 font-bold block mt-2">Quantum Latte</span> remains your top selling item.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const PaymentStat = ({ label, value, color }: any) => (
    <div className="space-y-2">
        <div className="flex justify-between text-sm">
            <span className="text-slate-400 font-medium">{label}</span>
            <span className="text-white font-bold">{value}</span>
        </div>
        <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div className={`h-full ${color}`} style={{ width: value }} />
        </div>
    </div>
);
