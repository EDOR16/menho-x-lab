import Link from 'next/link';
import styles from './auth.module.css';

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className={styles.authWrapper}>
            <div className={styles.authContainer}>
                <div className={styles.authHeader}>
                    <Link href="/" className={styles.logo}>
                        Menho_X Lab
                    </Link>
                </div>
                {children}
            </div>
        </div>
    );
}
