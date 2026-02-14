"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/context/AuthContext';
import { auth, db } from '@/lib/firebase';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

export default function RegisterPage() {
    const [role, setRole] = useState<'patient' | 'radiologist'>('radiologist');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const targetPath = role === 'radiologist' ? '/doctor' : '/patient';

        try {
            // 1. Création du compte Auth
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // 2. Mise à jour du profil (displayName)
            await updateProfile(user, { displayName: name });

            // 3. ENREGISTREMENT OFFICIEL DANS FIRESTORE
            await setDoc(doc(db, "users", user.uid), {
                uid: user.uid,
                name: name,
                email: email,
                role: role,
                createdAt: serverTimestamp(),
                status: 'active'
            });

            console.log("Compte créé et rôle enregistré dans Firestore");
            window.location.href = targetPath;

        } catch (error: any) {
            const errCode = error.code || "";
            const errMessage = error.message || "";

            console.error("Registration Error:", { errCode, errMessage });

            // BYPASS POUR LE DÉVELOPPEMENT (Si clé API invalide ou Firestore bloqué)
            if (errCode.includes('api-key') || errMessage.includes('api-key') || errCode.includes('network') || errCode.includes('permission-denied')) {
                console.warn("⚠️ Bypass activé : Erreur Firebase détectée.");
                alert("SYSTÈME : Accès autorisé en mode Démo technique (Erreur Firebase : " + errCode + ")");
                window.location.href = targetPath;
            } else if (errCode === 'auth/email-already-in-use') {
                alert("Cet email est déjà utilisé par un autre compte.");
            } else {
                alert("Erreur d'inscription : " + errMessage);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-[#101922] text-slate-100 flex flex-col items-center justify-center p-6 ai-grid relative overflow-hidden">
            <div className="absolute inset-0 medical-grid opacity-10 pointer-events-none"></div>

            <div className="relative z-10 flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-[#137fec] rounded-xl flex items-center justify-center shadow-lg shadow-[#137fec]/20">
                    <span className="material-icons text-white text-3xl">biotech</span>
                </div>
                <span className="text-3xl font-bold tracking-tight text-white uppercase tracking-tighter">Menho_X <span className="text-[#137fec]">Lab</span></span>
            </div>

            <section className="w-full max-w-[520px] bg-[#1a242f]/80 backdrop-blur-xl border border-white/5 rounded-[3rem] p-10 md:p-14 shadow-2xl relative z-10 overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#137fec]/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>

                <div className="text-center mb-10">
                    <h1 className="text-3xl font-black text-white mb-2 tracking-tight uppercase tracking-widest">Create Profile</h1>
                    <p className="text-slate-500 font-bold text-[10px] uppercase tracking-[0.4em]">Register in the medical network</p>
                </div>

                <div className="flex p-1.5 bg-[#101922] rounded-2xl mb-10 border border-white/5 relative">
                    <button
                        type="button"
                        onClick={() => setRole('radiologist')}
                        className={`flex-1 py-4 text-[9px] font-black uppercase tracking-[0.2em] rounded-xl transition-all z-10 ${role === 'radiologist' ? 'text-white' : 'text-slate-500 hover:text-white'}`}
                    >
                        Radiologist
                    </button>
                    <button
                        type="button"
                        onClick={() => setRole('patient')}
                        className={`flex-1 py-4 text-[9px] font-black uppercase tracking-[0.2em] rounded-xl transition-all z-10 ${role === 'patient' ? 'text-white' : 'text-slate-500 hover:text-white'}`}
                    >
                        Patient
                    </button>
                    <div className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-[#137fec] rounded-xl transition-all duration-300 shadow-lg shadow-[#137fec]/30 ${role === 'radiologist' ? 'left-1.5' : 'left-[calc(50%+3px)]'}`}></div>
                </div>

                <form className="space-y-6" onSubmit={handleRegister}>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] ml-2">Full Name</label>
                        <input
                            required
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-[#101922] border-2 border-white/5 rounded-2xl p-5 text-white focus:outline-none focus:border-[#137fec] transition-all text-sm font-medium"
                            placeholder="John Doe"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] ml-2">Email</label>
                            <input
                                required
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-[#101922] border-2 border-white/5 rounded-2xl p-5 text-white focus:outline-none focus:border-[#137fec] transition-all text-sm font-medium"
                                placeholder="name@clinic.com"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] ml-2">Password</label>
                            <input
                                required
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-[#101922] border-2 border-white/5 rounded-2xl p-5 text-white focus:outline-none focus:border-[#137fec] transition-all text-sm font-medium"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <button
                        disabled={loading}
                        type="submit"
                        className="w-full py-6 bg-[#137fec] text-white font-black text-[11px] uppercase tracking-[0.4em] rounded-2xl shadow-xl shadow-[#137fec]/20 hover:scale-[1.02] active:scale-95 transition-all mt-6"
                    >
                        {loading ? "INITIALIZING..." : "GENERATE WORKSPACE"}
                    </button>
                </form>

                <p className="text-center text-slate-500 text-[10px] font-black uppercase tracking-widest pt-10">
                    Already registered?{' '}
                    <Link href="/login" className="text-[#137fec] hover:underline ml-1">Login</Link>
                </p>
            </section>
        </main>
    );
}
