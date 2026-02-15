"use client";

import Link from 'next/link';

export default function AboutPage() {
    return (
        <div className="bg-black text-white min-h-screen font-display flex flex-col relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 medical-grid opacity-10 pointer-events-none"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-[#137fec]/10 rounded-full blur-[120px] pointer-events-none"></div>

            {/* Navigation */}
            <nav className="relative z-50 w-full border-b border-white/5 bg-black/80 backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-8 h-24 flex justify-between items-center">
                    <Link href="/" className="flex items-center gap-3">
                        <div className="w-10 h-10 relative overflow-hidden rounded-lg shadow-lg shadow-blue-500/10">
                            <img src="/logo.png" alt="Logo" className="w-full h-full object-cover" />
                        </div>
                        <span className="text-xl font-black italic tracking-tighter uppercase">Menho_X <span className="text-[#137fec]">Lab</span></span>
                    </Link>
                    <div className="flex gap-8">
                        <Link href="/services" className="text-[10px] font-black uppercase tracking-widest hover:text-[#137fec] transition-colors">Services</Link>
                        <Link href="/login" className="text-[10px] font-black uppercase tracking-widest hover:text-[#137fec] transition-colors">Portail</Link>
                    </div>
                </div>
            </nav>

            <main className="flex-1 relative z-10 p-12 lg:p-24 max-w-5xl mx-auto w-full">
                <header className="mb-24 text-center md:text-left">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#137fec]/10 text-[#137fec] text-[9px] font-black rounded-full border border-[#137fec]/20 mb-8 uppercase tracking-widest">
                        <span className="material-icons text-xs">info</span>
                        À Propos de Nous
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase mb-8 leading-none">
                        La Frontière de la <br />
                        <span className="text-[#137fec] drop-shadow-[0_0_20px_rgba(19,127,236,0.3)]">Médecine Prédictive</span>
                    </h1>
                </header>

                <div className="bg-[#0a0a0a] border border-white/10 rounded-[4rem] p-16 shadow-3xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#137fec]/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>

                    <p className="text-2xl font-black text-white italic mb-10 leading-relaxed tracking-tight">
                        "Menho_X Lab a été fondé avec une mission unique : combler le fossé entre la technologie d'IA la plus avancée et les soins de santé quotidiens."
                    </p>

                    <div className="space-y-8">
                        <p className="text-slate-500 font-bold text-sm leading-relaxed tracking-widest uppercase">
                            Inspirée par la vision d'une médecine accessible, notre plateforme donne aux radiologues des outils de diagnostic de pointe tout en offrant aux patients un moyen fluide de se connecter avec des spécialistes de classe mondiale.
                        </p>
                        <p className="text-slate-500 font-bold text-sm leading-relaxed tracking-widest uppercase">
                            Que vous soyez un médecin cherchant l'efficacité ou un patient en quête de soins, Menho_X Lab est votre partenaire technologique pour la vie.
                        </p>
                    </div>

                    <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/5 pt-20">
                        {[
                            { title: "Innovation", desc: "Repousser les limites de ce qui est possible en IA médicale.", icon: "bolt" },
                            { title: "Accessibilité", desc: "Rendre les soins de santé premium accessibles à tous, partout.", icon: "public" },
                            { title: "Confiance", desc: "La sécurité de vos données et l'exactitude médicale sont nos priorités.", icon: "shield" }
                        ].map((val, i) => (
                            <div key={i} className="space-y-4">
                                <div className="w-12 h-12 rounded-xl bg-[#137fec]/10 flex items-center justify-center border border-[#137fec]/20">
                                    <span className="material-icons text-[#137fec] text-xl">{val.icon}</span>
                                </div>
                                <h4 className="text-lg font-black text-white italic uppercase tracking-tighter">{val.title}</h4>
                                <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest leading-relaxed">{val.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-24 text-center">
                    <Link href="/register">
                        <button className="px-12 py-6 bg-[#137fec] text-white rounded-2xl font-black text-xs uppercase tracking-[0.3em] hover:shadow-[0_0_40px_rgba(19,127,236,0.4)] transition-all">
                            Rejoindre le Réseau Menho_X
                        </button>
                    </Link>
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
