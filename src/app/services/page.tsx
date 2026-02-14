"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import styles from "./services.module.css";

const PRODUCTS = [
    {
        id: 1,
        name: "Omron Gold Blood Pressure Monitor",
        price: "$68.99",
        rating: 4.8,
        image: "https://m.media-amazon.com/images/I/71X8N-N-W+L._AC_SX679_.jpg", // Placeholder
        amazonLink: "https://www.amazon.com/Omron-Pressure-Wireless-Connectivity-Horizontal/dp/B07R4WSX1R",
    },
    {
        id: 2,
        name: "Apple Watch Series 9 [GPS 45mm]",
        price: "$399.00",
        rating: 4.9,
        image: "https://m.media-amazon.com/images/I/71j1iCgW7pL._AC_SX679_.jpg", // Placeholder
        amazonLink: "https://www.amazon.com/Apple-Watch-Smartwatch-Midnight-Aluminum/dp/B0CHX4246H",
    },
    {
        id: 3,
        name: "Withings Body+ Smart Scale",
        price: "$99.95",
        rating: 4.7,
        image: "https://m.media-amazon.com/images/I/61jC5-eP24L._AC_SX679_.jpg", // Placeholder
        amazonLink: "https://www.amazon.com/Withings-Body-Composition-Wi-Fi-Scale/dp/B071XW4C5Q",
    },
    {
        id: 4,
        name: "Welch Allyn Diagnostic Set",
        price: "$399.00",
        rating: 5.0,
        image: "https://m.media-amazon.com/images/I/61UaO2A7fCL._AC_SY879_.jpg", // Placeholder
        amazonLink: "https://www.amazon.com",
    },
];

export default function ServicesPage() {
    return (
        <div className="pageWrapper">
            <Navbar />
            <main className={styles.container}>
                {/* Header */}
                <section className={styles.header}>
                    <h1 className={styles.title}>Our Services</h1>
                    <p className={styles.subtitle}>
                        Comprehensive healthcare solutions powered by advanced AI and top-tier medical professionals.
                    </p>
                </section>

                {/* Services Grid */}
                <section className={styles.servicesGrid}>
                    <div className="card">
                        <h3>AI Radiology Analysis</h3>
                        <p>Upload MRI, CT, and X-Ray scans for instant, high-precision preliminary analysis.</p>
                    </div>
                    <div className="card">
                        <h3>Specialist Consultations</h3>
                        <p>Connect with Cardiologists, Nutritionists, and Psychologists via video call.</p>
                    </div>
                    <div className="card">
                        <h3>Health Monitoring</h3>
                        <p>Track your vitals and medical history in one secure, accessible dashboard.</p>
                    </div>
                </section>

                {/* Mini Boutique / Shop */}
                <section className={styles.shopSection}>
                    <h2 className={styles.sectionTitle}>Menho_X Health Shop</h2>
                    <p className={styles.shopSubtitle}>Curated health products recommended by our experts.</p>

                    <div className={styles.productGrid}>
                        {PRODUCTS.map((product) => (
                            <div key={product.id} className={`${styles.productCard} glass-panel`}>
                                <div className={styles.imageWrapper}>
                                    <div className={styles.placeholderImg}>📦</div>
                                </div>
                                <div className={styles.productInfo}>
                                    <h3 className={styles.productName}>{product.name}</h3>
                                    <div className={styles.rating}>{'⭐'.repeat(Math.round(product.rating))} <span className={styles.ratingNum}>({product.rating})</span></div>
                                    <div className={styles.price}>{product.price}</div>
                                    <Link
                                        href={product.amazonLink}
                                        target="_blank"
                                        className="btn btn-primary"
                                        style={{ width: '100%', textAlign: 'center', marginTop: '1rem' }}
                                    >
                                        Buy on Amazon
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
