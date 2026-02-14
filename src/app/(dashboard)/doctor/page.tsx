"use client";

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function DoctorDashboard() {
    const { logout } = useAuth();

    return (
        <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen font-display">
            <div className="flex h-screen overflow-hidden">
                {/* Sidebar */}
                <aside className="w-64 bg-white dark:bg-background-dark/50 border-r border-slate-200 dark:border-primary/10 flex flex-col">
                    <div className="p-6 flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                            <span className="material-icons text-white">biotech</span>
                        </div>
                        <span className="text-xl font-bold tracking-tight">Menho_X <span className="text-primary">Lab</span></span>
                    </div>

                    <nav className="flex-1 px-4 space-y-1 mt-4">
                        <Link className="flex items-center gap-3 px-4 py-3 text-white bg-primary rounded-xl font-medium transition-all" href="/doctor">
                            <span className="material-icons text-[20px]">dashboard</span>
                            Dashboard
                        </Link>
                        <Link className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-primary/10 hover:text-primary rounded-xl font-medium transition-all group" href="/doctor/patients">
                            <span className="material-icons text-[20px]">person_search</span>
                            Patient Requests
                        </Link>
                        <Link className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-primary/10 hover:text-primary rounded-xl font-medium transition-all group" href="/radiology">
                            <span className="material-icons text-[20px]">psychology</span>
                            AI Analysis Lab
                        </Link>
                        <Link className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-primary/10 hover:text-primary rounded-xl font-medium transition-all group" href="/doctor/schedule">
                            <span className="material-icons text-[20px]">calendar_today</span>
                            Schedule
                        </Link>
                        <Link className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-primary/10 hover:text-primary rounded-xl font-medium transition-all group" href="/doctor/earnings">
                            <span className="material-icons text-[20px]">payments</span>
                            Earnings
                        </Link>
                    </nav>

                    <div className="p-4 mt-auto">
                        <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-xs font-semibold uppercase tracking-wider text-primary">System Status</span>
                                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                            </div>
                            <p className="text-[11px] text-slate-400">AI Core v4.2 fully operational. 24ms latency.</p>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 flex flex-col overflow-hidden">
                    {/* Top Header */}
                    <header className="h-20 bg-white/50 dark:bg-background-dark/50 border-b border-slate-200 dark:border-primary/10 flex items-center justify-between px-8">
                        <div className="flex-1 max-w-xl">
                            <div className="relative group">
                                <span className="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">search</span>
                                <input className="w-full bg-slate-100 dark:bg-slate-800/50 border-none rounded-xl pl-10 pr-4 py-2.5 focus:ring-2 focus:ring-primary/50 font-display text-sm" placeholder="Search Patients, Scans, or IDs..." type="text" />
                            </div>
                        </div>
                        <div className="flex items-center gap-6">
                            <button className="relative p-2 text-slate-500 hover:text-primary transition-colors">
                                <span className="material-icons">notifications</span>
                                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-background-dark"></span>
                            </button>
                            <div className="flex items-center gap-3 pl-6 border-l border-slate-200 dark:border-primary/10">
                                <div className="text-right">
                                    <p className="text-sm font-bold">Dr. Elias Thorne</p>
                                    <p className="text-[11px] text-primary font-medium uppercase tracking-wide">Senior Radiologist</p>
                                </div>
                                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-blue-600 ring-2 ring-primary/20"></div>
                            </div>
                        </div>
                    </header>

                    {/* Scrollable Area */}
                    <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                        {/* Welcome Section */}
                        <div className="flex justify-between items-end mb-8">
                            <div>
                                <h1 className="text-3xl font-bold mb-1">Good Morning, Dr. Thorne</h1>
                                <p className="text-slate-500 dark:text-slate-400">You have 12 scheduled appointments and 4 scans awaiting AI verification today.</p>
                            </div>
                            <div className="flex gap-3">
                                <button className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-primary/20 px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all font-medium text-sm">
                                    <span className="material-icons text-sm">file_download</span>
                                    Daily Report
                                </button>
                                <button className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 transition-all font-bold shadow-lg shadow-primary/20">
                                    <span className="material-icons text-sm">add</span>
                                    New Consultation
                                </button>
                            </div>
                        </div>

                        {/* Stats Overview */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                            <div className="bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-primary/10 p-5 rounded-2xl flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                                    <span className="material-icons">biotech</span>
                                </div>
                                <div>
                                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Pending Scans</p>
                                    <p className="text-2xl font-bold">04</p>
                                </div>
                            </div>

                            <div className="bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-primary/10 p-5 rounded-2xl flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                                    <span className="material-icons">event_available</span>
                                </div>
                                <div>
                                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Today's Appointments</p>
                                    <p className="text-2xl font-bold">12</p>
                                </div>
                            </div>

                            <div className="bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-primary/10 p-5 rounded-2xl flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center">
                                    <span className="material-icons">account_balance_wallet</span>
                                </div>
                                <div>
                                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Monthly Earnings</p>
                                    <p className="text-2xl font-bold">$14,280</p>
                                </div>
                            </div>

                            <div className="bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-primary/10 p-5 rounded-2xl flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center">
                                    <span className="material-icons">verified_user</span>
                                </div>
                                <div>
                                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Trust Score</p>
                                    <p className="text-2xl font-bold">98%</p>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-12 gap-8">
                            {/* Main Dashboard Column */}
                            <div className="col-span-12 lg:col-span-8 space-y-8">
                                {/* Daily Schedule */}
                                <div className="bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-primary/10 rounded-2xl overflow-hidden">
                                    <div className="p-6 border-b border-slate-200 dark:border-primary/10 flex justify-between items-center">
                                        <h3 className="text-lg font-bold flex items-center gap-2">
                                            <span className="material-icons text-primary">schedule</span>
                                            Today's Agenda
                                        </h3>
                                        <div className="flex gap-2">
                                            <button className="p-1 rounded bg-slate-100 dark:bg-slate-700 hover:bg-primary/20 transition-colors">
                                                <span className="material-icons text-sm">chevron_left</span>
                                            </button>
                                            <span className="text-sm font-medium px-2">Oct 24, 2023</span>
                                            <button className="p-1 rounded bg-slate-100 dark:bg-slate-700 hover:bg-primary/20 transition-colors">
                                                <span className="material-icons text-sm">chevron_right</span>
                                            </button>
                                        </div>
                                    </div>

                                    <div className="divide-y divide-slate-100 dark:divide-primary/10">
                                        {/* Appointment 1 */}
                                        <div className="p-5 flex items-center group hover:bg-primary/5 transition-colors cursor-pointer">
                                            <div className="w-20 text-center border-r border-slate-100 dark:border-primary/10 pr-4">
                                                <p className="text-sm font-bold">09:30</p>
                                                <p className="text-[10px] text-slate-400 font-medium">AM</p>
                                            </div>
                                            <div className="flex-1 px-6 flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                                                    <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600"></div>
                                                </div>
                                                <div>
                                                    <p className="font-bold text-sm">Sarah Jenkins</p>
                                                    <p className="text-xs text-slate-500">MRI - Lumbar Spine</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 text-[11px] font-bold rounded-full uppercase tracking-wider">Ready for Review</span>
                                                <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary/10 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <span className="material-icons text-sm">arrow_forward</span>
                                                </button>
                                            </div>
                                        </div>

                                        {/* Appointment 2 */}
                                        <div className="p-5 flex items-center group hover:bg-primary/5 transition-colors cursor-pointer">
                                            <div className="w-20 text-center border-r border-slate-100 dark:border-primary/10 pr-4">
                                                <p className="text-sm font-bold">10:15</p>
                                                <p className="text-[10px] text-slate-400 font-medium">AM</p>
                                            </div>
                                            <div className="flex-1 px-6 flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                                                    <div className="w-full h-full bg-gradient-to-br from-purple-400 to-purple-600"></div>
                                                </div>
                                                <div>
                                                    <p className="font-bold text-sm">Michael Ross</p>
                                                    <p className="text-xs text-slate-500">Chest CT - Routine</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <span className="px-3 py-1 bg-primary/10 text-primary text-[11px] font-bold rounded-full uppercase tracking-wider">Processing...</span>
                                                <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary/10 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <span className="material-icons text-sm">arrow_forward</span>
                                                </button>
                                            </div>
                                        </div>

                                        {/* Appointment 3 - Urgent */}
                                        <div className="p-5 flex items-center group hover:bg-primary/5 transition-colors cursor-pointer bg-red-500/5">
                                            <div className="w-20 text-center border-r border-slate-100 dark:border-primary/10 pr-4">
                                                <p className="text-sm font-bold text-red-500">11:00</p>
                                                <p className="text-[10px] text-red-400 font-medium">AM</p>
                                            </div>
                                            <div className="flex-1 px-6 flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                                                    <div className="w-full h-full bg-gradient-to-br from-red-400 to-red-600"></div>
                                                </div>
                                                <div>
                                                    <p className="font-bold text-sm">Elena Rodriguez</p>
                                                    <p className="text-xs text-slate-500">Emergency X-Ray - Trauma</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <span className="px-3 py-1 bg-red-500/10 text-red-500 text-[11px] font-bold rounded-full uppercase tracking-wider">Urgent</span>
                                                <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-lg shadow-primary/30">
                                                    <span className="material-icons text-sm">bolt</span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-4 bg-slate-50 dark:bg-slate-800/20 text-center">
                                        <button className="text-sm font-bold text-primary hover:underline">View All Schedule</button>
                                    </div>
                                </div>

                                {/* AI Analysis Lab Quick Access */}
                                <div className="bg-gradient-to-br from-primary to-blue-700 rounded-2xl p-8 relative overflow-hidden group shadow-xl shadow-primary/20">
                                    <div className="relative z-10">
                                        <div className="flex items-center gap-3 mb-4">
                                            <span className="material-icons text-white p-2 bg-white/20 rounded-lg">psychology</span>
                                            <h3 className="text-xl font-bold text-white">AI Radiology Assistant</h3>
                                        </div>
                                        <p className="text-white/80 max-w-md mb-6 leading-relaxed">
                                            Upload new DICOM scans for immediate AI-powered anomaly detection and classification. Support for Lung, Brain, and Bone diagnostics.
                                        </p>
                                        <div className="flex gap-4">
                                            <Link href="/radiology">
                                                <button className="bg-white text-primary px-6 py-3 rounded-xl font-bold hover:bg-slate-100 transition-all flex items-center gap-2">
                                                    <span className="material-icons text-sm">rocket_launch</span>
                                                    Launch AI Tool
                                                </button>
                                            </Link>
                                            <button className="bg-primary-dark/20 text-white border border-white/20 px-6 py-3 rounded-xl font-bold hover:bg-white/10 transition-all">
                                                Scan History
                                            </button>
                                        </div>
                                    </div>
                                    {/* Background Decoration */}
                                    <div className="absolute -right-12 -top-12 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700"></div>
                                    <div className="absolute right-8 bottom-8 opacity-20 group-hover:opacity-40 transition-opacity">
                                        <span className="material-icons text-[120px] text-white">biotech</span>
                                    </div>
                                </div>
                            </div>

                            {/* Right Sidebar Panel */}
                            <div className="col-span-12 lg:col-span-4 space-y-6">
                                {/* Profile Strength Meter */}
                                <div className="bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-primary/10 rounded-2xl p-6">
                                    <div className="flex justify-between items-center mb-6">
                                        <h3 className="font-bold text-sm uppercase tracking-wider text-slate-500">Profile Strength</h3>
                                        <span className="text-primary font-bold">75%</span>
                                    </div>
                                    <div className="relative h-3 w-full bg-slate-100 dark:bg-slate-700 rounded-full mb-6 overflow-hidden">
                                        <div className="absolute top-0 left-0 h-full bg-primary rounded-full" style={{ width: '75%' }}></div>
                                    </div>
                                    <div className="space-y-4">
                                        <p className="text-sm font-medium leading-tight">Complete your profile to appear higher in patient recommendations.</p>
                                        <ul className="space-y-2">
                                            <li className="flex items-center gap-3 text-xs text-emerald-500">
                                                <span className="material-icons text-[14px]">check_circle</span>
                                                Identity Verified
                                            </li>
                                            <li className="flex items-center gap-3 text-xs text-emerald-500">
                                                <span className="material-icons text-[14px]">check_circle</span>
                                                License Uploaded
                                            </li>
                                            <li className="flex items-center gap-3 text-xs text-slate-400">
                                                <span className="material-icons text-[14px]">add_circle</span>
                                                Add Specializations
                                            </li>
                                            <li className="flex items-center gap-3 text-xs text-slate-400">
                                                <span className="material-icons text-[14px]">add_circle</span>
                                                Update Office Hours
                                            </li>
                                        </ul>
                                        <button className="w-full mt-4 py-3 border-2 border-primary/20 text-primary font-bold rounded-xl hover:bg-primary/5 transition-all text-sm">
                                            Improve My Profile
                                        </button>
                                    </div>
                                </div>

                                {/* Scan Analysis Queue */}
                                <div className="bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-primary/10 rounded-2xl overflow-hidden">
                                    <div className="p-5 border-b border-slate-200 dark:border-primary/10 flex justify-between items-center">
                                        <h3 className="text-sm font-bold uppercase tracking-wider">AI Lab Queue</h3>
                                        <span className="bg-primary text-white text-[10px] px-2 py-0.5 rounded font-bold">4 NEW</span>
                                    </div>
                                    <div className="p-5 space-y-4">
                                        <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-700/30 border border-transparent hover:border-primary/30 transition-all cursor-pointer">
                                            <div className="w-12 h-12 rounded-lg bg-slate-200 dark:bg-slate-600 overflow-hidden flex-shrink-0">
                                                <div className="w-full h-full bg-gradient-to-br from-slate-400 to-slate-600"></div>
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-xs font-bold truncate">ChestX-2023-99</p>
                                                <p className="text-[10px] text-slate-500">AI Confidence: 94%</p>
                                            </div>
                                            <span className="material-icons ml-auto text-primary text-sm">visibility</span>
                                        </div>
                                        <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-700/30 border border-transparent hover:border-primary/30 transition-all cursor-pointer">
                                            <div className="w-12 h-12 rounded-lg bg-slate-200 dark:bg-slate-600 overflow-hidden flex-shrink-0">
                                                <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600"></div>
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-xs font-bold truncate">NeuroMRI-A24</p>
                                                <p className="text-[10px] text-slate-500">AI Confidence: 88%</p>
                                            </div>
                                            <span className="material-icons ml-auto text-primary text-sm">visibility</span>
                                        </div>
                                    </div>
                                    <div className="p-4 border-t border-slate-200 dark:border-primary/10 text-center">
                                        <button className="text-xs font-bold text-slate-500 hover:text-primary transition-colors uppercase tracking-widest">Go to Lab Queue</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
