"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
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

    useEffect(() => {
        const fetchReports = async () => {
            try {
                // Pour la démo, on récupère les dernières analyses validées sur la plateforme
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
        <div className="bg-[#0a0e12] text-slate-100 min-h-screen flex font-display transition-colors">
            {/* Sidebar Navigation */}
            <aside className="w-64 border-r border-white/5 flex flex-col fixed h-full bg-[#101922] z-50">
                <div className="p-6 flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#137fec] rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
                        <span className="material-icons text-white">biotech</span>
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white uppercase tracking-tighter">Menho_X <span className="text-[#137fec]">Lab</span></span>
                </div>

                <nav className="flex-1 px-4 py-4 space-y-2">
                    <Link className="flex items-center gap-3 px-4 py-3 bg-[#137fec]/10 text-[#137fec] rounded-xl font-bold border border-[#137fec]/20" href="/patient">
                        <span className="material-icons">dashboard</span>
                        Medical Center
                    </Link>
                    <Link className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-white/5 rounded-xl transition-all" href="/radiology">
                        <span className="material-icons">psychology</span>
                        Self Analysis
                    </Link>
                    <Link className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-white/5 rounded-xl transition-all" href="/patient/profile">
                        <span className="material-icons">account_circle</span>
                        My Records
                    </Link>
                </nav>

                <div className="p-4 mt-auto">
                    <button onClick={logout} className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-red-500 transition-colors w-full border-t border-white/5 pt-6 group">
                        <span className="material-icons group-hover:translate-x-1 transition-transform">logout</span>
                        <span className="font-black text-[10px] uppercase tracking-widest">Terminate Session</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="ml-64 flex-1 p-8 md:p-12 relative overflow-y-auto">
                <div className="absolute inset-0 medical-grid opacity-5 pointer-events-none"></div>

                <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12 relative z-10">
                    <div>
                        <h1 className="text-4xl font-black text-white uppercase tracking-tighter italic">Welcome Back, <span className="text-[#137fec]">{userFirstName}</span></h1>
                        <p className="text-slate-500 font-bold text-[10px] uppercase tracking-[0.4em] mt-2">Personal Health Node // Active Status</p>
                    </div>

                    <div className="flex items-center gap-4 bg-[#1a242f] p-3 pr-6 rounded-3xl border border-white/5 shadow-2xl">
                        <div className="w-12 h-12 bg-gradient-to-br from-[#137fec] to-blue-700 rounded-2xl flex items-center justify-center font-black text-white text-xl shadow-lg shadow-blue-500/20">{userFirstName[0]}</div>
                        <div className="text-left">
                            <p className="text-xs font-black text-white uppercase tracking-widest">{userName}</p>
                            <div className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                                <p className="text-[9px] font-bold text-emerald-500 uppercase tracking-[0.2em]">Verified Patient</p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Stats */}
                <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 relative z-10">
                    <div className="bg-[#1a242f] p-8 rounded-[2.5rem] border border-white/5 shadow-xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full -mr-12 -mt-12 blur-2xl group-hover:bg-blue-500/10 transition-all"></div>
                        <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] mb-2 font-display">Neural Reports</p>
                        <p className="text-3xl font-black text-white">{reports.length}</p>
                    </div>
                    <div className="bg-[#1a242f] p-8 rounded-[2.5rem] border border-white/5 shadow-xl group">
                        <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] mb-2">Last Scan</p>
                        <p className="text-xl font-bold text-[#137fec]">{reports[0] ? reports[0].timestamp?.toDate().toLocaleDateString() : 'None'}</p>
                    </div>
                    <div className="bg-[#137fec] p-8 rounded-[2.5rem] text-white shadow-2xl flex items-center justify-between shadow-blue-500/20 group hover:scale-[1.02] transition-transform">
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-[0.3em] mb-1 opacity-80">Protection</p>
                            <p className="text-xl font-black uppercase tracking-tighter italic">End-to-End Encrypted</p>
                        </div>
                        <span className="material-icons text-4xl opacity-50">security</span>
                    </div>
                </section>

                {/* Reports Section */}
                <section className="relative z-10">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-xl font-black text-white uppercase tracking-widest italic flex items-center gap-3">
                            <span className="material-icons text-[#137fec]">assignment_turned_in</span>
                            Recent Medical Results
                        </h2>
                    </div>

                    {loading ? (
                        <div className="space-y-4">
                            {[1, 2].map(i => (
                                <div key={i} className="h-24 bg-white/5 rounded-[2rem] animate-pulse"></div>
                            ))}
                        </div>
                    ) : reports.length === 0 ? (
                        <div className="bg-white/5 border border-dashed border-white/10 rounded-[3rem] p-16 text-center">
                            <span className="material-icons text-5xl text-slate-700 mb-4 font-display">folder_shared</span>
                            <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px]">No laboratory results found yet.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {reports.map((report) => (
                                <div key={report.id} className="group bg-[#1a242f] border border-white/5 p-6 rounded-[2.5rem] hover:border-[#137fec]/40 transition-all flex flex-col md:flex-row items-center gap-6 shadow-xl">
                                    <div className="w-20 h-20 bg-black rounded-3xl overflow-hidden flex-shrink-0 border border-white/10">
                                        <img src={report.imageUrl || "/MRI_ Proof of a brain in my skull.jpg"} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" alt="Scan" />
                                    </div>
                                    <div className="flex-1 text-center md:text-left">
                                        <p className="text-[9px] font-black text-[#137fec] uppercase tracking-widest mb-1">Diagnostic Report by {report.doctorName}</p>
                                        <h3 className="text-lg font-bold text-white mb-2 line-clamp-1">{report.report}</h3>
                                        <div className="flex flex-wrap justify-center md:justify-start gap-4">
                                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
                                                <span className="material-icons text-[12px]">calendar_today</span>
                                                {report.timestamp?.toDate()?.toLocaleDateString()}
                                            </span>
                                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
                                                <span className="material-icons text-[12px]">visibility</span>
                                                Plane: {report.view}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <button onClick={() => window.print()} className="px-6 py-3 bg-white/5 border border-white/10 rounded-2xl text-[9px] font-black uppercase tracking-widest text-white hover:bg-[#137fec] hover:border-[#137fec] transition-all flex items-center gap-2">
                                            <span className="material-icons text-sm">download</span>
                                            PDF
                                        </button>
                                        <Link href="/radiology" className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-[#137fec] transition-all group-hover:border-[#137fec]">
                                            <span className="material-icons text-slate-400 group-hover:text-white transition-colors">open_in_new</span>
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </main>

            <style jsx global>{`
                .medical-grid {
                    background-size: 30px 30px;
                    background-image: linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px);
                }
            `}</style>
        </div>
    );
}
