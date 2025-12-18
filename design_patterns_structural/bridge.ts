// Bridge Pattern
// Separates abstraction from implementation so they can vary independently

// Implementation Interface
interface Device {
    isEnabled(): boolean;
    enable(): void;
    disable(): void;
    getVolume(): number;
    setVolume(volume: number): void;
    getChannel(): number;
    setChannel(channel: number): void;
}

// Concrete Implementations
class TV implements Device {
    private on: boolean = false;
    private volume: number = 30;
    private channel: number = 1;

    isEnabled(): boolean {
        return this.on;
    }

    enable(): void {
        this.on = true;
        console.log('TV is now ON');
    }

    disable(): void {
        this.on = false;
        console.log('TV is now OFF');
    }

    getVolume(): number {
        return this.volume;
    }

    setVolume(volume: number): void {
        this.volume = Math.max(0, Math.min(100, volume));
        console.log(`TV volume set to ${this.volume}`);
    }

    getChannel(): number {
        return this.channel;
    }

    setChannel(channel: number): void {
        this.channel = channel;
        console.log(`TV channel set to ${this.channel}`);
    }
}

class Radio implements Device {
    private on: boolean = false;
    private volume: number = 20;
    private channel: number = 1;

    isEnabled(): boolean {
        return this.on;
    }

    enable(): void {
        this.on = true;
        console.log('Radio is now ON');
    }

    disable(): void {
        this.on = false;
        console.log('Radio is now OFF');
    }

    getVolume(): number {
        return this.volume;
    }

    setVolume(volume: number): void {
        this.volume = Math.max(0, Math.min(100, volume));
        console.log(`Radio volume set to ${this.volume}`);
    }

    getChannel(): number {
        return this.channel;
    }

    setChannel(channel: number): void {
        this.channel = channel;
        console.log(`Radio station set to ${this.channel}`);
    }
}

// Abstraction
class RemoteControl {
    protected device: Device;

    constructor(device: Device) {
        this.device = device;
    }

    togglePower(): void {
        if (this.device.isEnabled()) {
            this.device.disable();
        } else {
            this.device.enable();
        }
    }

    volumeUp(): void {
        const currentVolume = this.device.getVolume();
        this.device.setVolume(currentVolume + 10);
    }

    volumeDown(): void {
        const currentVolume = this.device.getVolume();
        this.device.setVolume(currentVolume - 10);
    }

    channelUp(): void {
        const currentChannel = this.device.getChannel();
        this.device.setChannel(currentChannel + 1);
    }

    channelDown(): void {
        const currentChannel = this.device.getChannel();
        this.device.setChannel(currentChannel - 1);
    }
}

// Refined Abstraction
class AdvancedRemoteControl extends RemoteControl {
    mute(): void {
        console.log('Muting device...');
        this.device.setVolume(0);
    }

    setChannel(channel: number): void {
        this.device.setChannel(channel);
    }
}

// Example 2: Shape Drawing
interface DrawingAPI {
    drawCircle(x: number, y: number, radius: number): void;
    drawRectangle(x: number, y: number, width: number, height: number): void;
}

class DrawingAPI1 implements DrawingAPI {
    drawCircle(x: number, y: number, radius: number): void {
        console.log(`API1: Drawing circle at (${x}, ${y}) with radius ${radius}`);
    }

    drawRectangle(x: number, y: number, width: number, height: number): void {
        console.log(`API1: Drawing rectangle at (${x}, ${y}) with dimensions ${width}x${height}`);
    }
}

class DrawingAPI2 implements DrawingAPI {
    drawCircle(x: number, y: number, radius: number): void {
        console.log(`API2: Circle center: (${x}, ${y}), r = ${radius}`);
    }

    drawRectangle(x: number, y: number, width: number, height: number): void {
        console.log(`API2: Rectangle position: (${x}, ${y}), size: ${width}x${height}`);
    }
}

abstract class Shape {
    protected drawingAPI: DrawingAPI;

    constructor(drawingAPI: DrawingAPI) {
        this.drawingAPI = drawingAPI;
    }

    abstract draw(): void;
    abstract resize(factor: number): void;
}

class CircleShape extends Shape {
    constructor(
        private x: number,
        private y: number,
        private radius: number,
        drawingAPI: DrawingAPI
    ) {
        super(drawingAPI);
    }

    draw(): void {
        this.drawingAPI.drawCircle(this.x, this.y, this.radius);
    }

    resize(factor: number): void {
        this.radius *= factor;
    }
}

class RectangleShape extends Shape {
    constructor(
        private x: number,
        private y: number,
        private width: number,
        private height: number,
        drawingAPI: DrawingAPI
    ) {
        super(drawingAPI);
    }

    draw(): void {
        this.drawingAPI.drawRectangle(this.x, this.y, this.width, this.height);
    }

    resize(factor: number): void {
        this.width *= factor;
        this.height *= factor;
    }
}

// Usage
const tv = new TV();
const remote = new RemoteControl(tv);
remote.togglePower();
remote.volumeUp();
remote.channelUp();

const radio = new Radio();
const advancedRemote = new AdvancedRemoteControl(radio);
advancedRemote.togglePower();
advancedRemote.mute();

// Shape example
const api1 = new DrawingAPI1();
const circle1 = new CircleShape(5, 10, 15, api1);
circle1.draw();

const api2 = new DrawingAPI2();
const circle2 = new CircleShape(5, 10, 15, api2);
circle2.draw();

export { Device, TV, Radio, RemoteControl, AdvancedRemoteControl, Shape, CircleShape, RectangleShape };
