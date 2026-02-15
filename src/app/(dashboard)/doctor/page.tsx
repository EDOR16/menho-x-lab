"use client";

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function DoctorDashboard() {
    const { logout, user } = useAuth();

    const doctorName = user?.displayName || "Spécialiste Médical";
    const doctorFirstName = doctorName.split(' ')[0];

    return (
        <div className="bg-black text-slate-100 min-h-screen font-display">
            <div className="flex h-screen overflow-hidden">
                {/* Sidebar */}
                <aside className="w-72 bg-[#050505] border-r border-white/10 flex flex-col transition-all">
                    <div className="p-6">
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="w-10 h-10 relative overflow-hidden rounded-lg shadow-lg shadow-blue-500/10 transition-transform group-hover:scale-110">
                                <img src="/logo.png" alt="Logo" className="w-full h-full object-cover" />
                            </div>
                            <h1 className="text-xl font-black italic tracking-tighter text-white">Menho_X <span className="text-[#137fec]">Lab</span></h1>
                        </Link>
                    </div>

                    <nav className="flex-1 px-4 space-y-3 mt-8">
                        <Link className="flex items-center gap-4 px-4 py-4 bg-[#137fec] text-white rounded-2xl font-black text-[10px] uppercase tracking-wider shadow-lg shadow-blue-500/20" href="/doctor">
                            <span className="material-icons text-lg">dashboard</span>
                            Centre de Commandement
                        </Link>
                        <Link className="flex items-center gap-4 px-4 py-4 text-slate-500 hover:text-white transition-all font-black text-[10px] uppercase tracking-wider" href="/doctor/patients">
                            <span className="material-icons text-lg">person_search</span>
                            Données Patients
                        </Link>
                        <Link className="flex items-center gap-4 px-4 py-4 text-slate-500 hover:text-white transition-all font-black text-[10px] uppercase tracking-wider" href="/radiology">
                            <span className="material-icons text-lg">psychology</span>
                            Analyse IA
                        </Link>
                        <Link className="flex items-center gap-4 px-4 py-4 text-slate-500 hover:text-white transition-all font-black text-[10px] uppercase tracking-wider" href="/doctor/subscription">
                            <span className="material-icons text-lg">star</span>
                            Abonnement Premium
                        </Link>
                        <Link className="flex items-center gap-4 px-4 py-4 text-slate-500 hover:text-white transition-all font-black text-[10px] uppercase tracking-wider" href="/doctor/earnings">
                            <span className="material-icons text-lg">payments</span>
                            Flux de Revenus
                        </Link>
                    </nav>

                    <div className="p-4 mt-auto">
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-[9px] font-black text-[#137fec] uppercase tracking-[0.2em]">Cœur Neuronal v4.2</span>
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                            </div>
                            <p className="text-[10px] text-slate-500 font-black uppercase">IA OPÉRATIONNELLE // LATENCE 24ms</p>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 flex flex-col overflow-hidden relative">
                    <div className="absolute inset-0 medical-grid opacity-10 pointer-events-none"></div>

                    {/* Top Header */}
                    <header className="h-24 bg-black/50 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-10 relative z-10">
                        <div className="flex-1 max-w-xl">
                            <div className="relative group">
                                <span className="material-icons absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-[#137fec] transition-colors">search</span>
                                <input className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl pl-12 pr-4 py-3 focus:outline-none focus:border-[#137fec]/50 font-black text-[10px] tracking-widest uppercase transition-all text-white placeholder:text-slate-600" placeholder="BASE SCANS / IDENTITÉS / PROTOCOLES" type="text" />
                            </div>
                        </div>
                        <div className="flex items-center gap-8">
                            <button className="relative p-2 text-slate-500 hover:text-[#137fec] transition-colors">
                                <span className="material-icons">notifications</span>
                                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-black"></span>
                            </button>
                            <div className="flex items-center gap-5 pl-8 border-l border-white/10">
                                <div className="text-right">
                                    <p className="text-xs font-black text-white italic tracking-tighter">{doctorName}</p>
                                    <p className="text-[9px] text-[#137fec] font-black tracking-[0.2em] uppercase">Spécialiste Autorisé</p>
                                </div>
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#137fec] to-blue-800 flex items-center justify-center font-black shadow-lg shadow-blue-500/20">{doctorFirstName[0]}</div>
                            </div>
                        </div>
                    </header>

                    {/* Scrollable Area */}
                    <div className="flex-1 overflow-y-auto p-12 custom-scrollbar relative z-10">
                        {/* Welcome Section */}
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-16">
                            <div className="space-y-4">
                                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#137fec]/10 text-[#137fec] text-[9px] font-black rounded-full border border-[#137fec]/20">
                                    <span className="material-icons text-xs">verified</span>
                                    SÉANCE CLINIQUE CHIFFRÉE
                                </div>
                                <h1 className="text-4xl font-black text-white italic tracking-tighter">Bonjour, {doctorFirstName}</h1>
                                <p className="text-slate-500 font-black text-[10px] tracking-[0.3em] uppercase">SYSTÈME PRÊT // 12 ACTIONS EN ATTENTE</p>
                            </div>
                            <div className="flex gap-4">
                                <button className="bg-[#137fec]/10 border border-[#137fec]/30 text-[#137fec] px-6 py-4 rounded-2xl flex items-center gap-3 hover:bg-[#137fec] hover:text-white transition-all font-black text-[10px] uppercase tracking-wider">
                                    <span className="material-icons text-sm">analytics</span>
                                    RAPPORT LOGS
                                </button>
                                <button className="bg-[#137fec] text-white px-8 py-4 rounded-2xl flex items-center gap-3 transition-all font-black text-[10px] uppercase tracking-widest hover:scale-105 active:scale-95 shadow-xl shadow-blue-500/20">
                                    <span className="material-icons text-sm">add</span>
                                    NOUVELLE SYNC
                                </button>
                            </div>
                        </div>

                        {/* Stats Overview */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
                            {[
                                { label: 'Scans en Attente', val: '04', icon: 'biotech', color: 'text-[#137fec]' },
                                { label: 'Sessions Actives', val: '12', icon: 'sync', color: 'text-emerald-500' },
                                { label: 'Revenu Clinique', val: '$14.2K', icon: 'payments', color: 'text-purple-500' },
                                { label: 'Indice de Confiance', val: '99%', icon: 'security', color: 'text-blue-400' }
                            ].map((stat, i) => (
                                <div key={i} className="bg-[#0a0a0a] border border-white/10 p-8 rounded-[2.5rem] hover:border-[#137fec]/50 transition-all group shadow-2xl">
                                    <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/5 group-hover:bg-[#137fec]/10 group-hover:border-[#137fec]/30 transition-all`}>
                                        <span className={`material-icons ${stat.color}`}>{stat.icon}</span>
                                    </div>
                                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.3em] mb-2">{stat.label}</p>
                                    <p className="text-3xl font-black text-white tracking-tighter">{stat.val}</p>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-12 gap-10">
                            {/* Main Dashboard Column */}
                            <div className="col-span-12 lg:col-span-8 space-y-10">
                                {/* Daily Schedule */}
                                <div className="bg-[#0a0a0a] border border-white/10 rounded-[3rem] overflow-hidden shadow-3xl">
                                    <div className="p-8 border-b border-white/5 flex justify-between items-center bg-white/5">
                                        <h3 className="text-[11px] font-black flex items-center gap-3 italic uppercase tracking-wider">
                                            <span className="material-icons text-[#137fec] text-sm">event_note</span>
                                            FLUX OPÉRATIONNEL
                                        </h3>
                                        <div className="flex items-center gap-4">
                                            <button className="w-8 h-8 rounded-lg bg-black border border-white/10 flex items-center justify-center hover:bg-[#137fec] transition-all">
                                                <span className="material-icons text-xs">chevron_left</span>
                                            </button>
                                            <span className="text-[9px] font-black tracking-widest">{new Date().toLocaleDateString('fr-FR')}</span>
                                            <button className="w-8 h-8 rounded-lg bg-black border border-white/10 flex items-center justify-center hover:bg-[#137fec] transition-all">
                                                <span className="material-icons text-xs">chevron_right</span>
                                            </button>
                                        </div>
                                    </div>

                                    <div className="divide-y divide-white/5">
                                        {[
                                            { time: '09h30', name: 'S. Jenkins', type: 'Scanner IRM', status: 'VÉRIFIÉ', urgent: false },
                                            { time: '11h00', name: 'E. Rodriguez', type: 'Urgence Cardio', status: 'URGENT', urgent: true },
                                            { time: '14h15', name: 'M. Ross', type: 'Pathologie Neuro', status: 'EN QUEUE', urgent: false }
                                        ].map((apt, i) => (
                                            <div key={i} className={`p-8 flex items-center group hover:bg-white/5 transition-all cursor-pointer ${apt.urgent ? 'bg-red-500/5' : ''}`}>
                                                <div className="w-24 border-r border-white/10 pr-6">
                                                    <p className={`text-lg font-black tracking-tighter ${apt.urgent ? 'text-red-500' : 'text-white'}`}>{apt.time}</p>
                                                    <p className="text-[9px] text-slate-500 font-black">UTC+1</p>
                                                </div>
                                                <div className="flex-1 px-8">
                                                    <p className="font-black text-xs text-white uppercase mb-1 tracking-widest">{apt.name}</p>
                                                    <p className="text-[10px] text-[#137fec] font-black tracking-widest uppercase">{apt.type}</p>
                                                </div>
                                                <div className="flex items-center gap-6">
                                                    <span className={`px-4 py-1 rounded-lg text-[9px] font-black border uppercase tracking-widest ${apt.urgent ? 'bg-red-500/20 border-red-500/30 text-red-500 animate-pulse' : 'bg-white/5 border-white/10 text-slate-500'}`}>
                                                        {apt.status}
                                                    </span>
                                                    <button className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-[#137fec] group-hover:bg-[#137fec] group-hover:text-white transition-all shadow-lg">
                                                        <span className="material-icons text-sm">arrow_forward</span>
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Right Sidebar Panel */}
                            <div className="col-span-12 lg:col-span-4 space-y-10">
                                {/* Profile Strength Meter */}
                                <div className="bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#137fec]/10 rounded-full -mr-16 -mt-16 blur-3xl transition-all group-hover:scale-150"></div>
                                    <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mb-8">Réputation du Nœud</h3>
                                    <div className="flex items-end gap-2 mb-4">
                                        <span className="text-5xl font-black text-white italic tracking-tighter">98%</span>
                                        <span className="text-[#137fec] text-[10px] font-black mb-2 uppercase italic tracking-widest">Rang Global</span>
                                    </div>
                                    <div className="h-2 w-full bg-white/5 rounded-full mb-10 overflow-hidden border border-white/5">
                                        <div className="h-full bg-gradient-to-r from-[#137fec] to-blue-400 shadow-[0_0_15px_rgba(19,127,236,0.5)]" style={{ width: '98%' }}></div>
                                    </div>
                                    <button className="w-full py-5 bg-[#137fec] text-white font-black text-[10px] uppercase tracking-widest rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-blue-500/20">
                                        OPTIMISER HUB
                                    </button>
                                </div>

                                {/* AI Quick Access */}
                                <Link href="/radiology" className="block bg-[#137fec] rounded-[2.5rem] p-10 relative overflow-hidden group shadow-2xl shadow-blue-500/40 hover:scale-[1.02] transition-all">
                                    <div className="relative z-10">
                                        <span className="material-icons text-white text-4xl mb-6">psychology</span>
                                        <h3 className="text-2xl font-black text-white italic tracking-tighter mb-4">Lancer Analyse IA</h3>
                                        <p className="text-white/80 text-[10px] font-black leading-relaxed tracking-widest uppercase">
                                            UPLOAD SCANS // DÉTECTION MULTI-SPÉCIALITÉS // SYNC URGENCE
                                        </p>
                                    </div>
                                    <span className="material-icons text-8xl absolute right-[-20px] bottom-[-20px] opacity-20 group-hover:rotate-12 transition-transform duration-700">biotech</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </main>
            </div>

            <style jsx global>{`
                .medical-grid {
                    background-size: 40px 40px;
                    background-image: radial-gradient(rgba(19,127,236,0.15) 1px, transparent 1px);
                }
                .custom-scrollbar::-webkit-scrollbar { width: 4px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(19,127,236,0.2); border-radius: 10px; }
            `}</style>
        </div>
    );
}
