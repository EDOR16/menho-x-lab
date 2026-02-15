"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function DoctorPatients() {
    const { logout, user } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');

    const patients = [
        { id: "PX-9920", name: "Sarah Jenkins", age: 42, type: "Scanner IRM", urgency: "Normal", status: "En Analyse", lastScan: "il y a 2h" },
        { id: "PX-8812", name: "Michael Ross", age: 35, type: "CT Thoracique", urgency: "Urgent", status: "En Attente", lastScan: "il y a 15m" },
        { id: "PX-7721", name: "Elena Rodriguez", age: 29, type: "Radio Trauma", urgency: "Critique", status: "Prêt", lastScan: "À l'instant" },
    ];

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
                        <Link className="flex items-center gap-4 px-4 py-4 bg-[#137fec] text-white rounded-2xl font-black text-[10px] uppercase tracking-wider shadow-lg shadow-blue-500/20" href="/doctor/patients">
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
                                <span className="material-icons text-xs">manage_accounts</span>
                                PATIENT REGISTRY
                            </div>
                            <h1 className="text-5xl font-black text-white italic tracking-tighter uppercase mb-2">Requêtes Patients</h1>
                            <p className="text-slate-500 font-bold text-sm tracking-widest italic">Gestion des dossiers et des scans entrants</p>
                        </div>
                        <button className="bg-[#137fec] text-white px-8 py-5 rounded-2xl flex items-center gap-4 transition-all font-black text-[11px] uppercase tracking-widest hover:scale-105 active:scale-95 shadow-2xl shadow-blue-500/30">
                            <span className="material-icons text-lg">person_add</span>
                            Nouvel Identifiant
                        </button>
                    </header>

                    {/* Search & Filter */}
                    <div className="mb-10">
                        <div className="relative group max-w-xl">
                            <span className="material-icons absolute left-6 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-[#137fec]">search</span>
                            <input
                                className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl pl-16 pr-6 py-5 focus:outline-none focus:border-[#137fec]/50 font-black text-[10px] tracking-widest uppercase transition-all text-white placeholder:text-slate-800"
                                placeholder="RECHERCHER NOM / ID PATIENT / TYPE DE SCAN"
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="bg-[#0a0a0a] border border-white/10 rounded-[3rem] overflow-hidden shadow-3xl">
                        <table className="w-full text-left">
                            <thead className="bg-white/5 border-b border-white/5">
                                <tr>
                                    <th className="p-8 text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Patient & Identifiant</th>
                                    <th className="p-8 text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Type d'Imagerie</th>
                                    <th className="p-8 text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Niveau d'Urgence</th>
                                    <th className="p-8 text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Statut</th>
                                    <th className="p-8 text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {patients.map((p) => (
                                    <tr key={p.id} className="hover:bg-white/5 transition-colors group">
                                        <td className="p-8">
                                            <div className="flex items-center gap-5">
                                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#137fec] to-blue-800 flex items-center justify-center font-black text-white shadow-lg shadow-blue-500/10">{p.name.charAt(0)}</div>
                                                <div>
                                                    <p className="font-black text-sm text-white italic tracking-tighter uppercase">{p.name}</p>
                                                    <p className="text-[10px] text-[#137fec] font-black mt-1">ID: {p.id} • {p.age} Ans</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-8">
                                            <div className="flex flex-col">
                                                <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{p.type}</span>
                                                <span className="text-[9px] text-slate-600 font-bold uppercase mt-1">{p.lastScan}</span>
                                            </div>
                                        </td>
                                        <td className="p-8">
                                            <span className={`px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-[0.2em] border ${p.urgency === 'Critique' ? 'bg-red-500/10 border-red-500/30 text-red-500 animate-pulse' :
                                                    p.urgency === 'Urgent' ? 'bg-orange-500/10 border-orange-500/30 text-orange-500' :
                                                        'bg-emerald-500/10 border-emerald-500/30 text-emerald-500'
                                                }`}>
                                                {p.urgency}
                                            </span>
                                        </td>
                                        <td className="p-8">
                                            <div className="flex items-center gap-3">
                                                <span className="w-2 h-2 rounded-full bg-[#137fec] animate-pulse"></span>
                                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{p.status}</span>
                                            </div>
                                        </td>
                                        <td className="p-8">
                                            <Link href="/radiology">
                                                <button className="bg-white/5 border border-white/10 px-6 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-[#137fec] hover:text-white transition-all shadow-lg">Analyser</button>
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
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
