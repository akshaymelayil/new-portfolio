import * as THREE from 'three';
import Application from '../Application';
import Time from '../Utils/Time';

export default class FuturisticPC {
    application: Application;
    scene: THREE.Scene;
    time: Time;

    fans: THREE.Group[] = [];
    ramSticks: THREE.MeshStandardMaterial[] = [];
    rgbRings: THREE.MeshBasicMaterial[] = [];
    gpuBarMat: THREE.MeshStandardMaterial | null = null;
    cpuCoreRing: THREE.Mesh | null = null;
    holoCore: THREE.Mesh | null = null;
    holoRingA: THREE.Mesh | null = null;
    holoRingB: THREE.Mesh | null = null;
    keyboardKeys: THREE.MeshStandardMaterial[] = [];
    oledContext: CanvasRenderingContext2D | null = null;
    oledTexture: THREE.CanvasTexture | null = null;
    lastOledDraw = 0;

    constructor() {
        this.application = new Application();
        this.scene = this.application.scene;
        this.time = this.application.time;

        this.createMonitorFrame();
        this.createCPUTower();
        this.createPeripherals();
        this.createHologramCore();
    }

    createMonitorFrame() {
        const monitorGroup = new THREE.Group();
        monitorGroup.position.set(0, 920, 160);
        monitorGroup.rotation.set(-2.5 * THREE.MathUtils.DEG2RAD, 0, 0);

        const chassisMat = new THREE.MeshStandardMaterial({
            color: 0x111927,
            metalness: 0.85,
            roughness: 0.24,
        });
        const darkMetalMat = new THREE.MeshStandardMaterial({
            color: 0x090d16,
            metalness: 0.9,
            roughness: 0.2,
        });
        const cyanGlowMat = new THREE.MeshBasicMaterial({
            color: 0x00f0ff,
        });

        // Outer sleek bezel frame (around 1440x900 screen)
        const w = 1484;
        const h = 944;
        const border = 22;
        const depth = 44;

        // Back plate
        const backPlate = new THREE.Mesh(
            new THREE.BoxGeometry(w, h, 26),
            chassisMat
        );
        backPlate.position.set(0, 0, -26);
        monitorGroup.add(backPlate);

        // Sculpted rear housing hump
        const rearPod = new THREE.Mesh(
            new THREE.BoxGeometry(880, 520, 48),
            darkMetalMat
        );
        rearPod.position.set(0, -30, -52);
        monitorGroup.add(rearPod);

        // Rear V-shaped RGB ambient lightbars
        const leftBar = new THREE.Mesh(
            new THREE.BoxGeometry(16, 420, 10),
            cyanGlowMat
        );
        leftBar.position.set(-210, 20, -78);
        leftBar.rotation.z = 0.45;
        monitorGroup.add(leftBar);

        const rightBar = new THREE.Mesh(
            new THREE.BoxGeometry(16, 420, 10),
            new THREE.MeshBasicMaterial({ color: 0x8b5cf6 })
        );
        rightBar.position.set(210, 20, -78);
        rightBar.rotation.z = -0.45;
        monitorGroup.add(rightBar);

        // Top, bottom, left, right thin anodized bezels
        const topBezel = new THREE.Mesh(
            new THREE.BoxGeometry(w, border, depth),
            darkMetalMat
        );
        topBezel.position.set(0, h / 2 - border / 2, -6);
        monitorGroup.add(topBezel);

        const bottomBezel = new THREE.Mesh(
            new THREE.BoxGeometry(w, border + 14, depth + 6),
            darkMetalMat
        );
        bottomBezel.position.set(0, -h / 2 + border / 2 - 4, -4);
        monitorGroup.add(bottomBezel);

        const leftBezel = new THREE.Mesh(
            new THREE.BoxGeometry(border, h, depth),
            darkMetalMat
        );
        leftBezel.position.set(-w / 2 + border / 2, 0, -6);
        monitorGroup.add(leftBezel);

        const rightBezel = new THREE.Mesh(
            new THREE.BoxGeometry(border, h, depth),
            darkMetalMat
        );
        rightBezel.position.set(w / 2 - border / 2, 0, -6);
        monitorGroup.add(rightBezel);

        // Glowing cyan chin accent strip
        const chinStrip = new THREE.Mesh(
            new THREE.BoxGeometry(240, 4, 4),
            cyanGlowMat
        );
        chinStrip.position.set(0, -h / 2 + 12, 20);
        monitorGroup.add(chinStrip);

        // Top integrated webcam / LiDAR sensor bar
        const camBar = new THREE.Mesh(
            new THREE.BoxGeometry(130, 14, 18),
            chassisMat
        );
        camBar.position.set(0, h / 2 + 6, 4);
        monitorGroup.add(camBar);

        const camLens = new THREE.Mesh(
            new THREE.CylinderGeometry(4, 4, 6, 16),
            cyanGlowMat
        );
        camLens.rotation.x = Math.PI / 2;
        camLens.position.set(0, h / 2 + 6, 14);
        monitorGroup.add(camLens);

        this.scene.add(monitorGroup);

        // CNC Articulated Monitor Stand connecting back of monitor to desk
        const standGroup = new THREE.Group();

        const standBase = new THREE.Mesh(
            new THREE.BoxGeometry(460, 22, 340),
            darkMetalMat
        );
        standBase.position.set(0, 211, -120);
        standGroup.add(standBase);

        const standBaseGlow = new THREE.Mesh(
            new THREE.BoxGeometry(468, 6, 348),
            new THREE.MeshBasicMaterial({
                color: 0x00f0ff,
                transparent: true,
                opacity: 0.65,
            })
        );
        standBaseGlow.position.set(0, 203, -120);
        standGroup.add(standBaseGlow);

        const pillar = new THREE.Mesh(
            new THREE.BoxGeometry(105, 740, 82),
            chassisMat
        );
        pillar.position.set(0, 565, -90);
        pillar.rotation.x = -0.18;
        standGroup.add(pillar);

        const pillarAccent = new THREE.Mesh(
            new THREE.BoxGeometry(12, 580, 12),
            cyanGlowMat
        );
        pillarAccent.position.set(0, 575, -45);
        pillarAccent.rotation.x = -0.18;
        standGroup.add(pillarAccent);

        const armNeck = new THREE.Mesh(
            new THREE.BoxGeometry(130, 95, 190),
            darkMetalMat
        );
        armNeck.position.set(0, 895, 5);
        standGroup.add(armNeck);

        this.scene.add(standGroup);
    }

