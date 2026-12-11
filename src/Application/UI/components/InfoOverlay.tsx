import React, { useEffect, useState } from 'react';
import FreeCamToggle from './FreeCamToggle';
import MuteToggle from './MuteToggle';
import UIEventBus from '../EventBus';

interface InfoOverlayProps {
    visible: boolean;
}

const InfoOverlay: React.FC<InfoOverlayProps> = ({ visible }) => {
    const [time, setTime] = useState(new Date().toLocaleTimeString());
    const [activeView, setActiveView] = useState<'desk' | 'monitor' | 'cpu' | 'idle'>('desk');
    const [isFullscreen, setIsFullscreen] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setTime(new Date().toLocaleTimeString());
        }, 1000);

        UIEventBus.on('fullscreenToggle', (state: boolean) => {
            setIsFullscreen(Boolean(state));
        });

        UIEventBus.on('enterMonitor', () => {
            setActiveView('monitor');
        });

        UIEventBus.on('leftMonitor', () => {
            setActiveView('desk');
        });

        return () => clearInterval(interval);
    }, []);

    const switchView = (view: 'desk' | 'monitor' | 'cpu' | 'idle') => {
        setActiveView(view);
        UIEventBus.dispatch('setCameraView', view);
    };

    const toggleFullscreen = () => {
        UIEventBus.dispatch('fullscreenToggle', !isFullscreen);
    };

    if (!visible && !isFullscreen) {
        // Still keep a compact top-right quick-exit bar when zoomed into monitor!
        return (
            <div style={styles.topBar} data-prevent-camera="true">
                <div style={styles.brandCard} data-prevent-camera="true">
                    <span style={styles.liveDot} />
                    <span className="hud-title" style={styles.name}>
                        AKSHAY M
                    </span>
                    <span style={styles.role}>// MONITOR FOCUS</span>
                </div>
                <div style={styles.controlsRow} data-prevent-camera="true">
                    <button
                        className="hud-pill"
                        style={styles.viewBtn}
                        onClick={() => switchView('desk')}
                    >
                        Desk View
                    </button>
                    <button
                        className="hud-pill"
                        style={styles.viewBtn}
                        onClick={() => switchView('cpu')}
                    >
                        PC Tower
                    </button>
                    <button
                        className="hud-pill active"
                        style={styles.viewBtn}
                        onClick={toggleFullscreen}
                    >
                        Fullscreen OS ↗
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div style={styles.topBar} data-prevent-camera="true">
            <div style={styles.brandCard} data-prevent-camera="true">
                <span style={styles.liveDot} />
                <div>
                    <p className="hud-title" style={styles.name}>
                        AKSHAY M
                    </p>
                    <p style={styles.role}>
                        IT Administrator · Systems &amp; Networking · {time}
                    </p>
                </div>
            </div>

            <div style={styles.controlsRow} data-prevent-camera="true">
                <button
                    className={`hud-pill ${activeView === 'desk' ? 'active' : ''}`}
                    style={styles.viewBtn}
                    onClick={() => switchView('desk')}
                >
                    Desk
                </button>
                <button
                    className={`hud-pill ${activeView === 'monitor' ? 'active' : ''}`}
                    style={styles.viewBtn}
                    onClick={() => switchView('monitor')}
                >
                    Monitor
                </button>
                <button
                    className={`hud-pill ${activeView === 'cpu' ? 'active' : ''}`}
                    style={styles.viewBtn}
                    onClick={() => switchView('cpu')}
                >
                    CPU / PC
                </button>
                <MuteToggle />
                <FreeCamToggle />
                <button
                    className="cyber-btn"
                    style={{ padding: '7px 14px', fontSize: 11 }}
                    onClick={toggleFullscreen}
                >
                    {isFullscreen ? '← Back to 3D PC' : 'Fullscreen OS ↗'}
                </button>
            </div>
        </div>
    );
};

const styles: StyleSheetCSS = {
    topBar: {
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 10,
        pointerEvents: 'auto',
    },
    brandCard: {
        background: 'rgba(8, 15, 29, 0.78)',
        border: '1px solid rgba(56, 189, 248, 0.28)',
        backdropFilter: 'blur(14px)',
        borderRadius: 10,
        padding: '6px 12px',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
    },
    liveDot: {
        width: 8,
        height: 8,
        borderRadius: '50%',
        background: '#10b981',
        boxShadow: '0 0 10px #10b981',
        display: 'inline-block',
    },
    name: {
        fontSize: 13,
        fontWeight: 800,
        color: '#f8fafc',
    },
    role: {
        fontSize: 11,
        color: '#94a3b8',
    },
    controlsRow: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        flexWrap: 'wrap',
    },
    viewBtn: {
        padding: '7px 12px',
        fontSize: 11,
        color: '#e2e8f0',
        cursor: 'pointer',
        fontWeight: 600,
    },
};

export default InfoOverlay;
