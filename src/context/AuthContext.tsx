"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
    onAuthStateChanged,
    signInWithPopup,
    signOut,
    User,
    GoogleAuthProvider,
    OAuthProvider
} from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { useRouter } from "next/navigation";

interface AuthContextType {
    user: User | null;
    loading: boolean;
    loginWithGoogle: () => Promise<void>;
    loginWithApple: () => Promise<void>;
    loginWithLinkedIn: () => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    const handleSocialLogin = async (provider: GoogleAuthProvider | OAuthProvider, name: string) => {
        try {
            await signInWithPopup(auth, provider);
            // Par défaut, redirige vers le dashboard patient (ou détecte le rôle via Firestore plus tard)
            router.push("/patient");
        } catch (error: any) {
            console.error(`${name} Login Error:`, error);
            if (error.code === 'auth/popup-blocked') {
                alert("La fenêtre de connexion a été bloquée. Veuillez autoriser les pop-ups.");
            } else if (error.code.includes('api-key') || error.code.includes('configuration')) {
                alert(`Configuration Firebase manquante pour ${name}. Veuillez configurer votre console Firebase.`);
            } else {
                alert(`Erreur de connexion ${name} : ` + error.message);
            }
        }
    };

    const loginWithGoogle = () => handleSocialLogin(googleProvider, "Google");

    const loginWithApple = () => {
        const provider = new OAuthProvider('apple.com');
        return handleSocialLogin(provider, "Apple");
    };

    const loginWithLinkedIn = async () => {
        // LinkedIn demande souvent Clearbit ou une fonction backend OIDC spécifique
        alert("INFO : La connexion LinkedIn nécessite une configuration OIDC spécifique dans votre console Firebase.");
    };

    const logout = async () => {
        try {
            await signOut(auth);
            router.push("/");
        } catch (error) {
            console.error("Logout error", error);
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, loginWithGoogle, loginWithApple, loginWithLinkedIn, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
