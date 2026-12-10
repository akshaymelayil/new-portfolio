import * as THREE from 'three';
import Application from '../Application';
import Time from '../Utils/Time';

export default class FuturisticEnvironment {
    application: Application;
    scene: THREE.Scene;
    time: Time;
    gridMaterial: THREE.ShaderMaterial | null = null;
    particles: THREE.Points | null = null;
    deskTrimMaterial: THREE.MeshStandardMaterial | null = null;
    matGlowMaterial: THREE.MeshBasicMaterial | null = null;
    keyLight: THREE.PointLight | null = null;
    cyanBounce: THREE.PointLight | null = null;
    violetLight: THREE.PointLight | null = null;

    constructor() {
        this.application = new Application();
        this.scene = this.application.scene;
        this.time = this.application.time;

        this.setupAtmosphere();
        this.setupLighting();
        this.createCyberFloor();
        this.createDesk();
        this.createQuantumParticles();
    }

    setupAtmosphere() {
        this.scene.background = new THREE.Color(0x03060c);
        this.scene.fog = new THREE.FogExp2(0x03060c, 0.000048);
    }

    setupLighting() {
        const ambient = new THREE.AmbientLight(0x88b4e8, 0.65);
        this.scene.add(ambient);

        const hemi = new THREE.HemisphereLight(0x38bdf8, 0x090d16, 0.9);
        this.scene.add(hemi);

        const dirLight = new THREE.DirectionalLight(0xdbeafe, 1.35);
        dirLight.position.set(-2200, 4200, 3200);
        this.scene.add(dirLight);

        const rimLight = new THREE.DirectionalLight(0x8b5cf6, 0.85);
        rimLight.position.set(2800, 2600, -3200);
        this.scene.add(rimLight);

        this.cyanBounce = new THREE.PointLight(0x00f0ff, 2.2, 4800, 1.4);
        this.cyanBounce.position.set(0, 1100, 950);
        this.scene.add(this.cyanBounce);

        this.violetLight = new THREE.PointLight(0x8b5cf6, 2.4, 3400, 1.4);
        this.violetLight.position.set(1380, 750, 350);
        this.scene.add(this.violetLight);

        this.keyLight = new THREE.PointLight(0x10b981, 1.4, 2800, 1.5);
        this.keyLight.position.set(-1280, 650, 420);
        this.scene.add(this.keyLight);
    }

