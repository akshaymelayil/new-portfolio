import Application from '../Application';
import Resources from '../Utils/Resources';
import FuturisticEnvironment from './FuturisticEnvironment';
import FuturisticPC from './FuturisticPC';
import MonitorScreen from './MonitorScreen';
import AudioManager from '../Audio/AudioManager';

export default class World {
    application: Application;
    scene: THREE.Scene;
    resources: Resources;

    environment: FuturisticEnvironment;
    futuristicPC: FuturisticPC;
    monitorScreen: MonitorScreen;
    audioManager: AudioManager;

    constructor() {
        this.application = new Application();
        this.scene = this.application.scene;
        this.resources = this.application.resources;

        this.resources.on('ready', () => {
            this.environment = new FuturisticEnvironment();
            this.futuristicPC = new FuturisticPC();
            this.monitorScreen = new MonitorScreen();
            this.audioManager = new AudioManager();
        });
    }

    update() {
        if (this.monitorScreen) this.monitorScreen.update();
        if (this.environment) this.environment.update();
        if (this.futuristicPC) this.futuristicPC.update();
        if (this.audioManager) this.audioManager.update();
    }
}
