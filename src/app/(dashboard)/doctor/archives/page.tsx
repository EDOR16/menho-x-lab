"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { collection, query, where, orderBy, getDocs } from 'firebase/firestore';

interface Analysis {
    id: string;
    doctorName: string;
    report: string;
    confidence: string;
    view: string;
    imageUrl?: string;
    patientId: string;
    timestamp: any;
}

export default function DoctorArchivesPage() {
    const { user } = useAuth();
    const [analyses, setAnalyses] = useState<Analysis[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalyses = async () => {
            if (!user) return;
            try {
                const q = query(
                    collection(db, "analyses"),
                    where("userId", "==", user.uid),
                    orderBy("timestamp", "desc")
                );
                const querySnapshot = await getDocs(q);
                const data = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                })) as Analysis[];
                setAnalyses(data);
            } catch (error) {
                console.error("Error fetching archives:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchAnalyses();
    }, [user]);

    return (
        <div className="min-h-screen bg-[#0a0e12] text-slate-100 p-8 md:p-12">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <Link href="/doctor" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-white/10 transition-all">
                                <span className="material-icons text-slate-400">arrow_back</span>
                            </Link>
                            <h1 className="text-3xl font-black uppercase tracking-tighter italic">Clinical <span className="text-[#137fec]">Archives</span></h1>
                        </div>
                        <p className="text-slate-500 font-bold text-[10px] uppercase tracking-[0.4em] ml-14">Historical Diagnostic Intelligence Database</p>
                    </div>
                    <div className="flex items-center gap-4 bg-[#1a242f] p-4 rounded-3xl border border-white/5 shadow-2xl">
                        <div className="w-12 h-12 bg-[#137fec]/20 rounded-2xl flex items-center justify-center">
                            <span className="material-icons text-[#137fec]">inventory_2</span>
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none mb-1">Total Records</p>
                            <p className="text-xl font-black text-white">{analyses.length}</p>
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="h-[400px] bg-[#1a242f]/50 rounded-[2.5rem] border border-white/5 animate-pulse"></div>
                        ))}
                    </div>
                ) : analyses.length === 0 ? (
                    <div className="bg-[#1a242f]/30 border-2 border-dashed border-white/5 rounded-[3rem] p-20 text-center">
                        <span className="material-icons text-6xl text-slate-700 mb-6">folder_open</span>
                        <h2 className="text-xl font-bold text-slate-400 uppercase tracking-widest mb-2">No Archives Found</h2>
                        <p className="text-slate-600 text-sm mb-8">You haven't saved any diagnostic reports to the cloud yet.</p>
                        <Link href="/radiology" className="px-8 py-4 bg-[#137fec] text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] hover:scale-105 active:scale-95 transition-all">Open Radiology Lab</Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {analyses.map((analysis) => (
                            <div key={analysis.id} className="group bg-[#1a242f] border border-white/5 rounded-[2.5rem] overflow-hidden hover:border-[#137fec]/40 transition-all hover:shadow-2xl hover:shadow-[#137fec]/5">
                                {/* Preview Image */}
                                <div className="aspect-square bg-black relative overflow-hidden flex items-center justify-center">
                                    <img
                                        src={analysis.imageUrl || "/MRI_ Proof of a brain in my skull.jpg"}
                                        className="w-full h-full object-contain opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                                        alt="Scan"
                                    />
                                    <div className="absolute top-4 left-4 px-3 py-1.5 bg-black/60 backdrop-blur-md rounded-xl text-[8px] font-black uppercase tracking-widest text-emerald-400 border border-emerald-500/30">
                                        {analysis.confidence}% Match
                                    </div>
                                    <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-[#137fec] rounded-xl text-[8px] font-black uppercase tracking-widest text-white shadow-lg">
                                        View: {analysis.view}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-8">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="space-y-1">
                                            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Patient ID</p>
                                            <p className="text-sm font-bold text-white uppercase">{analysis.patientId}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Date</p>
                                            <p className="text-sm font-bold text-slate-400">
                                                {analysis.timestamp?.toDate().toLocaleDateString() || "Recent"}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="bg-white/5 rounded-2xl p-5 mb-6 border border-white/5">
                                        <p className="text-[9px] font-black text-[#137fec] uppercase tracking-widest mb-3 italic">Clinical Extract</p>
                                        <p className="text-xs text-slate-400 leading-relaxed italic line-clamp-3">
                                            "{analysis.report}"
                                        </p>
                                    </div>

                                    <button onClick={() => window.print()} className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-[9px] font-black uppercase tracking-[0.2em] text-white hover:bg-[#137fec] hover:border-[#137fec] transition-all flex items-center justify-center gap-2">
                                        <span className="material-icons text-sm">print</span>
                                        Print Report
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <style jsx global>{`
                .medical-grid {
                    background-size: 30px 30px;
                    background-image: linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px);
                }
            `}</style>
        </div>
    );
}
