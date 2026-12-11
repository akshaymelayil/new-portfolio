import React from 'react';
import { ProjectItem } from '../data';

interface ProjectVisualProps {
    type: ProjectItem['visualType'];
    accent: string;
}

const ProjectVisual: React.FC<ProjectVisualProps> = ({ type, accent }) => {
    if (type === 'attendance') {
        return (
            <div style={styles.frame}>
                <svg viewBox="0 0 420 210" style={styles.svg}>
                    <defs>
                        <linearGradient id="attGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.25" />
                            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.15" />
                        </linearGradient>
                    </defs>
                    <rect width="420" height="210" rx="12" fill="#050b16" />
                    <rect x="14" y="14" width="210" height="182" rx="10" fill="url(#attGrad)" stroke="rgba(0,240,255,0.35)" />
                    <path d="M 68 58 L 68 42 L 84 42 M 154 42 L 170 42 L 170 58 M 68 150 L 68 166 L 84 166 M 154 166 L 170 166 L 170 150" stroke="#00f0ff" strokeWidth="2.5" fill="none" />
                    <ellipse cx="119" cy="96" rx="34" ry="42" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 4" />
                    <circle cx="106" cy="88" r="3" fill="#00f0ff" />
                    <circle cx="132" cy="88" r="3" fill="#00f0ff" />
                    <path d="M 106 88 L 119 102 L 132 88 M 105 114 Q 119 124 133 114" stroke="#8b5cf6" strokeWidth="1.5" fill="none" />
                    <line x1="68" y1="98" x2="170" y2="98" stroke="#10b981" strokeWidth="1.5" opacity="0.8">
                        <animate attributeName="y1" values="50;155;50" dur="3s" repeatCount="indefinite" />
                        <animate attributeName="y2" values="50;155;50" dur="3s" repeatCount="indefinite" />
                    </line>

                    <rect x="238" y="14" width="168" height="182" rx="10" fill="#081122" stroke="rgba(56,189,248,0.22)" />
                    <text x="252" y="38" fill="#00f0ff" fontSize="10" fontFamily="monospace">IDENTIFEYE // 95.0%</text>
                    <rect x="252" y="50" width="140" height="8" rx="4" fill="#0f172a" />
                    <rect x="252" y="50" width="133" height="8" rx="4" fill="#10b981" />
                    <text x="252" y="82" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">ENGINE: OPENCV + DLIB</text>
                    <text x="252" y="100" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">ACCURACY: 95% MATCH</text>
                    <text x="252" y="118" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">DB: MYSQL RECORDED</text>
                    <rect x="252" y="136" width="140" height="44" rx="6" fill="rgba(16,185,129,0.1)" stroke="rgba(16,185,129,0.4)" />
                    <text x="266" y="162" fill="#10b981" fontSize="11" fontFamily="monospace" fontWeight="bold">ATTENDANCE LOGGED</text>
                </svg>
            </div>
        );
    }

    if (type === 'college') {
        return (
            <div style={styles.frame}>
                <svg viewBox="0 0 420 210" style={styles.svg}>
                    <rect width="420" height="210" rx="12" fill="#050b16" />
                    <line x1="210" y1="48" x2="90" y2="112" stroke="rgba(139,92,246,0.5)" strokeWidth="2" />
                    <line x1="210" y1="48" x2="210" y2="112" stroke="rgba(0,240,255,0.5)" strokeWidth="2" />
                    <line x1="210" y1="48" x2="330" y2="112" stroke="rgba(16,185,129,0.5)" strokeWidth="2" />

                    <rect x="132" y="20" width="156" height="36" rx="8" fill="#0d182e" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="152" y="42" fill="#f8fafc" fontSize="10" fontFamily="monospace">ROYAL COLLEGE // DJANGO</text>

                    <rect x="30" y="112" width="120" height="42" rx="8" fill="#081326" stroke="#38bdf8" />
                    <text x="48" y="137" fill="#38bdf8" fontSize="9.5" fontFamily="monospace">STUDENT RECORDS</text>

                    <rect x="158" y="112" width="104" height="42" rx="8" fill="#081326" stroke="#00f0ff" />
                    <text x="174" y="137" fill="#00f0ff" fontSize="9.5" fontFamily="monospace">ATTENDANCE</text>

                    <rect x="270" y="112" width="120" height="42" rx="8" fill="#081326" stroke="#10b981" />
                    <text x="292" y="137" fill="#10b981" fontSize="9.5" fontFamily="monospace">RBAC PORTALS</text>

                    <rect x="30" y="168" width="360" height="26" rx="6" fill="rgba(139,92,246,0.12)" stroke="rgba(139,92,246,0.35)" />
                    <text x="58" y="185" fill="#c4b5fd" fontSize="9.5" fontFamily="monospace">
                        POSTGRESQL INTEGRATION • ROLE-BASED ACCESS ACTIVE
                    </text>
                </svg>
            </div>
        );
    }

    if (type === 'finance') {
        return (
            <div style={styles.frame}>
                <svg viewBox="0 0 420 210" style={styles.svg}>
                    <rect width="420" height="210" rx="12" fill="#050b16" />
                    <rect x="18" y="18" width="384" height="174" rx="10" fill="#081224" stroke="rgba(16,185,129,0.3)" />
                    <text x="34" y="42" fill="#10b981" fontSize="10.5" fontFamily="monospace">REAL-TIME EXPENSE TRACKER</text>
                    <text x="280" y="42" fill="#00f0ff" fontSize="10" fontFamily="monospace">WIN + ANDROID</text>

                    <line x1="34" y1="80" x2="386" y2="80" stroke="rgba(148,163,184,0.12)" />
                    <line x1="34" y1="115" x2="386" y2="115" stroke="rgba(148,163,184,0.12)" />
                    <line x1="34" y1="150" x2="386" y2="150" stroke="rgba(148,163,184,0.12)" />

                    <path d="M 38 142 Q 95 110, 155 124 T 265 88 T 378 66" fill="none" stroke="#10b981" strokeWidth="3" />
                    <circle cx="155" cy="124" r="4.5" fill="#00f0ff" />
                    <circle cx="265" cy="88" r="4.5" fill="#00f0ff" />
                    <circle cx="378" cy="66" r="5" fill="#10b981" />

                    <rect x="34" y="160" width="160" height="20" rx="4" fill="rgba(0,240,255,0.1)" />
                    <text x="44" y="174" fill="#7dd3fc" fontSize="9" fontFamily="monospace">FINANCIAL RECORDS: SYNCED</text>
                    <rect x="210" y="160" width="176" height="20" rx="4" fill="rgba(16,185,129,0.12)" />
                    <text x="220" y="174" fill="#6ee7b7" fontSize="9" fontFamily="monospace">EXPENSE REPORTING: LIVE</text>
                </svg>
            </div>
        );
    }

    if (type === 'academic') {
        return (
            <div style={styles.frame}>
                <svg viewBox="0 0 420 210" style={styles.svg}>
                    <rect width="420" height="210" rx="12" fill="#050b16" />
                    {[0, 1, 2].map((i) => (
                        <g key={i} transform={`translate(22, ${22 + i * 58})`}>
                            <rect
                                width="376"
                                height="46"
                                rx="8"
                                fill="#081326"
                                stroke={i === 0 ? accent : 'rgba(56,189,248,0.22)'}
                            />
                            <circle cx="24" cy="23" r="8" fill="rgba(0,240,255,0.18)" stroke={accent} />
                            <text x="44" y="21" fill="#f1f5f9" fontSize="10.5" fontFamily="monospace">
                                {i === 0
                                    ? 'ADMISSION PORTAL // STUDENT APPLICATIONS'
                                    : i === 1
                                    ? 'APPLICANT RECORDS // VERIFICATION QUEUE'
                                    : 'ADMIN WORKFLOW // MERIT & SEAT ALLOCATION'}
                            </text>
                            <text x="44" y="36" fill="#94a3b8" fontSize="9" fontFamily="monospace">
                                {i === 0
                                    ? 'INTAKE ACTIVE • FORM VALIDATION'
                                    : i === 1
                                    ? 'STRUCTURED SQL RECORD INDEX'
                                    : 'STREAMLINED CAMPUS APPROVAL'}
                            </text>
                            <rect x="296" y="14" width="66" height="18" rx="9" fill="rgba(16,185,129,0.16)" />
                            <text x="309" y="26" fill="#10b981" fontSize="9" fontFamily="monospace">READY</text>
                        </g>
                    ))}
                </svg>
            </div>
        );
    }

    if (type === 'furniture') {
        return (
            <div style={styles.frame}>
                <svg viewBox="0 0 420 210" style={styles.svg}>
                    <rect width="420" height="210" rx="12" fill="#050b16" />
                    <rect x="18" y="18" width="384" height="174" rx="10" fill="#081122" stroke="rgba(245,158,11,0.35)" />
                    <rect x="32" y="32" width="168" height="146" rx="8" fill="rgba(245,158,11,0.08)" stroke="rgba(245,158,11,0.25)" />
                    <text x="46" y="56" fill="#fbbf24" fontSize="10" fontFamily="monospace">PRODUCT SHOWCASE</text>
                    <rect x="48" y="74" width="136" height="44" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(245,158,11,0.3)" />
                    <text x="64" y="100" fill="#e2e8f0" fontSize="10" fontFamily="monospace">CRAFTED CATALOGUE</text>
                    <rect x="48" y="130" width="136" height="32" rx="6" fill="rgba(16,185,129,0.12)" />
                    <text x="64" y="150" fill="#6ee7b7" fontSize="9.5" fontFamily="monospace">RESPONSIVE GRID</text>

                    <rect x="214" y="32" width="174" height="66" rx="8" fill="#0a1628" stroke="rgba(56,189,248,0.24)" />
                    <text x="228" y="56" fill="#38bdf8" fontSize="10" fontFamily="monospace">COMPANY PROFILE</text>
                    <text x="228" y="76" fill="#94a3b8" fontSize="9" fontFamily="monospace">HTML · CSS · BOOTSTRAP</text>

                    <rect x="214" y="110" width="174" height="68" rx="8" fill="#0a1628" stroke="rgba(245,158,11,0.28)" />
                    <text x="228" y="134" fill="#fbbf24" fontSize="10" fontFamily="monospace">CUSTOMER ENQUIRIES</text>
                    <text x="228" y="154" fill="#94a3b8" fontSize="9" fontFamily="monospace">DIRECT QUOTE FORM LIVE</text>
                </svg>
            </div>
        );
    }

    return (
        <div style={styles.frame}>
            <svg viewBox="0 0 420 210" style={styles.svg}>
                <rect width="420" height="210" rx="12" fill="#050b16" />
                <rect x="24" y="20" width="372" height="170" rx="12" fill="#081224" stroke="rgba(0,240,255,0.38)" />
                <circle cx="48" cy="40" r="5" fill="#f87171" />
                <circle cx="64" cy="40" r="5" fill="#fbbf24" />
                <circle cx="80" cy="40" r="5" fill="#10b981" />
                <text x="104" y="43" fill="#00f0ff" fontSize="10" fontFamily="monospace">PORTFOLIO // 3D + MOTION UI</text>
                <polygon points="120,82 162,106 162,154 120,174 78,154 78,106" fill="rgba(0,240,255,0.12)" stroke="#00f0ff" strokeWidth="1.8" />
                <polygon points="120,96 146,112 146,144 120,160 94,144 94,112" fill="none" stroke="#8b5cf6" strokeWidth="1.4" />
                <rect x="188" y="76" width="186" height="24" rx="6" fill="rgba(0,240,255,0.1)" />
                <text x="198" y="92" fill="#f8fafc" fontSize="10" fontFamily="monospace">INTERACTIVE 3D WORKSTATION</text>
                <rect x="188" y="110" width="186" height="24" rx="6" fill="rgba(139,92,246,0.14)" />
                <text x="198" y="126" fill="#c4b5fd" fontSize="10" fontFamily="monospace">GSAP + FRAMER MOTION + LENIS</text>
                <rect x="188" y="144" width="186" height="24" rx="6" fill="rgba(16,185,129,0.12)" />
                <text x="198" y="160" fill="#6ee7b7" fontSize="10" fontFamily="monospace">RESPONSIVE SHOWCASES</text>
            </svg>
        </div>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    frame: {
        width: '100%',
        borderRadius: 12,
        overflow: 'hidden',
        border: '1px solid rgba(56, 189, 248, 0.2)',
        background: '#050b16',
    },
    svg: {
        width: '100%',
        height: 'auto',
        display: 'block',
    },
};

export default ProjectVisual;