    createCircuitTexture(): THREE.CanvasTexture {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 512;
        const ctx = canvas.getContext('2d')!;

        ctx.fillStyle = '#070b14';
        ctx.fillRect(0, 0, 512, 512);

        // Subtle PCB grid
        ctx.strokeStyle = 'rgba(0, 240, 255, 0.14)';
        ctx.lineWidth = 2;
        for (let i = 0; i < 26; i++) {
            const x = 24 + i * 18;
            ctx.beginPath();
            ctx.moveTo(x, 20);
            ctx.lineTo(x, 220 + (i % 5) * 40);
            ctx.lineTo(x + 28, 250 + (i % 5) * 40);
            ctx.lineTo(x + 28, 490);
            ctx.stroke();
        }

        // Accent nodes
        ctx.fillStyle = 'rgba(139, 92, 246, 0.45)';
        for (let i = 0; i < 36; i++) {
            const x = ((i * 73) % 460) + 24;
            const y = ((i * 137) % 460) + 24;
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fill();
        }

        const tex = new THREE.CanvasTexture(canvas);
        tex.encoding = THREE.sRGBEncoding;
        return tex;
    }

    createFan(radius: number, colorHex: number): THREE.Group {
        const fan = new THREE.Group();

        // Outer glowing halo ring
        const ringGeo = new THREE.TorusGeometry(radius, 7, 12, 32);
        const ringMat = new THREE.MeshBasicMaterial({ color: colorHex });
        this.rgbRings.push(ringMat);
        const ring = new THREE.Mesh(ringGeo, ringMat);
        fan.add(ring);

        // Shroud frame
        const housing = new THREE.Mesh(
            new THREE.TorusGeometry(radius + 9, 6, 8, 32),
            new THREE.MeshStandardMaterial({
                color: 0x0d1320,
                metalness: 0.8,
                roughness: 0.3,
            })
        );
        fan.add(housing);

        // Spinning blade assembly
        const rotor = new THREE.Group();
        rotor.name = 'rotor';

        const hub = new THREE.Mesh(
            new THREE.CylinderGeometry(radius * 0.28, radius * 0.28, 16, 20),
            new THREE.MeshStandardMaterial({
                color: 0x162235,
                metalness: 0.9,
                roughness: 0.2,
            })
        );
        hub.rotation.x = Math.PI / 2;
        rotor.add(hub);

        const bladeMat = new THREE.MeshStandardMaterial({
            color: 0x1f2d44,
            metalness: 0.6,
            roughness: 0.3,
            emissive: colorHex,
            emissiveIntensity: 0.18,
        });

        const bladeCount = 7;
        for (let i = 0; i < bladeCount; i++) {
            const angle = (i / bladeCount) * Math.PI * 2;
            const bladePivot = new THREE.Group();
            bladePivot.rotation.z = angle;

            const blade = new THREE.Mesh(
                new THREE.BoxGeometry(radius * 0.72, radius * 0.22, 4),
                bladeMat
            );
            blade.position.x = radius * 0.52;
            blade.rotation.x = 0.45;
            bladePivot.add(blade);
            rotor.add(bladePivot);
        }

        fan.add(rotor);
        this.fans.push(rotor);
        return fan;
    }

