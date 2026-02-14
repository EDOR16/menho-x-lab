"use client";

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Suspense } from 'react';
import styles from './analysis.module.css';

function AnalysisContent() {
    const searchParams = useSearchParams();
    const id = searchParams.get('id');

    return (
        <div className={styles.container}>
            {/* Top Bar */}
            <div className={styles.topBar}>
                <div className={styles.patientInfo}>
                    <Link href="/radiology" className={styles.backLink}>← Back</Link>
                    <h2 className={styles.scanTitle}>MRI Brain Scan - Case #{id || '1'}</h2>
                    <span className={styles.patientBadge}>Anon Member (M, 45)</span>
                </div>
                <div className={styles.actions}>
                    <button className="btn btn-outline">Export DICOM</button>
                    <button className="btn btn-primary">Generate Report</button>
                </div>
            </div>

            <div className={styles.workspace}>
                {/* Main Viewer Area */}
                <div className={styles.viewer}>
                    <div className={styles.viewerToolbar}>
                        <button className={styles.toolBtn}>Zoom In</button>
                        <button className={styles.toolBtn}>Zoom Out</button>
                        <button className={styles.toolBtn}>Contrast</button>
                        <button className={`${styles.toolBtn} ${styles.activeTool}`}>AI Overlay</button>
                    </div>

                    <div className={styles.imageArea}>
                        {/* Mock Image Placeholder */}
                        <div className={styles.mockImage}>
                            <div className={styles.annotationBox} style={{ top: '30%', left: '40%', width: '100px', height: '100px' }}>
                                <span className={styles.annotationLabel}>Tumor (94%)</span>
                            </div>
                            <p className={styles.placeholderText}>[ DICOM Scan View ]</p>
                        </div>
                    </div>
                </div>

                {/* Analysis Sidebar */}
                <aside className={styles.sidebar}>
                    <div className={styles.sidebarSection}>
                        <h3 className={styles.sidebarTitle}>AI Findings</h3>
                        <div className={styles.findingCard}>
                            <div className={styles.findingHeader}>
                                <span className={styles.findingType}>Mass / Nodule</span>
                                <span className={styles.confidenceHigh}>94%</span>
                            </div>
                            <p className={styles.findingDesc}>
                                Suspicious mass detected in the left frontal lobe. Size approx 2.4cm.
                                Recommended for biopsy.
                            </p>
                        </div>

                        <div className={styles.findingCard}>
                            <div className={styles.findingHeader}>
                                <span className={styles.findingType}>Inflammation</span>
                                <span className={styles.confidenceMed}>72%</span>
                            </div>
                            <p className={styles.findingDesc}>
                                Mild inflammation markers observed in surrounding tissue.
                            </p>
                        </div>
                    </div>

                    <div className={styles.sidebarSection}>
                        <h3 className={styles.sidebarTitle}>Radiologist Notes</h3>
                        <textarea
                            className={styles.notesInput}
                            placeholder="Add your observations here..."
                            rows={5}
                        ></textarea>
                    </div>
                </aside>
            </div>
        </div>
    );
}

export default function AnalysisPage() {
    return (
        <Suspense fallback={<div className={styles.container}>Loading analysis...</div>}>
            <AnalysisContent />
        </Suspense>
    );
}
