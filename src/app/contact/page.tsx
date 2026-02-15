"use client";

import Link from 'next/link';
import Image from 'next/image';

export default function ContactPage() {
    return (
        <div className="bg-black text-white min-h-screen font-display uppercase tracking-widest relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 medical-grid opacity-10 pointer-events-none"></div>

            {/* Navigation */}
            <nav className="relative z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-3">
                        <div className="w-10 h-10 relative overflow-hidden rounded-lg">
                            <Image src="/logo.png" alt="Logo" fill className="object-cover" />
                        </div>
                        <span className="text-xl font-black italic tracking-tighter">Menho_X <span className="text-[#137fec]">Lab</span></span>
                    </Link>
                    <Link href="/" className="text-[10px] font-black hover:text-[#137fec] transition-colors">Retour à la Base</Link>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-8 py-24 lg:py-32 relative z-10">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    {/* Information Side */}
                    <div>
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#137fec]/20 text-[#137fec] text-[9px] font-black rounded-full border border-[#137fec]/30 mb-8 uppercase">
                            <span className="material-icons text-xs">headset_mic</span>
                            Centre de Commandement Direct
                        </div>
                        <h1 className="text-6xl lg:text-7xl font-black italic leading-none mb-10 tracking-tighter uppercase">Contactez <span className="text-[#137fec]">Menho_X</span></h1>
                        <p className="text-slate-500 text-xs font-bold leading-relaxed mb-16 max-w-md tracking-wider">
                            Connectez-vous directement avec l'administration de Menho_X Lab pour des demandes médicales, un support technique ou des partenariats stratégiques.
                        </p>

                        <div className="space-y-12">
                            <div className="flex items-center gap-6 group">
                                <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-[2rem] flex items-center justify-center group-hover:bg-[#137fec] transition-all duration-500 group-hover:scale-110 shadow-lg shadow-blue-500/5">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-[#137fec] group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-[9px] font-black text-slate-500 mb-1 tracking-[0.3em]">Courrier Électronique</p>
                                    <a href="mailto:edorhonore02@gmail.com" className="text-xl font-black hover:text-[#137fec] transition-colors lowercase tracking-normal">edorhonore02@gmail.com</a>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 group">
                                <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-[2rem] flex items-center justify-center group-hover:bg-[#25D366] transition-all duration-500 group-hover:scale-110 shadow-lg shadow-emerald-500/5">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-[#25D366] group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-[9px] font-black text-slate-500 mb-1 tracking-[0.3em]">Ligne Directe / WhatsApp</p>
                                    <a href="https://wa.me/22893944001" target="_blank" className="text-xl font-black hover:text-emerald-500 transition-colors">+228 93 94 40 01</a>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 group">
                                <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-[2rem] flex items-center justify-center group-hover:bg-[#FF0000] transition-all duration-500 group-hover:scale-110 shadow-lg shadow-red-500/5">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-[#FF0000] group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.377.505 9.377.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-[9px] font-black text-slate-500 mb-1 tracking-[0.3em]">Réseau Officiel</p>
                                    <a href="https://www.youtube.com/@Menho_XLab" target="_blank" className="text-xl font-black hover:text-red-600 transition-colors italic">@Menho_XLab</a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="bg-[#0a0a0a] border border-white/10 p-12 lg:p-16 rounded-[4rem] shadow-3xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#137fec]/5 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-[#137fec]/10 transition-all duration-700"></div>
                        <h2 className="text-2xl font-black italic mb-12 tracking-tighter uppercase">Terminal de <span className="text-[#137fec]">Transmission</span></h2>

                        <form className="space-y-8 relative z-10">
                            <div className="space-y-3">
                                <label className="text-[9px] font-black text-slate-500 tracking-[0.3em]">Nom d'Identité</label>
                                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-[10px] font-black outline-none focus:border-[#137fec] transition-all uppercase placeholder:text-slate-800" placeholder="VOTRE NOM COMPLET" />
                            </div>
                            <div className="space-y-3">
                                <label className="text-[9px] font-black text-slate-500 tracking-[0.3em]">Email Sécurisé</label>
                                <input type="email" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-[10px] font-black outline-none focus:border-[#137fec] transition-all uppercase placeholder:text-slate-800" placeholder="VOTRE@EMAIL.COM" />
                            </div>
                            <div className="space-y-3">
                                <label className="text-[9px] font-black text-slate-500 tracking-[0.3em]">Message Payload</label>
                                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-[10px] font-black outline-none focus:border-[#137fec] transition-all resize-none uppercase placeholder:text-slate-800" placeholder="DÉCRIVEZ VOTRE REQUÊTE..."></textarea>
                            </div>
                            <button className="w-full py-6 bg-[#137fec] text-white rounded-[1.5rem] font-black text-[11px] tracking-[0.4em] shadow-2xl shadow-blue-500/30 hover:bg-white hover:text-black transition-all active:scale-95 uppercase">
                                Envoyer la Transmission
                            </button>
                        </form>
                    </div>
                </div>
            </main>

            <footer className="border-t border-white/5 py-16 relative z-10">
                <p className="text-center text-[10px] font-black text-slate-700 tracking-[0.4em] uppercase">Menho_X Command Center // Support Global Node</p>
            </footer>

            <style jsx global>{`
                .medical-grid {
                    background-size: 40px 40px;
                    background-image: radial-gradient(rgba(19,127,236,0.15) 1px, transparent 1px);
                }
            `}</style>
        </div>
    );
}
