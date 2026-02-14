"use client";

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function DoctorSchedule() {
    const { logout } = useAuth();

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
                    <Link className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-white/5 rounded-xl transition-all" href="/doctor">
                        <span className="material-icons">dashboard</span>
                        Dashboard
                    </Link>
                    <Link className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-white/5 rounded-xl transition-all" href="/doctor/patients">
                        <span className="material-icons">person_search</span>
                        Patient Requests
                    </Link>
                    <Link className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-white/5 rounded-xl transition-all" href="/radiology">
                        <span className="material-icons">psychology</span>
                        AI Analysis Lab
                    </Link>
                    <Link className="flex items-center gap-3 px-4 py-3 bg-primary/10 text-primary rounded-xl font-bold" href="/doctor/schedule">
                        <span className="material-icons">calendar_today</span>
                        Schedule
                    </Link>
                </nav>

                <div className="p-4 mt-auto">
                    <button onClick={logout} className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-red-500 transition-colors w-full">
                        <span className="material-icons">logout</span>
                        <span className="font-bold text-xs uppercase tracking-widest">Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="ml-64 flex-1 p-8 ai-grid">
                <header className="flex items-center justify-between mb-10">
                    <div>
                        <h1 className="text-4xl font-black text-white uppercase tracking-tight">Clinical Schedule</h1>
                        <p className="text-slate-500 font-medium">Manage your availability and upcoming consultations</p>
                    </div>
                </header>

                <div className="bg-[#1a242f]/80 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-10 shadow-2xl min-h-[500px] flex flex-col items-center justify-center text-center">
                    <div className="w-24 h-24 bg-primary/10 rounded-3xl flex items-center justify-center mb-6">
                        <span className="material-icons text-primary text-5xl">event</span>
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2 uppercase tracking-tight">Interactive Calendar</h2>
                    <p className="text-slate-400 max-w-sm mb-8 leading-relaxed font-medium">This module for clinical availability is being integrated with your workspace. Check back soon for drag-and-drop scheduling.</p>
                    <button className="px-8 py-4 bg-white/5 border border-white/5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-slate-300">Set Office Hours</button>
                </div>
            </main>
        </div>
    );
}
