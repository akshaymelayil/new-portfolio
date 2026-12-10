import React, { useEffect, useRef, useState } from 'react';
import { motion, MotionStyle } from 'framer-motion';
import UIEventBus from '../EventBus';

const HELP_TEXT = 'Hover monitor to focus OS • Use top HUD to inspect CPU or expand Fullscreen';

type HelpPromptProps = {};

const HelpPrompt: React.FC<HelpPromptProps> = () => {
    const [helpText, setHelpText] = useState('');
    const [visible, setVisible] = useState(true);
    const visRef = useRef(visible);

    const typeHelpText = (i: number, curText: string) => {
        if (i < HELP_TEXT.length && visRef.current) {
            setTimeout(() => {
                setHelpText(curText + HELP_TEXT[i]);
                typeHelpText(i + 1, curText + HELP_TEXT[i]);
            }, 22);
        }
    };

    useEffect(() => {
        const startTimer = setTimeout(() => {
            typeHelpText(0, '');
        }, 450);

        const hide = () => setVisible(false);
        UIEventBus.on('enterMonitor', hide);

        const autoHide = setTimeout(() => {
            setVisible(false);
        }, 9000);

        return () => {
            clearTimeout(startTimer);
            clearTimeout(autoHide);
        };
    }, []);

    useEffect(() => {
        visRef.current = visible;
    }, [visible]);

    if (!helpText.length) return null;

    return (
        <motion.div
            variants={vars}
            animate={visible ? 'visible' : 'hide'}
            style={styles.container as any}
        >
            <p style={{ fontSize: 12, color: '#cbd5e1' }}>{helpText}</p>
            <div style={styles.blinkingContainer as React.CSSProperties}>
                <div className="blinking-cursor" />
            </div>
        </motion.div>
    );
};

const vars = {
    visible: { opacity: 1, y: 0 },
    hide: {
        y: 12,
        opacity: 0,
        transition: { duration: 0.45, ease: 'easeOut' },
    },
};

const styles: { [key: string]: MotionStyle } = {
    container: {
        position: 'absolute',
        bottom: 28,
        background: 'rgba(8, 15, 29, 0.85)',
        border: '1px solid rgba(0, 240, 255, 0.35)',
        backdropFilter: 'blur(12px)',
        borderRadius: 999,
        padding: '8px 18px',
        display: 'flex',
        alignItems: 'center',
        pointerEvents: 'none',
    },
    blinkingContainer: {
        marginLeft: 8,
    },
};

export default HelpPrompt;
