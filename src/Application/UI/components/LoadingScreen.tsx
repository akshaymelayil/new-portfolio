import React, { useCallback, useEffect, useState } from 'react';
import eventBus from '../EventBus';

type LoadingProps = {};

const LoadingScreen: React.FC<LoadingProps> = () => {
    const [progress, setProgress] = useState(0);
    const [toLoad, setToLoad] = useState(0);
    const [loaded, setLoaded] = useState(0);
    const [overlayOpacity, setLoadingOverlayOpacity] = useState(1);
    const [overlayPointerEvents, setOverlayPointerEvents] = useState<'auto' | 'none'>('auto');
    const [doneLoading, setDoneLoading] = useState(false);
    const [webGLError, setWebGLError] = useState(false);
    const [resources, setResources] = useState<string[]>([]);
    const [mobileWarning, setMobileWarning] = useState(window.innerWidth < 768);

    useEffect(() => {
        const onResize = () => {
            setMobileWarning(window.innerWidth < 768);
        };
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    const detectWebGLContext = () => {
        const canvas = document.createElement('canvas');
        const gl =
            canvas.getContext('webgl') ||
            canvas.getContext('experimental-webgl');
        return Boolean(gl && gl instanceof WebGLRenderingContext);
    };

    const start = useCallback((fullscreen = false) => {
        setLoadingOverlayOpacity(0);
        setOverlayPointerEvents('none');
        eventBus.dispatch('loadingScreenDone', {});
        const ui = document.getElementById('ui');
        if (ui) {
            ui.style.pointerEvents = 'none';
        }
        if (fullscreen) {
            setTimeout(() => {
                eventBus.dispatch('fullscreenToggle', true);
            }, 350);
        }
    }, []);

    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.has('debug')) {
            start(false);
        } else if (!detectWebGLContext()) {
            setWebGLError(true);
        }
    }, [start]);

    useEffect(() => {
        eventBus.on('loadedSource', (data: any) => {
            setProgress(data.progress);
            setToLoad(data.toLoad);
            setLoaded(data.loaded);
            setResources((prev) => {
                const next = [
                    ...prev,
                    `[OK] ${data.sourceName.padEnd(22, ' ')} ${Math.round(
                        data.progress * 100
                    )}%`,
                ];
                return next.slice(-6);
            });
        });
    }, []);

    useEffect(() => {
        if (progress >= 1 && !webGLError) {
            const t = setTimeout(() => {
                setDoneLoading(true);
            }, 350);
            return () => clearTimeout(t);
        }
    }, [progress, webGLError]);

    const percent = Math.round(progress * 100);

    return (
        <div
            style={{
                ...styles.overlay,
                opacity: overlayOpacity,
                pointerEvents: overlayPointerEvents,
                transform: `scale(${overlayOpacity === 0 ? 1.04 : 1})`,
            }}
        >
            <div style={styles.gridBackdrop} />

            <div style={styles.card}>
                <div style={styles.topBar}>
                    <div style={styles.brandGroup}>
                        <div style={styles.orbitalWrapper}>
                            <div className="orbital-ring" style={styles.orbitalRing} />
                            <div style={styles.orbitalCore} />
                        </div>
                        <div>
                            <p className="hud-title" style={styles.brandTitle}>
                                AKSHAY.OS v4.0
                            </p>
                            <p style={styles.brandSub}>
                                IT ADMINISTRATOR WORKSTATION // MALAPPURAM, IN
                            </p>
                        </div>
                    </div>
                    <span style={styles.statusBadge}>
                        {doneLoading ? 'SYS READY' : 'BOOTING'}
                    </span>
                </div>

                {!webGLError ? (
                    <>
                        <div style={styles.telemetryBox}>
                            <p style={styles.monoCyan}>
                                &gt; INITIALIZING QUANTUM WORKSTATION...
                            </p>
                            <p style={styles.monoMuted}>
                                SYS: WINDOWS SERVER &amp; LINUX &nbsp;|&nbsp; NET: LAN/WAN · SQL · DJANGO
                            </p>
                            <p style={styles.monoMuted}>
                                MODULES LOADED: {loaded} / {toLoad || '--'}
                            </p>

                            <div style={styles.progressTrack}>
                                <div
                                    style={{
                                        ...styles.progressFill,
                                        width: `${percent}%`,
                                    }}
                                />
                            </div>

                            <div style={styles.logArea}>
                                {resources.map((line, i) => (
                                    <p key={i} style={styles.logLine}>
                                        {line}
                                    </p>
                                ))}
                            </div>
                        </div>

                        {mobileWarning && (
                            <p style={styles.mobileWarn}>
                                TIP: Use &ldquo;Launch Fullscreen OS&rdquo; for the smoothest mobile view.
                            </p>
                        )}

                        <div style={styles.actions}>
                            <button
                                className="cyber-btn"
                                disabled={!doneLoading}
                                style={{
                                    opacity: doneLoading ? 1 : 0.45,
                                    cursor: doneLoading ? 'pointer' : 'wait',
                                }}
                                onClick={() => start(false)}
                            >
                                {doneLoading ? 'Enter 3D Workstation' : `Loading ${percent}%...`}
                            </button>
                            <button
                                className="cyber-btn cyber-btn-secondary"
                                disabled={!doneLoading}
                                style={{
                                    opacity: doneLoading ? 1 : 0.45,
                                    cursor: doneLoading ? 'pointer' : 'wait',
                                }}
                                onClick={() => start(true)}
                            >
                                Launch Fullscreen OS
                            </button>
                        </div>
                    </>
                ) : (
                    <div style={styles.telemetryBox}>
                        <p style={{ color: '#f87171', fontWeight: 700 }}>
                            CRITICAL: WebGL is unavailable in this browser.
                        </p>
                        <p style={styles.monoMuted}>
                            You can still launch the Fullscreen 2D Futuristic Portfolio directly:
                        </p>
                        <div style={{ marginTop: 16 }}>
                            <a
                                href="./portfolio.html"
                                className="cyber-btn"
                                style={{ display: 'inline-block', textDecoration: 'none' }}
                            >
                                Open AkshayOS Portfolio
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const styles: StyleSheetCSS = {
    overlay: {
        position: 'fixed',
        inset: 0,
        backgroundColor: '#03060c',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        boxSizing: 'border-box',
        transition: 'opacity 0.55s cubic-bezier(0.16, 1, 0.3, 1), transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
        zIndex: 50,
    },
    gridBackdrop: {
        position: 'absolute',
        inset: 0,
        backgroundImage:
            'radial-gradient(circle at 20% 25%, rgba(0, 240, 255, 0.12), transparent 45%), radial-gradient(circle at 80% 75%, rgba(139, 92, 246, 0.14), transparent 45%), linear-gradient(rgba(56, 189, 248, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.05) 1px, transparent 1px)',
        backgroundSize: '100% 100%, 100% 100%, 40px 40px, 40px 40px',
        pointerEvents: 'none',
    },
    card: {
        position: 'relative',
        width: '100%',
        maxWidth: 620,
        background: 'rgba(8, 15, 29, 0.86)',
        border: '1px solid rgba(0, 240, 255, 0.3)',
        borderRadius: 16,
        padding: 28,
        backdropFilter: 'blur(20px)',
        boxShadow: '0 24px 80px rgba(0, 0, 0, 0.7), 0 0 40px rgba(0, 240, 255, 0.08)',
    },
    topBar: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
        gap: 12,
        flexWrap: 'wrap',
    },
    brandGroup: {
        display: 'flex',
        alignItems: 'center',
        gap: 14,
    },
    orbitalWrapper: {
        position: 'relative',
        width: 38,
        height: 38,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    orbitalRing: {
        position: 'absolute',
        inset: 0,
        borderRadius: '50%',
        border: '2px solid transparent',
        borderTopColor: '#00f0ff',
        borderRightColor: '#8b5cf6',
    },
    orbitalCore: {
        width: 12,
        height: 12,
        borderRadius: '50%',
        background: '#00f0ff',
        boxShadow: '0 0 14px #00f0ff',
    },
    brandTitle: {
        fontSize: 16,
        fontWeight: 800,
        color: '#f8fafc',
    },
    brandSub: {
        fontSize: 11,
        color: '#94a3b8',
        marginTop: 2,
    },
    statusBadge: {
        fontSize: 11,
        fontWeight: 700,
        padding: '4px 10px',
        borderRadius: 999,
        color: '#10b981',
        background: 'rgba(16, 185, 129, 0.14)',
        border: '1px solid rgba(16, 185, 129, 0.35)',
    },
    telemetryBox: {
        background: 'rgba(3, 6, 14, 0.75)',
        border: '1px solid rgba(56, 189, 248, 0.16)',
        borderRadius: 10,
        padding: 16,
        marginBottom: 18,
    },
    monoCyan: {
        fontSize: 12,
        color: '#00f0ff',
        marginBottom: 6,
    },
    monoMuted: {
        fontSize: 11,
        color: '#94a3b8',
        marginBottom: 4,
    },
    progressTrack: {
        width: '100%',
        height: 6,
        background: 'rgba(148, 163, 184, 0.15)',
        borderRadius: 999,
        overflow: 'hidden',
        margin: '12px 0',
    },
    progressFill: {
        height: '100%',
        background: 'linear-gradient(90deg, #00f0ff, #8b5cf6)',
        boxShadow: '0 0 12px rgba(0, 240, 255, 0.7)',
        transition: 'width 0.2s ease',
    },
    logArea: {
        minHeight: 86,
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
    },
    logLine: {
        fontSize: 11,
        color: '#64748b',
        whiteSpace: 'pre',
    },
    mobileWarn: {
        fontSize: 11,
        color: '#38bdf8',
        marginBottom: 14,
    },
    actions: {
        display: 'flex',
        gap: 12,
        flexWrap: 'wrap',
    },
};

export default LoadingScreen;
