"use client";

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function DoctorPatients() {
    const { logout } = useAuth();

    const patients = [
        { id: "PX-9920", name: "Sarah Jenkins", age: 42, type: "MRI Review", urgency: "Normal", status: "In Analysis", lastScan: "2h ago" },
        { id: "PX-8812", name: "Michael Ross", age: 35, type: "Chest CT", urgency: "Urgent", status: "Pending", lastScan: "15m ago" },
        { id: "PX-7721", name: "Elena Rodriguez", age: 29, type: "X-Ray Trauma", urgency: "Critical", status: "Ready", lastScan: "Just now" },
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
                    <Link className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-white/5 rounded-xl transition-all" href="/doctor">
                        <span className="material-icons">dashboard</span>
                        Dashboard
                    </Link>
                    <Link className="flex items-center gap-3 px-4 py-3 bg-primary/10 text-primary rounded-xl font-bold" href="/doctor/patients">
                        <span className="material-icons">person_search</span>
                        Patient Requests
                    </Link>
                    <Link className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-white/5 rounded-xl transition-all" href="/radiology">
                        <span className="material-icons">psychology</span>
                        AI Analysis Lab
                    </Link>
                    <Link className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-white/5 rounded-xl transition-all" href="/doctor/schedule">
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
                        <h1 className="text-4xl font-black text-white uppercase tracking-tight">Patient Requests</h1>
                        <p className="text-slate-500 font-medium">Manage incoming scans and analysis for clinical review</p>
                    </div>
                    <button className="bg-primary px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-primary/20 hover:scale-105 transition-all text-white">
                        <span className="material-icons text-sm">add</span>
                        New Patient
                    </button>
                </header>

                {/* Patient Table */}
                <div className="bg-[#1a242f]/80 backdrop-blur-xl border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl">
                    <table className="w-full text-left">
                        <thead className="border-b border-white/5 bg-[#101922]/50">
                            <tr>
                                <th className="p-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Patient Details</th>
                                <th className="p-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Type</th>
                                <th className="p-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Priority</th>
                                <th className="p-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Status</th>
                                <th className="p-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {patients.map((p) => (
                                <tr key={p.id} className="hover:bg-white/5 transition-colors group">
                                    <td className="p-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-xs font-bold">{p.name.charAt(0)}</div>
                                            <div>
                                                <p className="font-bold text-white text-sm">{p.name}</p>
                                                <p className="text-[10px] text-slate-500 uppercase tracking-tighter">ID: {p.id} • {p.age} Y/O</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-bold text-slate-300">{p.type}</span>
                                            <span className="text-[10px] text-slate-500">{p.lastScan}</span>
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${p.urgency === 'Critical' ? 'bg-red-500/10 text-red-500' :
                                                p.urgency === 'Urgent' ? 'bg-orange-500/10 text-orange-500' : 'bg-emerald-500/10 text-emerald-500'
                                            }`}>
                                            {p.urgency}
                                        </span>
                                    </td>
                                    <td className="p-6">
                                        <div className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                                            <span className="text-xs font-bold text-slate-400">{p.status}</span>
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <Link href="/radiology">
                                            <button className="bg-white/5 border border-white/5 px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-all">Review Scan</button>
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
}
