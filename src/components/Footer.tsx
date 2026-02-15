"use client";

import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
    return (
        <footer className="bg-black border-t border-white/5 pt-24 pb-12 overflow-hidden relative">
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#137fec]/20 to-transparent"></div>

            <div className="max-w-7xl mx-auto px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
                    <div className="col-span-1">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-10 h-10 relative overflow-hidden rounded-lg shadow-lg shadow-blue-500/10 border border-white/10">
                                <Image src="/logo.png" alt="Logo" fill className="object-cover" />
                            </div>
                            <span className="text-xl font-black uppercase tracking-tighter italic text-white">Menho_X <span className="text-[#137fec]">Lab</span></span>
                        </div>
                        <p className="text-slate-500 text-[10px] leading-relaxed font-black uppercase tracking-[0.2em]">
                            Décodage des frontières médicales via la technologie de diagnostic neuronal de précision.
                        </p>
                    </div>

                    {[
                        { title: 'Laboratoire', links: [{ n: 'Statut du Système', h: '#' }, { n: 'Protocoles Chiffrés', h: '#' }, { n: 'Recherche IA', h: '/pricing' }] },
                        { title: 'Patients', links: [{ n: 'Portail Sécurisé', h: '/patient' }, { n: 'FAQ Médicale', h: '#' }, { n: 'Éthique & Données', h: '#' }] },
                        { title: 'Support', links: [{ n: 'Centre d\'Aide', h: '#' }, { n: 'Contact', h: '/contact' }, { n: 'Statut API', h: '#' }] }
                    ].map((col, i) => (
                        <div key={i}>
                            <h4 className="font-black uppercase tracking-[0.3em] text-[10px] text-[#137fec] mb-8">{col.title}</h4>
                            <ul className="space-y-4 text-[10px] font-black uppercase tracking-widest text-slate-400">
                                {col.links.map((link, j) => (
                                    <li key={j}>
                                        <Link className="hover:text-white transition-colors" href={link.h}>{link.n}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[9px] font-black uppercase tracking-[0.3em] text-slate-600">
                    <p>© {new Date().getFullYear()} Menho_X Lab // Réseau Global de Diagnostic</p>
                    <div className="flex gap-10">
                        <a className="text-[#137fec] hover:text-white transition-colors flex items-center gap-2" href="https://www.youtube.com/@Menho_XLab" target="_blank" rel="noopener noreferrer">
                            <span className="material-icons text-sm">play_circle</span>
                            YouTube
                        </a>
                        <Link className="hover:text-white transition-colors" href="#">Confidentialité</Link>
                        <Link className="hover:text-white transition-colors" href="#">Sécurité</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
