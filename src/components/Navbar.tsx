"use client";

import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-black/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-6 sm:px-8">
                <div className="flex justify-between h-20 items-center">
                    <div className="flex items-center gap-2">
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="w-10 h-10 relative overflow-hidden rounded-lg shadow-[0_0_20px_rgba(19,127,236,0.2)] group-hover:scale-110 transition-transform duration-300 border border-white/10">
                                <Image
                                    src="/logo.png"
                                    alt="Menho_X Logo"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <span className="text-xl font-black tracking-tighter uppercase italic text-white">
                                Menho_X <span className="text-[#137fec]">Lab</span>
                            </span>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center space-x-10">
                        <Link className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-[#137fec] transition-colors" href="/about">À Propos</Link>
                        <Link className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-[#137fec] transition-colors" href="/services">Services</Link>
                        <Link className="text-[10px] font-black uppercase tracking-[0.2em] text-[#137fec] hover:text-white transition-colors" href="/radiology">Lab IA</Link>
                    </div>

                    <div className="flex items-center gap-6">
                        <Link href="/login" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-colors">Connexion</Link>
                        <Link href="/register" className="px-6 py-3 bg-[#137fec] text-white rounded-xl font-black text-[9px] uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all shadow-lg shadow-blue-500/20">
                            S'inscrire
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
