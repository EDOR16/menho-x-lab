"use client";

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function ContactPage() {
    return (
        <div className="pageWrapper">
            <Navbar />
            <main className="container" style={{ padding: '4rem 1rem', minHeight: '80vh' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '1rem', textAlign: 'center' }}>Contact Us</h1>
                <p style={{ textAlign: 'center', marginBottom: '4rem', opacity: 0.7 }}>We'd love to hear from you.</p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', maxWidth: '1000px', margin: '0 auto' }}>
                    {/* Contact Info & Socials */}
                    <div>
                        <h2 style={{ marginBottom: '1.5rem' }}>Get in Touch</h2>
                        <p style={{ marginBottom: '2rem', lineHeight: '1.6' }}>
                            Have questions about our AI tools or subscription plans? Our team is here to help.
                        </p>

                        <div className="card" style={{ marginBottom: '2rem' }}>
                            <h3 style={{ marginBottom: '1rem' }}>Connect with Menho_X</h3>
                            <p style={{ marginBottom: '1rem' }}>Follow our journey and get health tips on YouTube.</p>
                            <Link
                                href="https://www.youtube.com/@Menho_X"
                                target="_blank"
                                className="btn btn-primary"
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                            >
                                📺 Visit Menho_X on YouTube
                            </Link>
                        </div>

                        <div>
                            <p><strong>Email:</strong> support@menhoxlab.com</p>
                            <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <form className="glass-panel" style={{ padding: '2rem', borderRadius: 'var(--radius)' }}>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Name</label>
                            <input type="text" className="input" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }} placeholder="Your Name" />
                        </div>

                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email</label>
                            <input type="email" className="input" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }} placeholder="you@example.com" />
                        </div>

                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Message</label>
                            <textarea rows={5} className="input" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)', fontFamily: 'inherit' }} placeholder="How can we help?"></textarea>
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
                    </form>
                </div>
            </main>
            <Footer />
        </div>
    );
}
