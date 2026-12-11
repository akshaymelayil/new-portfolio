import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import {
    CERTIFICATES,
    CONTACT_INFO,
    CORE_SERVICES,
    EDUCATION,
    EXPERIENCE_LIST,
    FEATURED_PROJECTS,
    LANGUAGES,
    NAV_SECTIONS,
    PERSONAL_INFO,
    ProjectItem,
    SKILL_CATEGORIES,
} from './data';
import ProjectVisual from './components/ProjectVisual';
import CommandTerminal from './components/CommandTerminal';

const PortfolioApp: React.FC = () => {
    const lenisRef = useRef<Lenis | null>(null);
    const [activeSection, setActiveSection] = useState('home');
    const [scrollProgress, setScrollProgress] = useState(0);
    const [selectedCategory, setSelectedCategory] = useState<string>('All');
    const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
    const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
    const [terminalOpen, setTerminalOpen] = useState(false);
    const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
    const [pointerGlow, setPointerGlow] = useState({ x: 50, y: 30 });

    const [formState, setFormState] = useState({
        name: '',
        email: '',
        company: '',
        message: '',
    });
    const [sendStatus, setSendStatus] = useState<'idle' | 'sending' | 'sent' | 'fallback'>('idle');

    const isInsideMonitorIframe =
        typeof window !== 'undefined' &&
        window.self !== window.top &&
        window.innerWidth <= 1460;

    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.15,
            lerp: 0.085,
            smoothWheel: true,
        });
        lenisRef.current = lenis;

        let rafId = 0;
        const raf = (time: number) => {
            lenis.raf(time);
            rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);

        lenis.on('scroll', () => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            if (max > 0) {
                setScrollProgress(Math.min(1, Math.max(0, window.scrollY / max)));
            }
        });

        gsap.fromTo(
            '.hero-stagger',
            { y: 18, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.7,
                stagger: 0.08,
                ease: 'power3.out',
                clearProps: 'opacity,transform',
            }
        );

        return () => {
            cancelAnimationFrame(rafId);
            lenis.destroy();
        };
    }, []);

    useEffect(() => {
        const sections = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(
            Boolean
        ) as HTMLElement[];

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                }
            },
            { threshold: 0.25 }
        );

        sections.forEach((sec) => observer.observe(sec));
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const onMouseMove = (e: MouseEvent) => {
            setPointerGlow({
                x: (e.clientX / Math.max(window.innerWidth, 1)) * 100,
                y: (e.clientY / Math.max(window.innerHeight, 1)) * 100,
            });
            if (window.parent !== window) {
                window.parent.postMessage(
                    { type: 'mousemove', clientX: e.clientX, clientY: e.clientY },
                    '*'
                );
            }
        };

        const onKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setTerminalOpen((prev) => !prev);
            }
            if (e.key === 'Escape') {
                setTerminalOpen(false);
                setActiveProject(null);
            }
            if (window.parent !== window) {
                window.parent.postMessage({ type: 'keydown', key: e.key }, '*');
            }
        };

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('keydown', onKeyDown);
        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('keydown', onKeyDown);
        };
    }, []);

    const scrollToSection = (id: string) => {
        const el = document.getElementById(id);
        if (!el) return;
        if (lenisRef.current) {
            lenisRef.current.scrollTo(el, { offset: -76 });
        } else {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const handleCopy = (field: 'email' | 'phone', val: string) => {
        navigator.clipboard?.writeText(val);
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 2200);
    };

    const handleFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSendStatus('sending');
        try {
            const res = await fetch('/api/send-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formState),
            });
            if (res.ok) {
                setSendStatus('sent');
                setFormState({ name: '', email: '', company: '', message: '' });
            } else {
                setSendStatus('fallback');
            }
        } catch {
            setSendStatus('fallback');
        }
    };

    const visibleSkillCategories =
        selectedCategory === 'All'
            ? SKILL_CATEGORIES
            : SKILL_CATEGORIES.filter((c) => c.category === selectedCategory);

    return (
        <div style={{ position: 'relative', minHeight: '100vh', overflowX: 'hidden' }}>
            <div className="cyber-grid-bg" />
            <div
                style={{
                    position: 'fixed',
                    inset: 0,
                    pointerEvents: 'none',
                    zIndex: 1,
                    background: `radial-gradient(640px circle at ${pointerGlow.x}% ${pointerGlow.y}%, rgba(0, 240, 255, 0.08), transparent 65%)`,
                }}
            />

            <div
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    height: 3,
                    width: `${scrollProgress * 100}%`,
                    background: 'linear-gradient(90deg, #00f0ff, #8b5cf6, #10b981)',
                    boxShadow: '0 0 14px rgba(0, 240, 255, 0.8)',
                    zIndex: 60,
                }}
            />

            {/* Futuristic OS Navigation Bar */}
            <header className="nav-bar">
                <div
                    style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}
                    onClick={() => scrollToSection('home')}
                >
                    <span
                        style={{
                            width: 9,
                            height: 9,
                            borderRadius: '50%',
                            background: '#00f0ff',
                            boxShadow: '0 0 12px #00f0ff',
                        }}
                    />
                    <span className="font-display" style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.1em' }}>
                        AKSHAY.OS
                    </span>
                </div>

                <nav className="nav-links">
                    {NAV_SECTIONS.map((sec) => (
                        <button
                            key={sec.id}
                            className={`nav-pill ${activeSection === sec.id ? 'active' : ''}`}
                            onClick={() => scrollToSection(sec.id)}
                        >
                            {sec.num}.{sec.label}
                        </button>
                    ))}
                </nav>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <button
                        className="nav-pill"
                        style={{ border: '1px solid rgba(56, 189, 248, 0.35)', color: '#7dd3fc' }}
                        onClick={() => setTerminalOpen(true)}
                        title="Open Admin Command Terminal (Ctrl+K)"
                    >
                        &gt;_ CMD
                    </button>
                    {isInsideMonitorIframe && (
                        <button
                            className="nav-pill active"
                            onClick={() =>
                                window.parent.postMessage({ type: 'openFullscreen' }, '*')
                            }
                        >
                            Expand ↗
                        </button>
                    )}
                </div>
            </header>

            {/* 01. HOME SECTION */}
            <section id="home" className="section-shell" style={{ paddingTop: 124 }}>
                <div className="hero-grid">
                    <div>
                        <div className="hero-stagger" style={styles.statusPill}>
                            <span style={styles.pulseDot} />
                            <span className="font-mono" style={{ fontSize: 11.5, color: '#6ee7b7' }}>
                                {PERSONAL_INFO.availability}
                            </span>
                        </div>

                        <p className="hero-stagger font-mono" style={styles.eyebrow}>
                            01 // SYSTEM PROFILE · {PERSONAL_INFO.location.toUpperCase()}
                        </p>

                        <h1 className="hero-stagger font-display gradient-text" style={styles.heroTitle}>
                            {PERSONAL_INFO.name}
                        </h1>

                        <h2 className="hero-stagger" style={styles.heroSubtitle}>
                            {PERSONAL_INFO.title}
                        </h2>

                        <p className="hero-stagger font-mono" style={styles.specLine}>
                            FOCUS:{' '}
                            <span style={{ color: '#00f0ff' }}>{PERSONAL_INFO.specialisation}</span>
                        </p>

                        <p className="hero-stagger" style={styles.heroIntro}>
                            {PERSONAL_INFO.intro}
                        </p>

                        <div className="hero-stagger" style={styles.heroActions}>
                            <button
                                className="btn-primary"
                                onClick={() => scrollToSection('projects')}
                            >
                                Explore Projects →
                            </button>
                            <a
                                href={PERSONAL_INFO.resumeUrl}
                                download="Akshay_Melayil_Resume.pdf"
                                className="btn-outline"
                            >
                                Download CV ↓
                            </a>
                            <button
                                className="btn-outline"
                                onClick={() => scrollToSection('contact')}
                            >
                                Contact Me
                            </button>
                        </div>

                        <div className="hero-stagger" style={styles.telemetryStrip}>
                            {[
                                ['SYSADMIN', 'Windows 10/11 · Server · Linux'],
                                ['NETWORKING', 'TCP/IP · DNS · DHCP · LAN/WAN'],
                                ['WEB & SQL', 'Django · PostgreSQL · MySQL'],
                            ].map(([label, val]) => (
                                <div key={label} style={styles.telemetryChip}>
                                    <span className="font-mono" style={{ fontSize: 10, color: '#64748b' }}>
                                        {label}
                                    </span>
                                    <span className="font-mono" style={{ fontSize: 11.5, color: '#e2e8f0' }}>
                                        {val}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Futuristic Blended Cybernetic Portrait */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                        style={styles.portraitOuter as any}
                    >
                        <div style={styles.portraitAura} />
                        <div className="portrait-ring-cw" style={styles.orbitRingA} />
                        <div className="portrait-ring-ccw" style={styles.orbitRingB} />

                        <div style={styles.portraitCard}>
                            <div style={styles.portraitFrame}>
                                <img
                                    src={PERSONAL_INFO.photo}
                                    alt="Akshay M — IT Administrator"
                                    style={styles.portraitImg}
                                />
                                <div style={styles.portraitBlendOverlay} />
                                <div className="scan-beam" style={styles.scanLine} />
                                <span style={styles.cornerTL} />
                                <span style={styles.cornerTR} />
                                <span style={styles.cornerBL} />
                                <span style={styles.cornerBR} />
                            </div>
                            <div style={styles.portraitMeta}>
                                <div>
                                    <p className="font-display" style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.08em' }}>
                                        AKSHAY M // IT ADMIN
                                    </p>
                                    <p className="font-mono" style={{ fontSize: 11, color: '#38bdf8' }}>
                                        MALAPPURAM, KERALA // UTC+05:30
                                    </p>
                                </div>
                                <span className="font-mono" style={styles.onlineBadge}>
                                    ● ONLINE
                                </span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* 02. ABOUT, EDUCATION & CERTIFICATES */}
            <section id="about" className="section-shell">
                <span className="section-kicker">02 // PROFILE · EDUCATION · CERTIFICATES</span>
                <h2 className="section-heading">Reliable Infrastructure &amp; Systems Operations</h2>

                <div className="two-col-grid" style={{ marginTop: 28 }}>
                    <motion.div
                        whileHover={{ y: -4 }}
                        className="glass-panel"
                        style={{ padding: 28, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 } as any}
                    >
                        <div>
                            <p className="font-mono" style={{ fontSize: 11.5, color: '#00f0ff', marginBottom: 10 }}>
                                PROFESSIONAL SUMMARY
                            </p>
                            <p style={{ fontSize: 15.5, lineHeight: 1.75, color: '#cbd5e1', marginBottom: 18 }}>
                                {PERSONAL_INFO.intro}
                            </p>

                            {/* Education Block */}
                            <div style={styles.eduBox}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                                    <span className="font-mono" style={{ fontSize: 10.5, color: '#a855f7' }}>
                                        EDUCATION
                                    </span>
                                    <span className="font-mono" style={{ fontSize: 11, color: '#00f0ff' }}>
                                        {EDUCATION.period}
                                    </span>
                                </div>
                                <p style={{ fontSize: 15, fontWeight: 700, color: '#f8fafc' }}>
                                    {EDUCATION.degree}
                                </p>
                                <p style={{ fontSize: 13.5, color: '#94a3b8', marginTop: 2 }}>
                                    {EDUCATION.institution}
                                </p>
                            </div>

                            {/* Languages */}
                            <div style={{ marginTop: 16 }}>
                                <p className="font-mono" style={{ fontSize: 10.5, color: '#64748b', marginBottom: 8 }}>
                                    LANGUAGES
                                </p>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                                    {LANGUAGES.map((lang) => (
                                        <span key={lang} className="font-mono" style={styles.tagPill}>
                                            {lang}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
                            <div style={styles.statBox}>
                                <span className="font-display" style={styles.statNum}>
                                    530+
                                </span>
                                <span className="font-mono" style={styles.statLabel}>
                                    USER ACCOUNTS MANAGED
                                </span>
                            </div>
                            <div style={styles.statBox}>
                                <span className="font-display" style={styles.statNum}>
                                    99%
                                </span>
                                <span className="font-mono" style={styles.statLabel}>
                                    WEB UPTIME (+25% SPEED)
                                </span>
                            </div>
                            <div style={styles.statBox}>
                                <span className="font-display" style={styles.statNum}>
                                    500+
                                </span>
                                <span className="font-mono" style={styles.statLabel}>
                                    STUDENTS &amp; 30+ FACULTY
                                </span>
                            </div>
                            <div style={styles.statBox}>
                                <span className="font-display" style={styles.statNum}>
                                    -35%
                                </span>
                                <span className="font-mono" style={styles.statLabel}>
                                    RECURRING IT INCIDENTS
                                </span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Certificates Panel */}
                    <div className="glass-panel" style={{ padding: 28 }}>
                        <p className="font-mono" style={{ fontSize: 11.5, color: '#a855f7', marginBottom: 14 }}>
                            VERIFIED CERTIFICATES ({CERTIFICATES.length})
                        </p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                            {CERTIFICATES.map((cert) => (
                                <motion.div
                                    key={cert.code}
                                    whileHover={{ x: 6 }}
                                    style={styles.rndRow as any}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                                        <span style={{ fontWeight: 600, fontSize: 14, color: '#f1f5f9' }}>
                                            {cert.name}
                                        </span>
                                        <span className="font-mono" style={{ fontSize: 10.5, color: '#00f0ff', whiteSpace: 'nowrap' }}>
                                            {cert.code}
                                        </span>
                                    </div>
                                    <p className="font-mono" style={{ fontSize: 11.5, color: '#94a3b8', marginTop: 3 }}>
                                        Issued by {cert.issuer}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 03. EXPERIENCE TIMELINE SECTION */}
            <section id="experience" className="section-shell">
                <span className="section-kicker">03 // CAREER TIMELINE</span>
                <h2 className="section-heading">Professional Experience</h2>

                <div style={styles.timelineWrap}>
                    <div style={styles.timelineBeam} />
                    {EXPERIENCE_LIST.map((exp, idx) => (
                        <motion.div
                            key={exp.id}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.5, delay: idx * 0.12 }}
                            style={styles.timelineRow as any}
                        >
                            <div style={styles.timelineNode} />
                            <div className="glass-panel" style={{ padding: 28, flex: 1 }}>
                                <div style={styles.expHeader}>
                                    <div>
                                        <span className="font-mono" style={{ fontSize: 11.5, color: '#00f0ff' }}>
                                            {exp.period} &nbsp;|&nbsp; {exp.location} &nbsp;•&nbsp; {exp.status}
                                        </span>
                                        <h3 className="font-display" style={{ fontSize: 22, marginTop: 6 }}>
                                            {exp.role}
                                        </h3>
                                        <p style={{ fontSize: 15, color: '#a855f7', fontWeight: 600, marginTop: 2 }}>
                                            {exp.organization}
                                        </p>
                                    </div>
                                </div>

                                <ul style={styles.expList}>
                                    {exp.highlights.map((item) => (
                                        <li key={item} style={styles.expBullet}>
                                            <span style={{ color: '#00f0ff', marginRight: 8 }}>▸</span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>

                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 18 }}>
                                    {exp.stack.map((tech) => (
                                        <span key={tech} className="font-mono" style={styles.tagPill}>
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* 04. SKILLS INTERACTIVE STACK */}
            <section id="skills" className="section-shell">
                <span className="section-kicker">04 // TECHNICAL MATRIX</span>
                <h2 className="section-heading">Interactive Technical Stack</h2>
                <p style={{ color: '#94a3b8', fontSize: 14.5, maxWidth: 660, marginBottom: 22 }}>
                    Filter across systems administration, networking, hardware, web development, databases, and operational tooling.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 26 }}>
                    {['All', ...SKILL_CATEGORIES.map((c) => c.category)].map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className="font-mono"
                            style={{
                                ...styles.filterBtn,
                                ...(selectedCategory === cat ? styles.filterBtnActive : {}),
                            }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {selectedSkill && (
                    <div className="glass-panel" style={styles.skillBanner}>
                        <span className="font-mono" style={{ fontSize: 12.5, color: '#00f0ff' }}>
                            SELECTED MODULE: <strong>{selectedSkill}</strong> — Verified across institutional IT operations &amp; project deployments.
                        </span>
                        <button
                            className="font-mono"
                            style={styles.clearSkillBtn}
                            onClick={() => setSelectedSkill(null)}
                        >
                            CLEAR
                        </button>
                    </div>
                )}

                <div className="four-col-grid">
                    {visibleSkillCategories.map((cat) => (
                        <motion.div
                            layout
                            key={cat.category}
                            className="glass-panel"
                            style={{ padding: 22 }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                                <h3 className="font-display" style={{ fontSize: 16, color: '#f8fafc' }}>
                                    {cat.category}
                                </h3>
                                <span className="font-mono" style={{ fontSize: 10.5, color: cat.accent }}>
                                    {cat.code}
                                </span>
                            </div>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                                {cat.items.map((tech) => {
                                    const active = selectedSkill === tech;
                                    return (
                                        <motion.button
                                            key={tech}
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.97 }}
                                            onClick={() => setSelectedSkill(active ? null : tech)}
                                            className="font-mono"
                                            style={{
                                                ...styles.skillChip,
                                                borderColor: active ? cat.accent : 'rgba(56, 189, 248, 0.25)',
                                                background: active
                                                    ? 'rgba(0, 240, 255, 0.16)'
                                                    : 'rgba(5, 11, 22, 0.78)',
                                                color: active ? '#00f0ff' : '#e2e8f0',
                                            } as any}
                                        >
                                            <span
                                                style={{
                                                    width: 6,
                                                    height: 6,
                                                    borderRadius: '50%',
                                                    background: cat.accent,
                                                }}
                                            />
                                            {tech}
                                        </motion.button>
                                    );
                                })}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* 05. CORE SERVICES SECTION */}
            <section id="services" className="section-shell">
                <span className="section-kicker">05 // CORE CAPABILITIES</span>
                <h2 className="section-heading">IT &amp; Engineering Services</h2>

                <div className="four-col-grid" style={{ marginTop: 26 }}>
                    {CORE_SERVICES.map((svc) => (
                        <motion.div
                            key={svc.id}
                            whileHover={{ y: -6 }}
                            className="glass-panel"
                            style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 12 }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span className="font-mono" style={{ fontSize: 11, color: '#00f0ff' }}>
                                    {svc.code}
                                </span>
                                <span className="font-mono" style={styles.svcMetric}>
                                    {svc.metrics}
                                </span>
                            </div>
                            <h3 className="font-display" style={{ fontSize: 19 }}>
                                {svc.title}
                            </h3>
                            <p style={{ fontSize: 14, color: '#94a3b8', lineHeight: 1.65 }}>
                                {svc.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* 06. FEATURED PROJECTS SECTION */}
            <section id="projects" className="section-shell">
                <span className="section-kicker">06 // PROJECT PORTFOLIO</span>
                <h2 className="section-heading">Featured Projects ({FEATURED_PROJECTS.length})</h2>
                <p style={{ color: '#94a3b8', fontSize: 14.5, maxWidth: 660, marginBottom: 28 }}>
                    Select any project to inspect its architecture and implementation highlights.
                </p>

                <div className="two-col-grid">
                    {FEATURED_PROJECTS.map((proj) => (
                        <motion.div
                            key={proj.id}
                            whileHover={{ y: -6 }}
                            className="glass-panel"
                            style={{ padding: 22, cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 16 }}
                            onClick={() => setActiveProject(proj)}
                        >
                            <ProjectVisual type={proj.visualType} accent={proj.accent} />

                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                                    <span className="font-mono" style={{ fontSize: 11, color: proj.accent }}>
                                        PROJECT {proj.num} // {proj.subtitle.toUpperCase()}
                                    </span>
                                    <span className="font-mono" style={{ fontSize: 11, color: '#94a3b8', whiteSpace: 'nowrap' }}>
                                        INSPECT ↗
                                    </span>
                                </div>
                                <h3 className="font-display" style={{ fontSize: 18, marginTop: 6, lineHeight: 1.35 }}>
                                    {proj.title}
                                </h3>
                                <p style={{ fontSize: 14, color: '#94a3b8', lineHeight: 1.6, marginTop: 8 }}>
                                    {proj.description}
                                </p>
                            </div>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                                {proj.stack.map((tech) => (
                                    <span key={tech} className="font-mono" style={styles.tagPill}>
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* 07. CONTACT & RESUME SECTION */}
            <section id="contact" className="section-shell" style={{ paddingBottom: 110 }}>
                <span className="section-kicker">07 // ESTABLISH CONNECTION</span>
                <h2 className="section-heading">Contact &amp; Resume</h2>

                <div className="two-col-grid" style={{ marginTop: 26 }}>
                    <div className="glass-panel" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 14 }}>
                        <p className="font-mono" style={{ fontSize: 11.5, color: '#00f0ff' }}>
                            DIRECT TELEMETRY CHANNELS
                        </p>

                        <div style={styles.contactCard}>
                            <div>
                                <span className="font-mono" style={styles.contactLabel}>EMAIL</span>
                                <p style={styles.contactVal}>{CONTACT_INFO.email}</p>
                            </div>
                            <button
                                className="btn-outline"
                                style={{ padding: '7px 12px', fontSize: 10.5 }}
                                onClick={() => handleCopy('email', CONTACT_INFO.email)}
                            >
                                {copiedField === 'email' ? 'Copied ✓' : 'Copy'}
                            </button>
                        </div>

                        <div style={styles.contactCard}>
                            <div>
                                <span className="font-mono" style={styles.contactLabel}>PHONE</span>
                                <a href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`} style={{ ...styles.contactVal, textDecoration: 'none', display: 'block' }}>
                                    {CONTACT_INFO.phone}
                                </a>
                            </div>
                            <button
                                className="btn-outline"
                                style={{ padding: '7px 12px', fontSize: 10.5 }}
                                onClick={() => handleCopy('phone', CONTACT_INFO.phone)}
                            >
                                {copiedField === 'phone' ? 'Copied ✓' : 'Copy'}
                            </button>
                        </div>

                        <a
                            href={CONTACT_INFO.github}
                            target="_blank"
                            rel="noreferrer"
                            style={{ ...styles.contactCard, textDecoration: 'none' }}
                        >
                            <div>
                                <span className="font-mono" style={styles.contactLabel}>GITHUB</span>
                                <p style={styles.contactVal}>{CONTACT_INFO.githubLabel}</p>
                            </div>
                            <span className="font-mono" style={{ color: '#00f0ff', fontSize: 12 }}>OPEN ↗</span>
                        </a>

                        <a
                            href={CONTACT_INFO.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            style={{ ...styles.contactCard, textDecoration: 'none' }}
                        >
                            <div>
                                <span className="font-mono" style={styles.contactLabel}>LINKEDIN</span>
                                <p style={styles.contactVal}>{CONTACT_INFO.linkedinLabel}</p>
                            </div>
                            <span className="font-mono" style={{ color: '#00f0ff', fontSize: 12 }}>OPEN ↗</span>
                        </a>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                            <div style={styles.statBox}>
                                <span className="font-mono" style={styles.contactLabel}>LOCATION</span>
                                <p style={{ fontSize: 13.5, fontWeight: 600, marginTop: 4 }}>{CONTACT_INFO.location}</p>
                            </div>
                            <div style={styles.statBox}>
                                <span className="font-mono" style={styles.contactLabel}>STATUS</span>
                                <p style={{ fontSize: 13.5, fontWeight: 600, color: '#10b981', marginTop: 4 }}>
                                    {CONTACT_INFO.availability}
                                </p>
                            </div>
                        </div>

                        <a
                            href={PERSONAL_INFO.resumeUrl}
                            download="Akshay_Melayil_Resume.pdf"
                            className="btn-primary"
                            style={{ justifyContent: 'center', marginTop: 6 }}
                        >
                            Download CV (PDF) ↓
                        </a>
                    </div>

                    <form className="glass-panel" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 14 }} onSubmit={handleFormSubmit}>
                        <p className="font-mono" style={{ fontSize: 11.5, color: '#a855f7' }}>
                            SEND TRANSMISSION
                        </p>

                        <input
                            required
                            placeholder="Your Name"
                            value={formState.name}
                            onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                            style={styles.formInput}
                        />
                        <input
                            required
                            type="email"
                            placeholder="Your Email"
                            value={formState.email}
                            onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                            style={styles.formInput}
                        />
                        <input
                            placeholder="Organization / Institution (Optional)"
                            value={formState.company}
                            onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                            style={styles.formInput}
                        />
                        <textarea
                            required
                            rows={5}
                            placeholder="Role inquiry, infrastructure project, or message..."
                            value={formState.message}
                            onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                            style={{ ...styles.formInput, resize: 'vertical' }}
                        />

                        <button
                            type="submit"
                            className="btn-primary"
                            disabled={sendStatus === 'sending'}
                            style={{ justifyContent: 'center' }}
                        >
                            {sendStatus === 'sending' ? 'Transmitting...' : 'Send Message →'}
                        </button>

                        {sendStatus === 'sent' && (
                            <p className="font-mono" style={{ fontSize: 12, color: '#10b981' }}>
                                ✓ Message transmitted successfully!
                            </p>
                        )}
                        {sendStatus === 'fallback' && (
                            <p className="font-mono" style={{ fontSize: 12, color: '#38bdf8' }}>
                                Direct mail client ready:{' '}
                                <a
                                    href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                                        `Portfolio Inquiry from ${formState.name}`
                                    )}&body=${encodeURIComponent(formState.message)}`}
                                    style={{ color: '#00f0ff' }}
                                >
                                    Click to email {CONTACT_INFO.email}
                                </a>
                            </p>
                        )}
                    </form>
                </div>
            </section>

            {/* Footer */}
            <footer style={styles.footer}>
                <p className="font-mono" style={{ fontSize: 11.5, color: '#64748b' }}>
                    © {new Date().getFullYear()} AKSHAY M • IT ADMINISTRATOR • MALAPPURAM, KERALA, INDIA
                </p>
            </footer>

            {/* Project Architecture Inspection Modal */}
            {activeProject && (
                <div style={styles.modalBackdrop} onClick={() => setActiveProject(null)}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.94, y: 16 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        style={styles.modalCard as any}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                            <span className="font-mono" style={{ fontSize: 11.5, color: activeProject.accent }}>
                                PROJECT {activeProject.num} // ARCHITECTURE BLUEPRINT
                            </span>
                            <button
                                className="font-mono"
                                style={styles.clearSkillBtn}
                                onClick={() => setActiveProject(null)}
                            >
                                CLOSE [ESC]
                            </button>
                        </div>

                        <ProjectVisual type={activeProject.visualType} accent={activeProject.accent} />

                        <h3 className="font-display" style={{ fontSize: 20, marginTop: 18 }}>
                            {activeProject.title}
                        </h3>
                        <p style={{ fontSize: 14.5, color: '#cbd5e1', marginTop: 8, lineHeight: 1.65 }}>
                            {activeProject.description}
                        </p>

                        <p className="font-mono" style={{ fontSize: 11.5, color: '#00f0ff', marginTop: 18, marginBottom: 8 }}>
                            SYSTEM HIGHLIGHTS
                        </p>
                        <ul style={styles.expList}>
                            {activeProject.architecture.map((line) => (
                                <li key={line} style={styles.expBullet}>
                                    <span style={{ color: activeProject.accent, marginRight: 8 }}>◆</span>
                                    {line}
                                </li>
                            ))}
                        </ul>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 18 }}>
                            {activeProject.stack.map((tech) => (
                                <span key={tech} className="font-mono" style={styles.tagPill}>
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                </div>
            )}

            <CommandTerminal
                open={terminalOpen}
                onClose={() => setTerminalOpen(false)}
                onNavigate={scrollToSection}
            />
        </div>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    statusPill: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: '6px 14px',
        borderRadius: 999,
        background: 'rgba(16, 185, 129, 0.12)',
        border: '1px solid rgba(16, 185, 129, 0.35)',
        marginBottom: 16,
    },
    pulseDot: {
        width: 8,
        height: 8,
        borderRadius: '50%',
        background: '#10b981',
        boxShadow: '0 0 10px #10b981',
    },
    eyebrow: {
        fontSize: 12,
        color: '#38bdf8',
        letterSpacing: '0.14em',
        marginBottom: 10,
    },
    heroTitle: {
        fontSize: 'clamp(36px, 5.4vw, 62px)',
        fontWeight: 900,
        lineHeight: 1.08,
        marginBottom: 10,
    },
    heroSubtitle: {
        fontSize: 'clamp(18px, 2.4vw, 25px)',
        fontWeight: 600,
        color: '#e2e8f0',
        marginBottom: 10,
    },
    specLine: {
        fontSize: 12.5,
        color: '#94a3b8',
        marginBottom: 16,
    },
    heroIntro: {
        fontSize: 15.5,
        lineHeight: 1.7,
        color: '#cbd5e1',
        maxWidth: 600,
        marginBottom: 24,
    },
    heroActions: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 12,
        marginBottom: 26,
    },
    telemetryStrip: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
        gap: 10,
    },
    telemetryChip: {
        background: 'rgba(8, 15, 29, 0.72)',
        border: '1px solid rgba(56, 189, 248, 0.2)',
        borderRadius: 10,
        padding: '10px 12px',
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
    },
    portraitOuter: {
        position: 'relative',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 12,
    },
    portraitAura: {
        position: 'absolute',
        width: '94%',
        height: '86%',
        borderRadius: '50%',
        background:
            'radial-gradient(circle at 60% 45%, rgba(0, 240, 255, 0.16), rgba(139, 92, 246, 0.14) 48%, transparent 74%)',
        filter: 'blur(28px)',
        pointerEvents: 'none',
    },
    orbitRingA: {
        position: 'absolute',
        width: '88%',
        aspectRatio: '1 / 1',
        borderRadius: '50%',
        border: '1px dashed rgba(0, 240, 255, 0.22)',
        pointerEvents: 'none',
    },
    orbitRingB: {
        position: 'absolute',
        width: '100%',
        aspectRatio: '1 / 1',
        borderRadius: '50%',
        border: '1px solid transparent',
        borderTopColor: 'rgba(139, 92, 246, 0.4)',
        borderBottomColor: 'rgba(0, 240, 255, 0.4)',
        pointerEvents: 'none',
    },
    portraitCard: {
        position: 'relative',
        width: '100%',
        maxWidth: 460,
        padding: 0,
        background: 'transparent',
    },
    portraitFrame: {
        position: 'relative',
        borderRadius: 20,
        overflow: 'hidden',
        aspectRatio: '16 / 11',
        background: '#03060c',
    },
    portraitImg: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: '66% 24%',
        display: 'block',
        filter: 'contrast(1.06) saturate(0.88) brightness(0.86)',
        WebkitMaskImage:
            'radial-gradient(ellipse 88% 84% at 58% 46%, rgba(0,0,0,1) 52%, rgba(0,0,0,0.62) 76%, rgba(0,0,0,0) 100%)',
        maskImage:
            'radial-gradient(ellipse 88% 84% at 58% 46%, rgba(0,0,0,1) 52%, rgba(0,0,0,0.62) 76%, rgba(0,0,0,0) 100%)',
    },
    portraitBlendOverlay: {
        position: 'absolute',
        inset: 0,
        background:
            'radial-gradient(ellipse at 64% 42%, transparent 32%, rgba(3, 6, 12, 0.68) 82%, #03060c 100%), linear-gradient(180deg, rgba(0, 240, 255, 0.09) 0%, rgba(139, 92, 246, 0.05) 48%, rgba(3, 6, 12, 0.92) 100%)',
        pointerEvents: 'none',
    },
    cornerTL: {
        position: 'absolute',
        top: 10,
        left: 10,
        width: 18,
        height: 18,
        borderTop: '2px solid rgba(0, 240, 255, 0.65)',
        borderLeft: '2px solid rgba(0, 240, 255, 0.65)',
        borderTopLeftRadius: 6,
        pointerEvents: 'none',
    },
    cornerTR: {
        position: 'absolute',
        top: 10,
        right: 10,
        width: 18,
        height: 18,
        borderTop: '2px solid rgba(139, 92, 246, 0.65)',
        borderRight: '2px solid rgba(139, 92, 246, 0.65)',
        borderTopRightRadius: 6,
        pointerEvents: 'none',
    },
    cornerBL: {
        position: 'absolute',
        bottom: 10,
        left: 10,
        width: 18,
        height: 18,
        borderBottom: '2px solid rgba(139, 92, 246, 0.65)',
        borderLeft: '2px solid rgba(139, 92, 246, 0.65)',
        borderBottomLeftRadius: 6,
        pointerEvents: 'none',
    },
    cornerBR: {
        position: 'absolute',
        bottom: 10,
        right: 10,
        width: 18,
        height: 18,
        borderBottom: '2px solid rgba(0, 240, 255, 0.65)',
        borderRight: '2px solid rgba(0, 240, 255, 0.65)',
        borderBottomRightRadius: 6,
        pointerEvents: 'none',
    },
    scanLine: {
        position: 'absolute',
        left: 0,
        right: 0,
        height: 40,
        background: 'linear-gradient(180deg, transparent, rgba(0, 240, 255, 0.14), transparent)',
        pointerEvents: 'none',
    },
    portraitMeta: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: -12,
        padding: '10px 14px',
        background: 'rgba(8, 15, 29, 0.78)',
        border: '1px solid rgba(56, 189, 248, 0.24)',
        backdropFilter: 'blur(14px)',
        borderRadius: 12,
        position: 'relative',
        zIndex: 3,
    },
    onlineBadge: {
        fontSize: 10.5,
        color: '#10b981',
        background: 'rgba(16, 185, 129, 0.14)',
        border: '1px solid rgba(16, 185, 129, 0.35)',
        padding: '3px 9px',
        borderRadius: 999,
    },
    eduBox: {
        background: 'rgba(5, 11, 22, 0.72)',
        border: '1px solid rgba(139, 92, 246, 0.28)',
        borderRadius: 12,
        padding: 14,
    },
    statBox: {
        background: 'rgba(5, 11, 22, 0.72)',
        border: '1px solid rgba(56, 189, 248, 0.18)',
        borderRadius: 10,
        padding: 14,
        display: 'flex',
        flexDirection: 'column',
    },
    statNum: {
        fontSize: 24,
        fontWeight: 800,
        color: '#00f0ff',
    },
    statLabel: {
        fontSize: 10,
        color: '#94a3b8',
        marginTop: 4,
    },
    rndRow: {
        background: 'rgba(5, 11, 22, 0.68)',
        border: '1px solid rgba(56, 189, 248, 0.16)',
        borderRadius: 10,
        padding: '12px 14px',
    },
    timelineWrap: {
        position: 'relative',
        marginTop: 28,
        paddingLeft: 28,
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
    },
    timelineBeam: {
        position: 'absolute',
        left: 7,
        top: 10,
        bottom: 10,
        width: 2,
        background: 'linear-gradient(180deg, #00f0ff, #8b5cf6, transparent)',
    },
    timelineRow: {
        position: 'relative',
        display: 'flex',
        alignItems: 'flex-start',
    },
    timelineNode: {
        position: 'absolute',
        left: -27,
        top: 26,
        width: 14,
        height: 14,
        borderRadius: '50%',
        background: '#00f0ff',
        boxShadow: '0 0 16px #00f0ff',
        border: '3px solid #03060c',
    },
    expHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        gap: 12,
    },
    expList: {
        listStyle: 'none',
        marginTop: 14,
        display: 'flex',
        flexDirection: 'column',
        gap: 7,
    },
    expBullet: {
        fontSize: 14,
        color: '#cbd5e1',
        lineHeight: 1.5,
    },
    tagPill: {
        fontSize: 11,
        color: '#7dd3fc',
        background: 'rgba(56, 189, 248, 0.1)',
        border: '1px solid rgba(56, 189, 248, 0.25)',
        borderRadius: 999,
        padding: '4px 10px',
    },
    filterBtn: {
        background: 'rgba(10, 18, 34, 0.78)',
        border: '1px solid rgba(56, 189, 248, 0.22)',
        color: '#94a3b8',
        borderRadius: 999,
        padding: '7px 14px',
        fontSize: 11.5,
        cursor: 'pointer',
        transition: 'all 0.2s ease',
    },
    filterBtnActive: {
        background: 'rgba(0, 240, 255, 0.16)',
        borderColor: '#00f0ff',
        color: '#00f0ff',
    },
    skillBanner: {
        padding: '12px 16px',
        marginBottom: 18,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 12,
    },
    clearSkillBtn: {
        background: 'rgba(148, 163, 184, 0.15)',
        border: '1px solid rgba(148, 163, 184, 0.35)',
        color: '#e2e8f0',
        borderRadius: 6,
        padding: '4px 10px',
        fontSize: 10.5,
        cursor: 'pointer',
    },
    skillChip: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: '8px 13px',
        borderRadius: 10,
        border: '1px solid rgba(56, 189, 248, 0.25)',
        fontSize: 12.5,
        cursor: 'pointer',
    },
    svcMetric: {
        fontSize: 10.5,
        color: '#c4b5fd',
        background: 'rgba(139, 92, 246, 0.15)',
        border: '1px solid rgba(139, 92, 246, 0.3)',
        borderRadius: 999,
        padding: '3px 10px',
    },
    contactCard: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '11px 14px',
        borderRadius: 10,
        background: 'rgba(5, 11, 22, 0.72)',
        border: '1px solid rgba(56, 189, 248, 0.2)',
    },
    contactLabel: {
        fontSize: 10,
        color: '#64748b',
        display: 'block',
    },
    contactVal: {
        fontSize: 13.5,
        color: '#f1f5f9',
        fontWeight: 600,
        marginTop: 2,
    },
    formInput: {
        width: '100%',
        padding: '12px 14px',
        borderRadius: 10,
        background: 'rgba(5, 11, 22, 0.85)',
        border: '1px solid rgba(56, 189, 248, 0.25)',
        color: '#f8fafc',
        fontSize: 14,
        fontFamily: 'Space Grotesk, sans-serif',
        outline: 'none',
    },
    footer: {
        position: 'relative',
        zIndex: 2,
        textAlign: 'center',
        padding: '28px 20px 44px',
        borderTop: '1px solid rgba(56, 189, 248, 0.14)',
    },
    modalBackdrop: {
        position: 'fixed',
        inset: 0,
        zIndex: 70,
        background: 'rgba(2, 5, 12, 0.82)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    modalCard: {
        width: '100%',
        maxWidth: 660,
        maxHeight: '90vh',
        overflowY: 'auto',
        background: 'rgba(8, 15, 29, 0.96)',
        border: '1px solid rgba(0, 240, 255, 0.45)',
        borderRadius: 16,
        padding: 24,
        boxShadow: '0 24px 80px rgba(0, 0, 0, 0.75)',
    },
};

export default PortfolioApp;
