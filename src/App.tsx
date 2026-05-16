import React, { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { BillingDashboard } from './components/BillingDashboard';
import { seedDatabase } from './db';

const App: React.FC = () => {
    const [view, setView] = useState<'dashboard' | 'billing'>('dashboard');

    useEffect(() => {
        seedDatabase();
    }, []);

    return (
        <div className="w-full min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-cyan-500/30 overflow-x-hidden">
            {view === 'dashboard' && (
                <Dashboard 
                    onExit={() => alert("Anda sudah berada di menu utama POS.")} 
                    onEnterBilling={() => setView('billing')}
                />
            )}

            {view === 'billing' && (
                <BillingDashboard 
                    onExit={() => setView('dashboard')} 
                    onEnterFood={() => setView('dashboard')}
                />
            )}
        </div>
    );
};

export default App;