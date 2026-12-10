import React, { useCallback, useEffect, useState } from 'react';
import UIEventBus from '../EventBus';

interface FreeCamToggleProps {}

const FreeCamToggle: React.FC<FreeCamToggleProps> = () => {
    const [freeCamActive, setFreeCamActive] = useState(false);
    const [blockEvents, setBlockEvents] = useState(true);

    const toggle = useCallback(
        (event: React.MouseEvent) => {
            event.stopPropagation();
            setFreeCamActive((prev) => !prev);
        },
        []
    );

    useEffect(() => {
        const t = setTimeout(() => setBlockEvents(false), 120);
        return () => clearTimeout(t);
    }, []);

    useEffect(() => {
        if (!blockEvents) {
            UIEventBus.dispatch('freeCamToggle', freeCamActive);
        }
    }, [freeCamActive, blockEvents]);

    return (
        <button
            type="button"
            className={`hud-pill ${freeCamActive ? 'active' : ''}`}
            style={styles.btn}
            onClick={toggle}
            data-prevent-camera="true"
            title="Orbit freely around the 3D PC workstation"
        >
            {freeCamActive ? 'Orbit: ON' : 'Free Cam'}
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

export default FreeCamToggle;
