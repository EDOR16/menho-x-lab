import Link from 'next/link';
import styles from './AdBanner.module.css';

interface AdBannerProps {
    title: string;
    description: string;
    ctaText: string;
    ctaLink: string;
    imageUrl?: string; // Optional image URL
}

export default function AdBanner({ title, description, ctaText, ctaLink }: AdBannerProps) {
    return (
        <div className={styles.banner}>
            <div className={styles.content}>
                <span className={styles.badge}>Sponsored</span>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.description}>{description}</p>
                <Link href={ctaLink} className="btn btn-primary" style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}>
                    {ctaText}
                </Link>
            </div>
            <div className={styles.visual}>
                {/* Placeholder for product image */}
                <div className={styles.placeholderImg}>💊</div>
            </div>
        </div>
    );
}
