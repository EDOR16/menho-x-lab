"use client";

import Link from 'next/link';
import Image from 'next/image';

export default function LandingPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display transition-colors duration-300">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-primary/10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
                <span className="material-icons text-white">biotech</span>
              </div>
              <span className="text-2xl font-bold tracking-tight">Menho_X <span className="text-primary">Lab</span></span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link className="text-sm font-medium hover:text-primary transition-colors" href="/services">Lab Tools</Link>
              <Link className="text-sm font-medium hover:text-primary transition-colors" href="/about">Specialists</Link>
              <Link className="text-sm font-medium hover:text-primary transition-colors" href="/pricing">Research</Link>
              <Link className="px-5 py-2.5 bg-primary/10 text-primary rounded-lg font-semibold hover:bg-primary/20 transition-all" href="/login">Portal Login</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative overflow-hidden pt-16 pb-24 lg:pt-32 lg:pb-40 ai-grid">
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-l from-primary/40 to-transparent"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="lg:max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Medicine Without Borders
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-8">
              Decoding Health with <span className="text-primary">Precision AI</span>
            </h1>
            <p className="text-xl text-slate-400 mb-10 leading-relaxed max-w-xl">
              Menho_X Lab bridges the gap between frontier AI diagnostics and global patient care. Advanced radiology, instantly accessible.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/register">
                <button className="px-8 py-4 bg-primary text-white rounded-xl font-bold text-lg hover:shadow-xl hover:shadow-primary/30 transition-all flex items-center justify-center gap-2">
                  <span className="material-icons">psychology</span>
                  For Doctors
                </button>
              </Link>
              <Link href="/services">
                <button className="px-8 py-4 bg-slate-800 dark:bg-white/5 border border-white/10 text-white rounded-xl font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                  <span className="material-icons">person_search</span>
                  Find Specialists
                </button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Trust Bar */}
      <section className="border-y border-primary/10 bg-background-light dark:bg-background-dark/50">
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-wrap justify-between items-center gap-8 opacity-50 grayscale contrast-125">
          <div className="flex items-center gap-2 font-bold text-xl uppercase tracking-tighter italic">NeuroGenix</div>
          <div className="flex items-center gap-2 font-bold text-xl uppercase tracking-tighter italic">Biotech-Solutions</div>
          <div className="flex items-center gap-2 font-bold text-xl uppercase tracking-tighter italic">HealthNode</div>
          <div className="flex items-center gap-2 font-bold text-xl uppercase tracking-tighter italic">RadiologyOne</div>
          <div className="flex items-center gap-2 font-bold text-xl uppercase tracking-tighter italic">GlobalMed</div>
        </div>
      </section>

      {/* Dual Path Cards */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* For Radiologists */}
          <div className="glass-panel p-8 lg:p-12 rounded-xl group hover:border-primary transition-all">
            <div className="w-16 h-16 bg-primary/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <span className="material-icons text-primary text-3xl">insights</span>
            </div>
            <h3 className="text-3xl font-bold mb-4">Diagnostic Suite</h3>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Harness AI-driven pattern recognition for MRI, CT, and X-ray scans. Reduce diagnostic errors by up to 40% with our neural processing engine.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3 text-sm">
                <span className="material-icons text-primary text-sm">check_circle</span>
                Real-time lesion detection
              </li>
              <li className="flex items-center gap-3 text-sm">
                <span className="material-icons text-primary text-sm">check_circle</span>
                Automated volumetric reporting
              </li>
              <li className="flex items-center gap-3 text-sm">
                <span className="material-icons text-primary text-sm">check_circle</span>
                DICOM cloud synchronization
              </li>
            </ul>
            <Link href="/radiology" className="text-primary font-bold flex items-center gap-2 hover:underline">
              Access Lab Tools <span className="material-icons text-sm">arrow_forward</span>
            </Link>
          </div>

          {/* For Patients */}
          <div className="bg-slate-800/30 border border-slate-700 p-8 lg:p-12 rounded-xl group hover:border-slate-500 transition-all">
            <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <span className="material-icons text-white text-3xl">calendar_month</span>
            </div>
            <h3 className="text-3xl font-bold mb-4">Patient Care</h3>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Connect with world-class specialists across multiple disciplines. Secure scheduling, instant result viewing, and seamless consultations.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3 text-sm">
                <span className="material-icons text-white/40 text-sm">check_circle</span>
                24/7 Virtual Appointments
              </li>
              <li className="flex items-center gap-3 text-sm">
                <span className="material-icons text-white/40 text-sm">check_circle</span>
                Second Opinion Network
              </li>
              <li className="flex items-center gap-3 text-sm">
                <span className="material-icons text-white/40 text-sm">check_circle</span>
                Personalized Health Insights
              </li>
            </ul>
            <Link href="/register" className="text-white font-bold flex items-center gap-2 hover:underline">
              Schedule Visit <span className="material-icons text-sm">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Specialties Carousel */}
      <section className="py-24 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-2">Our Specialized Wings</h2>
              <p className="text-slate-400">Expertise across the entire spectrum of human health.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-background-dark border border-primary/20 p-6 rounded-xl hover:-translate-y-2 transition-transform duration-300">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-6">
                <span className="material-icons text-white">settings_overscan</span>
              </div>
              <h4 className="text-xl font-bold mb-2">Radiology</h4>
              <p className="text-slate-500 text-sm mb-4">Precision imaging and AI diagnostic support for clinics.</p>
              <span className="text-primary text-xs font-bold tracking-widest uppercase">124 Specialists</span>
            </div>
            <div className="bg-background-dark border border-white/5 p-6 rounded-xl hover:-translate-y-2 transition-transform duration-300">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-6">
                <span className="material-icons text-emerald-500">restaurant</span>
              </div>
              <h4 className="text-xl font-bold mb-2">Nutrition</h4>
              <p className="text-slate-500 text-sm mb-4">Bio-individual meal planning based on genetic markers.</p>
              <span className="text-slate-400 text-xs font-bold tracking-widest uppercase">86 Specialists</span>
            </div>
            <div className="bg-background-dark border border-white/5 p-6 rounded-xl hover:-translate-y-2 transition-transform duration-300">
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-6">
                <span className="material-icons text-purple-500">self_improvement</span>
              </div>
              <h4 className="text-xl font-bold mb-2">Psychology</h4>
              <p className="text-slate-500 text-sm mb-4">Cognitive behavioral therapy and mental wellness paths.</p>
              <span className="text-slate-400 text-xs font-bold tracking-widest uppercase">92 Specialists</span>
            </div>
            <div className="bg-background-dark border border-white/5 p-6 rounded-xl hover:-translate-y-2 transition-transform duration-300">
              <div className="w-12 h-12 bg-amber-500/20 rounded-lg flex items-center justify-center mb-6">
                <span className="material-icons text-amber-500">memory</span>
              </div>
              <h4 className="text-xl font-bold mb-2">Neurology</h4>
              <p className="text-slate-500 text-sm mb-4">Mapping brain health with advanced neural tracking.</p>
              <span className="text-slate-400 text-xs font-bold tracking-widest uppercase">58 Specialists</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background-dark border-t border-primary/10 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="material-icons text-white text-sm">biotech</span>
                </div>
                <span className="text-xl font-bold tracking-tight">Menho_X Lab</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">
                Leading the future of digital medicine through artificial intelligence and patient-centric care models.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6">Laboratory</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><Link className="hover:text-primary transition-colors" href="/radiology">AI Analysis Tools</Link></li>
                <li><Link className="hover:text-primary transition-colors" href="/privacy">Data Privacy</Link></li>
                <li><Link className="hover:text-primary transition-colors" href="/research">Research Papers</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Patients</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><Link className="hover:text-primary transition-colors" href="/services">Find a Doctor</Link></li>
                <li><Link className="hover:text-primary transition-colors" href="/patient">Test Results</Link></li>
                <li><Link className="hover:text-primary transition-colors" href="/contact">Support Center</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Newsletter</h4>
              <p className="text-sm text-slate-500 mb-4">Stay updated with the latest medical breakthroughs.</p>
              <div className="flex gap-2">
                <input className="bg-white/5 border-white/10 rounded-lg text-sm w-full px-3 py-2 focus:border-primary focus:ring-primary" placeholder="Email address" type="email" />
                <button className="bg-primary px-4 rounded-lg">
                  <span className="material-icons text-white">send</span>
                </button>
              </div>
            </div>
          </div>
          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-600">
            <p>© {new Date().getFullYear()} Menho_X Lab. All rights reserved. Built with precision.</p>
            <div className="flex gap-8">
              <a className="hover:text-red-500 transition-colors flex items-center gap-1" href="https://www.youtube.com/@Menho_XLab" target="_blank" rel="noopener noreferrer">
                <span className="material-icons text-[10px]">play_circle</span>
                YouTube
              </a>
              <Link className="hover:text-white transition-colors" href="/terms">Terms of Service</Link>
              <Link className="hover:text-white transition-colors" href="/privacy">Privacy Policy</Link>
              <Link className="hover:text-white transition-colors" href="/hipaa">HIPAA Compliance</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
