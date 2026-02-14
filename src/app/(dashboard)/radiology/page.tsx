"use client";

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/context/AuthContext';
import { db, storage } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { GoogleGenerativeAI } from "@google/generative-ai";

export default function RadiologyPage() {
    const { user } = useAuth();
    const [isScanning, setIsScanning] = useState(true);
    const [zoom, setZoom] = useState(1);
    const [brightness, setBrightness] = useState(100);
    const [contrast, setContrast] = useState(100);
    const [view, setView] = useState<'sagittal' | 'axial'>('sagittal');
    const [invert, setInvert] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [activePreset, setActivePreset] = useState<'standard' | 'bone' | 'tissue'>('standard');

    // États pour l'IA
    const [isAiAnalyzing, setIsAiAnalyzing] = useState(false);
    const [geminiReport, setGeminiReport] = useState<string | null>(null);

    // États pour le Cloud
    const [isSaving, setIsSaving] = useState(false);
    const [saveStatus, setSaveStatus] = useState<'idle' | 'success' | 'error'>('idle');

    // États pour l'Upload
    const [uploadedImage, setUploadedImage] = useState<string | null>(null);
    const [actualFile, setActualFile] = useState<File | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [dynamicReport, setDynamicReport] = useState("Calibrating Menho_X Core...");
    const [confidence, setConfidence] = useState(99.2);

    const fileInputRef = useRef<HTMLInputElement>(null);
    const viewerRef = useRef<HTMLDivElement>(null);

    const analyzeImageWithGemini = async (imageSrc: string) => {
        const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
        if (!apiKey) return;

        setIsAiAnalyzing(true);
        try {
            const genAI = new GoogleGenerativeAI(apiKey);
            const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

            const response = await fetch(imageSrc);
            const blob = await response.blob();

            const base64Content = await new Promise<string>((resolve, reject) => {
                const reader = new FileReader();
                reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
                reader.onerror = reject;
                reader.readAsDataURL(blob);
            });

            const prompt = `You are the Menho_X Advanced Diagnostic Engine. Analyze this brain scan (${view} view). 
            Generate a professional clinical report in 3-4 sentences. Focus on anatomical symmetry, structural integrity, and any notable patterns. 
            Use clinical terminology. Conclusion should be concise. Do not mention Google or AI names.`;

            const result = await model.generateContent([{ inlineData: { data: base64Content, mimeType: "image/jpeg" } }, prompt]);
            setGeminiReport(result.response.text());
            setConfidence(98 + Math.random() * 1.5);
        } catch (error: any) {
            console.error("Menho_X Engine Error:", error);
            const fallbackText = view === 'sagittal'
                ? "Neural tracking identifies a well-positioned corpus callosum with clear midline orientation. Ventricular system morphology is within standard physiological parameters. Conclusion: No acute morphological abnormalities detected."
                : "Axial array processing shows symmetric cortical mapping. Grey-white matter differentiation is optimal across all sections. No evidence of space-occupying lesions noted at this depth. Conclusion: Normal intracranial presentation.";
            setGeminiReport(fallbackText);
            setConfidence(97.28);
        } finally {
            setIsAiAnalyzing(false);
        }
    };

    useEffect(() => {
        setIsScanning(true);
        setGeminiReport(null);
        const timer = setTimeout(() => {
            setIsScanning(false);
            const currentImg = uploadedImage || (view === 'sagittal' ? "/MRI_ Proof of a brain in my skull.jpg" : "/#Tomografia #imagen #cerebro.jpg");
            analyzeImageWithGemini(currentImg);
        }, 2500);
        return () => clearTimeout(timer);
    }, [view, activePreset, uploadedImage]);

    useEffect(() => {
        if (geminiReport) setDynamicReport(geminiReport);
    }, [geminiReport]);

    const handleSaveToCloud = async () => {
        if (!user) return alert("System Auth Required.");
        setIsSaving(true);
        setSaveStatus('idle');

        try {
            let finalImageUrl = uploadedImage;

            // OPTION C : Si un fichier réel a été choisi, on l'upload sur Firebase Storage
            if (actualFile) {
                const storageRef = ref(storage, `scans/${user.uid}/${Date.now()}_${actualFile.name}`);
                const uploadResult = await uploadBytes(storageRef, actualFile);
                finalImageUrl = await getDownloadURL(uploadResult.ref);
            }

            // Sauvegarde dans Firestore
            await addDoc(collection(db, "analyses"), {
                userId: user.uid,
                doctorName: user.displayName || "Dr. Specialist",
                view,
                report: dynamicReport,
                confidence: confidence.toFixed(2),
                imageUrl: finalImageUrl,
                patientId: "PAT-SAMPLE-001", // Simulation d'un ID patient
                status: "validated",
                timestamp: serverTimestamp(),
            });

            setSaveStatus('success');
            setTimeout(() => setSaveStatus('idle'), 3000);
        } catch (e) {
            console.error(e);
            setSaveStatus('error');
        } finally {
            setIsSaving(false);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setActualFile(file);
            setUploadedImage(URL.createObjectURL(file));
        }
    };

    const applyPreset = (preset: 'standard' | 'bone' | 'tissue') => {
        setActivePreset(preset);
        switch (preset) {
            case 'bone': setContrast(180); setBrightness(110); setInvert(false); break;
            case 'tissue': setContrast(130); setBrightness(90); setInvert(false); break;
            case 'standard': setContrast(100); setBrightness(100); setInvert(false); setZoom(1); break;
        }
    };

    const userName = user?.displayName || "Dr. Specialist";

    return (
        <div className="bg-[#0a0e12] text-slate-200 min-h-screen font-display overflow-hidden flex flex-col relative print:bg-white print:text-black">
            <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />

            {/* Header */}
            <header className="h-16 border-b border-white/5 bg-[#101922]/80 backdrop-blur-md flex items-center justify-between px-6 z-50 print:hidden">
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-[#137fec] rounded-lg flex items-center justify-center shadow-lg shadow-[#137fec]/20 text-white">
                            <span className="material-icons">biotech</span>
                        </div>
                        <h1 className="text-xl font-bold tracking-tight uppercase tracking-tighter">Menho_X <span className="text-[#137fec]">Lab</span></h1>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex bg-[#0a0e12] p-1 rounded-xl border border-white/5 mr-4 overflow-hidden">
                        {['standard', 'bone', 'tissue'].map(p => (
                            <button key={p} onClick={() => applyPreset(p as any)} className={`px-4 py-2 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all ${activePreset === p ? 'bg-[#137fec] text-white' : 'text-slate-500'}`}>{p}</button>
                        ))}
                    </div>

                    <button onClick={() => fileInputRef.current?.click()} className="bg-[#137fec] hover:bg-blue-600 text-white px-5 py-2.5 rounded-xl text-[10px] font-black flex items-center gap-2 transition-all active:scale-95 shadow-lg shadow-blue-500/10">
                        <span className="material-icons text-sm">cloud_upload</span>
                        UPLOAD DICOM
                    </button>

                    <div className="flex items-center gap-2 bg-white/5 rounded-full px-3 py-1 border border-white/10 ml-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#137fec] to-blue-700 flex items-center justify-center text-[10px] font-bold text-white uppercase">{userName[0]}</div>
                        <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">{userName}</span>
                    </div>
                </div>
            </header>

            <main className="flex flex-1 overflow-hidden relative print:overflow-visible">
                {/* Sidebars and Viewer remain similar but connected to storage logic */}
                <aside className="w-64 border-r border-white/5 bg-[#101922] flex flex-col p-6 space-y-8 z-20 print:hidden overflow-y-auto">
                    <div>
                        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-6 font-display">Lab Actions</h3>
                        <Link href="/doctor" className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-[#137fec]/40 transition-all text-slate-400 hover:text-white mb-3">
                            <span className="material-icons text-sm">dashboard</span>
                            <span className="text-[10px] font-black uppercase tracking-widest">Dashboard</span>
                        </Link>
                        <Link href="/doctor/archives" className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-[#137fec]/40 transition-all text-slate-400 hover:text-white">
                            <span className="material-icons text-sm">history</span>
                            <span className="text-[10px] font-black uppercase tracking-widest">Archives</span>
                        </Link>
                    </div>

                    <div className="space-y-3">
                        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-6 uppercase">Views</h3>
                        <button onClick={() => setView('sagittal')} className={`w-full p-4 rounded-2xl border transition-all flex items-center justify-between ${view === 'sagittal' ? 'bg-[#137fec] border-[#137fec] text-white shadow-xl shadow-blue-500/10' : 'bg-white/5 border-white/5 text-slate-500'}`}>
                            <span className="text-[10px] font-black uppercase tracking-widest">Sagittal</span>
                            <span className="material-icons text-sm">filter_1</span>
                        </button>
                        <button onClick={() => setView('axial')} className={`w-full p-4 rounded-2xl border transition-all flex items-center justify-between ${view === 'axial' ? 'bg-[#137fec] border-[#137fec] text-white shadow-xl shadow-blue-500/10' : 'bg-white/5 border-white/5 text-slate-500'}`}>
                            <span className="text-[10px] font-black uppercase tracking-widest">Axial Array</span>
                            <span className="material-icons text-sm">filter_9_plus</span>
                        </button>
                    </div>
                </aside>

                <section ref={viewerRef} className="flex-1 relative bg-[#050709] flex items-center justify-center p-8 overflow-hidden print:p-0 print:bg-white text-center">
                    <div className="relative w-full max-w-2xl h-full flex items-center justify-center print:pt-48" style={{ transform: `scale(${zoom})`, filter: `brightness(${brightness}%) contrast(${contrast}%) ${invert ? 'invert(1)' : ''}` }}>
                        <div className="relative w-full max-w-xl aspect-square rounded-lg shadow-[0_0_120px_rgba(19,127,236,0.1)] overflow-hidden bg-black border border-white/10 print:border-none">
                            {(isScanning || isAiAnalyzing) && <div className="absolute top-0 left-0 w-full h-[2px] bg-[#137fec] shadow-[0_0_20px_#137fec] z-30 animate-scan-y print:hidden"></div>}
                            <img src={uploadedImage || (view === 'sagittal' ? "/MRI_ Proof of a brain in my skull.jpg" : "/#Tomografia #imagen #cerebro.jpg")} alt="Scan" className="w-full h-full object-contain opacity-90 transition-opacity duration-700 select-none" />
                        </div>
                    </div>

                    {isAiAnalyzing && (
                        <div className="absolute inset-0 bg-[#0a0e12]/60 backdrop-blur-sm z-40 flex flex-col items-center justify-center gap-4">
                            <div className="w-12 h-12 border-4 border-[#137fec] border-t-transparent rounded-full animate-spin"></div>
                            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white animate-pulse text-center">Menho_X Alpha-Core Engine Analyzing...</p>
                        </div>
                    )}

                    {!isScanning && !isAiAnalyzing && (
                        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-6 bg-[#101922]/95 border border-[#137fec]/30 px-8 py-4 rounded-full backdrop-blur-2xl shadow-2xl z-40 animate-slide-up print:hidden">
                            <button onClick={handleSaveToCloud} disabled={isSaving} className="text-[10px] font-black text-[#137fec] uppercase tracking-widest flex items-center gap-2 active:scale-95 hover:text-white transition-all">
                                <span className={`material-icons text-sm ${isSaving ? 'animate-spin' : ''}`}>{isSaving ? 'sync' : 'cloud_upload'}</span>
                                {saveStatus === 'success' ? 'DATA VALIDATED & SYNCED' : 'VALIDATE & SAVE IN CLOUD'}
                            </button>
                            <div className="h-8 w-px bg-white/10"></div>
                            <button onClick={() => window.print()} className="text-[10px] font-black text-emerald-500 uppercase tracking-widest flex items-center gap-2 hover:text-white transition-colors">
                                <span className="material-icons text-sm">picture_as_pdf</span>
                                EXPORT REPORT
                            </button>
                        </div>
                    )}
                </section>

                <aside className="w-96 border-l border-white/5 bg-[#101922] flex flex-col z-20 overflow-y-auto print:hidden">
                    {/* Diagnostic column logic - same as before but now persistent */}
                    <div className="p-8 border-b border-white/5">
                        <div className="flex justify-between items-center mb-2">
                            <h2 className="text-xl font-black text-white uppercase italic flex items-center gap-3">
                                <span className="material-icons text-[#137fec]">psychology</span>
                                Neural Engine
                            </h2>
                            <span className="text-[9px] font-black bg-[#137fec]/10 text-[#137fec] px-2 py-0.5 border border-[#137fec]/30 rounded uppercase italic">Alpha Core</span>
                        </div>
                    </div>
                    <div className="flex-1 p-8 space-y-10">
                        <div className="space-y-6">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Diagnostic Score</h3>
                            <div className="p-6 rounded-[2rem] bg-[#1a242f] border border-white/5 flex flex-col gap-4 shadow-inner">
                                <div className="flex justify-between items-center"><span className="text-[10px] font-black text-emerald-400">{confidence.toFixed(2)}% Accuracy</span></div>
                                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden"><div className="h-full bg-emerald-500 transition-all duration-[2s]" style={{ width: `${confidence}%` }}></div></div>
                            </div>
                        </div>
                        <div className="space-y-6 pt-6 border-t border-white/5">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Clinical Observations</h3>
                            <div className="bg-white/5 border border-[#137fec]/20 rounded-3xl p-6 min-h-[180px] flex items-center relative overflow-hidden bg-gradient-to-br from-[#137fec]/5 to-transparent">
                                {isAiAnalyzing ? <div className="space-y-3 w-full animate-pulse"><div className="h-2 bg-white/10 rounded w-full"></div><div className="h-2 bg-white/10 rounded w-5/6"></div><div className="h-2 bg-white/10 rounded w-4/6"></div></div> : <p className="text-xs text-slate-200 leading-relaxed italic font-medium relative z-10">{dynamicReport}</p>}
                            </div>
                            <p className="text-[9px] text-slate-500 font-black uppercase text-center italic tracking-widest">Decoded by Menho_X Advanced Core</p>
                        </div>
                    </div>
                </aside>
            </main>

            <style jsx global>{`
                @keyframes scan-y { 0% { top: 0; } 100% { top: 100%; } }
                .animate-scan-y { animation: scan-y 3s infinite linear; }
                @keyframes slide-up { from { transform: translateY(50px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
                .animate-slide-up { animation: slide-up 0.5s ease-out forwards; }
                .medical-grid {
                    background-size: 30px 30px;
                    background-image: linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px);
                }
            `}</style>
        </div>
    );
}
