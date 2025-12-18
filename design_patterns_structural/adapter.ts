// Adapter Pattern
// Allows incompatible interfaces to work together by wrapping one interface to match another

// Target Interface (what client expects)
interface MediaPlayer {
    play(audioType: string, fileName: string): void;
}

// Adaptee (existing incompatible interface)
interface AdvancedMediaPlayer {
    playVlc(fileName: string): void;
    playMp4(fileName: string): void;
}

// Concrete Adaptee
class VlcPlayer implements AdvancedMediaPlayer {
    playVlc(fileName: string): void {
        console.log(`Playing vlc file: ${fileName}`);
    }

    playMp4(fileName: string): void {
        // Do nothing
    }
}

class Mp4Player implements AdvancedMediaPlayer {
    playVlc(fileName: string): void {
        // Do nothing
    }

    playMp4(fileName: string): void {
        console.log(`Playing mp4 file: ${fileName}`);
    }
}

// Adapter
class MediaAdapter implements MediaPlayer {
    private advancedPlayer: AdvancedMediaPlayer;

    constructor(audioType: string) {
        if (audioType === 'vlc') {
            this.advancedPlayer = new VlcPlayer();
        } else if (audioType === 'mp4') {
            this.advancedPlayer = new Mp4Player();
        } else {
            throw new Error(`Unsupported audio type: ${audioType}`);
        }
    }

    play(audioType: string, fileName: string): void {
        if (audioType === 'vlc') {
            this.advancedPlayer.playVlc(fileName);
        } else if (audioType === 'mp4') {
            this.advancedPlayer.playMp4(fileName);
        }
    }
}

// Concrete Target
class AudioPlayer implements MediaPlayer {
    play(audioType: string, fileName: string): void {
        if (audioType === 'mp3') {
            console.log(`Playing mp3 file: ${fileName}`);
        } else if (audioType === 'vlc' || audioType === 'mp4') {
            const adapter = new MediaAdapter(audioType);
            adapter.play(audioType, fileName);
        } else {
            console.log(`Invalid media type: ${audioType}`);
        }
    }
}

// Example 2: Payment Gateway Adapter
interface PaymentProcessor {
    processPayment(amount: number): void;
}

// Third-party payment gateway (Adaptee)
class StripePayment {
    makePayment(amount: number, currency: string): void {
        console.log(`Processing $${amount} ${currency} payment via Stripe`);
    }
}

class PayPalPayment {
    sendPayment(amount: number): void {
        console.log(`Processing $${amount} payment via PayPal`);
    }
}

// Adapters
class StripeAdapter implements PaymentProcessor {
    private stripe: StripePayment;

    constructor() {
        this.stripe = new StripePayment();
    }

    processPayment(amount: number): void {
        this.stripe.makePayment(amount, 'USD');
    }
}

class PayPalAdapter implements PaymentProcessor {
    private paypal: PayPalPayment;

    constructor() {
        this.paypal = new PayPalPayment();
    }

    processPayment(amount: number): void {
        this.paypal.sendPayment(amount);
    }
}

// Usage
const player = new AudioPlayer();
player.play('mp3', 'song.mp3');
player.play('vlc', 'movie.vlc');
player.play('mp4', 'video.mp4');

const stripeProcessor = new StripeAdapter();
stripeProcessor.processPayment(100);

const paypalProcessor = new PayPalAdapter();
paypalProcessor.processPayment(200);

export { MediaPlayer, AudioPlayer, MediaAdapter, PaymentProcessor, StripeAdapter, PayPalAdapter };
