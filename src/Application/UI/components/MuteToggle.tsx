import React, { useCallback, useEffect, useState } from 'react';
import UIEventBus from '../EventBus';

interface MuteToggleProps {}

const MuteToggle: React.FC<MuteToggleProps> = () => {
    const [muted, setMuted] = useState(false);

    const toggle = useCallback((event: React.MouseEvent) => {
        event.stopPropagation();
        setMuted((prev) => !prev);
    }, []);

    useEffect(() => {
        UIEventBus.dispatch('muteToggle', muted);
    }, [muted]);

    return (
        <button
            type="button"
            className={`hud-pill ${!muted ? 'active' : ''}`}
            style={styles.btn}
            onClick={toggle}
            data-prevent-camera="true"
            title={muted ? 'Unmute ambient & mechanical audio' : 'Mute audio'}
        >
            {muted ? 'Audio: OFF' : 'Audio: ON'}
        </button>
    );
};

const styles: StyleSheetCSS = {
    btn: {
        padding: '7px 12px',
        fontSize: 11,
        color: '#e2e8f0',
        cursor: 'pointer',
        fontWeight: 600,
    },
};

export default MuteToggle;
