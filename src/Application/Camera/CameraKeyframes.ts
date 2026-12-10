import * as THREE from 'three';
import { CameraKey } from './Camera';
import Time from '../Utils/Time';
import Application from '../Application';
import Mouse from '../Utils/Mouse';
import Sizes from '../Utils/Sizes';

export class CameraKeyframeInstance {
    position: THREE.Vector3;
    focalPoint: THREE.Vector3;

    constructor(keyframe: CameraKeyframe) {
        this.position = keyframe.position.clone();
        this.focalPoint = keyframe.focalPoint.clone();
    }

    update() {}
}

const keys: { [key in CameraKey]: CameraKeyframe } = {
    idle: {
        position: new THREE.Vector3(-2300, 1550, 3900),
        focalPoint: new THREE.Vector3(180, 660, 140),
    },
    monitor: {
        position: new THREE.Vector3(0, 920, 1750),
        focalPoint: new THREE.Vector3(0, 920, 160),
    },
    desk: {
        position: new THREE.Vector3(0, 1280, 3750),
        focalPoint: new THREE.Vector3(0, 680, 120),
    },
    cpu: {
        position: new THREE.Vector3(460, 740, 1380),
        focalPoint: new THREE.Vector3(1340, 640, 140),
    },
    loading: {
        position: new THREE.Vector3(-10000, 8000, 11000),
        focalPoint: new THREE.Vector3(0, 400, 0),
    },
    orbitControlsStart: {
        position: new THREE.Vector3(-2200, 1500, 3900),
        focalPoint: new THREE.Vector3(150, 640, 140),
    },
};

export class MonitorKeyframe extends CameraKeyframeInstance {
    application: Application;
    sizes: Sizes;
    targetPos: THREE.Vector3;
    origin: THREE.Vector3;

    constructor() {
        const keyframe = keys.monitor;
        super(keyframe);
        this.application = new Application();
        this.sizes = this.application.sizes;
        this.origin = new THREE.Vector3().copy(keyframe.position);
        this.targetPos = new THREE.Vector3().copy(keyframe.position);
    }

    update() {
        const aspect = this.sizes.height / Math.max(this.sizes.width, 1);
        const additionalZoom = this.sizes.width < 768 ? 100 : 420;
        this.targetPos.z = this.origin.z + aspect * 1350 - additionalZoom;
        this.position.copy(this.targetPos);
    }
}

export class LoadingKeyframe extends CameraKeyframeInstance {
    constructor() {
        super(keys.loading);
    }
}

export class CPUKeyframe extends CameraKeyframeInstance {
    time: Time;
    origin: THREE.Vector3;

    constructor() {
        super(keys.cpu);
        this.origin = new THREE.Vector3().copy(keys.cpu.position);
        this.time = new Time();
    }

    update() {
        const t = this.time.elapsed * 0.0005;
        this.position.x = this.origin.x + Math.sin(t) * 65;
        this.position.y = this.origin.y + Math.cos(t * 0.8) * 35;
    }
}

export class DeskKeyframe extends CameraKeyframeInstance {
    origin: THREE.Vector3;
    application: Application;
    mouse: Mouse;
    sizes: Sizes;
    targetFoc: THREE.Vector3;
    targetPos: THREE.Vector3;

    constructor() {
        const keyframe = keys.desk;
        super(keyframe);
        this.application = new Application();
        this.mouse = this.application.mouse;
        this.sizes = this.application.sizes;
        this.origin = new THREE.Vector3().copy(keyframe.position);
        this.targetFoc = new THREE.Vector3().copy(keyframe.focalPoint);
        this.targetPos = new THREE.Vector3().copy(keyframe.position);
    }

    update() {
        const nx = (this.mouse.x / Math.max(this.sizes.width, 1) - 0.5) * 320;
        const ny = (this.mouse.y / Math.max(this.sizes.height, 1) - 0.5) * 220;

        this.targetFoc.x += (nx * 0.6 - this.targetFoc.x) * 0.05;
        this.targetFoc.y += (680 - ny * 0.45 - this.targetFoc.y) * 0.05;

        this.targetPos.x += (nx * 1.15 - this.targetPos.x) * 0.035;
        this.targetPos.y += (1280 - ny * 0.85 - this.targetPos.y) * 0.035;

        const aspect = this.sizes.height / Math.max(this.sizes.width, 1);
        this.targetPos.z = this.origin.z + aspect * 1800 - 950;

        this.focalPoint.copy(this.targetFoc);
        this.position.copy(this.targetPos);
    }
}

export class IdleKeyframe extends CameraKeyframeInstance {
    time: Time;
    origin: THREE.Vector3;

    constructor() {
        const keyframe = keys.idle;
        super(keyframe);
        this.origin = new THREE.Vector3().copy(keyframe.position);
        this.time = new Time();
    }

    update() {
        const t = this.time.elapsed * 0.00028;
        this.position.x = this.origin.x + Math.sin(t) * 650;
        this.position.y = this.origin.y + Math.sin(t * 0.7) * 180;
        this.position.z = this.origin.z + Math.cos(t * 0.5) * 260;
    }
}

export class OrbitControlsStart extends CameraKeyframeInstance {
    constructor() {
        super(keys.orbitControlsStart);
    }
}
