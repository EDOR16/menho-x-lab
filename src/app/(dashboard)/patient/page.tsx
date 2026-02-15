"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { collection, query, orderBy, getDocs, limit } from 'firebase/firestore';

interface MedicalReport {
    id: string;
    doctorName: string;
    report: string;
    confidence: string;
    view: string;
    imageUrl?: string;
    timestamp: any;
}

export default function PatientDashboard() {
    const { logout, user } = useAuth();
    const [reports, setReports] = useState<MedicalReport[]>([]);
    const [loading, setLoading] = useState(true);

    const userName = user?.displayName || "Patient Member";
    const userFirstName = userName.split(' ')[0];

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return "Bonjour et Bienvenue";
        if (hour < 18) return "Bon après-midi";
        return "Bonsoir";
    };

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const q = query(
                    collection(db, "analyses"),
                    orderBy("timestamp", "desc"),
                    limit(5)
                );
                const querySnapshot = await getDocs(q);
                const data = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                })) as MedicalReport[];
                setReports(data);
            } catch (error) {
                console.error("Error fetching reports:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchReports();
    }, []);

    return (
        <div className="bg-black text-white min-h-screen flex font-display overflow-hidden">
            {/* Sidebar Navigation */}
            <aside className="w-64 border-r border-white/10 flex flex-col fixed h-full bg-[#050505] z-50">
                <div className="p-8">
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 relative overflow-hidden rounded-lg shadow-lg shadow-blue-500/10 transition-transform group-hover:scale-110">
                            <Image src="/logo.png" alt="Logo" fill className="object-cover" />
                        </div>
                        <h1 className="text-xl font-black italic tracking-tighter text-white">Menho_X <span className="text-[#137fec]">Lab</span></h1>
                    </Link>
                </div>

                <nav className="flex-1 px-4 py-8 space-y-4">
                    <Link className="flex items-center gap-4 px-4 py-4 bg-[#137fec] text-white rounded-2xl font-black text-[10px] shadow-lg shadow-blue-500/20" href="/patient">
                        <span className="material-icons">dashboard</span>
                        Centre Médical
                    </Link>
                    <Link className="flex items-center gap-4 px-4 py-4 text-slate-500 hover:text-white transition-all font-black text-[10px]" href="/radiology">
                        <span className="material-icons">science</span>
                        Accès Lab IA
                    </Link>
                    <Link className="flex items-center gap-4 px-4 py-4 text-slate-500 hover:text-white transition-all font-black text-[10px]" href="/patient/profile">
                        <span className="material-icons">account_circle</span>
                        Identité Médicale
                    </Link>
                </nav>

                <div className="p-6 mt-auto">
                    <button onClick={logout} className="flex items-center gap-4 px-4 py-4 text-red-500 hover:bg-red-500/10 rounded-2xl transition-all w-full font-black text-[10px]">
                        <span className="material-icons">logout</span>
                        Terminate Session
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="ml-64 flex-1 p-10 md:p-16 relative overflow-y-auto h-screen custom-scrollbar">
                <div className="absolute inset-0 medical-grid opacity-10 pointer-events-none"></div>

                <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10 mb-20 relative z-10">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 text-emerald-400 text-[9px] font-black rounded-full border border-emerald-500/20 mb-6 uppercase">
                            <span className="material-icons text-xs">verified_user</span>
                            ACCÈS PATIENT SÉCURISÉ
                        </div>
                        <h1 className="text-5xl font-black text-white italic tracking-tighter mb-2 leading-none uppercase">
                            {getGreeting()}, <span className="text-[#137fec]">{userFirstName}</span>
                        </h1>
                        <p className="text-slate-500 font-black text-[10px] tracking-[0.4em]">IDENTITÉ NŒUD // {new Date().toLocaleDateString('fr-FR')} // UTC+1</p>
                    </div>

                    <div className="flex items-center gap-6 bg-[#0a0a0a] p-5 pr-10 rounded-[2.5rem] border border-white/10 shadow-3xl backdrop-blur-md">
                        <div className="w-16 h-16 bg-gradient-to-br from-[#137fec] to-blue-800 rounded-2xl flex items-center justify-center font-black text-white text-3xl shadow-xl shadow-blue-500/20 border border-white/10">{userFirstName[0]}</div>
                        <div className="text-left">
                            <p className="text-xs font-black text-white italic tracking-tight">{userName}</p>
                            <p className="text-[9px] font-black text-[#137fec] tracking-[0.2em] uppercase">Statut : ID Unifié</p>
                        </div>
                    </div>
                </header>

                {/* Metrics & Vitals */}
                <section className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-20 relative z-10">
                    <div className="bg-[#0a0a0a] p-10 rounded-[3rem] border border-white/10 shadow-3xl group hover:border-[#137fec]/50 transition-all">
                        <p className="text-slate-500 text-[10px] font-black tracking-[0.4em] mb-6 uppercase">Rythme Cardiaque</p>
                        <div className="flex items-baseline gap-2">
                            <p className="text-5xl font-black text-[#137fec] tracking-tighter">72</p>
                            <p className="text-[10px] font-black text-slate-600 uppercase">BPM</p>
                        </div>
                    </div>
                    <div className="bg-[#0a0a0a] p-10 rounded-[3rem] border border-white/10 shadow-3xl group hover:border-emerald-500/50 transition-all">
                        <p className="text-slate-500 text-[10px] font-black tracking-[0.4em] mb-6 uppercase">Tension Artér. (SYS)</p>
                        <div className="flex items-baseline gap-2">
                            <p className="text-5xl font-black text-emerald-500 tracking-tighter">120</p>
                            <p className="text-[10px] font-black text-slate-600 uppercase">mmHg</p>
                        </div>
                    </div>
                    <div className="bg-[#0a0a0a] p-10 rounded-[3rem] border border-white/10 shadow-3xl group hover:border-orange-500/50 transition-all">
                        <p className="text-slate-500 text-[10px] font-black tracking-[0.4em] mb-6 uppercase">Saturation O2</p>
                        <div className="flex items-baseline gap-2">
                            <p className="text-5xl font-black text-orange-500 tracking-tighter">98</p>
                            <p className="text-[10px] font-black text-slate-600 uppercase">% SpO2</p>
                        </div>
                    </div>
                    <div className="bg-[#137fec] p-10 rounded-[3rem] text-white shadow-2xl shadow-blue-500/40 relative overflow-hidden group hover:scale-[1.02] transition-transform">
                        <div className="relative z-10">
                            <p className="text-[10px] font-black tracking-[0.4em] mb-6 opacity-80 uppercase">Archive Cloud</p>
                            <p className="text-4xl font-black italic tracking-tighter leading-tight">{reports.length} SCANS</p>
                        </div>
                        <span className="material-icons text-7xl absolute right-[-10px] bottom-[-10px] opacity-20 group-hover:rotate-12 transition-transform duration-700">inventory_2</span>
                    </div>
                </section>

                {/* Results List */}
                <section className="relative z-10">
                    <h2 className="text-3xl font-black text-white italic mb-12 border-b border-white/10 pb-8 tracking-tighter uppercase">Diagnostics IA Récents</h2>

                    {loading ? (
                        <div className="grid grid-cols-1 gap-8">
                            {[1, 2].map(i => <div key={i} className="h-40 bg-[#0a0a0a] rounded-[3rem] border border-white/10 animate-pulse"></div>)}
                        </div>
                    ) : reports.length === 0 ? (
                        <div className="bg-[#0a0a0a] border-2 border-dashed border-white/10 rounded-[4rem] p-24 text-center">
                            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8">
                                <span className="material-icons text-4xl text-slate-800">lock_history</span>
                            </div>
                            <p className="text-slate-500 font-black text-[10px] tracking-[0.4em] uppercase">Aucun rapport clinique détecté dans le flux sécurisé.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-8">
                            {reports.map((report) => (
                                <div key={report.id} className="group bg-[#0a0a0a] border border-white/10 p-10 rounded-[4rem] hover:border-[#137fec] transition-all flex flex-col md:flex-row items-center gap-12 shadow-3xl relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#137fec]/5 rounded-full -mr-32 -mt-32 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

                                    <div className="w-32 h-32 bg-black rounded-[2.5rem] overflow-hidden flex-shrink-0 border border-white/10 shadow-2xl relative z-10 group-hover:scale-105 transition-transform duration-500">
                                        <img src={report.imageUrl || "/MRI_ Proof of a brain in my skull.jpg"} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-700" alt="Scan" />
                                    </div>

                                    <div className="flex-1 text-center md:text-left relative z-10">
                                        <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-6">
                                            <span className="px-4 py-1.5 bg-[#137fec]/10 text-[#137fec] text-[9px] font-black rounded-lg border border-[#137fec]/20 italic">VÉRIFIÉ PAR AI-CORE</span>
                                            <span className="px-4 py-1.5 bg-white/5 text-slate-500 text-[9px] font-black rounded-lg border border-white/10 uppercase tracking-widest">VUE {report.view}</span>
                                        </div>
                                        <h3 className="text-2xl font-black text-white mb-4 italic tracking-tight leading-tight group-hover:text-[#137fec] transition-colors">"{report.report.length > 100 ? report.report.substring(0, 100) + "..." : report.report}"</h3>
                                        <p className="text-[10px] font-black text-slate-500 tracking-[0.2em] mb-1 uppercase">SPÉCIALISTE : {report.doctorName.toUpperCase()}</p>
                                        <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">{report.timestamp?.toDate()?.toLocaleDateString('fr-FR')} // SYNC CLOUD</p>
                                    </div>

                                    <div className="flex gap-4 relative z-10">
                                        <button onClick={() => window.print()} className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-all text-slate-600 shadow-lg">
                                            <span className="material-icons">download</span>
                                        </button>
                                        <Link href="/radiology" className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-[#137fec] hover:text-white transition-all text-slate-600 shadow-lg">
                                            <span className="material-icons">open_in_new</span>
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
                <div className="h-20"></div>
            </main>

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
