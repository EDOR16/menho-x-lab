import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerContainer}`}>
                <div className={styles.column}>
                    <h3 className={styles.logo}>Menho_X Lab</h3>
                    <p className={styles.description}>
                        Empowering Radiologists with AI-driven analysis and connecting patients with top-tier healthcare professionals.
                    </p>
                </div>

                <div className={styles.column}>
                    <h4>Platform</h4>
                    <Link href="/doctors">For Doctors</Link>
                    <Link href="/patients">For Patients</Link>
                    <Link href="/pricing">Pricing</Link>
                </div>

                <div className={styles.column}>
                    <h4>Company</h4>
                    <Link href="/about">About Us</Link>
                    <Link href="/careers">Careers</Link>
                    <Link href="/contact">Contact</Link>
                </div>

                <div className={styles.column}>
                    <h4>Legal</h4>
                    <Link href="/privacy">Privacy Policy</Link>
                    <Link href="/terms">Terms of Service</Link>
                </div>

                <div className={styles.column}>
                    <h4>Social</h4>
                    <a href="https://www.youtube.com/@Menho_XLab" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-red-500 transition-colors">
                        <span className="material-icons text-sm">play_circle</span>
                        YouTube
                    </a>
                </div>
            </div>
            <div className={styles.copyright}>
                &copy; {new Date().getFullYear()} Menho_X Lab. All rights reserved.
            </div>
        </footer>
    );
}