    createCyberFloor() {
        const floorGeo = new THREE.PlaneGeometry(42000, 42000, 1, 1);
        this.gridMaterial = new THREE.ShaderMaterial({
            transparent: true,
            uniforms: {
                uTime: { value: 0 },
                uColorA: { value: new THREE.Color(0x00f0ff) },
                uColorB: { value: new THREE.Color(0x8b5cf6) },
            },
            vertexShader: `
                varying vec3 vWorldPos;
                void main() {
                    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
                    vWorldPos = worldPosition.xyz;
                    gl_Position = projectionMatrix * viewMatrix * worldPosition;
                }
            `,
            fragmentShader: `
                varying vec3 vWorldPos;
                uniform float uTime;
                uniform vec3 uColorA;
                uniform vec3 uColorB;

                float gridLine(vec2 coord, float spacing, float width) {
                    vec2 p = abs(fract(coord / spacing - 0.5) - 0.5) / fwidth(coord / spacing);
                    float line = min(p.x, p.y);
                    return 1.0 - min(line / width, 1.0);
                }

                void main() {
                    vec2 coord = vWorldPos.xz;
                    float dist = length(coord);
                    float fade = exp(-dist * 0.00014);

                    float minor = gridLine(coord, 450.0, 1.1) * 0.22;
                    float major = gridLine(coord, 2250.0, 1.6) * 0.55;

                    float pulse = 0.5 + 0.5 * sin(dist * 0.0012 - uTime * 1.8);
                    vec3 gridCol = mix(uColorA, uColorB, clamp(dist / 9000.0 + pulse * 0.2, 0.0, 1.0));

                    float alpha = clamp((minor + major) * fade, 0.0, 0.85);
                    vec3 baseCol = vec3(0.015, 0.025, 0.055);
                    vec3 finalCol = mix(baseCol, gridCol, alpha);

                    gl_FragColor = vec4(finalCol, max(alpha, 0.92 * fade));
                }
            `,
        });

        const floor = new THREE.Mesh(floorGeo, this.gridMaterial);
        floor.rotation.x = -Math.PI / 2;
        floor.position.y = -1100;
        this.scene.add(floor);

        // Subtle reflective pedestal pad directly under desk
        const padGeo = new THREE.CylinderGeometry(2800, 2950, 24, 48);
        const padMat = new THREE.MeshStandardMaterial({
            color: 0x070c17,
            metalness: 0.7,
            roughness: 0.35,
        });
        const pad = new THREE.Mesh(padGeo, padMat);
        pad.position.set(0, -1088, 220);
        this.scene.add(pad);

        const ringGeo = new THREE.RingGeometry(2780, 2810, 64);
        const ringMat = new THREE.MeshBasicMaterial({
            color: 0x00f0ff,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.4,
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = -Math.PI / 2;
        ring.position.set(0, -1074, 220);
        this.scene.add(ring);
    }

    createDesk() {
        const deskGroup = new THREE.Group();

        // Main carbon/obsidian tabletop (top surface at y = 200)
        const topGeo = new THREE.BoxGeometry(4300, 100, 2000);
        const topMat = new THREE.MeshStandardMaterial({
            color: 0x0b1220,
            metalness: 0.68,
            roughness: 0.28,
        });
        const tabletop = new THREE.Mesh(topGeo, topMat);
        tabletop.position.set(0, 150, 220);
        deskGroup.add(tabletop);

        // Brushed inner carbon deck inlay
        const inlayGeo = new THREE.BoxGeometry(4120, 6, 1820);
        const inlayMat = new THREE.MeshStandardMaterial({
            color: 0x101a2e,
            metalness: 0.5,
            roughness: 0.42,
        });
        const inlay = new THREE.Mesh(inlayGeo, inlayMat);
        inlay.position.set(0, 200, 220);
        deskGroup.add(inlay);

        // Glowing cyan perimeter LED strip
        const trimGeo = new THREE.BoxGeometry(4316, 16, 2016);
        this.deskTrimMaterial = new THREE.MeshStandardMaterial({
            color: 0x00f0ff,
            emissive: 0x00d8ff,
            emissiveIntensity: 1.5,
            metalness: 0.2,
            roughness: 0.2,
        });
        const trim = new THREE.Mesh(trimGeo, this.deskTrimMaterial);
        trim.position.set(0, 138, 220);
        deskGroup.add(trim);

        // Sculpted titanium angular legs (left & right)
        const legMat = new THREE.MeshStandardMaterial({
            color: 0x141e30,
            metalness: 0.85,
            roughness: 0.25,
        });
        const accentMat = new THREE.MeshBasicMaterial({
            color: 0x38bdf8,
            transparent: true,
            opacity: 0.7,
        });

        [-1780, 1780].forEach((xPos) => {
            const legPillar = new THREE.Mesh(
                new THREE.BoxGeometry(150, 1220, 960),
                legMat
            );
            legPillar.position.set(xPos, -490, 220);
            deskGroup.add(legPillar);

            const legFoot = new THREE.Mesh(
                new THREE.BoxGeometry(220, 60, 1460),
                legMat
            );
            legFoot.position.set(xPos, -1060, 220);
            deskGroup.add(legFoot);

            const legGlow = new THREE.Mesh(
                new THREE.BoxGeometry(16, 1080, 40),
                accentMat
            );
            legGlow.position.set(xPos > 0 ? xPos - 76 : xPos + 76, -490, 680);
            deskGroup.add(legGlow);
        });

        // Under-desk cable spine / rear beam
        const beam = new THREE.Mesh(
            new THREE.BoxGeometry(3500, 110, 160),
            legMat
        );
        beam.position.set(0, 45, -360);
        deskGroup.add(beam);

        // Illuminated RGB Gaming/Workstation Desk Mat
        const matGeo = new THREE.BoxGeometry(2100, 10, 880);
        const matMat = new THREE.MeshStandardMaterial({
            color: 0x080d17,
            metalness: 0.15,
            roughness: 0.85,
        });
        const deskMat = new THREE.Mesh(matGeo, matMat);
        deskMat.position.set(-40, 206, 620);
        deskGroup.add(deskMat);

        const matEdgeGeo = new THREE.BoxGeometry(2114, 6, 894);
        this.matGlowMaterial = new THREE.MeshBasicMaterial({
            color: 0x00f0ff,
            transparent: true,
            opacity: 0.85,
        });
        const matEdge = new THREE.Mesh(matEdgeGeo, this.matGlowMaterial);
        matEdge.position.set(-40, 204, 620);
        deskGroup.add(matEdge);

        this.scene.add(deskGroup);
    }

    createQuantumParticles() {
        const count = 420;
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);

        const colorCyan = new THREE.Color(0x00f0ff);
        const colorViolet = new THREE.Color(0x8b5cf6);
        const colorMint = new THREE.Color(0x10b981);

        for (let i = 0; i < count; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 14000;
            positions[i * 3 + 1] = Math.random() * 6500 - 900;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 14000;

            const pick = Math.random();
            const col =
                pick < 0.5 ? colorCyan : pick < 0.85 ? colorViolet : colorMint;
            colors[i * 3] = col.r;
            colors[i * 3 + 1] = col.g;
            colors[i * 3 + 2] = col.b;
        }

        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const mat = new THREE.PointsMaterial({
            size: 28,
            vertexColors: true,
            transparent: true,
            opacity: 0.65,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
        });

        this.particles = new THREE.Points(geo, mat);
        this.scene.add(this.particles);
    }

    update() {
        const t = this.time.elapsed * 0.001;

        if (this.gridMaterial) {
            this.gridMaterial.uniforms.uTime.value = t;
        }

        if (this.particles) {
            this.particles.rotation.y = t * 0.018;
            this.particles.position.y = Math.sin(t * 0.5) * 45;
        }

        if (this.matGlowMaterial) {
            const hue = (0.52 + Math.sin(t * 0.35) * 0.08) % 1;
            this.matGlowMaterial.color.setHSL(hue, 0.95, 0.58);
        }

        if (this.deskTrimMaterial) {
            this.deskTrimMaterial.emissiveIntensity =
                1.2 + Math.sin(t * 1.4) * 0.35;
        }

        if (this.violetLight) {
            this.violetLight.intensity = 2.0 + Math.sin(t * 2.1) * 0.4;
        }
    }
}
