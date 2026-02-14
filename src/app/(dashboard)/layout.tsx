"use client";

import { useAuth } from '@/context/AuthContext';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // Ce layout ne doit pas interférer avec les sidebars spécifiques des pages Patient/Radiologue.
    // On le garde simple pour éviter les "doubles menus" et les noms codés en dur comme John Doe.
    return (
        <div className="min-h-screen bg-[#101922]">
            {children}
        </div>
    );
}
