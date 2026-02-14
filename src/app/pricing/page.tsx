"use client";

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './pricing.module.css';

export default function PricingPage() {
    const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

    const isAnnual = billingCycle === 'annual';

    return (
        <div className="pageWrapper">
            <Navbar />

            <main className={styles.main}>
                <div className="container">
                    <div className={styles.header}>
                        <h1 className={styles.title}>Simple, Transparent Pricing</h1>
                        <p className={styles.subtitle}>Choose the plan that fits your needs.</p>

                        <div className={styles.toggleContainer}>
                            <button
                                className={`${styles.toggleBtn} ${!isAnnual ? styles.active : ''}`}
                                onClick={() => setBillingCycle('monthly')}
                            >
                                Monthly
                            </button>
                            <button
                                className={`${styles.toggleBtn} ${isAnnual ? styles.active : ''}`}
                                onClick={() => setBillingCycle('annual')}
                            >
                                Annual <span className={styles.discountBadge}>-20%</span>
                            </button>
                        </div>
                    </div>

                    <div className={styles.grid}>
                        {/* Patient Plans */}
                        <div className="card" style={{ padding: '2rem' }}>
                            <h3 className={styles.planName}>Basic Patient</h3>
                            <div className={styles.price}>Free</div>
                            <p style={{ marginBottom: '1.5rem', opacity: 0.8 }}>Essential tools for everyone.</p>
                            <ul className={styles.features}>
                                <li>✓ Find Doctors & Specialists</li>
                                <li>✓ Book Appointments</li>
                                <li>✓ Basic Health Profile</li>
                            </ul>
                            <button className="btn btn-outline" style={{ width: '100%' }}>Get Started</button>
                        </div>

                        <div className={`${styles.card} ${styles.premiumCard}`} style={{ padding: '2.5rem' }}>
                            <h3 className={styles.planName}>Premium Health</h3>
                            <div className={styles.price}>
                                ${isAnnual ? '7.99' : '9.99'}
                                <span className={styles.period}>/mo</span>
                            </div>
                            <p style={{ marginBottom: '1.5rem', opacity: 0.8 }}>
                                {isAnnual ? 'Billed $95.88 yearly' : 'Billed monthly'}
                            </p>
                            <ul className={styles.features}>
                                <li>✓ Priority Booking</li>
                                <li>✓ Unlimited Medical Records</li>
                                <li>✓ AI Health Insights</li>
                                <li>✓ 24/7 Chat Support</li>
                            </ul>
                            <button className="btn btn-primary" style={{ width: '100%' }}>
                                {isAnnual ? 'Start Free Trial' : 'Subscribe Now'}
                            </button>
                        </div>

                        {/* Doctor Plans */}
                        <div className="card" style={{ padding: '2rem', borderTop: '4px solid var(--secondary)' }}>
                            <h3 className={styles.planName}>Doctor Pro</h3>
                            <div className={styles.price}>
                                ${isAnnual ? '39' : '49'}
                                <span className={styles.period}>/mo</span>
                            </div>
                            <p style={{ marginBottom: '1.5rem', opacity: 0.8 }}>For growing practices.</p>
                            <ul className={styles.features}>
                                <li>✓ Profile Listing</li>
                                <li>✓ Appointment Management</li>
                                <li>✓ Patient Records Access</li>
                            </ul>
                            <button className="btn btn-outline" style={{ width: '100%' }}>Join as Doctor</button>
                        </div>

                        <div className={`${styles.card} ${styles.premiumCard}`} style={{ padding: '2.5rem', borderColor: 'var(--primary-dark)' }}>
                            <h3 className={styles.planName}>AI Radiology Suite</h3>
                            <div className={styles.price}>
                                ${isAnnual ? '159' : '199'}
                                <span className={styles.period}>/mo</span>
                            </div>
                            <p style={{ marginBottom: '1.5rem', opacity: 0.8 }}>Full AI diagnostic power.</p>
                            <ul className={styles.features}>
                                <li>✓ All Pro Features</li>
                                <li>✓ Unlimited AI Scan Analysis</li>
                                <li>✓ Automated Reporting</li>
                                <li>✓ Priority Algorithm Access</li>
                            </ul>
                            <button className="btn btn-primary" style={{ width: '100%' }}>Get AI Access</button>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
