"use client";

import Link from 'next/link';
import Image from 'next/image';

const SERVICES = [
    {
        title: "Analyse radiologique de l'IA",
        description: "Téléchargez des analyses IRM, CT et rayons X pour une analyse préliminaire instantanée et de haute précision via notre moteur Neural Core.",
        icon: "psychology",
        color: "text-[#137fec]",
        link: "/radiology"
    },
    {
        title: "Consultations Spécialistes",
        description: "Connectez-vous avec des cardiologues, des nutritionnistes et des psychologues par appel vidéo sécurisé grâce à notre réseau global.",
        icon: "video_call",
        color: "text-emerald-500",
        link: "/register"
    },
    {
        title: "Surveillance de la santé",
        description: "Suivez vos signes vitaux et vos antécédents médicaux dans un tableau de bord sécurisé, accessible et synchronisé en temps réel.",
        icon: "fact_check",
        color: "text-purple-500",
        link: "/patient"
    }
];

export default function ServicesPage() {
    return (
        <div className="bg-black text-white min-h-screen font-display flex flex-col relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 medical-grid opacity-10 pointer-events-none"></div>
            <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#137fec]/10 rounded-full blur-[120px] pointer-events-none"></div>

            {/* Navigation (Simplified for context) */}
            <nav className="relative z-50 w-full border-b border-white/5 bg-black/80 backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-8 h-24 flex justify-between items-center">
                    <Link href="/" className="flex items-center gap-3">
                        <div className="w-10 h-10 relative overflow-hidden rounded-lg shadow-lg shadow-blue-500/10">
                            <img src="/logo.png" alt="Logo" className="w-full h-full object-cover" />
                        </div>
                        <span className="text-xl font-black italic tracking-tighter decoration-[#137fec] uppercase">Menho_X <span className="text-[#137fec]">Lab</span></span>
                    </Link>
                    <div className="flex gap-8">
                        <Link href="/login" className="text-[10px] font-black uppercase tracking-widest hover:text-[#137fec] transition-colors">Portail</Link>
                        <Link href="/register" className="px-6 py-2.5 bg-[#137fec] text-white rounded-xl font-black text-[9px] uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-blue-500/20">S'inscrire</Link>
                    </div>
                </div>
            </nav>

            <main className="flex-1 relative z-10 p-12 lg:p-24 max-w-7xl mx-auto w-full">
                <header className="mb-24 text-center md:text-left">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#137fec]/10 text-[#137fec] text-[9px] font-black rounded-full border border-[#137fec]/20 mb-8 uppercase tracking-widest">
                        <span className="material-icons text-xs">settings_suggest</span>
                        Nos Services
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter uppercase mb-8 leading-none">
                        Solutions de santé <br />
                        <span className="text-[#137fec] drop-shadow-[0_0_20px_rgba(19,127,236,0.3)]">Alimentées par l'IA</span>
                    </h1>
                    <p className="text-slate-500 font-bold text-lg tracking-widest max-w-3xl uppercase">
                        Des solutions de santé complètes alimentées par une IA avancée et des professionnels de la santé de premier plan.
                    </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {SERVICES.map((service, i) => (
                        <div key={i} className="bg-[#0a0a0a] border border-white/10 rounded-[3.5rem] p-12 flex flex-col relative overflow-hidden group hover:border-[#137fec]/50 transition-all duration-500 hover:scale-[1.02] shadow-2xl">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-[#137fec]/10 transition-all"></div>

                            <div className="w-20 h-20 rounded-[2rem] bg-white/5 flex items-center justify-center mb-10 border border-white/5 group-hover:bg-[#137fec]/10 group-hover:border-[#137fec]/30 transition-all">
                                <span className={`material-icons text-4xl ${service.color}`}>{service.icon}</span>
                            </div>

                            <h3 className="text-2xl font-black text-white italic mb-6 uppercase tracking-tighter leading-tight group-hover:text-[#137fec] transition-colors">
                                {service.title}
                            </h3>

                            <p className="text-slate-500 font-bold text-xs leading-relaxed tracking-widest uppercase flex-1">
                                {service.description}
                            </p>

                            <Link href={service.link} className="mt-12 inline-flex items-center gap-4 text-[#137fec] font-black text-[10px] uppercase tracking-[.3em] group/link">
                                Explorer l'outil
                                <span className="material-icons text-sm group-link-hover:translate-x-2 transition-transform">arrow_forward</span>
                            </Link>
                        </div>
                    ))}
                </div>

                {/* Performance Banner */}
                <div className="mt-24 p-12 bg-white/5 border border-white/10 rounded-[4rem] flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#137fec]/5 to-transparent pointer-events-none"></div>
                    <div className="relative z-10 flex items-center gap-8">
                        <div className="w-20 h-20 bg-[#137fec] rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-blue-500/40">
                            <span className="material-icons text-3xl text-white">verified</span>
                        </div>
                        <div>
                            <h4 className="text-2xl font-black text-white italic tracking-tighter uppercase mb-2">Technologie Neural Core v4</h4>
                            <p className="text-[10px] text-slate-500 font-black uppercase tracking-[.2em]">Précision de diagnostic certifiée à 99% sur les clichés DICOM</p>
                        </div>
                    </div>
                    <button className="relative z-10 px-10 py-5 bg-white text-black rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-[#137fec] hover:text-white transition-all shadow-xl">
                        Démarrer l'Analyse
                    </button>
                </div>
            </main>

            <style jsx global>{`
                .medical-grid {
                    background-size: 40px 40px;
                    background-image: radial-gradient(rgba(19,127,236,0.15) 1px, transparent 1px);
                }
            `}</style>
        </div>
    );
}