    createCPUTower() {
        const pcGroup = new THREE.Group();
        // Placed on right side of desk, angled toward camera to showcase glass interior
        pcGroup.position.set(1380, 200, 140);
        pcGroup.rotation.y = -22 * THREE.MathUtils.DEG2RAD;

        const W = 440;
        const H = 920;
        const D = 840;

        const frameMat = new THREE.MeshStandardMaterial({
            color: 0x0e1524,
            metalness: 0.85,
            roughness: 0.26,
        });
        const innerMat = new THREE.MeshStandardMaterial({
            color: 0x070b14,
            metalness: 0.6,
            roughness: 0.45,
        });

        // Case feet
        [
            [-W / 2 + 45, -D / 2 + 65],
            [W / 2 - 45, -D / 2 + 65],
            [-W / 2 + 45, D / 2 - 65],
            [W / 2 - 45, D / 2 - 65],
        ].forEach(([fx, fz]) => {
            const foot = new THREE.Mesh(
                new THREE.BoxGeometry(60, 24, 90),
                frameMat
            );
            foot.position.set(fx, 12, fz);
            pcGroup.add(foot);
        });

        // Bottom & Top chassis plates
        const bottomPlate = new THREE.Mesh(
            new THREE.BoxGeometry(W, 28, D),
            frameMat
        );
        bottomPlate.position.set(0, 38, 0);
        pcGroup.add(bottomPlate);

        const topPlate = new THREE.Mesh(
            new THREE.BoxGeometry(W, 32, D),
            frameMat
        );
        topPlate.position.set(0, H - 16, 0);
        pcGroup.add(topPlate);

        // Right opaque side panel (away from viewer)
        const rightWall = new THREE.Mesh(
            new THREE.BoxGeometry(26, H - 40, D),
            frameMat
        );
        rightWall.position.set(W / 2 - 13, H / 2 + 12, 0);
        pcGroup.add(rightWall);

        // Rear panel
        const backWall = new THREE.Mesh(
            new THREE.BoxGeometry(W, H - 40, 26),
            frameMat
        );
        backWall.position.set(0, H / 2 + 12, -D / 2 + 13);
        pcGroup.add(backWall);

        // Front tempered-glass / mesh chamfered frame
        const frontFrameLeft = new THREE.Mesh(
            new THREE.BoxGeometry(36, H - 40, 34),
            frameMat
        );
        frontFrameLeft.position.set(-W / 2 + 18, H / 2 + 12, D / 2 - 17);
        pcGroup.add(frontFrameLeft);

        const frontFrameRight = new THREE.Mesh(
            new THREE.BoxGeometry(36, H - 40, 34),
            frameMat
        );
        frontFrameRight.position.set(W / 2 - 18, H / 2 + 12, D / 2 - 17);
        pcGroup.add(frontFrameRight);

        // Front cyan RGB vertical accent strips
        const frontNeonL = new THREE.Mesh(
            new THREE.BoxGeometry(6, H - 90, 6),
            new THREE.MeshBasicMaterial({ color: 0x00f0ff })
        );
        frontNeonL.position.set(-W / 2 + 4, H / 2 + 12, D / 2 + 2);
        pcGroup.add(frontNeonL);

        const frontNeonR = new THREE.Mesh(
            new THREE.BoxGeometry(6, H - 90, 6),
            new THREE.MeshBasicMaterial({ color: 0x8b5cf6 })
        );
        frontNeonR.position.set(W / 2 - 4, H / 2 + 12, D / 2 + 2);
        pcGroup.add(frontNeonR);

        // 3x Front 120mm Intake RGB Fans
        for (let i = 0; i < 3; i++) {
            const fan = this.createFan(92, i === 1 ? 0x8b5cf6 : 0x00f0ff);
            fan.position.set(0, 235 + i * 210, D / 2 - 36);
            pcGroup.add(fan);
        }

        // Front glass panel (semi-transparent tinted)
        const frontGlass = new THREE.Mesh(
            new THREE.PlaneGeometry(W - 72, H - 64),
            new THREE.MeshPhysicalMaterial({
                color: 0x081322,
                transparent: true,
                opacity: 0.28,
                roughness: 0.08,
                metalness: 0.15,
                clearcoat: 1,
            })
        );
        frontGlass.position.set(0, H / 2 + 12, D / 2 - 2);
        pcGroup.add(frontGlass);

        // PSU Shroud at bottom
        const psuShroud = new THREE.Mesh(
            new THREE.BoxGeometry(W - 60, 170, D - 60),
            innerMat
        );
        psuShroud.position.set(0, 130, -10);
        pcGroup.add(psuShroud);

        // Live OLED Telemetry Display embedded on PSU Shroud side
        const oledCanvas = document.createElement('canvas');
        oledCanvas.width = 512;
        oledCanvas.height = 192;
        this.oledContext = oledCanvas.getContext('2d');
        this.oledTexture = new THREE.CanvasTexture(oledCanvas);
        this.oledTexture.encoding = THREE.sRGBEncoding;

        const oledMesh = new THREE.Mesh(
            new THREE.PlaneGeometry(310, 110),
            new THREE.MeshBasicMaterial({ map: this.oledTexture })
        );
        oledMesh.rotation.y = -Math.PI / 2;
        oledMesh.position.set(-W / 2 + 26, 132, -80);
        pcGroup.add(oledMesh);

        // Motherboard tray & PCB
        const moboMat = new THREE.MeshStandardMaterial({
            map: this.createCircuitTexture(),
            metalness: 0.4,
            roughness: 0.5,
            emissive: 0x003344,
            emissiveIntensity: 0.35,
        });
        const motherboard = new THREE.Mesh(
            new THREE.BoxGeometry(24, 520, 440),
            moboMat
        );
        motherboard.position.set(W / 2 - 58, 560, -85);
        pcGroup.add(motherboard);

        // AIO Liquid Cooler CPU Waterblock
        const cpuBlock = new THREE.Mesh(
            new THREE.CylinderGeometry(72, 72, 48, 8),
            new THREE.MeshStandardMaterial({
                color: 0x121d30,
                metalness: 0.9,
                roughness: 0.18,
            })
        );
        cpuBlock.rotation.z = Math.PI / 2;
        cpuBlock.position.set(W / 2 - 86, 625, -135);
        pcGroup.add(cpuBlock);

        this.cpuCoreRing = new THREE.Mesh(
            new THREE.TorusGeometry(46, 7, 12, 24),
            new THREE.MeshBasicMaterial({ color: 0x00f0ff })
        );
        this.cpuCoreRing.rotation.y = -Math.PI / 2;
        this.cpuCoreRing.position.set(W / 2 - 112, 625, -135);
        pcGroup.add(this.cpuCoreRing);

        const cpuCoreCenter = new THREE.Mesh(
            new THREE.CircleGeometry(24, 24),
            new THREE.MeshBasicMaterial({ color: 0x8b5cf6 })
        );
        cpuCoreCenter.rotation.y = -Math.PI / 2;
        cpuCoreCenter.position.set(W / 2 - 112, 625, -135);
        pcGroup.add(cpuCoreCenter);

        // Top Liquid Cooling Radiator + 2x Top RGB Fans
        const radiator = new THREE.Mesh(
            new THREE.BoxGeometry(260, 46, 520),
            innerMat
        );
        radiator.position.set(-20, H - 56, -40);
        pcGroup.add(radiator);

        for (let i = 0; i < 2; i++) {
            const topFan = this.createFan(85, 0x00f0ff);
            topFan.rotation.x = Math.PI / 2;
            topFan.position.set(-20, H - 84, -155 + i * 215);
            pcGroup.add(topFan);
        }

        // Braided AIO Coolant Tubes curving from CPU block up to Radiator
        const tubeMat = new THREE.MeshStandardMaterial({
            color: 0x162238,
            roughness: 0.6,
            metalness: 0.3,
        });
        [-18, 18].forEach((offset) => {
            const curve = new THREE.CatmullRomCurve3([
                new THREE.Vector3(W / 2 - 92, 625 + offset * 0.4, -100 + offset),
                new THREE.Vector3(W / 2 - 175, 700, -10 + offset),
                new THREE.Vector3(40, 805, 85 + offset),
                new THREE.Vector3(-20, H - 72, 130 + offset),
            ]);
            const tubeGeo = new THREE.TubeGeometry(curve, 24, 11, 10, false);
            pcGroup.add(new THREE.Mesh(tubeGeo, tubeMat));
        });

        // 4x DDR5 RGB RAM Modules
        for (let i = 0; i < 4; i++) {
            const ramMat = new THREE.MeshStandardMaterial({
                color: 0x1a263b,
                emissive: 0x00f0ff,
                emissiveIntensity: 1.3,
                metalness: 0.7,
                roughness: 0.2,
            });
            this.ramSticks.push(ramMat);
            const ram = new THREE.Mesh(
                new THREE.BoxGeometry(46, 175, 11),
                ramMat
            );
            ram.position.set(W / 2 - 84, 625, 15 + i * 22);
            pcGroup.add(ram);
        }

        // Flagship Triple-Fan GPU
        const gpuBody = new THREE.Mesh(
            new THREE.BoxGeometry(190, 74, 465),
            new THREE.MeshStandardMaterial({
                color: 0x141d2e,
                metalness: 0.85,
                roughness: 0.22,
            })
        );
        gpuBody.position.set(W / 2 - 140, 415, -50);
        pcGroup.add(gpuBody);

        this.gpuBarMat = new THREE.MeshStandardMaterial({
            color: 0x00f0ff,
            emissive: 0x00f0ff,
            emissiveIntensity: 1.6,
        });
        const gpuLightBar = new THREE.Mesh(
            new THREE.BoxGeometry(10, 14, 380),
            this.gpuBarMat
        );
        gpuLightBar.position.set(W / 2 - 236, 424, -50);
        pcGroup.add(gpuLightBar);

        // Rear Exhaust RGB Fan
        const rearFan = this.createFan(78, 0x8b5cf6);
        rearFan.position.set(20, 680, -D / 2 + 36);
        pcGroup.add(rearFan);

        // Tempered Glass Left Side Panel (facing viewer!)
        const sideGlass = new THREE.Mesh(
            new THREE.PlaneGeometry(D - 48, H - 64),
            new THREE.MeshPhysicalMaterial({
                color: 0x0c1a2e,
                transparent: true,
                opacity: 0.2,
                roughness: 0.06,
                metalness: 0.1,
                clearcoat: 1.0,
                side: THREE.DoubleSide,
            })
        );
        sideGlass.rotation.y = -Math.PI / 2;
        sideGlass.position.set(-W / 2 + 8, H / 2 + 12, 0);
        pcGroup.add(sideGlass);

        // Glass thumb-screws
        [
            [H - 55, -D / 2 + 55],
            [H - 55, D / 2 - 55],
            [70, -D / 2 + 55],
            [70, D / 2 - 55],
        ].forEach(([sy, sz]) => {
            const screw = new THREE.Mesh(
                new THREE.CylinderGeometry(12, 12, 14, 16),
                frameMat
            );
            screw.rotation.z = Math.PI / 2;
            screw.position.set(-W / 2 + 6, sy, sz);
            pcGroup.add(screw);
        });

        this.scene.add(pcGroup);
    }

