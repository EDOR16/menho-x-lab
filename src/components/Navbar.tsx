import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import styles from './Navbar.module.css';

export default function Navbar() {
    return (
        <nav className={styles.navbar}>
            <div className={`container ${styles.navContainer}`}>
                <Link href="/" className={styles.logo}>
                    Menho_X Lab
                </Link>

                <div className={styles.navLinks}>
                    <Link href="/about" className={styles.link}>About</Link>
                    <Link href="/services" className={styles.link}>Services</Link>
                    <Link href="/contact" className={styles.link}>Contact</Link>
                </div>

                <div className={styles.authButtons}>
                    <ThemeToggle />
                    <Link href="/login" className="btn btn-outline">Login</Link>
                    <Link href="/register" className="btn btn-primary">Get Started</Link>
                </div>
            </div>
        </nav >
    );
}
