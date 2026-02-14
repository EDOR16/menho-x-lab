"use client";

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function DoctorEarnings() {
    const { logout } = useAuth();

    return (
        <div className="bg-background-dark text-slate-100 min-h-screen flex">
            {/* Sidebar Navigation */}
            <aside className="w-64 border-r border-primary/10 flex flex-col fixed h-full bg-[#101922] z-50">
                <div className="p-6 flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                        <span className="material-icons text-white">biotech</span>
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white uppercase tracking-tighter">Menho_X <span className="text-primary">Lab</span></span>
                </div>

                <nav className="flex-1 px-4 py-4 space-y-2">
                    <Link className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-white/5 rounded-xl transition-all" href="/doctor">
                        <span className="material-icons">dashboard</span>
                        Dashboard
                    </Link>
                    <Link className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-white/5 rounded-xl transition-all" href="/doctor/patients">
                        <span className="material-icons">person_search</span>
                        Patient Requests
                    </Link>
                    <Link className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-white/5 rounded-xl transition-all" href="/radiology">
                        <span className="material-icons">psychology</span>
                        AI Analysis Lab
                    </Link>
                    <Link className="flex items-center gap-3 px-4 py-3 bg-primary/10 text-primary rounded-xl font-bold" href="/doctor/earnings">
                        <span className="material-icons">payments</span>
                        Earnings
                    </Link>
                </nav>

                <div className="p-4 mt-auto">
                    <button onClick={logout} className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-red-500 transition-colors w-full">
                        <span className="material-icons">logout</span>
                        <span className="font-bold text-xs uppercase tracking-widest">Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="ml-64 flex-1 p-8 ai-grid">
                <header className="flex items-center justify-between mb-10">
                    <div>
                        <h1 className="text-4xl font-black text-white uppercase tracking-tight">Revenue & Payouts</h1>
                        <p className="text-slate-500 font-medium">Track your clinical performance and workspace earnings</p>
                    </div>
                    <div className="px-6 py-3 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-500 font-black text-[10px] uppercase tracking-widest">Available: $12,450.00</div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
                    <div className="bg-[#1a242f]/80 backdrop-blur-xl border border-white/5 rounded-3xl p-8 shadow-xl">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Weekly Revenue</p>
                        <h3 className="text-3xl font-black text-white">$4,280.00</h3>
                        <p className="text-xs text-emerald-500 mt-2 font-bold">+18% from last week</p>
                    </div>
                    <div className="bg-[#1a242f]/80 backdrop-blur-xl border border-white/5 rounded-3xl p-8 shadow-xl">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Patients Served</p>
                        <h3 className="text-3xl font-black text-white">124</h3>
                        <p className="text-xs text-primary mt-2 font-bold">Top 5% in Network</p>
                    </div>
                    <div className="bg-[#1a242f]/80 backdrop-blur-xl border border-white/5 rounded-3xl p-8 shadow-xl">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Pending Payout</p>
                        <h3 className="text-3xl font-black text-white">$1,850.00</h3>
                        <p className="text-xs text-slate-500 mt-2 font-bold">Next payout on Friday</p>
                    </div>
                </div>

                <div className="bg-[#1a242f]/80 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-10 shadow-2xl min-h-[300px] flex flex-col items-center justify-center text-center">
                    <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mb-6">
                        <span className="material-icons text-primary text-4xl">receipt_long</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2 uppercase tracking-tight">Transaction History</h3>
                    <p className="text-slate-400 max-w-sm mb-8 leading-relaxed font-medium">Your clinical transaction list is synchronized in real-time. Contact finance for custom reports.</p>
                </div>
            </main>
        </div>
    );
}
