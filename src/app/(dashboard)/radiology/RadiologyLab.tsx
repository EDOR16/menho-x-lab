"use client";

import dynamic from 'next/dynamic';

const RadiologyLab = dynamic(() => import('./RadiologyLab'), {
    ssr: false,
    loading: () => (
        <div className="bg-black min-h-screen flex items-center justify-center">
            <div className="flex flex-col items-center gap-6">
                <div className="w-16 h-16 border-4 border-[#137fec]/20 border-t-[#137fec] rounded-full animate-spin"></div>
                <p className="text-[#137fec] font-black text-[10px] uppercase tracking-[0.4em] animate-pulse">Initialisation du Neural Core...</p>
            </div>
        </div>
    )
});

export default function Page() {
    return <RadiologyLab />;
}
