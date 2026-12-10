import React, { useEffect, useState } from 'react';
import { motion, MotionStyle } from 'framer-motion';
import UIEventBus from '../EventBus';
import InfoOverlay from './InfoOverlay';

interface InterfaceUIProps {}

const InterfaceUI: React.FC<InterfaceUIProps> = () => {
    const [visible, setVisible] = useState(true);
    const [loading, setLoading] = useState(true);
    const [fullscreen, setFullscreen] = useState(false);

    useEffect(() => {
        UIEventBus.on('loadingScreenDone', () => {
            setLoading(false);
        });

        UIEventBus.on('enterMonitor', () => {
            setVisible(false);
        });
        UIEventBus.on('leftMonitor', () => {
            setVisible(true);
        });

        UIEventBus.on('fullscreenToggle', (state: boolean) => {
            setFullscreen(Boolean(state));
        });
    }, []);

    if (loading) return null;

    return (
        <>
            <motion.div
                initial="hide"
                variants={vars}
                animate="visible"
                style={styles.wrapper as any}
                className="interface-wrapper"
                id="prevent-click"
                data-prevent-camera="true"
            >
                <InfoOverlay visible={visible} />
            </motion.div>

            {fullscreen && (
                <div style={styles.fullscreenWrap as React.CSSProperties} data-prevent-camera="true">
                    <iframe
                        src="./portfolio.html"
                        title="Akshay Melayil Fullscreen Portfolio"
                        style={styles.fullscreenFrame as React.CSSProperties}
                    />
                    <button
                        className="cyber-btn"
                        style={styles.exitFsBtn as React.CSSProperties}
                        onClick={() => UIEventBus.dispatch('fullscreenToggle', false)}
                    >
                        ← 3D PC Workstation
                    </button>
                </div>
            )}
        </>
    );
};

const vars = {
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.45, delay: 0.2, ease: 'easeOut' },
    },
    hide: {
        y: -16,
        opacity: 0,
    },
};

const styles: { [key: string]: MotionStyle } = {
    wrapper: {
        width: '100%',
        display: 'flex',
        position: 'fixed',
        top: 0,
        left: 0,
        boxSizing: 'border-box',
        zIndex: 35,
        pointerEvents: 'none',
    },
    fullscreenWrap: {
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 45,
        backgroundColor: '#03060c',
        pointerEvents: 'auto',
    },
    fullscreenFrame: {
        width: '100%',
        height: '100%',
        border: 'none',
        display: 'block',
    },
    exitFsBtn: {
        position: 'fixed',
        bottom: 20,
        left: 20,
        zIndex: 60,
        padding: '10px 16px',
        fontSize: 11,
        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.6)',
    },
};

export default InterfaceUI;