    createPeripherals() {
        // Low-profile futuristic RGB Mechanical Keyboard
        const kbGroup = new THREE.Group();
        kbGroup.position.set(-140, 222, 680);
        kbGroup.rotation.x = 4 * THREE.MathUtils.DEG2RAD;

        const kbDeck = new THREE.Mesh(
            new THREE.BoxGeometry(780, 20, 270),
            new THREE.MeshStandardMaterial({
                color: 0x131c2e,
                metalness: 0.85,
                roughness: 0.28,
            })
        );
        kbGroup.add(kbDeck);

        const kbGlow = new THREE.Mesh(
            new THREE.BoxGeometry(790, 8, 280),
            new THREE.MeshBasicMaterial({ color: 0x00f0ff })
        );
        kbGlow.position.y = -7;
        kbGroup.add(kbGlow);

        // Individual sculpted keycaps across 5 rows
        for (let row = 0; row < 5; row++) {
            const rowMat = new THREE.MeshStandardMaterial({
                color: 0x0b101b,
                metalness: 0.4,
                roughness: 0.45,
                emissive: 0x00f0ff,
                emissiveIntensity: 0.35,
            });
            this.keyboardKeys.push(rowMat);
            const cols = row === 4 ? 9 : 14;
            for (let col = 0; col < cols; col++) {
                const keyW = row === 4 && col === 4 ? 170 : 38;
                const key = new THREE.Mesh(
                    new THREE.BoxGeometry(keyW, 12, 34),
                    rowMat
                );
                const xOffset =
                    row === 4
                        ? (col - 4) * 72
                        : (col - (cols - 1) / 2) * 51;
                key.position.set(xOffset, 15, (row - 2) * 46);
                kbGroup.add(key);
            }
        }
        this.scene.add(kbGroup);

        // Ergonomic Wireless Pro Mouse
        const mouseGroup = new THREE.Group();
        mouseGroup.position.set(550, 222, 690);

        const mouseBody = new THREE.Mesh(
            new THREE.BoxGeometry(128, 42, 215),
            new THREE.MeshStandardMaterial({
                color: 0x121b2d,
                metalness: 0.75,
                roughness: 0.25,
            })
        );
        mouseBody.position.y = 14;
        mouseGroup.add(mouseBody);

        const mouseGlow = new THREE.Mesh(
            new THREE.BoxGeometry(134, 8, 220),
            new THREE.MeshBasicMaterial({ color: 0x00f0ff })
        );
        mouseGlow.position.y = -2;
        mouseGroup.add(mouseGlow);

        const scrollWheel = new THREE.Mesh(
            new THREE.CylinderGeometry(12, 12, 16, 16),
            new THREE.MeshBasicMaterial({ color: 0x8b5cf6 })
        );
        scrollWheel.rotation.z = Math.PI / 2;
        scrollWheel.position.set(0, 34, -52);
        mouseGroup.add(scrollWheel);

        this.scene.add(mouseGroup);

        // Dual Studio Monitor Speakers
        [-940, 860].forEach((sx, idx) => {
            const spk = new THREE.Group();
            spk.position.set(sx, 200, -10);
            spk.rotation.y = (idx === 0 ? 18 : -18) * THREE.MathUtils.DEG2RAD;

            const cab = new THREE.Mesh(
                new THREE.BoxGeometry(200, 320, 220),
                new THREE.MeshStandardMaterial({
                    color: 0x0d1422,
                    metalness: 0.75,
                    roughness: 0.3,
                })
            );
            cab.position.y = 160;
            spk.add(cab);

            const wooferRing = new THREE.Mesh(
                new THREE.TorusGeometry(58, 5, 12, 32),
                new THREE.MeshBasicMaterial({
                    color: idx === 0 ? 0x00f0ff : 0x8b5cf6,
                })
            );
            wooferRing.position.set(0, 125, 112);
            spk.add(wooferRing);

            const tweeter = new THREE.Mesh(
                new THREE.TorusGeometry(24, 3, 12, 24),
                new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
            );
            tweeter.position.set(0, 240, 112);
            spk.add(tweeter);

            this.scene.add(spk);
        });
    }

