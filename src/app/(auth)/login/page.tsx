"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/context/AuthContext';
import { auth } from '@/lib/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';

export default function LoginPage() {
    const [role, setRole] = useState<'radiologist' | 'patient'>('radiologist');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [configError, setConfigError] = useState<string | null>(null);

    const { loginWithGoogle } = useAuth();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setConfigError(null);

        const targetPath = role === 'radiologist' ? '/doctor' : '/patient';

        try {
            await signInWithEmailAndPassword(auth, email, password);
            window.location.href = targetPath;
        } catch (error: any) {
            console.error("Firebase Auth Error Full:", error);

            // Extraction sécurisée des informations d'erreur
            const errCode = error?.code || "unknown";
            const errMessage = error?.message || "Une erreur inattendue est survenue.";

            console.error(`Firebase Auth Error Details: Code=[${errCode}], Message=[${errMessage}]`);

            if (errCode === 'auth/invalid-credential' ||
                errCode === 'auth/user-not-found' ||
                errCode === 'auth/wrong-password' ||
                errCode === 'auth/invalid-email') {
                alert("Identifiants incorrects. Ce compte n'est probablement pas encore inscrit ou le mot de passe est faux.");
            } else if (errCode.includes('api-key') || errCode.includes('invalid-api-key')) {
                setConfigError("La Clé API Firebase est invalide. Veuillez vérifier votre fichier .env.");
            } else if (errCode === 'auth/network-request-failed') {
                setConfigError("Erreur réseau ou domaine non autorisé. Vérifiez votre connexion.");
            } else if (errCode === 'auth/too-many-requests') {
                alert("Trop de tentatives infructueuses. Le compte est temporairement bloqué. Réessayez plus tard.");
            } else {
                // Si l'objet error est vide ({}), on affiche un message d'aide général
                alert("Échec de l'autorisation. Détails : " + (errCode !== "unknown" ? errCode : "Vérifiez vos identifiants ou votre connexion."));
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-black text-slate-100 flex flex-col items-center justify-center p-6 relative overflow-hidden">
            <div className="absolute inset-0 medical-grid opacity-10 pointer-events-none"></div>

            <div className="relative z-10 flex items-center gap-3 mb-10">
                <div className="w-12 h-12 relative overflow-hidden rounded-xl shadow-lg shadow-blue-500/10">
                    <Image src="/logo.png" alt="Logo" fill className="object-cover" />
                </div>
                <span className="text-3xl font-black italic tracking-tighter text-white">Menho_X <span className="text-[#137fec]">Lab</span></span>
            </div>

            <section className="w-full max-w-[480px] bg-[#050505] border border-white/10 rounded-[3rem] p-10 md:p-14 shadow-2xl relative z-10 transition-all hover:border-[#137fec]/30">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-black text-white mb-2 tracking-tighter italic">Sign In</h1>
                    <p className="text-slate-500 font-black text-[10px] tracking-[0.4em]">Secure Access Required</p>
                </div>

                {configError && (
                    <div className="bg-red-500/20 border border-red-500/50 p-6 rounded-[2rem] mb-10 flex items-start gap-4 animate-pulse">
                        <span className="material-icons text-red-500">warning</span>
                        <div className="text-[11px] font-black text-white leading-relaxed tracking-widest">
                            {configError}
                            <div className="mt-3 text-red-400 font-bold lowercase">Vérifiez Firebase Console &gt; Settings</div>
                        </div>
                    </div>
                )}

                <div className="flex p-1.5 bg-black rounded-[2rem] mb-10 border border-white/10">
                    <button type="button" onClick={() => setRole('radiologist')} className={`flex-1 py-4 text-[9px] font-black rounded-[1.5rem] transition-all ${role === 'radiologist' ? 'bg-[#137fec] text-white shadow-xl shadow-blue-500/20' : 'text-slate-500 hover:text-white'}`}>Specialist</button>
                    <button type="button" onClick={() => setRole('patient')} className={`flex-1 py-4 text-[9px] font-black rounded-[1.5rem] transition-all ${role === 'patient' ? 'bg-[#137fec] text-white shadow-xl shadow-blue-500/20' : 'text-slate-500 hover:text-white'}`}>Patient</button>
                </div>

                <form className="space-y-8" onSubmit={handleLogin}>
                    <div className="space-y-3">
                        <label className="text-[9px] font-black text-[#137fec] tracking-[0.4em] ml-2">Identity Hub</label>
                        <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-black border-2 border-white/10 rounded-2xl p-5 text-white focus:outline-none focus:border-[#137fec] transition-all text-sm font-bold placeholder:text-slate-800" placeholder="NAME@CLINIC.COM" />
                    </div>

                    <div className="space-y-3">
                        <label className="text-[9px] font-black text-[#137fec] tracking-[0.4em] ml-2">Security Hash</label>
                        <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-black border-2 border-white/10 rounded-2xl p-5 text-white focus:outline-none focus:border-[#137fec] transition-all text-sm font-bold placeholder:text-slate-800" placeholder="••••••••" />
                    </div>

                    <button disabled={loading} type="submit" className="w-full py-6 bg-[#137fec] text-white font-black text-[11px] rounded-[1.5rem] shadow-2xl shadow-blue-500/40 hover:bg-white hover:text-black hover:scale-[1.02] active:scale-95 transition-all mt-4 disabled:opacity-50">
                        {loading ? "VALIDATING..." : "AUTHORIZE TRANSMISSION"}
                    </button>
                </form>

                <div className="mt-12 border-t border-white/5 pt-10">
                    <button type="button" onClick={loginWithGoogle} className="w-full flex items-center justify-center gap-4 py-5 bg-black border-2 border-white/10 rounded-2xl hover:border-[#137fec] transition-all group">
                        <Image src="/logos/google.svg" alt="Google" width={18} height={18} className="opacity-50 group-hover:opacity-100" />
                        <span className="text-[9px] font-black text-slate-500 group-hover:text-white uppercase tracking-widest">Connect via Neural ID</span>
                    </button>
                </div>

                <p className="text-center text-slate-500 text-[9px] font-black mt-10">
                    Missing Clearing? <Link href="/register" className="text-[#137fec] hover:text-white transition-colors ml-2 underline">Establish Record</Link>
                </p>
            </section>
        </main>
    );
}
