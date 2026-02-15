"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { auth, db } from '@/lib/firebase';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

const SPECIALTIES = [
    { id: 'radiologist', name: 'Radiologue', icon: 'psychology' },
    { id: 'cardiologist', name: 'Cardiologue', icon: 'favorite' },
    { id: 'dermatologist', name: 'Dermatologue', icon: 'health_and_safety' },
    { id: 'ophthalmologist', name: 'Ophtalmologue', icon: 'visibility' },
    { id: 'dentist', name: 'Dentiste', icon: 'teeth' },
    { id: 'sexologist', name: 'Sexologue', icon: 'favorite_border' },
    { id: 'other', name: 'Autre', icon: 'more_horiz' },
];

export default function RegisterPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [role, setRole] = useState<'patient' | 'doctor'>('patient');
    const [specialty, setSpecialty] = useState('radiologist');
    const [customSpecialty, setCustomSpecialty] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;
            await updateProfile(user, { displayName: fullName });
            await setDoc(doc(db, "users", user.uid), {
                uid: user.uid,
                fullName,
                email,
                role,
                specialty: role === 'doctor' ? (specialty === 'other' ? customSpecialty : specialty) : 'none',
                createdAt: new Date().toISOString()
            });
            router.push(role === 'doctor' ? '/doctor' : '/patient');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-6 relative overflow-hidden text-white">
            <div className="absolute top-0 left-0 w-full h-full medical-grid opacity-10 pointer-events-none"></div>

            <div className="w-full max-w-xl bg-[#050505] rounded-[3rem] border border-white/10 p-12 shadow-2xl relative z-10">
                <div className="text-center mb-10">
                    <div className="w-16 h-16 relative overflow-hidden rounded-2xl mx-auto mb-6 shadow-lg shadow-blue-500/20">
                        {/* Utilisation de img brute pour éviter tout conflit de constructeur Image sur les versions experimentales de Next */}
                        <img src="/logo.png" alt="Logo" className="w-full h-full object-cover" />
                    </div>
                    <h1 className="text-3xl font-black italic tracking-tighter">Join <span className="text-[#137fec]">Menho_X</span></h1>
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em] mt-2 italic">Clearance Initiation</p>
                </div>

                <form onSubmit={handleRegister} className="space-y-10">
                    <div className="flex bg-black p-1 border border-white/10 rounded-2xl">
                        <button type="button" onClick={() => setRole('patient')} className={`flex-1 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${role === 'patient' ? 'bg-[#137fec] text-white shadow-lg shadow-blue-500/10' : 'text-slate-500 hover:text-white'}`}>Patient</button>
                        <button type="button" onClick={() => setRole('doctor')} className={`flex-1 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${role === 'doctor' ? 'bg-[#137fec] text-white shadow-lg shadow-blue-500/10' : 'text-slate-500 hover:text-white'}`}>Specialist</button>
                    </div>

                    {role === 'doctor' && (
                        <div className="animate-slide-down space-y-4">
                            <label className="text-[9px] font-black text-[#137fec] tracking-widest block italic">Neuro-Core Specialization</label>
                            <div className="grid grid-cols-3 gap-3">
                                {SPECIALTIES.map((spec) => (
                                    <button key={spec.id} type="button" onClick={() => setSpecialty(spec.id)} className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${specialty === spec.id ? 'bg-[#137fec]/10 border-[#137fec] text-white' : 'bg-black border-white/5 text-slate-600 hover:border-white/20'}`}>
                                        <span className={`material-icons text-xl ${specialty === spec.id ? 'text-[#137fec]' : 'text-slate-700'}`}>{spec.icon}</span>
                                        <span className="text-[7px] font-black uppercase text-center">{spec.name}</span>
                                    </button>
                                ))}
                            </div>

                            {specialty === 'other' && (
                                <div className="mt-4 animate-slide-down">
                                    <input
                                        type="text"
                                        placeholder="VOTRE SPÉCIALITÉ"
                                        value={customSpecialty}
                                        onChange={(e) => setCustomSpecialty(e.target.value)}
                                        className="w-full bg-black border-2 border-[#137fec]/30 rounded-2xl py-4 px-6 text-[10px] font-black text-white focus:border-[#137fec] transition-all outline-none uppercase tracking-widest"
                                    />
                                </div>
                            )}
                        </div>
                    )}

                    <div className="space-y-6 pt-6 border-t border-white/5">
                        <div className="relative group">
                            <span className="material-icons absolute left-5 top-1/2 -translate-y-1/2 text-[#137fec] text-sm">person</span>
                            <input type="text" placeholder="FULL NAME" value={fullName} onChange={(e) => setFullName(e.target.value)} required className="w-full bg-black border-2 border-white/10 rounded-2xl py-5 pl-14 pr-6 text-sm outline-none focus:border-[#137fec] transition-all font-black text-white placeholder:text-slate-800" />
                        </div>
                        <div className="relative group">
                            <span className="material-icons absolute left-5 top-1/2 -translate-y-1/2 text-[#137fec] text-sm">email</span>
                            <input type="email" placeholder="EMAIL IDENTITY" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full bg-black border-2 border-white/10 rounded-2xl py-5 pl-14 pr-6 text-sm outline-none focus:border-[#137fec] transition-all font-black text-white placeholder:text-slate-800" />
                        </div>
                        <div className="relative group">
                            <span className="material-icons absolute left-5 top-1/2 -translate-y-1/2 text-[#137fec] text-sm">lock</span>
                            <input type="password" placeholder="SECURITY KEY" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full bg-black border-2 border-white/10 rounded-2xl py-5 pl-14 pr-6 text-sm outline-none focus:border-[#137fec] transition-all font-black text-white placeholder:text-slate-800" />
                        </div>
                    </div>

                    {error && <p className="text-red-500 text-[10px] font-black uppercase text-center tracking-widest bg-red-500/10 p-4 rounded-xl border border-red-500/20">{error}</p>}

                    <button type="submit" disabled={loading} className="w-full py-6 bg-[#137fec] text-white rounded-[1.5rem] font-black text-[11px] uppercase tracking-[0.4em] shadow-2xl shadow-blue-500/30 hover:bg-white hover:text-black hover:scale-[1.02] active:scale-95 transition-all">
                        {loading ? 'INITIATING CLEARANCE...' : 'AUTHORIZE ACCOUNT'}
                    </button>
                </form>

                <p className="text-center mt-12 text-slate-500 text-[9px] font-black">
                    Existing Record Locked? <Link href="/login" className="text-[#137fec] hover:text-white transition-colors ml-2 underline">Secure Sign In</Link>
                </p>
            </div>

            <style jsx global>{`
                .medical-grid {
                    background-size: 30px 30px;
                    background-image: linear-gradient(to right, rgba(19,127,236,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(19,127,236,0.05) 1px, transparent 1px);
                }
                @keyframes slide-down { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
                .animate-slide-down { animation: slide-down 0.4s ease-out forwards; }
            `}</style>
        </div>
    );
}