    createHologramCore() {
        const holoGroup = new THREE.Group();
        holoGroup.position.set(-1280, 200, 420);

        const pad = new THREE.Mesh(
            new THREE.CylinderGeometry(175, 200, 32, 32),
            new THREE.MeshStandardMaterial({
                color: 0x101829,
                metalness: 0.85,
                roughness: 0.2,
            })
        );
        pad.position.y = 16;
        holoGroup.add(pad);

        const padRing = new THREE.Mesh(
            new THREE.TorusGeometry(155, 5, 12, 36),
            new THREE.MeshBasicMaterial({ color: 0x00f0ff })
        );
        padRing.rotation.x = Math.PI / 2;
        padRing.position.y = 33;
        holoGroup.add(padRing);

        // Translucent hologram beam cone
        const beam = new THREE.Mesh(
            new THREE.CylinderGeometry(130, 50, 320, 24, 1, true),
            new THREE.MeshBasicMaterial({
                color: 0x00f0ff,
                transparent: true,
                opacity: 0.08,
                side: THREE.DoubleSide,
                blending: THREE.AdditiveBlending,
                depthWrite: false,
            })
        );
        beam.position.y = 195;
        holoGroup.add(beam);

        // Floating Neural Icosahedron Core
        this.holoCore = new THREE.Mesh(
            new THREE.IcosahedronGeometry(78, 1),
            new THREE.MeshBasicMaterial({
                color: 0x00f0ff,
                wireframe: true,
                transparent: true,
                opacity: 0.85,
            })
        );
        this.holoCore.position.y = 265;
        holoGroup.add(this.holoCore);

        const innerSpark = new THREE.Mesh(
            new THREE.OctahedronGeometry(36, 0),
            new THREE.MeshBasicMaterial({
                color: 0x8b5cf6,
                transparent: true,
                opacity: 0.9,
            })
        );
        this.holoCore.add(innerSpark);

        this.holoRingA = new THREE.Mesh(
            new THREE.TorusGeometry(118, 3, 12, 48),
            new THREE.MeshBasicMaterial({
                color: 0x38bdf8,
                transparent: true,
                opacity: 0.7,
            })
        );
        this.holoRingA.position.y = 265;
        holoGroup.add(this.holoRingA);

        this.holoRingB = new THREE.Mesh(
            new THREE.TorusGeometry(138, 2.5, 12, 48),
            new THREE.MeshBasicMaterial({
                color: 0xa855f7,
                transparent: true,
                opacity: 0.55,
            })
        );
        this.holoRingB.position.y = 265;
        holoGroup.add(this.holoRingB);

        this.scene.add(holoGroup);
    }

