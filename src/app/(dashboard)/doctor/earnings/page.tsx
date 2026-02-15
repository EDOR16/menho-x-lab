"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs, orderBy, limit } from 'firebase/firestore';

export default function DoctorEarnings() {
    const { logout, user } = useAuth();
    const [stats, setStats] = useState({
        total: 12450.00,
        weekly: 4280.00,
        patients: 124,
        pending: 1850.00
    });

    const doctorName = user?.displayName || "Spécialiste";
    const doctorFirstName = doctorName.split(' ')[0];

    return (
        <div className="bg-black text-white min-h-screen font-display flex flex-col relative overflow-hidden">
            <div className="absolute inset-0 medical-grid opacity-10 pointer-events-none"></div>

            <div className="flex h-screen overflow-hidden relative z-10">
                {/* Sidebar */}
                <aside className="w-72 bg-[#050505] border-r border-white/10 flex flex-col">
                    <div className="p-6">
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="w-10 h-10 relative overflow-hidden rounded-lg shadow-lg shadow-blue-500/10">
                                <img src="/logo.png" alt="Logo" className="w-full h-full object-cover" />
                            </div>
                            <h1 className="text-xl font-black italic tracking-tighter text-white">Menho_X <span className="text-[#137fec]">Lab</span></h1>
                        </Link>
                    </div>

                    <nav className="flex-1 px-4 space-y-3 mt-8">
                        <Link className="flex items-center gap-4 px-4 py-4 text-slate-500 hover:text-white transition-all font-black text-[10px] uppercase tracking-wider" href="/doctor">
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
                        <Link className="flex items-center gap-4 px-4 py-4 bg-[#137fec] text-white rounded-2xl font-black text-[10px] uppercase tracking-wider shadow-lg shadow-blue-500/20" href="/doctor/earnings">
                            <span className="material-icons text-lg">payments</span>
                            Flux de Revenus
                        </Link>
                    </nav>

                    <div className="p-4 mt-auto">
                        <button onClick={logout} className="flex items-center gap-3 px-6 py-4 text-slate-500 hover:text-red-500 transition-colors w-full group">
                            <span className="material-icons text-sm">logout</span>
                            <span className="font-black text-[10px] uppercase tracking-widest">DÉCONNEXION</span>
                        </button>
                    </div>
                </aside>

                <main className="flex-1 overflow-y-auto p-12 custom-scrollbar">
                    <header className="flex items-center justify-between mb-16">
                        <div>
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#137fec]/10 text-[#137fec] text-[9px] font-black rounded-full border border-[#137fec]/20 mb-6">
                                <span className="material-icons text-xs">payments</span>
                                FINANCIAL HUB
                            </div>
                            <h1 className="text-5xl font-black text-white italic tracking-tighter uppercase mb-2">Revenus & Versements</h1>
                            <p className="text-slate-500 font-bold text-sm tracking-widest italic">Analyse de la performance économique de votre cabinet</p>
                        </div>
                        <div className="bg-[#0a0a0a] border border-[#137fec]/30 p-8 rounded-[2rem] shadow-2xl shadow-blue-500/10">
                            <p className="text-[9px] font-black text-[#137fec] uppercase tracking-[0.3em] mb-1">Disponible pour Retrait</p>
                            <p className="text-4xl font-black text-white italic tracking-tighter">${stats.total.toLocaleString()}</p>
                        </div>
                    </header>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
                        {[
                            { label: 'Revenu Hebdomadaire', val: `$${stats.weekly.toLocaleString()}`, change: '+18% vs semaine dernière', icon: 'trending_up', color: 'text-emerald-500' },
                            { label: 'Consultations IA', val: stats.patients, change: 'Top 5% du Réseau', icon: 'groups', color: 'text-[#137fec]' },
                            { label: 'Versement en Attente', val: `$${stats.pending.toLocaleString()}`, change: 'Prévu pour ce vendredi', icon: 'schedule', color: 'text-purple-500' }
                        ].map((stat, i) => (
                            <div key={i} className="bg-[#0a0a0a] border border-white/10 p-10 rounded-[2.5rem] hover:border-[#137fec]/50 transition-all shadow-2xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-12 -mt-12 blur-2xl group-hover:bg-[#137fec]/10 transition-all"></div>
                                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-8 border border-white/5">
                                    <span className={`material-icons ${stat.color}`}>{stat.icon}</span>
                                </div>
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mb-2">{stat.label}</p>
                                <p className="text-4xl font-black text-white italic tracking-tighter mb-4">{stat.val}</p>
                                <p className={`text-[9px] font-black uppercase tracking-widest ${stat.color}`}>{stat.change}</p>
                            </div>
                        ))}
                    </div>

                    <div className="bg-[#050505] border border-white/10 rounded-[3rem] overflow-hidden shadow-3xl">
                        <div className="p-10 border-b border-white/5 flex justify-between items-center bg-white/5">
                            <h3 className="text-[12px] font-black flex items-center gap-4 italic uppercase tracking-[0.2em]">
                                <span className="material-icons text-[#137fec]">receipt_long</span>
                                Historique des Transactions
                            </h3>
                            <button className="text-[9px] font-black text-slate-500 hover:text-white transition-colors uppercase tracking-[0.3em]">Exporter PDF</button>
                        </div>

                        <div className="p-20 flex flex-col items-center justify-center text-center">
                            <div className="w-24 h-24 bg-[#137fec]/10 rounded-[2rem] flex items-center justify-center mb-10 border border-[#137fec]/20 animate-pulse">
                                <span className="material-icons text-4xl text-[#137fec]">cloud_sync</span>
                            </div>
                            <h4 className="text-xl font-black text-white italic uppercase tracking-tighter mb-4">Synchronisation du Registre</h4>
                            <p className="text-slate-500 font-bold text-xs max-w-sm leading-relaxed tracking-widest uppercase">
                                Votre livre de comptes est sécurisé et synchronisé en temps réel avec le Neural Core de Menho_X.
                            </p>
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
