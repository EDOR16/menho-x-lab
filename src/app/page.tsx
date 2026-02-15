"use client";

import Link from 'next/link';
import Image from 'next/image';

export default function LandingPage() {
  return (
    <div className="bg-black text-white font-display transition-colors duration-300 min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-black/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-2">
              <Link href="/" className="flex items-center gap-3 group">
                <div className="w-12 h-12 relative overflow-hidden rounded-xl shadow-[0_0_20px_rgba(19,127,236,0.3)] group-hover:scale-110 transition-transform duration-300">
                  <Image
                    src="/logo.png"
                    alt="Menho_X Logo"
                    fill
                    className="object-cover"
                  />
                </div>
                <span className="text-2xl font-black tracking-tighter uppercase italic">
                  Menho_X <span className="text-[#137fec]">Lab</span>
                </span>
              </Link>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link className="text-sm font-black uppercase tracking-widest hover:text-[#137fec] transition-colors" href="/services">Lab Tools</Link>
              <Link className="text-sm font-black uppercase tracking-widest hover:text-[#137fec] transition-colors" href="/about">Specialists</Link>
              <Link className="text-sm font-black uppercase tracking-widest hover:text-[#137fec] transition-colors" href="/pricing">Research</Link>
              <Link className="px-6 py-3 bg-[#137fec] text-white rounded-xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all shadow-lg shadow-blue-500/20" href="/login">Portal Login</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative overflow-hidden pt-16 pb-24 lg:pt-32 lg:pb-40 ai-grid">
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full opacity-10 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-l from-[#137fec]/40 to-transparent"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="lg:max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#137fec]/20 border border-[#137fec]/40 text-[#137fec] text-[10px] font-black uppercase tracking-widest mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#137fec] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#137fec]"></span>
              </span>
              Medicine Without Borders
            </div>
            <h1 className="text-6xl lg:text-8xl font-black leading-tight mb-8 uppercase tracking-tighter italic">
              Decoding Health with <span className="text-[#137fec] drop-shadow-[0_0_30px_rgba(19,127,236,0.5)]">Precision AI</span>
            </h1>
            <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-xl font-medium">
              Menho_X Lab bridges the gap between frontier AI diagnostics and global patient care. Advanced medicine, instantly accessible.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/register">
                <button className="px-10 py-5 bg-[#137fec] text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:shadow-[0_0_40px_rgba(19,127,236,0.4)] transition-all flex items-center justify-center gap-3 group">
                  <span className="material-icons group-hover:rotate-12 transition-transform">psychology</span>
                  For Doctors
                </button>
              </Link>
              <Link href="/services">
                <button className="px-10 py-5 bg-white/5 border border-white/10 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all flex items-center justify-center gap-3">
                  <span className="material-icons">person_search</span>
                  Find Specialists
                </button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Trust Bar */}
      <section className="border-y border-white/5 bg-black/50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-wrap justify-between items-center gap-8 opacity-40 grayscale contrast-150">
          {['NeuroGenix', 'Biotech-Solutions', 'HealthNode', 'RadiologyOne', 'GlobalMed'].map(brand => (
            <div key={brand} className="text-lg font-black uppercase tracking-tighter italic text-white">{brand}</div>
          ))}
        </div>
      </section>

      {/* Steps/Features */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-[#0a0a0a] border border-white/5 p-12 rounded-[3rem] hover:border-[#137fec]/40 transition-all group shadow-2xl">
              <div className="w-16 h-16 bg-[#137fec]/20 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#137fec] transition-all">
                <span className="material-icons text-[#137fec] group-hover:text-white text-3xl">insights</span>
              </div>
              <h3 className="text-4xl font-black mb-6 uppercase tracking-tighter italic">Diagnostic Core</h3>
              <p className="text-slate-400 mb-8 leading-relaxed font-medium">Harness AI-driven pattern recognition for MRI, CT, and X-ray scans. Reduce diagnostic errors with our neural processing engine.</p>
              <Link href="/radiology" className="inline-flex items-center gap-3 text-[#137fec] font-black uppercase tracking-widest text-xs group/link">
                Access Lab Tools <span className="material-icons group-link-hover:translate-x-2 transition-transform">arrow_forward</span>
              </Link>
            </div>

            <div className="bg-[#0a0a0a] border border-white/5 p-12 rounded-[3rem] hover:border-emerald-500/40 transition-all group shadow-2xl">
              <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-emerald-500 transition-all">
                <span className="material-icons text-emerald-500 group-hover:text-white text-3xl">medical_information</span>
              </div>
              <h3 className="text-4xl font-black mb-6 uppercase tracking-tighter italic">Patient Hub</h3>
              <p className="text-slate-400 mb-8 leading-relaxed font-medium">Secure scheduling, instant result viewing, and seamless consultations with world-class specialists.</p>
              <Link href="/register" className="inline-flex items-center gap-3 text-emerald-500 font-black uppercase tracking-widest text-xs group/link">
                Connect Now <span className="material-icons group-link-hover:translate-x-2 transition-transform">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-white/5 pt-24 pb-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
            <div className="col-span-1">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 relative overflow-hidden rounded-lg shadow-lg shadow-blue-500/10">
                  <Image src="/logo.png" alt="Logo" fill className="object-cover" />
                </div>
                <span className="text-xl font-black uppercase tracking-tighter italic text-white">Menho_X <span className="text-[#137fec]">Lab</span></span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed font-bold uppercase tracking-widest">
                Decoding medical frontiers with neural diagnostic core technology.
              </p>
            </div>
            {['Laboratory', 'Patients', 'Support'].map((title, i) => (
              <div key={title}>
                <h4 className="font-black uppercase tracking-[0.3em] text-[10px] text-[#137fec] mb-8">{title}</h4>
                <ul className="space-y-4 text-xs font-black uppercase tracking-widest text-slate-400">
                  <li><Link className="hover:text-white transition-colors" href="#">System Status</Link></li>
                  <li><Link className="hover:text-white transition-colors" href="#">Encryption Protocols</Link></li>
                  <li><Link className="hover:text-white transition-colors" href="#">Medical Ethics</Link></li>
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-black uppercase tracking-[0.3em] text-slate-600">
            <p>© {new Date().getFullYear()} Menho_X Lab // Global Diagnostic Network</p>
            <div className="flex gap-8">
              <a className="text-[#137fec] hover:text-white transition-colors flex items-center gap-2" href="https://www.youtube.com/@Menho_XLab" target="_blank" rel="noopener noreferrer">
                <span className="material-icons text-sm">play_circle</span>
                YouTube Channel
              </a>
              <Link className="hover:text-white transition-colors" href="#">Privacy</Link>
              <Link className="hover:text-white transition-colors" href="#">Security</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