    drawOledTelemetry(t: number) {
        if (!this.oledContext || !this.oledTexture) return;
        const ctx = this.oledContext;
        ctx.fillStyle = '#040812';
        ctx.fillRect(0, 0, 512, 192);

        ctx.strokeStyle = '#00f0ff';
        ctx.lineWidth = 3;
        ctx.strokeRect(6, 6, 500, 180);

        ctx.fillStyle = '#00f0ff';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('AKSHAY-RIG // NEURAL-X4', 22, 38);

        const cpuTemp = Math.round(33 + Math.sin(t * 0.9) * 2);
        const gpuTemp = Math.round(41 + Math.cos(t * 0.7) * 2);
        ctx.fillStyle = '#e2e8f0';
        ctx.font = 'bold 26px monospace';
        ctx.fillText(`CPU ${cpuTemp}°C   GPU ${gpuTemp}°C`, 22, 82);

        ctx.fillStyle = '#10b981';
        ctx.font = '18px monospace';
        ctx.fillText('AI PIPELINE: ACTIVE  |  64GB DDR5', 22, 114);

        // Live animated telemetry waveform
        ctx.beginPath();
        ctx.strokeStyle = '#8b5cf6';
        ctx.lineWidth = 3;
        for (let x = 22; x < 490; x += 8) {
            const y =
                152 +
                Math.sin(x * 0.04 + t * 4.5) * 12 +
                Math.cos(x * 0.09 - t * 3) * 6;
            if (x === 22) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        this.oledTexture.needsUpdate = true;
    }

    update() {
        const t = this.time.elapsed * 0.001;

        // Spin all cooling fans smoothly
        for (let i = 0; i < this.fans.length; i++) {
            this.fans[i].rotation.z -= 0.14;
        }

        // Cycle RGB fan halo colors smoothly
        for (let i = 0; i < this.rgbRings.length; i++) {
            const hue = (0.52 + t * 0.08 + i * 0.06) % 1;
            this.rgbRings[i].color.setHSL(hue, 0.95, 0.56);
        }

        // Wave-animate DDR5 RAM sticks
        for (let i = 0; i < this.ramSticks.length; i++) {
            const hue = (0.55 + t * 0.14 + i * 0.07) % 1;
            this.ramSticks[i].emissive.setHSL(hue, 0.95, 0.55);
        }

        // Keyboard RGB wave
        for (let i = 0; i < this.keyboardKeys.length; i++) {
            const hue = (0.52 + t * 0.1 + i * 0.05) % 1;
            this.keyboardKeys[i].emissive.setHSL(hue, 0.9, 0.52);
        }

        // GPU lightbar pulse
        if (this.gpuBarMat) {
            const hue = (0.56 + Math.sin(t * 0.7) * 0.12) % 1;
            this.gpuBarMat.color.setHSL(hue, 0.95, 0.58);
            this.gpuBarMat.emissive.setHSL(hue, 0.95, 0.52);
        }

        // CPU block ring rotation
        if (this.cpuCoreRing) {
            this.cpuCoreRing.rotation.x = t * 1.6;
        }

        // Hologram Core levitation & gyroscopic rotation
        if (this.holoCore) {
            this.holoCore.position.y = 265 + Math.sin(t * 1.8) * 18;
            this.holoCore.rotation.y = t * 0.75;
            this.holoCore.rotation.x = Math.sin(t * 0.5) * 0.25;
        }
        if (this.holoRingA) {
            this.holoRingA.position.y = 265 + Math.sin(t * 1.8) * 18;
            this.holoRingA.rotation.x = t * 0.9;
            this.holoRingA.rotation.y = t * 0.55;
        }
        if (this.holoRingB) {
            this.holoRingB.position.y = 265 + Math.sin(t * 1.8) * 18;
            this.holoRingB.rotation.x = -t * 0.65;
            this.holoRingB.rotation.z = t * 0.8;
        }

        // Throttle OLED canvas redraw (~12 fps for crisp performance)
        if (this.time.elapsed - this.lastOledDraw > 85) {
            this.lastOledDraw = this.time.elapsed;
            this.drawOledTelemetry(t);
        }
    }
}
