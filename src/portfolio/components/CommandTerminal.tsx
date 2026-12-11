import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CONTACT_INFO, PERSONAL_INFO } from '../data';

interface CommandTerminalProps {
    open: boolean;
    onClose: () => void;
    onNavigate: (sectionId: string) => void;
}

const COMMANDS = [
    { cmd: 'whoami', desc: 'View Akshay M identity & role' },
    { cmd: 'about', desc: 'View Education, Certificates & Languages' },
    { cmd: 'experience', desc: 'Jump to IT Administrator timeline' },
    { cmd: 'skills', desc: 'Jump to interactive IT & Web stack' },
    { cmd: 'services', desc: 'Jump to core IT services' },
    { cmd: 'projects', desc: 'Jump to 6 featured projects' },
    { cmd: 'contact', desc: 'Jump to phone, email & resume' },
    { cmd: 'resume', desc: 'Download Akshay_Melayil_Resume.pdf' },
];

const CommandTerminal: React.FC<CommandTerminalProps> = ({
    open,
    onClose,
    onNavigate,
}) => {
    const [input, setInput] = useState('');
    const [output, setOutput] = useState<string[]>([
        'AKSHAY.OS ADMIN SHELL v4.0 — Type a command or select a module below.',
    ]);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (open) {
            setTimeout(() => inputRef.current?.focus(), 60);
        }
    }, [open]);

    if (!open) return null;

    const execute = (raw: string) => {
        const cmd = raw.trim().toLowerCase();
        if (!cmd) return;

        if (cmd === 'clear') {
            setOutput([]);
            setInput('');
            return;
        }
        if (cmd === 'whoami') {
            setOutput((prev) => [
                ...prev,
                `> ${cmd}`,
                `${PERSONAL_INFO.name} — ${PERSONAL_INFO.title}`,
                `Focus: ${PERSONAL_INFO.specialisation} | ${PERSONAL_INFO.location}`,
                `Contact: ${CONTACT_INFO.email} | ${CONTACT_INFO.phone}`,
            ]);
            setInput('');
            return;
        }
        if (cmd === 'resume') {
            setOutput((prev) => [...prev, `> ${cmd}`, 'Downloading Akshay_Melayil_Resume.pdf...']);
            const a = document.createElement('a');
            a.href = PERSONAL_INFO.resumeUrl;
            a.download = 'Akshay_Melayil_Resume.pdf';
            a.click();
            setInput('');
            return;
        }
        if (['home', 'about', 'experience', 'skills', 'services', 'projects', 'contact'].includes(cmd)) {
            onNavigate(cmd);
            onClose();
            setInput('');
            return;
        }
        if (cmd === 'email') {
            setOutput((prev) => [...prev, `> ${cmd}`, `Direct Email: ${CONTACT_INFO.email}`]);
            setInput('');
            return;
        }

        setOutput((prev) => [
            ...prev,
            `> ${cmd}`,
            `Unknown command "${cmd}". Try: whoami, about, experience, skills, services, projects, contact, resume`,
        ]);
        setInput('');
    };

    return (
        <div style={styles.backdrop} onClick={onClose}>
            <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                style={styles.modal as any}
                onClick={(e) => e.stopPropagation()}
            >
                <div style={styles.header}>
                    <span className="font-mono" style={{ fontSize: 12, color: '#00f0ff' }}>
                        AKSHAY.OS // ADMIN COMMAND PALETTE
                    </span>
                    <button style={styles.closeBtn} onClick={onClose}>
                        ESC
                    </button>
                </div>

                <div style={styles.logBox}>
                    {output.map((line, i) => (
                        <p key={i} className="font-mono" style={styles.logLine}>
                            {line}
                        </p>
                    ))}
                </div>

                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        execute(input);
                    }}
                    style={styles.inputRow}
                >
                    <span className="font-mono" style={{ color: '#00f0ff', fontSize: 13 }}>
                        akshay@sysadmin:~$
                    </span>
                    <input
                        ref={inputRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type command (whoami, projects, skills, resume)..."
                        className="font-mono"
                        style={styles.input}
                    />
                </form>

                <div style={styles.chips}>
                    {COMMANDS.map((c) => (
                        <button
                            key={c.cmd}
                            type="button"
                            className="font-mono"
                            style={styles.chip}
                            onClick={() => execute(c.cmd)}
                            title={c.desc}
                        >
                            /{c.cmd}
                        </button>
                    ))}
                </div>
            </motion.div>
        </div>
    );
};

const styles: { [key: string]: React.CSSProperties } = {
    backdrop: {
        position: 'fixed',
        inset: 0,
        zIndex: 80,
        background: 'rgba(2, 5, 12, 0.78)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    modal: {
        width: '100%',
        maxWidth: 620,
        background: 'rgba(8, 15, 29, 0.96)',
        border: '1px solid rgba(0, 240, 255, 0.45)',
        borderRadius: 14,
        overflow: 'hidden',
        boxShadow: '0 24px 80px rgba(0, 0, 0, 0.75)',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '12px 16px',
        borderBottom: '1px solid rgba(56, 189, 248, 0.2)',
    },
    closeBtn: {
        background: 'rgba(148, 163, 184, 0.14)',
        border: '1px solid rgba(148, 163, 184, 0.3)',
        color: '#cbd5e1',
        borderRadius: 6,
        padding: '3px 8px',
        fontSize: 10,
        cursor: 'pointer',
    },
    logBox: {
        padding: 16,
        maxHeight: 170,
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        background: 'rgba(3, 6, 14, 0.65)',
    },
    logLine: {
        fontSize: 12,
        color: '#cbd5e1',
        lineHeight: 1.5,
    },
    inputRow: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '12px 16px',
        borderTop: '1px solid rgba(56, 189, 248, 0.18)',
        borderBottom: '1px solid rgba(56, 189, 248, 0.18)',
    },
    input: {
        flex: 1,
        background: 'transparent',
        border: 'none',
        outline: 'none',
        color: '#f8fafc',
        fontSize: 13,
    },
    chips: {
        padding: '12px 16px',
        display: 'flex',
        flexWrap: 'wrap',
        gap: 8,
    },
    chip: {
        background: 'rgba(0, 240, 255, 0.1)',
        border: '1px solid rgba(0, 240, 255, 0.3)',
        color: '#7dd3fc',
        borderRadius: 6,
        padding: '5px 10px',
        fontSize: 11,
        cursor: 'pointer',
    },
};

export default CommandTerminal;
