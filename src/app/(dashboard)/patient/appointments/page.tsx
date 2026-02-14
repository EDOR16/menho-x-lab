"use client";

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function PatientAppointments() {
    const { logout } = useAuth();

    const appointments = [
        { id: 1, doctor: "Dr. Sarah Jenkins", type: "Senior Radiologist", date: "Sep 24, 2023", time: "09:30 AM", status: "Confirmed", icon: "biotech" },
        { id: 2, doctor: "AI Diagnostics Panel", type: "Automated Scan Review", date: "Oct 02, 2023", time: "02:00 PM", status: "AI Automated", icon: "psychology" },
        { id: 3, doctor: "Dr. Marcus Chen", type: "AI Imaging Specialist", date: "Oct 15, 2023", time: "11:15 AM", status: "Pending", icon: "person" },
    ];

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
                    <Link className="flex items-center gap-3 px-4 py-3 bg-primary/10 text-primary rounded-xl font-bold" href="/patient/appointments">
                        <span className="material-icons">event_note</span>
                        My Appointments
                    </Link>
                    <Link className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-white/5 rounded-xl transition-all" href="/radiology">
                        <span className="material-icons">psychology</span>
                        AI Analysis
                    </Link>
                    <Link className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-white/5 rounded-xl transition-all" href="/patient/profile">
                        <span className="material-icons">account_circle</span>
                        Profile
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
                        <h1 className="text-4xl font-black text-white uppercase tracking-tight">My Appointments</h1>
                        <p className="text-slate-500 font-medium">Manage your clinical sessions and AI reviews</p>
                    </div>
                </header>

                <div className="grid grid-cols-1 gap-6">
                    {appointments.map((apt) => (
                        <div key={apt.id} className="bg-[#1a242f]/80 backdrop-blur-xl border border-white/5 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8 hover:border-primary/30 transition-all group">
                            <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center">
                                <span className="material-icons text-primary text-4xl">{apt.icon}</span>
                            </div>
                            <div className="flex-1 text-center md:text-left">
                                <h3 className="text-2xl font-bold text-white mb-1 tracking-tight">{apt.doctor}</h3>
                                <p className="text-slate-400 font-medium mb-4">{apt.type}</p>
                                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                                    <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-xl border border-white/5">
                                        <span className="material-icons text-primary text-sm">calendar_today</span>
                                        <span className="text-xs font-bold text-slate-300 tracking-wider uppercase">{apt.date}</span>
                                    </div>
                                    <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-xl border border-white/5">
                                        <span className="material-icons text-primary text-sm">schedule</span>
                                        <span className="text-xs font-bold text-slate-300 tracking-wider uppercase">{apt.time}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col items-center md:items-end gap-4">
                                <span className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest ${apt.status === 'Confirmed' ? 'bg-emerald-500/10 text-emerald-500' :
                                        apt.status === 'AI Automated' ? 'bg-primary/10 text-primary' : 'bg-orange-500/10 text-orange-500'
                                    }`}>
                                    {apt.status}
                                </span>
                                <div className="flex gap-2">
                                    <button className="px-6 py-3 bg-[#137fec] text-white text-[10px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-primary/20 hover:scale-105 transition-all">Manage</button>
                                    <button className="p-3 bg-white/5 border border-white/5 text-slate-400 rounded-xl hover:text-white transition-all">
                                        <span className="material-icons text-sm">more_vert</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Book New CTA */}
                    <div className="mt-12 p-12 bg-gradient-to-br from-primary to-blue-700 rounded-[3rem] text-center relative overflow-hidden shadow-2xl shadow-primary/20">
                        <div className="relative z-10 max-w-lg mx-auto">
                            <h2 className="text-4xl font-black text-white mb-4 uppercase tracking-tighter leading-none">Need a new analysis?</h2>
                            <p className="text-white/80 text-lg mb-8 font-medium">Book a session with one of our AI-assisted radiologists today.</p>
                            <button className="bg-white text-primary px-10 py-5 rounded-2xl font-black uppercase tracking-[0.2em] shadow-xl hover:scale-105 transition-all text-sm">
                                Schedule Now
                            </button>
                        </div>
                        {/* Abstract Background */}
                        <div className="absolute top-0 right-0 p-12 opacity-10 blur-xl">
                            <span className="material-icons text-[300px] text-white">biotech</span>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
