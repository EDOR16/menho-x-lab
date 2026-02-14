"use client";

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function AboutPage() {
    return (
        <div className="pageWrapper">
            <Navbar />
            <main className="container" style={{ padding: '4rem 1rem', minHeight: '80vh' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '2rem', textAlign: 'center' }}>About Menho_X Lab</h1>

                <div className="glass-panel" style={{ padding: '3rem', borderRadius: 'var(--radius)', maxWidth: '800px', margin: '0 auto' }}>
                    <p style={{ fontSize: '1.2rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                        Menho_X Lab was founded with a single mission: to bridge the gap between advanced AI technology and everyday healthcare.
                    </p>
                    <p style={{ fontSize: '1.1rem', lineHeight: '1.7', opacity: 0.8 }}>
                        Inspired by the vision of accessible medicine, our platform empowers radiologists with state-of-the-art diagnostic tools while providing patients with a seamless way to connect with top-tier specialists. Whether you are a doctor looking for efficiency or a patient seeking care, Menho_X Lab is your partner in health.
                    </p>
                </div>

                <div style={{ marginTop: '4rem', textAlign: 'center' }}>
                    <h2 style={{ marginBottom: '2rem' }}>Our Values</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                        <div className="card">
                            <h3>Innovation</h3>
                            <p>Pushing the boundaries of what's possible in medical AI.</p>
                        </div>
                        <div className="card">
                            <h3>Accessibility</h3>
                            <p>Making premium healthcare available to everyone, everywhere.</p>
                        </div>
                        <div className="card">
                            <h3>Trust</h3>
                            <p>Your data security and medical accuracy are our top priorities.</p>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
