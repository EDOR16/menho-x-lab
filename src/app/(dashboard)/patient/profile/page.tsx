"use client";

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function PatientProfile() {
    const { logout, user } = useAuth();

    const userName = user?.displayName || "EDOR";
    const userEmail = user?.email || "edorhonore02@gmail.com";
    const userInitials = userName.split(' ').map(n => n[0]).join('').toUpperCase();

    return (
        <div className="bg-background-dark text-slate-100 min-h-screen flex">
            {/* Sidebar Navigation */}
            <aside className="w-64 border-r border-primary/10 flex flex-col fixed h-full bg-[#101922] z-50">
                <div className="p-6 flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                        <span className="material-icons text-white">biotech</span>
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white uppercase tracking-tighter">Menho_X <span className="text-primary">Lab</span></span>
                </div>

                <nav className="flex-1 px-4 py-4 space-y-2">
                    <Link className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-white/5 rounded-xl transition-all" href="/patient">
                        <span className="material-icons">dashboard</span>
                        Dashboard
                    </Link>
                    <Link className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-white/5 rounded-xl transition-all" href="/patient/appointments">
                        <span className="material-icons">event_note</span>
                        My Appointments
                    </Link>
                    <Link className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-white/5 rounded-xl transition-all" href="/radiology">
                        <span className="material-icons">psychology</span>
                        AI Analysis
                    </Link>
                    <Link className="flex items-center gap-3 px-4 py-3 bg-primary/10 text-primary rounded-xl font-bold" href="/patient/profile">
                        <span className="material-icons">account_circle</span>
                        Profile
                    </Link>
                </nav>

                <div className="p-4 mt-auto">
                    <button onClick={logout} className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-red-500 transition-colors w-full border-t border-white/5 pt-6">
                        <span className="material-icons">logout</span>
                        <span className="font-bold text-xs uppercase tracking-widest">Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="ml-64 flex-1 p-8 ai-grid">
                <header className="flex items-center justify-between mb-10">
                    <div>
                        <h1 className="text-4xl font-black text-white uppercase tracking-tight">Profile Settings</h1>
                        <p className="text-slate-500 font-medium">Manage your personal and clinical account details</p>
                    </div>
                </header>

                <div className="max-w-4xl space-y-8">
                    <section className="bg-[#1a242f]/80 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-10 shadow-2xl">
                        <div className="flex flex-col md:flex-row items-center gap-10 mb-12">
                            <div className="relative group">
                                <div className="w-32 h-32 bg-gradient-to-br from-primary to-blue-600 rounded-[2.5rem] ring-4 ring-primary/20 flex items-center justify-center text-4xl font-black text-white">
                                    {userInitials}
                                </div>
                                <button className="absolute bottom-0 right-0 bg-white text-primary p-2 rounded-xl shadow-lg hover:scale-110 transition-all">
                                    <span className="material-icons text-sm">edit</span>
                                </button>
                            </div>
                            <div className="text-center md:text-left">
                                <h2 className="text-3xl font-black text-white mb-1 uppercase tracking-tighter leading-none">{userName}</h2>
                                <p className="text-primary font-bold text-xs uppercase tracking-[0.3em] font-sans">Patient Member Since 2024</p>
                                <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-4">
                                    <span className="px-4 py-1.5 bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase tracking-widest rounded-full border border-emerald-500/20">Verified ID</span>
                                    <span className="px-4 py-1.5 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest rounded-full border border-primary/20">Active Session</span>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] ml-2">Full Clinical Name</label>
                                <input type="text" readOnly defaultValue={userName} className="w-full bg-[#101922] border-2 border-white/5 rounded-2xl p-4 text-white focus:outline-none focus:border-[#137fec] transition-all text-sm font-medium" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] ml-2">Email Address</label>
                                <input type="email" readOnly defaultValue={userEmail} className="w-full bg-[#101922] border-2 border-white/5 rounded-2xl p-4 text-white focus:outline-none focus:border-[#137fec] transition-all text-sm font-medium" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] ml-2">Account ID</label>
                                <input type="text" readOnly defaultValue={user?.uid?.substring(0, 12)} className="w-full bg-[#101922] border-2 border-white/5 rounded-2xl p-4 text-slate-400 focus:outline-none border-dashed transition-all text-sm font-mono" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] ml-2">Medical Status</label>
                                <div className="w-full bg-[#101922] border-2 border-white/5 rounded-2xl p-4 text-emerald-400 text-sm font-black uppercase tracking-widest">
                                    Profile 100% Secure
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 flex justify-end gap-4">
                            <button className="px-10 py-4 bg-[#137fec] text-white text-[10px] font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
                                Update Data
                            </button>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}
