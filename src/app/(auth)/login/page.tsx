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

    const { loginWithGoogle, loginWithApple, loginWithLinkedIn } = useAuth();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const targetPath = role === 'radiologist' ? '/doctor' : '/patient';

        try {
            await signInWithEmailAndPassword(auth, email, password);
            console.log("Connexion réussie");
            window.location.href = targetPath;
        } catch (error: any) {
            const errCode = error.code || "";
            const errMessage = error.message || "";

            console.error("Login Error:", { errCode, errMessage });

            // SI LA CLÉ EST INVALIDE -> Bypass pour le développement
            if (errCode.includes('api-key') || errMessage.includes('api-key') || errCode.includes('network')) {
                console.warn("⚠️ Mode Démo : Erreur technique Firebase, accès autorisé.");
                alert("SYSTÈME : Une erreur technique Firebase a été détectée (Clé API invalide), mais nous vous autorisons l'accès pour vos tests d'interface.");
                window.location.href = targetPath;
            } else if (errCode === 'auth/invalid-credential' || errCode === 'auth/user-not-found' || errCode === 'auth/wrong-password') {
                alert("Identifiants incorrects. Veuillez vérifier votre email et mot de passe.");
            } else {
                alert("Erreur de connexion : " + errMessage);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-[#101922] text-slate-100 flex flex-col items-center justify-center p-6 ai-grid relative overflow-hidden">
            <div className="absolute inset-0 medical-grid opacity-10 pointer-events-none"></div>

            <div className="relative z-10 flex items-center gap-3 mb-10">
                <div className="w-12 h-12 bg-[#137fec] rounded-xl flex items-center justify-center shadow-lg shadow-[#137fec]/20">
                    <span className="material-icons text-white text-3xl">biotech</span>
                </div>
                <span className="text-3xl font-bold tracking-tight text-white uppercase tracking-tighter">Menho_X <span className="text-[#137fec]">Lab</span></span>
            </div>

            <section className="w-full max-w-[480px] bg-[#1a242f]/80 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative z-10">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-black text-white mb-2 tracking-tight uppercase tracking-widest">Sign In</h1>
                    <p className="text-slate-400 font-medium text-sm">Secure Clinical Access</p>
                </div>

                {/* Role Selector */}
                <div className="flex p-1.5 bg-[#101922] rounded-2xl mb-8 border border-white/5">
                    <button
                        type="button"
                        onClick={() => setRole('radiologist')}
                        className={`flex-1 py-4 text-[9px] font-black uppercase tracking-[0.2em] rounded-xl transition-all ${role === 'radiologist' ? 'bg-[#137fec] text-white shadow-xl shadow-[#137fec]/30 scale-105' : 'text-slate-500 hover:text-white'}`}
                    >
                        Radiologist
                    </button>
                    <button
                        type="button"
                        onClick={() => setRole('patient')}
                        className={`flex-1 py-4 text-[9px] font-black uppercase tracking-[0.2em] rounded-xl transition-all ${role === 'patient' ? 'bg-[#137fec] text-white shadow-xl shadow-[#137fec]/30 scale-105' : 'text-slate-500 hover:text-white'}`}
                    >
                        Patient
                    </button>
                </div>

                {/* OAuth Buttons */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                    {[
                        { name: 'google', action: loginWithGoogle },
                        { name: 'apple', action: loginWithApple },
                        { name: 'linkedin', action: loginWithLinkedIn }
                    ].map((provider) => (
                        <button
                            key={provider.name}
                            type="button"
                            onClick={provider.action}
                            className="flex items-center justify-center py-4 bg-[#101922] border border-white/5 rounded-2xl hover:border-[#137fec]/50 transition-all group"
                        >
                            <Image
                                src={`/logos/${provider.name}.svg`}
                                alt={provider.name}
                                width={22}
                                height={22}
                                className="group-hover:scale-110 transition-transform opacity-60 group-hover:opacity-100"
                                onError={(e) => {
                                    // Fallback if logo not found
                                    (e.target as any).src = "https://www.gstatic.com/images/branding/product/1x/googleg_48dp.png";
                                }}
                            />
                        </button>
                    ))}
                </div>

                <div className="relative flex items-center gap-4 mb-8">
                    <div className="flex-1 h-px bg-white/5"></div>
                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">or use email</span>
                    <div className="flex-1 h-px bg-white/5"></div>
                </div>

                <form className="space-y-4" onSubmit={handleLogin}>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] ml-2">Email</label>
                        <input
                            required
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-[#101922] border-2 border-white/5 rounded-2xl p-4 text-white focus:outline-none focus:border-[#137fec] transition-all text-sm font-medium"
                            placeholder="your@email.com"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] ml-2">Password</label>
                        <input
                            required
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-[#101922] border-2 border-white/5 rounded-2xl p-4 text-white focus:outline-none focus:border-[#137fec] transition-all text-sm font-medium"
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        disabled={loading}
                        type="submit"
                        className="w-full py-5 bg-[#137fec] text-white font-black text-[10px] uppercase tracking-[0.4em] rounded-2xl shadow-xl shadow-[#137fec]/30 hover:scale-[1.02] active:scale-95 transition-all mt-4 disabled:opacity-50"
                    >
                        {loading ? "AUTHORIZING..." : "ENTER WORKSPACE"}
                    </button>
                </form>

                <p className="text-center text-slate-500 text-[10px] font-black uppercase tracking-widest pt-8">
                    New Specialist?{' '}
                    <Link href="/register" className="text-[#137fec] hover:underline ml-1">Register</Link>
                </p>
            </section>
        </main>
    );
}
