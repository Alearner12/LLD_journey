// Facade Pattern
// Provides a simplified interface to a complex subsystem

// Complex Subsystems
class CPU {
    freeze(): void {
        console.log('CPU: Freezing...');
    }

    jump(position: number): void {
        console.log(`CPU: Jumping to position ${position}`);
    }

    execute(): void {
        console.log('CPU: Executing...');
    }
}

class Memory {
    load(position: number, data: string): void {
        console.log(`Memory: Loading data "${data}" at position ${position}`);
    }
}

class HardDrive {
    read(lba: number, size: number): string {
        console.log(`HardDrive: Reading ${size} bytes from LBA ${lba}`);
        return 'boot data';
    }
}

// Facade
class ComputerFacade {
    private cpu: CPU;
    private memory: Memory;
    private hardDrive: HardDrive;

    constructor() {
        this.cpu = new CPU();
        this.memory = new Memory();
        this.hardDrive = new HardDrive();
    }

    start(): void {
        console.log('Computer: Starting...');
        this.cpu.freeze();
        this.memory.load(0, this.hardDrive.read(0, 1024));
        this.cpu.jump(0);
        this.cpu.execute();
        console.log('Computer: Started successfully!');
    }
}

// Example 2: Home Theater System
class Amplifier {
    on(): void {
        console.log('Amplifier: Turning on');
    }

    off(): void {
        console.log('Amplifier: Turning off');
    }

    setVolume(level: number): void {
        console.log(`Amplifier: Setting volume to ${level}`);
    }
}

class DVDPlayer {
    on(): void {
        console.log('DVD Player: Turning on');
    }

    off(): void {
        console.log('DVD Player: Turning off');
    }

    play(movie: string): void {
        console.log(`DVD Player: Playing "${movie}"`);
    }
}

class Projector {
    on(): void {
        console.log('Projector: Turning on');
    }

    off(): void {
        console.log('Projector: Turning off');
    }

    wideScreenMode(): void {
        console.log('Projector: Setting wide screen mode');
    }
}

class Lights {
    dim(level: number): void {
        console.log(`Lights: Dimming to ${level}%`);
    }

    on(): void {
        console.log('Lights: Turning on');
    }
}

// Home Theater Facade
class HomeTheaterFacade {
    private amp: Amplifier;
    private dvd: DVDPlayer;
    private projector: Projector;
    private lights: Lights;

    constructor(amp: Amplifier, dvd: DVDPlayer, projector: Projector, lights: Lights) {
        this.amp = amp;
        this.dvd = dvd;
        this.projector = projector;
        this.lights = lights;
    }

    watchMovie(movie: string): void {
        console.log('Home Theater: Getting ready to watch a movie...');
        this.lights.dim(10);
        this.projector.on();
        this.projector.wideScreenMode();
        this.amp.on();
        this.amp.setVolume(5);
        this.dvd.on();
        this.dvd.play(movie);
        console.log('Home Theater: Movie started!');
    }

    endMovie(): void {
        console.log('Home Theater: Shutting down...');
        this.dvd.off();
        this.amp.off();
        this.projector.off();
        this.lights.on();
        console.log('Home Theater: Movie ended!');
    }
}

// Usage
const computer = new ComputerFacade();
computer.start();

const homeTheater = new HomeTheaterFacade(
    new Amplifier(),
    new DVDPlayer(),
    new Projector(),
    new Lights()
);
homeTheater.watchMovie('Inception');
homeTheater.endMovie();

export { ComputerFacade, HomeTheaterFacade };
