"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { doc, updateDoc, getDoc } from 'firebase/firestore';

const PLANS = [
    {
        id: 'starter',
        name: 'Starter Mensuel',
        price: '149',
        period: '/mois',
        features: ['10 Analyses IA par mois', 'Archive 30 jours', 'Support Standard', 'Accès Mobile'],
        color: 'border-white/10',
        popular: false
    },
    {
        id: 'premium',
        name: 'Premium Lab',
        price: '249',
        period: '/mois',
        features: ['Analyses IA Illimitées', 'Support DICOM Natif', 'Rapports IA Avancés', 'Multi-Spécialités', 'Cloud Sync 24/7'],
        color: 'border-[#137fec] shadow-[0_0_30px_rgba(19,127,236,0.2)]',
        popular: true
    },
    {
        id: 'annual',
        name: 'Enterprise Annuel',
        price: '2490',
        period: '/an',
        features: ['Tout le pack Premium', '2 Mois Gratuits', 'Accès Multi-Praticiens', 'Neural Core Prioritaire', 'Support VIP 24h'],
        color: 'border-white/10',
        popular: false
    }
];

export default function SubscriptionPage() {
    const { user, logout } = useAuth();
    const [currentSub, setCurrentSub] = useState('free');
    const [loading, setLoading] = useState(false);
    const [showPayment, setShowPayment] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState<any>(null);
    const [paymentStep, setPaymentStep] = useState(1); // 1: Select Method, 2: Process, 3: Success

    useEffect(() => {
        const fetchSub = async () => {
            if (!user) return;
            const userDoc = await getDoc(doc(db, "users", user.uid));
            if (userDoc.exists()) {
                setCurrentSub(userDoc.data().subscription || 'free');
            }
        };
        fetchSub();
    }, [user]);

    const handleSubscribe = (plan: any) => {
        setSelectedPlan(plan);
        setShowPayment(true);
        setPaymentStep(1);
    };

    const processPayment = async () => {
        setPaymentStep(2);
        // Simulation d'une latence réseau pour le paiement
        await new Promise(resolve => setTimeout(resolve, 3000));

        try {
            if (user) {
                await updateDoc(doc(db, "users", user.uid), {
                    subscription: selectedPlan.id,
                    subscriptionDate: new Date().toISOString()
                });
                setCurrentSub(selectedPlan.id);
                setPaymentStep(3);
                setTimeout(() => setShowPayment(false), 2000);
            }
        } catch (e) {
            console.error(e);
            setPaymentStep(1);
        }
    };

    return (
        <div className="bg-black text-white min-h-screen font-display flex flex-col relative overflow-hidden">
            <div className="absolute inset-0 medical-grid opacity-10 pointer-events-none"></div>

            <div className="flex h-screen overflow-hidden relative z-10">
                {/* Sidebar Identique au Dashboard */}
                <aside className="w-72 bg-[#050505] border-r border-white/10 flex flex-col">
                    <div className="p-6">
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="w-10 h-10 relative overflow-hidden rounded-lg shadow-lg shadow-blue-500/10">
                                <img src="/logo.png" alt="Logo" className="w-full h-full object-cover" />
                            </div>
                            <h1 className="text-xl font-black italic tracking-tighter text-white">Menho_X <span className="text-[#137fec]">Lab</span></h1>
                        </Link>
                    </div>

                    <nav className="flex-1 px-4 space-y-3 mt-8">
                        <Link className="flex items-center gap-4 px-4 py-4 text-slate-500 hover:text-white transition-all font-black text-[10px] uppercase tracking-wider" href="/doctor">
                            <span className="material-icons text-lg">dashboard</span>
                            Centre de Commandement
                        </Link>
                        <Link className="flex items-center gap-4 px-4 py-4 text-slate-500 hover:text-white transition-all font-black text-[10px] uppercase tracking-wider" href="/doctor/patients">
                            <span className="material-icons text-lg">person_search</span>
                            Données Patients
                        </Link>
                        <Link className="flex items-center gap-4 px-4 py-4 text-slate-500 hover:text-white transition-all font-black text-[10px] uppercase tracking-wider" href="/radiology">
                            <span className="material-icons text-lg">psychology</span>
                            Analyse IA
                        </Link>
                        <Link className="flex items-center gap-4 px-4 py-4 bg-[#137fec] text-white rounded-2xl font-black text-[10px] uppercase tracking-wider shadow-lg shadow-blue-500/20" href="/doctor/subscription">
                            <span className="material-icons text-lg">star</span>
                            Abonnement Premium
                        </Link>
                    </nav>

                    <div className="p-4 mt-auto">
                        <button onClick={logout} className="flex items-center gap-3 px-6 py-4 text-slate-500 hover:text-red-500 transition-colors w-full group">
                            <span className="material-icons text-sm">logout</span>
                            <span className="font-black text-[10px] uppercase tracking-widest">DÉCONNEXION</span>
                        </button>
                    </div>
                </aside>

                <main className="flex-1 overflow-y-auto p-12 custom-scrollbar">
                    <header className="mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#137fec]/10 text-[#137fec] text-[9px] font-black rounded-full border border-[#137fec]/20 mb-6">
                            <span className="material-icons text-xs">workspace_premium</span>
                            UPGRADE WORKSPACE
                        </div>
                        <h1 className="text-5xl font-black text-white italic tracking-tighter mb-4 uppercase">Plans de Souscription</h1>
                        <p className="text-slate-500 font-bold text-sm tracking-widest max-w-2xl">
                            Libérez la puissance totale du Neural Core. Accédez au support DICOM natif et aux analyses IA illimitées pour vos patients.
                        </p>
                    </header>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {PLANS.map((plan) => (
                            <div key={plan.id} className={`bg-[#0a0a0a] border-2 ${plan.color} rounded-[3rem] p-10 flex flex-col relative overflow-hidden group hover:scale-[1.02] transition-all duration-500`}>
                                {plan.popular && (
                                    <div className="absolute top-0 right-0 bg-[#137fec] text-white px-8 py-2 text-[8px] font-black uppercase tracking-[0.3em] origin-center rotate-45 translate-x-10 translate-y-5 shadow-xl">
                                        Recommandé
                                    </div>
                                )}

                                <h3 className="text-xl font-black text-white italic mb-2 uppercase">{plan.name}</h3>
                                <div className="flex items-baseline gap-1 mb-8">
                                    <span className="text-4xl font-black text-white italic">${plan.price}</span>
                                    <span className="text-slate-500 font-black text-[10px] uppercase tracking-widest">{plan.period}</span>
                                </div>

                                <div className="space-y-4 mb-10 flex-1">
                                    {plan.features.map((feat, idx) => (
                                        <div key={idx} className="flex items-center gap-3">
                                            <span className="material-icons text-[14px] text-emerald-500">check_circle</span>
                                            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{feat}</span>
                                        </div>
                                    ))}
                                </div>

                                <button
                                    onClick={() => handleSubscribe(plan)}
                                    disabled={currentSub === plan.id}
                                    className={`w-full py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${currentSub === plan.id ? 'bg-emerald-500/20 text-emerald-500 border border-emerald-500/30' : 'bg-[#137fec] hover:bg-white hover:text-black shadow-xl shadow-blue-500/20'}`}
                                >
                                    {currentSub === plan.id ? 'PLAN ACTUEL' : `ACTIVER ${plan.name}`}
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="mt-20 bg-white/5 border border-white/10 rounded-[2.5rem] p-12 flex items-center justify-between">
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 rounded-2xl bg-[#137fec] flex items-center justify-center shadow-2xl shadow-blue-500/30">
                                <span className="material-icons text-3xl text-white">security</span>
                            </div>
                            <div>
                                <h4 className="text-lg font-black text-white italic uppercase mb-1 tracking-tighter">Paiement 100% Sécurisé</h4>
                                <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Transactions chiffrées de bout en bout via protocole Menho_X Safe</p>
                            </div>
                        </div>
                        <div className="flex gap-6 opacity-30">
                            <span className="material-icons text-3xl">credit_card</span>
                            <span className="material-icons text-3xl">account_balance</span>
                            <span className="material-icons text-3xl">contactless</span>
                        </div>
                    </div>
                </main>
            </div>

            {/* Modal de Paiement de Luxe */}
            {showPayment && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl">
                    <div className="w-full max-w-md bg-[#0a0a0a] border border-white/10 rounded-[3rem] p-12 shadow-[0_0_100px_rgba(19,127,236,0.3)] relative overflow-hidden animate-slide-up">
                        {paymentStep === 1 && (
                            <div className="space-y-8">
                                <div className="text-center">
                                    <h2 className="text-2xl font-black text-white italic uppercase tracking-tighter mb-2">Finaliser l'Accord</h2>
                                    <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Plan : {selectedPlan.name} (${selectedPlan.price}{selectedPlan.period})</p>
                                </div>

                                <div className="space-y-3">
                                    <p className="text-[9px] font-black text-[#137fec] uppercase tracking-widest mb-2">Moyen de Paiement</p>
                                    <div className="grid grid-cols-1 gap-3">
                                        <button className="flex items-center justify-between p-5 bg-black border border-white/10 rounded-2xl hover:border-[#137fec] transition-all group">
                                            <div className="flex items-center gap-4">
                                                <span className="material-icons text-[#137fec]">credit_card</span>
                                                <span className="text-[10px] font-black uppercase tracking-widest">Carte Bancaire Hub</span>
                                            </div>
                                            <span className="material-icons text-[12px] opacity-0 group-hover:opacity-100">arrow_forward</span>
                                        </button>
                                        <button className="flex items-center justify-between p-5 bg-black border border-white/10 rounded-2xl hover:border-[#137fec] transition-all group">
                                            <div className="flex items-center gap-4">
                                                <span className="material-icons text-blue-400">account_balance_wallet</span>
                                                <span className="text-[10px] font-black uppercase tracking-widest">PayPal Terminal</span>
                                            </div>
                                            <span className="material-icons text-[12px] opacity-0 group-hover:opacity-100">arrow_forward</span>
                                        </button>
                                    </div>
                                </div>

                                <button onClick={processPayment} className="w-full py-6 bg-[#137fec] text-white rounded-2xl font-black text-[11px] uppercase tracking-[0.4em] shadow-2xl shadow-blue-500/30 hover:bg-white hover:text-black transition-all mt-4">
                                    AUTORISER LA TRANSACTION
                                </button>
                                <button onClick={() => setShowPayment(false)} className="w-full text-[9px] font-black text-slate-600 uppercase tracking-widest hover:text-white transition-colors">ANNULER</button>
                            </div>
                        )}

                        {paymentStep === 2 && (
                            <div className="flex flex-col items-center justify-center py-20 gap-8">
                                <div className="relative">
                                    <div className="w-24 h-24 border-4 border-[#137fec]/20 border-t-[#137fec] rounded-full animate-spin"></div>
                                    <span className="material-icons text-3xl text-[#137fec] absolute inset-0 flex items-center justify-center">sync</span>
                                </div>
                                <div className="text-center">
                                    <p className="text-[12px] font-black text-white uppercase tracking-[0.4em] animate-pulse">Traitement Sécurisé...</p>
                                    <p className="text-[8px] text-slate-500 font-black uppercase mt-2 tracking-widest italic">NE PAS FERMER LA FENÊTRE</p>
                                </div>
                            </div>
                        )}

                        {paymentStep === 3 && (
                            <div className="flex flex-col items-center justify-center py-20 gap-8 animate-slide-up">
                                <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(16,185,129,0.5)]">
                                    <span className="material-icons text-5xl text-white">verified</span>
                                </div>
                                <div className="text-center">
                                    <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter mb-2">Autorisation Réussie</h3>
                                    <p className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">Bienvenue au niveau {selectedPlan.name}</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            <style jsx global>{`
                .medical-grid {
                    background-size: 40px 40px;
                    background-image: radial-gradient(rgba(19,127,236,0.15) 1px, transparent 1px);
                }
                .custom-scrollbar::-webkit-scrollbar { width: 4px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(19,127,236,0.2); border-radius: 10px; }
                @keyframes slide-up { from { transform: translateY(30px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
                .animate-slide-up { animation: slide-up 0.4s ease-out forwards; }
            `}</style>
        </div>
    );
}
